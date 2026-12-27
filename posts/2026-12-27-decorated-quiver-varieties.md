---
title: How an irrational number can block the integration of a Poisson family
date: 2026-12-27
order: 1
category: Papers explained
papertitle: Integrability and quantization of decorated quiver varieties
paper: 2612.27025
status: Submitted
tags: Poisson geometry, Lie groupoids, shifted symplectic geometry, deformation quantization
summary: A family of surfaces given by one polynomial equation with a parameter $a$ can be described by a global symmetry object when $a$ is rational or nonreal, and cannot when $a$ is real and irrational.
---

Take two spheres whose areas change with time. The first area grows at rate $1$ and the second at rate $a$, where $a$ is a fixed real number. Count the first sphere $m$ times and the second $n$ times, with $m,n\in\Z$. The total area then grows at rate $m+na$. Can such a rate be nonzero and as small as we like?

If $a=2/3$, every rate is a multiple of $1/3$, so the answer is no. If $a=\sqrt2$, the answer is yes. Already $10-7\sqrt2\approx0.1005$ and $99-70\sqrt2\approx0.0051$.

This small question decides a geometric one. Fix a complex number $a$ different from $0$ and $-1$, and look at the points $(x,y,z,t)$ of $\mathbb C^4$ with $t\neq0$ and
$$xy = z\,(z-t)\,\bigl(z-(1+a)t\bigr).$$
Call this space $X_a$. For each value of $t$ it contains a smooth surface, and each surface contains two spheres whose complex areas are proportional to $t$ and to $at$. The surfaces are tied together by a bracket on functions, and one can ask whether the whole structure comes from a global object, in the way that a Lie algebra comes from a Lie group. For $a=1$ and for $a=i$ it does. For $a=\sqrt2$ it does not. The equation is polynomial in $a$, and nothing visible happens to it when $a$ moves. The paper explains this answer, places it in a general theory of families of quiver varieties, and describes what can still be constructed when the answer is no.

<!--more-->

## The problem in simple words

We consider spaces that are cut into slices. Each slice is a symplectic manifold, where areas can be measured, and a bracket on functions holds the slices together. Such a space is called a Poisson manifold. A symplectic manifold can always be described by a smooth space of arrows between its points. For a family of slices, the arrows of the different slices may fail to fit together smoothly.

The failure can be detected by a simple measurement. We take a sphere in one slice, move it to the neighbouring slices, and record how fast its area changes. We do this for all spheres and combine the speeds with whole-number coefficients. If the combinations stay away from zero, the space of arrows exists. If they can be as small as we like without being zero, it does not.

The spaces of the paper are built from matrices placed on the arrows of a graph. For these spaces the speeds can be computed from the graph. The answer then depends only on whether certain numbers are rational. We first study groups of numbers, then Poisson manifolds, and then compute the case of the triangle in full before stating the general theorems.

## Discrete and dense groups of numbers

Write $\Z+a\Z$ for the set of the numbers $m+na$ with $m,n\in\Z$. It is a subgroup of $\mathbb C$. A subgroup is **discrete** if some disc around $0$ contains no other element of it. There are three cases.

- If $a=k/l$ is rational, in lowest terms with $l>0$, then $\Z+a\Z=\tfrac1l\Z$, which is discrete.
- If $a$ is real and irrational, the group is dense in $\R$. Among the fractional parts of $0,a,2a,\dots,Na$, two are at distance at most $1/N$. Their difference has the form $na-k$, and it is nonzero because $a$ is irrational. The multiples of such small numbers come close to every real number.
- If $a$ is not real, then $1$ and $a$ point in different directions of the plane. The group is a lattice, which is discrete.

```tikz The group $\mathbb Z+a\mathbb Z$. Left: for $a=2/3$ the points keep a distance $1/3$. For $a=\sqrt2$, the points $m+na$ with $\lvert n\rvert\leq N$ fill the line as $N$ grows. Right: for $a=i$ the points form a lattice in the plane.
\begin{tikzpicture}[line width=.6pt,every node/.style={font=\small}]
\draw[mute] (-2.9,0)--(2.9,0);
\fill[leaf] (-2.70,0) circle (1.7pt) (-2.25,0) circle (1.7pt) (-1.80,0) circle (1.7pt) (-1.35,0) circle (1.7pt) (-0.90,0) circle (1.7pt) (-0.45,0) circle (1.7pt) (0.00,0) circle (1.7pt) (0.45,0) circle (1.7pt) (0.90,0) circle (1.7pt) (1.35,0) circle (1.7pt) (1.80,0) circle (1.7pt) (2.25,0) circle (1.7pt) (2.70,0) circle (1.7pt);
\node[left] at (-3.0,0) {$a=\tfrac23$};
\foreach \y in {-1.2,-2.0,-2.8} \draw[mute] (-2.9,\y)--(2.9,\y);
\fill[rust] (-2.70,-1.2) circle (1.7pt) (-2.15,-1.2) circle (1.7pt) (-1.90,-1.2) circle (1.7pt) (-1.35,-1.2) circle (1.7pt) (-0.80,-1.2) circle (1.7pt) (-0.55,-1.2) circle (1.7pt) (0.00,-1.2) circle (1.7pt) (0.55,-1.2) circle (1.7pt) (0.80,-1.2) circle (1.7pt) (1.35,-1.2) circle (1.7pt) (1.90,-1.2) circle (1.7pt) (2.15,-1.2) circle (1.7pt) (2.70,-1.2) circle (1.7pt);
\fill[rust] (-2.70,-2.0) circle (1.7pt) (-2.47,-2.0) circle (1.7pt) (-2.38,-2.0) circle (1.7pt) (-2.15,-2.0) circle (1.7pt) (-1.90,-2.0) circle (1.7pt) (-1.67,-2.0) circle (1.7pt) (-1.58,-2.0) circle (1.7pt) (-1.35,-2.0) circle (1.7pt) (-1.12,-2.0) circle (1.7pt) (-1.03,-2.0) circle (1.7pt) (-0.80,-2.0) circle (1.7pt) (-0.55,-2.0) circle (1.7pt) (-0.32,-2.0) circle (1.7pt) (-0.23,-2.0) circle (1.7pt) (0.00,-2.0) circle (1.7pt) (0.23,-2.0) circle (1.7pt) (0.32,-2.0) circle (1.7pt) (0.55,-2.0) circle (1.7pt) (0.80,-2.0) circle (1.7pt) (1.03,-2.0) circle (1.7pt) (1.12,-2.0) circle (1.7pt) (1.35,-2.0) circle (1.7pt) (1.58,-2.0) circle (1.7pt) (1.67,-2.0) circle (1.7pt) (1.90,-2.0) circle (1.7pt) (2.15,-2.0) circle (1.7pt) (2.38,-2.0) circle (1.7pt) (2.47,-2.0) circle (1.7pt) (2.70,-2.0) circle (1.7pt);
\fill[rust] (-2.70,-2.8) circle (1.7pt) (-2.61,-2.8) circle (1.7pt) (-2.56,-2.8) circle (1.7pt) (-2.47,-2.8) circle (1.7pt) (-2.38,-2.8) circle (1.7pt) (-2.24,-2.8) circle (1.7pt) (-2.15,-2.8) circle (1.7pt) (-2.04,-2.8) circle (1.7pt) (-2.01,-2.8) circle (1.7pt) (-1.90,-2.8) circle (1.7pt) (-1.81,-2.8) circle (1.7pt) (-1.67,-2.8) circle (1.7pt) (-1.58,-2.8) circle (1.7pt) (-1.49,-2.8) circle (1.7pt) (-1.44,-2.8) circle (1.7pt) (-1.35,-2.8) circle (1.7pt) (-1.26,-2.8) circle (1.7pt) (-1.22,-2.8) circle (1.7pt) (-1.12,-2.8) circle (1.7pt) (-1.03,-2.8) circle (1.7pt) (-0.89,-2.8) circle (1.7pt) (-0.80,-2.8) circle (1.7pt) (-0.69,-2.8) circle (1.7pt) (-0.66,-2.8) circle (1.7pt) (-0.55,-2.8) circle (1.7pt) (-0.46,-2.8) circle (1.7pt) (-0.32,-2.8) circle (1.7pt) (-0.23,-2.8) circle (1.7pt) (-0.14,-2.8) circle (1.7pt) (-0.09,-2.8) circle (1.7pt) (0.00,-2.8) circle (1.7pt) (0.09,-2.8) circle (1.7pt) (0.14,-2.8) circle (1.7pt) (0.23,-2.8) circle (1.7pt) (0.32,-2.8) circle (1.7pt) (0.46,-2.8) circle (1.7pt) (0.55,-2.8) circle (1.7pt) (0.66,-2.8) circle (1.7pt) (0.69,-2.8) circle (1.7pt) (0.80,-2.8) circle (1.7pt) (0.89,-2.8) circle (1.7pt) (1.03,-2.8) circle (1.7pt) (1.12,-2.8) circle (1.7pt) (1.22,-2.8) circle (1.7pt) (1.26,-2.8) circle (1.7pt) (1.35,-2.8) circle (1.7pt) (1.44,-2.8) circle (1.7pt) (1.49,-2.8) circle (1.7pt) (1.58,-2.8) circle (1.7pt) (1.67,-2.8) circle (1.7pt) (1.81,-2.8) circle (1.7pt) (1.90,-2.8) circle (1.7pt) (2.01,-2.8) circle (1.7pt) (2.04,-2.8) circle (1.7pt) (2.15,-2.8) circle (1.7pt) (2.24,-2.8) circle (1.7pt) (2.38,-2.8) circle (1.7pt) (2.47,-2.8) circle (1.7pt) (2.56,-2.8) circle (1.7pt) (2.61,-2.8) circle (1.7pt) (2.70,-2.8) circle (1.7pt);
\node[left] at (-3.0,-1.2) {$a=\sqrt2,\ N=1$};
\node[left] at (-3.0,-2.0) {$N=3$};
\node[left] at (-3.0,-2.8) {$N=7$};
\node[below] at (0,-.05) {$0$};
\begin{scope}[xshift=5.6cm,yshift=-1.4cm]
\draw[mute] (-1.6,0)--(1.6,0) (0,-1.6)--(0,1.6);
\foreach \x in {-2,...,2} \foreach \y in {-2,...,2} \fill[leaf] (.7*\x,.7*\y) circle (1.7pt);
\node[above] at (0,1.65) {$a=i$};
\end{scope}
\end{tikzpicture}
```

So $\Z+a\Z$ is discrete exactly when $a$ is rational or nonreal. One of the main results of the paper is that $X_a$ is integrable, in a sense defined below, under exactly the same condition.

## Poisson manifolds and their leaves

On the plane with coordinates $p,q$, classical mechanics uses the bracket $\{f,g\}=\partial_pf\,\partial_qg-\partial_qf\,\partial_pg$ of two functions. A **Poisson manifold** is a manifold whose functions carry a bracket with the same formal properties: it is antisymmetric, it satisfies the Jacobi identity, and $\{f,\cdot\,\}$ obeys the product rule. Each function $f$ thus gives a direction of motion $\{f,\cdot\,\}$ at every point.

Following these motions from a given point, one may be unable to reach the whole manifold. The set of the points that can be reached is called a **symplectic leaf**. On a leaf, the bracket is nondegenerate and is equivalent to a *symplectic form*, a closed nondegenerate 2-form, which measures the areas of surfaces inside the leaf. A Poisson manifold is a union of symplectic leaves. A function that commutes with all the others for the bracket is a **Casimir function**, and it is constant on each leaf.

A simpler picture is ordinary space with the bracket $\{x_1,x_2\}=x_3$, $\{x_2,x_3\}=x_1$, $\{x_3,x_1\}=x_2$. The function $x_1^2+x_2^2+x_3^2$ commutes with all the others, so each motion stays at a fixed distance from the origin. The leaves are the spheres centred at the origin, and the origin itself. The bracket gives the sphere of radius $r$ the total area $4\pi r$.

::: example The space of the opening
On $X_a$ take the bracket for which $t$ is a Casimir function and
$$\{z,x\}=-x,\quad \{z,y\}=y,\quad \{x,y\}=\frac{\partial}{\partial z}\Bigl(z(z-t)(z-(1+a)t)\Bigr).$$
No motion changes $t$. The leaves are the surfaces obtained by fixing $t$. This bracket is holomorphic, that is, it is defined on complex functions.
:::

::: example Two spheres whose areas change at different speeds
Let $\kappa>0$ and $0<s<2+2\kappa$. To each point $\alpha=(\alpha_1,\alpha_2)$ of the square $(0,2)^2$, attach the product $X_\alpha=S^2\times S^2$ of two spheres of areas $2\pi(2-\alpha_1)$ and $2\pi(2-\alpha_2)$. Example 6.10 of the paper obtains the $X_\alpha$ from a torus action. Now let $\alpha$ move on the line $\alpha_1+\kappa\alpha_2=s$. The spaces $X_\alpha$ are the leaves of a Poisson manifold of dimension five.
:::

```tikz The second example, drawn for $\kappa=1$. The horizontal axis is the parameter along the line $\alpha_1+\kappa\alpha_2=s$. Over each point stands one leaf, a product of two spheres. The first area decreases and the second increases.
\begin{tikzpicture}[>=Stealth,line width=.7pt,every node/.style={font=\small}]
\draw[mute,->] (-1.2,-1.5)--(11.2,-1.5);
\foreach \x/\r/\q in {0/.68/.34,3.3/.59/.48,6.6/.48/.59,9.9/.34/.68}{
\begin{scope}[xshift=\x cm]
\draw[leaf,fill=tint] (-.18-\r,0) circle (\r);
\draw[leaf] (-.18-2*\r,0) arc (180:360:{\r} and {.28*\r});
\draw[ochre,fill=sand] (.18+\q,0) circle (\q);
\draw[ochre] (.18,0) arc (180:360:{\q} and {.28*\q});
\node at (0,0) {$\times$};
\draw[mute] (0,-1.15)--(0,-1.5);
\fill (0,-1.5) circle (1.6pt);
\end{scope}}
\node[leaf] at (-.86,1.0) {rate $-2\pi\kappa$};
\node[ochre!80!black] at (10.76,1.0) {rate $2\pi$};
\node[below] at (5,-1.55) {the line $\alpha_1+\kappa\alpha_2=s$, in the direction $(\kappa,-1)$};
\end{tikzpicture}
```

## What it means to integrate a Poisson manifold

A Lie algebra describes a group near its identity, and every finite-dimensional Lie algebra comes from a Lie group. The corresponding global object for a Poisson manifold is a groupoid.

A **groupoid** over $M$ is a set of arrows between points of $M$. Two arrows can be composed when the first ends where the second begins. Every point $x$ has a unit arrow $1_x$, and every arrow has an inverse. A group is a groupoid over a single point. The arrows from $x$ to $x$ form a group, called the **isotropy group** of $x$.

A **symplectic groupoid** over a Poisson manifold $M$ is a symplectic manifold of twice the dimension of $M$ whose points are the arrows of a groupoid over $M$. The composition has to be compatible with the symplectic form, and the form has to induce the given bracket on $M$. A Poisson manifold that has a symplectic groupoid is called **integrable**.

::: example A single symplectic manifold
Let $S$ be a symplectic manifold with form $\omega$. The *pair groupoid* $S\times S$ has exactly one arrow $(y,x)$ from $x$ to $y$, and $(z,y)(y,x)=(z,x)$. With the form $\omega_y-\omega_x$, it is a symplectic groupoid over $S$. Compatibility is the identity $\omega_z-\omega_x=(\omega_z-\omega_y)+(\omega_y-\omega_x)$.
:::

```tikz Left: arrows between points of one leaf. The composition of $g$ and $h$ is an arrow $hg$ from $x$ to $z$. Right: loops at a point, which form its isotropy group. If the arrows starting at each point form a connected set, points in different leaves are never joined.
\begin{tikzpicture}[>=Stealth,line width=.8pt,every node/.style={font=\small}]
\draw[leaf,fill=tint,line width=.6pt] (0,0) ellipse (3 and .85);
\coordinate (x) at (-1.9,0); \coordinate (y) at (0,.1); \coordinate (z) at (1.9,0);
\draw[->,shorten >=3pt,shorten <=3pt] (x) to[bend left=55] node[above]{$g$} (y);
\draw[->,shorten >=3pt,shorten <=3pt] (y) to[bend left=55] node[above]{$h$} (z);
\draw[->,leaf,shorten >=3pt,shorten <=3pt] (x) to[bend right=70,looseness=1.1] node[below]{$hg$} (z);
\foreach \p in {x,y,z} \fill (\p) circle (1.8pt);
\node[left=2pt] at (x) {$x$}; \node[below=2pt] at (y) {$y$}; \node[right=2pt] at (z) {$z$};
\begin{scope}[xshift=6.9cm]
\draw[leaf,fill=tint,line width=.6pt] (0,.95) ellipse (2.3 and .5);
\draw[ochre,fill=sand,line width=.6pt] (0,-.75) ellipse (2.3 and .5);
\coordinate (u) at (-.9,.95); \coordinate (w) at (.9,-.75);
\draw[->,shorten >=3pt,shorten <=3pt] (u) .. controls +(150:1.7) and +(30:1.7) .. (u);
\draw[->,shorten >=3pt,shorten <=3pt] (w) .. controls +(150:1.7) and +(30:1.7) .. (w);
\fill (u) circle (1.8pt) (w) circle (1.8pt);
\node[right] at (2.35,.95) {leaf}; \node[right] at (2.35,-.75) {another leaf};
\end{scope}
\end{tikzpicture}
```

A symplectic manifold alone is therefore always integrable. For a family of them the question is whether the groupoids of the leaves fit together into one smooth manifold. Symplectic groupoids were introduced as a geometric framework for quantization, which is one reason to want them.

## The obstruction: rates of change of areas

In this section, we state the criterion that decides whether a Poisson manifold is integrable.

When all leaves have the same dimension, the obstruction is made of the numbers of the opening. Take a sphere in a leaf and move it to nearby leaves. The derivative of its area is a linear function of the direction of motion. The derivatives obtained from all spheres in the leaf of a point $x$ form a group $\mathcal N_x$, called the **monodromy group** at $x$. Crainic and Fernandes defined monodromy groups for every Poisson manifold. They proved that a Poisson manifold is integrable if and only if its monodromy groups are *locally uniformly discrete*. This means that nonzero elements stay away from $0$, and that they do so uniformly near every point.

For the two spheres, move along the line in the direction $(\kappa,-1)$. The first area changes at rate $-2\pi\kappa$ and the second at rate $2\pi$. The monodromy group is
$$2\pi(\kappa\,\Z+\Z)\subset\R .$$
It does not depend on the point. If $\kappa$ is rational it is discrete, and the Poisson manifold is integrable. If $\kappa$ is irrational it is dense, and the Poisson manifold is not integrable.

The concentric spheres of ordinary space give a case with one sphere in each leaf. Away from the origin, the area $4\pi r$ grows at the constant rate $4\pi$ when $r$ increases. The combinations are the multiples of $4\pi$, and none of them is small except zero. This family is integrable.

The word "uniformly" cannot be removed. On $S^2\times(-1,1)$, give the sphere at height $t$ the area $1+t^2$. The monodromy group at height $t$ is $2t\,\Z$. Each of these groups is discrete, but their generators shrink to zero as $t\to0$, so this manifold is not integrable.

```tikz The monodromy groups $2t\,\mathbb Z$ of $S^2\times(-1,1)$ when the sphere at height $t$ has area $1+t^2$. On each vertical line the points are separated. Near $t=0$ the nonzero points come arbitrarily close to $0$.
\begin{tikzpicture}[>=Stealth,line width=.6pt,every node/.style={font=\small}]
\begin{scope}
\clip (-3,-2) rectangle (3,2);
\foreach \n in {-12,...,-1,1,2,...,12} \draw[rust!55] (-3,-.6*\n)--(3,.6*\n);
\foreach \t in {-2.4,-1.2,.6,1.8,2.7}{
\draw[mute] (\t,-2)--(\t,2);
\foreach \n in {-17,...,17} \fill[rust] (\t,.2*\n*\t) circle (1.7pt);}
\end{scope}
\draw[->] (-3.1,0)--(3.4,0) node[right]{$t$};
\draw[->] (0,-2.1)--(0,2.3) node[above]{$\mathcal N$};
\fill (0,0) circle (2pt);
\node[right,align=left] at (4.1,1.0) {at height $t$: the points $2tn$, $n\in\mathbb Z$};
\node[right,align=left] at (4.1,.2) {at $t=0$: only the point $0$};
\end{tikzpicture}
```

::: plain
A Poisson manifold is a space cut into slices, and areas can be measured inside each slice. One would like to describe it by a single larger smooth space of arrows. The obstruction is found by moving spheres from one slice to the next and recording how fast their areas change. If these speeds, combined with whole-number coefficients, can be nonzero and arbitrarily small near some point, the larger space does not exist. Otherwise it does.
:::

## Where the question comes from

Kronheimer (1989) constructed the ALE spaces, which are the smooth surfaces attached to a finite subgroup $\Gamma\subset SL_2(\mathbb C)$, as hyperkähler quotients, that is, quotients compatible with three symplectic forms at once. Nakajima (1994, 1998) extended the construction to general quivers and used the resulting varieties to build representations of Kac–Moody algebras. In the algebraic form given by Crawley-Boevey (2001), a quiver variety is obtained by fixing the value of a map $\mu$, called the *moment map*, and dividing by a group. The fixed value is called the *level*, and it is taken to be central.

A quiver variety is symplectic. When the level varies, one obtains a family of quiver varieties, which is only Poisson. Several older constructions already relax the level in this way. Letting the central level vary gives the simultaneous resolution of a Kleinian singularity and its deformations. Kazhdan, Kostant and Sternberg (1978) replaced the central value by a noncentral orbit of the group and found the Calogero–Moser spaces. In each case the constraint is an invariant submanifold of the space of values of $\mu$.

On the Poisson side, symplectic groupoids appear in work of Coste, Dazord and Weinstein (1987), and the integrability criterion is due to Crainic and Fernandes (2003, 2004). A result of Fernandes, Ortega and Ratiu (2009) implies that the Poisson quotient of *all* stable representations is integrable. A family of quiver varieties is a Poisson submanifold of this quotient, and Poisson submanifolds of integrable manifolds may fail to be integrable. So any failure is caused by the choice of levels.

A third line is shifted symplectic geometry, introduced by Pantev, Toën, Vaquié and Vezzosi (2013). There, reduction becomes an intersection, as explained in [the post on shifted structures](what-is-shifted.html). Mayrand (2025) defined 1-shifted coisotropics in differential geometry and proved a reduction theorem for them. This raises three questions for quiver varieties. How does integrability depend on the space of levels? How is it related to the geometry of the constraint? Can the reduced structure be quantized from its shifted presentation? The paper answers the first by computing all the monodromy groups, the second by studying the closures of certain leaves, and the third by changing the presentation.

## Quivers and their representations

A **quiver** $Q$ is a finite directed graph. A **representation** of $Q$ puts a vector space $\mathbb C^{v_i}$ at each vertex $i$ and a matrix on each arrow. The list $v=(v_i)$ is the dimension vector. Changing the bases of the spaces by matrices $g_i\in GL_{v_i}(\mathbb C)$ gives an equivalent representation, and one wants to describe representations up to this change.

To obtain a symplectic space, double the quiver. For every arrow $b\colon i\to j$ add an arrow $b^*\colon j\to i$. The entries of $b$ and $b^*$ play the roles of positions and momenta, with the symplectic form $\Omega=\sum_b\operatorname{tr}(db\wedge db^*)$. The moment map has one component per vertex,
$$\mu_i=\sum_{h(b)=i} b\,b^*-\sum_{t(b)=i} b^*b ,$$
where $h(b)$ and $t(b)$ are the head and tail of $b$. The **quiver variety** at a level $\lambda=(\lambda_i)$ is the set of the representations with $\mu_i=\lambda_i\,\mathrm{id}$ for all $i$, up to change of bases. A condition called stability, explained below, removes the representations that would make the quotient singular.

A change of bases multiplies $b$ on both sides: $b$ becomes $g_jbg_i^{-1}$ and $b^*$ becomes $g_ib^*g_j^{-1}$. The product $bb^*$ becomes $g_j\,bb^*g_j^{-1}$. If $bb^*$ is a multiple of the identity, it does not change. This is why fixing $\mu_i$ to a multiple of the identity is compatible with dividing by the changes of bases.

The smallest example has one arrow $b\colon1\to2$ and dimension one at both vertices. Then $b$ and $b^*$ are numbers, $\mu_2=bb^*$ and $\mu_1=-bb^*$. At the level $(-c,c)$ with $c\neq0$, the solutions of $bb^*=c$ are all equivalent, and the quiver variety is a point.

## The triangle, computed by hand

The space $X_a$ comes from the triangle with arrows $a_k\colon k\to k+1$, indices modulo $3$, and dimension one at each vertex. All the matrices are numbers.

```tikz The doubled quiver of the triangle. Green: the arrows $a_k$. Orange: the added arrows $a_k^*$. Every vertex has dimension one, and the label outside each vertex is its level. The three levels have sum $0$.
\begin{tikzpicture}[>=Stealth,line width=.8pt,v/.style={circle,draw,line width=.6pt,inner sep=2.5pt,font=\small}]
\node[v] (0) at (90:1.9) {$0$};
\node[v] (1) at (210:1.9) {$1$};
\node[v] (2) at (330:1.9) {$2$};
\draw[leaf,->] (0) to[bend right=14] node[left=1pt]{\small $a_0$} (1);
\draw[ochre,->] (1) to[bend right=14] node[right=1pt]{\small $a_0^*$} (0);
\draw[leaf,->] (1) to[bend right=14] node[below=1pt]{\small $a_1$} (2);
\draw[ochre,->] (2) to[bend right=14] node[above=1pt]{\small $a_1^*$} (1);
\draw[leaf,->] (2) to[bend right=14] node[right=1pt]{\small $a_2$} (0);
\draw[ochre,->] (0) to[bend right=14] node[left=1pt]{\small $a_2^*$} (2);
\node[above=3pt] at (0.north) {\small $\lambda_0=-(1+a)t$};
\node[left=4pt] at (1.west) {\small $\lambda_1=t$};
\node[right=4pt] at (2.east) {\small $\lambda_2=at$};
\end{tikzpicture}
```

**The equation.** Put $u_k=a_ka_k^*$. The moment map gives $\lambda_k=u_{k-1}-u_k$. Choose the levels $\lambda_1=t$, $\lambda_2=at$ and $\lambda_0=-(1+a)t$, with $t\neq0$. With $z=u_0$ we get
$$u_0=z,\qquad u_1=z-t,\qquad u_2=z-(1+a)t .$$
The functions that do not depend on the bases are generated by $x=a_0a_1a_2$, $y=a_0^*a_1^*a_2^*$, $z$ and $t$. Multiplying the three $u_k$ gives $xy=z(z-t)(z-(1+a)t)$, the equation of $X_a$.

**The bracket.** We have $\{a_k,a_k^*\}=1$, and the other brackets of coordinates vanish. For $z=a_0a_0^*$ and $x=a_0a_1a_2$, only the letters $a_0^*$ and $a_0$ have a nonzero bracket, so $\{z,x\}=a_0\,\{a_0^*,a_0\}\,a_1a_2=-x$. The other brackets are computed in the same way, and we find
$$\{z,x\}=-x,\qquad \{z,y\}=y,$$
$$\{x,y\}=u_1u_2+u_0u_2+u_0u_1 .$$
The last expression is the $z$-derivative of the cubic. The conditions $a\neq0,-1$ say that the three roots $0$, $t$, $(1+a)t$ are distinct. Then every representation at these levels is simple, which means that it has no smaller representation inside it, and stability plays no role.

**The spheres.** Fix $t$. Over a segment in the $z$-plane joining two roots and avoiding the third, take the points of the surface with $\lvert x\rvert=\lvert y\rvert$. Over an interior point of the segment, $xy$ is a fixed nonzero number, so these points form a circle. At both ends $xy=0$, and the circle shrinks to a point. The result is a sphere. Write $\Sigma_{01}$ for the sphere over the segment from $0$ to $t$ and $\Sigma_{12}$ for the one over the segment from $t$ to $(1+a)t$.

```tikz The roots of the cubic in the $z$-plane, for $a$ nonreal (left) and for $a>0$ (right). Each segment carries a sphere, drawn as a union of circles. Its complex area is $-2\pi i$ times the segment, seen as a complex number.
\begin{tikzpicture}[line width=.7pt]
\begin{scope}
\coordinate (O) at (0,0); \coordinate (T) at (2.6,.3); \coordinate (S) at (2.0,2.4);
\begin{scope}[rotate around={6.6:(1.3,.15)}]
\draw[leaf,fill=tint] (1.3,.15) ellipse (1.308 and .32);
\foreach \u/\h in {-.8/.25,-.4/.305,0/.32,.4/.305,.8/.25} \draw[leaf!60] (1.3+\u,.15) ellipse (.07 and \h);
\end{scope}
\begin{scope}[rotate around={105.9:(2.3,1.35)}]
\draw[ochre,fill=sand] (2.3,1.35) ellipse (1.092 and .3);
\foreach \u/\h in {-.7/.23,-.35/.285,0/.3,.35/.285,.7/.23} \draw[ochre!70] (2.3+\u,1.35) ellipse (.07 and \h);
\end{scope}
\draw (O)--(T)--(S);
\foreach \p in {O,T,S} \fill (\p) circle (2pt);
\node[below left] at (O) {\small $0$};
\node[below right] at (T) {\small $t$};
\node[above] at (S) {\small $(1+a)t$};
\node[leaf] at (1.25,-.5) {\small $\Sigma_{01}$};
\node[ochre!80!black] at (3.1,1.5) {\small $\Sigma_{12}$};
\end{scope}
\begin{scope}[xshift=5.6cm,yshift=.9cm]
\coordinate (O) at (0,0); \coordinate (T) at (2.2,0); \coordinate (S) at (5.3,0);
\draw[leaf,fill=tint] (1.1,0) ellipse (1.1 and .32);
\foreach \u/\h in {-.7/.247,-.35/.303,0/.32,.35/.303,.7/.247} \draw[leaf!60] (1.1+\u,0) ellipse (.07 and \h);
\draw[ochre,fill=sand] (3.75,0) ellipse (1.55 and .32);
\foreach \u/\h in {-1/.244,-.5/.303,0/.32,.5/.303,1/.244} \draw[ochre!70] (3.75+\u,0) ellipse (.07 and \h);
\draw (O)--(S);
\foreach \p in {O,T,S} \fill (\p) circle (2pt);
\node[left=2pt] at (O) {\small $0$};
\node[below=6pt] at (T) {\small $t$};
\node[above=4pt] at (S) {\small $(1+a)t$};
\node[leaf] at (1.1,-.65) {\small $\Sigma_{01}$};
\node[ochre!80!black] at (3.75,-.65) {\small $\Sigma_{12}$};
\end{scope}
\end{tikzpicture}
```

**The areas.** On the surface at level $t$ the symplectic form is $\Omega=dx\wedge dz/x$. On $\Sigma_{01}$ put $z=t\tau$ with $0\leq\tau\leq1$ and $x=\rho(\tau)e^{i\varphi}$. Then $\Omega=-i\,t\,d\tau\wedge d\varphi$. The same computation on $\Sigma_{12}$, where $dz=at\,d\tau$, gives
$$\int_{\Sigma_{01}}\Omega=-2\pi i\,t,\qquad \int_{\Sigma_{12}}\Omega=-2\pi i\,at .$$
These complex areas are called *periods*. Both are linear in $t$, with slopes proportional to $1$ and $a$. The group of slopes is $\Z+a\Z$ up to the factor $-2\pi i$, and this is where the question of the opening enters.

When $\Z+a\Z$ is discrete, the paper constructs a symplectic groupoid for $X_a$. The isotropy group of each point is the quotient $A_L=\mathbb C/2\pi i(\Z+a\Z)$. When $a$ is real and irrational, this quotient is not a Lie group.

```tikz The quotient of the plane by $\mathbb Z+a\mathbb Z$, which is $A_L$ after division by $2\pi i$. Edges with the same colour are glued. Left: a cylinder. Middle: a torus. Right: infinitely many points of a dense set would have to be glued to $0$, and no smooth quotient exists.
\begin{tikzpicture}[>=Stealth,line width=.7pt,every node/.style={font=\small}]
\begin{scope}
\fill[tint] (0,-1.1) rectangle (1.1,1.1);
\draw[leaf,line width=1.2pt] (0,-1.1)--(0,1.1) (1.1,-1.1)--(1.1,1.1);
\draw[->] (1.4,0)--(1.95,0);
\draw[leaf,fill=tint] (2.2,-.9)--(2.2,.9) arc (180:0:.45 and .14)--(3.1,-.9) arc (0:-180:.45 and .14);
\draw[leaf] (2.2,.9) arc (180:360:.45 and .14);
\node[align=center] at (1.55,-1.75) {$a=1$, cylinder $\mathbb C^\times$};
\end{scope}
\begin{scope}[xshift=4.6cm]
\fill[tint] (0,-.55) rectangle (1.1,.55);
\draw[leaf,line width=1.2pt] (0,-.55)--(0,.55) (1.1,-.55)--(1.1,.55);
\draw[ochre,line width=1.2pt] (0,-.55)--(1.1,-.55) (0,.55)--(1.1,.55);
\draw[->] (1.4,0)--(1.95,0);
\draw[leaf,fill=tint] (3.0,0) ellipse (.85 and .5);
\draw[leaf,fill=white] (2.62,.05) to[bend right=35] (3.38,.05) to[bend right=28] (2.62,.05);
\draw[leaf] (2.5,.13) to[bend right=12] (2.62,.05) (3.5,.13) to[bend left=12] (3.38,.05);
\node[align=center] at (1.7,-1.75) {$a=i$, elliptic curve};
\end{scope}
\begin{scope}[xshift=9.4cm]
\draw[mute] (-.2,0)--(3.0,0);
\begin{scope}[shift={(1.4,0)}]\foreach \m/\n in {0/0,1/-1,-1/1,3/-2,-3/2,-4/3,4/-3,6/-4,-6/4,7/-5,-7/5,2/-1,-2/1,-1/0,1/0,-2/2,2/-2,5/-3,-5/3,-5/4,5/-4,8/-5,-8/5,0/1,0/-1,-3/3,3/-3,4/-2,-4/2,6/-5,-6/5,-8/6,8/-6,9/-6,-9/6} \fill[rust] ({.74*(\m+1.41421*\n)},0) circle (1.5pt);\end{scope}
\fill (1.4,0) circle (2.2pt); \node[above=2pt] at (1.4,0) {$0$};
\node[align=center] at (1.4,-1.75) {$a=\sqrt2$, no Lie group};
\end{scope}
\end{tikzpicture}
```

| $a$ | the group $\Z+a\Z$ | isotropy $A_L$ | $X_a$ integrable? |
|:--|:--|:--|:--|
| $1$ | $\Z$ | $\mathbb C^\times$ | yes |
| $2/3$ | $\tfrac13\Z$ | $\mathbb C^\times$ | yes |
| $i$ | a lattice in $\mathbb C$ | an elliptic curve | yes, with a proper groupoid |
| $\sqrt2$ | dense in $\R$ | not a Lie group | no |

The failure comes from the bracket. The same family of surfaces also carries integrable brackets. Since $t$ is a Casimir function, multiplying the bracket by $t$ gives another Poisson structure on $X_a$ with the same leaves. It is integrable for every $a$, because the rescaling makes the periods constant.

## Decorations: letting the level vary

The general construction replaces the line of levels by any invariant submanifold. The product $G_v=\prod_iGL_{v_i}(\mathbb C)$, called the gauge group, acts on the space $X=\operatorname{Rep}(\overline Q,v)$ of representations of the doubled quiver. Multiplying all $g_i$ by the same scalar has no effect, so the group that acts is the quotient $PG_v$ of $G_v$ by the diagonal scalars. The moment map takes its values in the space $\g_v^0$ of tuples of matrices with total trace zero, which is the dual of the Lie algebra $\mathfrak{pg}_v$ of $PG_v$.

The quotient by $PG_v$ is a manifold only after some representations have been removed. A *stability parameter* is a vector $\theta\in\Z^{Q_0}$ with $\theta\cdot v=0$, where $Q_0$ is the set of vertices. A representation is **stable** if all its nonzero proper subrepresentations $x'$ satisfy $\theta\cdot\dim x'>0$. The stable representations form an open set $X^{\theta\text{-s}}$, on which $PG_v$ acts freely and properly.

::: definition Definition 1.1 (decoration)
A **decoration** $N$ of $(Q,v)$, where $v$ is a nonzero dimension vector, is a $G_v$-invariant embedded complex submanifold $N^0\subset\g_v^0$. The associated **decorated quiver variety** is
$$\mathcal M_\theta(v,N)=Z^\circ/PG_v,\qquad Z^\circ=\mu^{-1}(N^0)\cap X^{\theta\text{-s}} .$$
:::

One can often decorate vertex by vertex. A vertex may be *fixed* to a single orbit, for instance a scalar matrix, which is Nakajima's case. It may be allowed to vary over all scalar matrices, as in the triangle. It may carry the diagonalizable matrices with prescribed eigenvalue multiplicities and varying eigenvalues. It may also be left free.

::: example The Calogero–Moser family
Take one vertex, one loop $B$ and dimension $n\geq 2$. Then $\mu=[B,B^*]$. Decorate the vertex by the traceless diagonalizable matrices $A$ such that $A+c\,\mathrm{id}$ has rank one for some $c\neq0$. This decoration has dimension $2n-1$, and the decorated quiver variety has dimension $2n+1$. Its leaves are the Calogero–Moser spaces, of dimension $2n$.
:::

The first theorem says that this construction always gives a Poisson manifold, and it identifies the leaves. In its statement, $q(v)=\sum_iv_i^2-\sum_bv_{t(b)}v_{h(b)}$ is the Tits form of $Q$. A holomorphic bracket is encoded by a bivector $\Pi$, which has an *underlying real Poisson structure* $4\operatorname{Re}\Pi$. By a theorem of Laurent-Gengoux, Stiénon and Xu (2009), one is integrable exactly when the other is.

::: theorem Theorem A (decorated quiver varieties)
Let $N$ be a decoration of $(Q,v)$ and let $\theta\in\Z^{Q_0}$ with $\theta\cdot v=0$ be such that $Z^\circ$ is nonempty. Then $\mathcal M_\theta(v,N)$ is a holomorphic Poisson manifold of complex dimension $2p(v)+\dim N^0$, computed on each connected component of $N^0$, where $p(v)=1-q(v)$. Its underlying real Poisson manifold is the reduced space of the intersection of the 1-shifted coisotropic $PG_v\ltimes N^0$ with the 1-shifted Lagrangian $PG_v\ltimes X^{\theta\text{-s}}$ of the cotangent groupoid $T^*PG_v$. Its symplectic leaves are the connected components of the quiver varieties $\mu^{-1}(\mathcal O)^{\theta\text{-s}}/PG_v$, for the $G_v$-orbits $\mathcal O\subset N^0$.
:::

For the triangle, $q(v)=3-3=0$ and $p(v)=1$. The levels form a line, so the formula gives dimension $2+1=3$, the dimension of $X_a$. For the Calogero–Moser family, $q(n)=0$ and the formula gives $2+(2n-1)=2n+1$, as announced.

The second sentence of the theorem reads the construction as an intersection. The space $Z^\circ$ is cut out by two conditions. The representation must be stable, and its moment map must lie in $N^0$. In shifted geometry each condition is an object with its own structure, placed over the same groupoid $T^*PG_v$, and the Poisson structure on the quotient results from the two. A 1-shifted Lagrangian carries a 2-form. A 1-shifted coisotropic carries a Poisson structure (in general, a Dirac structure) in its place. Here it is the Lie–Poisson structure that $N^0$ inherits from $\g_v^0$.

```tikz The intersection in Theorem A. Changing the decoration changes only the orange corner. The green corner is the result.
\begin{tikzpicture}[>=Stealth,line width=.6pt,n/.style={font=\small,inner sep=5pt,rounded corners=2pt}]
\node[n,fill=tint,draw=leaf] (M) at (0,0) {$\mathcal M_\theta(v,N)$};
\node[n] (Z) at (4,0) {$PG_v\ltimes Z^\circ$};
\node[n] (X) at (8.6,0) {$PG_v\ltimes X^{\theta\text{-s}}$};
\node[n,fill=sand,draw=ochre] (N) at (4,-2) {$PG_v\ltimes N^0$};
\node[n] (T) at (8.6,-2) {$T^*PG_v$};
\draw[->] (Z)--node[above]{\small quotient}(M);
\draw[->] (Z)--(X); \draw[->] (Z)--(N); \draw[->] (N)--(T);
\draw[->] (X)--node[right]{\small $\mathrm{id}\times\mu$}(T);
\node[right=2pt,mute!70!black] at (X.east) {\small stable};
\node[left=3pt,mute!70!black] at (N.west) {\small moment map in $N^0$};
\end{tikzpicture}
```

When $N^0$ is a single orbit, its Poisson structure is symplectic, both conditions are Lagrangian, and we are back to an ordinary quiver variety.

## Central families

In this section, we extend the computation made for the triangle to all families whose levels are scalars.

Suppose that $N^0$ consists of scalar levels $(\lambda_i\,\mathrm{id})_i$, as for the triangle. We then speak of a **central family**. Assume $v_i>0$ for all $i$. The scalar levels form the vector space $\mathfrak L_v=\{\lambda\in\mathbb C^{Q_0}:\lambda\cdot v=0\}$, which contains the lattice $\Lambda=\mathfrak L_v\cap\Z^{Q_0}$. For a connected embedded complex submanifold $L\subset\mathfrak L_v$, write $\mathcal M_\theta(L)$ for the family over $L$, and $\mathcal M_{\theta,\lambda}$ for the quiver variety at level $\lambda$.

To compute the rates of change of areas in general, we need a way to count how a sphere sits in a quiver variety. In the triangle there were two spheres, with periods $-2\pi i\lambda_1$ and $-2\pi i\lambda_2$. In general, each $m\in\Lambda$ gives a homomorphism $\prod_i\det(g_i)^{m_i}$ from $PG_v$ to $\mathbb C^\times$, hence a line bundle $\mathcal L_m$ on the quotient. A line bundle has an integer degree on each sphere, given by its Chern class $c_1$. Let $S_x$ be the leaf through $x$ and let $H_x\subset H_2(S_x;\Z)$ be the group of classes represented by spheres. The degrees give a homomorphism
$$\Phi\colon H_x\to\Lambda^*=\operatorname{Hom}(\Lambda,\Z),\qquad \Phi(\sigma)(m)=\langle c_1(\mathcal L_m),\sigma\rangle .$$
Extending linearly, we view elements of $\Lambda^*$ as linear forms on $\mathfrak L_v$, which can be restricted to subspaces. For the triangle, $\Phi(\Sigma_{01})$ and $\Phi(\Sigma_{12})$ are the forms $\lambda\mapsto\lambda_1$ and $\lambda\mapsto\lambda_2$. On the line of levels $(-(1+a)t,t,at)$ they restrict to $t\mapsto t$ and $t\mapsto at$.

The next theorem says that the computation for the triangle works for every family over an affine space of levels, and that discreteness at each point is enough.

::: theorem Theorem C (integrability of central families)
Assume $v_i>0$ for every $i$. Let $L$ be a connected open subset of a complex affine subspace of $\mathfrak L_v$ with direction $\vec L$, and assume that $\mathcal M_\theta(L)$ is nonempty. Then $\mathcal M_\theta(L)$ is a regular holomorphic Poisson manifold whose symplectic leaves are the connected components of the quiver varieties $\mathcal M_{\theta,\lambda}$, $\lambda\in L$. The conormal space of the leaf through $x$ is identified with $\operatorname{Hom}_{\R}(\vec L,\R)$, and
$$\mathcal N_x=\bigl\{\operatorname{Re}\bigl(2\pi i\,\Phi(\sigma)|_{\vec L}\bigr):\sigma\in H_x\bigr\}.$$
The family is integrable if and only if $\Phi(H_x)|_{\vec L}$ is discrete in $\operatorname{Hom}_{\mathbb C}(\vec L,\mathbb C)$ for every $x$. This holds if $\Lambda^*|_{\vec L}$ is discrete, for instance if $\vec L$ is defined over $\mathbb Q$, and then the family is integrated by a Hausdorff holomorphic symplectic groupoid obtained by reducing a pair groupoid by an abelian complex Lie group.
:::

Here *regular* means that all leaves have the same dimension, and the *conormal space* is the space of linear forms on the directions transverse to the leaf. In ordinary words, integrability is decided by a linear subspace $\vec L$ and by subgroups of a lattice. For a general Poisson manifold, discreteness at each point does not suffice, as $S^2\times(-1,1)$ shows. It suffices here because the levels form an affine space and the family is algebraic. Through finite coverings, the criterion also covers decorations by diagonalizable matrices whose eigenvalues vary in open subsets of affine spaces.

For the triangle, the theorem is used as follows. The direction $\vec L$ is the line of the multiples of $(-(1+a),1,a)$. The two spheres give the forms $t\mapsto t$ and $t\mapsto at$ on this line. A combination with coefficients $m$ and $n$ gives $t\mapsto(m+na)\,t$. The set of these forms is discrete exactly when $\Z+a\Z$ is discrete, and this is the answer found by hand.

## Kleinian families

The next theorem concerns the family that motivated the subject. Let $\Gamma\subset SL_2(\mathbb C)$ be a nontrivial finite subgroup. The quotient $\mathbb C^2/\Gamma$ has a singular point, called a Kleinian singularity. Its *minimal resolution* replaces the singular point by a tree of spheres. For $\Gamma=\Z/3$ the singularity is $xy=z^3$, which is the equation of $X_a$ with $t=0$.

These resolutions and their deformations are quiver varieties. The McKay quiver of $\Gamma$ is the double of a quiver $Q$ with vertices $0,\dots,r$, whose graph is an extended Dynkin diagram. For $\Gamma=\Z/3$ it is the triangle. We take $v=\delta$, the minimal positive imaginary root, which for the triangle is $(1,1,1)$. The space of levels $\mathfrak h=\mathfrak L_\delta$ has dimension $r$. The coordinates $e_i\colon\lambda\mapsto\lambda_i$ for $1\leq i\leq r$ are the simple roots of the finite root system, and $\Lambda^*$ is the root lattice $Q_{\mathrm{fin}}=\Z e_1\oplus\dots\oplus\Z e_r$. We call $\theta$ generic for $\delta$ if $\theta\cdot\beta\neq0$ whenever $0<\beta<\delta$.

::: theorem Theorem D (integrability of Kleinian families)
Let $\theta$ be generic for $\delta$, and let $L$ be a connected open subset of a complex affine subspace of $\mathfrak h$ with direction $\vec L$. Then $\mathcal M_\theta(L)$ is integrable if and only if $Q_{\mathrm{fin}}|_{\vec L}$ is discrete in $\operatorname{Hom}_{\mathbb C}(\vec L,\mathbb C)$.

In particular, let $\Gamma=\Z/3$, let $a\in\mathbb C\setminus\{0,-1\}$ and let $L=\{(-(1+a)t,\,t,\,at):t\in\mathbb C^\times\}$. Then $\mathcal M_\theta(L)$ is isomorphic, as a holomorphic Poisson manifold, to the space $X_a$ of the opening, and $X_a$ is integrable if and only if $a$ is rational or nonreal.
:::

For $L=\mathfrak h$ the restriction does nothing and the lattice is discrete. The universal Poisson deformation of the minimal resolution of $\mathbb C^2/\Gamma$ is therefore integrable, while its restriction to a line may not be.

For the triangle, $L=\mathfrak h$ means that $\lambda_1$ and $\lambda_2$ vary independently. A combination of the two spheres then gives the form $m\lambda_1+n\lambda_2$ in two variables. It is small only if $m$ and $n$ are both small, hence zero. When we impose $\lambda_2=a\lambda_1$, the two variables become proportional, and $m+na$ can be small although $m$ and $n$ are large.

The $X_a$ form a smooth algebraic family. Yet the set of parameters with $X_a$ integrable is not constructible, which means that it cannot be described by finitely many polynomial equations and inequations in $a$. Such a description would give a finite set or the complement of a finite set. Here the set and its complement are both infinite.

## All decorations, and a fixed determinant

When the decoration is not central, the group that fixes a level may be nonabelian, and the monodromy group has to be computed in a covering group. The next theorem does this for every decoration. For $\xi\in N^0$, let $G_\xi\subset PG_v$ be its stabilizer, with Lie algebra $\g_\xi$ and universal cover $\widetilde G_\xi$. Let $\mathfrak k_\xi\subset\mathfrak{pg}_v$ be the annihilator of $T_\xi N^0$. It measures the directions in which the decoration does constrain the level. In general the conormal space $\nu_x^*$ of a leaf is a Lie algebra that may be nonabelian. The monodromy group $\mathcal N_x$ then consists of the central elements of $\nu_x^*$ whose exponential lies in a certain central subgroup $\widetilde{\mathcal N}_x$ of the simply connected group of $\nu_x^*$.

::: theorem Theorem B (monodromy of decorated quiver varieties)
Let $N$ be a decoration of $(Q,v)$, let $z\in Z^\circ$ with image $x\in\mathcal M_\theta(v,N)$, and let $\xi=\mu(z)$. The group $G_\xi$ is connected and $\mathfrak k_\xi$ is an ideal of $\g_\xi$. For the underlying real Poisson manifold, $\nu_x^*\cong\g_\xi/\mathfrak k_\xi$ and
$$\widetilde{\mathcal N}_x=\Theta\bigl(\partial\,\pi_2(S_x,x)\bigr).$$
Here $\partial\colon\pi_2(S_x,x)\to\pi_1(G_\xi)\subset\widetilde G_\xi$ is the boundary map at $z$ of the principal $G_\xi$-bundle $\mu^{-1}(\xi)^{\theta\text{-s}}\to\mu^{-1}(\xi)^{\theta\text{-s}}/G_\xi$, and $\Theta$ is the quotient map of $\widetilde G_\xi$ by its connected subgroup with Lie algebra $\mathfrak k_\xi$. If the connected subgroup of $G_\xi$ with Lie algebra $\mathfrak k_\xi$ is closed, then $\mathcal N_x$ is discrete.
:::

The map $\partial$ turns a sphere in a leaf into a loop in $G_\xi$, and $\Theta$ divides by the directions that the decoration constrains. The two extreme cases are easy to read. For a single orbit, $\mathfrak k_\xi=\g_\xi$ and there is no monodromy. For the decoration $\g_v^0$, which imposes nothing, $\mathfrak k_\xi=0$ and $\widetilde{\mathcal N}_x$ sits inside the discrete group $\pi_1(G_\xi)$. Trouble can only come from intermediate decorations, where the quotient by $\mathfrak k_\xi$ may fold a discrete group into a dense one.

Here is a case where it does. Take the quiver of type $D_4$ with arrows $a_k\colon k\to\star$, dimension two at the centre and one at the outer vertices. Leave the outer vertices free, and require $\det\mu_\star=c$ at the centre, for a fixed $c\neq0$.

```tikz Left: the $D_4$ quiver with the determinantal decoration. Right: where $\mu_\star$ has distinct eigenvalues $\xi_1,\xi_2$, attaching the orange vertex $[1]$ turns it into a central family for the extended quiver $\widetilde D_4$, with the scalar levels shown at $\star$ and $[1]$. Circled numbers are dimensions.
\begin{tikzpicture}[>=Stealth,line width=.6pt,v/.style={circle,draw,inner sep=2.5pt,font=\small}]
\begin{scope}
\node[v,draw=leaf,fill=tint] (c) at (0,0) {$2$};
\node[v] (1) at (-1.7,1.1) {$1$};
\node[v] (2) at (-1.9,-.2) {$1$};
\node[v] (3) at (-1.2,-1.4) {$1$};
\draw[->] (1)--node[above right=-2pt]{\small $a_1$}(c);
\draw[->] (2)--node[above=-1pt]{\small $a_2$}(c);
\draw[->] (3)--node[below right=-2pt]{\small $a_3$}(c);
\node[leaf,right=4pt] at (c.east) {\small $\det\mu_\star=c$};
\node[left=2pt] at (1.west) {\small free};
\node[left=2pt] at (2.west) {\small free};
\node[left=2pt] at (3.west) {\small free};
\end{scope}
\begin{scope}[xshift=6.6cm]
\node[v,draw=leaf,fill=tint] (c) at (0,0) {$2$};
\node[v] (1) at (-1.7,1.1) {$1$};
\node[v] (2) at (-1.9,-.2) {$1$};
\node[v] (3) at (-1.2,-1.4) {$1$};
\node[v,draw=ochre,fill=sand] (4) at (2.1,0) {$1$};
\draw[->] (1)--node[above right=-2pt]{\small $a_1$}(c);
\draw[->] (2)--node[above=-1pt]{\small $a_2$}(c);
\draw[->] (3)--node[below right=-2pt]{\small $a_3$}(c);
\draw[ochre,->] (4)--node[above]{\small $b$}(c);
\node[leaf,above=3pt] at (c.north) {\small $\xi_1$};
\node[ochre!80!black,above=3pt] at (4.north) {\small $\xi_2-\xi_1$};
\node[below=2pt] at (4.south) {\small $[1]$};
\end{scope}
\end{tikzpicture}
```

By Theorem A this is a holomorphic Poisson manifold of dimension five. At a point where $\mu_\star$ has distinct eigenvalues, $G_\xi$ is a torus of dimension four. Its coordinates are two scalars on the eigenlines and three at the outer vertices, modulo the diagonal. The derivative of the determinant at $A$ is $B\mapsto\operatorname{tr}(\operatorname{adj}(A)B)$, where $\operatorname{adj}(A)=\operatorname{tr}(A)\,\mathrm{id}-A$, so $\mathfrak k_\xi$ is the line spanned by $(\xi_2,\xi_1,0,0,0)$. We need the image of the integer lattice $2\pi i\,\Z^5$ in the quotient by this line and by the diagonal. The linear map that sends $(x_1,x_2,y_1,y_2,y_3)$ to
$$\bigl(y_1-y_2,\;y_2-y_3,\;\xi_1(x_1-y_3)-\xi_2(x_2-y_3)\bigr)$$
kills exactly these two directions. It sends the lattice onto $2\pi i\bigl(\Z\oplus\Z\oplus(\Z\xi_1+\Z\xi_2)\bigr)$.

Proposition 5.12 shows that $\mathcal N_x$ is always contained in this group and, for generic values of the moment map, equal to it. Now choose such a generic value with $\xi_1/\xi_2$ real and irrational and $\xi_1\xi_2=c$. The third factor is dense in a real line, for the same reason as $\Z+\sqrt2\,\Z$. So the decorated quiver variety is not integrable, for any $c\neq0$. The quotient of all stable representations is integrable, and $\det\mu_\star$ is a Casimir function on it. None of its nonzero level sets is integrable.

## Why these theorems are true

**Theorem A.** Take an invariant function on $Z^\circ$ and extend it locally to a function $F$ on $X$. The motion generated by $F$ is a vector field $X_F$. The moment map identity gives $\langle d\mu(X_F),\eta\rangle=-dF(\eta_X)=0$ along $Z^\circ$, for every $\eta$ in the Lie algebra of the group. So $X_F$ is tangent to the fibres of $\mu$, and in particular to $Z^\circ$. The bracket of two extensions therefore depends only on the original functions, whatever the submanifold $N^0$. It remains to compare this bracket with the one produced by Mayrand's reduction theorem.

**Theorem C.** An argument of Duistermaat and Heckman gives the periods of the reduced forms,
$$\int_\sigma\Omega_\lambda=-2\pi i\,\Phi(\sigma)(\lambda).$$
They are linear in the level, as in the triangle. Differentiating along $\vec L$ and taking real parts yields $\mathcal N_x$. It remains to pass from discreteness at each point to uniform discreteness. The family over an affine space is algebraic, so Hardt's semialgebraic triviality theorem (1980) cuts the base into finitely many pieces over which the family is topologically trivial. Hence only finitely many groups $\Phi(H_x)$ occur (Lemma 4.11). Finitely many discrete groups share a radius below which they have no nonzero element, and this is the uniform bound required. The shrinking generators of $S^2\times(-1,1)$ cannot occur here.

**Theorem D.** By Theorem C, it suffices to show that $\Phi(H_x)=Q_{\mathrm{fin}}$ at *every* point. On the minimal resolution, at level $0$, the exceptional curves are spheres that generate the second homology, and the Kirwan surjectivity theorem of McGerty and Nevins (2018) shows that they pair perfectly with the classes $c_1(\mathcal L_m)$. The groups $\Phi(H_x)$ can only grow when $x$ moves to a nearby point, so equality holds near level $0$. Multiplying a representation by $s\in\mathbb C^\times$ multiplies its level by $s^2$, which carries the result to all levels.

**Theorem B.** The boundary map of Crainic and Fernandes is defined through paths in a Lie algebroid attached to the Poisson structure. A Lie algebroid is the infinitesimal version of a groupoid, as a Lie algebra is of a group. This one is hard to compute with directly. The proof replaces this algebroid by a simpler one, made of the invariant vector fields on $Z^\circ$ tangent to the fibres of $\mu$. A sphere in a leaf, seen as a square with collapsed boundary, lifts to $\mu^{-1}(\xi)$. The lift closes up except along one side, where it traces a loop in $G_\xi$. This loop is the value of $\partial$, and $\Theta$ records the kernel of the projection between the two algebroids.

## When the answer is no: closures of leaves

What does $a=\sqrt2$ look like before the quotient is taken? The constraint $Z=\mu^{-1}(L)^{\theta\text{-s}}$ is a *coisotropic* submanifold. This means that the directions orthogonal to $Z$ for the symplectic form are tangent to $Z$. They cut $Z$ into *characteristic leaves*. These leaves are the orbits of a connected subgroup $K$ of the gauge group. For $a$ real and irrational, $K$ is not closed.

The example with two spheres shows the phenomenon on a torus. There the characteristic leaves are lines of direction $(1,\kappa)$ on the orbits of the torus $(\R/2\pi\Z)^2$.

```tikz A line of direction $(1,\kappa)$ on a torus, drawn as a square with opposite sides glued. Left: $\kappa=2/3$, and the line closes up. Right: $\kappa=1/\sqrt2$. The line never closes, only its beginning is drawn, and its closure is the whole torus.
\begin{tikzpicture}[line width=.8pt,every node/.style={font=\small}]
\begin{scope}[scale=2.9]
\fill[tint!50] (0,0) rectangle (1,1);
\draw[leaf,line width=1.1pt] (0.000,0.000)--(1.000,0.667) (0.000,0.667)--(0.500,1.000) (0.500,0.000)--(1.000,0.333) (0.000,0.333)--(1.000,1.000);
\draw[line width=.6pt] (0,0) rectangle (1,1);
\node[below] at (.5,-.04) {closed leaves};
\end{scope}
\begin{scope}[xshift=5cm,scale=2.9]
\fill[sand!60] (0,0) rectangle (1,1);
\draw[rust] (0.000,0.000)--(1.000,0.707) (0.000,0.707)--(0.414,1.000) (0.414,0.000)--(1.000,0.414) (0.000,0.414)--(0.828,1.000) (0.828,0.000)--(1.000,0.121) (0.000,0.121)--(1.000,0.828) (0.000,0.828)--(0.243,1.000) (0.243,0.000)--(1.000,0.536) (0.000,0.536)--(0.657,1.000) (0.657,0.000)--(1.000,0.243) (0.000,0.243)--(1.000,0.950) (0.000,0.950)--(0.071,1.000) (0.071,0.000)--(1.000,0.657) (0.000,0.657)--(0.485,1.000) (0.485,0.000)--(1.000,0.364) (0.000,0.364)--(0.899,1.000) (0.899,0.000)--(1.000,0.071) (0.000,0.071)--(1.000,0.778) (0.000,0.778)--(0.314,1.000) (0.314,0.000)--(1.000,0.485) (0.000,0.485)--(0.728,1.000) (0.728,0.000)--(1.000,0.192) (0.000,0.192)--(1.000,0.899) (0.000,0.899)--(0.142,1.000) (0.142,0.000)--(1.000,0.607) (0.000,0.607)--(0.556,1.000) (0.556,0.000)--(1.000,0.314) (0.000,0.314)--(0.971,1.000);
\draw[line width=.6pt] (0,0) rectangle (1,1);
\node[below] at (.5,-.04) {dense leaves};
\end{scope}
\end{tikzpicture}
```

When the leaves are not closed, the space of leaves $Z/K$ is not Hausdorff: some distinct points cannot be separated. One can divide by the closure $\overline K$ and obtain a manifold.

```tikz Successive quotients of the constraint. For $X_{\sqrt2}$ the real dimensions are $10$, $8$, $7$ and $6$.
\begin{tikzcd}[column sep=2.6em,row sep=.4em]
Z \arrow[r] & Z/K \arrow[r] & W=Z/\overline K \arrow[r] & Z/G\\
\text{\small coisotropic} & \text{\small leaf space,} & \text{\small regular Poisson,} & \text{\small reduced family,}\\
& \text{\small may be non-Hausdorff} & \text{\small corank }\operatorname{irr}(\mathcal A) & \text{\small corank }\dim\mathcal A
\end{tikzcd}
```

The paper treats a general situation. Let $(X,\omega_X,\mu)$ be a Hamiltonian $G$-space, that is, a symplectic manifold with an action of $G$ and a moment map. Let $G$ be connected and act freely and properly, and let $\chi\colon G\to\mathbb T$ be a surjective homomorphism onto a connected abelian Lie group with connected kernel. Write $\mathfrak t$ for the Lie algebra of $\mathbb T$, $\Lambda_{\mathfrak t}=\ker(\exp)$, and $\Lambda_{\mathfrak t}^\vee$ for the linear forms on $\mathfrak t$ that are integral on $\Lambda_{\mathfrak t}$. Let $\mathcal A\subset\mathfrak t^*$ be an affine subspace with direction $\vec{\mathcal A}$ such that $Z=\mu^{-1}((d\chi)^*\mathcal A)$ is nonempty.

The *irrationality* of $\mathcal A$ counts the directions of $\mathcal A$ that integral forms do not reach,
$$\operatorname{irr}(\mathcal A)=\dim\vec{\mathcal A}-\dim\operatorname{span}_{\R}(\vec{\mathcal A}\cap\Lambda_{\mathfrak t}^\vee).$$
For the line $\alpha_1+\kappa\alpha_2=s$ it is $0$ if $\kappa$ is rational and $1$ otherwise. Each leaf $S$ of $Z/G$ carries a principal $\mathbb T$-bundle, whose Chern class gives a homomorphism $c_S\colon\pi_2(S)\to\Lambda_{\mathfrak t}$.

::: theorem Theorem E (closures of characteristic leaves)
In this setting, the space $W$ of closures of the characteristic leaves of $Z$ is a regular Poisson manifold of corank $\operatorname{irr}(\mathcal A)$. Its symplectic leaves are connected components of coisotropic reductions with closed characteristic leaves, and $W\to Z/G$ is a Poisson submersion.

1. If $W$ is integrable, then so is $Z/G$.
2. If $c_S(\pi_2(S))$ has finite index in $\Lambda_{\mathfrak t}$ for some leaf $S$, then the following are equivalent: $W$ is integrable, $Z/G$ is integrable, the characteristic leaves of $Z$ are closed, $\operatorname{irr}(\mathcal A)=0$.
3. If the map $Z/G\to\mathcal A$ induced by $\mu$ is a locally trivial fibration onto a convex open subset of $\mathcal A$, then $W$ is integrable if and only if $Z/G$ is integrable.
:::

The *corank* is the codimension of the leaves. The proof rests on elementary facts about closures of subgroups of a vector space, applied to the annihilator of $\vec{\mathcal A}$ plus the lattice $\Lambda_{\mathfrak t}$. The monodromy groups of $W$ and of $Z/G$ are then compared through the bundle $W\to Z/G$.

Kleinian families satisfy the finite index hypothesis, so for them closed leaves and integrability are the same condition. For $a$ real and irrational, $W$ has real dimension seven, its Casimir function is $\operatorname{Im}t$, and its monodromy groups are all equal to $2\pi(\Z+a\Z)$.

Without the hypothesis the two conditions separate. In Example 5.8, a fourth vertex attached to the triangle, with an irrational line of levels, gives a family isomorphic to $X_1$, hence integrable, although the characteristic leaves of its constraint are not closed. The closedness of the leaves therefore depends on the presentation, and the reduced Poisson manifold does not determine it.

## Quantization

A Poisson bracket is the first-order part of a possible noncommutative product. A **star product** on a Poisson manifold is an associative product on power series in a formal parameter $\epsilon$ with functions as coefficients. It starts with the ordinary product $fg$, and at first order in $\epsilon$ the commutator $f\star g-g\star f$ gives the bracket $\{f,g\}$, up to a fixed normalizing constant. On the plane with coordinates $p,q$, one example is
$$f\star g=\sum_{k\geq0}\frac{\epsilon^k}{k!}\,\partial_p^kf\;\partial_q^kg .$$
It gives $p\star q=pq+\epsilon$ and $q\star p=pq$, so $p\star q-q\star p=\epsilon$.

Earlier joint work with Mayrand, [explained in another post](one-shifted-coisotropics.html), attaches to a regular 1-shifted coisotropic an $A_\infty$-algebra, a structure in which associativity holds up to controlled corrections, possibly with an additional term called curvature. Whether it gives a star product depends on the cohomology of a certain Lie algebroid. When the second cohomology vanishes, the curvature can be removed. When the first vanishes as well, one obtains a star product on invariant functions. Here the Lie algebroid is $\mathfrak{pg}_v\ltimes Z^\circ$, with $PG_v$ regarded as a real Lie group.

::: theorem Theorem F (Lie algebroid cohomology and quantization)
In the setting of Theorem A, for every $k$,
$$H^k(\mathfrak{pg}_v\ltimes Z^\circ)\cong C^\infty(\mathcal M_\theta(v,N))\otimes H^k(PG_v;\R).$$
In particular $H^1=0$ if and only if $\lvert\operatorname{supp}v\rvert=1$, and $H^2=0$ if and only if $\lvert\operatorname{supp}v\rvert\leq2$, where $\operatorname{supp}v$ is the set of vertices with $v_i>0$. Let $T$ be the centre of $PG_v$. For every $v$, the underlying real Poisson manifold of $\mathcal M_\theta(v,N)$ is the reduced space of a regular 0-shifted Poisson structure on the action groupoid $(PG_v/T)\ltimes(Z^\circ/T)$, whose Lie algebroid has vanishing $H^1$ and $H^2$. The associated quantization is a star product on $C^\infty(\mathcal M_\theta(v,N))[[\epsilon]]$ quantizing the underlying real Poisson structure.
:::

For the triangle, $\operatorname{supp}v$ has three elements, so neither group vanishes in the first presentation. The unwanted cohomology comes from the homomorphisms from the gauge group to $\mathbb C^\times$, which are nontrivial on its centre. Dividing by the centre first removes them. The quotient is a product of groups $PGL_{v_i}(\mathbb C)$, whose real cohomology vanishes in degrees one and two by Whitehead's lemmas. The reduced Poisson manifold is unchanged. Integrability is not a hypothesis of Theorem F, so $X_{\sqrt2}$ also has a star product of this kind.

::: plain What the paper shows
Quiver varieties are spaces built from matrices placed on a graph, and they depend on numbers called levels. When the levels vary, the varieties form a family. The paper computes when such a family can be described by one global space of arrows. When the levels fill a line, a plane or a similar flat space, the answer depends on whether certain combinations with whole-number coefficients stay away from zero, so it can change when a slope changes from a rational to an irrational number. When the answer is no, two constructions remain possible: a slightly larger quotient with controlled leaves, and a noncommutative deformation of the functions on the family.
:::

## How the results fit together

```tikz Main dependencies. An arrow from one box to another means that the first is used in the proof of the second. Green: the integrability of central families. Orange: decorations in general.
\begin{tikzpicture}[>=Stealth,line width=.6pt,
n/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=5pt,text width=2.45cm},
g/.style={n,draw=leaf,fill=tint},o/.style={n,draw=ochre,fill=sand}]
\node[g] (T45) at (3.45,0) {Theorem 4.5\\monodromy from Chern classes};
\node[o] (P34) at (6.9,0) {Prop.\ 3.1, 3.4\\reduction along a submanifold};
\node[n] (E) at (0,-2.4) {Theorem E\\closures of leaves of the constraint};
\node[g] (P410) at (3.45,-2.4) {Prop.\ 4.8, 4.10\\periods of central families};
\node[o] (A) at (6.9,-2.4) {Theorem A\\decorated quiver varieties};
\node[o] (T46) at (10.35,-2.4) {Theorem 4.6\\monodromy by lifting spheres};
\node[g] (C) at (3.45,-4.8) {Theorem C\\discreteness criterion};
\node[n] (F) at (6.9,-4.8) {Theorem F\\cohomology, star products};
\node[o] (B) at (10.35,-4.8) {Theorem B\\monodromy of all decorations};
\node[n] (T614) at (0,-7.2) {Theorem 6.14\\leaf closures for quivers};
\node[g] (D) at (3.45,-7.2) {Theorem D\\Kleinian families};
\node[g] (L411) at (6.9,-7.2) {Lemma 4.11\\finitely many groups $\Phi(H_x)$};
\node[o] (P512) at (10.35,-7.2) {Prop.\ 5.12\\determinantal $D_4$ example};
\node[g] (P51) at (6.9,-9.6) {Prop.\ 5.1\\ $\Phi(H_x)$ is the root lattice};
\draw[->] (T45)--(E.north east);
\draw[->] (T45)--(P410);
\draw[->] (P34)--(A);
\draw[->] (P34)--(T46.north west);
\draw[->] (P410)--(C);
\draw[->] (A)--(C.north east);
\draw[->] (A)--(F);
\draw[->] (A)--(B.north west);
\draw[->] (T46)--(B);
\draw[->] (T46.east)--++(.35,0)|-(P512.east);
\draw[->] (E)--(T614);
\draw[->] (P410.south west)--(T614.north east);
\draw[->] (C)--(D);
\draw[->] (L411.north west)--(C.south east);
\draw[->] (L411)--(P51);
\draw[->] (P51.north west)--(D.south east);
\draw[->] (P51.north east)--(P512.south west);
\draw[->] (P51.west)-|(T614.south);
\end{tikzpicture}
```

The graph has two sources. On the right, reduction along an invariant submanifold gives Theorem A, and the lifting argument gives Theorem 4.6, a monodromy formula valid for any Hamiltonian action that is free and proper on the constraint. Theorem B is its specialization to quivers. On the left, Theorem 4.5 computes monodromy for quotients whose moment map factors through an abelian group. It feeds both the central families, through the period formula, and the leaf closures of Theorem E.

Lemma 4.11 contains two facts about the groups $\Phi(H_x)$. They can only grow near a point, and only finitely many of them occur. The second fact gives uniform discreteness in Theorem C, and the first is used to propagate the root lattice in Proposition 5.1. That proposition is in turn the arithmetic input of three results: Theorem D, its counterpart for leaf closures in Theorem 6.14, and the $D_4$ example, where it shows that the boundary map is surjective after passing to $\widetilde D_4$. Among the results shown, Theorem F uses only Theorem A. Its other ingredients are the cohomology lemmas of Section 7 and the quantization theorem of the earlier paper.

The picture leaves out the uses of Theorem A and Proposition 3.4 that only describe leaves and dimensions. It also omits Lemma 4.9, which translates central families into the language of Theorem 4.5, and Proposition 5.2, which gives the explicit equations of $X_a$ for the second half of Theorem D.

## What it is useful for

For Poisson geometry, the paper provides algebraic families in which integrability can be decided from a lattice and a linear subspace. For the representation theory of quivers, it separates the properties of a family that belong to the Poisson manifold from those that belong to its presentation. Integrability is of the first kind. The closedness of the leaves and the cohomology in Theorem F are of the second.

The examples reach further. For generic levels of $\widetilde D_4$, the leaves are moduli spaces of irreducible rank-two Fuchsian residues, and lines of levels give integrable or non-integrable families of them (Example 5.9). When $a$ is nonreal, $X_a$ is a Poisson manifold of proper type with noncompact leaves. Section 6 also applies to the Gelfand–Cetlin data of Crooks and Pound.

Finally, Theorem C concerns affine spaces of levels, and the monodromy groups are also computed for a curved $L$. Proposition 5.10 treats the curves of levels in type $A_2$, the case of the triangle. With $\theta$ generic, the family is integrable exactly when the slope of the curve is at no point real and irrational.

## References

- Y. Ait Mohamed, *Integrability and quantization of decorated quiver varieties*, [arXiv:2612.27025](https://arxiv.org/abs/2612.27025) (2026).
- Y. Ait Mohamed, M. Mayrand, *Integration and quantization of 1-shifted coisotropics*, [arXiv:2610.10151](https://arxiv.org/abs/2610.10151) (2026).
- M. Crainic, R. L. Fernandes, *Integrability of Lie brackets*, Ann. of Math. 157 (2003).
- M. Crainic, R. L. Fernandes, *Integrability of Poisson brackets*, J. Differential Geom. 66 (2004).
- W. Crawley-Boevey, *Geometry of the moment map for representations of quivers*, Compositio Math. 126 (2001).
- J. J. Duistermaat, G. J. Heckman, *On the variation in the cohomology of the symplectic form of the reduced phase space*, Invent. Math. 69 (1982).
- P. B. Kronheimer, *The construction of ALE spaces as hyper-Kähler quotients*, J. Differential Geom. 29 (1989).
- M. Mayrand, *Shifted coisotropic structures for differentiable stacks*, Adv. Math. 475 (2025).
- K. McGerty, T. Nevins, *Kirwan surjectivity for quiver varieties*, Invent. Math. 212 (2018).
- H. Nakajima, *Instantons on ALE spaces, quiver varieties, and Kac–Moody algebras*, Duke Math. J. 76 (1994).
- A. Weinstein, *Symplectic groupoids and Poisson manifolds*, Bull. Amer. Math. Soc. 16 (1987).
