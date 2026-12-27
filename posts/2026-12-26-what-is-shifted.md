---
title: What is shifted in shifted symplectic geometry?
date: 2026-12-26
category: Expository
tags: shifted symplectic geometry, shifted Poisson, moment maps
summary: One theorem about intersecting Lagrangians explains why reducing a symplectic space by its symmetries gives a symplectic space again.
---

Draw the parabola $y=x^2$ and the horizontal axis. They touch at one point, but algebra counts two: the equation $x^2=0$ has a double root. Now replace the parabola by the axis itself. The two curves meet along a whole line, and no counting seems possible.

In both cases the set of common points has lost information. In the first case it does not show that the contact is double. In the second case it does not show that two curves in a plane are expected to meet in points, and that something has gone wrong. Derived geometry replaces the set of common points by a richer object, which keeps this information. Shifted symplectic geometry studies the structure carried by such objects. Its central theorem says that an intersection of this kind is again symplectic, in a sense where the symplectic form has a *degree*, and that intersecting lowers the degree by one.

This post explains the two words "symplectic" and "shifted", and what the theorem is good for.

<!--more-->

## What the set of common points does not show

Let $f$ be a polynomial in one variable $x$, and draw in the plane with coordinates $(x,p)$ the axis $p=0$ and the curve $p=f'(x)$. They meet where $f'(x)=0$, that is, at the critical points of $f$.

```tikz Three intersections with the axis $p=0$ (green). Each time, the expected number of dimensions is $1+1-2=0$. The set of common points is a point, a point, and a line.
\begin{tikzpicture}[line width=.8pt,>=Stealth]
\foreach \s in {0,4.4,8.8} {\begin{scope}[xshift=\s cm]\draw[mute,line width=.4pt,->] (0,-1.1)--(0,1.5) node[right]{\small $p$};\draw[leaf,line width=1.4pt] (-1.5,0)--(1.5,0);\end{scope}}
\draw[rust,line width=1.4pt] (-1,-1)--(1.2,1.2) node[right]{\small $p=x$}; \fill (0,0) circle (2.4pt);
\begin{scope}[xshift=4.4cm]\draw[rust,line width=1.4pt] plot[domain=-1.15:1.15,samples=40] (\x,{\x*\x}); \node[rust,right] at (1.15,1.2) {\small $p=x^2$}; \fill (0,0) circle (2.4pt);\end{scope}
\begin{scope}[xshift=8.8cm]\draw[rust,line width=1.4pt,dashed] (-1.5,0)--(1.5,0); \node[rust] at (.95,.35) {\small $p=0$};\end{scope}
\node at (0,-1.5) {\small one point}; \node at (4.4,-1.5) {\small a double point}; \node at (8.8,-1.5) {\small a whole line};
\end{tikzpicture}
```

Algebra keeps track of the double point through functions. A polynomial $g(x)$, seen on the intersection, only matters modulo $f'$. For $f'=x$ the quotient $k[x]/(x)$ has dimension one, and for $f'=x^2$ the quotient $k[x]/(x^2)$ has dimension two.

The dimension two can be seen directly. Modulo $x^2$, the polynomial $5+3x+7x^2-x^3$ becomes $5+3x$. Two numbers are left, the value at the origin and the first derivative there. At a simple crossing only the value is left. So functions on the intersection see that the parabola and the axis touch, and do not merely cross.

For $f'=0$ the quotient is all of $k[x]$, the functions on the line. The information that is still missing is the *relation* that was used twice: we imposed $p=0$, and then $p=0$ again. The derived intersection keeps it. Its functions form a complex of two terms
$$k[x]\cdot\xi\;\longrightarrow\;k[x],\qquad \xi\longmapsto f'(x),$$
with $k[x]$ in degree $0$ and a new variable $\xi$ in degree $-1$. If $f'\neq0$, multiplication by $f'$ is injective, and the complex says the same thing as the quotient $k[x]/(f')$. If $f'=0$, the variable $\xi$ is not eliminated. One dimension in degree $0$ and one in degree $-1$ make $1-1=0$, the expected number.

A **complex** is a sequence of spaces with a map from each one to the next, such that two consecutive maps compose to zero. What matters is its cohomology: at each place, the elements sent to zero, modulo those that come from the previous place. In our complex there is one arrow. In degree $0$ the cohomology is $k[x]/(f')$, the functions on the ordinary intersection. In degree $-1$ it consists of the multiples $g(x)\,\xi$ with $g f'=0$. For $f'=x^2$ the only such $g$ is $0$. For $f'=0$ every $g$ is allowed. The part of degree $-1$ thus appears exactly when the second equation adds nothing to the first.

::: plain
When two spaces meet badly, the set of common points is too poor. The derived intersection adds variables of negative degree, which record the equations that were redundant. With them, the count of dimensions is always the expected one.
:::

## What symplectic means

A **symplectic form** on a space of even dimension is a rule that measures the signed area of small parallelograms, such that every nonzero direction spans a nonzero area with some other direction, and such that the form is closed. The model is the plane with coordinates $(x,p)$ and the usual area. In mechanics $x$ is a position and $p$ a momentum, and the area is what turns an energy function into equations of motion.

A **Lagrangian** is a subspace of half the dimension on which all areas vanish. In the plane, every curve is a Lagrangian, since a curve has only one direction at each point. This is why the pictures above are pictures of Lagrangian intersections. In general the graph of $df$ is a Lagrangian in the cotangent bundle, which is the space of positions and momenta.

The condition on directions can be stated as an isomorphism. A symplectic form $\omega$ sends a tangent vector $v$ to the linear form $\omega(v,\cdot)$, and it identifies the tangent space with its dual.

In the plane, take $\omega=dx\wedge dp$, the signed area. The vector $v=(1,0)$ is sent to the linear form that reads the $p$-coordinate of the other vector, because the parallelogram spanned by $(1,0)$ and $(a,b)$ has area $b$. The vector $(0,1)$ is sent to minus the $x$-coordinate. The two linear forms are independent, so no information is lost. This is what nondegenerate means.

## What shifted means

Return to the case $f=0$. The derived intersection has a variable $x$ of degree $0$ and a variable $\xi$ of degree $-1$. The expression $dx\wedge d\xi$ pairs the two directions with each other, as $dx\wedge dp$ does in the plane, but its total degree is $-1$. It is a symplectic form of degree $-1$.

```tikz On the left, an ordinary symplectic form pairs directions of degree $0$. On the right, the form on the derived self-intersection of a line pairs a direction of degree $0$ with a direction of degree $-1$.
\begin{tikzpicture}[line width=.8pt,>=Stealth,b/.style={circle,draw=leaf,fill=tint,inner sep=0pt,minimum size=24pt,line width=1pt}]
\node[b] (x) at (0,0) {$x$}; \node[b] (p) at (2.4,0) {$p$}; \draw[<->,leaf] (x)--node[above]{\small area}(p); \node at (1.2,-.95) {\small degree $0$};
\begin{scope}[xshift=5.8cm]
\node[b] (x2) at (0,0) {$x$}; \node[b,draw=rust,fill=sand] (e) at (2.4,-1.3) {$\xi$}; \draw[<->,rust] (x2)--node[above right=-1pt]{\small area of degree $-1$}(e);
\draw[mute,densely dashed,line width=.4pt] (-.9,0)--(-.5,0) (.5,0)--(4.5,0) node[right]{\small degree $0$}; \draw[mute,densely dashed,line width=.4pt] (-.9,-1.3)--(1.9,-1.3) (2.9,-1.3)--(4.5,-1.3) node[right]{\small degree $-1$};
\end{scope}
\end{tikzpicture}
```

This suggests the general definition. For the spaces considered here, called derived stacks, the tangent space at a point is a complex $\mathbb T_X$, with parts in several degrees. Its dual is written $\mathbb L_X$, and $\mathbb L_X[n]$ is the same complex with all degrees moved by $n$.

::: definition Shifted symplectic structure (Pantev, Toën, Vaquié, Vezzosi)
An **$n$-shifted symplectic structure** on a derived stack $X$ is a closed 2-form of degree $n$ on $X$ that induces an equivalence
$$\mathbb T_X\;\simeq\;\mathbb L_X[n].$$
:::

The word "closed" asks for more than in the classical case. The derivative of the form only has to vanish up to a correction, the correction has to be compatible up to a further one, and so on. These corrections are part of the structure.

Negative degrees come from redundant equations. Positive degrees come from symmetries. If a group $G$ acts on a space, the quotient stack $[M/G]$ records which elements of $G$ fix which points, and the directions of the Lie algebra $\g$ appear in degree $-1$ of the tangent complex. The extreme case is $BG$, the quotient of a point by $G$.

The two kinds of degrees play opposite roles in the count of dimensions. A direction of degree $0$ adds one to the dimension. An equation removes one, and a one-parameter symmetry also removes one, since it identifies points along curves. This is why $BG$ has dimension $-\dim G$: a point has dimension $0$, and we have divided it by a group.

| Space | Shift | Where the form comes from |
|:--|:-:|:--|
| Derived critical locus of a function | $-1$ | an intersection of two Lagrangians in a cotangent bundle |
| Symplectic manifold | $0$ | the usual symplectic form |
| $[\g^*/G]$ | $1$ | the pairing of $\g$ with $\g^*$ |
| $BG$, with $G$ reductive | $2$ | an invariant quadratic form on $\g$ |

The last row can be checked directly. The tangent complex of $BG$ is $\g$ placed in degree $-1$, and its dual is $\g^*$ placed in degree $1$. Moving degree $1$ to degree $-1$ takes a shift by $2$. An equivalence between them is an isomorphism $\g\simeq\g^*$ compatible with $G$, and this is what a nondegenerate invariant quadratic form gives.

## Intersecting lowers the degree

The first row of the table came from two Lagrangians in a space of degree $0$, and the result has degree $-1$. The following theorem says that this is general.

::: theorem Theorem (Pantev, Toën, Vaquié, Vezzosi)
Let $X$ be $n$-shifted symplectic and let $L_1\to X$ and $L_2\to X$ be Lagrangian morphisms. Then the derived fibre product $L_1\times_X L_2$ is $(n-1)$-shifted symplectic.
:::

```tikz Two Lagrangians in an $n$-shifted space meet in an $(n-1)$-shifted space.
\begin{tikzcd}[column sep=large,row sep=large]
|[leaf]| L_1\times_X L_2 \arrow[r]\arrow[d] & L_2 \arrow[d,"\text{Lagrangian}"]\\
L_1 \arrow[r,"\text{Lagrangian}"'] & X
\end{tikzcd}
```

The derived fibre product is the intersection in the derived sense, for maps that need not be inclusions. No hypothesis is made on how $L_1$ and $L_2$ meet. The reason for the drop is visible in the example of the line. On each Lagrangian the form of $X$ is zero, and for a reason that is part of the data. On the intersection there are two such reasons, and their difference is a form of degree one less.

Let us see this drop with letters. Write $\omega$ for the form on $X$. On $L_1$ there is a chosen $h_1$ whose differential is $\omega$, and on $L_2$ there is a chosen $h_2$ with the same property. On the intersection both are available, and the differential of $h_1-h_2$ is $\omega-\omega=0$. So $h_1-h_2$ is a closed form. A differential raises the degree by one, hence $h_1$ and $h_2$ have degree $n-1$ when $\omega$ has degree $n$. This is the new symplectic form, and its degree is one less.

## Reduction by symmetries is an intersection

The theorem explains a construction much older than itself. Let a group $G$ act on a symplectic manifold $M$. The conserved quantities of the symmetry, such as angular momentum for rotations, are collected in a map $\mu\colon M\to\g^*$ called the **moment map**. Fixing the value of the conserved quantities and identifying points related by the symmetry gives the reduced space $\mu^{-1}(0)/G$. When this quotient is smooth, a classical computation shows that it is symplectic.

::: example Example (from four dimensions to a sphere)
Let the circle act on $\mathbb C^2$ by $(z_1,z_2)\mapsto(e^{i\theta}z_1,e^{i\theta}z_2)$, with moment map
$$\mu=\tfrac12\bigl(\lvert z_1\rvert^2+\lvert z_2\rvert^2-1\bigr).$$
The set $\mu=0$ is the sphere $S^3$, of dimension three. Its quotient by the circle is the sphere $S^2$, of dimension two, and the reduced symplectic form is an area form on it. Each step removes one dimension: the equation $\mu=0$, then the circle.

The quotient can be described by hand. Two points of $S^3$ are on the same circle exactly when they have the same ratio $z_1/z_2$, where the ratio is $\infty$ if $z_2=0$. Every complex number occurs, and so does $\infty$. The complex plane with one point at infinity is a sphere.
:::

```tikz Reduction of $\mathbb C^2$ by the circle. One dimension disappears twice, so the result has even dimension again.
\begin{tikzpicture}[>=Stealth,line width=.8pt,n/.style={draw=leaf,fill=tint,rounded corners=2pt,inner sep=7pt,align=center}]
\node[n] (a) at (0,0) {$\mathbb C^2$\\ \small dimension $4$}; \node[n,draw=mute,fill=white] (b) at (4.6,0) {$S^3=\{\mu=0\}$\\ \small dimension $3$}; \node[n] (c) at (9.2,0) {$S^2=S^3/S^1$\\ \small dimension $2$};
\draw[->] (a)--node[above]{\small fix $\mu$}(b); \draw[->] (b)--node[above]{\small divide by $S^1$}(c);
\node[leaf] at (0,-1) {\small symplectic}; \node[mute] at (4.6,-1) {\small not symplectic}; \node[leaf] at (9.2,-1) {\small symplectic};
\end{tikzpicture}
```

Shifted geometry replaces the computation by a picture. The moment map descends to a Lagrangian morphism $[M/G]\to[\g^*/G]$. The origin of $\g^*$ gives another one, $BG\to[\g^*/G]$. By the table, the target is 1-shifted symplectic.

```tikz Symplectic reduction as an intersection of two Lagrangians. The degree drops from $1$ to $0$.
\begin{tikzcd}[column sep=large,row sep=large]
|[leaf]| {[\mu^{-1}(0)/G]} \arrow[r]\arrow[d] & {[M/G]} \arrow[d,"\mu"]\\
BG \arrow[r,"0"'] & {[\mathfrak g^*/G]}
\end{tikzcd}
```

By the theorem, the fibre product is $0$-shifted symplectic. No smoothness is needed, provided that $\mu^{-1}(0)$ is the derived fibre. The dimensions agree with the example. The three corners $[M/G]$, $BG$ and $[\g^*/G]$ have dimensions $\dim M-\dim G$, $-\dim G$ and $0$, so the intersection has dimension $\dim M-2\dim G$.

For $\mathbb C^2$ and the circle, $\dim M=4$ and $\dim G=1$. The formula gives $4-2=2$, the dimension of the sphere $S^2$.

::: plain
A symmetry is used twice in reduction, once to fix the conserved quantities and once to identify points. Seen in the right space, these two operations are one intersection. The theorem on intersections then explains why the result is symplectic, and it still applies when the quotient has singularities.
:::

## From symplectic to Poisson

Many spaces carry a Poisson bracket without being symplectic. A **Poisson bracket** assigns to two functions a third one, as $\{x,p\}=1$ in mechanics, and it is allowed to vanish at some points. Symplectic manifolds are the case where the bracket is nondegenerate everywhere.

The same extension exists in the shifted setting. An $n$-shifted Poisson structure is, roughly, a bracket of degree $-n$ on functions, compatible with the product up to coherent homotopy. The nondegenerate ones are the $n$-shifted symplectic structures. The analogue of a Lagrangian is a **coisotropic** morphism, and there is a companion principle: a coisotropic in an $n$-shifted Poisson stack inherits an $(n-1)$-shifted Poisson structure.

For $n=1$ this contains familiar geometry. A symplectic groupoid presents a 1-shifted symplectic stack, a coisotropic submanifold of a Poisson manifold integrates to a Lagrangian in it, and the resulting $0$-shifted Poisson structure is the homotopy Poisson algebra of Cattaneo and Felder. Extending that picture beyond submanifolds is the subject of a paper with Maxence Mayrand, explained in [this post](one-shifted-coisotropics.html). For curves on a surface, where everything can be computed, see [the post on Radko surfaces](curves-radko-surfaces.html).

## References

- T. Pantev, B. Toën, M. Vaquié, G. Vezzosi, *Shifted symplectic structures*, Publ. Math. IHÉS 117 (2013).
- D. Calaque, T. Pantev, B. Toën, M. Vaquié, G. Vezzosi, *Shifted Poisson structures and deformation quantization*, J. Topol. 10 (2017).
