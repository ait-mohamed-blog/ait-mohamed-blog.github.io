---
title: A critical locus that remembers its multiplicity
date: 2026-12-24
number: 3
level: longer
tags: shifted symplectic geometry
summary: Two curves meet at a point, or along a whole line. Compute what their derived intersection remembers.
---

The critical points of a polynomial $f(x)$ are the points where $f'(x)=0$. In the plane with coordinates $(x,p)$, they are the common points of the axis $p=0$ and the curve $p=f'(x)$. For $f=x^3/3$ the two curves touch at the origin, and for $f=0$ they are equal. The set of common points does not show the double contact in the first case, or the redundancy of the two equations in the second.

The *derived critical locus* of $f$ is the intersection computed with both pieces of information. For $f\in k[x]$, with $k$ of characteristic zero, its functions form the complex
$$k[x]\cdot\xi\;\longrightarrow\;k[x],\qquad \xi\longmapsto f'(x),$$
with $k[x]$ in degree $0$ and the variable $\xi$ in degree $-1$. The cohomology $H^0$ is the quotient of $k[x]$ by the image of the arrow, and $H^{-1}$ is its kernel.

1. Compute the cohomology for $f=\frac{x^{n+1}}{n+1}$, with $n\geq1$.
2. Compute it for $f=0$, and compare with the ordinary intersection.

<!--more-->

```tikz The curve $p=x^n$ and the axis for $n=1,2,3$, then the case $f=0$. The ordinary intersection is the same point in the first three pictures.
\begin{tikzpicture}[line width=.8pt]
\foreach \s/\t in {0/{$n=1$},3.1/{$n=2$},6.2/{$n=3$},9.3/{$f=0$}} {\begin{scope}[xshift=\s cm]\draw[leaf,line width=1.4pt] (-1.15,0)--(1.15,0); \node at (0,-1.6) {\small \t};\end{scope}}
\draw[rust,line width=1.3pt] (-1,-1)--(1,1); \draw[rust,line width=1.3pt] plot[domain=-1.05:1.05,samples=40] ({\x+3.1},{\x*\x}); \draw[rust,line width=1.3pt] plot[domain=-1.03:1.03,samples=40] ({\x+6.2},{\x*\x*\x});
\draw[rust,line width=1.3pt,dashed] (8.15,0)--(10.45,0);
\foreach \s in {0,3.1,6.2} \fill (\s,0) circle (2.4pt);
\end{tikzpicture}
```

::: hint
Multiplication by a nonzero polynomial is injective on $k[x]$.
:::

::: solution
1. Here $f'=x^n$. Multiplication by $x^n$ is injective, so $H^{-1}=0$, and $H^0=k[x]/(x^n)$ has dimension $n$, with basis $1,x,\dots,x^{n-1}$. The ordinary set of critical points is a single point, and the dimension of $H^0$ says that it counts $n$ times.
2. The arrow is zero, so $H^0=k[x]$ and $H^{-1}=k[x]\cdot\xi$. The ordinary intersection is the line, with functions $k[x]$. The derived intersection has in addition the direction $\xi$ of degree $-1$, which records that the same equation $p=0$ was imposed twice. It is the shifted cotangent bundle $T^*[-1]\mathbb A^1$ of the line.
:::

## Why this is an example of shifted geometry

The axis and the curve $p=f'(x)$ are two Lagrangians in the cotangent bundle $T^*\mathbb A^1$, which is $0$-shifted symplectic. By the theorem explained in [this post](../posts/what-is-shifted.html), their derived intersection is $(-1)$-shifted symplectic, for every $f$.

```tikz The derived critical locus as an intersection of two Lagrangians.
\begin{tikzcd}[column sep=large,row sep=large]
|[leaf]| \operatorname{dCrit}(f) \arrow[r]\arrow[d] & \mathbb A^1 \arrow[d,"df"]\\
\mathbb A^1 \arrow[r,"0"'] & T^*\mathbb A^1
\end{tikzcd}
```

**To go further.** For $f$ in several variables, when does the complex have cohomology only in degree $0$?
