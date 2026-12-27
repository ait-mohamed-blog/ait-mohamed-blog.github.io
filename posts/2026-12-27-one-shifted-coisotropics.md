---
title: Constraining a phase space, and quantizing what is left
date: 2026-12-27
order: 6
category: Papers explained
papertitle: Integration and quantization of 1-shifted coisotropics
paper: 2610.10151
status: Submitted
with: Maxence Mayrand
tags: shifted symplectic geometry, Poisson geometry, Lie groupoids, deformation quantization
summary: When a mechanical system is constrained, one object built from linear algebra gives both the symmetries of the constraint and a quantum version of what remains, even if the reduced space is singular.
---

Two particles move on a line. Their positions are $q_1,q_2$ and their momenta $p_1,p_2$. Mechanics gives the functions of these four variables a Poisson bracket, with $\{q_1,p_1\}=\{q_2,p_2\}=1$ and all other brackets of coordinates zero. Now lock the particles together, so that $q_1=q_2=q$ and $p_1=p_2=p$. What is the bracket of $q$ and $p$ for the locked pair?

One can compute $q$ as $q_1$ and $p$ as $p_1$, and find $1$. One can also compute $p$ as $p_2$, and find $\{q_1,p_2\}=0$. The bracket of $\R^4$ alone does not decide. The total momentum suggests the right answer. It is $p_1+p_2=2p$, it generates the translations of the locked pair, and so $\{q,2p\}$ should be $1$. This gives $\{q,p\}=\tfrac12$.

Such computations are called reductions. They become difficult when the constraint is curved, when the symmetries have dense orbits, or when the ambient bracket is replaced by something more general. The paper attaches to a very large class of constraints one object, defined by linear algebra at each point. Under hypotheses stated below, this object gives the global symmetries of the constraint, the bracket on the functions that survive, and a quantum version of the whole situation.

<!--more-->

## Restricting a bracket to a subspace

On $\R^{2n}$ the bracket of mechanics is
$$\{f,g\}=\sum_i\Bigl(\frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i}-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i}\Bigr).$$
Fix $g$ and let $f$ vary. The map $f\mapsto\{f,g\}$ is a derivative along a vector field $X_g$, the *Hamiltonian vector field* of $g$. For instance $X_{p_1}=\partial_{q_1}$, since $\{f,p_1\}=\partial f/\partial q_1$. Momentum generates translation in position.

Let $N$ be a subspace, or more generally a submanifold, and let $f$, $g$ be functions on $N$. To define $\{f,g\}$ we extend both to the ambient space, compute there, and restrict to $N$. The result is $X_g(f)$, a derivative of $f$ in the direction $X_g$. If $X_g$ is tangent to $N$, this derivative depends only on the values of $f$ on $N$. If $X_g$ points out of $N$, it depends on how $f$ was extended.

::: example The locked particles
Let $N=\{q_1=q_2,\ p_1=p_2\}\subset\R^4$. For every real number $a$, the function $ap_1+(1-a)p_2$ restricts to $p$ on $N$. Its Hamiltonian vector field is
$$a\,\partial_{q_1}+(1-a)\,\partial_{q_2}.$$
A vector is tangent to $N$ when its $q_1$ and $q_2$ components agree and its $p_1$ and $p_2$ components agree. Here this means $a=1-a$, so $a=\tfrac12$. With this extension,
$$\{q,p\}=\tfrac12\,(\partial_{q_1}+\partial_{q_2})(q_1)=\tfrac12 .$$
A second computation confirms it. The symplectic form $dq_1\wedge dp_1+dq_2\wedge dp_2$ restricts to $2\,dq\wedge dp$ on $N$, and the bracket is the inverse of the form.
:::

```tikz The extensions of $p$ and their Hamiltonian vector fields, seen in the plane of positions. The two obvious extensions push the locked pair off the diagonal. Among all mixtures, whose arrows end on the dashed segment, only the half-and-half one stays on it.
\begin{tikzpicture}[>=Stealth,line width=.8pt,scale=1.05]
\draw[mute,->] (-.4,0)--(5.6,0) node[right,black]{\small $q_1$};
\draw[mute,->] (0,-.4)--(0,4.7) node[above,black]{\small $q_2$};
\draw[leaf,line width=1.4pt] (-.3,-.3)--(4.5,4.5);
\node[leaf,right] at (4.5,4.4) {\small $N$, where $q_1=q_2$};
\coordinate (P) at (1.3,1.3);
\draw[mute,dashed] (3.5,1.3)--(1.3,3.5);
\draw[rust,->,line width=1.2pt] (P)--(3.5,1.3) node[right]{\small $X_{p_1}=\partial_{q_1}$};
\draw[rust,->,line width=1.2pt] (P)--(1.3,3.5) node[above]{\small $X_{p_2}=\partial_{q_2}$};
\draw[leaf,->,line width=2pt] (P)--(2.4,2.4);
\node[leaf,right] at (2.55,2.4) {\small $X_{(p_1+p_2)/2}$};
\fill (P) circle (2pt);
\end{tikzpicture}
```

In this example every pair of functions on $N$ has a bracket, but one must look for the right extensions. A second type of constraint behaves differently. Take $N=\{p_2=0\}$ in the same $\R^4$. The Hamiltonian vector field of the constraint is $X_{p_2}=\partial_{q_2}$, which is tangent to $N$. Two extensions of $g$ differ by a multiple $hp_2$, and on $N$
$$\{f,g+hp_2\}=\{f,g\}+h\,\frac{\partial f}{\partial q_2}.$$
The bracket is therefore well defined on functions that do not depend on $q_2$. What survives is the algebra of functions of $(q_1,p_1)$, with $\{q_1,p_1\}=1$. Fixing the momentum $p_2$ has made us forget the position $q_2$ as well.

::: definition Coisotropic submanifold
Let $M$ be a Poisson manifold, that is, a manifold whose functions carry a bracket which is antisymmetric, is a derivation in each argument and satisfies the Jacobi identity. A submanifold $N\subset M$ is **coisotropic** if the Hamiltonian vector field of every function vanishing on $N$ is tangent to $N$. The directions of these fields are the **characteristic directions** of $N$. The **reduced algebra** consists of the functions on $N$ that are constant along them, and it inherits a Poisson bracket.
:::

The hyperplane $p_2=0$ is coisotropic, with one characteristic direction $\partial_{q_2}$. The diagonal is not coisotropic. The function $p_1-p_2$ vanishes on it, and its Hamiltonian vector field $\partial_{q_1}-\partial_{q_2}$ is not tangent to it.

```tikz Coisotropic reduction for $p_2=0$. The constraint generates motions inside $N$ (vertical arrows). Identifying the points of each vertical line leaves the plane with coordinates $q_1,p_1$. The coordinate $p_1$ is not drawn.
\begin{tikzpicture}[>=Stealth,line width=.8pt]
\fill[tint] (0,0) rectangle (4.4,2.9);
\foreach \x in {.55,1.65,2.75,3.85} \draw[leaf] (\x,0)--(\x,2.9);
\foreach \x in {.55,1.65,2.75,3.85} \draw[leaf,->,line width=1.2pt] (\x,.9)--(\x,1.9);
\node[above] at (2.2,2.95) {\small $N=\{p_2=0\}$};
\draw[mute,->] (0,-.35)--(4.4,-.35) node[right,black]{\small $q_1$};
\draw[mute,->] (-.35,0)--(-.35,2.9) node[above,black]{\small $q_2$};
\draw[->] (5,1.45)--node[above]{\small forget $q_2$}(7,1.45);
\draw[ochre,line width=1.6pt] (7.6,1.45)--(11.6,1.45);
\foreach \x in {8.1,9.1,10.1,11.1} \fill[ochre] (\x,1.45) circle (2.2pt);
\node at (9.6,2.1) {\small reduced space, $\{q_1,p_1\}=1$};
\end{tikzpicture}
```

## When the reduced algebra forgets everything

The hyperplane is a favourable case, because its characteristic lines form a smooth quotient. Lines can also wind around a compact space.

Take the four-torus with coordinates $x_1,\dots,x_4$, and let
$$v=\partial_1+\sqrt2\,\partial_2+\sqrt3\,\partial_3 .$$
We define a Poisson bracket by
$$\begin{aligned}\{f,g\}={}&\partial_4f\;v(g)-v(f)\;\partial_4g\\&+\partial_2f\;\partial_3g-\partial_3f\;\partial_2g .\end{aligned}$$
The hypersurface $N=\{x_4=0\}$ is a three-torus. It is coisotropic, and its characteristic direction is $v$. Since $1,\sqrt2,\sqrt3$ are linearly independent over the rational numbers, every orbit of $v$ is dense. A continuous function that is constant along a dense orbit is constant. The reduced algebra is $\R$ with zero bracket, and nothing about the geometry of $N$ can be read from it.

```tikz One orbit of $v$, projected to the coordinates $x_1,x_2$ (opposite sides of the square are identified). After a short time it is a few segments. As time goes on it comes close to every point, so an invariant function has the same value everywhere.
\begin{tikzpicture}[line width=.8pt]
\draw[mute] (0,0) rectangle (3.6,3.6);
\draw[leaf,line width=1pt] (0.43,0.25)--(2.80,3.60) (2.80,0.00)--(3.60,1.13) (0.00,1.13)--(1.74,3.60) (1.74,0.00)--(3.60,2.62) (0.00,2.62)--(0.69,3.60) (0.69,0.00)--(1.15,0.65);
\fill[rust] (0.43,0.25) circle (2.4pt);
\node at (1.8,-.35) {\small short time};
\begin{scope}[xshift=5.6cm]
\draw[mute] (0,0) rectangle (3.6,3.6);
\draw[leaf] (0.43,0.25)--(2.80,3.60) (2.80,0.00)--(3.60,1.13) (0.00,1.13)--(1.74,3.60) (1.74,0.00)--(3.60,2.62) (0.00,2.62)--(0.69,3.60) (0.69,0.00)--(3.24,3.60) (3.24,0.00)--(3.60,0.51) (0.00,0.51)--(2.18,3.60) (2.18,0.00)--(3.60,2.01) (0.00,2.01)--(1.13,3.60) (1.13,0.00)--(3.60,3.50) (0.00,3.50)--(0.07,3.60) (0.07,0.00)--(2.62,3.60) (2.62,0.00)--(3.60,1.39) (0.00,1.39)--(1.56,3.60) (1.56,0.00)--(3.60,2.88) (0.00,2.88)--(0.51,3.60) (0.51,0.00)--(3.06,3.60) (3.06,0.00)--(3.60,0.77) (0.00,0.77)--(2.00,3.60) (2.00,0.00)--(3.60,2.26) (0.00,2.26)--(0.95,3.60) (0.95,0.00)--(3.49,3.60) (3.49,0.00)--(3.60,0.15) (0.00,0.15)--(2.44,3.60) (2.44,0.00)--(3.60,1.64) (0.00,1.64)--(1.38,3.60) (1.38,0.00)--(3.60,3.14) (0.00,3.14)--(0.33,3.60) (0.33,0.00)--(2.87,3.60) (2.87,0.00)--(3.60,1.03) (0.00,1.03)--(1.82,3.60) (1.82,0.00)--(3.60,2.52) (0.00,2.52)--(0.43,3.13);
\fill[rust] (0.43,0.25) circle (2.4pt);
\node at (1.8,-.35) {\small longer time};
\end{scope}
\end{tikzpicture}
```

The remedy of Cattaneo and Felder is to keep the equation as well as its solutions. The invariant functions are the kernel of the map
$$C^\infty(N)\to C^\infty(N),\qquad f\mapsto v(f).$$
This map is a complex with two terms, and its cohomology has two groups. The kernel is $H^0=\R$. The cokernel $H^1$ is nonzero, because $\int_Nv(f)=0$ for every $f$ and so the constant function $1$ is not of the form $v(f)$. The bracket is also visible on the complex. With $x_4$ as normal coordinate, the functions on $N$ carry $\partial_2f\,\partial_3g-\partial_3f\,\partial_2g$, which vanishes on constants.

There is a second reason to keep the complex, and it comes from quantum mechanics. To quantize a Poisson algebra $A$ is to find a **star product**, an associative product on power series in a formal parameter $\epsilon$ with coefficients in $A$, such that
$$\begin{aligned}f\star g&=fg+O(\epsilon),\\ f\star g-g\star f&=\epsilon\,\{f,g\}+O(\epsilon^2).\end{aligned}$$
The parameter plays the role of Planck's constant, and the bracket is the first-order part of the commutator. When the quotient is singular, nothing guarantees in general that the reduced algebra has a star product: the attempt to build one from the coisotropic data can meet cohomological obstructions. The complex can always be quantized, provided that one accepts a structure weaker than an associative algebra. The obstructions appear only when one tries to go back to invariant functions.

::: plain
A constraint can have directions along which nothing should change, and one keeps the functions that are constant in these directions. Sometimes almost no function is. Instead of keeping only the solutions of the equation "the derivative of $f$ is zero", one keeps the whole equation. It remembers more, and it can be quantized in cases where the solutions alone resist.
:::

## From the sigma model to shifted geometry

Symplectic reduction goes back to Meyer (1973) and to Marsden and Weinstein (1974). Weinstein introduced symplectic groupoids in 1987. These are global objects that integrate Poisson manifolds, as Lie groups integrate Lie algebras, and they were introduced with quantization in view. Kontsevich's star product (published in 2003) quantizes every Poisson manifold. Cattaneo and Felder (2000, 2001) obtained both the star product and the symplectic groupoid from one field theory, the Poisson sigma model.

The relative version concerns a Poisson manifold $M$ with a coisotropic submanifold $N$. Cattaneo (2004) integrated the infinitesimal symmetries of $N$ to a Lagrangian subgroupoid, possibly immersed, of a symplectic groupoid of $M$. Cattaneo and Felder (2007) put brackets on the complex described above, through Voronov's higher derived brackets (2005), and quantized them. Oh and Park (2005) had found such a structure in the symplectic case. The construction depends on a tubular neighbourhood, and Cattaneo and Schätz (2008) proved that two choices give $L_\infty$-isomorphic algebras (the term is explained below). Cattaneo and Zambon (2009) then treated *pre-Poisson* submanifolds, a class that contains the coisotropic ones and also the symplectic submanifolds of a symplectic manifold, such as our diagonal. They embed them coisotropically in a smaller Poisson manifold.

Meanwhile, Pantev, Toën, Vaquié and Vezzosi (2013) founded shifted symplectic geometry, where a symplectic form may have a degree $n$. Ordinary symplectic manifolds have $n=0$, and symplectic groupoids present spaces with $n=1$. Melani and Safronov (2018) proved a general principle: an $n$-shifted coisotropic in an $n$-shifted Poisson stack inherits an $(n-1)$-shifted Poisson structure. (See [What is shifted?](what-is-shifted.html) for the degree count.) For $n=1$, Cattaneo's subgroupoid is a 1-shifted Lagrangian, a special coisotropic, and the algebra of Cattaneo and Felder is the predicted 0-shifted Poisson structure. This explains why the two constructions belong together.

The principle applies far beyond submanifolds. In 2025, Mayrand described 1-shifted coisotropics concretely, through Lie groupoids and Dirac structures. That work proposed an infinitesimal notion and conjectured that it integrates, and the conjecture was left open. On the quantization side, general existence results were available, notably Pridham's work on 0-shifted Poisson and 1-shifted coisotropic structures. What remained was to build the brackets in the concrete model, to compare them with the bracket on invariant functions, and to control the choices. The paper proves the conjecture and carries out these constructions.

## Motions along a space, infinitesimal and finite

Two notions are needed, and both extend familiar ones. The model is a Lie group $G$ with its Lie algebra $\g$. The elements of $\g$ are infinitesimal motions, those of $G$ are finite motions, and passing from $\g$ to $G$ is called *integration*. On a constraint surface the available motions depend on the point, so both notions must vary from point to point.

A **Lie algebroid** over $N$ is a vector bundle $A\to N$ whose sections have a Lie bracket, together with a linear map $\rho\colon A\to TN$, the *anchor*. The anchor says in which direction of $N$ an element of $A$ moves, and the bracket satisfies the Leibniz rule $[a,fb]=f[a,b]+\rho(a)(f)\,b$. A Lie algebra is the case where $N$ is a point. The tangent bundle $TN$, with the identity as anchor, is another case.

A **Lie groupoid** $\mathcal C\rightrightarrows N$ is a manifold of arrows between points of $N$. Each arrow has a source and a target. Two arrows can be composed when the target of the first is the source of the second. Every point has an identity arrow, and every arrow has an inverse. Every Lie groupoid has a Lie algebroid, made of its arrows infinitely close to the identities. The converse can fail, so integrability appears below as a hypothesis.

```tikz Infinitesimal and finite motions along $N$. An element of the algebroid is attached to one point. An arrow of the groupoid joins two points, and arrows can be composed. For $p_2=0$, the arrows are the translations along the vertical lines of the previous figure.
\begin{tikzpicture}[>=Stealth,line width=.8pt]
\filldraw[fill=tint,draw=mute] (0,0) ellipse (2.2 and 1.15);
\foreach \x/\y in {-1.1/-.1,.1/.4,.9/-.45} {\fill (\x,\y) circle (1.8pt); \draw[leaf,->,line width=1.3pt] (\x,\y)--++(.55,.28);}
\node at (0,-1.6) {\small Lie algebroid};
\node at (-1.95,1.1) {\small $N$};
\draw[->] (2.6,.15)--node[above]{\small integrate}(4.7,.15);
\draw[mute,->] (4.7,-.25)--node[below,black]{\small differentiate}(2.6,-.25);
\begin{scope}[xshift=7.3cm]
\filldraw[fill=tint,draw=mute] (0,0) ellipse (2.2 and 1.15);
\fill (-1.3,-.1) circle (1.8pt) node[left]{\small $x$}; \fill (.05,.45) circle (1.8pt) node[above]{\small $y$}; \fill (1.35,-.1) circle (1.8pt) node[right]{\small $z$};
\draw[leaf,->,line width=1.3pt] (-1.22,-.02) to[bend left=20] (-.05,.45);
\draw[leaf,->,line width=1.3pt] (.15,.45) to[bend left=20] (1.3,.0);
\draw[ochre,->,line width=1.3pt] (-1.2,-.16) to[bend right=22] node[below,black]{\small composite} (1.25,-.16);
\node at (0,-1.6) {\small Lie groupoid};
\node at (1.95,1.1) {\small $N$};
\end{scope}
\end{tikzpicture}
```

A Lie algebroid $A$ also has a complex, which generalizes $f\mapsto v(f)$. It is the space $\Gamma(\wedge^\bullet A^*)$ of alternating forms on $A$, with the *Chevalley-Eilenberg differential* $d_A$. On functions, $(d_Af)(a)=\rho(a)(f)$. Hence $H^0(A)$ is the algebra of functions on $N$ that are constant along the motions. For $A=TN$ this is the de Rham complex. For $A=\g$ it computes Lie algebra cohomology.

So a Lie algebroid can be integrated to a groupoid, and its complex can be quantized. This is how one object can serve both purposes. It remains to find the right Lie algebroid.

## Brackets and forms on the same footing

A coisotropic submanifold has a Lie algebroid at hand. The bracket of $M$ can be written $\{f,g\}=\pi(df,dg)$, where $\pi$ is a *bivector*, that is, an antisymmetric form on covectors. So a linear form $\beta$ at a point of $M$ gives a vector $\pi^\sharp\beta=\pi(\beta,\cdot)$, and $\pi^\sharp(dg)=-X_g$. The conormal bundle $\nu_N^*$ is formed by the $\beta$ that vanish on $TN$, that is, by the differentials of the constraints. For $N$ coisotropic it is a Lie algebroid with anchor $\pi^\sharp$. For the diagonal this fails, since $\pi^\sharp$ sends $\nu_N^*$ outside $TN$.

To treat all cases together, we need a language in which a Poisson bracket and a 2-form are objects of the same kind. A bracket turns covectors into vectors. A 2-form $\gamma$ turns vectors into covectors, by $v\mapsto\iota_v\gamma=\gamma(v,\cdot)$. In both cases we may keep the graph, a set of pairs (vector, covector):
$$\Gamma_\pi=\{(\pi^\sharp\beta,\beta)\},\qquad \Gamma_\gamma=\{(v,\iota_v\gamma)\}.$$

::: definition Twisted Dirac structure
Let $\phi$ be a closed 3-form on $M$. A $\phi$-**twisted Dirac structure** on $M$ is a subbundle $L_M\subset TM\oplus T^*M$ of rank $\dim M$ on which the pairing $\langle(v,\alpha),(w,\beta)\rangle=\alpha(w)+\beta(v)$ vanishes, and whose sections are closed under the $\phi$-twisted Courant bracket.
:::

The Courant bracket extends the bracket of vector fields to pairs, and $\phi$ enters it as a correction term. When $\phi=0$, closure under it is the Jacobi identity for the graph of a bracket, and it says $d\gamma=0$ for the graph of a 2-form. The zero form gives $TM\oplus0$. A Dirac structure is itself a Lie algebroid, whose anchor sends $(v,\alpha)$ to $v$.

The global object that integrates a twisted Dirac structure is a **quasi-symplectic groupoid** $(\mathcal G,\omega)\rightrightarrows(M,\phi)$. It is a Lie groupoid with a 2-form $\omega$ that is multiplicative (compatible with composition), satisfies $d\omega=s^*\phi-t^*\phi$ for the source $s$ and the target $t$, and obeys a nondegeneracy condition. For $M=\R^4$ with its usual symplectic form $\omega_M$, it can be taken to be $M\times M$, with exactly one arrow between any two points and with $\omega=\mathrm{pr}_1^*\omega_M-\mathrm{pr}_2^*\omega_M$.

## The bundle $B_{\mathsf c}$

Let $\mathsf c\colon N\to M$ be a smooth map, for instance the inclusion of a constraint, and give $N$ and $M$ Dirac structures $L_N$ and $L_M$. An infinitesimal motion of the pair should be a motion $u$ on $N$ and a motion $v$ on $M$ that correspond to each other under $\mathsf c$, with covectors that also correspond. This leads to the following definition.

::: definition Infinitesimal 1-shifted coisotropic
It is a smooth map $\mathsf c\colon(N,L_N,\psi)\to(M,L_M,\phi)$ between twisted Dirac manifolds with $\psi=\mathsf c^*\phi$, such that
$$\begin{aligned}B_{\mathsf c}=\{((u,\alpha),(v,\beta))\in L_N\times L_M:\ &\mathsf c_*u=v,\\ &\alpha=\mathsf c^*\beta\}\end{aligned}$$
has constant rank. It is **regular** if $L_N\cap TN$ and $L_M\cap TM$ also have constant rank.
:::

Here $\mathsf c_*u$ is the image of $u$ by the derivative of $\mathsf c$, and $\mathsf c^*\beta$ is the pullback of $\beta$. No other compatibility between $\mathsf c$ and the two Dirac structures is imposed. Constant rank is enough to make $B_{\mathsf c}$ a Lie algebroid over $N$, with anchor $((u,\alpha),(v,\beta))\mapsto u$.

::: example $B_{\mathsf c}$ for a submanifold, and for the diagonal
For a submanifold $N$ of a Poisson manifold, take $L_M=\Gamma_\pi$ and $L_N=TN\oplus0$. Then $\alpha=0$ and $v=\pi^\sharp\beta$, so
$$B_{\mathsf c}\cong\{\beta\in\nu_N^*:\ \pi^\sharp\beta\in TN\}.$$
If $N$ is coisotropic, this is all of $\nu_N^*$, as it should be.

For the diagonal in $\R^4$, a conormal covector is $\beta=x(dq_1-dq_2)+y(dp_1-dp_2)$. It gives
$$\pi^\sharp\beta=x(\partial_{p_1}-\partial_{p_2})-y(\partial_{q_1}-\partial_{q_2}).$$
This is tangent to $N$ only for $x=y=0$. Hence $B_{\mathsf c}=0$. The rank is constant, so the diagonal is an infinitesimal 1-shifted coisotropic although it is not coisotropic. No direction has to be forgotten, and every function on $N$ survives, as we found by hand.
:::

For inclusions of this type, constant rank of $B_{\mathsf c}$ is the pre-Poisson condition of Cattaneo and Zambon. Other choices of $L_N$ and $L_M$ give other known situations.

```tikz Special cases of infinitesimal 1-shifted coisotropics. Lines go from a class to a larger one. The theory of Cattaneo and Felder concerns the green box. The diagonal in $\mathbb R^4$ is pre-Poisson and lies outside it.
\begin{tikzpicture}[every node/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=5pt},line width=.6pt]
\node[fill=sand] (top) at (0,0) {infinitesimal 1-shifted coisotropics\\ $\mathsf c\colon (N,L_N)\to(M,L_M)$};
\node (lag) at (-4.3,-1.9) {1-shifted Lagrangians\\ $L_N=\Gamma_\gamma$};
\node (str) at (0,-1.9) {strong Dirac maps\\ $B_{\mathsf c}\cong\mathsf c^*L_M$};
\node (pt) at (4.1,-1.9) {maps to a point\\ $B_{\mathsf c}=L_N\cap TN$};
\node (red) at (-4.3,-3.7) {reduction levels\\ inclusions, $L_N=\Gamma_\gamma$};
\node (pre) at (0,-3.7) {pre-Poisson\\ $L_M=\Gamma_\pi$, $\gamma=0$};
\node[fill=tint,draw=leaf,line width=1.1pt] (coi) at (4.1,-3.7) {coisotropic\\ $B_{\mathsf c}=\nu_N^*$};
\draw (lag)--(top); \draw (str)--(top); \draw (pt)--(top);
\draw (red)--(lag); \draw (pre)--(red); \draw (coi)--(pre);
\end{tikzpicture}
```

The bundle $B_{\mathsf c}$ is the central object of the paper. The four theorems are all statements about it.

```tikz One object, two constructions. The left side produces a space of arrows, the right side an algebra. Both lead to the invariant functions and their bracket.
\begin{tikzpicture}[>=Stealth,line width=.8pt,b/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=6pt,minimum width=4.4cm}]
\node[b,fill=tint,draw=leaf,line width=1.2pt] (B) at (0,0) {Lie algebroid $B_{\mathsf c}$};
\node[b] (C) at (-3.7,-1.9) {groupoid $\mathcal C\to\mathcal G$\\ global symmetries};
\node[b] (a) at (3.7,-1.9) {complex $\Gamma(\wedge^\bullet B_{\mathsf c}^*)$\\ with brackets $\ell_1,\ell_2,\ell_3,\dots$};
\node[b] (mu) at (3.7,-4.3) {operations $\mu_0,\mu_1,\mu_2,\dots$\\ depending on $\epsilon$};
\node[b,fill=sand,draw=ochre,line width=1.2pt] (H) at (-3.7,-4.3) {invariant functions on $N$\\ with a Poisson bracket};
\draw[->] (B.west) -| node[above,pos=.3]{\small integrate} node[left,pos=.8]{\small Thm A} (C.north);
\draw[->] (B.east) -| node[above,pos=.3]{\small take forms} node[right,pos=.8]{\small Thm C} (a.north);
\draw[->] (C)--node[left]{\small Thm B}(H);
\draw[->] (a)--node[right]{\small Thm D}(mu);
\draw[->] (a.south west)--node[above,sloped]{\small degree $0$}(H.north east);
\end{tikzpicture}
```

## The symmetries are global

The integrated version of the notion involves groupoids.

::: definition 1-shifted coisotropic
Let $\mathsf c\colon\mathcal C\to\mathcal G$ be a morphism of Lie groupoids, with base map $\mathsf c\colon N\to M$ and $(\mathcal G,\omega)\rightrightarrows(M,\phi)$ quasi-symplectic, inducing $L_M$ on $M$. A **1-shifted coisotropic structure** on $\mathsf c$ is a twisted Dirac structure $L_N$ on $N$, with 3-form $\mathsf c^*\phi$, such that
$$t^*L_N=s^*L_N+\Gamma_{\mathsf c^*\omega},$$
and such that the natural map from the Lie algebroid of $\mathcal C$ to $B_{\mathsf c}$ is an isomorphism.
:::

In the first condition, $t^*L_N$ and $s^*L_N$ are the pullbacks of $L_N$ to $\mathcal C$, and adding $\Gamma_{\mathsf c^*\omega}$ means adding $\iota_v\mathsf c^*\omega$ to the covector of each pair $(v,\alpha)$. So the Dirac structures seen from the two ends of an arrow differ exactly by the 2-form of the ambient groupoid. The second condition says that the infinitesimal motions of $\mathcal C$ are those of $B_{\mathsf c}$. This is the strong version of the notion in Mayrand's earlier paper, where the map is only required to be surjective. If $L_N$ is the graph of a 2-form, one recovers 1-shifted Lagrangians.

Differentiating such a structure gives an infinitesimal one. The conjecture concerned the converse. Given the infinitesimal data, integration produces a groupoid $\mathcal C$, and one asks whether the compatibility condition holds for all its arrows, including those far from the identities.

::: theorem Theorem A (integration)
Let $\mathsf c\colon(N,L_N,\psi)\to(M,L_M,\phi)$ be an infinitesimal 1-shifted coisotropic. Suppose that $(M,L_M,\phi)$ integrates to a quasi-symplectic groupoid $(\mathcal G,\omega)\rightrightarrows(M,\phi)$, and that $B_{\mathsf c}$ integrates to a source-simply-connected Lie groupoid $\mathcal C\rightrightarrows N$. Let $\mathsf c\colon\mathcal C\to\mathcal G$ integrate the projection $B_{\mathsf c}\to L_M$. Then $L_N$ is a 1-shifted coisotropic structure on this morphism.
:::

*Source-simply-connected* means that the arrows starting at any given point form a simply connected space. This is the analogue of choosing the simply connected Lie group among all groups with a given Lie algebra. Once the integrations exist, there is no further obstruction. The theorem was new even for 1-shifted Lagrangians. Applied to submanifolds, it gives back Cattaneo's Lagrangian subgroupoids and the isotropic subgroupoids of Cattaneo and Zambon.

In our examples it can be checked directly. For $L_N=TN\oplus0$ the compatibility condition reduces to $\mathsf c^*\omega=0$. For $p_2=0$, an arrow of $\mathcal C$ is a point $n\in N$ with a translation of length $r$ along $q_2$, and $\mathsf c$ sends it to the pair formed by the translated point and $n$. The form $dq_1\wedge dp_1$ induced on $N$ does not change under this translation, so the two terms of $\mathsf c^*\omega$ cancel. Moreover $\dim\mathcal C=4$ is half of $\dim(M\times M)$, so the image is Lagrangian. For the diagonal, $\mathcal C$ contains only identities. The condition holds trivially, and the image has dimension $2$, so it is isotropic without being Lagrangian.

## The bracket on invariant functions

A function on $N$ is *invariant* if it takes the same value at the two ends of every arrow of $\mathcal C$. The algebra of these functions is $C^\infty(N)^{\mathcal C}$. The next theorem turns our search for a good extension of $p$ into a general rule.

::: theorem Theorem B (bracket on invariant functions)
Let $\mathsf c\colon(\mathcal C\rightrightarrows N,L_N)\to(\mathcal G\rightrightarrows M,\omega,\phi)$ be a 1-shifted coisotropic, and let $L_M$ be the induced Dirac structure on $M$. Then $C^\infty(N)^{\mathcal C}$ carries a natural Poisson bracket $\{f,g\}=df(v_g)$, where $v_g$ is any smooth vector field for which there is a smooth section $\beta_g$ of $\mathsf c^*T^*M$ with
$$(v_g,\,dg+\mathsf c^*\beta_g)\in L_N,\qquad(\mathsf c_*v_g,\,\beta_g)\in L_M.$$
Such pairs exist, and the bracket does not depend on the choice. Coisotropic Morita equivalences induce isomorphisms of these Poisson algebras.
:::

For the diagonal, $L_N=TN\oplus0$ forces $\mathsf c^*\beta_p=-dp$, and $L_M=\Gamma_\pi$ forces $\pi^\sharp\beta_p$ to be the vector $v_p$, tangent to $N$. The only solution is
$$\beta_p=-\tfrac12(dp_1+dp_2),\qquad v_p=\tfrac12(\partial_{q_1}+\partial_{q_2}).$$
So $\{q,p\}=dq(v_p)=\tfrac12$, and $-\beta_p$ is the differential of the half-and-half extension found at the beginning.

Neither regularity nor smoothness of the quotient $N/\mathcal C$ is assumed. When the quotient is a manifold and $N\to N/\mathcal C$ is a submersion, the bracket is a Poisson structure on it. The last sentence of the theorem concerns presentations. Different groupoids can present the same quotient with the same symmetries, and they are then called *Morita equivalent*. A coisotropic Morita equivalence also matches the Dirac structures. The Poisson algebra depends only on the quotient, understood in this sense.

## Brackets up to homotopy

The complex contains more than the invariant functions, and we need the structure that replaces the Poisson bracket on it. Write $\mathfrak a_{\mathsf c}=\Gamma(\wedge^\bullet B_{\mathsf c}^*)$ for the algebra of forms on $B_{\mathsf c}$, with the exterior product and the differential $d_{B_{\mathsf c}}$.

There is a bracket $\ell_2$ of two elements, but in general it does not satisfy the Jacobi identity. The failure is controlled by the differential and an operation $\ell_3$ with three arguments, so it disappears in cohomology. The operation $\ell_3$ satisfies its own identity up to an $\ell_4$, and so on. A **flat $P_\infty$-structure**, or homotopy Poisson algebra, is such a sequence of brackets $\ell_k$ of degree $2-k$, each a derivation in every argument, satisfying these relations (the $L_\infty$-relations) with $\ell_0=0$.

::: theorem Theorem C (homotopy Poisson structure)
Every regular infinitesimal 1-shifted coisotropic determines a flat $P_\infty$-structure $(\ell_k)$ on $\mathfrak a_{\mathsf c}$ with $\ell_1=d_{B_{\mathsf c}}$. Its $L_\infty$-isomorphism class is independent of the auxiliary choices in the construction. If the datum comes from a 1-shifted coisotropic $\mathcal C\to\mathcal G$ with $\mathcal C$ source-connected, then the bracket induced by $\ell_2$ on $H^0(\mathfrak a_{\mathsf c},\ell_1)$ is the Poisson bracket of Theorem B.
:::

An $L_\infty$-isomorphism is an invertible map that respects the brackets up to the same kind of correction terms. *Source-connected* means that the arrows starting at a given point form a connected space, so that a function constant along infinitesimal motions is constant along arrows. The theorem says that the bracket on invariant functions is the degree-zero part of a larger structure. For the torus this part is zero, while $\ell_2$ on functions is $\partial_2f\,\partial_3g-\partial_3f\,\partial_2g$ when $x_4$ is used as normal coordinate. For the diagonal, $B_{\mathsf c}=0$, so $\mathfrak a_{\mathsf c}=C^\infty(N)$ and the structure is the bracket $\{q,p\}=\tfrac12$ alone.

## Quantization, and when it reaches the functions

On the quantum side, associativity is weakened in the same way. A **curved $A_\infty$-algebra** has operations $\mu_k$ with $k$ arguments, for $k\ge0$. The element $\mu_0$ is the *curvature*. If it vanishes, $\mu_1$ is a differential, and the product $\mu_2$ is associative up to a correction involving $\mu_3$, hence associative in cohomology. If it does not vanish, $\mu_1$ need not have square zero, and its cohomology may not make sense. This is why the curvature has to be removed before one can return to functions.

::: theorem Theorem D (quantization)
Let $\mathsf c$ be a regular infinitesimal 1-shifted coisotropic. There is a curved $A_\infty$-structure $(\mu_k)_{k\ge0}$ on $\mathfrak a_{\mathsf c}[[\epsilon]]$, with multidifferential structure maps, such that
$$\begin{aligned}&\mu_2(a,b)=a\wedge b+O(\epsilon),\\ &\mu_k=O(\epsilon)\ (k\neq2),\qquad \mu_0=O(\epsilon^2),\end{aligned}$$
and whose semiclassical limit is the $P_\infty$-structure of Theorem C:
$$\begin{aligned}&\mu_1=\epsilon\,d_{B_{\mathsf c}}+O(\epsilon^2),\\ &\mu_2(a,b)-(-1)^{\lvert a\rvert\lvert b\rvert}\mu_2(b,a)\\ &\qquad=\epsilon\,\ell_2(a,b)+O(\epsilon^2).\end{aligned}$$
More generally, the graded antisymmetrization of $\mu_k$ is $\pm\epsilon\,\ell_k+O(\epsilon^2)$ for every $k$, with a sign that depends only on $k$. The curved $A_\infty$-isomorphism class is independent of the auxiliary choices.

If $H^2(B_{\mathsf c})=0$, the curvature $\mu_0$ can be removed by a formal change of base point. If also $H^1(B_{\mathsf c})=0$, the resulting degree-zero cohomology can be identified with $C^\infty(N)^{B_{\mathsf c}}[[\epsilon]]$, and its product is a star product deforming the bracket induced by $\ell_2$.
:::

Here $C^\infty(N)^{B_{\mathsf c}}=H^0(B_{\mathsf c})$ is the algebra of functions annihilated by the anchor of $B_{\mathsf c}$. The auxiliary choices are the local models, Poisson transversals, tubular neighbourhoods, connections on normal bundles, and globalization data fixed on $N$. The two cohomological conditions do different jobs. Degree two controls the curvature, and degree one controls the lifting of invariant functions to quantum ones.

For the diagonal both cohomology groups vanish, because $B_{\mathsf c}=0$. The theorem gives a star product on functions of $(q,p)$ that deforms the bracket $\{q,p\}=\tfrac12$. An explicit product of this type is the Moyal product, for which
$$q\star p=qp+\tfrac\epsilon4,\qquad p\star q=qp-\tfrac\epsilon4,$$
so $q\star p-p\star q=\tfrac\epsilon2$. The factor $\tfrac12$ has become a commutation relation. The three examples compare as follows.

| | $p_2=0$ in $\R^4$ | diagonal in $\R^4$ | $x_4=0$ in the torus |
|:--|:--|:--|:--|
| Coisotropic | yes | no | yes |
| $B_{\mathsf c}$ | a line, $dp_2$ | $0$ | a line, $dx_4$ |
| Arrows of $\mathcal C$ | translations in $q_2$ | identities | flow of $v$ |
| Invariant functions | functions of $q_1,p_1$ | functions of $q,p$ | constants |
| $H^1(B_{\mathsf c})$ | $0$ | $0$ | nonzero |
| Star product by Theorem D | yes | yes | hypothesis fails |

In the first and last columns $B_{\mathsf c}$ has rank one, so $H^2(B_{\mathsf c})=0$ automatically. For $p_2=0$, $H^1(B_{\mathsf c})=0$ because every smooth function on $\R^3$ is a derivative with respect to $q_2$.

::: plain What the four theorems say
At each point of a constraint, linear algebra gives a space of infinitesimal motions. Theorem A says that, when these motions can be integrated, the resulting global motions have the expected geometry. Theorem B gives a bracket on the functions that no motion changes. Theorem C puts brackets on the whole equation, and Theorem D makes them quantum. Two cohomology groups computed from the same motions control the return from the quantum version to ordinary functions.
:::

## One Poisson algebra, two homotopy algebras

The bracket of Theorem B does not depend on the presentation of the quotient. One might expect the same from the larger structure of Theorem C. A small example from the paper (Remark 4.19) shows that this fails.

Let $\mathcal G$ be a point, and consider two coisotropics over it. The first is the identity of the point, with $L_1=0$. The second is the *pair groupoid* of the circle, $S^1\times S^1\rightrightarrows S^1$, which has exactly one arrow between any two points. It maps to the point, and we take $L_2=TS^1\oplus0$. The compatibility condition says $t^*L_2=s^*L_2$, and both sides are the full tangent bundle of $S^1\times S^1$ with zero covectors. Moreover
$$B_{\mathsf c_2}=\{((u,0),0): u\in TS^1\}\cong TS^1,$$
which is the Lie algebroid of the pair groupoid, as the definition requires.

The arrows identify all points of the circle, and no point has an arrow to itself other than the identity. The quotient is a point without extra symmetry, and the two groupoids are Morita equivalent. The equivalence respects the Dirac structures, since both pull back to $TS^1\oplus0$.

```tikz Two presentations of the same quotient (a few arrows of the pair groupoid are drawn). Invariant functions are constants on both sides. The complex on the right still sees the loop, because the form $d\theta$ is not the differential of a function on the circle.
\begin{tikzpicture}[>=Stealth,line width=.8pt]
\fill[leaf] (0,0) circle (3pt);
\node at (0,1.6) {\small a point};
\node[align=center] at (0,-1.95) {\small $H^0=\mathbb R$\\ \small $H^1=0$};
\draw[<->] (1.3,0)--node[above,align=center]{\small Morita\\ \small equivalent}(3.6,0);
\begin{scope}[xshift=5.8cm]
\draw[leaf,line width=1.4pt] (0,0) circle (1.1);
\draw[mute,->] (20:1.02)--(110:1.0); \draw[mute,->] (110:1.02)--(250:1.0); \draw[mute,->] (250:1.02)--(20:1.0); \draw[mute,->] (320:1.02)--(160:1.0);
\foreach \a in {20,110,160,250,320} \fill (\a:1.1) circle (1.8pt);
\node at (0,1.6) {\small pair groupoid of $S^1$};
\node[align=center] at (0,-1.95) {\small $H^0=\mathbb R$\\ \small $H^1=\mathbb R$, spanned by $d\theta$};
\end{scope}
\end{tikzpicture}
```

The complexes are
$$\mathfrak a_{\mathsf c_1}=(\R,0),\qquad \mathfrak a_{\mathsf c_2}=(\Omega^\bullet(S^1),d_{\mathrm{dR}}).$$
Their first cohomology groups are $0$ and $\R$, so the two $P_\infty$-algebras are not even quasi-isomorphic. The homotopy algebra remembers the presentation.

Theorem D can be tested here too. Since $\mathfrak a_{\mathsf c_2}$ has no elements of degree two, $\mu_0=0$ automatically. But $H^1(B_{\mathsf c_2})=\R$, so the last part of the theorem does not apply, even though the invariant algebra $\R$ has nothing to deform. The vanishing conditions are sufficient, and the paper does not claim more.

## Why the theorems hold

**Theorem A.** We first show that $B_{\mathsf c}$ is a Lie algebroid. It can be read on the graph $S\subset N\times M$ of $\mathsf c$, inside the product Dirac structure $L_N\times(-L_M)$, where the minus sign changes the sign of covectors. The 3-form of this product is $\mathrm{pr}_N^*\psi-\mathrm{pr}_M^*\phi$, which vanishes on $S$ since $\psi=\mathsf c^*\phi$. This makes $B_{\mathsf c}$ closed under the bracket. For the compatibility condition, the paper first works near the identities. There $L_N$ has a local integration with a 2-form, whose pullback to $\mathcal C$ has the same differential and the same infinitesimal part as $\mathsf c^*\omega$, so the two agree. It remains to reach the distant arrows. The arrows at which the condition holds form a subgroupoid. It contains a neighbourhood of the identities, and $\mathcal C$ is source-connected, so every arrow is a composite of arrows close to identities. Hence the subgroupoid is all of $\mathcal C$.

**Theorem B.** The existence of $v_g$ is linear algebra with Lagrangian subspaces. The Jacobi identity is harder, because the vector fields live on $N$ and the covectors on $M$. When $\mathsf c$ is an inclusion, the sections can be extended to $M$ and a direct computation succeeds (Lemma 3.4). The general case reduces to this one. Replace $\mathsf c$ by $n\mapsto(n,\mathsf c(n))$, which is an inclusion into $N\times M$, and pull $\mathcal G$ back along the projection to $M$. The new coisotropic is Morita equivalent to the old one (Proposition 3.13), and Morita invariance (Theorem 3.7) transports the Jacobi identity.

**Theorem C.** The construction of Cattaneo and Felder needs a coisotropic submanifold of a Poisson manifold. We have a map between twisted Dirac manifolds. The proof converts one into the other in four moves.

```tikz From a regular datum to a homotopy Poisson algebra. The setting becomes more classical at each step, while the Lie algebroid $B_{\mathsf c}$ is unchanged, up to canonical isomorphism, from top to bottom.
\begin{tikzpicture}[box/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=5pt,minimum width=6.2cm},lab/.style={font=\small,align=left,right},>={Stealth[length=5pt]},line width=.6pt]
\node[box,fill=sand] (a) at (0,0) {$\mathsf c\colon(N,L_N)\to(M,L_M)$, twisted Dirac};
\node[box] (b) at (0,-1.7) {$\Delta\cong N$ inside $S_M\times\overline{S_N}$, twisted Poisson};
\node[box] (c) at (0,-3.4) {$\Delta$ pre-Poisson in $(U,\widehat\pi_0)$, Poisson};
\node[box] (d) at (0,-5.1) {$\Delta$ coisotropic in a transversal $\Sigma\subset U$};
\node[box,fill=tint,draw=leaf] (e) at (0,-6.8) {flat $P_\infty$-structure on $\Gamma(\wedge^\bullet B_{\mathsf c}^*)$};
\draw[->] (a)--(b) node[midway,lab,xshift=3pt] {thicken along the kernels, take the graph};
\draw[->] (b)--(c) node[midway,lab,xshift=3pt] {remove the 3-form by a gauge transformation};
\draw[->] (c)--(d) node[midway,lab,xshift=3pt] {Cattaneo-Zambon embedding};
\draw[->] (d)--(e) node[midway,lab,xshift=3pt] {Cattaneo-Felder derived brackets};
\end{tikzpicture}
```

The first move explains the word "regular". If $E=L_M\cap TM$ has constant rank, a neighbourhood $S_M$ of the zero section in $E^*$ carries a twisted Poisson structure that restricts to $L_M$. For $L_M=TM\oplus0$ one has $E=TM$, and the model is $T^*M$ with its canonical symplectic form. The same construction gives $S_N$, and $\overline{S_N}$ is this model with the opposite bivector. The second move uses $\psi=\mathsf c^*\phi$ again. The 3-form on the product vanishes on the graph $\Delta$, so it has a primitive that is zero at the points of $\Delta$, and the corresponding gauge transformation does not disturb $B_{\mathsf c}$. The third move is easy to see for the diagonal in $\R^4$. It is not coisotropic in $\R^4$, but it is coisotropic in itself, and the smaller Poisson manifold is $N$ with $\{q,p\}=\tfrac12$. A Moser argument compares different models.

**Theorem D.** On the coisotropic model, the relative formality theorem of Cattaneo and Felder produces the operations $\mu_k$, which are then transported to $\mathfrak a_{\mathsf c}$.

```tikz The classical row and the quantum row, on the model (left) and on the datum (right). Vertical arrows take the coefficient of $\epsilon$ after antisymmetrization, up to sign.
\begin{tikzcd}[column sep=6.5em,row sep=3em]
{\text{$P_\infty$-algebra of }\Delta\subset\Sigma} \arrow[r,"\text{transport}"] & {(\mathfrak a_{\mathsf c},\ell_k)}\\
{\text{curved $A_\infty$-algebra of }\Delta\subset\Sigma} \arrow[u,"\epsilon\text{-coefficient}"] \arrow[r,"\text{transport}"'] & {(\mathfrak a_{\mathsf c}[[\epsilon]],\mu_k)} \arrow[u,"\epsilon\text{-coefficient}"']
\end{tikzcd}
```

The delicate point is independence of the tubular neighbourhood. Changing it acts by $e^{\mathrm{ad}_X}$ for a formal vector field $X$ that contains no power of $\epsilon$, so the usual approximation by powers of $\epsilon$ does not control the change. The remedy is a second notion of size. Give a fibre coordinate weight $1$ and a fibre derivative weight $-1$, and filter by weight plus twice the power of $\epsilon$. Then $X$ has weight at least $1$. Coisotropy says that the bivector $\pi$ has weight at least $-1$, so $\epsilon\pi$ has filtration degree at least $1$ too, and the standard gauge theory applies.

## How the results fit together

```tikz Dependencies between the main results. An arrow means "is used in". Numbers are those of the paper, and the four main theorems are in green.
\begin{tikzpicture}[every node/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=5pt,text width=3.25cm},main/.style={fill=tint,draw=leaf,line width=1pt},>={Stealth[length=5pt]},line width=.6pt]
\node (l21) at (0,0) {\textbf{Lemmas 2.1, 3.11}\\ transport of\\ admissible vectors};
\node (l34) at (4.6,0) {\textbf{Lemma 3.4}\\ Jacobi identity for inclusions};
\node (p313) at (9.2,0) {\textbf{Prop.\ 3.13}\\ replace the map by its graph};
\node (t37) at (0,-2.4) {\textbf{Theorem 3.7}\\ Morita invariance of the bracket};
\node[main] (B) at (4.6,-2.4) {\textbf{Theorem B}\\ Poisson bracket on invariant functions};
\node[main] (A) at (9.2,-2.4) {\textbf{Theorem 2.3 (A)}\\ $B_{\mathsf c}$ is an algebroid and integrates};
\node (pre) at (0,-4.8) {\textbf{4.5, 4.9, 4.10}\\ $P_\infty$-structure, pre-Poisson case};
\node[main] (C) at (4.6,-4.8) {\textbf{Theorem C}\\ $P_\infty$-structure for regular data};
\node (mod) at (9.2,-4.8) {\textbf{4.11 to 4.14}\\ Poisson models around the graph};
\node (qpre) at (0,-7.2) {\textbf{5.9, 5.11, 5.27}\\ quantization, pre-Poisson case};
\node[main] (D) at (4.6,-7.2) {\textbf{Theorem D}\\ curved $A_\infty$-algebra and star product};
\node (for) at (0,-9.4) {\textbf{Prop.\ 5.8}\\ relative formality (Cattaneo-Felder)};
\draw[->] (l21)--(t37); \draw[->] (l34)--(B); \draw[->] (p313)--(B);
\draw[->] (t37)--(B); \draw[->] (B)--(C); \draw[->] (A)--(C);
\draw[->] (pre)--(C); \draw[->] (mod)--(C); \draw[->] (pre)--(qpre);
\draw[->] (C)--(D); \draw[->] (mod)--(D); \draw[->] (qpre)--(D); \draw[->] (for)--(qpre);
\end{tikzpicture}
```

A vector $v_g$ as in Theorem B is called admissible. Lemma 3.11 carries an admissible vector from one coisotropic to a Morita equivalent one, using the comparison of Dirac structures in Lemma 2.1, and this gives Theorem 3.7. Together with the Jacobi identity for inclusions and the passage to the graph, it yields Theorem B.

Theorem C uses only the first half of Theorem 2.3, namely that $B_{\mathsf c}$ is a Lie algebroid. No integrability is needed to define the brackets $\ell_k$. The integrated picture returns in the last sentence of Theorem C, where $\ell_2$ is compared with Theorem B through the pre-Poisson computation of Proposition 4.10.

The left column is the same argument for pre-Poisson submanifolds, first classical, then quantum. Theorem D is the quantum pre-Poisson case applied to the graph $\Delta$, with the local models used a second time to compare choices. Theorem C enters as the semiclassical limit.

## What it is useful for, and where it stops

The first use is reduction. Quasi-symplectic groupoids cover ordinary, Poisson-Lie and group-valued moment maps. Hamiltonian reduction, reduction along a submanifold (Crooks and Mayrand) and reduction of strong Dirac maps (Bălibanu and Mayrand) all lead to 1-shifted coisotropics over a point, under the regularity hypotheses recalled in the paper. For those, the regularity condition is automatic. Theorems C and D then supply a homotopy Poisson algebra and a curved quantization of the reduction data, even if the reduced space is singular. In a given case one can compute $H^1(B_{\mathsf c})$ and $H^2(B_{\mathsf c})$, and if both vanish the invariant functions have a star product.

A second use is explicit geometry. The follow-up paper on [curves in Radko surfaces](curves-radko-surfaces.html) works on Poisson surfaces, where every curve is coisotropic, and asks what the brackets and the subgroupoids remember about a curve.

Some limits are stated in the text. The local models are built under the regularity hypothesis, so Theorems C and D do not cover kernels of varying rank. The $P_\infty$-algebra is not a Morita invariant, by the example of the circle. Finally, Remark 3.16 notes that the functoriality of Theorem B could be formalized on a genuine category through the Wehrheim-Woodward construction, and leaves this aside.

## References

- Y. Ait Mohamed, M. Mayrand, *Integration and quantization of 1-shifted coisotropics*, [arXiv:2610.10151](https://arxiv.org/abs/2610.10151) (2026).
- M. Mayrand, *Shifted coisotropic structures for differentiable stacks*, Adv. Math. 475 (2025), 110345.
- A. S. Cattaneo, *On the integration of Poisson manifolds, Lie algebroids, and coisotropic submanifolds*, Lett. Math. Phys. 67 (2004), 33-48.
- A. S. Cattaneo, G. Felder, *Relative formality theorem and quantisation of coisotropic submanifolds*, Adv. Math. 208 (2007), 521-548.
- A. S. Cattaneo, F. Schätz, *Equivalences of higher derived brackets*, J. Pure Appl. Algebra 212 (2008), 2450-2460.
- A. S. Cattaneo, M. Zambon, *Coisotropic embeddings in Poisson manifolds*, Trans. Amer. Math. Soc. 361 (2009), 3721-3746.
- Y.-G. Oh, J.-S. Park, *Deformations of coisotropic submanifolds and strong homotopy Lie algebroids*, Invent. Math. 161 (2005), 287-360.
- T. Voronov, *Higher derived brackets and homotopy algebras*, J. Pure Appl. Algebra 202 (2005), 133-153.
- J. P. Pridham, *Quantisation of derived Poisson structures*, Geom. Topol. 29 (2025), 3717-3771.
- P. Crooks, M. Mayrand, *Symplectic reduction along a submanifold*, Compos. Math. 158 (2022), 1878-1934.
- V. Melani, P. Safronov, *Derived coisotropic structures II: stacks and quantization*, Selecta Math. 24 (2018), 3119-3173.
