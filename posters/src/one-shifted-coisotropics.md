---
title: Integration and quantization of 1-shifted coisotropics
authors: Yassine Ait Mohamed | Université de Sherbrooke; Maxence Mayrand | Université de Sherbrooke
ref: arXiv:2610.10151
---
=== left

## The setting

A coisotropic submanifold $N$ of a Poisson manifold has two lives. It integrates to a Lagrangian subgroupoid (Cattaneo), and it carries a homotopy Poisson algebra that can be quantized (Cattaneo–Felder).

Moment maps, their group-valued versions and reduction along submanifolds need more general maps $\mathsf c\colon N\to M$.

## The datum

An **infinitesimal 1-shifted coisotropic** is a map between twisted Dirac manifolds $(N,L_N)$ and $(M,L_M)$ that pulls back the background 3-form, and for which
$$B_{\mathsf c}=\left\{\begin{aligned}&((u,\alpha),(v,\beta))\in L_N\times L_M:\\&\mathsf c_*u=v,\ \alpha=\mathsf c^*\beta\end{aligned}\right\}$$
has constant rank. It is **regular** if $L_N\cap TN$ and $L_M\cap TM$ also have constant rank.

If $N$ is coisotropic in a Poisson manifold, $B_{\mathsf c}$ is its conormal bundle.

=== stage

::: question
Integration and quantization look like two different constructions. Do they come from one object?
:::

```tikz 50
\begin{tikzpicture}[>={Stealth[length=6pt]},line width=.8pt,b/.style={draw,rounded corners=2pt,align=center,inner sep=7pt}]
\node[b,ochre,line width=1.3pt] (B) at (0,0) {\large Lie algebroid $B_{\mathsf c}$};
\node[b] (G) at (-4.6,-2.5) {1-shifted coisotropic\\ $\mathcal C\to\mathcal G$, $L_N$};
\node[b] (P) at (4.6,-2.5) {homotopy Poisson algebra\\ $\Gamma(\wedge^\bullet B_{\mathsf c}^*)$, $\ell_k$};
\node[b] (I) at (-4.6,-5.2) {Poisson algebra\\ $C^\infty(N)^{\mathcal C}$};
\node[b] (Q) at (4.6,-5.2) {curved $A_\infty$-algebra\\ $\Gamma(\wedge^\bullet B_{\mathsf c}^*)[[\epsilon]]$, $\mu_k$};
\draw[->,ochre] (B)-|(G) node[pos=.25,above]{integrate}; \draw[->,ochre] (B)-|(P) node[pos=.3,above]{\ \ derived brackets};
\draw[->] (G)--(I) node[midway,left]{invariant functions}; \draw[->] (P)--(Q) node[midway,right]{quantize};
\draw[->,densely dashed] (P)--(I) node[midway,above,sloped]{$H^0$, bracket $\ell_2$};
\end{tikzpicture}
```

=== below

::: answer
Yes: the Lie algebroid $B_{\mathsf c}$ integrates to the groupoid and carries the brackets.
:::

:::: pair
::: yes A bracket found by hand
The diagonal plane $q_1=q_2$, $p_1=p_2$ in $\R^4$ is not coisotropic. It is a 1-shifted coisotropic, and the bracket is $\{q,p\}=\frac12$.
:::
::: no What invariants forget
On a 3-torus foliated by dense lines, the invariant functions are the constants. The complex still has a nonzero $H^1$.
:::
::::

=== right

## Main results

::: result A. Integration
If $(M,L_M)$ integrates to a quasi-symplectic groupoid $\mathcal G$ and $B_{\mathsf c}$ to a source-simply-connected groupoid $\mathcal C$, then $L_N$ is a 1-shifted coisotropic structure on $\mathcal C\to\mathcal G$.
:::

::: result B. Invariant functions
For every 1-shifted coisotropic, $C^\infty(N)^{\mathcal C}$ carries a natural Poisson bracket. It is invariant under coisotropic Morita equivalence.
:::

::: result C. Homotopy Poisson structure
A regular datum determines a flat $P_\infty$-structure $(\ell_k)$ with $\ell_1=d_{B_{\mathsf c}}$, unique up to $L_\infty$-isomorphism. If $\mathcal C$ is source-connected, $\ell_2$ induces the bracket of B on $H^0$.
:::

::: result D. Quantization
A regular datum has a curved $A_\infty$-quantization, unique up to isomorphism. If $H^2(B_{\mathsf c})=0$, the curvature can be removed. If also $H^1(B_{\mathsf c})=0$, one obtains a star product on the invariant functions.
:::
