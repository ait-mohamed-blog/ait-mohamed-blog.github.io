---
title: Lefschetz modules over noncommutative algebras
authors: Yassine Ait Mohamed | Université de Sherbrooke; Asmae El-Baz | Université Laval
ref: arXiv:2612.19484
---
=== left

## The setting

A **Lefschetz module** of degree $d$ is a graded module $M$ with an invariant form $Q$ satisfying Poincaré duality and, for every $\eta$ in an open cone:

- *hard Lefschetz* (HL): $\eta^{d-2k}\colon M^k\to M^{d-k}$ is bijective.
- *Hodge–Riemann* (HR): $(-1)^kQ(u,\eta^{d-2k}u)>0$ for $u\neq0$ in $M^k$ killed by $\eta^{d-2k+1}$.

Invariance, $Q(cu,v)=Q(u,cv)$, forces $ab$ and $ba$ to act in the same way. We use $Q(cu,v)=Q(u,\theta(c)v)$ with an anti-involution $\theta$, like the transpose.

## Symmetries fuse pieces

```tikz 12.5
\begin{tikzpicture}[line width=.7pt]
\coordinate (p2) at (90:2); \coordinate (p4) at (210:2); \coordinate (p5) at (330:2);
\coordinate (p3) at (270:1); \coordinate (p7) at (30:1); \coordinate (p6) at (150:1);
\draw[leaf] (p2)--(p4)--(p5)--cycle; \draw[leaf] (0,0) circle (1);
\draw[leaf] (p2)--(p3); \draw[leaf] (p4)--(p7); \draw[leaf] (p5)--(p6);
\foreach \p in {p2,p3,p4,p5,p6,p7} \fill (\p) circle (2.6pt);
\fill[rust] (0,0) circle (4pt);
\end{tikzpicture}
```

The Fano plane with a marked point, whose stabiliser is $S_4$. Three isomorphic pieces over the marked class fuse into one under $S_4$.

=== stage

::: question
Take $x^2=y^2=0$ and $yx=q\,xy$. For which real $q$ does the Hodge theory of $\mathbb P^1\times\mathbb P^1$ survive?
:::

```tikz 38
\begin{tikzpicture}[>=Latex,line width=.8pt]
\node (o) at (0,0) {\large $1$}; \node (x) at (3.2,1.25) {\large $x$}; \node (y) at (3.2,-1.25) {\large $y$}; \node (t) at (6.4,0) {\large $xy$};
\draw[->] (o)--(x) node[midway,above left]{$x\,\cdot$};
\draw[->] (o)--(y) node[midway,below left]{$y\,\cdot$};
\draw[->,ochre] (x)--(t) node[midway,above right]{$y\,\cdot$ \ weight $q$};
\draw[->] (y)--(t) node[midway,below right]{$x\,\cdot$ \ weight $1$};
\end{tikzpicture}
```

$$(x+y)^2=(1+q)\,xy$$

```tikz 50
\begin{tikzpicture}[line width=.8pt,>=Latex,every node/.style={align=center}]
\draw[->] (-6,0)--(6,0) node[right]{\large $q$};
\draw[ochre,line width=3pt] (-2.8,0)--(1.3,0); \draw[ochre,line width=3pt] (1.5,0)--(5.6,0);
\fill (-2.8,0) circle (3.2pt); \node[above=5pt] at (-2.8,0) {\large $-1$};
\draw[fill=board] (1.4,0) circle (3.2pt); \node[above=5pt] at (1.4,0) {\large $0$};
\node[below] at (-4.7,-.25) {HL holds,\\ HR fails};
\node[below] at (-2.8,-.25) {HL fails};
\node[below,ochre] at (-.5,-.25) {HL and HR hold};
\node[below,ochre] at (3.6,-.25) {HL and HR hold};
\end{tikzpicture}
```

=== below

::: answer
For every $q>-1$, $q\neq0$. For $q>0$ it follows from a general theorem on twists.
:::

:::: pair
::: yes Why $q>0$ is general
The algebra is a Zhang twist of $\mathbb R[x,y]/(x^2,y^2)$ by $\tau(x)=qx$, $\tau(y)=y$, and $\tau$ preserves the cone of positive combinations of $x$ and $y$.
:::
::: no What fails at $q=-1$
$(x+y)^2=0$, so hard Lefschetz fails. For $q<-1$ the square has the wrong sign, and no invariant form is positive.
:::
::::

=== right

## Main results

::: result Anti-involutions
Let $C$ act compatibly with $\theta$ and the perverse filtration, and commute with a relative Lefschetz operator. Then the indecomposable $C$-summands are again Lefschetz modules, with endomorphisms $\mathbb R$, $\mathbb C$ or $\mathbb H$.
:::

::: result Finite groups
This applies to $B\rtimes G$. A piece over $B$ with endomorphisms $\mathbb R$ extends to its stabiliser $H$ if and only if a class in $H^2(H,\{\pm1\})$ is trivial.
:::

::: result Zhang twists
If $\tau$ preserves the cone and $B$, the twisted module satisfies a twisted version of the whole package.
:::

::: result Truncated quantum spaces
Let $x_jx_i=q_{ij}x_ix_j$ for $i<j$ and $x_i^{r_i}=0$. If $q_{ij}>0$ and $q_{ij}q_{jl}=q_{il}$, the twisted package holds. If $q_{ij}=\lambda_j\notin\{0,-1\}$, all $\sum c_ix_i$ with $c_i\neq0$ are hard Lefschetz.
:::
