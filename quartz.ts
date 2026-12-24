import {
  loadQuartzConfig,
  loadQuartzLayout,
} from "./quartz/plugins/loader/config-loader"

import * as ExternalPlugin from "./.quartz/plugins"

import type { QuartzComponent } from "./quartz/components/types"

ExternalPlugin.FolderPage({
  sort: (a, b) =>
    String(a.relativePath ?? a.slug ?? "").localeCompare(
      String(b.relativePath ?? b.slug ?? ""),
      "en",
      { numeric: true, sensitivity: "base" },
    ),
})

const MathToc: QuartzComponent = () => null

MathToc.afterDOMLoaded = `
function renderMathToc() {
  const article = document.querySelector("main.center article")
  if (!article) return

  for (const link of document.querySelectorAll(".toc a[data-for]")) {
    const heading = document.getElementById(link.dataset.for)

    if (!heading || !article.contains(heading)) continue
    if (!heading.querySelector(".katex")) continue

    const copy = heading.cloneNode(true)

    copy.querySelectorAll(
      '.heading-alias, a[role="anchor"], .anchor, button'
    ).forEach(el => el.remove())

    copy.querySelectorAll("a").forEach(el => {
      el.replaceWith(...el.childNodes)
    })

    copy.querySelectorAll("[id]").forEach(el => {
      el.removeAttribute("id")
    })

    link.replaceChildren(...copy.childNodes)
  }
}

document.addEventListener("nav", renderMathToc)
document.addEventListener("render", renderMathToc)
renderMathToc()
`

const config = await loadQuartzConfig()
export default config

const base = await loadQuartzLayout()

export const layout = await loadQuartzLayout({
  defaults: {
    afterBody: [
      ...(base.defaults.afterBody ?? []),
      MathToc,
    ],
  },
})
