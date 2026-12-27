---
title: Generalized homogeneous derivations on graded rings
authors: Yassine Ait Mohamed | Sidi Mohamed Ben Abdellah University, Fez
ref: To appear in Siberian Mathematical Journal, arXiv:2412.17187
---
=== left

## The setting

A **generalized derivation** of a ring $R$ is an additive map $F$ with a derivation $d$ such that
$$F(xy)=F(x)\,y+x\,d(y).$$
Derivations ($F=d$) and left multiplications ($d=0$) are the basic cases. If $R$ has an identity, $F(y)=F(1)y+d(y)$.

Let $R$ be graded by a group $\Gamma$. The pair $(F,d)$ is **homogeneous** if $F$ and $d$ send homogeneous elements to homogeneous elements. It is **gr-generalized** if they preserve every component $R_\tau$.

## The identity component is not enough

Let $A=\mathbb C[t]$ and grade $M_2(A)$ by $\Z/2$, with diagonal matrices in degree $0$. The derivation
$$(f,g)\mapsto(f',0)$$
of the degree $0$ part has no gr-generalized extension. The entry $e_{12}$ links the two diagonal entries, and computing $d(t\,e_{12})$ in two ways gives
$$(1+tp)\,e_{12}\quad\text{and}\quad tp\,e_{12}.$$

=== stage

::: question
Two derivations send homogeneous elements to homogeneous elements. Does their sum?
:::

```tikz 42
\begin{tikzpicture}[>=Stealth,line width=.9pt]
\draw[dust,line width=.5pt,densely dashed] (-1,1.1)--(5.4,1.1) node[right]{degree $2$}; \draw[dust,line width=.5pt,densely dashed] (-1,-1.1)--(5.4,-1.1) node[right]{degree $1$};
\node[fill=board] (s) at (0,1.1) {\large $t_1t_2$};
\node[fill=board,text=ochre] (u) at (4.2,1.1) {\large $t_2t_3$}; \node[fill=board,text=ochre] (l) at (4.2,-1.1) {\large $t_1$};
\draw[->,ochre] (s)--node[above]{$t_3\,\partial/\partial t_1$}(u); \draw[->,ochre] (s)--node[below left]{$\partial/\partial t_2$}(l);
\end{tikzpicture}
```

$$\Bigl(t_3\frac{\partial}{\partial t_1}+\frac{\partial}{\partial t_2}\Bigr)(t_1t_2)=t_2t_3+t_1$$

On $\mathbb C[t_1,t_2,t_3]$ each derivation moves degrees by a fixed amount, but the two amounts differ.

=== below

::: answer
No. Asking the maps to preserve each degree restores the algebra.
:::

:::: pair
::: no Homogeneous only
Neither sums nor coordinatewise maps on products stay in the class. Commutativity theorems still hold over gr-prime rings.
:::
::: yes Degree preserving
These pairs form a module over $Z(R)\cap R_e$ and a Lie ring. The rings that carry them have finite products.
:::
::::

=== right

## Main results

$R$ is *gr-prime* if $aRb=0$ with $a,b$ homogeneous forces $a=0$ or $b=0$. Here $\Gamma$ is abelian.

::: result Decomposition
If $R$ is gr-prime, every gr-generalized derivation is uniquely $F=d+H$, with $d$ a derivation, $H(xy)=H(x)y$, and both preserving degrees.
:::

::: result Composition
Let $R$ be gr-prime with $\operatorname{char}R\neq2$. If $d_1,d_2$ are nonzero homogeneous derivations and $d_1d_2(x)\in Z(R)$ for all $x$, then $R$ is commutative.
:::

::: result Identities on an ideal
Let $R$ be gr-prime and $\mathfrak a\neq0$ a graded ideal. If $F(xy)\pm xy$ or $F_1(x)F_2(y)\pm xy$ is central for all $x,y\in\mathfrak a$ and one sign, and the associated derivations are nonzero, then $R$ is commutative.
:::

::: result No splitting between degrees
If additive maps $c_x$ on a graded subgroup $S$ satisfy $c_x(z)\,R\,\mathfrak a\,d(z)=0$ for all $z\in S$, then all $c_x$ vanish on $S$, or $d$ does.
:::
