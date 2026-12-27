---
title: When a derivation forces a graded ring to commute
date: 2026-12-27
order: 10
category: Papers explained
papertitle: On graded rings with homogeneous derivations
doi: 10.33044/revuma.4934
status: Published in Revista de la Unión Matemática Argentina
tags: noncommutative algebra, graded rings, derivations
summary: On some rings, a single map that obeys the product rule is enough to prove that all products commute, and for graded rings part of the hypothesis has to be checked only on homogeneous elements.
---

Differentiation obeys the product rule $(fg)'=f'g+fg'$. Other rings also have maps obeying this rule. For square matrices, each matrix $a$ gives the map $x\mapsto ax-xa$. Such maps are called derivations, and in 1957 Posner proved that they can detect commutativity. Suppose that a ring has no zero divisors, or more generally that it is *prime*, a condition explained below. If a nonzero derivation $d$ is such that $d(x)$ commutes with $x$ for every $x$, then the whole ring is commutative.

The hypothesis of primeness excludes some very small rings. Take the matrices $\begin{pmatrix}a&b\\b&a\end{pmatrix}$ with real entries. They have the form $a+bg$, where $g=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ and $g^2=1$. The product $(1+g)(1-g)$ is $0$, although neither factor is $0$. But now sort the elements into two parts, the multiples of $1$ and the multiples of $g$. Inside each part, every nonzero element is invertible. The zero divisors appear only when the two parts are mixed.

Many rings come with such a sorting, called a grading. The paper asks whether Posner's theorem, and others like it, still hold when primeness is tested only on elements that lie in one part. The answer is yes for derivations that respect the parts. The condition on $d(x)$ and $x$, on the other hand, still has to be checked on mixed elements.

<!--more-->

## The problem in simple words

In a ring, the product $xy$ may differ from the product $yx$. To prove that a ring is commutative, one would have to compare these products for all pairs of elements. Posner's theorem gives a shorter way. It is enough to find one map $d$ that is not zero, that satisfies the product rule of the derivative, and such that each element commutes with its image.

The theorem has a hypothesis on the ring, called primeness, which says that two nonzero elements cannot annihilate each other. Some natural rings fail this hypothesis, but only because of elements that are sums of parts of different kinds. If the ring is sorted into parts, and we look only at elements of a single part, the hypothesis is satisfied. The aim of the paper is to prove the theorems for these rings too.

We first explain, on two by two matrices, why a derivation gives information on commutativity. We then define rings sorted into parts, state the theorems, and show the main steps of the proofs. The proofs use only the product rule and one observation on degrees, so they can be followed line by line.

```tikz The ring of the matrices $a+bg$, drawn as a plane with coordinates $a$ and $b$. The two parts of the grading are the green axes. The zero divisors fill the two red diagonals, which meet the axes only at $0$.
\begin{tikzpicture}[>=Stealth,line width=.6pt,every node/.style={font=\small}]
\draw[rust,line width=1.1pt] (-2.1,-2.1)--(2.1,2.1);
\draw[rust,line width=1.1pt] (-2.1,2.1)--(2.1,-2.1);
\draw[leaf,line width=1.4pt] (-2.8,0)--(2.8,0);
\draw[leaf,line width=1.4pt] (0,-2.4)--(0,2.4);
\fill (0,0) circle (2pt);
\fill[leaf] (1.3,0) circle (2.4pt) (0,1.3) circle (2.4pt);
\fill[rust] (1.3,1.3) circle (2.4pt) (1.3,-1.3) circle (2.4pt);
\node[below=3pt] at (1.3,0) {$1$};
\node[left=3pt] at (0,1.3) {$g$};
\node[right=4pt] at (1.3,1.3) {$1+g$};
\node[right=4pt] at (1.3,-1.3) {$1-g$};
\node[leaf,right,align=left] at (2.9,0) {multiples of $1$\\ all invertible except $0$};
\node[leaf,above] at (0,2.45) {multiples of $g$, all invertible except $0$};
\node[rust,right,align=left] at (2.9,-1.7) {$(1+g)(1-g)=0$};
\end{tikzpicture}
```

## Why a derivation can detect commutativity

A **derivation** of a ring $R$ is a map $d\colon R\to R$ that respects sums and satisfies $d(xy)=d(x)y+xd(y)$. The derivative of polynomials is the first example. Noncommutative rings have many others, because every element $a$ gives the *inner* derivation $x\mapsto[a,x]$, where $[a,x]=ax-xa$ is the **commutator** of $a$ and $x$. The commutator is $0$ exactly when $a$ and $x$ commute.

The **centre** $Z(R)$ is the set of the elements that commute with everything. Posner's hypothesis is slightly weaker than the one quoted above. It says that $[d(x),x]$ lies in $Z(R)$ for every $x$.

Why should this force commutativity? In the commutator $[d(x),x]$, both entries depend on $x$. Replace $x$ by a sum $x+y$ and then by a product, and the product rule turns one condition on each $x$ into many relations between different elements. In a ring with few zero divisors, these relations leave only two possibilities: $d=0$, or all commutators vanish.

Let us see how this starts. Write $f(x)=[d(x),x]$ and suppose that $f(x)=0$ for every $x$. For a sum we find
$$f(x+y)=f(x)+f(y)+[d(x),y]+[d(y),x].$$
The first three terms are zero, so $[d(x),y]+[d(y),x]=0$ for all $x$ and $y$. We began with a condition on one element, and we now have a relation between any two elements. This relation is the starting point of the proof given at the end of the post.

::: example Two by two matrices
Let $R=M_2(\mathbb R)$, let $e_{ij}$ be the matrix with a single $1$ in position $(i,j)$, and let $d(x)=[e_{11},x]$. A direct computation gives
$$d\begin{pmatrix}a&b\\c&e\end{pmatrix}=\begin{pmatrix}0&b\\-c&0\end{pmatrix}.$$
Take $x=\alpha e_{11}+\beta e_{12}$ with $\alpha,\beta\in\mathbb R$. Then $d(x)=\beta e_{12}$ and
$$[d(x),x]=\beta e_{12}(\alpha e_{11}+\beta e_{12})-(\alpha e_{11}+\beta e_{12})\beta e_{12}=-\alpha\beta\,e_{12}.$$
This is not central when $\alpha\beta\neq0$. Since $R$ is a noncommutative prime ring, Posner's theorem says that every nonzero derivation of $R$ must fail in this way for some $x$.
:::

## Where the question comes from

Posner proved two theorems in 1957. The first concerns products of derivations. In a prime ring of characteristic different from $2$, if $d_1d_2$ is a derivation, then $d_1=0$ or $d_2=0$. The second is the commutativity theorem. Herstein showed in 1979 that commuting values, $[d(x),d(y)]=0$ for all $x,y$, also have strong consequences.

Later work weakened the hypothesis on the ring or changed the identity. Bell and Martindale (1987) extended Posner's second theorem to semiprime rings and one-sided ideals. There, commutativity is replaced by the existence of a nonzero central ideal. Daif (1998) did the same for Herstein's condition. Ashraf and Rehman (2001) studied identities such as $d(x)d(y)\pm xy\in Z(R)$.

On the graded side, Kanunnikov introduced homogeneous derivations in 2018. He proved that if a gr-prime ring has a homogeneous derivation with $[d(x),d(y)]=0$ for all $x,y$, then the ring is commutative or $d^2=0$. In characteristic different from $2$ the second case reduces to $d=0$. The paper takes up the other theorems of this list for graded rings.

## Rings sorted by degree

Let $G$ be an abelian group. A ring $R$, not necessarily with identity, is **graded** by $G$ if it is a direct sum of additive subgroups $R_g$, one for each $g\in G$, such that $R_gR_h\subseteq R_{gh}$. Polynomials graded by their degree are the model, with $G=\Z$. An element of a single $R_g$ is called **homogeneous**, and the set of homogeneous elements is $\mathcal H(R)=\bigcup_gR_g$. Every element is a finite sum of homogeneous ones in a unique way. A **graded ideal** is an ideal that contains the homogeneous parts of each of its elements.

In the ring of the opening, $G$ has two elements. The multiples of $1$ have degree $0$ and the multiples of $g$ have degree $1$, with $1+1=0$ because $g^2=1$.

Matrices can be graded too. In $M_2(\mathbb R)$, give the diagonal matrices degree $0$, the matrix $e_{21}$ degree $1$ and the matrix $e_{12}$ degree $3$, with degrees in $\Z/4$. The product $e_{12}e_{21}=e_{11}$ has degree $3+1=0$, as it should.

```tikz The $\mathbb Z/4$-grading of $M_2(\mathbb R)$. Left: the degree of each entry (no matrix has degree $2$). Right: the derivation $x\mapsto[e_{11},x]$ multiplies each entry by the number shown.
\begin{tikzpicture}[line width=.6pt,every node/.style={font=\small}]
\begin{scope}
\fill[tint] (0,1) rectangle (1.3,2) (1.3,0) rectangle (2.6,1);
\fill[sand] (1.3,1) rectangle (2.6,2);
\fill[mute!30] (0,0) rectangle (1.3,1);
\draw (0,0) grid[xstep=1.3,ystep=1] (2.6,2);
\node at (.65,1.5) {$0$}; \node at (1.95,1.5) {$3$}; \node at (.65,.5) {$1$}; \node at (1.95,.5) {$0$};
\node at (1.3,-.45) {degree};
\end{scope}
\begin{scope}[xshift=5.2cm]
\fill[tint] (0,1) rectangle (1.3,2) (1.3,0) rectangle (2.6,1);
\fill[sand] (1.3,1) rectangle (2.6,2);
\fill[mute!30] (0,0) rectangle (1.3,1);
\draw (0,0) grid[xstep=1.3,ystep=1] (2.6,2);
\node at (.65,1.5) {$\times 0$}; \node at (1.95,1.5) {$\times 1$}; \node at (.65,.5) {$\times(-1)$}; \node at (1.95,.5) {$\times 0$};
\node at (1.3,-.45) {effect of $[e_{11},\,\cdot\,]$};
\end{scope}
\end{tikzpicture}
```

## Prime and gr-prime

In a commutative ring, one asks that $ab=0$ imply $a=0$ or $b=0$. For matrices this is too much, since $e_{12}e_{12}=0$. The right replacement puts the whole ring between the two factors. A ring is **prime** if $aRb=0$ implies $a=0$ or $b=0$, where $aRb=0$ means that $arb=0$ for every $r\in R$. It is **semiprime** if $aRa=0$ implies $a=0$. The ring $M_2(\mathbb R)$ is prime. If $a$ and $b$ are nonzero matrices, some $r$ sends a vector of the image of $b$ outside the kernel of $a$.

::: definition Gr-prime and gr-semiprime rings
The ring $R$ is **gr-prime** if, for homogeneous $a$ and $b$, $aRb=0$ implies $a=0$ or $b=0$. It is **gr-semiprime** if, for homogeneous $a$, $aRa=0$ implies $a=0$.
:::

Only the word "homogeneous" has been added. The following small rings show the difference.

| ring | grading | what happens |
|:--|:--|:--|
| $M_2(\mathbb R)$ | by $\Z/4$, as above | prime, hence gr-prime |
| matrices $a+bg$, with $a,b\in\mathbb R$ | $1$ in degree $0$, $g$ in degree $1$ | gr-prime, not prime |
| $\mathbb C[X]\times M_2(\mathbb C)$ | $X^n$ in degree $n$, $M_2(\mathbb C)$ in degree $0$ | gr-semiprime, not gr-prime |
| upper triangular real matrices | diagonal in degree $0$, $e_{12}$ in degree $1$ | not gr-semiprime |

For the second row, a homogeneous nonzero $a$ is invertible, so $aRb=0$ forces $b=0$. On the other hand $(1+g)R(1-g)=0$, because the ring is commutative and $(1+g)(1-g)=0$. In the third row, the homogeneous elements $(1,0)$ and $(0,1)$ satisfy $(1,0)R(0,1)=0$. In the last row, $e_{12}Re_{12}=0$.

```tikz The four conditions. Each double arrow is an implication. A grey label names a ring for which the converse fails.
\begin{tikzpicture}[>=Stealth,line width=.6pt,b/.style={draw,rounded corners=2pt,font=\small,inner sep=6pt,minimum width=2.4cm}]
\node[b] (p) at (0,0) {prime};
\node[b,fill=tint,draw=leaf] (gp) at (6,0) {gr-prime};
\node[b] (s) at (0,-2.4) {semiprime};
\node[b,fill=tint,draw=leaf] (gs) at (6,-2.4) {gr-semiprime};
\draw[double,double distance=1.6pt,->] (p)--(gp);
\draw[double,double distance=1.6pt,->] (s)--(gs);
\draw[double,double distance=1.6pt,->] (p)--(s);
\draw[double,double distance=1.6pt,->] (gp)--(gs);
\node[mute!70!black,font=\small,above=3pt] at (3,0) {matrices $a+bg$};
\node[mute!70!black,font=\small,right=4pt] at (0,-1.2) {matrices $a+bg$};
\node[mute!70!black,font=\small,right=4pt] at (6,-1.2) {$\mathbb C[X]\times M_2(\mathbb C)$};
\end{tikzpicture}
```

## Derivations that respect the parts

::: definition Homogeneous derivation (Kanunnikov)
A derivation $d$ of $R$ is **homogeneous** if $d(r)$ is homogeneous for every homogeneous $r$.
:::

The derivative of polynomials is homogeneous, since it sends $X^n$ to $nX^{n-1}$. An inner derivation $x\mapsto[c,x]$ is homogeneous when $c$ is, because $G$ is abelian and so $cx$ and $xc$ have the same degree. For other elements it may fail. Example 2.5 of the paper takes $M_2(\mathbb R)$ with the $\Z/4$-grading above and the inner derivation given by $\begin{pmatrix}2&1\\4&3\end{pmatrix}$. It sends $7e_{21}$ to $\begin{pmatrix}7&0\\7&-7\end{pmatrix}$, which has parts in degrees $0$ and $1$.

The definition does not ask that $d$ move every degree by the same amount. In Example 3.6, on upper triangular matrices graded by $\Z/2$, the derivation $\begin{pmatrix}a&b\\0&c\end{pmatrix}\mapsto(a+b-c)\,e_{12}$ sends both degrees to degree $1$.

```tikz How three derivations move degrees. A homogeneous derivation has at most one arrow leaving each degree. In the third picture, two arrows leave degree $1$. Zero maps are not drawn.
\begin{tikzpicture}[>=Stealth,line width=.8pt,every node/.style={font=\small}]
\begin{scope}
\node (a0) at (0,0) {$0$}; \node (a1) at (1,0) {$1$}; \node (a3) at (2.5,0) {$3$};
\draw[leaf,->] (a1) to[out=-35,in=35,looseness=7] (a1);
\draw[leaf,->] (a3) to[out=-35,in=35,looseness=7] (a3);
\node[align=center] at (1.4,-1.2) {$[e_{11},\,\cdot\,]$ on $M_2(\mathbb R)$\\ homogeneous};
\end{scope}
\begin{scope}[xshift=5.6cm]
\node (b0) at (0,0) {$0$}; \node (b1) at (1.6,0) {$1$};
\draw[leaf,->] (b0)--(b1);
\draw[leaf,->] (b1) to[out=-35,in=35,looseness=7] (b1);
\node[align=center] at (.8,-1.2) {$(a+b-c)\,e_{12}$\\ homogeneous, no fixed shift};
\end{scope}
\begin{scope}[xshift=10.2cm]
\node (c0) at (0,0) {$0$}; \node (c1) at (1.6,0) {$1$};
\draw[rust,->] (c1)--(c0);
\draw[rust,->] (c1) to[out=-35,in=35,looseness=7] (c1);
\node[align=center] at (.8,-1.2) {Example 2.5 on $e_{21}$\\ not homogeneous};
\end{scope}
\end{tikzpicture}
```

Derivations that do have a fixed shift play a special role in another question, the grading of [differential polynomial rings](graded-differential-polynomial-rings.html).

## What cannot be tested on homogeneous elements

Primeness will be required only for homogeneous elements. One may hope to do the same with the condition on $d$. The matrix example shows that this is impossible.

Take again $d(x)=[e_{11},x]$ on $M_2(\mathbb R)$ with its $\Z/4$-grading. If $r$ is homogeneous, then $d(r)$ is $0$, $r$ or $-r$, so $[d(r),r]=0$. The condition holds on all homogeneous elements of a noncommutative prime ring. It fails on the sum $e_{11}+e_{12}$ of two of them. The theorems below therefore assume their identities for all elements of $R$, or of an ideal of $R$.

```tikz The elements $x=\alpha e_{11}+\beta e_{12}$ of $M_2(\mathbb R)$. The commutator $[d(x),x]=-\alpha\beta\,e_{12}$ vanishes on the green axes, which are the homogeneous elements of this plane. It is constant and nonzero along each red curve.
\begin{tikzpicture}[line width=.6pt,every node/.style={font=\small}]
\foreach \k in {.35,1,2}{
\draw[rust,domain={\k/2.2}:2.6,smooth,samples=40,variable=\t] plot ({\t},{\k/\t});
\draw[rust,domain={\k/2.2}:2.6,smooth,samples=40,variable=\t] plot ({-\t},{-\k/\t});
\draw[rust,domain={\k/2.2}:2.6,smooth,samples=40,variable=\t] plot ({-\t},{\k/\t});
\draw[rust,domain={\k/2.2}:2.6,smooth,samples=40,variable=\t] plot ({\t},{-\k/\t});}
\draw[leaf,line width=1.4pt] (-2.9,0)--(2.9,0);
\draw[leaf,line width=1.4pt] (0,-2.4)--(0,2.4);
\fill (1,1) circle (2.2pt);
\draw[mute] (1.08,1.06)--(3.0,1.9);
\node[right] at (3.0,1.95) {$e_{11}+e_{12}$, where $[d(x),x]=-e_{12}$};
\node[leaf,right] at (3.0,0) {multiples of $e_{11}$, where $[d(x),x]=0$};
\node[leaf,above] at (0,2.4) {multiples of $e_{12}$};
\end{tikzpicture}
```

::: plain
A graded ring is a ring whose elements are sorted into parts, and mixed elements are sums of elements from several parts. Two kinds of conditions occur in this subject. The condition that says "the ring has few zero divisors" may be tested part by part, and this admits more rings than the classical theorems do. The condition that says "$d(x)$ commutes with $x$" must be tested on mixed elements as well, since it can hold on every part of a ring that is not commutative.
:::

## The theorems over gr-prime rings

In this section, we state the four theorems for gr-prime rings and test them on small examples. The proofs are explained in the next section.

The first result answers a preliminary question. Composing two derivations usually does not give a derivation, because $(fg)''=f''g+2f'g'+fg''$ contains a middle term. When can it happen?

::: theorem Theorem 3.1 (Posner's first theorem, graded)
Let $R$ be a gr-prime ring of characteristic different from $2$, and let $d_1$, $d_2$ be derivations of $R$, at least one of which is homogeneous. If $d_1d_2$ is a derivation, then $d_1=0$ or $d_2=0$.
:::

It happens only in the trivial case. Characteristic $2$ must be excluded, as the middle term $2f'g'$ suggests. Take the matrices $a+bg$ of the opening with entries in $\Z/2$ in place of $\mathbb R$. They form a gr-prime ring, and $d(a+bg)=bg$ is a homogeneous derivation with $d\circ d=d$. So $d\circ d$ is a derivation, although $d\neq0$.

The derivative of polynomials shows what happens. Applied twice to $x\cdot x$ it gives $2$. If the second derivative satisfied the product rule, the result would be $x''\,x+x\,x''=0$. The two values differ, so the second derivative is not a derivation. The theorem says that this failure is the rule in every gr-prime ring of characteristic different from $2$.

For the second theorem of Posner, one more condition enters. An abelian group is **2-torsion free** if $2x=0$ holds only for $x=0$. Every algebra over $\mathbb R$ or $\mathbb C$ has this property, and so does every algebra over a field of characteristic different from $2$. The alternative condition concerns the degrees. The group $G$ has no element of order $2$ if $g^2=e$ holds only for the neutral element $e$. This is the case of $\Z$ and $\Z/3$, and it is not the case of $\Z/2$ or $\Z/4$. It is enough that one of the two conditions holds.

::: theorem Theorem 3.3 (Posner's second theorem, graded)
Let $R$ be a gr-prime ring, and assume that $R$ is 2-torsion free or that $G$ has no element of order $2$. Let $I$ be a nonzero graded ideal and $d$ a nonzero homogeneous derivation of $R$ such that $[d(x),x]\in Z(R)$ for all $x\in I$. Then $R$ is commutative.
:::

The condition is imposed only on $I$, and the conclusion concerns all of $R$. If $[d(x),x]=0$ for all $x\in I$, the assumption on $R$ or $G$ is not needed.

We can test the statement on $M_2(\mathbb R)$ with the $\Z/4$-grading and $d(x)=[e_{11},x]$. The ring is gr-prime and has no 2-torsion, and $d$ is homogeneous and nonzero. Since the ring is not commutative, the hypothesis on $[d(x),x]$ must be false. We have already found an element for which it is false, namely $x=e_{11}+e_{12}$, where $[d(x),x]=-e_{12}$ is not central.

The word "gr-prime" cannot be dropped. Let $R=\mathbb C[X]\times M_2(\mathbb C)$, graded by $\Z$ with $X^n$ in degree $n$, the diagonal matrices in degree $0$, $e_{12}$ in degree $1$ and $e_{21}$ in degree $-1$. Let $d(P,M)=(P',0)$. This derivation is homogeneous and nonzero, and $[d(x),x]=0$ for all $x$, because $d(x)$ is central. The ring is not commutative. The derivation lives on the first factor and sees nothing of the second.

The next theorem compares the values of two derivations.

::: theorem Theorem 3.5 (after Herstein)
Let $R$ be a gr-prime ring of characteristic different from $2$, and let $d_1$, $d_2$ be nonzero homogeneous derivations with $[d_1(x),d_2(y)]\in Z(R)$ for all $x,y\in R$. Then $R$ is commutative.
:::

With the trivial grading, in which every element has degree $0$, this gives a statement about ordinary prime rings with two derivations (Corollary 3.7). Characteristic $2$ is again an exception. Let $F$ be a field of characteristic $2$ and let $d=[e_{12},\,\cdot\,]$ on $M_2(F)$, with the $\Z/4$-grading above. For $x=\begin{pmatrix}a&b\\c&e\end{pmatrix}$ one finds
$$d(x)=c\begin{pmatrix}1&0\\0&1\end{pmatrix}+(a+e)\,e_{12}.$$
All these values commute with each other, although $d\neq0$ and $M_2(F)$ is prime and not commutative. Here $d^2=0$, which is the second case in Kanunnikov's theorem.

The last theorem of this group concerns an identity in which the product $xy$ itself appears.

::: theorem Theorem 3.8 (a differential identity)
Let $R$ be a gr-prime ring and $I$ a nonzero graded ideal. If two homogeneous derivations satisfy $d_1(x)d_2(y)+xy\in Z(R)$ for all $x,y\in I$, or $d_1(x)d_2(y)-xy\in Z(R)$ for all $x,y\in I$, then $R$ is commutative.
:::

In this theorem the derivations may be zero. The hypothesis then says that all products $xy$ with $x,y\in I$ are central, which is already enough. Without gr-primeness this fails. In the ring of the real matrices $\begin{pmatrix}a&b\\0&0\end{pmatrix}$, with $a$ in degree $0$ and $b$ in degree $1$, let $I$ be the ideal of the multiples of $e_{12}$ and let $d_1=d_2=0$. All products of two elements of $I$ are $0$, but $[e_{11},e_{12}]=e_{12}$.

## One homogeneous factor suffices

The proofs begin as in the classical case, with substitutions that lead to an identity of the form $aRb=0$. In a gr-prime ring this gives information only if we can reach homogeneous elements. The following fact does most of the work.

::: theorem Proposition 2.1(1)
Let $R$ be gr-prime and $aRb=0$, where at least one of $a$, $b$ is homogeneous. Then $a=0$ or $b=0$.
:::

Suppose that $b\neq0$ is homogeneous and write $a=\sum_ga_g$. For homogeneous $r$, the terms $a_grb$ of the sum $arb=0$ have different degrees, so each of them vanishes. Hence $a_gRb=0$, and $a_g=0$ for every $g$.

In the ring of the opening, take $a=1+g$, which is not homogeneous. Suppose that $aRb=0$ for a homogeneous $b$. Then $(1+g)\,b=0$. If $b$ is a multiple of $1$, the terms $b$ and $gb$ lie in different parts, so each of them is zero and $b=0$. The same argument applies if $b$ is a multiple of $g$. The product $(1+g)(1-g)=0$ is not a counterexample, because $1-g$ is not homogeneous either.

```tikz Why one homogeneous factor is enough. The parts $a_g$, $a_h$, $a_k$ of $a$ have different degrees. Multiplying by homogeneous $r$ and $b$ keeps them in different boxes, so a sum equal to $0$ is $0$ in each box.
\begin{tikzpicture}[>=Stealth,line width=.6pt,every node/.style={font=\small}]
\foreach \x/\l in {0/g,2.6/h,5.2/k}{
\draw[draw=leaf,fill=tint,rounded corners=2pt] (\x-.85,1.6) rectangle (\x+.85,2.3);
\node at (\x,1.95) {$a_\l$};
\draw[->] (\x,1.5)--(\x,.8);
\draw[draw=leaf,fill=tint,rounded corners=2pt] (\x-.85,0) rectangle (\x+.85,.7);
\node at (\x,.35) {$a_\l\,r\,b$};
\node[rust] at (\x,-.4) {$=0$};}
\foreach \x in {1.3,3.9}{\node at (\x,1.95) {$+$};\node at (\x,.35) {$+$};}
\node[left] at (-1,1.95) {$a\;=$};
\node[left] at (-1,.35) {$0=arb\;=$};
\node[mute!70!black,right,align=left] at (5.4,1.15) {multiply by $r$ and $b$,\\ both homogeneous};
\end{tikzpicture}
```

### Theorem 3.1, almost by hand

Suppose that $d_1d_2$ is a derivation. Expand $d_1d_2(xz)$ with the product rule for $d_2$ and then for $d_1$, and compare with the product rule for $d_1d_2$. Two terms remain:
$$d_2(x)d_1(z)+d_1(x)d_2(z)=0\qquad(x,z\in R).$$
Replace $x$ by $xy$. By the product rule, $d_2(xy)\,d_1(z)=d_2(x)\,y\,d_1(z)+x\,d_2(y)\,d_1(z)$, and similarly with $d_1$ and $d_2$ exchanged. The two terms that begin with $x$ add up to $x\,\bigl(d_2(y)d_1(z)+d_1(y)d_2(z)\bigr)$, which is zero by the relation we started from. The other two terms give
$$d_2(x)\,y\,d_1(z)+d_1(x)\,y\,d_2(z)=0\qquad(x,y,z\in R).$$

Take $z=x$. Replacing $y$ by $s\,d_2(x)\,t$ and using the identity twice leads to $2\,d_2(x)\,s\,d_1(x)\,t\,d_2(x)=0$, and the factor $2$ can be removed. Take $d_2$ to be the homogeneous derivation and $x=r$ homogeneous. Then $d_2(r)$ is homogeneous, and two applications of Proposition 2.1 give $d_1(r)=0$ or $d_2(r)=0$.

The alternative could still depend on $r$. Suppose that $u$ and $v$ are homogeneous with $d_1(u)=0\neq d_2(u)$ and $d_2(v)=0\neq d_1(v)$. For $x=u$ and $z=v$ the identity becomes $d_2(u)\,y\,d_1(v)=0$ for all $y$. Since $d_2(u)$ is homogeneous, Proposition 2.1 gives $d_2(u)=0$ or $d_1(v)=0$, a contradiction. So one of the derivations vanishes on all homogeneous elements, hence everywhere. This passage from separate degrees to the whole ring is typical of the graded setting. In the [sequel on generalized derivations](generalized-homogeneous-derivations.html) it becomes a lemma of its own.

### From central to zero

For Theorem 3.3, put $f(x)=[d(x),x]$. The hypothesis says that $f(x)$ is central for $x\in I$. The first task is to show that $f(x)=0$. This is Proposition 2.7, which holds for gr-semiprime rings and graded left ideals under the same assumption on $R$ or $G$. It is proved in three stages.

1. *The square of $f(x)$ is zero.* Since $f(x+y)$ is central, so is $[d(x),y]+[d(y),x]$. For $y=x^2$ this element is $4f(x)x$, and commuting it with $d(x)$ gives $4f(x)^2=0$. For $y=d(x)x$ it is $3f(x)d(x)+d(f(x))x$, and commuting it with $x$ gives $3f(x)^2=0$. Hence $f(x)^2=0$.
2. *Homogeneous elements.* If $r$ is homogeneous, then $f(r)$ is homogeneous and central with square zero. In a gr-semiprime ring, a homogeneous central element with a power equal to $0$ is itself $0$ (Proposition 2.2). So $f(r)=0$.
3. *Sums.* If $r$ and $s$ are homogeneous, then $f(r+s)=[d(r),s]+[d(s),r]$ is a sum $b_1+b_2$ of at most two homogeneous elements. Both are central, because the centre is graded. If they have the same degree, the second stage applies to $f(r+s)$. Otherwise $b_1^2+2b_1b_2+b_2^2=0$. If the three terms have different degrees, each of them vanishes, and $b_1=b_2=0$.

The assumption on $R$ or $G$ is used in the third stage. If $b_1$ and $b_2$ have different degrees $\alpha$ and $\gamma$, the squares $b_1^2$ and $b_2^2$ have the same degree only when $\alpha\gamma^{-1}$ has order $2$. This cannot occur if $G$ has no element of order $2$. If $R$ is 2-torsion free, the part of degree $\alpha\gamma$ gives $b_1b_2=0$. Then multiplying $b_1^2+b_2^2=0$ by $b_1$ gives $b_1^3=0$, so $b_1=0$, and likewise $b_2=0$. Finally, $f(x)$ for an arbitrary $x$ is a sum of terms $f(r)$ and $f(r+s)$ with $r,s$ homogeneous parts of $x$, so $f=0$ on $I$.

### From zero to commutativity

Once $[d(x),x]=0$ on $I$, we have $[d(x),y]+[d(y),x]=0$ for $x,y\in I$, as explained at the beginning. Replace $y$ by $yx$. Since $d(x)$ commutes with $x$, we have
$$\begin{aligned}{}[d(x),yx]&=[d(x),y]\,x,\\ [d(yx),x]&=[d(y),x]\,x+[y,x]\,d(x).\end{aligned}$$
The sum of the two lines is zero, and so is $\bigl([d(x),y]+[d(y),x]\bigr)x$. Hence $[y,x]\,d(x)=0$. Now replace $y$ by $zy$ with $z\in R$. Since $[zy,x]=z[y,x]+[z,x]y$, the first term disappears and we obtain
$$[z,x]\,y\,d(x)=0\qquad(x,y\in I,\ z\in R).$$
For homogeneous $x$, Proposition 2.1 shows that $x$ is central or $d(x)=0$. As in Theorem 3.1, the alternative does not depend on $x$. If $d(I)=0$, then $d=0$ by Lemma 2.6, which is excluded. So $I$ is a nonzero central graded ideal, and Proposition 2.1(3) shows that $R$ is commutative.

## When the ring may split

If $R$ is only gr-semiprime, it may be a product of a commutative ring and a noncommutative one, as in $\mathbb C[X]\times M_2(\mathbb C)$. A derivation living on the first factor says nothing about the second. One can only hope to find a commutative piece somewhere in $R$. The precise form of such a piece is a nonzero graded ideal contained in the centre.

::: theorem Theorem 4.1 (after Bell and Martindale)
Let $R$ be a gr-semiprime ring, and assume that $R$ is 2-torsion free or that $G$ has no element of order $2$. Let $I$ be a nonzero graded left ideal and $d$ a homogeneous derivation of $R$ which is nonzero on $I$ and satisfies $[d(x),x]\in Z(R)$ for all $x\in I$. Then $R$ contains a nonzero central graded ideal.
:::

Again, the assumption on $R$ or $G$ is not needed if $[d(x),x]=0$ for all $x\in I$. When $R$ is gr-prime, the conclusion becomes that $R$ is commutative (Corollary 4.2).

::: theorem Theorem 4.3
Let $R$ be a gr-semiprime ring and $d$ a homogeneous derivation with $d^3\neq0$ and $[d(x),d(y)]=0$ for all $x,y\in R$. Then $R$ contains a nonzero central graded ideal.
:::

::: example A commutative factor
Let $R=\mathbb C[X]\times M_2(\mathbb C)$ and $d(P,M)=(P',0)$, with the $\Z$-grading of the previous section. All values of $d$ are central, and $d^3\neq0$ since $d^3(X^3,0)=(6,0)$. So $d$ satisfies the hypotheses of both theorems, with $I=R$ in the first. The central graded ideal is visible: it is $\mathbb C[X]\times0$.
:::

The proof of Theorem 4.1 looks at $R$ through its gr-prime ideals. These are the proper graded ideals $P$ such that, for graded ideals $J_1$ and $J_2$, $J_1J_2\subseteq P$ implies $J_1\subseteq P$ or $J_2\subseteq P$. In a gr-semiprime ring their intersection is $0$, so an element that lies in all of them is $0$. By Proposition 2.7 we may assume $[d(x),x]=0$ on $I$. Modulo one gr-prime ideal $P$, the argument for Theorem 3.3 then leaves two cases. Either $[I,I]\subseteq P$, or $d(I)\subseteq P$. Which case occurs may depend on $P$.

Let $J$ be the graded left ideal generated by the products $d(r)x$ with $r\in R$ and $x\in I$. It is contained in $I$, so $[J,J]\subseteq P$ in the first case. It is also contained in every $P$ of the second case, since $d(r)x=d(rx)-rd(x)$. In both cases $[J,J]\subseteq P$, and therefore $[J,J]=0$.

```tikz The proof of Theorem 4.1. The gr-prime ideals are of two types, and the elements of $[J,J]$ lie in all of them. Their intersection is $0$.
\begin{tikzpicture}[>=Stealth,line width=.6pt,b/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=6pt}]
\node[b,draw=leaf,fill=tint] (a) at (0,0) {gr-prime ideals $P$ with $[I,I]\subseteq P$\\ here $[J,J]\subseteq P$ because $J\subseteq I$};
\node[b,draw=ochre,fill=sand] (c) at (7,0) {gr-prime ideals $P$ with $d(I)\subseteq P$\\ here $J\subseteq P$, so $[J,J]\subseteq P$};
\node[b] (j) at (3.5,-2) {$[J,J]$ lies in every $P$, so $[J,J]=0$};
\node[b] (z) at (3.5,-3.7) {$J$ is a nonzero graded left ideal\\ contained in the centre};
\draw[->] (a.south)--(j.north west); \draw[->] (c.south)--(j.north east);
\draw[->] (j)--(z);
\end{tikzpicture}
```

It remains to use two facts. If $J$ were $0$, then $d$ would vanish on $I$, which is excluded. And a commutative graded one-sided ideal of a gr-semiprime ring is central, by Proposition 2.2(3). So $J$ is the ideal we look for.

Theorem 4.3 is proved differently. Let $R_d$ be the subring generated by the values of $d$. It is commutative by hypothesis. Since $d^3\neq0$, there is a homogeneous $r$ with $d^3(r)\neq0$, and the ideal generated by $d^3(r)$ is contained in $R_d$. This ideal is graded, nonzero and commutative, hence central by the same Proposition 2.2(3).

::: plain What the results say
Take a map that obeys the product rule and sends each part of a graded ring into a single part. If the map is not zero and each element commutes with its image, or if one of the other identities above holds, the ring cannot be very noncommutative. When the ring cannot be split, it is commutative. When it may split, it contains a commutative piece whose elements commute with everything. Characteristic $2$ needs care, because $2x=0$ then no longer implies $x=0$.
:::

## How the results fit together

```tikz Dependencies between the results. An arrow means "is used in the proof of". Green: the tools for gr-prime rings. Orange: the tools for gr-semiprime rings, with the results that use them.
\begin{tikzpicture}[>=Stealth,line width=.6pt,
 b/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=5pt},
 g/.style={b,draw=leaf,fill=tint},o/.style={b,draw=ochre,fill=sand}]
\node[b] (t31) at (0,0) {Thm 3.1\\ $d_1d_2$ a derivation};
\node[g] (p21) at (4.2,0) {Prop. 2.1\\ $aRb=0$ with one\\ homogeneous factor};
\node[o] (p22) at (10.2,0) {Prop. 2.2\\ no homogeneous central\\ nilpotents};
\node[g] (l28) at (0,-2.6) {Lemma 2.8\\ $[c,d(x)]$ central};
\node[g] (l26) at (4.7,-2.6) {Lemma 2.6\\ $d\ne0$ on $I$};
\node[o] (p27) at (10.2,-2.6) {Prop. 2.7\\ $[d(x),x]$ central\\ implies $[d(x),x]=0$};
\node[b] (t35) at (0,-5.4) {Thm 3.5\\ $[d_1(x),d_2(y)]$ central};
\node[b] (t33) at (3.6,-5.4) {Thm 3.3\\ $[d(x),x]$ central};
\node[b] (t38) at (7,-5.4) {Thm 3.8\\ $d_1(x)d_2(y)\pm xy$};
\node[o] (t41) at (10.3,-5.4) {Thm 4.1\\ central graded ideal};
\node[b] (c37) at (0,-7.4) {Cor. 3.7\\ prime rings};
\draw[->] (p21)--(t31); \draw[->] (p21)--(l28); \draw[->] (p21)--(l26);
\draw[->] ([xshift=-22pt]p21.south)--(t33);
\draw[->] ([xshift=41pt]p21.south)--(t38); \draw[->] (l26)--(t38);
\draw[->] (p22.east)--++(.25,0)|-(t41.east);
\draw[->] ([xshift=46pt]p21.south)--([xshift=-36pt]t41.north);
\draw[->] (p22)--(p27); \draw[->] (l26)--(t33);
\draw[->] (p27)--(t33); \draw[->] (p27)--(t41);
\draw[->] (l28)--(t35); \draw[->] (t33)--(t35); \draw[->] (t35)--(c37);
\end{tikzpicture}
```

Proposition 2.1 feeds nearly everything. Theorem 3.1 needs nothing else, and Theorem 3.8 uses in addition that a nonzero homogeneous derivation does not vanish on $I$ (Lemma 2.6). The assumption "2-torsion free, or no element of order $2$" enters through Proposition 2.7 alone.

For Theorem 3.5, Lemma 2.8 shows that $d_1$ has central values. Then $[d_1(x),x]=0$, and the last part of the proof of Theorem 3.3 applies. This is why Theorem 3.5 asks only that the characteristic be different from $2$. Theorem 4.3 is not drawn. It relies on Proposition 2.2.

## What it is useful for

The results apply to rings that the classical theorems exclude. An example is the ring $R$ of the elements $A+Bg$, where $A,B\in M_2(\mathbb R)$ and $g$ commutes with matrices and satisfies $g^2=1$. With $A$ in degree $0$ and $Bg$ in degree $1$, it is gr-prime. It is not prime, because $(1+g)R(1-g)=0$. Since it is 2-torsion free and not commutative, Theorem 3.3 says that no nonzero homogeneous derivation of $R$ satisfies $[d(x),x]\in Z(R)$ for all $x$.

The same reasoning gives a practical test. Let $R$ be a noncommutative gr-prime ring that is 2-torsion free, or graded by a group without elements of order $2$. To show that a homogeneous derivation $d$ of $R$ is zero, it is enough to check that $[d(x),x]$ is central for all $x$ in one nonzero graded ideal.

The [second paper](generalized-homogeneous-derivations.html) treats more general maps, for example the sum of a derivation and a multiplication by a fixed element.

## References

- Y. Ait Mohamed, *On graded rings with homogeneous derivations*, Rev. Un. Mat. Argentina 69 (2026), 55–69, [doi:10.33044/revuma.4934](https://doi.org/10.33044/revuma.4934).
- M. Ashraf, N. ur Rehman, *On derivation and commutativity in prime rings*, East-West J. Math. 3 (2001), 87–91.
- H. E. Bell, W. S. Martindale III, *Centralizing mappings of semiprime rings*, Canad. Math. Bull. 30 (1987), 92–101.
- M. N. Daif, *Commutativity results for semiprime rings with derivations*, Internat. J. Math. Math. Sci. 21 (1998), 471–474.
- I. N. Herstein, *A note on derivations. II*, Canad. Math. Bull. 22 (1979), 509–511.
- A. L. Kanunnikov, *Graded quotient rings*, J. Math. Sci. (N.Y.) 233 (2018), 50–94.
- E. C. Posner, *Derivations in prime rings*, Proc. Amer. Math. Soc. 8 (1957), 1093–1100.
