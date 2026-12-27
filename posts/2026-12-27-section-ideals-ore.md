---
title: The trace left by a forbidden change of variable
date: 2026-12-27
order: 3
category: Papers explained
papertitle: Section ideals and ramification of Ore extensions
paper: 2612.13493
status: Submitted
tags: Ore extensions, noncommutative algebra, Azumaya algebras, Poisson geometry
summary: A change of variable that needs a division leaves an ideal behind, and for quantized Weyl algebras this ideal finds the points where the algebra degenerates.
---

Take the polynomial $x^2+x+1$ with integer coefficients. To complete the square one uses the variable $y=x+\tfrac12$, which is forbidden over $\Z$ because of the fraction. Clear the denominator, and $2y=2x+1$ is allowed. Its square is
$$(2x+1)^2=4\,(x^2+x+1)-3 .$$
The number $-3$ is the discriminant, and $3$ is the only prime modulo which $x^2+x+1$ has a double root. So the forbidden substitution has left an element in $\Z[x]$, and this element finds the one prime where the polynomial degenerates.

The paper explained here does the same with two variables that do not commute. The relation is $tx-q\,xt=q-1$, where $q$ is a number different from $0$ and $1$. The substitution $s=t+x^{-1}$ would turn it into the simpler relation $sx=q\,xs$, but $x$ has no inverse in the algebra. Clear the denominator, and $w=xs=1+xt$ is allowed. When $q^\ell=1$, a power of $w$ commutes with everything, and it finds the points where the algebra degenerates.

What does a forbidden substitution leave behind in general? The answer of the paper is an ideal, which it describes without any fraction. The paper decides when one element generates this ideal, and which information on the algebra it contains.

<!--more-->

## The problem in simple words

A change of variable can make a formula much simpler. Completing the square is an example that everyone has seen. Sometimes the new variable contains a fraction, and the ring in which we work does not contain this fraction. The change of variable is then not allowed.

We may still multiply the new variable by the denominator. The result belongs to the ring, although it does not simplify the formula as much. The paper explains that it carries precise information. In the example of the integers, it finds the prime $3$. In the noncommutative example, it finds the points of a plane where the algebra changes its nature.

The collection of all the elements obtained in this way is an ideal, called the section ideal. We define it, we ask how many generators it needs, and we then follow one family of algebras in which its generator has a second meaning. For $\ell=2$ all the computations are done with $2\times2$ matrices.

## Two substitutions with a denominator

```tikz Read each column from top to bottom. In red-brown, the step that needs a division. In green, what remains of it when the denominator is cleared. On the right, $q$ is a primitive $\ell$-th root of unity with $\ell$ odd, $U=x^\ell$ and $V=t^\ell$.
\begin{tikzpicture}[line width=.6pt,>={Stealth[length=5pt]},
 b/.style={draw,rounded corners=2pt,font=\small,inner sep=5pt,minimum width=4.4cm,minimum height=.75cm,align=center},
 m/.style={font=\small,text=mute,align=center}]
\node[font=\small\bfseries] at (0,1) {integers};
\node[font=\small\bfseries] at (7.6,1) {two variables, $xt\neq tx$};
\node[b] (a1) at (0,0) {$x^2+x+1$};
\node[b] (b1) at (7.6,0) {$tx-q\,xt=q-1$};
\node[b,draw=rust,fill=sand] (a2) at (0,-1.4) {$y=x+\frac12$};
\node[b,draw=rust,fill=sand] (b2) at (7.6,-1.4) {$s=t+x^{-1}$};
\node[b,draw=leaf,fill=tint] (a3) at (0,-2.8) {$2y=2x+1$};
\node[b,draw=leaf,fill=tint] (b3) at (7.6,-2.8) {$w=xs=1+xt$};
\node[b] (a4) at (0,-4.2) {$(2x+1)^2\equiv-3$};
\node[b] (b4) at (7.6,-4.2) {$w^\ell=1+x^\ell t^\ell$};
\node[b] (a5) at (0,-5.6) {the prime $3$};
\node[b] (b5) at (7.6,-5.6) {the curve $1+UV=0$};
\foreach \c in {a,b} {\draw[->] (\c1)--(\c2);\draw[->] (\c2)--(\c3);\draw[->] (\c3)--(\c4);\draw[->] (\c4)--(\c5);}
\node[m] at (3.8,0) {the object}; \node[m] at (3.8,-1.4) {forbidden}; \node[m] at (3.8,-2.8) {allowed};
\node[m] at (3.8,-4.2) {a power of it}; \node[m] at (3.8,-5.6) {what it finds};
\end{tikzpicture}
```

The congruence on the left is modulo $x^2+x+1$. The right-hand column has a concrete model. Let $x$ and $t$ act on polynomials $f(x)$, the first by multiplication by $x$ and the second by
$$(tf)(x)=\frac{f(qx)-f(x)}{x}.$$
The division is legitimate, since $f(qx)-f(x)$ has no constant term. One computes $t(xf)=q f(qx)-f(x)$ and $q\,x(tf)=q f(qx)-q f(x)$, and the difference is $(q-1)f$. So the relation $tx-q\,xt=q-1$ holds. In this model $w=1+xt$ is the dilation $f(x)\mapsto f(qx)$. It sends polynomials to polynomials. The operator $s=x^{-1}w$ does not, because it divides $f(qx)$ by $x$.

The dilation explains two relations that will be used all the time,
$$wx=q\,xw,\qquad tw=q\,wt .$$
The operator model makes them visible. If we multiply $f$ by $x$ and then dilate, the factor $x$ becomes $qx$. If we dilate first and multiply afterwards, it stays $x$. The two results differ by the factor $q$, which is the relation $wx=q\,xw$. They also follow from the defining relation, for instance
$$wx=x+x(tx)=x+x(q\,xt+q-1)=q\,x(1+xt).$$
An element like $w$, with $wA=Aw$, is called **normal**. It does not commute with the algebra, but its left multiples and its right multiples are the same.

## Where the question comes from

Ore introduced noncommutative polynomials in one variable in 1933. A first question about such a ring is whether it is **simple**, that is, whether it has no two-sided ideal except $0$ and itself. Öinert, Richter and Silvestrov proved a non-simplicity theorem in 2013. Behind it is the argument above: a substitution with denominators gives an ideal over the fraction field, and intersecting with the original ring gives a proper nonzero ideal.

The argument proves that the ideal exists and says little more. It does not tell how to recognize the ideal without fractions, how many generators it needs, or what it has to do with the centre of the ring, although the example of $w$ suggests a link. These are the questions of the paper.

Two older subjects meet here. On the commutative side, the polynomial relations satisfied by a fraction over a noetherian domain were studied by Oda and Yoshida (1988), then by Oda, Sato and Yoshida (1993), under the name of anti-integral elements. For factorial $\mathbb C$-algebras, Hartwig, Larsson and Silvestrov (2006) described all the twisted derivations defined below by one fraction.

On the noncommutative side, there is the theory of quantum algebras at roots of unity. Such an algebra is often finite over its centre, and the deformation in $q$ puts a Poisson bracket on the centre, a construction found in work of Hayashi (1988) and of De Concini and Kac (1990). Brown and Gordon (2003) formalized this situation. Quantized Weyl algebras, of which our example is the smallest, are the standard test case. Their centres and discriminants were computed by Chan, Young and Zhang (2016) and by Levitt and Yakimov (2018), and the points where they degenerate by Brown and Yakimov (2018) and by Bera and Mukherjee (2023). Several cases of the results below were therefore known, in particular over an algebraically closed field with nonzero constant parameters. The paper works over an arbitrary commutative base. It computes an invariant called the Brauer class, with its residues, for any number of pairs of variables, and compares these residues with those of the Poisson structure.

## Polynomials whose variable does not commute with the coefficients

Let $R$ be a commutative ring. We want polynomials $\sum a_it^i$ with coefficients in $R$, added as usual, in which moving $t$ past a coefficient has a cost. The cost is a rule of the form
$$tr=\sigma(r)\,t+\delta(r)\qquad(r\in R).$$
Associativity decides what $\sigma$ and $\delta$ can be. Computing $t(ab)=(ta)b$ in two ways gives $\sigma(ab)=\sigma(a)\sigma(b)$ and $\delta(ab)=\sigma(a)\delta(b)+\delta(a)b$.

::: definition Ore extension
Let $\sigma$ be an automorphism of $R$. A **$\sigma$-derivation** is an additive map $\delta\colon R\to R$ with $\delta(ab)=\sigma(a)\delta(b)+\delta(a)b$. The **Ore extension** $A=R[t;\sigma,\delta]$ is the ring of polynomials $\sum a_it^i$ with $a_i\in R$ and the rule $tr=\sigma(r)t+\delta(r)$.
:::

For $\sigma=\mathrm{id}$ this is the Leibniz rule. In the running example $R=k[x]$ for a field $k$, $\sigma(x)=qx$ and $\delta(x)=q-1$. Then $\delta(x^n)=(q^n-1)x^{n-1}$, a $q$-analogue of the derivative.

A twisted derivation is much more rigid than an ordinary one. Since $R$ is commutative, $\delta(ab)=\delta(ba)$. Expanding both sides gives
$$\delta(a)\,\bigl(b-\sigma(b)\bigr)=\delta(b)\,\bigl(a-\sigma(a)\bigr).$$
Suppose that $R$ is a domain and $\sigma\neq\mathrm{id}$. Then the fraction $u=\delta(a)/(a-\sigma(a))$ is the same for every $a$ with $\sigma(a)\neq a$. The single fraction $u$ determines $\delta$, by the formula $\delta=u(\mathrm{id}-\sigma)$. In the example,
$$u=\frac{q-1}{x-qx}=-\frac1x .$$

We can check the formula $\delta=u(\mathrm{id}-\sigma)$ on $x^2$. We have $x^2-\sigma(x^2)=(1-q^2)\,x^2$, and multiplying by $-1/x$ gives $(q^2-1)\,x$. This is the value of $\delta(x^2)$ found above.

Now put $s=t-u$. Then
$$sr=\sigma(r)\,t+\delta(r)-ur=\sigma(r)\,t-u\,\sigma(r)=\sigma(r)\,s,$$
because $\delta(r)-ur=-u\,\sigma(r)$. The term $\delta$ has disappeared. This is the forbidden substitution, forbidden exactly when $u$ is not in $R$.

## The section ideal

In this section, we define the ideal left by the forbidden substitution and compute it in the running example.

Setting $s=0$ means replacing $t$ by $u$. This is compatible with the rule of the Ore extension: in the example, $t=-x^{-1}$ gives $tx-q\,xt=-1+q$, as required. So there is a ring homomorphism from $A$ to the fractions, and its kernel lives in $A$, with no denominator.

The paper does this when $R$ has zero-divisors too. Let $I_\sigma$ be the ideal of $R$ generated by all $r-\sigma(r)$, the **fixed ideal** of $\sigma$. Assume that it contains a **regular** element, that is, a non-zero-divisor. Over a domain this only says $\sigma\neq\mathrm{id}$. Then $\delta=u(\mathrm{id}-\sigma)$ for a unique $u$ in $Q(R)$, the ring of fractions whose denominators are regular elements.

::: definition Section ideal
The section ideal $J_\delta$ is the kernel of the ring homomorphism $\varepsilon\colon A\to Q(R)$ that is the identity on $R$ and sends $t$ to $u$.
:::

```tikz The section ideal is what remains in $A$ of the ideal generated by $s=t-u$. The bottom row allows denominators, the top row does not. Here $Q=Q(R)$.
\begin{tikzcd}[column sep=huge,row sep=large,every label/.append style={font=\small}]
|[leaf]| J_\delta \arrow[r,hook]\arrow[d,hook] & A=R[t;\sigma,\delta] \arrow[r,two heads,"\varepsilon"]\arrow[d,hook] & R[u]\arrow[d,hook]\\
|[rust]| sQ[s;\sigma] \arrow[r,hook] & Q[t;\sigma,\delta]=Q[s;\sigma] \arrow[r,two heads,"s\,\mapsto\,0"'] & Q
\end{tikzcd}
```

For the running example, $J_\delta$ consists of the expressions in $x$ and $t$ that vanish when $t=-x^{-1}$. It is $wA=Aw$, and $A/wA$ is $k[x,x^{-1}]$.

Take for instance $x^2t^2-1$. Replacing $t$ by $-x^{-1}$ gives $x^2\cdot x^{-2}-1=0$, so this element is in $J_\delta$. It should therefore be written with $w$. Since $xwt=x(1+xt)t=xt+x^2t^2$, we find
$$x^2t^2-1=xwt-xt-1=xwt-w ,$$
and both terms contain $w$.

The name comes from geometry. A function $u$ on a space assigns to each point $x$ a value $t=u(x)$, and its graph is a section of the projection $(x,t)\mapsto x$. When $u$ is a fraction, the section has poles. Over a domain, $A/J_\delta\cong R[u]$ is the coordinate ring of the closure of this graph.

```tikz The graph of $u=-1/x$ in the plane with coordinates $x$ and $t$. The element $w=1+xt$ vanishes on it. The dashed line is the pole of $u$, the place where the substitution $s=t-u$ breaks down.
\begin{tikzpicture}[line cap=round,line width=.6pt,>={Stealth[length=5pt]}]
\draw[->,mute] (-3.2,0)--(3.4,0) node[right,black]{\small $x$};
\draw[densely dashed,rust,line width=1pt] (0,-2.4)--(0,2.4) node[above]{\small pole $x=0$};
\draw[leaf,line width=1.5pt,domain=.42:3.1,samples=60,smooth] plot (\x,{-1/\x});
\draw[leaf,line width=1.5pt,domain=-3.1:-.42,samples=60,smooth] plot (\x,{-1/\x});
\draw[mute,densely dotted] (-1.4,0)--(-1.4,.714);
\fill (-1.4,0) circle (1.5pt) node[below]{\small $x$};
\fill (-1.4,.714) circle (1.5pt) node[above left]{\small $(x,u(x))$};
\node[leaf,right,align=left] at (1.1,-1.6) {\small graph of $u$:\\[-1pt]\small $1+xt=0$};
\end{tikzpicture}
```

::: plain
Some algebras become simpler after a change of variable that divides by something one may not divide by. The simplification cannot be carried out, but it leaves a set of elements inside the algebra: all the expressions that become zero when the variable is replaced by the forbidden fraction. This set is an ideal, so the algebra can be cut down along it. In the example it consists of the multiples of one element, $1+xt$.
:::

## How many generators?

The goal of this section is to decide when the section ideal is generated by one element.

To find elements of $J_\delta$, one clears denominators. Let $L_u$ be the set of $a\in R$ with $au\in R$, the **ideal of denominators** of $u$. Each $a\in L_u$ gives the element $a(t-u)=at-au$ of degree one in $J_\delta$. In the example $L_u=(x)$, and $a=x$ gives $xt+1=w$.

Two things can go wrong. There may be elements of $J_\delta$ that the linear ones do not generate, and the ideal $L_u$ may itself need several generators.

**The first obstruction.** An element $\sum a_it^i$ lies in $J_\delta$ exactly when $\sum a_iu^i=0$. So $J_\delta$ is the set of polynomial relations of $u$, and some relations of degree two may not come from degree one. For $n\geq1$ let $\Lambda_n(u)$ be the ideal of all $a\in R$ with $au^n\in R+Ru+\dots+Ru^{n-1}$. It contains the leading coefficients of the relations of degree $n$, and $\Lambda_1(u)=L_u$. The fraction $u$ is **anti-integral** when the linear relations generate all others: the kernel of $R[T]\to Q(R)$, $T\mapsto u$, is generated by the polynomials $aT-au$ with $a\in L_u$.

::: example The cusp (Example 2.18)
Let $\operatorname{char}k\neq2$ and let $R=k[X,Y]/(Y^2-X^3)$, the ring of the cuspidal curve. With $X=x^2$ and $Y=x^3$ it becomes $k[x^2,x^3]$, the polynomials in $x$ without linear term. Let $\sigma(x)=-x$ and $u=x=Y/X$. The denominators of $u$ form the ideal $(x^2,x^3)$, so linear relations have their leading coefficients in $(x^2,x^3)$. But $u^2=x^2$ already lies in $R$. So $t^2-x^2$ belongs to $J_\delta$ with leading coefficient $1$, and no combination of linear relations produces it.
:::

The quotient $A/J_\delta$ is $k[x]$, the ring of a line. Adding the fraction $u$ to the ring of the cusp removes the singular point.

```tikz The cusp $Y^2=X^3$ and the line that parametrizes it. The function $u=Y/X$ is not a polynomial function on the cusp, but its square is. The quotient $A/J_\delta$ is the ring of the line.
\begin{tikzpicture}[line cap=round,line width=.6pt,>={Stealth[length=5pt]}]
\draw[leaf,line width=1.5pt] (-4.8,-1.9)--(-4.8,1.9);
\fill[leaf] (-4.8,0) circle (2.2pt);
\node[right] at (-4.7,0) {\small $x=0$};
\node[below] at (-4.8,-2) {\small $A/J_\delta=k[x]$};
\draw[->] (-3,0)--(-.9,0) node[midway,above]{\small $x\mapsto(x^2,x^3)$};
\draw[->,mute] (0,0)--(2.7,0) node[right,black]{\small $X$};
\draw[->,mute] (0,-1.9)--(0,1.9) node[above,black]{\small $Y$};
\draw[ochre,line width=1.5pt,domain=-1.2:1.2,samples=80,smooth] plot ({1.5*\x*\x},{\x*\x*\x});
\fill[rust] (0,0) circle (2.4pt);
\node[rust,left] at (-.08,.28) {\small cusp};
\node[below] at (1.2,-2) {\small $R=k[x^2,x^3]$};
\end{tikzpicture}
```

**The second obstruction.** Suppose now that $R$ is a **Krull domain**, for instance a noetherian integrally closed domain. In such a ring a nonzero fraction has an order of vanishing along each prime of height one, positive for a zero and negative for a pole. A **divisor** is a finite sum of such primes with integer coefficients, and the **polar divisor** of $u$ collects its poles with their multiplicities. The question is whether one element of $R$ vanishes exactly on this divisor, with the same multiplicities. If so, the divisor is called principal. The **class group** $\mathrm{Cl}(R)$ is the group of divisors modulo the principal ones, so the class of a divisor is zero exactly when one equation is enough to define it.

::: example The cone (Example 2.24)
Let $\operatorname{char}k\neq2$ and let $R=k[a,b,c]/(ac-b^2)$ be the quadric cone, with $\sigma(a)=q^2a$, $\sigma(b)=qb$, $\sigma(c)=c$ and $q^2\neq1$. The fraction $u=b/a=c/b$ defines $\delta=u(\mathrm{id}-\sigma)$, with
$$\delta(a)=(1-q^2)\,b,\quad \delta(b)=(1-q)\,c,\quad \delta(c)=0 .$$
Although $u$ is a fraction, $\delta$ takes values in $R$. The ideal of denominators is $L_u=(a,b)$, which defines a line on the cone. It is not principal, and its class generates $\mathrm{Cl}(R)\cong\Z/2$.

The values are found from $\delta=u(\mathrm{id}-\sigma)$. For $a$ we get $\frac ba\,(a-q^2a)=(1-q^2)\,b$. For $b$ we get $\frac ba\,(b-qb)=(1-q)\,\frac{b^2}{a}$, and $b^2/a=c$ on the cone.
:::

The line $a=b=0$ cannot be cut out by one equation with multiplicity one. The equation $a=0$ is the natural attempt. On the cone it forces $b^2=0$, so it gives the line counted twice.

```tikz The cone $ac=b^2$, the line $a=b=0$ and the plane $a=0$. The plane is tangent to the cone along the line, so it meets the cone in twice the line. This is why the class of the line has order $2$, and why the section ideal needs two generators.
\begin{tikzpicture}[line cap=round,line join=round,line width=.6pt]
\coordinate (O) at (0,0);
\fill[tint] (O)--(1.775,2.917) arc[start angle=-9.6,end angle=189.6,x radius=1.8,y radius=.5]--cycle;
\draw[fill=white] (0,3) ellipse (1.8 and .5);
\draw[leaf,line width=1pt] (O)--(1.775,2.917); \draw[leaf,line width=1pt] (O)--(-1.775,2.917);
\draw[leaf,line width=1pt] (0,3) ellipse (1.8 and .5);
\fill[sand,opacity=.75] (-1.25,-.2)--(1.25,.2)--(2.24,3.02)--(-.26,2.62)--cycle;
\draw[ochre] (-1.25,-.2)--(1.25,.2)--(2.24,3.02)--(-.26,2.62)--cycle;
\draw[rust,line width=1.6pt] (O)--(.99,2.82);
\fill (O) circle (1.6pt);
\node[rust,right,align=left] at (2.7,2.6) {\small the line $a=b=0$,\\[-1pt]\small pole of $u=b/a$};
\draw[mute] (2.65,2.6)--(.95,2.45);
\node[ochre!80!black,right,align=left] at (2.7,.9) {\small the plane $a=0$};
\draw[mute] (2.65,.9)--(1.35,.9);
\node[leaf,left] at (-1.9,2.2) {\small $ac=b^2$};
\end{tikzpicture}
```

The relations $a\cdot u=b$ and $b\cdot u=c$ give two elements of the section ideal, and they suffice on either side:
$$\begin{aligned}J_\delta&=A(at-b)+A(bt-c)\\&=(at-b)A+(bt-c)A .\end{aligned}$$

::: solution Details of the computation
The cone is a normal domain, so $u$ is anti-integral and the leading coefficients in every degree form the ideal $L_u=(a,b)$. The right-hand description follows from part 2 of Theorem A below. On the left, $t^n(at-b)$ and $t^n(bt-c)$ have leading coefficients $\sigma^n(a)=q^{2n}a$ and $\sigma^n(b)=q^nb$, which again generate $(a,b)$, and an induction on the degree finishes the argument.

For the quotient, put $T=b/a$. Then $b=aT$ and $c=aT^2$, so $A/J_\delta\cong R[b/a]=k[a,T]$, a polynomial ring in two variables.

If $J_\delta$ were $Ay$ or $yA$, then $y$ would have degree one, because degrees add in the domain $A$, and its leading coefficient would generate $L_u$.
:::

The first theorem says that over a Krull domain only the second obstruction can occur, and that the ideal can be described without fractions. The **commutator ideal** of $A$ is the ideal generated by all $ab-ba$. It is the smallest ideal with a commutative quotient.

::: theorem Theorem A (section ideals)
Let $A=R[t;\sigma,\delta]$, where $R$ is commutative, $\sigma$ is an automorphism and $I_\sigma$ contains a regular element.

1. $J_\delta$ is the set of $f\in A$ such that $sf$ lies in the commutator ideal of $A$ for some regular $s\in R$. It is the unique ideal $P$ of $A$ such that $A/P$ is commutative, $P\cap R=0$, and regular elements of $R$ are non-zero-divisors on $A/P$.
2. For $n\geq1$, the leading coefficients of the elements of $J_\delta$ of degree $n$, together with $0$, form the ideal $\Lambda_n(u)$. The ideal $J_\delta$ is generated as a right ideal by its elements of degree one if and only if $u$ is anti-integral, and this holds for every $u$ when $R$ is an integrally closed domain.
3. Suppose that $R$ is a Krull domain and $\sigma\neq\mathrm{id}$. Then $J_\delta$ is principal as a left ideal if and only if it is principal as a right ideal, if and only if the polar divisor of $u$ has trivial class in $\mathrm{Cl}(R)$. In this case $J_\delta=Ay=yA$ for a normal element $y$ of degree one.
4. Suppose that $R$ is graded by an abelian group, that $\sigma$ preserves degrees and that $\delta$ is homogeneous, and give $t$ the degree of $\delta$. If $I_\sigma$ contains a homogeneous regular element, then $J_\delta$ is homogeneous. In particular $A$ is not graded simple.
:::

Part 1 answers the question of recognizing the ideal inside $A$: it depends only on the inclusion $R\subseteq A$. In part 2, integral closure cannot be dropped, as the cusp shows. In part 3, the class group cannot be ignored, as the cone shows. When $R$ is factorial, the class group is zero and one generator is always enough. In the running example $R=k[x]$ is factorial and $y=w$.

In part 4, *graded simple* means that the only homogeneous ideals are $0$ and $A$. This part is linked with the paper on [group-graded Ore extensions](group-graded-ore.html). There, graded simplicity over a graded simple coefficient ring is characterized by the absence of a monic homogeneous normal element of positive degree. Here the obstruction is an ideal, whose generator need not be monic and may fail to exist. On the cone, give $a,b,c$ degree $1$ and $t$ degree $0$. The two generators of $J_\delta$ are homogeneous, and the ideal obstructs graded simplicity although no single normal element generates it.

## At a root of unity, a family of matrix algebras

We return to $tx-q\,xt=q-1$ and take for $q$ a primitive $\ell$-th root of unity $\zeta$, with $\ell\geq2$. The **centre** of an algebra is the set of elements that commute with everything. If $q$ is not a root of unity, only the constants are central in our algebra. At a root of unity, $U=x^\ell$ and $V=t^\ell$ are central, and the centre is the polynomial ring $k[U,V]$.

A point $(U,V)$ of the plane is a choice of values for the central elements. Fixing these values turns $A$ into an algebra of finite dimension $\ell^2$, the **fibre** at the point. So $A$ is a family of finite-dimensional algebras parametrized by a plane. The best possible fibre is the full algebra of $\ell\times\ell$ matrices.

::: definition Azumaya algebra
Let $A$ be an algebra that is free of rank $N^2$ over its centre $Z$. A point of $\operatorname{Spec}Z$ is a prime ideal of $Z$, for instance the ideal of a point $(U,V)$. The algebra is **Azumaya** at a point if its fibre there becomes the matrix algebra of size $N$ after passing to an algebraically closed field. The **Azumaya locus** is the set of these points.
:::

Over the Azumaya locus, each fibre over an algebraically closed field has exactly one simple module, of dimension $N$. Elsewhere, smaller modules appear.

### The case $\ell=2$ by hand

Let $\ell=2$ and let $k$ be algebraically closed of characteristic different from $2$. Then $\zeta=-1$ and the relation is
$$tx+xt=-2 .$$
The element $w=1+xt$ satisfies $wx=-xw$ and $wt=-tw$. Its square is
$$\begin{aligned}w^2&=1+2xt+x(tx)t\\&=1+2xt+x(-2-xt)t\\&=1-x^2t^2 .\end{aligned}$$
So $w^2=1-UV$, which we denote by $H$. The sign differs from the odd case, where $w^\ell=1+UV$. The formula for all $\ell$ is $w^\ell=1-(-1)^\ell UV$.

Look at the points with $U=1$. The matrices
$$x=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad t=\begin{pmatrix}-1&1\\V-1&1\end{pmatrix}$$
satisfy $tx+xt=-2$, $x^2=1$ and $t^2=V$, for every value of $V$. They give
$$w=1+xt=\begin{pmatrix}0&1\\1-V&0\end{pmatrix},\qquad w^2=1-V=H .$$

If $V\neq1$, both off-diagonal entries of $t$ are nonzero. Then $x$ and $t$ generate all $2\times2$ matrices, and the fibre is a matrix algebra. If $V=1$, both matrices are upper triangular. The two diagonal entries give two modules of dimension one,
$$(x,t)=(1,-1)\quad\text{and}\quad(x,t)=(-1,1),$$
and $w$ has become a nonzero matrix with $w^2=0$. In the fibre itself, $w$ is nonzero and generates an ideal of square zero, which is impossible in a matrix algebra. The degeneration takes place exactly where $H=1-UV$ vanishes.

The point $U=V=0$ is treated separately, because neither $x$ nor $t$ is invertible there. The matrices
$$x=\begin{pmatrix}0&0\\1&0\end{pmatrix},\qquad t=\begin{pmatrix}0&-2\\0&0\end{pmatrix}$$
satisfy $tx+xt=-2$ and $x^2=t^2=0$, and they generate all $2\times2$ matrices. Here $H=1$, so the fibre is again a matrix algebra. The presentation by $s=t-u$ does not see this point, since it needs $x$ to be invertible. The element $w$ does.

```tikz The centre for $\ell=2$. At a green point the fibre is the algebra of $2\times2$ matrices. On the curve $H=0$ it has two simple modules of dimension one. The dashed line is the family $U=1$ computed above, and the grey axis $U=0$ is where $s=t-u$ is not defined.
\begin{tikzpicture}[line cap=round,line width=.6pt,>={Stealth[length=5pt]}]
\draw[->] (-3.2,0)--(3.6,0) node[right]{\small $U$};
\draw[->,mute] (0,-2.5)--(0,2.7) node[above,black]{\small $V$};
\draw[rust,line width=1.5pt,domain=.42:3.2,samples=60,smooth] plot (\x,{1/\x});
\draw[rust,line width=1.5pt,domain=-3.1:-.42,samples=60,smooth] plot (\x,{1/\x});
\draw[densely dashed,ochre,line width=1pt] (1,-2.4)--(1,2.6);
\fill[leaf] (0,0) circle (2.4pt); \fill[leaf] (1,0) circle (2.4pt); \fill[leaf] (1,-1.3) circle (2.4pt);
\fill[rust] (1,1) circle (2.6pt);
\node[below left] at (0,0) {\small $(0,0)$};
\node[below right] at (1,0) {\small $(1,0)$};
\node[ochre!80!black,right] at (1.05,-2.2) {\small $U=1$};
\node[rust,right,align=left] at (1.7,1.5) {\small $H=1-UV=0$:\\[-1pt]\small two modules of dimension $1$};
\node[leaf,left,align=right] at (-.5,1.4) {\small elsewhere: one module\\[-1pt]\small of dimension $2$};
\end{tikzpicture}
```

The discriminant of the opening is here too. For the basis $1,x$ of $\Z[x]/(x^2+x+1)$, the determinant of the traces $\operatorname{tr}(e_ie_j)$ is $2\cdot(-1)-(-1)^2=-3$. For the basis $1,x,t,xt$ of $A$ over $k[U,V]$ and the trace of $2\times2$ matrices, the same recipe gives $-16H^2$.

::: solution The discriminant for $\ell=2$
The trace is zero on $x$ and $t$, and $\operatorname{tr}(1)=2$. Since $w$ has trace zero, $\operatorname{tr}(xt)=\operatorname{tr}(tx)=-2$. From $(xt)^2=-2xt-UV$ we get $\operatorname{tr}((xt)^2)=4-2UV$. The matrix of traces splits into two blocks, one for $1,xt$ and one for $x,t$:
$$\begin{vmatrix}2&-2\\-2&4-2UV\end{vmatrix}=4H,\qquad\begin{vmatrix}2U&-2\\-2&2V\end{vmatrix}=-4H .$$
The other traces vanish, so the discriminant is $4H\cdot(-4H)=-16H^2$.
:::

::: plain
At a root of unity, the algebra is a family of small algebras, one for each point of a plane. At most points the small algebra is the algebra of all $\ell\times\ell$ matrices. Along one curve it degenerates and has several smaller modules. The equation of this curve is a power of $w$, the element that the forbidden substitution left behind.
:::

### The general family

The paper treats several pairs of variables together, over any base ring. Let $k$ be a field containing a primitive $\ell$-th root of unity $\zeta$, with $\ell\geq2$. Fix a commutative $k$-algebra $B$, elements $h_1,\dots,h_n\in B$ and a skew-symmetric integer matrix $C=(c_{ij})$. The algebra $A=A_B(\zeta)$ is generated over $B$ by pairs $x_i,t_i$ with
$$t_ix_i-\zeta x_it_i=(\zeta-1)h_i,$$
and, for $i\neq j$, the cross relations
$$\begin{aligned}x_ix_j&=\zeta^{c_{ij}}x_jx_i,\\t_it_j&=\zeta^{c_{ij}}t_jt_i,\\x_it_j&=\zeta^{-c_{ij}}t_jx_i .\end{aligned}$$
The running example is $n=1$, $B=k$, $h=1$. Each pair has its element $w_i=h_i+x_it_i$. If $B$ is a domain and $h_i\neq0$, it generates the section ideal of the $i$-th pair. In general it is still normal. Put
$$U_i=x_i^\ell,\quad V_i=t_i^\ell,\quad H_i=h_i^\ell-(-1)^\ell U_iV_i .$$

One invariant remains to be introduced. For $\ell=2$ and one pair, allow division by every nonzero central element. The algebra is then generated by $x$ and $w$ with $x^2=U$, $w^2=H$ and $wx=-xw$. This is a quaternion algebra over the field $k(U,V)$, in the same sense as Hamilton's quaternions with $i^2=j^2=-1$ and $ji=-ij$. For general $\ell$, the **symbol algebra** $(a,b)_\zeta$ has generators $X,W$ and relations $X^\ell=a$, $W^\ell=b$, $WX=\zeta XW$. The **Brauer group** of a field classifies such algebras up to matrix algebras, which count as zero. Along a divisor, a class in the Brauer group has a **residue**. The class is **ramified** there if the residue is nonzero.

In the case $n=1$ the residue can be seen on the modules. Over a point of the curve $H=0$ the one-dimensional modules are given by the $\ell$ solutions of $x^\ell=U$. Over the whole curve there is no way to choose one of them by a rational function of $U$, since $U$ is not an $\ell$-th power. The residue of the class along the curve is $U$ modulo $\ell$-th powers.

::: theorem Theorem B (quantized Weyl algebras at roots of unity)
Let $A=A_B(\zeta)$.

1. The centre of $A$ is the polynomial ring $Z=B[U_1,V_1,\dots,U_n,V_n]$, the algebra $A$ is free of rank $\ell^{2n}$ over $Z$, and $w_i^\ell=H_i$.
2. After inverting $H_1\cdots H_n$, the algebra is a tensor product, over the localized centre, of $n$ pairwise commuting rank-one algebras. They are generated by elements $X_i,T_i$ with $T_iX_i-\zeta X_iT_i=(\zeta-1)h_i$ and $X_iT_i=x_it_i$, and $X_i^\ell=U_i\prod_{j>i}H_j^{-c_{ij}}$, $T_i^\ell=V_i\prod_{j>i}H_j^{c_{ij}}$.
3. The Azumaya locus of $A$ is the complement of $V(H_1\cdots H_n)$ in $\operatorname{Spec}Z$.
4. If $B$ is a domain and the $h_i$ are nonzero, then $A\otimes_Z\operatorname{Frac}Z$ is a division algebra of index $\ell^n$ and period $\ell$, with class $\sum_i\bigl[\bigl(U_i\prod_{j>i}H_j^{-c_{ij}},\,H_i\bigr)_\zeta\bigr]$. Its residue along each divisor $V(H_i)$ has order $\ell$.
5. The discriminant of $A$ over $Z$ for the trace $\ell^{-n}\operatorname{Tr}_{A/Z}$ is $\prod_iH_i^{\ell^{2n-1}(\ell-1)}$, up to a nonzero scalar in $k$.
:::

Here $V(H)$ is the zero set of $H$, and $\operatorname{Tr}_{A/Z}(a)$ is the trace of multiplication by $a$ on the free module $A$. In part 4, index $\ell^n$ means that the division algebra has dimension $\ell^{2n}$ over its centre, and period $\ell$ means that its class has order $\ell$ in the Brauer group.

Part 3 is the phenomenon of the case $\ell=2$, for any number of pairs and any base: the central powers of the $w_i$ cut out the bad points. Part 5 with $n=1$ and $\ell=2$ gives the exponent $2$ found above. The hypothesis $h_i\neq0$ in part 4 matters. If $h_i=0$, then $H_i=\pm U_iV_i$ is a product, and the bad locus of the pair consists of two crossing lines. This is the case of [the quantum plane at a root of unity](centre-quantum-plane.html).

Let us read the whole theorem for one pair with $h=1$ and $\ell=2$. Part 1 says that the centre is $k[U,V]$ with $U=x^2$ and $V=t^2$, that every element is a combination of $1,x,t,xt$ with central coefficients, and that $w^2=H$. Part 2 is empty, because there is only one pair. Part 3 says that the fibre is a $2\times2$ matrix algebra exactly where $H\neq0$. Part 4 says that, once division is allowed, the algebra is a quaternion algebra with $x^2=U$ and $w^2=H$. Part 5 gives $H^2$ up to a scalar. All this was found above by hand, except part 4.

## The bracket on the centre

The parameter $q$ can also be moved. Let $q$ be an indeterminate and take two elements of the algebra that become central at $q=\zeta$. Their commutator is zero at $q=\zeta$, so it is divisible by $q-\zeta$. Dividing by $q-\zeta$ and then setting $q=\zeta$ gives a new central element. This operation is a **Poisson bracket** on $Z$, a Lie bracket $\{\cdot,\cdot\}$ that satisfies the Leibniz rule in each variable.

For one pair with $h=1$ and $\ell=2$, the relation $tx=q\,xt+q-1$ gives
$$\begin{aligned}{}[t^2,x^2]={}&(q^4-1)\,x^2t^2+q(q^2-1)(q+1)\,xt\\&+(q^2-1)(q-1).\end{aligned}$$
Dividing by $q+1$ and setting $q=-1$ leaves $-4UV+4$, so $\{V,U\}=4H$. The bracket vanishes on the same curve as the one where the matrices degenerate.

In general put $\theta=\ell^2\zeta^{-1}$. The bracket within a pair is $\{V_i,U_i\}=\theta(-1)^{\ell-1}H_i$, and $\{U_i,U_j\}=\theta c_{ij}U_iU_j$ for $i\neq j$. The brackets of the coordinates form a skew-symmetric matrix, the *Poisson bivector*. Where this matrix is invertible, its inverse is a differential form of degree two, the *symplectic form*. The algebra and the bracket degenerate on the same divisors, and each has a residue there. The next theorem compares the two residues. Assume that $B$ is a domain and the $h_i$ are nonzero. Write $D_i=V(H_i)$, $\kappa_i$ for its function field, $F=\operatorname{Frac}B$ and $M=\operatorname{Frac}Z$. A form is *logarithmic* along a divisor $H=0$ when its only poles there come from $d\log H=dH/H$, and its residue is the coefficient of $d\log H$ restricted to the divisor. A union of divisors has *simple normal crossings* if its components are smooth and cross like coordinate hyperplanes.

::: theorem Theorem C (Brauer and logarithmic residues)
Assume that $B$ is a smooth integral $k$-algebra and that $h_1,\dots,h_n$ are units of $B$.

1. The Poisson bivector is a nondegenerate logarithmic bivector along the relative simple normal crossing divisor $D=D_1\cup\dots\cup D_n$. This $D$ is both the ramification divisor of $[A\otimes_ZM]$ and the complement of the Azumaya locus. Write $\omega$ for the inverse logarithmic symplectic form.
2. The residue of $\omega$ along $D_i$ is $-\theta^{-1}\,d\log r_i$, where $r_i$ is the restriction of $U_i\prod_{j\neq i}H_j^{-c_{ij}}$ to $D_i$. The class of $r_i$ in $\kappa_i^\times/\kappa_i^{\times\ell}$ is the residue of $[A\otimes_ZM]$ along $D_i$.
3. If $k$ has characteristic zero, the residue of $\omega$ along $D_i$ determines $r_i$ up to a factor in $F^\times$, whereas the Brauer residue determines $d\log r_i$ only up to $\ell\,d\log\kappa_i^\times$.
4. Let $C'$ be a skew-symmetric integer matrix. Replacing $C$ by $C+\ell C'$ leaves $A$ and its Brauer class unchanged, replaces $r_i$ by $r_i\prod_{j\neq i}H_j^{-\ell c'_{ij}}$, and changes the residue of $\omega$ along $D_i$ if and only if $c'_{ij}\neq0$ in $k$ for some $j\neq i$.
:::

For one pair with $h=1$ the form is $\omega=\theta^{-1}\,d\log U\wedge d\log H$. Its residue along $H=0$ is $-\theta^{-1}\,d\log U$, and the Brauer residue is $U$ modulo $\ell$-th powers. The same function $U$ appears in both. The first residue records its logarithmic derivative, the second its class.

The two residues contain different information. Take $\ell=2$. The functions $U$ and $U^3$ differ by the square $U^2$, so they have the same class modulo squares, while $d\log U^3=3\,d\log U$. The differential form sees the difference and the Brauer class does not. On the other hand, $U$ and $cU$ have the same logarithmic derivative when $c$ is a constant, although their classes are different if $c$ is not a square. This is the content of part 3.

Part 4 separates the algebra from its deformation. The exponents $c_{ij}$ enter the relations only through $\zeta^{c_{ij}}$, so the algebra does not distinguish $c_{ij}$ from $c_{ij}+\ell$. The bracket does, because it depends on the deformation. Both invariants are images of one element of Milnor K-theory, a group generated by symbols $\{a,b\}$ of nonzero elements of $M$:
$$\nu_C=\sum_i\{U_i,H_i\}+\sum_{i<j}c_{ij}\{H_i,H_j\}\in K_2^M(M).$$
Here $\{a,b\}$ denotes a symbol and not a bracket. The element depends on the integers $c_{ij}$ themselves.

```tikz One element, two invariants. On the left the algebra, on the right the Poisson structure. The top row is on the generic point of $\operatorname{Spec}Z$, the bottom row on that of $D_i$. The sign comes from the convention that $d\log H_i$ is placed first when the residue is taken.
\begin{tikzcd}[column sep=6em,row sep=3em,every label/.append style={font=\small}]
{[A\otimes_Z M]} \arrow[d,mapsto,"\text{Brauer residue}"'] & |[leaf]| \nu_C \arrow[l,mapsto,"\text{Galois symbol}"']\arrow[r,mapsto,"d\log"]\arrow[d,mapsto,"\text{tame symbol}"] & \theta\,\omega \arrow[d,mapsto,"\text{residue}"]\\
r_i \bmod \kappa_i^{\times\ell} & |[leaf]| r_i \arrow[l,mapsto]\arrow[r,mapsto] & -\,d\log r_i
\end{tikzcd}
```

## The rank of the bracket does not count the modules

At a point of the centre, the bivector is a skew-symmetric matrix of numbers. Its rank is the **Poisson rank** at the point. For one pair, the rank is $2$ where the fibre is a matrix algebra and $0$ on the curve. One may hope that the rank always determines the simple modules. Brown and Gordon proved that the fibres over two points of the same symplectic core, the algebraic version of a symplectic leaf, are isomorphic. The symplectic cores are finer than the loci of equal rank, though, and the hope fails already for two pairs.

Take two pairs with $\ell=2$ and $h_1=h_2=1$, over $k$ algebraically closed of characteristic zero, at a point where $H_1=H_2=0$. Since $w_1$ and $w_2$ are normal with square zero, they act as zero on every simple module. Hence $t_i=-x_i^{-1}$, and a simple module is given by two invertible matrices $x_1,x_2$ with prescribed squares and
$$x_1x_2=(-1)^c\,x_2x_1,\qquad c=c_{12}.$$
If $c$ is even, $x_1$ and $x_2$ commute, and there are four modules of dimension one, one for each choice of two signs. If $c$ is odd, they anticommute, and there is one module, of dimension two. The bracket at the same point is $\{U_1,U_2\}=\theta c\,U_1U_2$, which is zero only for $c=0$. So $c=0$ and $c=2$ give the same algebra and the same four modules, with ranks $0$ and $2$.

For the general statement, take a point $\mathfrak p$ of $\operatorname{Spec}Z$. Let $J$ be the set of indices with $H_i\notin\mathfrak p$, and $I$ the set of indices with $H_i\in\mathfrak p$ for which $U_i$ or $V_i$ is not in $\mathfrak p$. Write $C_{II}$ for the corresponding block of $C$. An integral change of basis puts a skew-symmetric integer matrix into $2\times2$ blocks, and the numbers $d_k$ below are the entries of these blocks.

::: theorem Theorem D (central fibres)
Here $B$ is any commutative $k$-algebra, the $h_i$ are arbitrary, and $\Omega$ is an algebraically closed field containing the residue field $\kappa(\mathfrak p)$.

1. The rank of the Poisson bracket at $\mathfrak p$ is $2\lvert J\rvert+\operatorname{rk}_{\kappa(\mathfrak p)}C_{II}$, where $C_{II}$ is reduced into $\kappa(\mathfrak p)$.
2. Let $d_1\mid\dots\mid d_r$ be the positive integers such that $C_{II}$ is congruent over $\Z$ to $\bigoplus_k\begin{pmatrix}0&d_k\\-d_k&0\end{pmatrix}\oplus0$. Every simple module over $A\otimes_Z\Omega$ has dimension $\ell^{\lvert J\rvert}\prod_{k=1}^r\ell/\gcd(\ell,d_k)$, and there are $\ell^{\lvert I\rvert-2r}\prod_k\gcd(\ell,d_k)^2$ of them up to isomorphism.
:::

The same block $C_{II}$ is read twice, once through its rank in the residue field and once through its divisors modulo $\ell$. For two pairs, with $B=k$ algebraically closed of characteristic zero, $h_1=h_2=1$ and $c=c_{12}$, this gives the following table (Example 3.20).

| $c$ | point of the centre | Poisson rank | dimension of simple modules | how many |
|:-:|:-:|:-:|:-:|:-:|
| $0$ | $H_1=H_2=0$ | $0$ | $1$ | $\ell^2$ |
| $\ell$ | $H_1=H_2=0$ | $2$ | $1$ | $\ell^2$ |
| $1$ | $H_1=H_2=0$ | $2$ | $\ell$ | $1$ |
| $\ell$ | $H_1=0$, $H_2\neq0$ | $2$ | $\ell$ | $\ell$ |

The first two rows are the same algebra and the same fibre, with two different brackets. Rows two and four are two points of one algebra with one bracket. The rank is $2$ at both, and the simple modules differ. This does not contradict Brown and Gordon, whose theorem concerns symplectic cores and not loci of equal rank.

```tikz Two pairs with $c=\ell$. Each axis stands for one of the two divisors. At the crossing point and at a general point of either divisor the rank is $2$, but the simple modules are different.
\begin{tikzpicture}[line cap=round,line width=.6pt]
\fill[tint] (-3.6,-1.9) rectangle (3.6,1.9);
\draw[rust,line width=1.6pt] (0,-1.9)--(0,1.9) node[above]{\small $H_1=0$};
\draw[rust,line width=1.6pt] (-3.6,0)--(3.6,0) node[right]{\small $H_2=0$};
\fill[ochre] (0,0) circle (3.4pt); \draw (0,0) circle (3.4pt);
\fill (0,-1.2) circle (2.2pt);
\node[align=center] at (2,1.1) {\small rank $4$: one module\\[-1pt]\small of dimension $\ell^2$};
\node[align=left,anchor=west] (p) at (4.2,-.95) {\small rank $2$: $\ell^2$ modules\\[-1pt]\small of dimension $1$};
\node[align=left,anchor=west] (r) at (4.2,-2.4) {\small rank $2$: $\ell$ modules\\[-1pt]\small of dimension $\ell$};
\draw[mute] (.12,-.08)--(4.15,-.95);
\draw[mute] (.1,-1.24)--(4.15,-2.4);
\end{tikzpicture}
```

The converse failure also occurs, and it comes from the characteristic. Take $\ell=2$, $c=3$ and $k$ algebraically closed of characteristic $3$. At the point $U_i=V_i=1$ the bracket vanishes, because $3=0$ in $k$. The matrices $x_1,x_2$ still anticommute, so there is a unique simple module, of dimension $2$ (Example 3.21). For this reason part 1 of the theorem insists on the residue field.

## When $\sigma$ is the identity

Everything above needs $\sigma\neq\mathrm{id}$. A nonzero ordinary derivation of a commutative ring never becomes of the form $u(\mathrm{id}-\sigma)$, even with denominators, so there is no section ideal. In characteristic $p$, though, $R[t;\delta]$ can again be finite over its centre, and one can ask where it is Azumaya.

A small case shows what happens. Let $R=k[x]$ and $\delta=x\frac{d}{dx}$, so that $tx-xt=x$. Then $\delta(x^m)=m\,x^m$, and Fermat's little theorem gives $\delta^p=\delta$. The centre is $k[x^p,t^p-t]$. Where $x^p=0$ there are modules of dimension one, given by $x=0$ and $t$ a scalar. So the algebra degenerates where $x=0$, that is, where $\delta$ vanishes.

::: theorem Theorem E (differential polynomial rings)
Let $R$ be a domain that is finitely generated over a field $k$ of characteristic $p>0$, and let $\delta$ be a nonzero $k$-linear derivation of $R$ with $\delta^p=c\,\delta$ for some $c\in R$. Then the centre of $R[t;\delta]$ is the polynomial ring $R^\delta[t^p-ct]$ over $R^\delta=\ker\delta$. Moreover, $R[t;\delta]$ is Azumaya of rank $p^2$ at a prime $P$ of its centre if and only if $\delta(a)^p\notin P$ for some $a\in R$.
:::

The zeros of the derivation play the role of the divisors $H_i=0$. For the Weyl algebra, $\delta=\frac{d}{dx}$ has no zero, and the algebra is Azumaya everywhere, a result of Revoy (1973). Irving (1979) treated $k[y]$. In contrast with Theorem B, the bad locus need not be a divisor. For $\delta=u\frac{\partial}{\partial u}-v\frac{\partial}{\partial v}$ on $k[u,v]$ it has codimension two, since $\delta$ vanishes only at the origin.

## Why it is true

**A congruence.** Part 1 of Theorem A replaces fractions by commutators. In $A$ the commutator $tb-bt$ equals $(\sigma(b)-b)t+\delta(b)$. Modulo the commutator ideal, this says $(b-\sigma(b))\,t\equiv\delta(b)$. Combining such relations, we get $ct\equiv cu$ for a regular $c\in I_\sigma$, where $cu\in R$. Hence $c^nf$ is congruent to the element $c^n\varepsilon(f)$ of $R$ for every $f$ of degree at most $n$. If $f\in J_\delta$, this element is zero, so $c^nf$ lies in the commutator ideal (Proposition 2.9).

**A valuation.** For part 2 over an integrally closed domain, it suffices to show that $au^n\in R+\dots+Ru^{n-1}$ implies $au\in R$. Let $v$ be the valuation of a valuation ring of the fraction field containing $R$, and suppose $v(au)<0$. Then $au^n$ has strictly smaller valuation than all other terms of the relation, which is impossible in a sum equal to zero. So $au$ lies in every such valuation ring, and their intersection is $R$ (Proposition 2.17).

**The power of $w$.** From $xw=\zeta^{-1}wx$ we get $x^2t^2=x(w-h)t=(\zeta^{-1}w-h)(w-h)$, and by induction
$$x^\ell t^\ell=\prod_{m=0}^{\ell-1}(\zeta^{-m}w-h)=(-1)^\ell(h^\ell-w^\ell).$$
This is the formula $w^\ell=H$ (Lemma 3.7).

**Removing the cross relations.** The elements $w_j$ commute with $x_i$ and $t_i$ for $i\neq j$ and rescale $x_j$ and $t_j$ by powers of $\zeta$. Once the $H_j=w_j^\ell$ are invertible, so are the $w_j$, and
$$X_i=g_ix_i,\quad T_i=g_i^{-1}t_i,\quad g_i=\prod_{j>i}w_j^{-c_{ij}}$$
turn $\zeta^{c_{ij}}$ into $1$ (Proposition 3.10). The pairs now commute, and the product $x_it_i$ has not changed. The Azumaya property is thus reduced to a single pair. Where $H$ is invertible one finds matrices as in the case $\ell=2$. Where $H$ vanishes, $w$ is a nonzero normal element with $w^\ell=0$, so it generates a nilpotent ideal, and this prevents the fibre from being a matrix algebra.

**A Pfaffian.** The matrix of brackets of $V_1,U_1,\dots,V_n,U_n$ has Pfaffian $\theta^n(-1)^{n(\ell-1)}H_1\cdots H_n$ (Proposition 3.15). The cross terms do not contribute. The computation is made over a generic polynomial ring over $\Z$, since the usual shortcut through the top power $\pi^{\wedge n}$ of the bivector fails in small characteristic.

**Killing the nilpotent part.** Over a point, the elements $w_i$ with $i\in I$, and the $x_i,t_i$ with $h_i=U_i=V_i=0$ there, are normal and nilpotent, so they act as zero on simple modules. The quotient by them is a matrix algebra of size $\ell^{\lvert J\rvert}$ tensored with a twisted group algebra of $(\Z/\ell)^I$, and the twist is $C_{II}$ up to signs (Proposition 3.19). Counting its simple modules is linear algebra modulo $\ell$, as with the signs above.

## How the results depend on each other

```tikz The part on section ideals. An arrow means "is used in". Parts of Theorem A are in green, examples in orange.
\begin{tikzpicture}[every node/.style={draw,rounded corners=2pt,align=flush center,font=\small,inner sep=5pt,text width=3.3cm},thm/.style={draw=leaf,fill=tint},exm/.style={draw=ochre,fill=sand},>={Stealth[length=5pt]},line width=.6pt]
\node (p22) at (4.4,0) {Proposition 2.2\\ $\delta=u(\mathrm{id}-\sigma)$};
\node (l27) at (4.4,-1.8) {Lemma 2.7\\ $s=t-u$, kernel $J_\delta$};
\node (p24) at (8.8,-1.8) {Proposition 2.4\\ $u$ is homogeneous};
\node (p29) at (0,-3.6) {Proposition 2.9\\ commutator ideal};
\node (p213) at (4.4,-3.6) {Proposition 2.13\\ leading coefficients};
\node[thm] (p226) at (8.8,-3.6) {Prop.\ 2.26, Thm A(4)\\ $J_\delta$ is homogeneous};
\node[thm] (a1) at (0,-5.4) {Theorem A(1)\\ intrinsic description};
\node (p215) at (4.4,-5.4) {Proposition 2.15\\ degree one generation};
\node[exm] (e224) at (8.8,-5.4) {Example 2.24\\ cone, two generators};
\node[thm] (a2) at (0,-7.2) {Theorem A(2)\\ anti-integral elements};
\node (p222) at (4.4,-7.2) {Proposition 2.22\\ when $J_\delta$ is principal};
\node[exm] (e225) at (8.8,-7.2) {Example 2.25\\ $w=h+xt$};
\node (p217) at (0,-9) {Proposition 2.17\\ integrally closed case};
\node[thm] (a3) at (4.4,-9) {Cor.\ 2.23, Thm A(3)\\ class of the poles};
\draw[->] (p22)--(l27); \draw[->] (p22)--(p24);
\draw[->] (l27)--(p29); \draw[->] (l27)--(p213); \draw[->] (l27)--(p226); \draw[->] (p24)--(p226);
\draw[->] (p29)--(a1); \draw[->] (p213)--(p215); \draw[->] (p215)--(e224); \draw[->] (p215)--(a2);
\draw[->] (p215)--(p222); \draw[->] (p222)--(e225); \draw[->] (p217)--(a2); \draw[->] (p217)--(a3); \draw[->] (p222)--(a3);
\end{tikzpicture}
```

The left branch gives the intrinsic description of $J_\delta$ and uses only the congruence above. The middle branch is about generators (part 2 also uses Proposition 2.13 directly), and Proposition 2.17 brings in the hypothesis on $R$. The right branch keeps track of the grading.

```tikz The part on quantized Weyl algebras and, in the last row, the independent part on derivations. Theorems are in green, examples in orange.
\begin{tikzpicture}[every node/.style={draw,rounded corners=2pt,align=flush center,font=\small,inner sep=5pt,text width=3.3cm},thm/.style={draw=leaf,fill=tint},exm/.style={draw=ochre,fill=sand},>={Stealth[length=5pt]},line width=.6pt]
\node (p36) at (4.4,0) {Proposition 3.6\\ basis of monomials};
\node (l37) at (4.4,-1.8) {Lemma 3.7\\ $w_i$ normal, $w_i^\ell=H_i$};
\node (p38) at (8.8,-1.8) {Proposition 3.8\\ centre, freeness};
\node (p315) at (0,-3.6) {Proposition 3.15\\ bracket and Pfaffian};
\node (p316) at (4.4,-3.6) {Proposition 3.16\\ Poisson rank};
\node (p39) at (8.8,-3.6) {Proposition 3.9\\ one pair, any base};
\node[exm] (ex) at (0,-5.4) {Examples 3.20, 3.21\\ rank against modules};
\node[thm] (D) at (4.4,-5.4) {Theorem D\\ central fibres};
\node (p310) at (8.8,-5.4) {Proposition 3.10\\ commuting pairs};
\node (p319) at (4.4,-7.2) {Proposition 3.19\\ simple modules};
\node (c311) at (8.8,-7.2) {Corollary 3.11\\ Azumaya locus};
\node (p317) at (0,-9) {Proposition 3.17\\ form $\omega$, its residues};
\node[thm] (C) at (4.4,-9) {Theorem C\\ residues compared};
\node (p313) at (8.8,-9) {Proposition 3.13\\ Brauer class, residues};
\node[thm] (B) at (8.8,-10.8) {Theorem B\\ algebra over its centre};
\node (p42) at (0,-12.8) {Proposition 4.2\\ case $\delta(a)=1$, $\delta^p=0$};
\node (p43) at (4.4,-12.8) {Proposition 4.3\\ restricted derivations};
\node[thm] (E) at (8.8,-12.8) {Theorem E\\ locus where $\delta\neq0$};
\draw[->] (p36.west) -| (p315.north); \draw[->] (p36)--(p38); \draw[->] (l37)--(p38); \draw[->] (l37)--(p315); \draw[->] (l37)--(p39);
\draw[->] (p38)--(p39); \draw[->] (p315)--(p316); \draw[->] (p316)--(D); \draw[->] (p39)--(p310);
\draw[->] (p310)--(p319); \draw[->] (p319)--(D); \draw[->] (D)--(ex); \draw[->] (p310)--(c311); \draw[->] (c311)--(p313);
\draw[->] (c311)--(C); \draw[->] (p313)--(C); \draw[->] (p317)--(C); \draw[->] (p313)--(B);
\draw[->] (p315.west)-- ++(-.4,0) |- (p317.west);
\draw[->] (p42)--(p43); \draw[->] (p43)--(E);
\end{tikzpicture}
```

Almost everything in the second graph rests on Proposition 3.6 and Lemma 3.7. The right-hand column is the algebra and the left-hand column is the Poisson geometry. They meet in Theorem C, where residues are compared, and in Theorem D, where the rank and the simple modules are read from the same matrix. Part 5 of Theorem B comes from a separate discriminant computation (Proposition 3.14) based on Proposition 3.8.

Theorem A is not used in these proofs. Its role is to explain where $w$ comes from: Example 2.25 identifies it as the generator of a section ideal. The link with the centre is general. When $\sigma$ has finite order $m$, the $m$-th power of a normal generator of the section ideal is always central.

## What it allows one to do

Theorem A turns a proof of non-simplicity into a computation. Given an Ore extension of a commutative ring with $\sigma\neq\mathrm{id}$, one finds $u$, then its denominators, and obtains explicit elements of a proper ideal. Over a Krull domain, whether one element suffices becomes a question about divisor classes, for which there are standard tools.

For algebras at roots of unity, Theorem B gives the generic Brauer class explicitly. Theorem D gives the dimension and the number of all simple modules when the cross parameters are powers of the same root of unity, including over points where several divisors meet. Theorem C separates what belongs to the algebra from what belongs to the chosen deformation of it.

::: plain Summary
A forbidden change of variable leaves an ideal in the algebra, and the paper describes this ideal from the inside. For quantized Weyl algebras the ideal is generated by one element per pair of variables, and at a root of unity the powers of these elements mark exactly the points where the algebra stops being a family of matrix algebras. The Poisson bracket on the centre degenerates at the same points, but its rank there does not tell which modules appear.
:::

The coincidence between ramification and the non-Azumaya locus is special to this family. The paper recalls an order in $M_2(k[x])$, the matrices whose lower left entry is divisible by $x$, that fails to be Azumaya at $x=0$ although its generic Brauer class is trivial.

## References

- Y. Ait Mohamed, *Section ideals and ramification of Ore extensions*, [arXiv:2612.13493](https://arxiv.org/abs/2612.13493), 2026.
- Y. Ait Mohamed, *Group-graded Ore extensions and graded simplicity*, [arXiv:2609.38131](https://arxiv.org/abs/2609.38131), 2026.
- K. A. Brown, I. Gordon, *Poisson orders, symplectic reflection algebras and representation theory*, J. Reine Angew. Math. 559 (2003), 193–216.
- K. A. Brown, M. T. Yakimov, *Azumaya loci and discriminant ideals of PI algebras*, Adv. Math. 340 (2018), 1219–1255.
- S. Bera, S. Mukherjee, *Simple modules and Azumaya loci over the PI quantized Weyl algebras*, [arXiv:2310.04048](https://arxiv.org/abs/2310.04048), 2023.
- K. Chan, A. A. Young, J. J. Zhang, *Discriminant formulas and applications*, Algebra Number Theory 10 (2016), 557–596.
- J. Levitt, M. Yakimov, *Quantized Weyl algebras at roots of unity*, Israel J. Math. 225 (2018), 681–719.
- S. Oda, J. Sato, K. Yoshida, *High degree anti-integral extensions of Noetherian domains*, Osaka J. Math. 30 (1993), 119–135.
- J. Öinert, J. Richter, S. D. Silvestrov, *Maximal commutative subrings and simplicity of Ore extensions*, J. Algebra Appl. 12 (2013), 1250192.
- P. Revoy, *Algèbres de Weyl en caractéristique p*, C. R. Acad. Sci. Paris Sér. A-B 276 (1973), A225–A228.
