---
title: Graded differential polynomial rings
authors: Yassine Ait Mohamed | Université de Sherbrooke
ref: Mathematische Nachrichten (2026), doi:10.1002/mana.70286
---
=== left

## The setting

Let $\delta$ be a derivation of a ring $R$. In $R[t;\delta]$ the variable differentiates the coefficients:
$$tx=xt+\delta(x).$$
For $R=k[x]$ and $\delta=d/dx$ this is the Weyl algebra.

Let $R$ be graded by a group $\Gamma$, possibly nonabelian. We want a grading of $R[t;\delta]$ that extends it, with $t$ homogeneous of some degree $\gamma$.

## What must agree

```tikz 21
\begin{tikzcd}[column sep=3.4em,row sep=2em,arrows={line width=.7pt}]
 & S_{\gamma\tau} \\
R_\tau \arrow[ur,leaf,"t\,\cdot"]\arrow[r,leaf,"\cdot\, t"]\arrow[dr,leaf,"\delta"'] & S_{\tau\gamma} \arrow[u,dashed,no head,rust,"\text{equal?}"'] \\
 & R_{\tau\gamma} \arrow[u,hook]
\end{tikzcd}
```

Here $S=R[t;\delta]$. The terms $tx$ and $xt$ lie in one component only if $\gamma\tau=\tau\gamma$, and $\delta$ must shift every degree by $\gamma$.

=== stage

::: question
Which degree can the variable have in $R[t;\delta]$?
:::

```tikz 40
\begin{tikzpicture}[line width=.8pt,>=Stealth]
\draw[->] (-.4,0)--(5.5,0) node[right]{$a$}; \draw[->] (0,-.4)--(0,3.9) node[above]{$i$};
\draw[ochre,densely dashed] (0,2)--(1.4,3.4) node[above right=-2pt]{$-2$};
\draw[ochre,densely dashed] (0,1)--(2.4,3.4) node[above right=-2pt]{$-1$};
\draw[ochre,line width=1.6pt] (0,0)--(3.4,3.4) node[above right=-2pt]{$0$};
\draw[ochre,densely dashed] (1,0)--(4.4,3.4) node[above right=-2pt]{$1$};
\draw[ochre,densely dashed] (2,0)--(4.6,2.6) node[above right=-2pt]{$2$};
\foreach \a in {0,...,4} \foreach \i in {0,...,3} \fill (\a,\i) circle (2.4pt);
\node[below] at (1,-.05) {$x$}; \node[left] at (-.08,1) {$t$};
\end{tikzpicture}
```

Weyl algebra: the monomials $x^at^i$. Since $d/dx$ lowers degrees by one, $t$ has degree $-1$, and each line carries *one component, of degree $a-i$*.

=== below

::: answer
The degree $\gamma$ by which $\delta$ shifts all components, provided that $\gamma$ commutes with the degrees that occur in $R$.
:::

:::: pair
::: no No common shift
On upper triangular matrices graded by $\Z/2$, the derivation $\begin{pmatrix}a&b\\0&c\end{pmatrix}\mapsto(a+b-c)\,e_{12}$ sends degrees $0$ and $1$ to $1$. No degree works.
:::
::: yes Centrality is not needed
For $\Gamma=D_\infty$ and $R=M_2(\mathbb F)[x^{\pm1}]$ with $\deg x=a$, the derivation $d/dx$ puts $t$ in the noncentral degree $a^{-1}$.
:::
::::

=== right

## Main results

::: result Existence and uniqueness
For a homogeneous derivation $\delta$, a good grading with $\deg t=\gamma$ exists if and only if $\gamma$ centralizes the support of $R$ and $\delta(R_\tau)\subseteq R_{\tau\gamma}$ for all $\tau$. It is
$$R[t;\delta]_\tau=\textstyle\bigoplus_{i\geq0}R_{\tau\gamma^{-i}}\,t^i .$$
:::

::: result Graded Jordan criterion
If $\operatorname{char}R=0$, then $R[t;\delta]$ is gr-simple if and only if $R$ has no nontrivial $\delta$-stable graded ideal and $\delta$ is not of the form $x\mapsto rx-xr$ with $r\in R_\gamma$.
:::

::: result Any characteristic
If the centre is a graded subring, the second condition becomes: every nonzero homogeneous central element is invertible.
:::

::: result Prime and Noetherian
$R[t;\delta]$ is gr-prime if and only if $R$ is $\delta$-gr-prime. If $R$ is gr-Noetherian on one side, so is $R[t;\delta]$.
:::

::: result Morita invariance
For $\Gamma$ abelian, gr-simplicity and gr-primality pass to homogeneously graded equivalent rings.
:::
