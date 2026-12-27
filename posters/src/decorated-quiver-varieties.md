---
title: Integrability and quantization of decorated quiver varieties
authors: Yassine Ait Mohamed | Université de Sherbrooke
ref: arXiv:2612.27025
---
=== left

## The setting

A quiver variety is symplectic. When the level of the moment map $\mu$ varies, the varieties form a family that is only **Poisson**.

A **decoration** $N$ is an invariant submanifold $N^0$ of the space of levels. It defines
$$\mathcal M_\theta(v,N)=\mu^{-1}(N^0)^{\theta\text{-s}}/PG_v .$$

A Poisson manifold is **integrable** if it is the space of units of a symplectic groupoid.

## A one-parameter family

```tikz 15
\begin{tikzpicture}[>=Stealth,line width=.7pt,v/.style={circle,draw,inner sep=2.5pt,font=\small}]
\node[v] (0) at (90:1.5) {$0$}; \node[v] (1) at (210:1.5) {$1$}; \node[v] (2) at (330:1.5) {$2$};
\foreach \a/\b in {0/1,1/0,1/2,2/1,2/0,0/2} \draw[->,leaf] (\a) to[bend right=14] (\b);
\node[above=2pt] at (0.north) {\small $-(1+a)t$}; \node[below=2pt] at (1.south) {\small $t$}; \node[below=2pt] at (2.south) {\small $at$};
\end{tikzpicture}
```

Dimension one at each vertex, levels as shown, $t\neq0$ and $a\neq0,-1$. The family is
$$X_a:\ xy=z(z-t)\bigl(z-(1+a)t\bigr).$$

=== stage

::: question
The equation of $X_a$ is polynomial in $a$. For which $a$ is the family integrable?
:::

```tikz 42
\begin{tikzpicture}[line width=.8pt]
\coordinate (O) at (0,0); \coordinate (T) at (2.4,0); \coordinate (S) at (5.8,0);
\draw[ochre] (1.2,0) ellipse (1.2 and .42); \draw[ochre] (4.1,0) ellipse (1.7 and .42);
\draw[ochre,densely dashed,line width=.5pt] (0,0) arc(180:0:1.2 and .13); \draw[ochre,densely dashed,line width=.5pt] (2.4,0) arc(180:0:1.7 and .13);
\foreach \p in {O,T,S} \fill (\p) circle (2.4pt);
\node[left=2pt] at (O) {$0$}; \node[below=6pt] at (T) {$t$}; \node[right=2pt] at (S) {$(1+a)t$};
\node at (1.2,-.8) {\small period $-2\pi i\,t$}; \node at (4.3,-.8) {\small period $-2\pi i\,at$};
\end{tikzpicture}
```

Two spheres generate the homology of each symplectic leaf. Their periods change with $t$ at rates that generate the group *$\Z+a\Z$*.

```tikz 48
\begin{tikzpicture}[line width=.7pt]
\begin{scope}
\draw[dust,line width=.4pt] (-1.6,0)--(1.6,0);
\foreach \k in {-4,...,4} \fill (.37*\k,0) circle (1.9pt);
\node at (0,-1.6) {\large $a=\frac23$: discrete};
\end{scope}
\begin{scope}[xshift=4.6cm]
\foreach \k in {-3,...,3} \foreach \l in {-2,...,2} \fill (.45*\k,.45*\l) circle (1.9pt);
\node at (0,-1.6) {\large $a=i$: a lattice};
\end{scope}
\begin{scope}[xshift=9.2cm]
\draw[ochre,line width=3.4pt] (-1.6,0)--(1.6,0);
\node[ochre] at (0,-1.6) {\large $a=\sqrt2$: dense in a line};
\end{scope}
\end{tikzpicture}
```

=== below

::: answer
$X_a$ is integrable if and only if $a$ is rational or nonreal.
:::

:::: pair
::: yes When it is
$\Z+a\Z$ is discrete. For $a=i$ the isotropy groups of the groupoid are elliptic curves.
:::
::: no When it is not
$X_{\sqrt2}$ has no symplectic groupoid, but its underlying real Poisson structure still has a star product.
:::
::::

=== right

## Main results

::: result Construction
$\mathcal M_\theta(v,N)$ is a holomorphic Poisson manifold of dimension $2p(v)+\dim N^0$. It is the reduced space of an intersection of a 1-shifted coisotropic with a 1-shifted Lagrangian.
:::

::: result Integrability of central families
Let $L$ be open in an affine space of central levels, with direction $\vec L$, and let all $v_i>0$. The family over $L$ is integrable if and only if the periods of spheres, restricted to $\vec L$, form a discrete group at every point.
:::

::: result Kleinian families
For $\Gamma\subset SL_2(\mathbb C)$ finite, dimension vector $\delta$ and generic $\theta$, the criterion is that the root lattice $Q_{\mathrm{fin}}$ restricts to a discrete group on $\vec L$.
:::

::: result Quantization
The underlying real Poisson manifold of every $\mathcal M_\theta(v,N)$ carries a star product, obtained by first dividing by the centre of the gauge group. Integrability is not needed.
:::
