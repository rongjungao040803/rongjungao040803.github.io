
import fs from "node:fs/promises";
import path from "node:path";

const SOURCE = "content";
const OUTPUT = ".math-build";

const TYPES = {
  def: "定义",
  thm: "定理",
  cor: "推论",
  lem: "引理",
  prop: "命题",
  remark: "点评",
  example: "例",
  counterexample: "反例",
};

// 定理、推论、引理、命题共享计数器。
// 如果希望独立编号，将对应值改成自己的类型。
const GROUPS = {
  def: "def",
  thm: "thm",
  cor: "thm",
  lem: "thm",
  prop: "thm",
  remark: "remark",
  example: "example",
  counterexample: "counterexample",
};

const SUBJECTS = {
  "measure-theory": "Measure Theory",
  "probability": "Probability",
};

const registry = new Map();
const documents = new Map();

async function walk(dir) {
  const result = [];

  for (const entry of await fs.readdir(dir, {
    withFileTypes: true,
  })) {
    const file = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      result.push(...await walk(file));
    } else if (file.endsWith(".md")) {
      result.push(file);
    }
  }

  return result.sort();
}

function getInfo(file) {
  const relative = path
    .relative(SOURCE, file)
    .split(path.sep)
    .join("/");

  const subject = path.posix.dirname(relative);
  const match = path.basename(file).match(
  /^chapter[-\s]+(\d+)\.md$/i
);

  return {
    subject,
    chapter: match ? Number(match[1]) : null,
    slug: relative.replace(/\.md$/, ""),
  };
}

function mapLines(source, callback) {
  let fence = null;
  let frontmatter = false;

  return source.split(/\r?\n/).map((line, i) => {
    if (i === 0 && line.trim() === "---") {
      frontmatter = true;
      return line;
    }

    if (frontmatter) {
      if (/^(---|\.\.\.)\s*$/.test(line)) {
        frontmatter = false;
      }
      return line;
    }

    const marker = line.match(
      /^\s*(?:>\s*)*(`{3,}|~{3,})/
    );

    if (marker) {
      if (!fence) {
        fence = marker[1];
      } else if (
        marker[1][0] === fence[0] &&
        marker[1].length >= fence.length
      ) {
        fence = null;
      }
      return line;
    }

    if (fence) return line;

    return callback(line, i);
  }).join("\n");
}

// 第一遍：扫描所有数学板块，生成编号。
for (const file of await walk(SOURCE)) {
  const source = await fs.readFile(file, "utf8");
  const info = getInfo(file);

  let section = 0;
  const counters = {};

  const processed = mapLines(source, (line, i) => {
    const heading = line.match(/^###\s+/);

    if (heading) {
      section++;

      for (const key of Object.keys(counters)) {
        delete counters[key];
      }

      return line;
    }

    const callout = line.match(
      /^(\s*>\s*)\[!(\w+)\]([+-]?)\s*(.*?)\s*\{#([a-z][a-z0-9-]*)\}\s*$/
    );

    if (!callout) return line;

    const [, prefix, type, fold, name, id] = callout;

    if (!(type in TYPES)) return line;

    if (info.chapter === null || section === 0) {
      throw new Error(
        `无法确定章节: ${file}:${i + 1}`
      );
    }

    if (registry.has(id)) {
      throw new Error(
        `重复 ID: ${id}\n` +
        `${registry.get(id).file}\n${file}:${i + 1}`
      );
    }

    const group = GROUPS[type];

    counters[group] = (counters[group] || 0) + 1;

    const number =
      `${info.chapter}.${section}.${counters[group]}`;

    const label = `${TYPES[type]} ${number}`;

    const title = name.trim()
      ? `${label}（${name.trim()}）`
      : label;

    registry.set(id, {
      id,
      file,
      subject: info.subject,
      slug: info.slug,
      type,
      number,
      label,
      title,
    });

    // 保留原有 Callout 类型，并在前面插入 HTML 锚点。
    // 推论、引理和命题沿用定理的视觉样式。
    const visualType =
      ["cor", "lem", "prop"].includes(type)
        ? "thm"
        : type;

    return [
      `<span id="${id}" class="math-anchor"></span>`,
      "",
      `${prefix}[!${visualType}]${fold} ${title}`,
    ].join("\n");
  });

  documents.set(file, {
    info,
    content: processed,
  });
}

// 第二遍：解析全站交叉引用。
for (const [file, document] of documents) {
  document.content = mapLines(
    document.content,
    (line, i) => line.replace(
      /@ref\(([a-z][a-z0-9-]*)\)/g,
      (_, id) => {
        const target = registry.get(id);

        if (!target) {
          throw new Error(
            `未找到引用: ${id}\n${file}:${i + 1}`
          );
        }

        const sameSubject =
          target.subject === document.info.subject;

        const subjectName =
          SUBJECTS[target.subject] || target.subject;

        const label = sameSubject
          ? target.label
          : `${subjectName} · ${target.label}`;

        if (target.slug === document.info.slug) {
          return `[${label}](#${id})`;
        }

        let relative = path.posix.relative(
          path.posix.dirname(document.info.slug),
          target.slug
        );

        if (!relative.startsWith(".")) {
          relative = "./" + relative;
        }

        return `[${label}](${relative}.md#${id})`;
      }
    )
  );
}

// 所有检查通过后，生成临时构建目录。
await fs.rm(OUTPUT, {
  recursive: true,
  force: true,
});

await fs.cp(SOURCE, OUTPUT, {
  recursive: true,
});

for (const [file, document] of documents) {
  const destination = path.join(
    OUTPUT,
    path.relative(SOURCE, file)
  );

  await fs.writeFile(
    destination,
    document.content,
    "utf8"
  );
}

console.log(
  `Math cross-reference: ${registry.size} entries indexed.`
);

console.log(`Generated content directory: ${OUTPUT}`);
