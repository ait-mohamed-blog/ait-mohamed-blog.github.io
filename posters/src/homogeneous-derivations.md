---
title: On graded rings with homogeneous derivations
authors: Yassine Ait Mohamed | Sidi Mohamed Ben Abdellah University, Fez
ref: Revista de la Unión Matemática Argentina 69 (2026), 55–69, doi:10.33044/revuma.4934
---
=== left

## The setting

A derivation is an additive map with
$$d(xy)=d(x)\,y+x\,d(y).$$
**Posner (1957).** If a prime ring has a derivation $d\neq0$ such that every $[d(x),x]$ is central, then the ring is commutative.

Let $R$ be graded by an abelian group.

- $R$ is **gr-prime** if $aRb=0$ with $a,b$ homogeneous implies $a=0$ or $b=0$.
- $d$ is **homogeneous** if it sends homogeneous elements to homogeneous elements.

## One homogeneous factor suffices

Let $R$ be gr-prime and $aRb=0$ with $b\neq0$ homogeneous. Write $a=\sum_ga_g$. For $r$ homogeneous, the terms of
$$\sum_g a_g\,r\,b=0$$
have different degrees, so each one vanishes. Hence $a_gRb=0$, and $a_g=0$ for every $g$.

=== stage

::: question
Posner's theorem needs a prime ring. In a graded ring, is it enough to test homogeneous elements?
:::

```tikz 34
\begin{tikzpicture}[>=Stealth,line width=.8pt,scale=1.05]
\draw[dust,line width=1.2pt,densely dashed] (-1.75,-1.75)--(1.75,1.75) (-1.75,1.75)--(1.75,-1.75);
\draw[ochre,line width=1.8pt,->] (-2.1,0)--(2.3,0) node[right]{$a$}; \draw[ochre,line width=1.8pt,->] (0,-1.9)--(0,2.1) node[above]{$bg$};
\fill (0,0) circle (2.6pt); \fill (1,1) circle (3pt) node[right=3pt]{$1+g$}; \fill (1,-1) circle (3pt) node[right=3pt]{$1-g$};
\node[ochre,align=left,right] at (3.3,.75) {homogeneous elements:\\ invertible, except $0$};
\node[align=left,right] at (3.3,-.75) {$(1+g)(1-g)=0$,\\ not homogeneous};
\end{tikzpicture}
```

The elements $a+bg$ of the ring $\mathbb R[g]/(g^2-1)$, with $1$ and $g$ in different degrees. It is not prime, but *it is gr-prime*.

=== below

::: answer
Yes, for homogeneous derivations, if $2$ is not a zero divisor or the group has no element of order $2$.
:::

:::: pair
::: yes Only primeness is weakened
The identity on $d$ is still assumed for all elements $x$ of $R$, or of a nonzero graded ideal.
:::
::: no Testing $d$ on homogeneous $x$ fails
Grade $M_2(\mathbb R)$ by $\Z/4$, with $e_{21}$ in degree $1$. For $d=[e_{11},\cdot\,]$ and $x$ homogeneous, $[d(x),x]=0$, and the ring is not commutative.
:::
::::

=== right

## Main results

Here $R$ is gr-prime and $I$ is a nonzero graded ideal.

::: result Products of derivations
Let $\operatorname{char}R\neq2$, and let $d_1$ or $d_2$ be homogeneous. If $d_1d_2$ is a derivation, then $d_1=0$ or $d_2=0$.
:::

::: result Posner's theorem, graded
Let $R$ be $2$-torsion free, or let the group have no element of order $2$. If $d\neq0$ is homogeneous and $[d(x),x]\in Z(R)$ for all $x\in I$, then $R$ is commutative.
:::

::: result Two derivations
Let $\operatorname{char}R\neq2$. If $d_1,d_2\neq0$ are homogeneous and $[d_1(x),d_2(y)]\in Z(R)$ for all $x,y\in R$, then $R$ is commutative.
:::

::: result A differential identity
If $d_1,d_2$ are homogeneous and $d_1(x)d_2(y)+xy\in Z(R)$ for all $x,y\in I$, then $R$ is commutative. The same holds with $d_1(x)d_2(y)-xy$.
:::
