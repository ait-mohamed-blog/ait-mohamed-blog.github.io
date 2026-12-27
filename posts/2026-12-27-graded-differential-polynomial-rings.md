---
title: What degree does a variable have when it differentiates?
date: 2026-12-27
order: 8
category: Papers explained
papertitle: Graded differential polynomial rings
doi: 10.1002/mana.70286
status: Published in Mathematische Nachrichten
tags: noncommutative algebra, graded rings, Ore extensions, derivations
summary: When a polynomial variable acts on its coefficients by differentiation, it has a degree exactly when the derivation shifts all degrees by one element that commutes with them, and Jordan's simplicity criterion then has a graded form.
---

Differentiation lowers the degree of a polynomial by one, and multiplication by $x$ raises it by one. Write $t$ for the operator $d/dx$ and $x$ for the operator "multiply by $x$". The product rule says that $(xf)'=xf'+f$ for every polynomial $f$. As a relation between operators, this reads
$$tx=xt+1 .$$
Give $x$ the degree $1$ and $t$ the degree $-1$. Then the three terms $tx$, $xt$ and $1$ all have degree $0$, and the relation respects degrees. So every operator built from $x$ and $t$ splits into pieces, and each piece shifts the degree of polynomials by a fixed amount.

This works for two reasons. The derivative lowers every degree by the same amount, and degrees are integers, which can be added in any order. In algebra, one also uses degrees that belong to a group where the order of multiplication matters, and derivations that move different degrees by different amounts. Does a variable that differentiates still have a degree? And if it does, what can be learnt about the new ring by looking only at the pieces?

The paper answers the first question completely for derivations that send each piece into a single piece. The variable has a degree exactly when the derivation shifts all degrees by one and the same element of the group, and this element commutes with every degree that occurs. For the second question, it gives tests, and in characteristic zero they can be carried out on the coefficients alone.

<!--more-->

## The problem in simple words

Polynomials are sorted by their degree. The degree is useful because it behaves well: when we multiply two terms, the degrees add up. In algebra one sorts the elements of a ring in the same way, but the degrees are taken in a group. The degrees $0,1,2,\dots$ are replaced by the elements of the group, and addition by the group law. Such a sorting is called a grading.

We start with a graded ring $R$ and a derivation $\delta$ on it, that is, a map that satisfies the product rule of the derivative. From these we build a larger ring, whose elements are polynomials in a new variable $t$. The variable acts as the derivation: moving $t$ past a coefficient $x$ adds the term $\delta(x)$.

There are two questions. Does $t$ have a degree, so that the larger ring is also graded? If so, how can we recognize that this ring is simple, or prime, by looking only at $R$ and $\delta$? We first treat the operator $d/dx$, where everything can be computed. Then we see on two small examples what can go wrong, and this leads to the conditions of the theorems.

## The operators $x$ and $d/dx$

The powers $1,x,x^2,\dots$ form a ladder. The operator $x$ climbs one step, and $t=d/dx$ goes down one step and multiplies by the exponent.

```tikz The two operators on the powers of $x$. Multiplication by $x$ (green) climbs one step. The derivative $t$ (orange) goes down one step and multiplies by the number on the arrow.
\begin{tikzpicture}[>={Stealth[length=5pt]},line width=.8pt]
\foreach \n/\l in {0/1,1/x,2/x^2,3/x^3,4/x^4} \node[draw=mute,circle,minimum size=9mm,inner sep=0pt] (n\n) at (2.35*\n,0) {$\l$};
\foreach \n/\m in {0/1,1/2,2/3,3/4} {
 \draw[->,leaf] (n\n) to[bend left=32] node[above]{\small $x$} (n\m);
 \draw[->,ochre] (n\m) to[bend left=32] node[below]{\small $\times\m$} (n\n);
}
\node[ochre] at (-1.25,-.62) {\small $t(1)=0$};
\node at (10.6,0) {$\cdots$};
\end{tikzpicture}
```

A product of operators climbs and goes down, and only the total matters for the degree. The operator $x^at^i$ sends $x^n$ to a multiple of $x^{n+a-i}$, so its degree is $a-i$. If we draw the operators $x^at^i$ as points of a grid, all those of the same degree lie on a diagonal.

For example, $x^3t^2$ sends $x^5$ to $5\cdot4\,x^3$ after two derivatives, and then to $20\,x^6$. It has climbed one step in total, and its degree is $3-2=1$.

A product must stay on its diagonal, even though it is not a single monomial. Let us compute $t^2x^2$, which has degree $0$. Apply the rule $tx=xt+1$, or differentiate $x^2f$ twice:
$$(x^2f)''=x^2f''+4xf'+2f .$$
Hence
$$t^2x^2=x^2t^2+4\,xt+2 .$$
The three monomials $x^2t^2$, $xt$ and $1$ all have degree $0$.

We can check the formula on a power $x^n$. The left side multiplies by $x^2$ and differentiates twice, which gives $(n+2)(n+1)\,x^n$. On the right side, $x^2t^2$ gives $n(n-1)\,x^n$, the term $4xt$ gives $4n\,x^n$, and the last term gives $2x^n$. The sum of the coefficients is $n^2-n+4n+2=n^2+3n+2=(n+2)(n+1)$.

```tikz The monomials $x^at^i$. Each diagonal carries one degree $a-i$, written at its end. The product $t^2x^2$ spreads over three points of the diagonal of degree $0$, with coefficients $1$, $4$ and $2$.
\begin{tikzpicture}[line width=.6pt,>=Stealth]
\draw[->,mute] (-.4,0)--(5.4,0) node[right,black]{\small power $a$ of $x$};
\draw[->,mute] (0,-.4)--(0,3.9) node[above,black]{\small power $i$ of $t$};
\draw[mute,densely dashed] (0,2)--(1.4,3.4) node[above right=-2pt]{\small $-2$};
\draw[mute,densely dashed] (0,1)--(2.4,3.4) node[above right=-2pt]{\small $-1$};
\draw[leaf,line width=1.4pt] (0,0)--(3.4,3.4) node[above right=-2pt]{\small $0$};
\draw[mute,densely dashed] (1,0)--(4.4,3.4) node[above right=-2pt]{\small $1$};
\draw[mute,densely dashed] (2,0)--(4.6,2.6) node[above right=-2pt]{\small $2$};
\foreach \a in {0,...,4} \foreach \i in {0,...,3} \fill (\a,\i) circle (1.6pt);
\foreach \a/\c in {0/2,1/4,2/1} {\fill[leaf] (\a,\a) circle (3.4pt); \node[leaf] at (\a+.3,\a-.2) {\small $\c$};}
\end{tikzpicture}
```

When the coefficients lie in a field $k$ of characteristic zero, the ring of all these operators is the first **Weyl algebra** $A_1(k)$. Over any field, $A_1(k)$ is defined by the generators $x,t$ and the relation $tx=xt+1$. Its elements are the finite sums $\sum_i p_i(x)\,t^i$. They look like polynomials in $t$ whose coefficients are polynomials in $x$, except that $t$ does not commute with its coefficients.

## Where these questions come from

Replace $k[x]$ by a ring $R$ with identity, and $d/dx$ by a **derivation** $\delta$ of $R$, that is, an additive map with $\delta(xy)=\delta(x)y+x\delta(y)$. The **differential polynomial ring** $R[t;\delta]$ consists of the polynomials $\sum_i x_it^i$ with coefficients $x_i\in R$ written on the left, multiplied according to the rule
$$t\,x = x\,t+\delta(x)\qquad (x\in R).$$
Moving a power of $t$ across a coefficient produces a binomial formula,
$$t^n x=\sum_{k=0}^n\binom nk\,\delta^k(x)\,t^{n-k}.$$
For $\delta=0$ this is the ordinary polynomial ring $R[t]$. For $R=k[x]$ and $\delta=d/dx$ it is the Weyl algebra.

For $n=2$ the binomial formula reads $t^2x=x\,t^2+2\,\delta(x)\,t+\delta^2(x)$. It is obtained by applying the rule twice:
$$\begin{aligned}t\,(tx)&=t\,(xt+\delta(x))=(tx)\,t+t\,\delta(x)\\&=x\,t^2+\delta(x)\,t+\delta(x)\,t+\delta^2(x).\end{aligned}$$
Each $t$ either passes the coefficient or differentiates it, and the binomial coefficient counts the ways to choose.

Ore introduced these rings in 1933. Their ideal theory was worked out much later. In his 1975 thesis, Jordan showed that in characteristic zero $R[t;\delta]$ is simple, meaning that it has no two-sided ideal except $0$ and itself, if and only if two conditions hold. The ring $R$ has no nontrivial $\delta$-stable ideal, and $\delta$ is not inner, that is, not of the form $x\mapsto rx-xr$ for an element $r$ of $R$. In an article of the same year he proved that $R[t;\delta]$ is prime if and only if $R$ is $\delta$-prime. A ring is prime if the product of two nonzero ideals is never zero, and $\delta$-prime if this holds for $\delta$-stable ideals. Cauchon studied chain conditions in the Paris algebra seminar of 1977–78, and Lam and Leroy studied principal one-sided ideals in 2000. Öinert, Richter and Silvestrov gave in 2013 a simplicity criterion valid in every characteristic, in which the centre of the ring replaces the condition on $\delta$.

Gradings on polynomial rings have a history of their own. Chadeyras (1970) and Krasner (1980) considered compatibility questions in settings more general than gradings by groups. On the side of derivations, Kanunnikov introduced homogeneous derivations of graded rings in 2018. They are the subject of two other posts, one on [commutativity theorems](homogeneous-derivations.html) and one on their [generalized version](generalized-homogeneous-derivations.html).

The Weyl algebra suggests that these two histories should meet. It is a differential polynomial ring, it is graded, and its grading comes from that of $k[x]$. What was missing was a systematic study of $R[t;\delta]$ as a ring graded by an arbitrary group. The paper provides it. It determines when the grading exists, and then proves graded versions of the theorems on simplicity, primality and chain conditions.

## Two obstructions

Let $\Gamma$ be a group, written multiplicatively, with identity $e$. A ring $R$ is **$\Gamma$-graded** if it is a direct sum $R=\bigoplus_{\tau\in\Gamma}R_\tau$ with $R_\sigma R_\tau\subseteq R_{\sigma\tau}$. The elements of $R_\tau$ are homogeneous of degree $\tau$. The **support** $\Gamma_R$ is the set of the degrees that occur, that is, of those $\tau$ with $R_\tau\neq0$. For $k[x]$ with $\deg x=1$, the group is $\Z$ and the support is $\{0,1,2,\dots\}$.

A derivation is **homogeneous** if it sends each component $R_\tau$ into a single component. This is a natural condition to impose, and it is not enough. The first obstruction is that the shift may depend on the component.

::: example A derivation with two shifts
Let $R$ be the ring of upper triangular $2\times2$ matrices over a field, graded by $\Z/2$ with the diagonal matrices in degree $0$ and $e_{12}$ in degree $1$. The map
$$d\begin{pmatrix}a&b\\0&c\end{pmatrix}=\begin{pmatrix}0&a+b-c\\0&0\end{pmatrix}$$
is a homogeneous derivation: everything lands in degree $1$. In $R[t;d]$ we find
$$t\,e_{11}=e_{11}t+e_{12},\qquad t\,e_{12}=e_{12}t+e_{12}.$$
If $t$ had a degree $\gamma$ and both relations were homogeneous, the first would give $\gamma=1$ and the second $\gamma=0$.
:::

This derivation is the sum of two others. The first one is $x\mapsto e_{11}x-xe_{11}$, which sends $e_{12}$ to itself and shifts degrees by $0$. The second one is $x\mapsto xe_{12}-e_{12}x$, which sends $e_{11}$ to $e_{12}$ and shifts degrees by $1$. Each of them would give a degree to $t$, but these degrees are different.

```tikz The derivation $d$ on the graded pieces. The green arrows shift the degree by $1$, the red one shifts it by $0$. The variable $t$ would need both degrees.
\begin{tikzpicture}[>={Stealth[length=5.5pt]},line width=.9pt]
\draw[mute,rounded corners=4pt] (-1.1,-1.25) rectangle (1.1,1.25);
\draw[mute,rounded corners=4pt] (4.1,-1.25) rectangle (6.3,1.25);
\node at (0,-1.6) {\small degree $0$};
\node at (5.2,-1.6) {\small degree $1$};
\node (a) at (0,.6) {$e_{11}$};
\node (c) at (0,-.6) {$e_{22}$};
\node (b) at (5.2,0) {$e_{12}$};
\draw[->,leaf] (a) -- (b);
\draw[->,leaf] (c) -- (b);
\draw[->,rust] (b) to[out=35,in=-35,looseness=9] node[right]{\small shift $0$} (b);
\node[leaf] at (2.6,0) {\small shift $1$};
\end{tikzpicture}
```

The second obstruction comes from the group. For $x$ of degree $\tau$ and $t$ of degree $\gamma$, the product $tx$ has degree $\gamma\tau$ and the product $xt$ has degree $\tau\gamma$. If the relation $tx=xt+\delta(x)$ is to be homogeneous, these must agree.

This already matters for $\delta=0$. In the group algebra $kS_3$, each element $\tau$ of the symmetric group $S_3$ has degree $\tau$. Let $\sigma$ be a $3$-cycle and $\eta$ a transposition. Suppose that the variable of the ordinary polynomial ring $kS_3[t]$ has degree $\eta$. Then $t\sigma=\sigma t$ would have both degrees $\eta\sigma$ and $\sigma\eta$, which are different.

```tikz The group $S_3$. Following $\sigma$ then $\eta$, or $\eta$ then $\sigma$, leads from $e$ to two different elements. So $\sigma t$ and $t\sigma$ cannot have the same degree if $\deg t=\eta$.
\begin{tikzpicture}[>={Stealth[length=5.5pt]},line width=.7pt,v/.style={circle,draw=mute,fill=white,minimum size=9mm,inner sep=0pt}]
\node[v] (e) at (0,0) {$e$};
\node[v] (s) at (3.1,1.9) {$\sigma$};
\node[v] (s2) at (0,3.8) {$\sigma^2$};
\node[v] (n) at (-3.1,0) {$\eta$};
\node[v,draw=rust,fill=sand] (sn) at (6.2,1.9) {$\sigma\eta$};
\node[v,draw=rust,fill=sand] (ns) at (-3.1,3.8) {$\eta\sigma$};
\draw[mute] (s2)--(e) (s2)--(s) (s2)--(ns);
\draw[->,leaf,line width=1.3pt] (e)-- node[below right=-1pt]{\small $\cdot\,\sigma$} (s);
\draw[->,ochre,line width=1.3pt] (s)-- node[below]{\small $\cdot\,\eta$} (sn);
\draw[->,ochre,line width=1.3pt] (e)-- node[below]{\small $\cdot\,\eta$} (n);
\draw[->,leaf,line width=1.3pt] (n)-- node[left]{\small $\cdot\,\sigma$} (ns);
\node[rust,right] at (6.75,1.9) {\small degree of $\sigma t$};
\node[rust,left] at (-3.65,3.8) {\small degree of $t\sigma$};
\end{tikzpicture}
```

## The degree of the variable

The goal of this section is to determine when $t$ has a degree. We first say which gradings we accept.

::: definition Good grading
A $\Gamma$-grading on $R[t;\delta]$ is *good* if $t$ is homogeneous, the inclusion $R\hookrightarrow R[t;\delta]$ is a graded homomorphism, and the relation $tx=xt+\delta(x)$ is homogeneous for homogeneous $x$.
:::

A graded homomorphism is one that preserves degrees. So a good grading keeps the degrees of $R$ and gives a degree to $t$. The two failures above suggest two conditions. Write $C_\Gamma(\Gamma_R)$ for the set of elements of $\Gamma$ that commute with every element of the support. For $\gamma\in C_\Gamma(\Gamma_R)$, a **$\gamma$-derivation** is a derivation with
$$\delta(R_\tau)\subseteq R_{\tau\gamma}\qquad\text{for all }\tau\in\Gamma_R,$$
and $\mathrm{Der}_\gamma(R)$ denotes the set of these. So $d/dx$ on $k[x]$ is a $(-1)$-derivation in additive notation. These two conditions are necessary and sufficient.

::: theorem Propositions 2.1 and 2.2 (existence and uniqueness)
Let $R$ be a $\Gamma$-graded ring and $\delta$ a homogeneous derivation of $R$. Then $R[t;\delta]$ has a good grading with $\deg t=\gamma$ if and only if $\gamma\in C_\Gamma(\Gamma_R)$ and $\delta\in\mathrm{Der}_\gamma(R)$. The grading is then
$$R[t;\delta]_\tau=\bigoplus_{i\ge0}R_{\tau\gamma^{-i}}\,t^i,$$
and it is the only $\Gamma$-grading for which the inclusion of $R$ is graded and $t$ has degree $\gamma$. If $\delta\neq0$, then $\gamma$ is determined by $\delta$.
:::

The formula says that $xt^i$ has degree $\tau$ when $x$ has degree $\tau\gamma^{-i}$. For the Weyl algebra, $\gamma^{-i}$ is $+i$ in additive notation, and the component of degree $0$ is spanned by the monomials $x^it^i$. This is the green diagonal of the picture. The centralizer enters when one multiplies two terms, because a power of $\gamma$ has to cross the degree of the second coefficient.

It is useful to see where the two conditions are used. Take $x$ of degree $\tau$. The term $tx$ should have degree $\gamma\tau$. On the other side of the rule, $xt$ has degree $\tau\gamma$ and $\delta(x)$ has degree $\tau\gamma$ because $\delta$ is a $\gamma$-derivation. So all three terms have the same degree as soon as $\gamma\tau=\tau\gamma$. The first condition compares $tx$ and $xt$, and the second one compares $xt$ and $\delta(x)$.

Neither condition follows from the other. The triangular matrices have no common shift, although $\Z/2$ is commutative. The group algebra $kS_3$ has the shift $\eta$, since $\delta=0$ admits every shift, but $\eta$ does not commute with $\sigma$. The paper also gives an example of this second kind with $\delta\neq0$ (Example 2.4).

Asking that $\gamma$ commute with the support is weaker than asking that $\gamma$ be central in $\Gamma$. An example below uses the difference.

::: plain
A variable that differentiates takes the degree by which the derivation moves things. For this to make sense, the derivation must move everything by the same amount, and this amount must commute with all the degrees of the coefficients. When both hold, the degree of the variable is forced, and so is the degree of every polynomial term.
:::

## Maps out of the ring

A map out of an ordinary polynomial ring is determined by the image of the variable. We need the same tool here, because it produces isomorphisms and evaluation maps without computation. The only restriction is that the image of $t$ must behave like $t$. Consider triples $(S,\phi,u)$ where $S$ is a $\Gamma$-graded ring, $\phi\colon R\to S$ is a graded homomorphism and $u\in S_\gamma$ satisfies
$$u\,\phi(x)-\phi(x)\,u=\phi(\delta(x))\qquad(x\in R).$$

::: theorem Theorem 1.9 (universal property)
Let $\gamma\in C_\Gamma(\Gamma_R)$ and $\delta\in\mathrm{Der}_\gamma(R)$. The ring $R[t;\delta]$, with its inclusion of $R$ and the element $t$, is the initial object among these triples. In particular:

1. $\gamma$-derivations that are conjugate under a graded automorphism of $R$ give graded isomorphic rings;
2. adding to $\delta$ an inner derivation $\delta_r(x)=rx-xr$ with $r\in R_\gamma$ does not change $R[t;\delta]$ up to graded isomorphism;
3. $M_n(R)[t;\hat\delta]\cong_{\mathrm{gr}}M_n(R[t;\delta])$, where $\hat\delta$ is $\delta$ applied to each entry.
:::

"Initial object" means that for each triple there is exactly one graded homomorphism $\hat\phi\colon R[t;\delta]\to S$ that extends $\phi$ and sends $t$ to $u$. For instance, let $S$ be the ring of operators on $k[x]$ generated by $d/dx$ and the multiplications by polynomials. Then $\phi$ sends a polynomial to the multiplication by it, $u$ is the operator $d/dx$, and the relation required of $u$ is the product rule.

```tikz The universal property. The dashed map is unique once $u$ is chosen.
\begin{tikzcd}[column sep=large,row sep=large]
R \arrow[r,hook]\arrow[dr,"\phi"'] & R[t;\delta]\arrow[d,dashed,leaf,"\hat\phi"]\arrow[r,phantom,"\ni"{pos=.35}] & t\arrow[d,mapsto,leaf]\\
 & S\arrow[r,phantom,"\ni"{pos=.35}] & u
\end{tikzcd}
```

For the second consequence, the element $t-r$ is again homogeneous of degree $\gamma$, and its commutator with $x$ is $\delta(x)-\delta_r(x)$. This explains why the relevant notion of "inner" takes the degree into account. We call $\delta$ **$\gamma$-inner** if $\delta=\delta_r$ with $r\in R_\gamma$, and **$\gamma$-outer** otherwise. When $\delta=\delta_r$ is $\gamma$-inner, the universal property gives a graded evaluation map $R[t;\delta]\to R$ with $t\mapsto r$. Its kernel contains $t-r$ and does not contain $1$, so it is a proper nonzero graded ideal.

For instance, let $R=M_2(k)$ be the ring of $2\times2$ matrices, graded by $\mathbb Z$ with $e_{12}$ in degree $1$, $e_{21}$ in degree $-1$ and the diagonal matrices in degree $0$. Let $\delta(x)=e_{12}x-xe_{12}$. In $R[t;\delta]$ the element $s=t-e_{12}$ satisfies
$$sx-xs=\delta(x)-(e_{12}x-xe_{12})=0 .$$
So $s$ commutes with all matrices, and $R[t;\delta]$ is the ordinary polynomial ring $M_2(k)[s]$. The multiples of $s$ form a proper graded ideal, although $M_2(k)$ has no ideal except $0$ and itself.

## Graded ideals of the Weyl algebra

In this section, we explain the simplicity criterion. We start with a computation in the Weyl algebra, where the general argument is already present.

An ideal of a graded ring is **graded** if it contains the homogeneous components of each of its elements. Let us look for a graded two-sided ideal $\mathfrak a$ of the Weyl algebra, with $k$ of characteristic zero, that contains the element $f=xt+3$ of degree $0$. Since $\mathfrak a$ is two-sided, it also contains the commutators of $f$ with $t$ and $x$. The relation $tx-xt=1$ gives
$$tf-ft=(tx-xt)\,t=t .$$
So $t\in\mathfrak a$. One more commutator gives $tx-xt=1\in\mathfrak a$, and $\mathfrak a$ is the whole ring.

Two things happened. The first commutator replaced the leading coefficient of $f$, which was $x$, by its derivative $1$. The second one lowered the power of $t$. This is the general mechanism. In a ring $R[t;\delta]$, the descent to $1$ can fail for two reasons. The leading coefficients may stay in a proper ideal of $R$, or some element of positive degree in $t$ may commute with everything.

Let us repeat the computation with $f=x^2t^2$. The commutator with $t$ gives $tf-ft=2x\,t^2$, and a second one gives $2t^2$. The coefficient is now a constant. The commutator with $x$ gives $2(t^2x-xt^2)=4t$, and one more gives $4$. In characteristic zero $4$ is invertible, so the ideal is again the whole ring. In characteristic $2$ the first commutator is already zero, and the argument gives nothing.

We need names for these situations. A graded ring is **gr-simple** if it has no graded ideals except $0$ and itself. The prefix $\delta$ restricts attention to ideals stable under $\delta$. For instance, in characteristic zero $k[x]$ is not gr-simple, since every $(x^n)$ is a graded ideal, but it is $\delta$-gr-simple for $\delta=d/dx$. Differentiating $x^n$ repeatedly leads to a nonzero constant. A **graded field** is a graded ring in which every nonzero homogeneous element is invertible.

::: theorem Theorem 1.10, parts (2) and (3) (gr-simplicity)
Let $R$ be a $\Gamma$-graded ring, $\gamma\in C_\Gamma(\Gamma_R)$ and $\delta\in\mathrm{Der}_\gamma(R)$.

- If $\operatorname{char}R=0$, then $R[t;\delta]$ is gr-simple if and only if $R$ is $\delta$-gr-simple and $\delta$ is $\gamma$-outer.
- Suppose that the centre $Z(R[t;\delta])$ is a graded subring. Then $R[t;\delta]$ is gr-simple if and only if $R$ is $\delta$-gr-simple and $Z(R[t;\delta])$ is a graded field, that is, every nonzero homogeneous element of it is invertible.
:::

The first statement is Jordan's criterion in graded form. It replaces a question about polynomials of every degree in $t$ by two checks on $R$. For the Weyl algebra in characteristic zero both hold: $k[x]$ is $\delta$-gr-simple, and $d/dx$ is outer because $k[x]$ is commutative and all its inner derivations are zero.

To apply it, we check two things. First, we take a nonzero homogeneous element of $R$ and see whether, by multiplying it and applying $\delta$ several times, we can always reach $1$. Second, we ask whether $\delta$ is a commutator with some element of degree $\gamma$. If the first answer is yes and the second is no, the ring is gr-simple.

The second statement has no hypothesis on the characteristic and is modelled on the criterion of Öinert, Richter and Silvestrov. Its assumption on the centre holds automatically when $\Gamma$ is abelian. We omit the other parts of the theorem, which treat stability under the three operations of Theorem 1.9 and a two-step construction $R[t;0][s;d/dt]$.

The characteristic cannot be ignored in the first statement.

::: example Why the characteristic matters
Take $R=k[x,x^{-1}]$ with $\deg x=1$, $\delta=d/dx$ and $k$ of characteristic $p>0$. Every nonzero homogeneous element of $R$ is invertible, so $R$ is gr-simple. It is commutative and $\delta\ne0$, so $\delta$ is outer. Yet $\delta^p=0$, and the binomial formula gives
$$t^px=x\,t^p+\delta^p(x)=x\,t^p .$$
Hence $t^p$ is central and homogeneous of degree $-p$. It is not invertible, because the $t$-degree is additive in this ring. The centre is not a graded field, and $R[t;\delta]$ is not gr-simple.
:::

In this example, the descent used above gets stuck at $t^p$, because its commutators with $x$ and $t$ are zero. The central monomials form a lattice, and the ideal generated by $t^p$ is proper.

```tikz The monomials $x^at^i$ of $k[x,x^{-1}][t;d/dx]$ in characteristic $3$. The large points are the central ones, $x^{3m}t^{3n}$. Those in green are invertible. The red ones are not, and each of them generates a proper graded ideal.
\begin{tikzpicture}[line width=.6pt,>=Stealth,scale=.78]
\draw[->,mute] (-4.6,0)--(5.4,0) node[right,black]{\small $a$};
\draw[->,mute] (0,-.5)--(0,4.9) node[above,black]{\small $i$};
\fill[sand,opacity=.6] (-4.45,2.6) rectangle (4.95,4.45);
\foreach \a in {-4,...,4} \foreach \i in {0,...,4} \fill[mute] (\a,\i) circle (1.5pt);
\foreach \a in {-3,0,3} {\fill[leaf] (\a,0) circle (4.2pt); \fill[rust] (\a,3) circle (4.2pt);}
\node[leaf,below] at (-3,-.12) {\small $x^{-3}$};
\node[leaf,below right] at (0,-.08) {\small $1$};
\node[leaf,below] at (3,-.12) {\small $x^{3}$};
\node[rust,below] at (-3,2.95) {\small $x^{-3}t^3$};
\node[rust,below right] at (0,2.95) {\small $t^3$};
\node[rust,below] at (3,2.95) {\small $x^3t^3$};
\node[rust,right] at (5.05,3.5) {\small ideal generated by $t^3$};
\end{tikzpicture}
```

## Primality and chain conditions

Two other classical properties pass from $R$ to $R[t;\delta]$. A graded ring is **gr-prime** if a product of two nonzero graded ideals is never zero. It is **gr-right-Noetherian** if ascending chains of graded right ideals stop.

::: theorem Theorems 1.11 and 1.12 (gr-primality, gr-Noetherianity)
Let $R$ be a $\Gamma$-graded ring, $\gamma\in C_\Gamma(\Gamma_R)$ and $\delta\in\mathrm{Der}_\gamma(R)$.

- The ring $R[t;\delta]$ is gr-prime if and only if $R$ is $\delta$-gr-prime. In particular it is gr-prime when $R$ is.
- If $R$ is gr-right-Noetherian, then so is $R[t;\delta]$, and likewise on the left.
:::

For $\delta=0$ the last statement is a graded Hilbert basis theorem. In the first one, the derivation can compensate a defect of $R$, as a small example shows.

::: example A nilpotent ideal that is not stable
Let $k$ have characteristic $2$ and $R=k[x]/(x^2)$ with $\deg x=1$. Since $(x^2)'=2x=0$, the derivative $\delta=d/dx$ is well defined on $R$. The graded ideal $(x)$ has square zero, so $R$ is not gr-prime. But $\delta(x)=1$, so $(x)$ is not $\delta$-stable, and the only $\delta$-stable graded ideals are $0$ and $R$. Hence $R$ is $\delta$-gr-prime, and $R[t;\delta]$ is gr-prime by the theorem. One sees the effect on a product:
$$x\,t\,x=x(xt+1)=x\neq0,\qquad\text{although }x\cdot x=0 .$$
:::

## Why it is true: read the leading coefficients

All three results compare graded ideals of $R[t;\delta]$ with graded ideals of $R$. In one direction, a $\delta$-stable graded ideal $\mathfrak b$ of $R$ gives the ideal $\mathfrak b[t;\delta]$ of polynomials with coefficients in $\mathfrak b$. In the other, a graded ideal $\mathfrak a$ of $R[t;\delta]$ gives, for each $n$, the set $\mathcal L_n(\mathfrak a)$ of leading coefficients of its elements of $t$-degree $n$, together with $0$.

```tikz The two passages between ideals. Lemma 2.10 says that the lower arrow has the stated target.
\begin{tikzpicture}[>=Stealth,line width=.8pt,every node/.style={font=\small}]
\node[draw=leaf,fill=tint,rounded corners=2pt,align=center,inner sep=6pt] (A) at (0,0) {$\delta$-stable graded\\ ideals of $R$};
\node[draw=ochre,fill=sand,rounded corners=2pt,align=center,inner sep=6pt] (B) at (7,0) {graded ideals\\ of $R[t;\delta]$};
\draw[->] ([yshift=5pt]A.east)--node[above]{$\mathfrak b\longmapsto \mathfrak b[t;\delta]$}([yshift=5pt]B.west);
\draw[->] ([yshift=-5pt]B.west)--node[below]{$\mathcal L_n(\mathfrak a)\longleftarrow\!\shortmid \mathfrak a$}([yshift=-5pt]A.east);
\end{tikzpicture}
```

Lemma 2.10 states that $\mathcal L_n(\mathfrak a)$ is again a graded ideal stable under $\delta$. Stability comes from the commutator with $t$, as in the computation with $xt+3$. If $f=xt^n+\cdots$ lies in $\mathfrak a$, then so does
$$tf-ft=\delta(x)\,t^n+\cdots .$$

**Simplicity.** Let $\mathfrak a\neq0$ be a graded ideal and $n$ the smallest $t$-degree of a nonzero element. If $R$ is $\delta$-gr-simple, then $\mathcal L_n(\mathfrak a)=R$ contains $1$. Taking a homogeneous component, we find in $\mathfrak a$ a monic element
$$f=t^n+x_{n-1}t^{n-1}+\cdots+x_0$$
which is homogeneous of degree $\gamma^n$, so that $x_{n-1}\in R_\gamma$. For $c\in R$ the element $fc-cf$ lies in $\mathfrak a$ and has smaller $t$-degree, so it vanishes. Its coefficient at $t^{n-1}$ is
$$n\,\delta(c)+x_{n-1}c-c\,x_{n-1}=0 .$$
Suppose $n>0$. In characteristic zero, $\delta$-gr-simplicity makes $n$ invertible in $R$ (Lemma 2.12), and the equation says that $\delta=\delta_r$ with $r=-\tfrac1n x_{n-1}\in R_\gamma$. If $\delta$ is $\gamma$-outer this is impossible, hence $n=0$ and $1\in\mathfrak a$. The grading is used here to place $r$ in the component $R_\gamma$. The converse uses the ideals $\mathfrak b[t;\delta]$ and the evaluation map $t\mapsto r$ (Proposition 3.3).

**Simplicity without the characteristic.** One cannot divide by $n$. But the same $f$ also commutes with $t$, by minimality again, so it is a nonzero central element of $\mathfrak a$. This is Proposition 3.6. If all nonzero homogeneous central elements are invertible, then $1\in\mathfrak a$.

**Primality.** If $\mathfrak a\mathfrak b=0$, then $\mathcal L_n(\mathfrak a)\,\mathcal L_m(\mathfrak b)=0$ for the minimal degrees $n$ and $m$, and $\delta$-gr-primality of $R$ forbids this when $\mathfrak a$ and $\mathfrak b$ are nonzero.

**Chain conditions.** The Noetherian case follows the usual proof of the basis theorem, with the leading coefficients of one-sided ideals.

::: plain
To understand an ideal of polynomials, look at the leading coefficients of its elements of lowest degree. They form an ideal of the coefficient ring, and the derivation maps this ideal into itself. If the coefficient ring has no such ideal except the zero ideal and the whole ring, the ideal of polynomials contains an element that starts with a pure power of the variable. Either this power is zero and the ideal is everything, or the derivation was a disguised commutator.
:::

## A degree that is not central

Example 3.5 of the paper shows the criterion at work when $\gamma$ commutes with the support but not with the whole group. Let $\mathbb F$ be a field of characteristic zero and
$$\begin{aligned}\Gamma&=D_\infty=\langle a,s\mid s^2=e,\ sas^{-1}=a^{-1}\rangle,\\ R&=M_2(\mathbb F)[x,x^{-1}],\end{aligned}$$
where $x$ is a central variable and $R_{a^k}=M_2(\mathbb F)\,x^k$. The group $D_\infty$ is the infinite dihedral group. The support is the subgroup $\langle a\rangle$. It is its own centralizer in $D_\infty$, whereas the centre of $D_\infty$ is trivial. Put $\gamma=a^{-1}$ and
$$\delta(Mx^k)=k\,Mx^{k-1}\qquad(M\in M_2(\mathbb F),\ k\in\Z).$$
This is a $\gamma$-derivation, so $R[t;\delta]$ is graded by $D_\infty$ with $t$ in the noncentral degree $a^{-1}$.

```tikz The group $D_\infty$ in two rows. The degrees of $R$ fill the green row, where all elements commute, and $t$ moves one step to the left in it. The degree $a^{-1}$ does not commute with $s$, but no element of $R$ has a degree in the lower row.
\begin{tikzpicture}[>={Stealth[length=5.5pt]},line width=.8pt,v/.style={minimum width=1.25cm,minimum height=.75cm,rounded corners=3pt,inner sep=1pt}]
\foreach \k/\l/\m in {-2/a^{-2}/a^{-2}s,-1/a^{-1}/a^{-1}s,0/e/s,1/a/as,2/a^{2}/a^{2}s} {
 \node[v,draw=leaf,fill=tint] (u\k) at (2.05*\k,1.5) {$\l$};
 \node[v,draw=mute] (d\k) at (2.05*\k,0) {$\m$};
}
\foreach \k/\j in {2/1,1/0,0/-1,-1/-2} \draw[->,ochre,line width=1.1pt] (u\k.north) to[bend right=40] node[above]{\small $t$} (u\j.north);
\node[left] at (-4.9,1.5) {\small $\cdots$}; \node[right] at (4.8,1.5) {\small $\cdots$};
\node[left] at (-4.9,0) {\small $\cdots$}; \node[right] at (4.8,0) {\small $\cdots$};
\node[leaf] at (0,.76) {\small support of $R$};
\node at (0,-.72) {\small degrees that do not occur, for instance $s\,a^{-1}=a\,s\neq a^{-1}s$};
\end{tikzpicture}
```

::: solution Gr-simplicity of this ring
*The ring $R$ is gr-simple.* Let $\mathfrak a$ be a nonzero graded ideal and $Mx^k\in\mathfrak a$ a nonzero homogeneous element. Since $M_2(\mathbb F)$ is simple, there are matrices with $\sum_iA_iMB_i=I_2$. Then
$$I_2=\sum_i A_i\,(Mx^k)\,(B_ix^{-k})\in\mathfrak a .$$
So $R$ is gr-simple, and in particular $\delta$-gr-simple.

*The derivation is $\gamma$-outer.* An inner derivation vanishes on the centre of $R$. But $xI_2$ is central and $\delta(xI_2)=I_2\neq0$.

By the first part of Theorem 1.10, $R[t;\delta]$ is gr-simple.
:::

## Corners and Morita equivalence

Two rings can be different and still have the same representation theory. This relation is Morita equivalence, and the basic example is a ring $B$ and its matrix ring $M_n(B)$. The last section of the paper asks whether the results are preserved by a graded form of this relation. It assumes that $\Gamma$ is abelian. An idempotent $\ell$, that is, an element with $\ell^2=\ell$, cuts out of a ring $T$ the corner $\ell T\ell$. It is full if the two-sided ideal it generates is the whole ring. Following Abrams, Ruiz and Tomforde (2023), two $\Gamma$-graded rings are *homogeneously graded equivalent*, written $A\approx_{\mathrm{hgr}}B$, if $A\cong_{\mathrm{gr}}\ell M_n(B)\ell$ for some $n$ and some full idempotent $\ell$ in the degree $e$ part of $M_n(B)$.

::: theorem Theorem 1.14 (Morita invariance)
Let $\Gamma$ be abelian, $R$ a $\Gamma$-graded ring and $\delta\in\mathrm{Der}_\gamma(R)$.

1. If $A\approx_{\mathrm{hgr}}R[t;\delta]$ and $R[t;\delta]$ is gr-simple (resp. gr-prime), then so is $A$.
2. If the equivalence arises from a full idempotent $\ell\in R_e$ with $\delta(\ell)=0$, then $A\cong_{\mathrm{gr}}(\ell R\ell)[t;\bar\delta]$ with $\bar\delta(s)=\ell\delta(s)\ell$.
:::

The second part says that a corner of a differential polynomial ring is again a differential polynomial ring. In the simplest case, take $\ell=e_{11}$ in $M_n(R)$ with the entrywise derivation $\hat\delta$. The corner of $M_n(R)$ is $R$, and the theorem returns $R[t;\delta]$.

The condition $\delta(\ell)=0$ can always be arranged. For an arbitrary $\delta\in\mathrm{Der}_\gamma(R)$, put $r=\delta(\ell)\ell-\ell\delta(\ell)\in R_\gamma$. Differentiating $\ell^2=\ell$ gives $\delta(\ell)=\delta(\ell)\ell+\ell\delta(\ell)$ and $\ell\delta(\ell)\ell=0$, so $\delta_r(\ell)=\delta(\ell)$. By Theorem 1.9 we may replace $\delta$ by $\delta-\delta_r$, which kills $\ell$.

## How the results depend on each other

```tikz Dependencies in the paper. An arrow means "is used in the proof of". The green boxes are the main results.
\begin{tikzpicture}[>=Stealth,line width=.6pt,
 b/.style={draw=mute,rounded corners=2pt,align=center,font=\small,inner sep=5pt},T/.style={b,draw=leaf,fill=tint,line width=1pt}]
\node[T] (p21) at (5,0) {Prop. 2.1\\ the grading exists iff\\ $\delta$ is a $\gamma$-derivation};
\node[T] (t26) at (1.3,-2.4) {Thm 1.9 = 2.6\\ universal property};
\node[b] (l212) at (5,-2.4) {Lemma 2.12\\ $n$ is invertible\\ in char. $0$};
\node[b] (l210) at (9.2,-2.4) {Lemma 2.10\\ leading coefficients\\ form $\delta$-stable ideals};
\node[b] (c27) at (-.1,-4.9) {Cor. 2.7--2.9\\ conjugates,\\ shifts, matrices};
\node[b] (p33) at (2.55,-4.9) {Prop. 3.3\\ gr-simple\\ forces $\gamma$-outer};
\node[b] (p32) at (5.2,-4.9) {Prop. 3.2\\ minimal\\ monic element};
\node[b] (p36) at (7.8,-4.9) {Prop. 3.6\\ ideals meet\\ the centre};
\node[T] (t104) at (0,-7.4) {Thm 1.10(4)\\ stability};
\node[T] (t102) at (2.7,-7.4) {Thm 1.10(2)\\ graded Jordan\\ criterion};
\node[T] (t103) at (6.1,-7.4) {Thm 1.10(3)\\ centre\\ criterion};
\node[T] (t11) at (9.0,-7.4) {Thm 1.11\\ gr-prime};
\node[T] (t12) at (11.4,-7.4) {Thm 1.12\\ gr-Noetherian};
\node[b] (e35) at (2.7,-9.5) {Example 3.5\\ $D_\infty$, $\gamma$ not central};
\draw[->] (p21)--(t26); \draw[->] (p21)--(l210);
\draw[->] (t26)--(c27); \draw[->] (t26)--(p33);
\draw[->] (l212)--(p32); \draw[->] (l210)--(p32); \draw[->] (l210)--(p36);
\draw[->] (p32)--(p36);
\draw[->] (c27)--(t104); \draw[->] (p33)--(t102); \draw[->] (p32)--(t102);
\draw[->] (p33)--(t103); \draw[->] (p36)--(t103);
\draw[->] (l210)--(t11);
\draw[->] ([xshift=26pt]l210.south)--(t12);
\draw[->] (t102)--(e35);
\end{tikzpicture}
```

Everything starts from the explicit grading of Proposition 2.1. The left half of the graph is formal: the universal property gives the three isomorphisms of Corollaries 2.7 to 2.9, and it also gives the evaluation map that rules out gr-simplicity for inner derivations. The right half rests on Lemma 2.10. The two halves meet in the simplicity theorem, where Proposition 3.3 supplies the necessary conditions of both criteria. Theorem 1.11 also borrows from the proof of Proposition 3.3 the ideals $\mathfrak b[t;\delta]$. Theorem 1.14 is outside the graph. It uses the grading formula, a direct computation with corners, and the algebraic characterization of graded equivalence by Abrams, Ruiz and Tomforde.

## What it is for

The first result decides whether a ring $R[t;\delta]$ inherits the grading of its coefficients, and it gives the grading. The simplicity criterion then reduces a question about polynomials of arbitrary degree to two checks on $R$: which graded ideals are stable, and whether $\delta$ is a commutator with an element of $R_\gamma$. Both are often easy when the components of $R$ are small, as in the dihedral example. The Weyl algebra and its matrix versions are covered by one statement.

One can also twist the multiplication further and allow a ring endomorphism, $tx=\sigma(x)t+\delta(x)$. Then $\sigma$ may absorb the conjugation by $\gamma$, and the degree of $t$ no longer has to commute with the degrees of $R$. That case is treated in a later paper, explained in [this post](group-graded-ore.html).

## References

- Y. Ait Mohamed, *Graded differential polynomial rings*, Math. Nachr. (2026), [doi:10.1002/mana.70286](https://doi.org/10.1002/mana.70286).
- G. Abrams, E. Ruiz, M. Tomforde, *Morita equivalence for graded rings*, J. Algebra 617 (2023), 79–112.
- G. Cauchon, *Idéaux bilatères et centre des anneaux de polynômes de Ore sur les anneaux quasi-simples*, Séminaire d'Algèbre Paul Dubreil, Paris 1977–78, 397–407.
- M. Chadeyras, *Essai d'une théorie noethérienne homogène pour les anneaux commutatifs dont la graduation est aussi générale que possible*, Société Mathématique de France, 1970.
- D. A. Jordan, *Ore extensions and Jacobson rings*, Ph.D. thesis, University of Leeds, 1975.
- D. A. Jordan, *Noetherian Ore extensions and Jacobson rings*, J. London Math. Soc. (1975), 281–291.
- A. L. Kanunnikov, *Graded quotient rings*, J. Math. Sci. 233 (2018), 50–94.
- M. Krasner, *Anneaux gradués généraux*, Publ. sémin. math. inform. Rennes (1980), 209–308.
- T. Y. Lam, A. Leroy, *Principal one-sided ideals in Ore polynomial rings*, Contemp. Math. 259 (2000), 333–352.
- J. Öinert, J. Richter, S. D. Silvestrov, *Maximal commutative subrings and simplicity of Ore extensions*, J. Algebra Appl. 12 (2013), 1250192.
- O. Ore, *Theory of non-commutative polynomials*, Ann. of Math. 34 (1933), 480–508.
