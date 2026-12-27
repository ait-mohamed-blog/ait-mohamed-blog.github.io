---
title: Section ideals and ramification of Ore extensions
authors: Yassine Ait Mohamed | Université de Sherbrooke
ref: arXiv:2612.13493
---
=== left

## The setting

Let $R$ be a commutative ring and $A=R[t;\sigma,\delta]$, with
$$tr=\sigma(r)\,t+\delta(r).$$

If the elements $r-\sigma(r)$ generate an ideal containing a non-zero-divisor, there is a fraction $u$ with $\delta=u(\mathrm{id}-\sigma)$. Then $s=t-u$ satisfies $sr=\sigma(r)s$, but $s$ need not lie in $A$.

## The section ideal

$J_\delta$ is what $s$ leaves inside $A$: the kernel of the map $A\to Q(R)$ sending $t$ to $u$.

```tikz 24.8
\begin{tikzcd}[column sep=2.7em,row sep=2.2em,arrows={line width=.7pt}]
|[text=rust]| J_\delta \arrow[r,hook]\arrow[d,hook] & A \arrow[r,two heads,"t\mapsto u"]\arrow[d,hook] & R[u]\arrow[d,hook]\\
sQ[s;\sigma] \arrow[r,hook] & Q[s;\sigma] \arrow[r,two heads,"s\mapsto 0"'] & Q
\end{tikzcd}
```

Here $Q=Q(R)$. Over a domain, $u$ is a rational section of the trivial line bundle, and $R[u]$ is the coordinate ring of the closure of its graph.

## Without fractions

$J_\delta$ is the unique ideal $P$ of $A$ such that $A/P$ is commutative, $P\cap R=0$, and non-zero-divisors of $R$ stay non-zero-divisors on $A/P$.

=== stage

::: question
In $tx-q\,xt=q-1$, the variable $s=t+x^{-1}$ would be simpler, but $x^{-1}$ is missing. What does $s$ leave in the algebra?
:::

$$w=xs=1+xt,\qquad wx=q\,xw,\qquad tw=q\,wt$$

```tikz 45
\begin{tikzpicture}[line cap=round,line width=.8pt]
\draw[-{Stealth[length=6pt]}] (-3.7,0)--(3.9,0) node[right]{\large $U=x^\ell$};
\draw[-{Stealth[length=6pt]}] (0,-2.3)--(0,2.4) node[above]{\large $V=t^\ell$};
\draw[ochre,line width=2.4pt,domain=.48:3.4,samples=60,smooth] plot (\x,{-1/\x});
\draw[ochre,line width=2.4pt,domain=-3.4:-.48,samples=60,smooth] plot (\x,{-1/\x});
\node[right] at (.7,1.35) {one simple module, of dimension $\ell$};
\node[right,ochre] at (1.15,-1.6) {$1+UV=0$};
\end{tikzpicture}
```

The centre when $q$ is a primitive $\ell$-th root of unity, for $\ell$ odd.

=== below

::: answer
A normal element $w$. At a root of unity, $w^\ell=1+UV$ vanishes exactly where the algebra stops being Azumaya.
:::

:::: pair
::: yes Off the curve
One simple module over each point, of dimension $\ell$. The Poisson bracket on the centre is nondegenerate.
:::
::: no On the curve
$\ell$ simple modules over each point, all of dimension $1$. The Poisson bracket vanishes.
:::
::::

=== right

## Main results

::: result Section ideals
If $R$ is a Krull domain and $\sigma\neq\mathrm{id}$, then $J_\delta$ is principal if and only if the polar divisor of $u$ has trivial class in $\mathrm{Cl}(R)$.
:::

::: result Quantized Weyl algebras
For $n$ pairs $(x_i,t_i)$ at a primitive $\ell$-th root of unity, the Azumaya locus is the complement of $H_1\cdots H_n=0$, with $H_i=w_i^\ell$. Over a domain, with nonzero parameters $h_i$, the generic algebra is a division algebra of index $\ell^n$. Its residue along each $H_i=0$ has order $\ell$.
:::

::: result Two residues
For $B$ smooth and integral and the $h_i$ units, the logarithmic residue of the symplectic form is $-\theta^{-1}d\log r_i$, and the class of the same $r_i$ modulo $\ell$-th powers is the Brauer residue.
:::

::: result Simple modules
The dimension and the number of simple modules over a point come from an integer matrix. The rank of the Poisson bracket does not determine them.
:::
