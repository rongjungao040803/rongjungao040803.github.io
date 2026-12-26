### 1. 集合及其运算
> [!def] {#mt-def-monotone-sequence}
设一组集合序列$A_1$, $A_2$, ...满足$A_1\subset A_2\subset A_3\subset\cdots$, 那么称这个集合序列是非降的, 记作$A_n\uparrow$, 并把集合$\displaystyle\lim_{n\to\infty}A_n=\bigcup_{n=1}^\infty A_n$称作这个集合序列的极限. 同理可以定义一个非升的集合序列, 并把集合$\displaystyle\lim_{n\to\infty}A_n=\bigcap_{n=1}^\infty A_n$称作这个集合序列的极限. 我们称非升或者非降的集合序列为单调序列.

> [!def] {#mt-def-set-limsup-liminf}
对于任意一个集合序列$A_1$, $A_2$, ..., 我们定义其上下极限分别为$$\lim_{n\to\infty}\sup A_n=\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty A_k,\;\lim_{n\to\infty}\inf A_n=\bigcup_{n=1}^\infty\bigcap_{k=n}^\infty A_k.$$对于一个元素$\displaystyle x\in\lim_{n\to\infty}\sup A_n$, 这等价于$x$同时属于这个序列中无穷多个集合. 而对于一个元素$\displaystyle x\in\lim_{n\to\infty}\inf A_n$, 这等价于只存在有限个序列中的集合不包含$x$. 显然有$\displaystyle \lim_{n\to\infty}\inf A_n\subset\lim_{n\to\infty}\sup A_n$. 如果$\displaystyle \lim_{n\to\infty}\inf A_n=\lim_{n\to\infty}\sup A_n$, 那么我们定义这个集合序列的极限为$$\lim_{n\to\infty}A_n=\lim_{n\to\infty}\inf A_n=\lim_{n\to\infty}\sup A_n.$$
### 2. 集合系
> [!def] {#mt-def-set-system}
> 空间$X$的一些子集组成的集合被称为$X$上的集合系. 设$\mathscr{P}$是$X$上的集合系, 如果任意$A,B\in\mathscr{P}$都满足$A\cap B\in\mathscr{P}$, 那么称$\mathscr{P}$是$\pi$系. 进一步, 如果$\pi$系$\mathscr{P}$满足对于任意$A,B\in\mathscr{P}$, $A\supset B$, 都存在$\mathscr{P}$中的有限个两两不相交的元素$C_1,\cdots,C_n$, 使得$\displaystyle A-B=\bigcup_{k=1}^nC_k$, 那么称$\mathscr{P}$是半环. 实际上, 我们还可以把$A\supset B$这个条件删掉, 也就是说, 对于任何一个半环$\mathscr{P}$和任意$A,B\in\mathscr{P}$, 我们可以推出存在$\mathscr{P}$中的有限个两两不相交的元素$C_1,\cdots,C_n$, 使得$\displaystyle A-B=\bigcup_{k=1}^nC_k$. 更进一步, 对于一个半环, 如果$X$能够写成半环内有限个元素的不交并, 那么我们称这个半环为半代数.

> [!def] {#mt-def-ring}
对于$X$上的非空集合系$\mathscr{P}$, 如果对于任意$A,B\in\mathscr{P}$, 都有$A\cup B\in\mathscr{P}$和$A-B\in\mathscr{P}$, 那么称集合系$\mathscr{P}$是环. 额外地, 如果其还满足对于任意一个$\mathscr{P}$中的集合序列$A_1$, $A_2$, ..., 都有$\displaystyle\bigcup_{n=1}^\infty A_n\in\mathscr{P}$, 那么我们称集合系$\mathscr{P}$是$\sigma$环.

> [!def] {#mt-def-sigma-algebra}
> 对于$X$上的$\pi$系$\mathscr{P}$, 如果
> 1. $X\in\mathscr{P}$
> 2. 如果$A\in\mathscr{P}$, 那么$X-A\in\mathscr{P}$
>
>那么我们称$\mathscr{P}$是代数或者域. 如果其额外满足对于任意$A_n\in\mathscr{P}$, $n=1,2,\cdots$, 都有$\displaystyle\bigcup_{n=1}^\infty A_n\in\mathscr{P}$, 那么我们称集合系$\mathscr{P}$是$\sigma$域或者$\sigma$代数. 很显然所含元素最少的$\sigma$域是$\{\emptyset,X\}$, 最多的是$2^X$. 我们定义非空集合$X$和上面的一个$\sigma$域组成的一个对子$(X,\sigma)$被称为可测空间.

> [!thm] {#mt-thm-set-system-hierarchy}
> 半环必然是$\pi$系, 环必然是半环, 域必然是环.

> [!thm] {#mt-thm-power-set-algebra}
> 对于任何有限个元素组成的空间$X$上的集合系$2^X$都是一个域.

> [!def] {#mt-def-monotone-class}
> 对于$X$上的集合系$\mathscr{P}$, 如果$\mathscr{P}$中的任意单调序列$A_1$, $A_2$, ...都满足$\displaystyle\lim_{n\to\infty}A_n\in\mathscr{P}$, 那么我们称集合系$\mathscr{P}$是单调系.

> [!def] {#mt-def-lambda-system}
> 对于$X$上的集合系$\mathscr{P}$, 如果$\mathscr{P}$满足:
> 1. $X\in\mathscr{P}$
> 2. 对于$\mathscr{P}$中的任意两个元素$A$和$B$, 如果$A\supset B$, 那么$A-B\in\mathscr{P}$
> 3. 对于$\mathscr{P}$中的任意一个非降的集合序列$A_n$, 必然有$\displaystyle\bigcup_{n=1}^\infty A_n\in\mathscr{P}$
>
>那么就称集合系$\mathscr{P}$是$\lambda$系. $\lambda$系必然是单调系.

> [!thm] {#mt-thm-sigma-algebra-is-lambda-system}
> $\sigma$域必然是$\lambda$系.

### 3. $\sigma$域的生成
> [!def] {#mt-def-generated-system}
对于$X$上的集合系$\mathscr{E}$, 我们称$\mathscr{P}$是由$\mathscr{E}$生成的环/单调系/$\lambda$系/$\sigma$域/$\sigma$环, 如果下列条件被满足:
>1. $\mathscr{P}\supset\mathscr{E}$
>2. 对于任意一个环/单调系/$\lambda$系/$\sigma$域/$\sigma$环$\mathscr{P}'$, 如果$\mathscr{P}'\supset\mathscr{E}$, 那么必然有$\mathscr{P}'\supset\mathscr{P}$
>
我们把集合系$\mathscr{E}$生成的环/单调系/$\lambda$系/$\sigma$域/$\sigma$环分别记作$r(\mathscr{E})$, $m(\mathscr{E})$, $l(\mathscr{E})$, $\sigma(\mathscr{E})$和$\mathscr{S}(\mathscr{E})$.

> [!def] {#mt-def-borel-sigma-algebra}
> 设拓扑空间$S$和对应的拓扑$\tau$, 我们定义其Borel集合系为$\mathscr{B}=\sigma(\tau)$, $\mathscr{B}$中的集合被称为$S$上的Borel集, $(S,\mathscr{B})$被称为拓扑可测空间. 更特别地, 如果$\tau$是$\mathbb{R}$上的标准拓扑, 那么我们定义$\mathbb{R}$上的Borel集为$\mathscr{B}_{\mathbb{R}}=\sigma(\tau)$. 根据@ref(mt-thm-countably-generated-cardinality)可知, $\mathscr{B}_\mathbb{R}$和$\mathbb{R}$等势.

> [!thm] {#mt-thm-generated-system-existence}
> 对于$X$上的集合系$\mathscr{E}$生成的环/单调系/$\lambda$系/$\sigma$域都存在.

> [!thm] {#mt-thm-ring-generated-by-semiring}
> 对于$X$上的集合系$\mathscr{E}$, 如果$\mathscr{E}$是半环, 那么$$r(\mathscr{E})=\bigcup_{n=1}^\infty\bigg\{\bigcup_{k=1}^nA_k\bigg|A_1,\cdots,A_n\in\mathscr{E},\text{并且任意两个集合不相交}\bigg\}.$$根据之后的@ref(mt-thm-ring-with-universe), 如果$\mathscr{E}$还是一个半代数, 那么$r(\mathscr{E})$还是一个域, 再根据@ref(mt-thm-set-system-hierarchy), 可知这是$\mathscr{E}$生成的最小的域.

> [!thm] {#mt-thm-monotone-class-pi-lambda}
> 对于一个域$\mathscr{P}$, 其生成的最小的单调系等于其生成的最小$\sigma$域. 对于一个$\pi$系, 其生成的最小$\sigma$域等于其生成的最小$\lambda$系.

> [!thm] {#mt-thm-ring-with-universe}
> 对于$X$上的环$\mathscr{P}$, 如果其还包含$X$, 那么其必然是域.

> [!thm] {#mt-thm-sigma-ring-with-universe}
> 对于$X$上的$\sigma$环$\mathscr{P}$, 如果其还包含$X$, 那么其必然是$\sigma$域.

> [!thm] {#mt-thm-open-set-decomposition}
> $\mathbb{R}$的标准拓扑中的任何一个开集, 都可以表示成可列个互不相交的开区间的并.

> [!cor] {#mt-cor-borel-generators}
> $$\begin{align*}\mathscr{B}_\mathbb{R}&=\sigma(\{(a, b)|-\infty\leq a < b\leq+\infty\})\\&=\sigma(\{(a, b) | -\infty < a < b < +\infty\})\\&=\sigma(\{[a, b]|-\infty< a < b<+\infty\})\\&=\sigma(\{(a, b]|-\infty\leq a < b<+\infty\})\\&=\sigma(\{(a, b]|-\infty< a < b<+\infty\})\end{align*}$$

> [!thm] {#mt-thm-trace-sigma-algebra}
设空间$X$上的一个$\pi$系$\mathscr{E}$, 那么对于$\forall A\in\mathscr{E}$, 都有$\{M\in\mathscr{E}|M\subset A\}=\{M\cap A|M\in\mathscr{E}\}$, 以及$\{A\cap M|M\in\sigma(\mathscr{E})\}=\sigma(\{M\in\mathscr{E}|M\subset A\})=\sigma(\{M\cap A|M\in\mathscr{E}\})$, 这里右侧的$\sigma$指以$A$为全空间生成的最小$\sigma$域.

证明: 第一个等式是容易证明的, 因此$\sigma(\{M\in\mathscr{E}|M\subset A\})=\sigma(\{M\cap A|M\in\mathscr{E}\})$也是必然的. 接下来我们考虑集合$$S=\{M|M\in\sigma(\mathscr{E}),M\cap A\in\sigma(\{M\cap A|M\in\mathscr{E}\})\}.$$那么显然地, $S\supset\mathscr{E}$. 此外, 容易证明$S$满足对有限交封闭, $X\in S$, 并且对任意$B\in S$, 都有$X-B\in S$. 最后, 显然$S$对可列并也是封闭的. 于是, $S$是一个$\sigma$域, 进而$S\supset\sigma(\mathscr{E})$, 因而$S=\sigma(\mathscr{E})$. 这说明任意$M\in\sigma(\mathscr{E})$, 都有$A\cap M\in\sigma(\{M\cap A|M\in\mathscr{E}\})$, 进而可以证明$$\{A\cap M|M\in\sigma(\mathscr{E})\}\subset\sigma(\{M\cap A|M\in\mathscr{E}\}).$$另一方面, 显然$\{A\cap M|M\in\sigma(\mathscr{E})\}\supset\{M\cap A|M\in\mathscr{E}\}$, 并且容易证明$\{A\cap M|M\in\sigma(\mathscr{E})\}$是一个$\sigma$域, 这说明$\{A\cap M|M\in\sigma(\mathscr{E})\}\supset\sigma(\{M\cap A|M\in\mathscr{E}\})$, 进而得到$$\{A\cap M|M\in\sigma(\mathscr{E})\}=\sigma(\{M\cap A|M\in\mathscr{E}\}).$$
> [!thm] {#mt-thm-generated-sigma-algebra-atom}
> 设空间$X$, 以及上面的集合系$\mathscr{E}$. 集合$A$满足, 对于任意$B\in\mathscr{E}$, 只可能$A\subset B$, 或者$A\cap B=\emptyset$. 那么集合$A$也必然满足, 对于任意$B\in\sigma(\mathscr{E})$, 只可能$A\subset B$, 或者$A\cap B=\emptyset$.

证明: 考虑$$S=\{B\in\sigma(\mathscr{E})|A\subset B\text{或}A\cap B=\emptyset\}.$$证明$S$确实是个$\sigma$域即可.
> [!thm] {#mt-thm-countably-generated-cardinality}
> 设空间$X$, 以及上面的集合系$\mathscr{F}$, 如果$\mathscr{F}$中含有可列个元素, 那么$\sigma(\mathscr{F})$和$\mathbb{R}$等势. (事实上, 以目前的知识我只能证明$|\sigma(\mathscr{F})|\geq|\mathbb{R}|$, 反过来似乎需要更深入的知识)

证明: 设$\mathscr{F}=\{A_n\}_{n=1}^\infty$. 我们考虑这样一个集合系$\displaystyle S=\left\{\bigcap_{n=1}^\infty B_k\bigg|B_k=A_k\text{或}B_k=X-A_k\right\}$. 那么显然$S$中的元素必然是两两不交的, 并且$S\subset\sigma(\mathscr{F})$. 并且$S$还满足, 对于任意一个$A_n$, 必然可以写成$S$中多个不同元素的并集. 假设说$S$中只有有限个元素. 那么任意一个$A_n$, 也必然可以写成$S$中有限个元素的并集, 于是$\sigma(S)=\sigma(\mathscr{F})$. 然而, 由于$S$中只有有限个元素, 那么$\sigma(S)$必然只有有限个元素, 进而$\sigma(\mathscr{F})$只有有限个元素, 这直接和$\mathscr{F}$有有限个元素矛盾了. 于是假设不成立, 这说明$S$中必然至少有可列个元素. 但又由于$S$中元素不相交, 因此$\sigma(S)$至少和$\mathbb{R}$是等势的(这是因为可列个元素的幂集和$\mathbb{R}$等势). 由于$S\subset\sigma(\mathscr{F})$, 那么$\sigma(S)\subset\sigma(\mathscr{F})$. 这说明$\sigma(\mathscr{F})$至少和$\mathbb{R}$是等势的.
### 4. 可测映射和可测函数
> [!def] {#mt-def-preimage-system}
> 设定义在空间$X$上的集合系$\mathscr{E}$, $f:X\to Y$是一个映射, 我们定义$f^{-1}(\mathscr{E})=\{f^{-1}(B)|B\in\mathscr{E}\}$为集合系在映射$f$下的原像.

> [!def] {#mt-def-measurable-map}
> 给定可测空间$(X,\mathscr{F})$和$(Y,\mathscr{G})$, $f:X\to Y$是一个映射, 如果$f^{-1}(\mathscr{G})\subset\mathscr{F}$, 那么就把$f$叫做$(X,\mathscr{F})$到$(Y,\mathscr{G})$的可测映射或者随机元. 显然当$\mathscr{F}=2^X$, $f$必然是可测映射. 我们定义$\sigma(f)=f^{-1}(\mathscr{G})$为使映射$f$可测的最小$\sigma$域.

> [!thm] {#mt-thm-preimage-generation}
> 设$f:X\to Y$是一个映射, 对于$Y$上的任意集合系$\mathscr{E}$, 有$\sigma(f^{-1}(\mathscr{E}))=f^{-1}(\sigma(\mathscr{E}))$.

> [!cor] {#mt-cor-measurability-by-generators}
> 设$\mathscr{G}$是$Y$上的集合系, 那么$f$是$(X,\mathscr{F})$到$(Y,\sigma(\mathscr{G}))$的可测映射当且仅当$f^{-1}(\mathscr{G})\subset\mathscr{F}$. 换句话说就是$f^{-1}(\mathscr{G})\subset\mathscr{F}$等价于$f^{-1}(\sigma(\mathscr{G}))\subset\mathscr{F}$.

> [!thm] {#mt-thm-measurable-composition}
设$f$是可测空间$(X,\mathscr{X})$到可测空间$(Y,\mathscr{Y})$的可测映射, $g$是可测空间$(Y,\mathscr{Y})$到可测空间$(Z,\mathscr{Z})$的可测映射, 那么$g\circ f$是$(X,\mathscr{X})$到$(Z,\mathscr{Z})$的可测映射.

> [!def] {#mt-def-measurable-function}
> 我们定义广义实数集$\overline{\mathbb{R}}=\mathbb{R}\cup\{+\infty\}\cup\{-\infty\}$, 以及一些具体的运算和比较法则(见原书), 并定义$\overline{\mathbb{R}}$上的Borel集为$\mathscr{B}_{\overline{\mathbb{R}}}=\sigma(\mathscr{B}_{\mathbb{R}}\cup\{\{+\infty\},\{-\infty\}\})$. 我们有时也简写成$\mathscr{B}_{\overline{\mathbb{R}}}=\sigma(\mathscr{B}_{\mathbb{R}},\{+\infty\},\{-\infty\})$. 从可测空间$(X,\mathscr{F})$到$(\overline{\mathbb{R}},\mathscr{B}_{\overline{\mathbb{R}}})$的可测映射被称为$(X,\mathscr{F})$上的可测函数. 从可测空间$(X,\mathscr{F})$到$(\mathbb{R},\mathscr{B}_\mathbb{R})$的可测映射被称为$(X,\mathscr{F})$上的有限值可测函数或者随机变量. 对于一个可测函数$f$, 如果恒有$|f|<M$, 其中$M$是个正实数, 那么我们称其是有界的. 我们定义一个可测函数$f$的正部为$f^+(x)=\max\{f(x),0\}$, 负部为$f^-(x)=\max\{-f(x),0\}$. 如果一连串可测函数$\{f_n\}_{n=1}^\infty$在$n\to\infty$时点点收敛到某个可测函数$f$, 也就是$f_n(x)\to f(x)$, 我们记作$f_n\to f$.

> [!thm] {#mt-thm-extended-real-borel}
$\mathscr{B}_{\overline{\mathbb{R}}}=\mathscr{B}_\mathbb{R}\cup\{x\cup\{+\infty\}|x\in\mathscr{B}_\mathbb{R}\}\cup\{x\cup\{-\infty\}|x\in\mathscr{B}_\mathbb{R}\}\cup\{x\cup\{+\infty,-\infty\}|x\in\mathscr{B}_\mathbb{R}\}$.

证明: 构造集合$S=\{A|A\cap\mathbb{R}\in\mathscr{B}_\mathbb{R},A\in\mathscr{B}_{\overline{\mathbb{R}}}\}$. 显然$S\subset\mathscr{B}_{\overline{\mathbb{R}}}$. 可以验证:
1. $\forall A,B\in S$, 有$(A\cap B)\cap\mathbb{R}=(A\cap \mathbb{R})\cap(B\cap \mathbb{R})\in\mathscr{B}_\mathbb{R}$
2. $\overline{\mathbb{R}}\in S$
3. $\forall A\in S$, 都有$(\overline{\mathbb{R}}-A)\cap\mathbb{R}=\overline{\mathbb{R}}\cap\mathbb{R}-A\cap\mathbb{R}=\mathbb{R}-A\cap\mathbb{R}\in\mathscr{B}_\mathbb{R}$
4. $\forall A_1,A_2,\cdots\in S$, $\displaystyle\left(\bigcup_{i=1}^\infty A_i\right)\cap\mathbb{R}=\bigcup_{i=1}^\infty(A_i\cap\mathbb{R})\in\mathscr{B}_\mathbb{R}$
这说明$S$是一个$\sigma$域. 进一步, 可以验证$\mathscr{B}_{\mathbb{R}}\cup\{\{+\infty\},\{-\infty\}\}\subset S$. 这说明$S\supset\mathscr{B}_{\overline{\mathbb{R}}}$, 于是$S=\mathscr{B}_{\overline{\mathbb{R}}}$. 这说明$\forall A\in\mathscr{B}_{\overline{\mathbb{R}}}$, 都有$A\cap\mathbb{R}\in\mathscr{B}_{\mathbb{R}}$. 这说明$A=A\cap\mathbb{R}$或$A=(A\cap\mathbb{R})\cup\{+\infty\}$或$A=(A\cap\mathbb{R})\cup\{-\infty\}$或$A=(A\cap\mathbb{R})\cup\{+\infty,-\infty\}$. 这说明$$\mathscr{B}_{\overline{\mathbb{R}}}\subset\mathscr{B}_\mathbb{R}\cup\{x\cup\{+\infty\}|x\in\mathscr{B}_\mathbb{R}\}\cup\{x\cup\{-\infty\}|x\in\mathscr{B}_\mathbb{R}\}\cup\{x\cup\{+\infty,-\infty\}|x\in\mathscr{B}_\mathbb{R}\}.$$而显然我们可以验证$$\mathscr{B}_{\overline{\mathbb{R}}}\supset\mathscr{B}_\mathbb{R}\cup\{x\cup\{+\infty\}|x\in\mathscr{B}_\mathbb{R}\}\cup\{x\cup\{-\infty\}|x\in\mathscr{B}_\mathbb{R}\}\cup\{x\cup\{+\infty,-\infty\}|x\in\mathscr{B}_\mathbb{R}\}.$$于是两者相等.

> [!thm] {#mt-thm-extended-real-borel-generators}
> $\mathscr{B}_{\overline{\mathbb{R}}}=\sigma(\{[-\infty,a)|a\in\mathbb{R}\})=\sigma(\{[-\infty,a]|a\in\mathbb{R}\})$.

> [!thm] {#mt-thm-measurable-function-criterion}
以下说法等价
> 1. $f$是可测空间$(X,\mathscr{F})$上的可测函数
> 2. 对于任意$a\in\mathbb{R}$, 都有$f^{-1}([-\infty,a))\in\mathscr{F}$
> 3. 对于任意$a\in\mathbb{R}$, 都有$f^{-1}([-\infty,a])\in\mathscr{F}$
>
>实际上, 把第二问和第三问中的$a\in\mathbb{R}$改成$a\in\mathbb{Q}$也是可行的.

证明: 
$2\implies 1$. 考虑集合$S=\{A|A\in\mathscr{B}_{\overline{\mathbb{R}}},f^{-1}(A)\in \mathscr{F}\}$. 根据定义, $S\subset\mathscr{B}_{\overline{\mathbb{R}}}$. 我们首先证明$S$是一个$\sigma$域. 任取$A,B\in S$, 显然$A\cap B\in\mathscr{B}_{\overline{\mathbb{R}}}$并且由于$\mathscr{F}$是$\sigma$域, 因此$f^{-1}(A\cap B)=f^{-1}(A)\cap f^{-1}(B)\in\mathscr{F}$. 这说明$A\cap B\in S$. 并且我们有$\overline{\mathbb{R}}\in\mathscr{B}_{\overline{\mathbb{R}}}$, 以及$f^{-1}(\overline{\mathbb{R}})=X\in\mathscr{F}$, 于是$\overline{\mathbb{R}}\in S$. 任取$A\in S$, 由于$A\in\mathscr{B}_{\overline{\mathbb{R}}}$, $f^{-1}(A)\in \mathscr{F}$, 于是$\overline{\mathbb{R}}-A\in\mathscr{B}_{\overline{\mathbb{R}}}$并且$f^{-1}(\overline{\mathbb{R}}-A)=X-f^{-1}(\overline{\mathbb{R}})\in\mathscr{F}$, 因此$\overline{\mathbb{R}}-A\in S$. 同理$S$也对可列并封闭. 因此$S$是一个$\sigma$域. 其次, 由于对于任意$a\in\mathbb{R}$, 都有$f^{-1}([-\infty,a))\in\mathscr{F}$, 因此$\{[-\infty,a)|a\in\mathbb{R}\}\subset S$. 因此$S$是包含$\{[-\infty,a)|a\in\mathbb{R}\}$的$\sigma$域. 结合@ref(mt-thm-extended-real-borel-generators), $\mathscr{B}_{\overline{\mathbb{R}}}$是包含$\{[-\infty,a)|a\in\mathbb{R}\}$的最小的$\sigma$域. 因此$S\supset\mathscr{B}_{\overline{\mathbb{R}}}$, 于是$S=\mathscr{B}_{\overline{\mathbb{R}}}$. 这说明$f^{-1}(\mathscr{B}_{\overline{\mathbb{R}}})\subset \mathscr{F}$. 于是$f$是可测空间$(X,\mathscr{F})$上的可测函数.
$3\implies 2$和$1\implies 3$显然, 结合@ref(mt-thm-extended-real-borel-generators).
> [!remark] {#mt-remark-measurability-criterion-proof}
> 直接@ref(mt-cor-measurability-by-generators)也可以证明.

> [!thm] {#mt-thm-real-measurable-criterion}
> 以下说法等价
> 4. $f$是可测空间$(X,\mathscr{F})$上的有限值可测函数
> 5. 对于任意$a\in\mathbb{R}$, 都有$f^{-1}((-\infty,a))\in\mathscr{F}$
> 6. 对于任意$a\in\mathbb{R}$, 都有$f^{-1}((-\infty,a])\in\mathscr{F}$

> [!thm] {#mt-thm-constant-measurable}
设$a\in\overline{\mathbb{R}}$, 那么可测空间$(X,\mathscr{F})$上的常数函数$f\equiv a$是可测函数.

> [!thm] {#mt-thm-measurable-comparison}
> 设$f$和$g$是可测空间$(X,\mathscr{F})$上的可测函数或有限值可测函数, 那么$\{x|f(x)<g(x),x\in X\},\{x|f(x)\leq g(x),x\in X\},\{x|f(x)=g(x),x\in X\}\in\mathscr{F}$.

> [!thm] {#mt-thm-indicator-linear-combination}
> 设可测空间$(X,\mathscr{F})$, 那么对于任何$a,b\in\overline{\mathbb{R}}$, 以及不交的$A,B\in\mathscr{F}$, 都有$aI_A+bI_B$是可测函数.

> [!thm] {#mt-thm-preimage-sigma-algebra}
> 设可测空间$(X,\mathscr{F})$和$(Y,\mathscr{G})$, $f:X\to Y$是一个映射, 那么$f^{-1}(\mathscr{G})$必然是$\sigma$域.

证明:
1. 任取$A,B\in f^{-1}(\mathscr{G})$, 存在$M,N\in\mathscr{G}$, 使得$A=f^{-1}(M)$, $B=f^{-1}(N)$. 于是$A\cap B=f^{-1}(M)\cap f^{-1}(N)=f^{-1}(M\cap N)$. 考虑到$M\cap N\in\mathscr{G}$, 于是$f^{-1}(M\cap N)\in f^{-1}(\mathscr{G})$.
2. 根据$Y\in\mathscr{G}$, 那么$X=f^{-1}(Y)\in f^{-1}(\mathscr{G})$.
3. 任取$A\in f^{-1}(\mathscr{G})$, 那么存在$M\in\mathscr{G}$, 使得$A=f^{-1}(M)$. 根据$X-A=f^{-1}(Y)-f^{-1}(M)=f^{-1}(Y-M)$, 并且$Y-M\in\mathscr{G}$, 可知$f^{-1}(Y-M)\in f^{-1}(\mathscr{G})$. 也就是$X-A\in f^{-1}(\mathscr{G})$.
4. 任取$A_1,A_2\cdots\in f^{-1}(\mathscr{G})$, 那么存在$M_1,M_2,\cdots\in\mathscr{G}$, 使得$A_1=f^{-1}(M_1)$, $A_2=f^{-1}(M_2)$, $\cdots$. 于是$\displaystyle\bigcup_{n=1}^\infty A_n=\bigcup_{n=1}^\infty f^{-1}(M_n)=f^{-1}\left(\bigcup_{n=1}^\infty M_n\right)\in f^{-1}(\mathscr{G})$.
根据以上四点, 可知$f^{-1}(\mathscr{G})$必然是$\sigma$域.

> [!thm] {#mt-thm-adjoin-set-to-sigma-algebra}
> 设空间$X$, 以及上面的某个$\sigma$域$\mathscr{F}$. 现在有某个$A\subset X$, $A\notin\mathscr{F}$, 那么$$\sigma(\{A\}\cup\mathscr{F})=\{(B\cap A)\cup(C-A)|B,C\in\mathscr{F}\}.$$
### 5. 可测函数的运算
> [!thm] {#mt-thm-measurable-arithmetic}
> 设$f$和$g$是可测空间$(X,\mathscr{F})$上的可测函数, 则
> 1. 对于$\forall a\in\overline{\mathbb{R}}$, $af$是可测函数
> 2. 如果$f+g$对每个$x\in X$有意义, 那么$f+g$是可测函数
> 3. $fg$是可测函数
> 4. 如果对于任意$x\in X$都有$g(x)\neq0$, 那么$f/g$是可测函数
> 5. $f^+$和$f^-$也是可测函数

> [!thm] {#mt-thm-measurable-limsup-liminf}
> 设可测空间$(X,\mathscr{F})$上的可测函数序列$\{f_n\}_{n=1}^\infty$, 那么$\displaystyle\inf_nf_n$, $\displaystyle\sup_nf_n$, $\displaystyle\lim_{n\to\infty}\inf_{k\geq n} f_k$和$\displaystyle\lim_{n\to\infty}\sup_{k\geq n} f_k$也是可测函数.

> [!def] {#mt-def-simple-function}
> 设可测空间$(X,\mathscr{F})$. 如果空间$X$能被写成有限个两两不交的集合$A_1,\cdots,A_n\subset X$的并, 那么我们将其称为空间$X$的一个有限分割. 进一步, 如果$A_1,\cdots,A_n\in\mathscr{F}$, 那我们将其称作有限可测分割. 对于函数$f:X\to\mathbb{R}$, 如果存在有限可测分割$A_1,\cdots,A_n\in\mathscr{F}$, 以及实数$a_1,\cdots,a_n$, 使得$\displaystyle f=\sum_{i=1}^na_iI_{A_i}$, 那么我们称其为简单函数. 显然简单函数总是可测的. 并且其线性组合也是可测的.

> [!thm] {#mt-thm-nonnegative-simple-approximation}
> 对任何非负可测函数$f$, 存在非负的简单函数列$\{f_n\}_{n=1}^\infty$使得$f_n$单调递增地点点收敛于$f$, 并且对于所有$f(x)=0$的点$x$, 所有$f_n(x)$都取值为$0$. 进一步, 如果$f$有界, 那么存在非负的简单函数列$\{f_n\}_{n=1}^\infty$使得$f_n$单调递增地一致收敛于$f$.

> [!thm] {#mt-thm-simple-approximation}
> 对任何可测函数$f$, 存在简单函数列$\{f_n\}_{n=1}^\infty$使得$f_n$点点收敛于$f$. 进一步, 如果$f$有界, 那么存在简单函数列$\{f_n\}_{n=1}^\infty$使得$f_n$一致收敛于$f$.
证明: $f=f^+-f^{-}$.

> [!thm] {#mt-thm-pointwise-limit}
> 设可测空间$(X,\mathscr{F})$. 如果存在可测函数列$\{f_n\}_{n=1}^\infty$使得$f_n$点点收敛于$f$, 那么$f$可测.

证明: 首先证明对于任意$-\infty<a<b<+\infty$, $f^{-1}((a,b))\in\mathscr{B}_{\overline{\mathbb{R}}}$. 任意取一个正整数$n$, 我们来证明$\displaystyle f^{-1}((a+1/n,b-1/n))\subset\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}((a+1/n,b-1/n))$. 任取$x\in f^{-1}((a+1/n,b-1/n))$, 有$f(x)\in(a+1/n,b-1/n)$. 这说明存在足够大的$N$使任意$m>N$, 有$f_m(x)\in(a+1/n,b-1/n)$. 也就是$x\in f_m^{-1}((a+1/n,b-1/n))$. 于是$\displaystyle x\in\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}((a+1/n,b-1/n))$. 于是我们得出结论$\displaystyle f^{-1}((a+1/n,b-1/n))\subset\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}((a+1/n,b-1/n))$. 这说明$$\begin{align*}f^{-1}((a,b))&=f^{-1}\left(\bigcup_{n=1}^\infty(a+1/n,b-1/n)\right)\\&=\bigcup_{n=1}^\infty f^{-1}\left((a+1/n,b-1/n)\right)\\&\subset\bigcup_{n=1}^\infty\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}((a+1/n,b-1/n))\\&\subset\bigcup_{n=1}^\infty\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}([a+1/n,b-1/n]).\end{align*}$$而任取$\displaystyle x\in\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}([a+1/n,b-1/n])$, 那么存在无穷个正整数$k_1<k_2<\cdots$, 使得对于任意正整数$i$, 都有$x\in f_{k_i}^{-1}([a+1/n,b-1/n])$, 也就是$f_{k_i}(x)\in[a+1/n,b-1/n]$. 这说明$$f(x)=\lim_{n\to\infty}f_n(x)\in[a+1/n,b-1/n].$$于是有$x\in f^{-1}([a+1/n,b-1/n])$. 而这又说明$$ \lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}([a+1/n,b-1/n])\subset f^{-1}([a+1/n,b-1/n]).$$于是$$\bigcup_{n=1}^\infty\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}([a+1/n,b-1/n])\subset\bigcup_{n=1}^\infty f^{-1}([a+1/n,b-1/n])\subset\bigcup_{n=1}^\infty f^{-1}((a,b))=f^{-1}((a,b)).$$这说明$$f^{-1}((a,b))=\bigcup_{n=1}^\infty\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}((a+1/n,b-1/n)).$$由于$f_k$是可测函数, 因此$f_k^{-1}((a+1/n,b-1/n))\in\mathscr{F}$. 这进一步说明$\displaystyle\bigcup_{k=m}^\infty f_k^{-1}((a+1/n,b-1/n))\in\mathscr{F}$. 于是$$\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}((a+1/n,b-1/n))=\bigcap_{m=1}^\infty\bigcup_{k=m}^\infty f_k^{-1}((a+1/n,b-1/n))\in\mathscr{F},$$因此$$f^{-1}((a,b))=\bigcup_{n=1}^\infty\lim_{m\to\infty}\bigcup_{k=m}^\infty f_k^{-1}((a+1/n,b-1/n))\in\mathscr{F}.$$这说明对于任意实数$a$, 有$$f^{-1}((-\infty,a))=f^{-1}\left(\bigcup_{n=1}^\infty(a-n,a)\right)=\bigcup_{n=1}^\infty f^{-1}((a-n,a))\in\mathscr{F}.$$之后我们证明$f^{-1}(\{-\infty\})\in\mathscr{F}$. 考虑$S_k=\{x|\exists n\in\mathbb{N}^*,f_n(x)<-k\}$. 那么$\displaystyle f^{-1}(\{-\infty\})=\bigcap_{k=1}^\infty S_k$. 而由于$\displaystyle S_k=\bigcup_{n=1}^\infty\{x|f_n(x)<-k\}=\bigcup_{n=1}^\infty f_n^{-1}([-\infty,-k))\in\mathscr{F}$, 那么$\displaystyle f^{-1}(\{-\infty\})=\bigcap_{k=1}^\infty S_k\in\mathscr{F}$. 这进一步说明对于任意实数$a$, 有$$f^{-1}([-\infty,a))=f^{-1}((-\infty,a)\cup\{-\infty\})=f^{-1}((-\infty,a))\cup f^{-1}(\{-\infty\})\in\mathscr{F}.$$那么再根据@ref(mt-thm-measurable-function-criterion), 可知$f$是可测函数.
> [!thm] {#mt-thm-real-pointwise-limit}
> 设可测空间$(X,\mathscr{F})$. 如果存在可测函数列$\{f_n\}_{n=1}^\infty$使得$f_n$点点收敛于$f$, 并且$f(X)\subset\mathbb{R}$, 那么$f$是有限值可测函数.

> [!thm] Doob-Dynkin引理 {#mt-thm-doob-dynkin}
> 设$g$是$(X,\mathscr{F})$到$(Y,\mathscr{G})$的可测映射, 根据@ref(mt-thm-preimage-sigma-algebra), 可知$g^{-1}(\mathscr{G})$必然是$X$上的$\sigma$域. 则$h$是$(X,g^{-1}(\mathscr{G}))$上的可测函数/有界可测函数当且仅当$\exists(Y,\mathscr{G})$上的可测函数/有界可测函数$f$, 使得$h=f\circ g$.

证明: 当$h=f\circ g$时, 根据@ref(mt-thm-measurable-composition), 显然$h$是$(X,g^{-1}(\mathscr{G}))$上的可测函数/有界可测函数. 这里只提供当$h$是$(X,g^{-1}(\mathscr{G}))$上的可测函数时, 必然存在$(Y,\mathscr{G})$上的可测函数$f$, 使得$h=f\circ g$的证明. 首先, 我们证明任取$a,b\in X$, 如果$g(a)=g(b)$, 那么必然有$h(a)=h(b)$. 首先我们有$\{h(a)\}\in\mathscr{B}_{\overline{\mathbb{R}}}$. 于是$h^{-1}(\{h(a)\})\in h^{-1}(\mathscr{B}_{\overline{\mathbb{R}}})$. 考虑到$h$是$(X,g^{-1}(\mathscr{G}))$上的可测函数, 那么有$h^{-1}(\mathscr{B}_{\overline{\mathbb{R}}})\subset g^{-1}(\mathscr{G})$. 这说明$h^{-1}(\{h(a)\})\in g^{-1}(\mathscr{G})$. 这说明存在$M\in\mathscr{G}$, 使得$h^{-1}(\{h(a)\})=g^{-1}(M)$. 考虑到很显然有$a\in h^{-1}(\{h(a)\})$, 这说明$g(a)\in M$. 于是根据$g(a)=g(b)$, 有$g(b)\in M$. 于是$b\in g^{-1}(M)=h^{-1}(\{h(a)\})$, 而这说明$h(b)\in\{h(a)\}$, 也就是$h(a)=h(b)$. 考虑到$h$是可测函数, 因此根据@ref(mt-thm-simple-approximation), 存在一组$(X,g^{-1}(\mathscr{G}))$上的简单函数列$\{h_n\}_{n=1}^\infty$收敛于$h$, 并且$\displaystyle h_n\geq\inf_{x\in X}h(x)$. 这里我们假设$\displaystyle\inf_{x\in X}h(x)\neq+\infty$. 不妨设$\displaystyle h_n=\sum_{i=1}^{t(n)}a_{n,i}I_{A_{n,i}}$, 其中$t:\mathbb{N}^*\to\mathbb{N}^*$, 每个$a_{n,i}\in\mathbb{R}$, 并且$a_{n,1}<a_{n,2}<\cdots<a_{n,t(n)}$, 每个$A_{n,i}$都属于$g^{-1}(\mathscr{G})$并且两两不相交, 以及$\displaystyle\bigcup_{i=1}^{t(n)}A_{n,i}=X$. 接下来我们证明一下任意$g(A_{n,i})\cap g(A_{n,j})=\emptyset$. 假设考虑两者的交集并非空集, 那么存在$a\in A_{n,i}$和$b\in A_{n,j}$, 使得$g(a)=g(b)\in g(A_{n,i})\cap g(A_{n,j})$. 考虑到$A_{n,i}\cap A_{n,j}=\emptyset$, 因此$a\neq b$. 由于我们之前已经证明过对于可测函数$h$, 当$g$的值相等时, $h$的值必然相等. 而这里每个$h_n$是简单函数, 也因此是可测函数, 于是必然有$h_n(a)=h_n(b)$. 而$h_{n}(a)=a_{n,i}$, $h_{n}(b)=a_{n,j}$, 因而$a_{n,i}=a_{n,j}$, 这和之前所假设的$a_{n,1}<a_{n,2}<\cdots<a_{n,t(n)}$相矛盾. 因此必然有$g(A_{n,i})\cap g(A_{n,j})=\emptyset$. 再考虑如下$(Y,\mathscr{G})$上的函数序列$$f_n:Y\to\mathbb{R},y\mapsto\begin{cases}a_{n,1}&y\in g(A_{n,1})\\a_{n,2}&y\in g(A_{n,2})\\\vdots\\a_{n,t(n)}&y\in g(A_{n,t(n)})\\a_{n,1}&y\in Y-g(X)\end{cases},$$容易验证$h_n=f_n\circ g$. 接下来我们证明每个$f_n$都是$(Y,\mathscr{G})$上的可测函数. 考虑到每个$A_{n,i}$都属于$g^{-1}(\mathscr{G})$, 因此令$A_{n,i}=g^{-1}(M_{n,i})$, $M_{n,i}\in \mathscr{G}$. 于是$$g(A_{n,i})=g(g^{-1}(M_{n,i}))=g(g^{-1}(Y-(Y-M_{n,i})))=g(X-g^{-1}(Y-M_{n,i}))=g(X)-(Y-M_{n,i}).$$接下来, 我们任取实数$a$. 当$a\leq a_{n,1}$时, $f_n^{-1}([-\infty,a))=\emptyset\in\mathscr{G}$. 当$a_{n,i}<a\leq a_{n,i+1}$时, $$\begin{align*}f_n^{-1}([-\infty,a))&=(Y-g(X))\cup\bigcup_{k=1}^ig(A_{n,k})\\&=(Y-g(X))\cup\bigcup_{k=1}^i(g(X)-(Y-M_{n,k}))\\&=Y-\bigcap_{k=1}^i(Y-M_{n,k})\\&\in\mathscr{G}.\end{align*}$$而当$a>a_{n,t(n)}$时, $f_n^{-1}([-\infty,a))=Y\in\mathscr{G}$. 由此可见, 始终有$f_n^{-1}([-\infty,a))\in\mathscr{G}$, 因而根据@ref(mt-thm-real-measurable-criterion), 每个$f_n$都是$(Y,\mathscr{G})$上的可测函数. 接下来我们证明$\{f_n\}_{n=1}^\infty$点态收敛. 很显然$f_n$可以改写为$$f_n:Y\to\mathbb{R},y\mapsto\begin{cases}h_n(x)&\exists x\in X,g(x)=y\\a_{n,1}&y\in Y-g(X)\end{cases}.$$那么对于任何$y\in Y$, 如果$\exists x\in X$, 使得$g(x)=y$, 那么由于$h_n(x)$收敛, 因此$f_n(y)$也必然收敛. 而如果$\nexists x\in X$, 使得$g(x)=y$, 那么$f_n(y)=a_{n,1}$. 如果$\displaystyle\inf_{x\in X}h(x)=-\infty$, 由于$h_n(x)$收敛于$h$, 因此$\displaystyle\lim_{n\to\infty}a_{n,1}=-\infty$. 而如果$\displaystyle\inf_{x\in X}h(x)\in\mathbb{R}$, 那么$\forall \epsilon>0$, 必然存在点$x$, 使得$\displaystyle\bigg|\lim_{n\to\infty}h_n(x)-\inf_{x\in X}h(x)\bigg|<\epsilon$. 考虑到恒有$a_{n,1}\leq h_n(x)$, 因此必然有$\displaystyle\lim_{n\to\infty}a_{n,1}<\inf_{x\in X}h(x)+\epsilon$. 再考虑到$\displaystyle h_n\geq\inf_{x\in X}h(x)$, 也就是$\displaystyle a_{n,1}\geq\inf_{x\in X}h(x)$, 于是我们有$\displaystyle\inf_{x\in X}h(x)\leq\lim_{n\to\infty}a_{n,1}<\inf_{x\in X}h(x)+\epsilon$. 考虑到$\epsilon$可以任意小, 于是$\displaystyle\inf_{x\in X}h(x)=\lim_{n\to\infty}a_{n,1}$. 这说明$f_n$在$Y-g(X)$上也点态收敛. 因此我们设$f_n\to f$, 并且根据@ref(mt-thm-pointwise-limit), 可知$f$必然可测. 于是$$h(x)=\lim_{n\to\infty}h_n(x)=\lim_{n\to\infty}f_n(g(x))=f(g(x)),$$命题得证.
> [!thm] {#mt-thm-functional-monotone-class}
> 设$\mathscr{A}$是$X$上的一个域, $\mathscr{M}$是一个由$X$上的广义实值函数(也就是可以取值为$\infty$)组成的单调类, 即满足如下性质:
>1. 对于任意$f,g\in\mathscr{M}$, 以及任意实数$a,b\in\mathbb{R}$, 如果$af+bg$有意义, 那么$af+bg\in\mathscr{M}$
>2. 对于任何一个$\mathscr{M}$中的函数序列$\{f_n\}_{n=1}^\infty$, 如果$f_n$单调递增地点点收敛于$f$, 那么$f\in\mathscr{M}$
>
如果对于任意$A\in\mathscr{A}$, 都有$I_A\in\mathscr{M}$, 那么所有$(X,\sigma(\mathscr{A}))$上的可测函数都属于$\mathscr{M}$.

证明: 考虑集合$S=\{A\in\sigma(\mathscr{A})|I_A\in\mathscr{M}\}$. 很显然对于任何一个单调非减的$S$中的序列$A_1\subset A_2\subset\cdots$, 很显然$\{I_{A_n}\}_{n=1}^\infty$也是一个单调递增的指示函数序列, 于是根据第二条性质, 立即有$\displaystyle I_{\bigcup_{i=1}^\infty A_i}\in\mathscr{M}$. 于是$\displaystyle\bigcup_{i=1}^\infty A_i\in S$. 再考虑所有单调非增的$S$中的序列$A_1\supset A_2\supset\cdots$, 于是$$A_1-A_1\subset A_1-A_2\subset A_1-A_3\subset\cdots,$$这说明$\{I_{A_1-A_n}\}_{n=1}^\infty=\{I_{A_1}-I_{A_n}\}_{n=1}^\infty$单调递增, 并且根据第一条性质, 有$I_{A_1}-I_{A_n}\in\mathscr{M}$, 于是$$I_{A_1}-I_{\bigcap_{i=1}^\infty A_i}=I_{A_1-\bigcap_{i=1}^\infty A_i}=\lim_{n\to\infty}(I_{A_1}-I_{A_n})\in\mathscr{M},$$而这又说明$$I_{\bigcap_{i=1}^\infty A_i}=I_{A_1}-(I_{A_1}-I_{\bigcap_{i=1}^\infty A_i})\in\mathscr{M}.$$于是$\displaystyle\bigcap_{i=1}^\infty A_i\in S$. 这说明$S$是一个单调类. 再考虑到对于任意$A\in\mathscr{A}$, 都有$I_A\in\mathscr{M}$, 于是$S\supset\mathscr{A}$, 再根据@ref(mt-thm-monotone-class-pi-lambda), 立即有$S\supset\sigma(\mathscr{A})$. 这说明任意$A\in\sigma(\mathscr{A})$, 都有$I_A\in\mathscr{M}$. 接下来再任取一个$(X,\sigma(\mathscr{A}))$上的可测函数$g$, 存在一组单调递增的简单函数序列$g_n^+$收敛于$g$的正部$g^+$, 和另一组单调递增的简单函数序列$g_n^-$收敛于$g$的正部$g^-$, 于是$g^+\in\mathscr{M}$, $g^-\in\mathscr{M}$. 这说明$g=g^+-g^-\in\mathscr{M}$.

> [!thm] {#mt-thm-functional-pi-lambda}
> 设$\mathscr{P}$是一个$\pi$系, $\mathscr{L}$是一个由$X$上的非负广义实值函数(也就是可以取值为$\infty$)组成的$\lambda$类, 即它具有如下性质:
>1. $1\in\mathscr{L}$
>2. 对于任意$f,g\in\mathscr{L}$, 以及任意实数$a,b\in\mathbb{R}$, 如果$af+bg$有意义并且$af+bg\geq0$, 那么$af+bg\in\mathscr{L}$
>3. 对于任何一个$\mathscr{L}$中的函数序列$\{f_n\}_{n=1}^\infty$, 如果$f_n$单调递增地点点收敛于$f$, 那么$f\in\mathscr{L}$
>
对每个$A\in\mathscr{P}$, 均有$I_A\in\mathscr{L}$, 那么一切$(X,\sigma(P))$上的非负可测函数均属于$\mathscr{L}$.

证明: 构造集合$S=\{A|A\in\sigma(P),I_A\in\mathscr{L}\}$. 那么由于$I_X=1\in\mathscr{L}$, 因此$X\in S$. 由于性质3, 因此$S$对可列并封闭. 再任取$A,B\in S$, 如果$A\supset B$, 那么$I_{A-B}=I_{A\cup B}-I_B\in\mathscr{L}$, 于是$A-B\in S$. 这说明$S$是一个$\lambda$类, 再考虑到$S\supset\mathscr{P}$, 而$\mathscr{P}$是一个$\pi$系, 那么根据@ref(mt-thm-monotone-class-pi-lambda), $S\supset\sigma(\mathscr{P})$, 于是任取$A\in\sigma(P)$, 都有$I_A\in\mathscr{L}$. 再考虑到一切$(X,\sigma(P))$上的非负可测函数都可以用$(X,\sigma(P))$上的单调非减的非负简单函数序列逼近, 因此一切$(X,\sigma(P))$上的非负可测函数均属于$\mathscr{L}$.
> [!thm] {#mt-thm-countable-interval-union}
> 任意无穷个非退化的区间的并必然可以写成至多可列个区间的并.

> [!thm] {#mt-thm-sliding-infimum}
> 对于任意$\mathbb{R}$上的函数$f:\mathbb{R}\to\overline{\mathbb{R}}$, 以及任意$a,b>0$, $\displaystyle g:\mathbb{R}\mapsto\overline{\mathbb{R}},x\mapsto\inf_{t\in[x-a,x+b]}f(t)$是Borel可测函数. 类似地, $\displaystyle\inf_{t\in[x-a,x)}f(t)$, $\displaystyle\inf_{t\in(x,x+b]}f(t)$, $\displaystyle\inf_{t\in[x-a,x)\cup(x,x+b]}f(t)$也是Borel可测函数.

证明: 任取$c\in\mathbb{R}$, 我们只需要证明$\displaystyle\left\{x\bigg|\inf_{t\in[x-a,x+b]}f(t)<c\right\}$可测即可. 而实际上, $$\left\{x\bigg|\inf_{t\in[x-a,x+b]}f(t)<c\right\}=\bigcup_{f(t)<c}[t-b,t+a],$$于是根据@ref(mt-thm-countable-interval-union), 可知结论成立.
> [!thm] {#mt-thm-continuity-set-borel}
> 对于任意$\mathbb{R}$上的函数$f:\mathbb{R}\to\overline{\mathbb{R}}$, 其连续点构成的集合必然是Borel可测的.

证明: 根据@ref(mt-thm-sliding-infimum), $\displaystyle x\mapsto\lim_{n\to\infty}\inf_{t\in[x-1/n,x+1/n]}f(t)$和$\displaystyle x\mapsto\lim_{n\to\infty}\sup_{t\in[x-1/n,x+1/n]}f(t)$都是可测函数. 那么$$S=\left\{x\bigg|\lim_{n\to\infty}\inf_{t\in[x-1/n,x+1/n]}f(t)=\lim_{n\to\infty}\sup_{t\in[x-1/n,x+1/n]}f(t)\right\}$$也必然是个Borel可测集. 而$S$中只有三种点. 第一种点是$f$的连续点. 第二种点是满足$$\lim_{n\to\infty}\inf_{t\in[x-1/n,x+1/n]}f(t)=\lim_{n\to\infty}\sup_{t\in[x-1/n,x+1/n]}f(t)=+\infty$$的点. 这种点构成的集合记作$A$, 那么$A$也是Borel可测的. 第三种点是$$\lim_{n\to\infty}\inf_{t\in[x-1/n,x+1/n]}f(t)=\lim_{n\to\infty}\sup_{t\in[x-1/n,x+1/n]}f(t)=-\infty$$的点. 这种点构成的集合记作$B$, 那么$B$也是Borel可测的. 于是$S-(A\cup B)$也是Borel可测的, 因此连续点构成的集合是Borel可测的.
> [!thm] {#mt-thm-local-decreasing-crossing}
> 设$f:\mathbb{R}\to\overline{\mathbb{R}}$是$\mathbb{R}$上的函数
> 1. 对于任意实数$a>0$, 设$S_a=\{x\in\mathbb{R}|\forall s\in(x-a,x),t\in(x,x+a),f(s)>f(x)>f(t)\}$, 那么$$\left(\bigcap_{n=1}^\infty\bigcup_{x\in S_a}(x-1/n,x+1/n)\right)-S_a$$这个集合中至多只有可列个点
> 2. 集合$$\begin{align*}&\bigcup_{m=1}^\infty\left(\left(\bigcap_{n=1}^\infty\bigcup_{x\in S_{1/m}}(x-1/n,x+1/n)\right)-S_{1/m}\right)\\\supset&\bigcup_{m=1}^\infty\left(\left(\bigcap_{n=1}^\infty\bigcup_{x\in S_{1/m}}(x-1/n,x+1/n)\right)-\bigcup_{k=1}^\infty S_{1/k}\right)\\=&\bigcup_{m=1}^\infty\bigcap_{n=1}^\infty\bigcup_{x\in S_{1/m}}(x-1/n,x+1/n)-\bigcup_{m=1}^\infty S_{1/m},\end{align*}$$因此$\displaystyle\bigcup_{m=1}^\infty\bigcap_{n=1}^\infty\bigcup_{x\in S_{1/m}}(x-1/n,x+1/n)-\bigcup_{m=1}^\infty S_{1/m}$中至多只有可列个点
> 3. $\displaystyle\bigcup_{m=1}^\infty S_{1/m}$是个Borel可测集

证明: 
1. 对于任意$\displaystyle t\in\left(\bigcap_{n=1}^\infty\bigcup_{x\in S_a}(x-1/n,x+1/n)\right)-S_a$, 必然存在某个实数序列$\{x_n\in S_a\}_{n=1}^\infty$, 使得$\displaystyle t\in(x_n-1/n,x_n+1/n)-S_a$. 换句话说必然有$\displaystyle\lim_{n\to\infty}x_n=t$. 我们此时来证明, 不可能同时存在$\{y_n\in S_a\}_{n=1}^\infty$和$\{z_n\in S_a\}_{n=1}^\infty$, 使得$y_n\uparrow t$, $z_n\downarrow t$. 假设存在这样的序列, 那么对于任意$t-a<s<t$, 必然存在$n$使得$s<y_n<t$. 那么此时必然有$y_n-a<s<y_n<t<y_n+a$. 于是$f(s)<f(y_n)<f(t)$. 那么同理对于任意$t<s<t+a$, 也有$f(t)<f(s)$. 因此$t\in S_a$, 而这直接和$\displaystyle t\in(x_n-1/n,x_n+1/n)-S_a$矛盾了. 换句话说, 对于任意一个$t$, 必然存在某个$\{y_n\in S_a\}_{n=1}^\infty$, $y_n\uparrow t$, 以及某个$\epsilon>0$, 使得$[t,t+\epsilon)$这个区间内不存在任何$S_a$中的点, 或者存在某个$\{z_n\in S_a\}_{n=1}^\infty$, $z_n\downarrow t$, 以及某个$\epsilon>0$, 使得$(t-\epsilon,t]$这个区间内不存在任何$S_a$中的点. 而满足这种条件的点必然至多可数个, 否则的话可以在每个区间内都找到一个有理数, 进而推出来有理数有不可数个这种矛盾.
2. 易证.
3. 易证.
> [!counterexample] {#mt-counterexample-right-strict-maximum}
> 设$f:\mathbb{R}\to\overline{\mathbb{R}}$是$\mathbb{R}$上的函数, 那么集合$\{x\in\mathbb{R}|\exists\epsilon>0,\forall t\in(x,x+\epsilon),f(x)>f(t)\}$不一定是一个Borel可测集. 例如, 我们考虑一个$[1,2]$中的一个Borel不可测集$A$, 然后定义$$f:\mathbb{R}\to\mathbb{R},x\mapsto\begin{cases}2-x&x\in A\\0&x\notin A\end{cases}.$$

> [!thm] {#mt-thm-differentiability-set-borel}
> 对于任意$\mathbb{R}$上的实数值函数$f$, 其可导的点所组成的集合(这里有两种理解, 可以允许导数值为$\pm\infty$也可以不允许导数值为$\pm\infty$)必然是Borel可测集. 我们记所有可导的点组成的集合为$A$. 我们考虑函数$g:A\to\overline{\mathbb{R}},x\mapsto f'(x)$, 那么这个函数也一定是Borel可测的.

证明: 考虑$\displaystyle\alpha_n:\mathbb{R}\to\overline{\mathbb{R}},x\mapsto\inf_{t\in[x-1/n,x)\cup(x,x+1/n]}\frac{f(t)-f(x)}{t-x}$, $\displaystyle\beta_n:\mathbb{R}\to\overline{\mathbb{R}},x\mapsto\sup_{t\in[x-1/n,x)\cup(x,x+1/n]}\frac{f(t)-f(x)}{t-x}$. 那么我们首先证明$\displaystyle\lim_{n\to\infty}\alpha_n$和$\displaystyle\lim_{n\to\infty}\beta_n$也是可测函数. 任取$b\in\mathbb{R}$, 必然有$$\left\{x\bigg|\lim_{n\to\infty}\alpha_n(x)\geq b\right\}=\bigcup_{n=1}^\infty\left\{x\bigg|\exists t\in[x-1/n,x)\cup(x,x+1/n],\frac{f(t)-f(x)}{t-x}\geq b\right\}.$$考虑函数$g:\mathbb{R}\to\mathbb{R},x\mapsto f(x)-bx$. 那么$$\begin{align*}&\bigcup_{n=1}^\infty\left\{x\bigg|\exists t\in[x-1/n,x)\cup(x,x+1/n],\frac{f(t)-f(x)}{t-x}\geq b\right\}\\=&\bigcup_{n=1}^\infty\left\{x|\exists t\in[x-1/n,x),g(t)\leq g(x)\text{或者}\exists t\in(x,x+1/n],g(t)\geq g(x)\right\}\\=&\mathbb{R}-\bigcap_{n=1}^\infty\{x\in\mathbb{R}|\forall s\in(x-1/n,x),t\in(x,x+1/n),g(s)>g(x)>g(t)\},\end{align*}$$而根据@ref(mt-thm-local-decreasing-crossing), 这个集合必然是Borel可测的. 因此$\displaystyle\lim_{n\to\infty}\alpha_n$是可测函数. 同理$\displaystyle\lim_{n\to\infty}\beta_n$是可测函数. 并且, 所有可导的点组成的集合就是$$\left\{x\bigg|\lim_{n\to\infty}\alpha_n(x)=\lim_{n\to\infty}\beta_n(x)\right\},$$而这个集合显然是可测集, 因此得证. 而$g$的可测性也是相当显然的, 因为这只需要证明对于任意实数$b$, $$\left\{x\bigg|\lim_{n\to\infty}\alpha_n(x)=\lim_{n\to\infty}\beta_n(x)\leq b\right\}$$可测即可.
