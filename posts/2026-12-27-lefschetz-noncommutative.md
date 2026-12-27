---
title: Hard Lefschetz when the variables stop commuting
date: 2026-12-27
order: 2
category: Papers explained
papertitle: Lefschetz modules over noncommutative algebras
paper: 2612.19484
status: Submitted
with: Asmae El-Baz
tags: noncommutative algebra, Hodge theory, representation theory, graded rings
summary: Rows of numbers such as $1,4,6,4,1$ are symmetric and rise to the middle because of one multiplication map, and the paper determines what is left of this mechanism when the operators no longer commute.
---

The row $1,4,6,4,1$ of Pascal's triangle is symmetric, and it increases up to the middle. A formula proves both facts. So does a linear map. Take four commuting variables with $x_i^2=0$. The products of $k$ distinct variables form a basis of a space of dimension $\binom4k$, and multiplication by $\ell=x_1+x_2+x_3+x_4$ sends products of $k$ variables to sums of products of $k+1$ variables. Before the middle this map is injective, so the dimensions increase. Its powers $\ell^4$ and $\ell^2$ match the two sides of the row, so the dimensions are symmetric.

What happens if the variables do not commute? Take two variables with $x^2=y^2=0$ and $yx=q\,xy$, where $q$ is a nonzero real number. Then
$$(x+y)^2=xy+yx=(1+q)\,xy .$$
For $q=1$ the variables commute and the square is nonzero. For $q=-1$ the square vanishes and the mechanism breaks down. For every other $q$ the variables do not commute, and the square is still nonzero.

So the mechanism may work without commutativity, and it may also fail. The paper, written with Asmae El-Baz, gives conditions under which it works for general noncommutative operators. It then checks these conditions, or replaces them, for finite groups of symmetries, for deformed multiplications like the one above, and for the divided differences attached to reflections.

<!--more-->

## The problem in simple words

We start from a list of numbers that rises, reaches a peak and comes down symmetrically. Such lists appear in many places in mathematics, and one would like to know why they have this shape. The idea of the Lefschetz theory is to replace each number by a space of that dimension, and to find one operator that carries each space to the next one. If the operator loses nothing before the middle, the numbers cannot decrease there. If its powers match the spaces on the left with those on the right, the list is symmetric.

This idea was developed for multiplications that commute, where $ab=ba$. In many situations other operators are present, and they do not commute with each other. A group of symmetries is the first example: turning an object and then reflecting it is not the same as reflecting it and then turning it. The paper asks what remains true when such operators are allowed to act together with the multiplications.

The answer has three parts, one for each kind of operator: symmetries, deformed multiplications, and operators that go down instead of up. We first explain the commutative case on an example with four basis elements. We return to this small example in several of the later sections, so that the new notions can be checked by hand.

## The row $1,4,6,4,1$ and one linear map

```tikz The products of $k$ distinct variables among four, one dot for each. Multiplication by $\ell$ moves one column to the right. The powers $\ell^4$ and $\ell^2$ are bijections between columns of the same height.
\begin{tikzpicture}[>=Latex,line width=.6pt,every node/.style={font=\small}]
\foreach \c/\n in {0/1,1/4,2/6,3/4,4/1}{
  \fill[tint,rounded corners=4pt] ({2.5*\c-.34},{-.25*\n-.12}) rectangle ({2.5*\c+.34},{.25*\n+.12});
  \foreach \i in {1,...,\n} \fill[leaf] ({2.5*\c},{.5*(\i-(\n+1)/2)}) circle (2.6pt);
  \node at ({2.5*\c},-2.15) {$\n$};
  \node[mute] at ({2.5*\c},-3.05) {degree $\c$};}
\foreach \c in {0,1} \draw[->] ({2.5*\c+.3},-2.15)--({2.5*\c+2.2},-2.15) node[midway,below]{injective};
\foreach \c in {2,3} \draw[->] ({2.5*\c+.3},-2.15)--({2.5*\c+2.2},-2.15) node[midway,below]{surjective};
\draw[->,leaf,line width=.9pt] (2.5,1.25) to[out=60,in=120] node[pos=.5,above]{$\ell^2$, bijective} (7.5,1.25);
\draw[->,ochre,line width=.9pt] (0,.5) to[out=75,in=105] node[pos=.5,above]{$\ell^4$, bijective} (10,.5);
\end{tikzpicture}
```

The case of three variables fits on a line. In degree one the basis is $x_1,x_2,x_3$, in degree two it is $x_1x_2$, $x_1x_3$, $x_2x_3$. Since $x_1^2=0$, we have $\ell x_1=x_1x_2+x_1x_3$, and similarly for the others. The matrix of $\ell$ from degree one to degree two is
$$\begin{pmatrix}1&1&0\\1&0&1\\0&1&1\end{pmatrix},\qquad \det=-2 .$$
The determinant is nonzero, so the two spaces have the same dimension for a reason that does not involve counting.

For four variables, the powers of $\ell$ can also be computed. The product $\ell^4$ contains each of the $24$ orders of $x_1,x_2,x_3,x_4$ once, and all other terms contain a square, which is zero. Hence $\ell^4=24\,x_1x_2x_3x_4$, and $\ell^4$ carries degree $0$ onto degree $4$. For $\ell^2$ from degree one to degree three, let $y_m$ be the product of the three variables other than $x_m$. In $\ell^2x_1$ we may multiply $x_1$ by any two different variables among the other three, in two orders. This gives
$$\ell^2x_1=2\,(y_2+y_3+y_4),$$
and similarly for $x_2,x_3,x_4$. The matrix has $0$ on the diagonal and $2$ elsewhere. Its determinant is $-48$, so $\ell^2$ is a bijection. These are the two curved arrows of the figure.

This way of proving inequalities has a much larger range than binomial coefficients. When a row of numbers is the row of dimensions of the pieces of an algebra, it is enough to find one element $\ell$ whose powers are bijections between opposite pieces. Then the row is symmetric, and it increases up to the middle, because a power of $\ell$ that is injective has an injective first factor. The hard part is to prove that such powers are bijective.

::: plain
A symmetric row of numbers that rises and then falls often comes from a map. If each number counts a basis of a space, and if one multiplication moves from each space to the next in a reversible way as far as the middle, the pattern of the numbers follows. The paper studies the multiplication, and what remains of its properties when the order of the factors matters.
:::

## Lefschetz modules on a small algebra

We now fix the vocabulary on a small example, $A=\mathbb R[x,y]/(x^2,y^2)$, which has basis $1,x,y,xy$.

A **graded algebra** is an algebra split into spaces $A^0,A^1,A^2,\dots$ such that the product of an element of $A^i$ and an element of $A^j$ lies in $A^{i+j}$. Here $A^0$ is spanned by $1$, $A^1$ by $x$ and $y$, and $A^2$ by $xy$. Three properties matter.

**Poincaré duality.** Let $Q(u,v)$ be the coefficient of $xy$ in the product $uv$. This symmetric bilinear form pairs $A^0$ with $A^2$ and $A^1$ with itself, and no nonzero element is orthogonal to everything.

**Hard Lefschetz.** Let $\eta=\alpha x+\beta y$ with $\alpha,\beta>0$. Then $\eta^2=2\alpha\beta\,xy$, so $\eta^2\colon A^0\to A^2$ is a bijection.

**Hodge–Riemann relations.** Hard Lefschetz says that certain maps are bijective. The Hodge–Riemann relations add signs. In degree zero, $Q(1,\eta^2\cdot 1)=2\alpha\beta$ is positive. In degree one, look at the kernel of $\eta\colon A^1\to A^2$. It is the line spanned by $u=\alpha x-\beta y$, and $-Q(u,u)=2\alpha\beta$ is again positive. The rule is that the sign alternates with the degree, once one restricts to the kernel of the appropriate power of $\eta$. The elements of this kernel are called **primitive**.

With $\alpha=\beta=1$ the numbers are easy to follow. We have $\eta=x+y$ and $\eta^2=2\,xy$. The element $u=x-y$ satisfies $\eta u=x^2-y^2=0$, so it is primitive. Its square is $u^2=-2\,xy$, hence $Q(u,u)=-2$. On the other hand $Q(\eta,\eta)=2$. The space $A^1$ is therefore cut into two lines, one on which $Q$ is positive and one on which it is negative, and the position of $\eta$ tells us which is which.

```tikz The plane $A^1$ with the point $ax+by$ at $(a,b)$. The form $Q(u,u)=2ab$ is positive on the green region and negative on the orange one. The element $\eta$ lies in the open quadrant $K_A$, and the line killed by $\eta$ lies in the region where $Q$ is negative.
\begin{tikzpicture}[>=Latex,line width=.6pt,every node/.style={font=\small}]
\fill[tint] (0,0) rectangle (3,2.4); \fill[tint] (0,0) rectangle (-3,-2.4);
\fill[sand] (0,0) rectangle (-3,2.4); \fill[sand] (0,0) rectangle (3,-2.4);
\draw[->] (-3.2,0)--(3.4,0) node[right]{$x$}; \draw[->] (0,-2.6)--(0,2.8) node[above]{$y$};
\draw[->,leaf,line width=1.1pt] (0,0)--(2,1.2) node[above]{$\eta$};
\draw[ochre,line width=1.1pt] (-2.8,1.68)--(2.8,-1.68);
\node[ochre,fill=sand,inner sep=1.5pt] at (1.25,-1.65) {$\ker\eta$};
\node[leaf] at (2.4,2.05) {$K_A$};
\node at (-1.6,-1.5) {$Q>0$}; \node at (-2.1,.55) {$Q<0$};
\end{tikzpicture}
```

The set $K_A$ of elements $\alpha x+\beta y$ with $\alpha,\beta>0$ is an open convex **cone**, that is, an open set stable under sums and under multiplication by positive numbers. The three properties are required for every $\eta$ in the cone.

It costs nothing to separate the algebra that acts from the space on which it acts. A **graded module** over $A$ is a graded vector space $M=\bigoplus_iM^i$ on which the elements of $A$ act as linear operators, products of elements acting as compositions, with $A^pM^i\subseteq M^{i+p}$. A form on $M$ is **$A$-invariant** if $Q(cu,v)=Q(u,cv)$ for all $c\in A$.

::: definition Lefschetz module (Amini, Huh, Larson)
Let $A=\bigoplus_{k\geq 0}A^k$ be a finite-dimensional commutative graded $\mathbb R$-algebra and $K_A\subseteq A^1$ a nonempty open convex cone. Let $M$ be a finite-dimensional, nonnegatively graded $A$-module with an $A$-invariant symmetric bilinear form $Q$. The pair $(M,Q)$ is a **Lefschetz module of degree $d$** over $(A,K_A)$ if, for every $\eta\in K_A$ and $0\leq k\leq d/2$:

- **(PD)** $Q\colon M^i\times M^j\to\mathbb R$ is nondegenerate if $i+j=d$ and zero otherwise,
- **(HL)** $\eta^{d-2k}\colon M^k\to M^{d-k}$ is an isomorphism,
- **(HR)** $(-1)^kQ(u,\eta^{d-2k}v)$ is positive definite on the kernel of $\eta^{d-2k+1}$ in $M^k$.
:::

The algebra $\mathbb R[x,y]/(x^2,y^2)$ is a Lefschetz module of degree $2$ over itself.

::: example Example (seven points and seven lines)
The Fano plane has seven points and seven lines. Each line contains three points, and two points lie on exactly one line. Its *graded Möbius algebra* has a basis element $1$ in degree $0$, one element $y_i$ in degree $1$ for each point, one element in degree $2$ for each line, and one in degree $3$ for the whole plane. The product of two basis elements is the element of the subset they span if the ranks add up, and zero otherwise. For instance $y_1y_2=y_{123}$ and $y_1^2=0$.

Take $\eta=y_1+\dots+y_7$. Each line through the point $i$ contains two other points, so $\eta y_i$ is twice the sum of the lines through $i$. The matrix of $\eta$ from degree one to degree two is therefore $2N$, where $N$ is the $7\times7$ incidence matrix of lines and points. Since $N^{T}N=2I+J$ with $J$ the matrix of ones, $\det(N)^2=2^6\cdot 9=24^2$ and $N$ is invertible. Hard Lefschetz holds in degree one because the incidence matrix is invertible. The signs can also be read off. The matrix of $Q(u,\eta v)$ in the basis of points is $4(J-I)$, and the primitive vectors are those whose coordinates have sum zero. On them $J$ vanishes, and $-Q(u,\eta u)=4\lvert u\rvert^2$ is positive.
:::

## Where the package comes from

In geometry, the hard Lefschetz theorem and the Hodge–Riemann relations describe the action of a Kähler class on the cohomology of a compact Kähler manifold. The algebra $\mathbb R[x,y]/(x^2,y^2)$ is the cohomology ring of $\mathbb P^1\times\mathbb P^1$. For a morphism of projective varieties there is a relative version, the decomposition theorem, in which the cohomology of the source splits into pieces governed by the target. Deligne's article of 1994 contains the splitting argument used below. Looijenga and Lunts studied in 1997 the Lie algebras generated by Lefschetz operators.

The same properties were then found for rings with no underlying space. Elias and Williamson proved them in 2014 for Soergel bimodules, hence for every finite Coxeter group, crystallographic or not. In another direction, one can replace the power $\eta^{e}$ by a product of $e$ different elements of the cone. This *mixed* version is due to Timorin (1998) in linear algebra, to Dinh and Nguyên (2006) for compact Kähler manifolds, and to Cattani (2008) for polarized Hodge–Lefschetz modules.

In 2025, Amini, Huh and Larson isolated the algebra common to these results. They defined Lefschetz modules as above and proved a decomposition theorem for them. Their work recovers the top-heavy conjecture for matroids and the Hodge theory of the decomposition theorem for complex projective varieties. It is stated for commutative algebras. On the noncommutative side, twists of graded algebras go back to Zhang (1996), and dual reflection groups, with their covariant rings, to Kirkman, Kuzmanovich and Zhang (2017).

## Why commutativity seemed necessary

The obstacle is the invariance $Q(cu,v)=Q(u,cv)$. Suppose that an algebra $C$ acts on a module with this invariance. For $a,b\in C$,
$$Q(u,abv)=Q(au,bv)=Q(bau,v)=Q(u,bav).$$
Since $Q$ is nondegenerate, $ab$ and $ba$ act in the same way. An algebra that satisfies the usual invariance acts through commuting operators, whatever it was at the start.

There are three reasons to want more.

- *Symmetries.* If a finite group $G$ acts on a projective variety or on a matroid, the group elements and the multiplications generate an algebra which is noncommutative as soon as $G$ moves something. Without a theory for this algebra, one decomposes the module first and must then sort out by hand how the symmetries permute the pieces.
- *Deformed multiplications.* The algebra with $yx=q\,xy$ is obtained from $\mathbb R[x,y]/(x^2,y^2)$ by changing the product and nothing else. Such a change is called a Zhang twist.
- *Divided differences.* On the cohomology of a flag variety, the operators $f\mapsto (f-s(f))/\alpha_s$ attached to reflections lower the degree by one. They do not commute with multiplications.

The solution is familiar from matrices. For the dot product on $\mathbb R^n$, the relation is $(Mu)\cdot v=u\cdot(M^{T}v)$, and the transpose reverses products, $(MN)^{T}=N^{T}M^{T}$. This is why the relation holds for all matrices without forcing them to commute. The abstract version of the transpose is the following. A **graded anti-involution** of a graded algebra $C$ is a degree-preserving linear map $\theta$ with $\theta(ab)=\theta(b)\theta(a)$ and $\theta^2=\mathrm{id}$. A form is **$\theta$-invariant** if $Q(cu,v)=Q(u,\theta(c)v)$. The computation above now returns $\theta(ab)=\theta(b)\theta(a)$, which is already known, and gives no constraint.

::: plain Three replacements
In the commutative theory an operator can be moved from one side of the form to the other without change. In the paper it may be moved at the cost of a transposition. In the same way, the power of an element becomes a product of slightly different elements when the multiplication is deformed. Finally, the numbers that count identical pieces become representations when a group acts. Each replacement keeps the conclusions, under conditions that are stated below.
:::

## Strings and the perverse filtration

In this section, we recall how a Lefschetz module is cut into pieces over a smaller algebra.

The decomposition theorem concerns a smaller algebra $B\subseteq A$, generated by elements of the closure of $K_A$. In geometry, $B$ plays the role of the classes pulled back from the target of a morphism. We want to cut $M$ into pieces stable under $B$ and to see that each piece is again a Lefschetz module.

Two cones go with $B$. The first is $K_B$, the interior in $B^1$ of $\overline{K_A}\cap B^1$. The second is $K_{A/B}=K_A+B^1$, the relative version of $K_A$.

Split $M$ into graded $B$-modules that cannot be split further. Such modules are called **indecomposable**. Each piece occupies an interval of degrees, and we record the sum of its lowest and highest degrees, which is twice the position of its centre. The **perverse filtration** puts in $P_j$ all pieces for which this sum is at most $j$. The splitting involves choices, but the subspaces $P_0\subseteq P_1\subseteq\cdots$ do not depend on them. The successive quotients $P_j/P_{j-1}$ form the **associated graded** $\mathrm{Gr}$. It has two indices, the degree $i$ and the perverse index $j$.

For $A=M=\mathbb R[x,y]/(x^2,y^2)$ and $B$ generated by $x$, multiplication by $x$ gives two strings, $1\to x$ and $y\to xy$. The first occupies degrees $0$ and $1$, with sum $1$. The second occupies degrees $1$ and $2$, with sum $3$. Multiplication by $y$ goes from the first string to the second.

Let us read the filtration on this example. No piece has sum $0$, so $P_0=0$. The string $1\to x$ has sum $1$, so $P_1=P_2$ is spanned by $1$ and $x$. The second string enters at $3$, and $P_3$ is the whole algebra. The level of an element thus records which string it belongs to, and its degree records its place in the string.

```tikz The two strings for $B=\mathbb R\oplus\mathbb Rx$. Solid arrows are multiplication by $x$ and stay at the same height $j$. Dashed arrows are multiplication by $y$ and raise the height by $2$.
\begin{tikzpicture}[>=Latex,line width=.6pt,every node/.style={font=\small},x=2.6cm,y=.85cm]
\draw[->,mute] (-.5,.3)--(2.7,.3) node[right]{$i$};
\draw[->,mute] (-.5,.3)--(-.5,3.8) node[above]{$j$};
\foreach \i in {0,1,2} \node[below,mute] at (\i,.25) {$\i$};
\foreach \j in {1,2,3} \node[left,mute] at (-.53,\j) {$\j$};
\node (a) at (0,1) {$1$}; \node (b) at (1,1) {$x$}; \node (c) at (1,3) {$y$}; \node (d) at (2,3) {$xy$};
\draw[->,leaf,line width=.9pt] (a)--(b) node[midway,below]{$x\cdot$}; \draw[->,leaf,line width=.9pt] (c)--(d) node[midway,above]{$x\cdot$};
\draw[->,ochre,densely dashed,line width=.9pt] (a)--(c) node[midway,above left]{$y\cdot$}; \draw[->,ochre,densely dashed,line width=.9pt] (b)--(d) node[midway,below right]{$y\cdot$};
\end{tikzpicture}
```

The picture is general. An element of $B^p$ moves $(i,j)$ to $(i+p,j)$, and an element $\eta\in K_{A/B}$ induces an operator $\eta\ast$ from $(i,j)$ to $(i+1,j+2)$. The commutative theorem of Amini, Huh and Larson says that each indecomposable piece is, after a shift of degrees, a Lefschetz module over $(B,K_B)$ with a form unique up to a scalar. The algebra of its $B$-linear maps to itself is $\mathbb R$, $\mathbb C$ or $\mathbb H$, the quaternions. Moreover $\mathrm{Gr}$ satisfies a **relative hard Lefschetz theorem**, in which the powers of $\eta\ast$ with $\eta\in K_{A/B}$ are bijections between the levels $j$ and $2d-j$.

## The decomposition theorem with an anti-involution

Fix a Lefschetz module $(M,Q)$ of degree $d$ over $(A,K_A)$ and $B$ as above. Let $C$ be a graded algebra with a graded anti-involution $\theta$. Let $C$ act on $M$ with $C^pM^i\subseteq M^{i+p}$, in such a way that the action restricts to that of $B$ along a homomorphism of graded algebras $B\to C$. We want to decompose $M$ over $C$ instead of $B$. The conditions are:

- **(A1)** $Q$ is $\theta$-invariant,
- **(A2)** $\theta$ fixes the image of $B$ in $C$,
- **(A3)** $cP_j\subseteq P_j$ for all $c\in C$ and all $j$,
- **(A4)** some $\eta\in K_{A/B}$ satisfies $c\,\eta u=\eta\,cu$ for all $c\in C$ and $u\in M$.

The first two say that $C$ and the form fit together. The third says that $C$ respects the levels of the filtration. The last one asks that a single relative Lefschetz element commute with $C$.

We check these conditions on our small example. Let $s$ be the exchange of $x$ and $y$ on $A=M=\mathbb R[x,y]/(x^2,y^2)$, let $B=\mathbb R$, and let $C$ be the algebra spanned by $1$ and $s$, with $\theta(s)=s$. Exchanging the variables in both factors of a product does not change the coefficient of $xy$, so $Q(su,sv)=Q(u,v)$. Since $s^2=1$, this is the same as $Q(su,v)=Q(u,sv)$, which is (A1). Condition (A2) is clear because $B$ consists of numbers. Here $B$ has only degree $0$, so the level of an element is twice its degree, and $s$ preserves degrees. This gives (A3). For (A4) we need an element of the cone that commutes with $s$. The element $x+y$ has this property, and $x+2y$ does not.

::: theorem Theorem A (decomposition with an anti-involution)
Assume (A1)–(A4). Then $M\simeq\mathrm{Gr}$ as graded $C$-modules. Every indecomposable graded $C$-module summand $L$ of $M$ is, up to a shift, a Lefschetz module over $(B,K_B)$ for a $\theta$-invariant symmetric form. This form is unique up to a nonzero scalar among the $\theta$-invariant symmetric forms on $L$ that vanish on $L^i\times L^j$ unless $i+j$ is the sum of the lowest and highest degrees of $L$. Moreover $\mathrm{Hom}_C(L,L)$ is isomorphic to $\mathbb R$, $\mathbb C$ or $\mathbb H$.
:::

For $C=B$ this is the commutative decomposition. The gain is that $C$ can be noncommutative, so a piece $L$ carries all the operators of $C$ and still has a duality and a sign rule.

In the example of the exchange, $s$ fixes $1$, $xy$ and $x+y$, and it changes the sign of $x-y$. So $A^1$ splits into two lines. Without $s$, every way of cutting the plane $A^1$ into two lines is allowed, and nothing distinguishes one from another. With $s$, only the lines of $x+y$ and of $x-y$ are possible. The form is $2$ on $x+y$ and $-2$ on $x-y$, so on each piece it has a sign, as the theorem says.

The proof has two halves. Consider first the Lefschetz modules of a fixed degree over an algebra with anti-involution. The kernel $Y$ of a morphism between two of them inherits a nondegenerate form. Its orthogonal $Y^{\perp}$ is then a complement, and it is stable under $C$, because $Q(cz,y)=Q(z,\theta(c)y)=0$ for $z\in Y^\perp$ and $y\in Y$. This is the place where $\theta$ is used. So every kernel splits off, and the category is semisimple (Proposition 3.2). Schur's lemma and Frobenius' theorem on real division algebras then give the three possible endomorphism algebras.

It remains to place $M$ itself in this framework. It suffices to split the perverse filtration by subspaces stable under $C$. Deligne's argument builds projections from the relative hard Lefschetz bijections, that is, from $\eta$ and the filtration. If $\eta$ commutes with $C$, these projections commute with $C$, and so does the splitting (Proposition 3.5).

::: example What goes wrong without (A4)
Take $A=M=\mathbb R[x_1,x_2]/(x_1^2,x_2^2)$ and $B=\mathbb R$. Let $c$ be the operator with $c(x_2)=x_1$ that kills $1$, $x_1$ and $x_1x_2$, and let $C=\mathbb R[c]$ with $\theta=\mathrm{id}$. Conditions (A1)–(A3) hold. An element $a_1x_1+a_2x_2$ commutes with $c$ only if $a_2=0$, so it is never in the open cone. The summand $M^1$ is indecomposable over $C$, and its endomorphism algebra $\mathbb R[c]$ contains $c$ with $c^2=0$, which is impossible in $\mathbb R$, $\mathbb C$ or $\mathbb H$. An invariant form $S$ on it satisfies $S(cu,cu)=S(u,c^2u)=0$, so it is never definite.
:::

Condition (A3) is necessary for the conclusion. Condition (A4) is not. The sign change $x_i\mapsto -x_i$ on the same module violates (A4), and the conclusions still hold.

## Finite groups of symmetries

Let a finite group $G$ act on $A$ by graded algebra automorphisms and on $M$ by graded linear maps, with
$$\begin{aligned}g(au)&=g(a)g(u),& Q(gu,gv)&=Q(u,v),\\ g(K_A)&=K_A,& g(B)&=B.\end{aligned}$$
The **skew group algebra** $B\rtimes G$ consists of the sums of products $bg$, with the rule $g\,b=g(b)\,g$. It acts on $M$, and $\theta(bg)=g^{-1}(b)\,g^{-1}$ is an anti-involution. An element commuting with $G$ is obtained by averaging. If $\eta_0$ is in the convex set $K_{A/B}$, so is the mean of the elements $g(\eta_0)$, and it is fixed by $G$. This gives (A4), and Theorem A applies.

In the example of the exchange, start with $\eta_0=x+2y$. Its image under $s$ is $2x+y$. The mean of the two is $\tfrac32(x+y)$. It is still in the cone, because the cone is convex, and it is now fixed by $s$.

A finer question is how the pieces over $B$ assemble into pieces over $B\rtimes G$. For a graded $B$-module $N$, write ${}^gN$ for the same space with $b$ acting as $g^{-1}(b)$. The group permutes the pieces $N$ up to isomorphism, and the elements $h$ with ${}^hN\simeq N$ form the stabiliser $H$. Each $h\in H$ gives an isomorphism ${}^hN\to N$. These isomorphisms may or may not compose like the elements of $H$. The defect is a sign for each pair of elements, and it is recorded by a class in a cohomology group.

::: theorem Theorem B (finite groups of symmetries)
In this situation:

1. $B\rtimes G$ satisfies (A1)–(A4), so Theorem A holds for $C=B\rtimes G$, with forms that are both $B$-invariant and $G$-invariant.
2. Let $N$ be an indecomposable graded $B$-summand of $M$ with $\mathrm{Hom}_B(N,N)=\mathbb R$, and let $H=\{h\in G : {}^hN\simeq N\}$. The isomorphisms ${}^hN\to N$ can be chosen to be isometries of the invariant form of $N$, and they define a class $c\in H^2(H,\{\pm1\})$. The module $N$ extends to a graded $B\rtimes H$-module if and only if $c=1$. The indecomposable graded $B\rtimes G$-modules whose underlying $B$-module is a direct sum of modules ${}^gN$ correspond to the simple modules over the twisted group algebra $\mathbb R^{c^{-1}}[H]$, and this correspondence preserves endomorphism algebras.
:::

The **twisted group algebra** in the statement has a basis $(t_h)_{h\in H}$ multiplied by $t_gt_h=c(g,h)^{-1}t_{gh}$, that is, the group law up to a sign. When $c=1$ it is the usual group algebra, and the pieces over $B\rtimes H$ made of copies of $N$ are the products of $N$ with irreducible representations of $H$.

```tikz The correspondence behind Theorem B(2). The first step cuts out the part made of copies of $N$, and induction goes back. The second step replaces the copies of $N$ by the space $\mathrm{Hom}_B(N,-)$ that counts them.
\begin{tikzcd}[column sep=4.4em,cells={font=\small},labels={font=\small}]
\begin{array}{c}\text{graded }B\rtimes G\text{-modules}\\ \text{made of the }{}^gN\end{array} \arrow[r,shift left=1.2ex,leaf,"(-)_N"] &
\begin{array}{c}\text{graded }B\rtimes H\text{-modules}\\ \text{made of copies of }N\end{array} \arrow[l,shift left=1.2ex,ochre,"\mathrm{Ind}"]\arrow[r,shift left=1.2ex,leaf,"{\mathrm{Hom}_B(N,-)}"] &
\begin{array}{c}\text{modules over}\\ \mathbb R^{c^{-1}}[H]\end{array} \arrow[l,shift left=1.2ex,ochre,"N\otimes -"]
\end{tikzcd}
```

This is Clifford theory in the form given by Dade in the 1980s, where one starts from a simple module. Here $N$ is only indecomposable, and the Lefschetz property supplies the vanishing of morphisms between non-isomorphic pieces that simplicity would give. That only signs appear is a consequence of positivity. An isomorphism $u_h\colon{}^hN\to N$ rescales the unique form by some $\lambda_h$. The Hodge–Riemann relations force $\lambda_h>0$, and dividing $u_h$ by $\sqrt{\lambda_h}$ leaves an isometry, determined up to sign.

The class can be nontrivial. Let $B=\mathbb R\oplus V$, where $V$ is the space of symmetric $2\times 2$ matrices with zero product, and let $N=\mathbb R^2\oplus\mathbb R^2$ with $X\in V$ sending $(v,w)$ to $(0,Xv)$. Conjugation by
$$\sigma_a=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\quad\text{and}\quad \sigma_b=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$
gives an action of $(\mathbb Z/2)^2$ on $B$. These two conjugations commute, but $\sigma_a\sigma_b=-\sigma_b\sigma_a$. On $N$ the two corresponding isometries anticommute, and no rescaling changes this. The module $N$ does not extend, whereas the sum of two copies of $N$ does.

## The Fano plane, decomposed

We return to the graded Möbius algebra $M=A$ of the Fano plane, with $B=\mathbb R\oplus\mathbb Ry_1$. Everything below can be checked on the drawing.

```tikz Left, the Fano plane, with the point $1$ at the centre and the three lines through it in green. Right, $\mathrm{Gr}^{i,j}$ as a representation of the stabiliser of $1$, isomorphic to $S_4$. Solid arrows are multiplication by $y_1$, dashed arrows are $\eta\ast$ for $\eta=y_1+\dots+y_7$.
\begin{tikzpicture}[line width=.6pt,>=Latex,every node/.style={font=\small}]
\begin{scope}[shift={(0,1.85)}]
\coordinate (p2) at (90:2); \coordinate (p4) at (210:2); \coordinate (p5) at (330:2);
\coordinate (p3) at (270:1); \coordinate (p7) at (30:1); \coordinate (p6) at (150:1);
\draw[ochre,line width=.9pt] (p2)--(p4)--(p5)--cycle; \draw[ochre,line width=.9pt] (0,0) circle (1);
\draw[leaf,line width=1.1pt] (p2)--(p3); \draw[leaf,line width=1.1pt] (p4)--(p7); \draw[leaf,line width=1.1pt] (p5)--(p6);
\foreach \p in {p2,p3,p4,p5,p6,p7} \fill (\p) circle (2.2pt);
\fill[leaf] (0,0) circle (3.2pt);
\node at (.2,.42) {$1$}; \node[above] at (p2) {$2$}; \node[below] at (p3) {$3$};
\node[left] at (p4) {$4$}; \node[right] at (p5) {$5$}; \node[above left] at (p6) {$6$}; \node[above right] at (p7) {$7$};
\end{scope}
\begin{scope}[shift={(3.9,0)},x=1.8cm,y=.85cm]
\draw[->,mute] (-.35,.35)--(3.5,.35) node[right]{$i$};
\draw[->,mute] (-.35,.35)--(-.35,5.7) node[above]{$j$};
\foreach \i in {0,1,2,3} \node[below,mute] at (\i,.3) {$\i$};
\foreach \j in {1,...,5} \node[left,mute] at (-.38,\j) {$\j$};
\node (a) at (0,1) {$\mathbf 1$}; \node (b) at (1,1) {$\mathbf 1$};
\node (c) at (1,2) {$V_3$}; \node (d) at (1,3) {$\mathbf 1\oplus V_2$};
\node (e) at (2,3) {$\mathbf 1\oplus V_2$}; \node (f) at (2,4) {$V_3$};
\node (g) at (2,5) {$\mathbf 1$}; \node (h) at (3,5) {$\mathbf 1$};
\draw[->,leaf,line width=.9pt] (a)--(b); \draw[->,leaf,line width=.9pt] (d)--(e); \draw[->,leaf,line width=.9pt] (g)--(h);
\draw[->,densely dashed] (a)--(d); \draw[->,densely dashed] (b)--(e);
\draw[->,densely dashed] (c)--(f); \draw[->,densely dashed] (d)--(g); \draw[->,densely dashed] (e)--(h);
\end{scope}
\end{tikzpicture}
```

Multiplication by $y_1$ sorts everything into strings.

- The string $1\to y_1$ occupies degrees $0$ and $1$, so it has perverse index $1$.
- The three lines through the point $1$ give strings $y_2\to y_{123}$, $y_4\to y_{147}$ and $y_5\to y_{156}$, of index $1+2=3$.
- The differences $y_2-y_3$, $y_4-y_7$, $y_5-y_6$ are killed by $y_1$ and have index $1+1=2$.
- In degree $2$, $y_1$ kills the lines through $1$ and sends each of the other four lines to the whole plane. This gives one string of index $2+3=5$ and three killed differences of index $2+2=4$.

The dimensions of $P_1,\dots,P_5$ are therefore $2,5,11,14,16$.

Now let $G$ be the stabiliser of the point $1$. It permutes the four lines that avoid $1$, drawn in ochre, which identifies it with $S_4$. Write $\mathbf 1$ for the trivial representation, $V_2$ for the irreducible one of dimension $2$ and $V_3$ for the standard one of dimension $3$. The three pieces of index $2$, isomorphic over $B$, fuse into a single indecomposable piece carrying $V_3$. The three strings of index $3$ split as $\mathbf 1\oplus V_2$. The operator $\eta\ast$ embeds $\mathrm{Gr}^{0,1}=\mathbf 1$ equivariantly into $\mathrm{Gr}^{1,3}$. The commutative theorem gives the inequality $1\leq3$ between the numbers of strings. With the group, this inequality is refined into an inclusion of representations.

If we keep only the subgroup $\mathbb Z/3$ generated by the permutation $(2\,4\,5)(3\,7\,6)$, then $V_2$ becomes a plane with a rotation, whose endomorphism algebra is $\mathbb C$. Over $B$ all the endomorphism algebras were $\mathbb R$. The division algebras for $B\rtimes G$ cannot be read off from those for $B$.

::: plain What the symmetries add
Without the group, the seven points and seven lines break into small strings, and some of these strings look alike. With the group, one also sees which strings are exchanged by the symmetries and must stay together. The theorem says that these larger blocks keep the duality and the sign rule of the small ones. The only possible defect in gluing them is a choice of signs.
:::

## Twisting the multiplication

In this section, we treat the second kind of noncommutativity, which comes from a change of the product.

The example is again $yx=q\,xy$. There are two ways to go from $1$ to $xy$ by multiplying on the left, and they no longer have the same weight.

```tikz Left multiplication by $x+y$ in the algebra with $yx=q\,xy$. The square of $x+y$ adds the two paths from $1$ to $xy$, of weights $1$ and $q$. The sum $1+q$ vanishes for $q=-1$.
\begin{tikzpicture}[>=Latex,line width=.8pt,every node/.style={font=\small}]
\node (o) at (0,0) {$1$};
\node (x) at (2.8,1.1) {$x$};
\node (y) at (2.8,-1.1) {$y$};
\node (t) at (5.6,0) {$xy$};
\draw[->,ochre] (o)--(x) node[midway,above left]{$x\,\cdot$};
\draw[->,leaf] (o)--(y) node[midway,below left]{$y\,\cdot$};
\draw[->,ochre] (x)--(t) node[midway,above right]{$y\,\cdot$ \ (weight $q$)};
\draw[->,leaf] (y)--(t) node[midway,below right]{$x\,\cdot$ \ (weight $1$)};
\end{tikzpicture}
```

This algebra is a deformation of the commutative one by an automorphism. Let $\tau$ be a graded automorphism of $A$, that is, a bijective linear map that preserves degrees and products. The **Zhang twist** $A^\tau$ is the space $A$ with the new product
$$a\star b=a\,\tau^{\lvert a\rvert}(b),$$
where $\lvert a\rvert$ is the degree of $a$. The second factor is modified before it is multiplied. For $\tau(x)=qx$ and $\tau(y)=y$ on $\mathbb R[x,y]/(x^2,y^2)$ we get $y\star x=q\,xy$ and $x\star y=xy$, which is the algebra of the opening.

We can check that this explains the first computation of the post. The square of $x+y$ for the new product is
$$(x+y)\star(x+y)=(x+y)\,(qx+y)=xy+q\,xy=(1+q)\,xy .$$
The commutative algebra has not changed. What has changed is that the square of $x+y$ is now a product of two different elements, $x+y$ and $qx+y$. For $q>0$ both lie in the cone. For $q<0$ the second one does not.

A graded $A$-module $M$ becomes a graded $A^\tau$-module $M_\tau$ with the action $a\triangleright m=\tau^{-\lvert a\rvert-\lvert m\rvert}(a)\,m$. The two categories of graded modules are identified in this way, so decompositions can be transported freely. Powers cannot, since
$$\ell^{\star e}=\ell\,\tau(\ell)\cdots\tau^{e-1}(\ell)$$
is a product of different elements. On $M_\tau$, multiplication by $\ell^{\star e}$ is likewise multiplication by a product of elements $\tau^{-m}(\ell)$ with consecutive values of $m$. The question is whether these elements stay in the cone.

```tikz The directions of $\ell=x+y$, $\tau^{-1}(\ell)$ and $\tau^{-2}(\ell)$ in the plane $A^1$, for $\tau(x)=qx$ and $\tau(y)=y$. For $q=2$ they all stay in the cone. For $q=-2$ one of them leaves it.
\begin{tikzpicture}[>=Latex,line width=.6pt,every node/.style={font=\small}]
\fill[tint] (0,0) rectangle (3,3.1);
\draw[->] (-1.4,0)--(3.3,0) node[right]{$x$}; \draw[->] (0,-.4)--(0,3.4) node[above]{$y$};
\draw[->,leaf,line width=1pt] (0,0)--(1.9,1.9) node[right]{$\ell$};
\draw[->,leaf,line width=1pt] (0,0)--(1.15,2.3) node[right]{$\tau^{-1}(\ell)$};
\draw[->,leaf,line width=1pt] (0,0)--(.7,2.8) node[right]{$\tau^{-2}(\ell)$};
\node at (.8,-.85) {$q=2$};
\begin{scope}[shift={(7.2,0)}]
\fill[tint] (0,0) rectangle (3,3.1);
\draw[->] (-1.9,0)--(3.3,0) node[right]{$x$}; \draw[->] (0,-.4)--(0,3.4) node[above]{$y$};
\draw[->,leaf,line width=1pt] (0,0)--(1.9,1.9) node[right]{$\ell$};
\draw[->,rust,line width=1pt] (0,0)--(-1.15,2.3) node[above]{$\tau^{-1}(\ell)$};
\draw[->,leaf,line width=1pt] (0,0)--(.7,2.8) node[right]{$\tau^{-2}(\ell)$};
\node at (.8,-.85) {$q=-2$};
\end{scope}
\end{tikzpicture}
```

If $\tau$ preserves the cone, all the factors lie in $K_A$, and the mixed theorems apply to their product. The paper includes a short proof of the mixed statements for Lefschetz modules (Lemma 2.1). One moves the factors continuously inside the cone until they are equal. The form stays nondegenerate all along, and the signature of a nondegenerate form cannot jump. The signs known for a power are therefore the signs for the product.

We call $(M',Q')$ a **$\tau$-twisted Lefschetz module** if $Q'(a\triangleright u,v)=Q'(u,\tau^{\lvert v\rvert-\lvert u\rvert}(a)\triangleright v)$, if (PD) holds, and if (HL) and (HR) hold with the twisted powers $\ell^{\star e}$ of the elements $\ell$ of the cone.

::: theorem Theorem C (Zhang twists)
Let $(M,Q)$ be a Lefschetz module of degree $d$ over $(A,K_A)$, and let $\tau$ be a graded automorphism of $A$ with $\tau(K_A)=K_A$ and $\tau(B)=B$. Then $(M_\tau,Q)$ is a $\tau$-twisted Lefschetz module of degree $d$ over $A^\tau$. Every indecomposable graded $B^\tau$-summand of $M_\tau$ is, up to a twisted shift, a $\tau$-twisted Lefschetz module over $B^\tau$ with a form unique up to a nonzero scalar, and its endomorphism algebra is $\mathbb R$, $\mathbb C$ or $\mathbb H$. The perverse filtration is given on $M_\tau$ by the twisted powers of any element of $K_B$, and its associated graded satisfies a twisted relative hard Lefschetz theorem.
:::

For the algebra of the opening, $\tau$ preserves the cone exactly when $q>0$, and then the theorem applies. The other values can be examined by hand. They show that preserving the cone is sufficient without being necessary.

```tikz The algebra with $yx=q\,xy$ and the elements $\alpha x+\beta y$ with $\alpha,\beta>0$. Here HR means the twisted Hodge–Riemann relations.
\begin{tikzpicture}[line width=.6pt,>=Latex,every node/.style={font=\small,align=center}]
\draw[rust,line width=2pt] (-6,0)--(-2.8,0); \draw[ochre,line width=2pt] (-2.8,0)--(1.4,0); \draw[leaf,line width=2pt] (1.4,0)--(5.8,0);
\draw[->] (5.8,0)--(6.2,0) node[right]{$q$};
\fill[rust] (-2.8,0) circle (3pt); \node[above=4pt] at (-2.8,0) {$-1$};
\draw[fill=white] (1.4,0) circle (3pt); \node[above=4pt] at (1.4,0) {$0$};
\node at (-4.6,.55) {$q<-1$}; \node at (-.7,.55) {$-1<q<0$}; \node at (3.8,.55) {$q>0$};
\node[below] at (-4.9,-.2) {HL holds,\\ HR fails};
\node[below] at (-2.8,-.2) {HL fails};
\node[below] at (-.5,-.2) {HL and HR hold,\\ $\tau$ does not\\ preserve the cone};
\node[below] at (3.8,-.2) {HL and HR hold\\ by Theorem C};
\end{tikzpicture}
```

::: solution Where the threshold $-1$ comes from
On $M_\tau$ with $M=\mathbb R[x,y]/(x^2,y^2)$, take $\ell=x+y$. In degree one, $\ell$ acts as multiplication by $\tau^{-2}(\ell)=q^{-2}x+y$. Its kernel is spanned by $u=-q^{-2}x+y$, and $-Q(u,u)=2q^{-2}>0$ for every $q$. In degree zero,
$$\begin{aligned}\ell^{\star 2}\triangleright 1&=\tau^{-2}(\ell)\,\tau^{-1}(\ell)\\ &=(q^{-2}+q^{-1})\,xy=q^{-2}(1+q)\,xy .\end{aligned}$$
Positivity asks for $1+q>0$. Replacing $Q$ by $-Q$ would destroy the first inequality, so for $q<-1$ no invariant form works.
:::

## More variables

Take now $n$ variables. Let $r_1,\dots,r_n\geq 2$, let $q_{ij}$ be nonzero real numbers for $i<j$, and let $A_q$ be the algebra generated by $x_1,\dots,x_n$ with the relations
$$x_jx_i=q_{ij}\,x_ix_j\ (i<j),\qquad x_1^{r_1}=\dots=x_n^{r_n}=0 .$$
This algebra is also the covariant ring of an abelian dual reflection group, the subject of [the companion post](dual-reflection-groups-ore.html).

Three variables with $r_i=2$ can be treated as in the first section. The matrix of $\ell=x_1+x_2+x_3$ from degree one to degree two becomes
$$\begin{pmatrix}q_{12}&1&0\\ q_{13}&0&1\\ 0&q_{23}&1\end{pmatrix},$$
with determinant $-(q_{13}+q_{12}q_{23})$. For $q_{ij}=1$ we recover $-2$. For $q_{12}=q_{23}=2$ and $q_{13}=-4$ the determinant is zero, and $\ell$ is not bijective. None of the three parameters is equal to $-1$, so each pair of variables taken alone causes no trouble. The conditions must therefore bear on all the parameters together.

Call $q$ a *positive coboundary* if $q_{ij}>0$ and $q_{ij}q_{jl}=q_{il}$ for all $i<j<l$. This means that $q_{ij}=\rho_i/\rho_j$ for some positive numbers $\rho_1,\dots,\rho_n$, one for each variable.

For instance, $\rho=(4,2,1)$ gives $q_{12}=2$, $q_{23}=2$ and $q_{13}=4$. The determinant above is then $-(4+4)=-8$, and $\ell$ is bijective from degree one to degree two. Changing the sign of $q_{13}$ alone gives the example where the determinant vanishes.

::: theorem Theorem D (truncated quantum affine spaces)
Let $K$ be the cone of positive linear combinations of $x_1,\dots,x_n$ in $A_q^1$.

1. If $q$ is a positive coboundary, then $A_q$ is a twisted Lefschetz module over $K$, and the conclusions of Theorem C hold over the subalgebra generated by any subset of the variables.
2. If there are real numbers $\lambda_2,\dots,\lambda_n\notin\{0,-1\}$ with $q_{ij}=\lambda_j$ for all $i<j$, then every linear combination of $x_1,\dots,x_n$ with nonzero coefficients satisfies the hard Lefschetz property on $A_q$.
:::

Part 1 gives the full package, signs included, for parameters that come from one number per variable. Part 2 gives the bijectivity for a different family, which allows negative parameters.

Part 1 is Theorem C, because the coboundary condition describes exactly the algebras $A_q$ that are Zhang twists of a commutative algebra. Part 2 adds one variable at a time. If $\ell'$ has the hard Lefschetz property on $R'$ and $ta=\lambda^{\lvert a\rvert}at$, then left multiplication by $\ell'+ct$ on $R'[t]/(t^e)$ is
$$L_{\ell'}\otimes 1+c\,\lambda^{\deg}\otimes T ,$$
where $L_{\ell'}$ is multiplication by $\ell'$ on $R'$ and $T$ is multiplication by $t$ on the polynomials in $t$. This has the shape $E\otimes 1+K\otimes E$, the rule by which the quantum group $U_v(\mathfrak{sl}_2)$, with $v^2=\lambda$, acts on a tensor product. When $\lambda$ is $1$ or not a root of unity, its finite-dimensional representations behave as in the classical case, and the powers of $E$ are isomorphisms between opposite weight spaces. The only real roots of unity are $1$ and $-1$, hence the exclusion of $-1$.

## Lowering operators and Demazure operators

So far the operators preserve or raise the perverse index. On $\mathrm{Gr}$ there is also a canonical way to go down. A general fact on $\mathfrak{sl}_2$, the Jacobson–Morozov argument, says that $\eta\ast$ is the raising operator of a unique triple on $\mathrm{Gr}$ whose weight operator acts by $j-d$. Its lowering operator $f_\eta$ goes from $(i,j)$ to $(i-1,j-2)$. When there are only two levels, $f_\eta$ is the inverse of $\eta\ast$ from the lower to the upper one. In general $f_\eta$ is only known through this uniqueness.

For reflections it is a classical operator. A **Coxeter group** of finite type is a finite group $W$ generated by reflections of a real vector space, for instance the group $S_n$ permuting coordinates. Its **coinvariant algebra** is the algebra of polynomials modulo the ideal generated by the invariant polynomials of positive degree. A simple reflection $s$ with root $\alpha_s$ defines the **Demazure operator**
$$\partial_s(f)=\frac{f-s(f)}{\alpha_s}.$$
When $s$ exchanges $x_1$ and $x_2$, we have $\alpha_s=x_1-x_2$, so $\partial_s(x_1)=1$ and $\partial_s(x_1^2)=x_1+x_2$. The operator lowers degrees by one, like a derivative, and satisfies the twisted Leibniz rule $\partial_s(fg)=\partial_s(f)g+s(f)\partial_s(g)$.

The twisted Leibniz rule can be tested on $f=g=x_1$. The right side is $\partial_s(x_1)\,x_1+s(x_1)\,\partial_s(x_1)=x_1+x_2$, which is $\partial_s(x_1^2)$. A polynomial that is symmetric in $x_1$ and $x_2$ is sent to zero, because $f-s(f)=0$. The result $\partial_s(f)$ is itself symmetric, so applying $\partial_s$ twice always gives zero.

::: theorem Theorem E (Demazure operators)
Let $M$ be the coinvariant algebra of a finite Coxeter group $W$, a Lefschetz module over itself for the open dominant cone by Elias and Williamson. Let $s$ be a simple reflection with Demazure operator $\partial_s$, and let $B$ be the subalgebra generated by the facet of the closed dominant cone orthogonal to the simple coroot $\alpha_s^\vee$. Then $\partial_s$ shifts the perverse filtration by $-2$, and it induces the operator $\langle\eta,\alpha_s^\vee\rangle f_\eta$ on $\mathrm{Gr}$ for every $\eta\in K_{A/B}$. The multiplications and $\partial_s$ generate a subalgebra of $\mathrm{End}_{\mathbb R}(M)$ isomorphic to $M[t;s,\partial_s]/(t^2)$.
:::

The last sentence says that the operators obey the rule $ta=s(a)t+\partial_s(a)$ of an Ore extension, the kind of ring studied in [another post](group-graded-ore.html), together with $\partial_s^2=0$. The number $\langle\eta,\alpha_s^\vee\rangle$ is positive for $\eta\in K_{A/B}$, so one operator $\partial_s$ gives all the lowering operators $f_\eta$ at once, up to positive factors.

For type $A_2$, that is $W=S_3$, and $s=s_1$, the algebra $M$ has basis $1,\omega_1,\omega_2,\omega_1\omega_2,\omega_2^2,\omega_1\omega_2^2$, and $B$ is spanned by $1,\omega_2,\omega_2^2$. The Demazure operator kills $B$ and removes the factor $\omega_1$. Here $B$ is the cohomology of $\mathbb P^2$ and $M$ that of the variety of full flags in $\mathbb C^3$.

```tikz The graded pieces for $W$ of type $A_2$ and $s=s_1$. The upper row is $M/B$, the lower row is $B$. Raising by $\omega_1\ast$ (green) and lowering by $\overline{\partial}$ (ochre) are inverse to each other.
\begin{tikzcd}[column sep=large,row sep=large,labels={font=\small}]
\mathrm{Gr}^{\bullet,4}: & \omega_1 \arrow[r,"\omega_2"]\arrow[d,ochre,shift left=.8ex,"\overline{\partial}"] & \omega_1\omega_2 \arrow[r,"\omega_2"]\arrow[d,ochre,shift left=.8ex,"\overline{\partial}"] & \omega_1\omega_2^2 \arrow[d,ochre,shift left=.8ex,"\overline{\partial}"]\\
\mathrm{Gr}^{\bullet,2}: & 1 \arrow[r,"\omega_2"']\arrow[u,leaf,shift left=.8ex,"\omega_1\ast"] & \omega_2 \arrow[r,"\omega_2"']\arrow[u,leaf,shift left=.8ex,"\omega_1\ast"] & \omega_2^2 \arrow[u,leaf,shift left=.8ex,"\omega_1\ast"]
\end{tikzcd}
```

The proof rests on the Leibniz rule applied to a product $\eta u$, which reads $\partial_s\eta=s(\eta)\partial_s+\langle\eta,\alpha_s^\vee\rangle$ as an identity of operators. The filtration has only two nonzero graded pieces, $B$ and $M/B$. On the lower one $\partial_s$ vanishes, since there is nothing below it, and the first term on the right disappears. What remains is a scalar times the identity, so $\partial_s$ inverts $\eta\ast$ up to that scalar. For a Weyl group this is the algebraic trace of the $\mathbb P^1$-bundle from the full flag variety to a partial one. The argument also covers the noncrystallographic groups, for which no flag variety is available.

## How the results depend on each other

```tikz Dependency graph. An arrow means "is used in the proof of". The five theorems of the introduction are in green, the commutative theorem on which they rest in orange.
\begin{tikzpicture}[>=Latex,line width=.6pt,
 b/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=5pt,text width=2.5cm},
 T/.style={b,draw=leaf,fill=tint,line width=.9pt}]
\node[b,text width=12.4cm,draw=ochre,fill=sand] (ahl) at (5.05,0) {Amini, Huh and Larson: decomposition package over the commutative algebra $B$};
\node[b] (ss) at (0,-2.1) {\textbf{Prop. 3.2, 3.3}\\ Lefschetz modules are semisimple};
\node[b] (sp) at (3.2,-2.1) {\textbf{Prop. 3.5}\\ $C$-linear splitting $M\simeq\mathrm{Gr}$};
\node[b] (mix) at (6.4,-2.1) {\textbf{Lemma 2.1}\\ products of distinct classes};
\node[b] (sl) at (10.1,-2.1) {\textbf{Theorem 7.1}\\ relative $\mathfrak{sl}_2$-triple, linear over $B$};
\node[T] (A) at (3.2,-4.5) {\textbf{Theorem A}\\ algebras with anti-involution};
\node[T] (C) at (6.4,-4.5) {\textbf{Theorem C}\\ Zhang twists keep the package};
\node[b] (dem) at (10.1,-4.5) {\textbf{Theorem 7.9}\\ $\partial_s$ is the lowering operator};
\node[b] (cl) at (0,-6.9) {\textbf{Prop. 4.5, 4.6}\\ Clifford theory with signs};
\node[T] (B) at (3.2,-6.9) {\textbf{Theorem B}\\ finite groups of symmetries};
\node[T] (D) at (6.4,-6.9) {\textbf{Theorem D}\\ truncated quantum affine spaces};
\node[T] (E) at (10.1,-6.9) {\textbf{Theorem E}\\ finite\\ Coxeter groups};
\node[b] (fano) at (0,-9.3) {\textbf{Example 4.8}\\ Fano plane, fusion of summands};
\node[b] (cob) at (3.2,-9.3) {\textbf{Prop. 6.1}\\ twists are the coboundaries};
\node[b] (q) at (6.4,-9.3) {\textbf{Theorem 6.3}\\ one more variable, quantum $\mathfrak{sl}_2$};
\node[b] (st) at (10.1,-9.3) {\textbf{Lemma 5.6}\\ strings for varying maps};
\draw[->] (ahl.south-|ss)--(ss); \draw[->] (ahl.south-|sp)--(sp);
\draw[->] (ahl.south-|mix)--(mix); \draw[->] (ahl.south-|sl)--(sl);
\draw[->] (ss)--(A); \draw[->] (sp)--(A); \draw[->] (ss)--(cl);
\draw[->] (A)--(B); \draw[->] (cl)--(B); \draw[->] (B)--(fano);
\draw[->] (mix)--(C); \draw[->] (C)--(D); \draw[->] (cob)--(D); \draw[->] (q)--(D);
\draw[->] (st)--(q); \draw[->] ($(st.north)+(-1,0)$)--++(0,.35)-|(8.25,-6.9)|-(C.east);
\draw[->] (sl)--(dem); \draw[->] (dem)--(E);
\end{tikzpicture}
```

The graph has three nearly independent columns, one for each kind of noncommutativity.

On the left, semisimplicity and the $C$-linear splitting give Theorem A. Theorem B adds the skew group algebra and a separate Clifford argument, which uses semisimplicity over $B$ again to control signs.

In the middle, Theorem C needs the mixed statements of Lemma 2.1 and a lemma on strings of varying maps, because the filtration must be recomputed with products of distinct elements. Theorem D joins two different proofs. Part 1 comes from Theorem C and Proposition 6.1, and part 2 from Theorem 6.3, which does not use the decomposition package at all.

On the right, Theorem 7.9 identifies the lowering operator, with the help of a criterion for an operator to shift the filtration (Proposition 7.4) and of the explicit structure of $M$ over $B$ (Proposition 7.8). Only the first arrows from the theorem of Amini, Huh and Larson are drawn, but it is quoted at almost every level.

## What it is good for

For combinatorics, the group version (Theorem B with Proposition 4.3) turns inequalities between multiplicities into inclusions of representations. The multiplicities in a decomposition are representations of the stabilisers whenever the piece extends, and the relative Lefschetz maps between them are equivariant and injective up to the middle degree. For noncommutative invariant theory, Theorem D gives Hodge-type positivity on a family of finite-dimensional Frobenius algebras that come from group coactions.

## References

- Y. Ait Mohamed, A. El-Baz, *Lefschetz modules over noncommutative algebras*, [arXiv:2612.19484](https://arxiv.org/abs/2612.19484) (2026).
- O. Amini, J. Huh, M. Larson, *A decomposition theorem for Lefschetz modules*, arXiv:2511.02026 (2025).
- E. Cattani, *Mixed Lefschetz theorems and Hodge–Riemann bilinear relations*, Int. Math. Res. Not. IMRN (2008).
- E. C. Dade, *Clifford theory for group-graded rings*, J. Reine Angew. Math. 369 (1986).
- P. Deligne, *Décompositions dans la catégorie dérivée*, Motives, Proc. Sympos. Pure Math. 55 (1994).
- T.-C. Dinh, V.-A. Nguyên, *The mixed Hodge–Riemann bilinear relations for compact Kähler manifolds*, Geom. Funct. Anal. 16 (2006).
- B. Elias, G. Williamson, *The Hodge theory of Soergel bimodules*, Ann. of Math. 180 (2014).
- E. Kirkman, J. Kuzmanovich, J. J. Zhang, *Nakayama automorphism and rigidity of dual reflection group coactions*, J. Algebra 487 (2017).
- E. Looijenga, V. A. Lunts, *A Lie algebra attached to a projective variety*, Invent. Math. 129 (1997).
- V. A. Timorin, *The mixed Hodge–Riemann bilinear relations in the linear situation*, Funct. Anal. Appl. 32 (1998).
- J. J. Zhang, *Twisted graded algebras and equivalences of graded categories*, Proc. London Math. Soc. 72 (1996).
