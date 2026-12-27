---
title: Derivations that respect a grading, and why their sums need not
date: 2026-12-27
order: 9
category: Papers explained
papertitle: Generalized homogeneous derivations on graded rings
paper: 2412.17187
tags: noncommutative algebra, graded rings, derivations
summary: Two operations can each send homogeneous polynomials to homogeneous polynomials while their sum does not, and asking them to preserve every degree repairs this.
---

A polynomial is homogeneous when all its terms have the same total degree. For instance $t_1t_2$ and $t_1^2+5t_2t_3$ are homogeneous of degree $2$, while $t_2t_3+t_1$ is not homogeneous. On polynomials in $t_1,t_2,t_3$ with complex coefficients, consider two operations. The first differentiates with respect to $t_1$ and multiplies by $t_3$. The second differentiates with respect to $t_2$. Each of them sends homogeneous polynomials to homogeneous polynomials. Their sum does not:
$$\Bigl(t_3\frac{\partial}{\partial t_1}+\frac{\partial}{\partial t_2}\Bigr)(t_1t_2)=t_2t_3+t_1 .$$
The first operation keeps the degree and the second lowers it by one, so the result has one term of degree $2$ and one term of degree $1$.

Being compatible with degrees is a natural request, and this computation shows that it can be destroyed by an addition. Which operations can be added, composed and compared without losing it? The answer is to ask that each operation preserve every degree. The paper develops this answer for a class of operations that contains derivatives and multiplications. It also uses these operations to decide when a noncommutative ring with degrees is in fact commutative.

<!--more-->

## The problem in simple words

Many rings are sorted by degree, as polynomials are. An operation on such a ring respects the sorting if it sends an element that has a degree to an element that has a degree. The derivative does this, and so does the multiplication by a variable. One would like to add such operations and to compose them, and to stay in the same class.

The computation above shows that this fails for sums. The reason is simple. One operation keeps the degree, the other lowers it, and the sum gives an element with two degrees. The paper asks for more at the beginning: each operation should send the elements of degree $n$ to elements of the same degree $n$. The operations that satisfy this can be added, multiplied by suitable scalars, and combined by commutators.

The second part of the paper uses these operations as a test. If a ring that satisfies a condition called gr-primeness carries one operation with a special identity, the ring is commutative. We follow the proof of one of these theorems in detail, because it contains a step that does not exist for rings without degrees.

## Degrees and homogeneous elements

It helps to imagine the polynomials arranged on shelves, one for each degree. A polynomial is homogeneous when it lies on a single shelf.

```tikz The computation above. Both arrows start from the same homogeneous element and end on different shelves. The sum of the two results lies on no shelf.
\begin{tikzpicture}[>=Stealth,line width=.8pt]
\foreach \n in {0,1,2,3} {\draw[mute] (0,\n*1.05)--(9.4,\n*1.05); \node[left] at (-.1,\n*1.05+.3) {\small degree $\n$};}
\node[fill=tint,rounded corners=2pt,inner sep=3pt] (s) at (2,2.45) {\small $t_1t_2$};
\node[fill=tint,rounded corners=2pt,inner sep=3pt] (u) at (7.6,2.45) {\small $t_2t_3$};
\node[fill=sand,rounded corners=2pt,inner sep=3pt] (l) at (7.6,1.4) {\small $t_1$};
\draw[->,leaf,line width=1.2pt] (s)--node[above]{\small $t_3\,\partial/\partial t_1$}(u);
\draw[->,rust,line width=1.2pt] (s.south east)--node[below,sloped]{\small $\partial/\partial t_2$}(l.west);
\end{tikzpicture}
```

The same thing happens for every monomial that contains both $t_1$ and $t_2$. If $m=t_1^at_2^bt_3^c$ has degree $n$, then
$$\begin{aligned}t_3\frac{\partial m}{\partial t_1}&=a\,t_1^{a-1}t_2^{b}t_3^{c+1}&&\text{has degree }n,\\ \frac{\partial m}{\partial t_2}&=b\,t_1^{a}t_2^{b-1}t_3^{c}&&\text{has degree }n-1 .\end{aligned}$$
The sum is homogeneous exactly when $a=0$ or $b=0$.

In general, let $\Gamma$ be a group with identity element $e$. A ring $R$ is **graded** by $\Gamma$ if it is a direct sum of additive subgroups $R_\tau$, one for each $\tau\in\Gamma$, with $R_\tau R_\sigma\subseteq R_{\tau\sigma}$. The elements of the $R_\tau$ are the **homogeneous** elements, and they form the set $\mathcal H(R)$. For polynomials graded by total degree, $\Gamma=\Z$, the identity element $e$ is $0$, and $R_n$ is the space of homogeneous polynomials of degree $n$.

## Derivations and generalized derivations

A **derivation** of a ring $R$ is an additive map $d$ with $d(xy)=d(x)y+xd(y)$. The two operations of the introduction are derivations. A **generalized derivation** is an additive map $F$ for which there is a derivation $d$ with
$$F(xy)=F(x)\,y+x\,d(y)\qquad(x,y\in R).$$
Derivations are the case $F=d$. Left multiplications $F(x)=ax$ are the case $d=0$. If $R$ has an identity, putting $x=1$ gives
$$F(y)=F(1)\,y+d(y),$$
so every generalized derivation is the sum of a multiplication and a derivation. The notion is useful because many arguments about derivations use only the displayed identity, and because such a sum appears as soon as one perturbs a derivation by a multiplication.

To see that a sum of this kind always satisfies the identity, take $F(x)=ax+d(x)$ with a fixed element $a$. Then
$$F(xy)=axy+d(x)\,y+x\,d(y)=\bigl(ax+d(x)\bigr)y+x\,d(y)=F(x)\,y+x\,d(y).$$
On polynomials in $t$, for example, $F(f)=tf+f'$ is a generalized derivation, with $a=t$ and $d$ the derivative.

These objects have been studied since Brešar (1991), and systematically since Hvala (1998). Lee and Shiue (2001) and others transferred results about derivations to them. In 2007 Ashraf, Ali and Ali proved a theorem of the following type. Take a prime ring (the noncommutative analogue of an integral domain, defined below) with a generalized derivation satisfying a certain identity on a nonzero ideal, for example that $F(xy)\pm xy$ always commutes with everything. Then the ring is commutative.

The graded line starts with Kanunnikov, who introduced homogeneous derivations in 2018. These are the derivations that send homogeneous elements to homogeneous elements. The author's earlier paper extended theorems of Posner and Herstein to graded rings with a homogeneous derivation. It is explained in [the companion post](homogeneous-derivations.html), which also contains the classical background.

What was missing was a graded version of generalized derivations. The present paper introduces it, finds which part of it has a good algebraic structure, and proves graded forms of the commutativity theorems.

## Two ways to respect a grading

In this section, we define the two classes of maps studied in the paper and compare them on polynomials.

::: definition Generalized homogeneous derivation
Let $R$ be graded by a group $\Gamma$. An additive map $F\colon R\to R$ is a **generalized homogeneous derivation** if $F$ sends $\mathcal H(R)$ to itself and there is a homogeneous derivation $d$ with $F(xy)=F(x)y+xd(y)$ for all $x,y\in R$. The pair is written $(F,d)_h$.
:::

On $\mathbb C[t_1,t_2]$, take $d(f)=t_1t_2\,\partial f/\partial t_1$ and $F(f)=t_1f+d(f)$. Multiplication by $t_1$ raises the degree by one, and so does $d$. The two parts of $F$ move together, and $F$ is a generalized homogeneous derivation. On the other hand, $G(f)=t_1f+\partial f/\partial t_2$ is a generalized derivation that is not homogeneous, since $G(t_2)=t_1t_2+1$.

The grading matters as much as the formula. For polynomials in one variable, $f\mapsto tf+f'$ mixes degrees, since it sends $t$ to $t^2+1$. If we only record whether a degree is even or odd, this map exchanges the two classes and becomes homogeneous. Example 2.2 of the paper is a matrix version of this.

The introduction shows that homogeneous derivations cannot be added freely, and generalized ones inherit the difficulty. There is a second failure, for products of rings. On $\mathbb C[t]$ take $F_1(f)=tf$ and $F_2(f)=f$, both with $d=0$. Give $\mathbb C[t]\times\mathbb C[t]$ the grading whose component of degree $n$ is $\mathbb Ct^n\times\mathbb Ct^n$. The element $(1,1)$ is homogeneous of degree $0$, but $(F_1,F_2)$ sends it to $(t,1)$, which is not homogeneous.

Both failures have the same cause. The definition asks that a shelf be sent into a shelf, without saying which one, and two maps that move degrees differently are then combined. The remedy is to fix the shelf.

::: definition Gr-generalized derivation
A generalized homogeneous derivation $(F,d)_h$ is a **gr-generalized derivation** if
$$F(R_\tau)\subseteq R_\tau\quad\text{and}\quad d(R_\tau)\subseteq R_\tau\qquad\text{for all }\tau\in\Gamma .$$
:::

The simplest example is the Euler operator $E=t_1\,\partial/\partial t_1+t_2\,\partial/\partial t_2$ on $\mathbb C[t_1,t_2]$, with $F=d=E$. It multiplies a homogeneous polynomial of degree $n$ by $n$.

```tikz How three maps move degrees. Each dot is a degree. On the left every degree is preserved. In the middle every degree moves by the same amount. On the right one degree is sent to two different ones, so homogeneity is lost.
\begin{tikzpicture}[>=Stealth,line width=.8pt]
\foreach \s in {0,4.7,9.4} \foreach \n in {0,1,2,3} {\fill (\s,\n) circle (2pt);}
\foreach \n in {0,1,2,3} \node[left] at (-.35,\n) {\small $\n$};
\foreach \n in {0,1,2,3} \draw[leaf,->,line width=1.1pt] (.1,\n+.1) to[out=35,in=-35,looseness=14] (.1,\n-.1);
\foreach \n in {0,1,2} \draw[ochre,->,line width=1.1pt] (4.8,\n+.05) to[bend right=40] (4.8,\n+.93);
\draw[ochre,->,line width=1.1pt] (4.8,3.05) to[bend right=25] (4.95,3.6);
\foreach \n in {1,2,3} \draw[rust,->,line width=1.1pt] (9.5,\n-.08) to[bend left=40] (9.5,\n-.93);
\foreach \n in {1,2,3} \draw[leaf,->,line width=1.1pt] (9.3,\n+.1) to[out=145,in=215,looseness=14] (9.3,\n-.1);
\node[align=center] at (.2,-.85) {\small $E$\\ \small gr-generalized};
\node[align=center] at (4.8,-.85) {\small $t_1f+t_1t_2\,\partial f/\partial t_1$\\ \small homogeneous};
\node[align=center] at (9.4,-.85) {\small $t_3\,\partial/\partial t_1+\partial/\partial t_2$\\ \small not homogeneous};
\end{tikzpicture}
```

Maps that all raise the degree by one could also be added without damage. But the commutator of two such maps raises the degree by two, so the class would not be closed under commutators. Degree-preserving maps are stable under both operations.

::: plain
There are two ways for an operation to respect degrees. It can send every homogeneous element to some homogeneous element, or it can keep every homogeneous element in its own degree. The first is easier to satisfy, but it is lost when two operations are added. The second is stricter, and it is preserved by addition, commutators and products of rings.
:::

The notions of the paper are related as follows.

```tikz An arrow goes from a notion to a more general one. The class in green has the algebraic structure described below.
\begin{tikzpicture}[>={Stealth[length=5pt]},line width=.7pt,b/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=5pt}]
\node[b] (g) at (0,0) {generalized derivations};
\node[b] (d) at (-3.4,-1.6) {derivations};
\node[b] (gh) at (3.4,-1.6) {generalized homogeneous\\ derivations};
\node[b] (h) at (-3.4,-3.4) {homogeneous\\ derivations};
\node[b,fill=tint,draw=leaf,line width=1.1pt] (gr) at (3.4,-3.4) {gr-generalized\\ derivations};
\draw[->] (d)--(g); \draw[->] (gh)--(g); \draw[->] (h)--(d); \draw[->] (h)--(gh); \draw[->] (gr)--(gh);
\end{tikzpicture}
```

## Operators that multiply each degree by a number

Which gr-generalized derivations of $\mathbb C[t_1,t_2]$ act on each shelf by a number? Suppose that $F(f)=\lambda(n)f$ for every homogeneous $f$ of degree $n$, where $\lambda(0),\lambda(1),\lambda(2),\dots$ are complex numbers. Take nonzero homogeneous $x$ and $y$, of degrees $m$ and $n$. The identity $F(xy)=F(x)y+xd(y)$ becomes
$$\lambda(m+n)\,xy=\lambda(m)\,xy+x\,d(y),$$
so $d(y)=(\lambda(m+n)-\lambda(m))\,y$. The left side does not depend on $m$. Taking $m=0$, we get $d(y)=(\lambda(n)-\lambda(0))\,y$, and therefore
$$\lambda(m+n)-\lambda(m)=\lambda(n)-\lambda(0).$$
With $m=1$ this gives $\lambda(n+1)-\lambda(n)=\lambda(1)-\lambda(0)$, so $\lambda$ increases by the same amount at each step. Hence
$$\lambda(n)=c+sn,\qquad c=\lambda(0),\quad s=\lambda(1)-\lambda(0).$$
Conversely, each such $\lambda$ works, with $F=c\cdot\mathrm{id}+sE$ and $d=sE$. The slope is a derivation and the constant term is a multiplication.

```tikz The case $F=3\cdot\mathrm{id}+E$. The derivation $E$ is a line through the origin, because a derivation kills constants. The multiplication by $3$ is a horizontal line. Their sum is $F$, which acts on degree $n$ by $n+3$.
\begin{tikzpicture}[>=Stealth,line width=.8pt,x=1.35cm,y=.62cm]
\draw[mute,->] (0,0)--(4.8,0) node[right,black]{\small degree $n$};
\draw[mute,->] (0,0)--(0,7.9) node[above,black]{\small factor};
\foreach \n in {1,2,3,4} {\draw[mute] (\n,.1)--(\n,-.1) node[below,black]{\small $\n$};}
\draw[ochre] (0,3)--(4.3,3); \draw[leaf] (0,0)--(4.3,4.3); \draw[line width=1.1pt] (0,3)--(4.3,7.3);
\foreach \n in {0,1,2,3,4} {\fill[ochre] (\n,3) circle (2pt); \fill[leaf] (\n,\n) circle (2pt); \fill (\n,\n+3) circle (2pt);}
\node[left] at (-.08,3) {\small $3$}; \node[left] at (-.08,0) {\small $0$};
\node[right] at (4.4,7.3) {\small $F$}; \node[right,leaf] at (4.4,4.4) {\small derivation $E$}; \node[right,ochre] at (4.4,2.9) {\small multiplication by $3$};
\end{tikzpicture}
```

This splitting into a derivation and a multiplication is the content of Theorem 4.2 below, in a much more general setting.

## The structure of degree-preserving maps

Write $\mathrm{pDer}^{gh}_\Gamma(R)$ for the set of gr-generalized derivations of $R$, and $\mathrm{pDer}^{h}_\Gamma(R)$ for the homogeneous derivations that preserve each degree. We write $Z(R)$ for the *centre* of $R$, the set of elements that commute with all others. The first result says that one can now add, multiply by suitable scalars, and take commutators.

::: theorem Propositions 3.6 and 3.7 (module and Lie ring)
The set $\mathrm{pDer}^{gh}_\Gamma(R)$ is a module over the commutative ring $Z(R)\cap R_e$, with $r\cdot(F,d)_h=(rF,rd)_h$. It is also a Lie ring for the bracket
$$[(F_1,d_1)_h,(F_2,d_2)_h]=([F_1,F_2],[d_1,d_2])_h .$$
:::

Here $[F_1,F_2]=F_1F_2-F_2F_1$. A *Lie ring* is an abelian group with a bracket that satisfies the rules of a Lie algebra, except that no field of scalars is required. The scalars have to lie in $R_e$, because multiplication by an element of another degree would move the shelves. They have to be central, because $F(xy)=F(x)y+xd(y)$ must still hold after the multiplication.

The reason why the bracket stays in the set is short. If $F_1$ and $F_2$ send $R_\tau$ to itself, then so do $F_1F_2$ and $F_2F_1$, and so does their difference. It remains to check the product rule. When one expands $F_1F_2(xy)$, four terms appear, among them $F_2(x)\,d_1(y)$ and $F_1(x)\,d_2(y)$. The same two terms appear in $F_2F_1(xy)$, and they cancel in the difference. The remaining terms are $[F_1,F_2](x)\,y+x\,[d_1,d_2](y)$, as required.

The two structures are not compatible in general, so this is not a Lie algebra over $Z(R)\cap R_e$. Take $k[t]$ over a field $k$ with the trivial grading, where everything has degree $e$, and let $D=d/dt$. The pairs $(\mathrm{id},0)$ and $(D,D)$ commute. After multiplying the first by $t$, the bracket is no longer zero, because $tD(f)-D(tf)=-f$.

The second result is the splitting seen in the computation. It needs a hypothesis on the ring. A ring is *prime* if $aRb=0$ implies $a=0$ or $b=0$, where $aRb=0$ means that $arb=0$ for every $r\in R$. Integral domains are prime, and so are the matrix rings $M_n(\mathbb C)$. A graded ring is **gr-prime** if the same implication holds when $a$ and $b$ are homogeneous. This is weaker than being prime, since fewer elements are tested. The companion post opens with a gr-prime ring that is not prime.

::: theorem Theorem 4.2 (decomposition)
Let $R$ be a gr-prime ring graded by an abelian group $\Gamma$. Then
$$\mathrm{pDer}^{gh}_\Gamma(R)=\mathrm{pDer}^{h}_\Gamma(R)\oplus C_\Gamma(R),$$
where $C_\Gamma(R)$ consists of the gr-generalized derivations with associated derivation $0$.
:::

The decomposition is $F=d+(F-d)$. Gr-primeness makes the intersection zero. If $H$ is a derivation and also satisfies $H(xy)=H(x)y$, then $xH(y)=0$ for all $x,y$, which forces $H=0$. When $R$ has an identity, $C_\Gamma(R)$ consists of the left multiplications by elements of $R_e$, and the theorem is the graded form of the formula $F(y)=F(1)y+d(y)$. In the computation above, $sE$ is the first part and $c\cdot\mathrm{id}$ is the second.

In the matrix ring $M_2(\mathbb C)$, with diagonal matrices in degree $0$ and antidiagonal ones in degree $1$, take two diagonal matrices $a$ and $b$ and put $F(x)=ax+[b,x]$. Multiplication by a diagonal matrix preserves both degrees, so $F$ is a gr-generalized derivation. Its derivation part is $x\mapsto[b,x]$ and its multiplication part is $x\mapsto ax$. The theorem says that there is no other way to separate $F$ into two such parts.

Products of rings behave well too. Consider the triples $(R,F,d)$ with $(F,d)_h$ gr-generalized, all rings being graded by the same $\Gamma$. A morphism between two triples is a graded homomorphism $\phi$ with $\phi F=F'\phi$ and $\phi d=d'\phi$. Proposition 3.13 says that this category has finite products. The product ring carries the diagonal grading $R_\tau=\prod_i(R_i)_\tau$ and the coordinatewise maps.

```tikz The product of a finite family. The dashed map exists and is unique, and it commutes with the maps $F$ and $d$. The pair $(F_1,F_2)$ that failed earlier is excluded, because multiplication by $t$ does not preserve degrees.
\begin{tikzcd}[column sep=huge,row sep=large]
(T,F_T,d_T)\arrow[r,dashed,"\phi=(\phi_i)_i"]\arrow[dr,"\phi_j"'] & \bigl(\prod_iR_i,\ (F_i)_i,\ (d_i)_i\bigr)\arrow[d,"\pi_j"]\\
 & (R_j,F_j,d_j)
\end{tikzcd}
```

## The component of degree $e$ does not decide

A gr-generalized derivation preserves $R_e$, which is a subring, and restricts there to a generalized derivation. One may ask whether every generalized derivation of $R_e$ comes from one of $R$. Example 2.10 shows that the answer may be negative.

Let $A=\mathbb C[t]$ and $R=M_2(A)$, graded by $\Z/2$ with diagonal matrices in degree $0$ and antidiagonal ones in degree $1$. We write $e_{ij}$ for the matrix with $1$ in row $i$ and column $j$ and zeros elsewhere. On the diagonal matrices take the derivation $d_0$ that differentiates the first entry and kills the second, $d_0(fe_{11}+ge_{22})=f'e_{11}$.

```tikz The derivation $d_0$ treats the two diagonal entries differently. The element $e_{12}$ lets one move the factor $t$ from the first entry to the second, since $(te_{11})e_{12}=e_{12}(te_{22})$. A derivation of the whole ring has to treat both sides in the same way.
\begin{tikzpicture}[>=Stealth,line width=.8pt]
\fill[tint] (0,1.5) rectangle (2.2,3); \fill[sand] (2.2,0) rectangle (4.4,1.5);
\draw (0,0) rectangle (4.4,3); \draw[mute] (2.2,0)--(2.2,3) (0,1.5)--(4.4,1.5);
\node[align=center] at (1.1,2.25) {$f$}; \node at (3.3,.75) {$g$};
\node at (3.3,2.25) {$e_{12}$}; \node[mute] at (1.1,.75) {$e_{21}$};
\node[left,leaf] at (-.15,2.25) {\small $d_0$ sends $f$ to $f'$};
\node[right,rust] at (4.55,.75) {\small $d_0$ sends $g$ to $0$};
\draw[ochre,->,line width=1.2pt] (1.45,2.25)--(2.85,2.25);
\draw[ochre,->,line width=1.2pt] (3.3,1.95)--(3.3,1.1);
\end{tikzpicture}
```

Suppose that some $(F,d)_h$ in $\mathrm{pDer}^{gh}_{\Z/2}(R)$ restricts to $(d_0,d_0)$ in degree $0$. Since $d$ preserves degree $1$, we have $d(e_{12})=pe_{12}+qe_{21}$ with $p,q\in A$. From $e_{12}=e_{11}e_{12}$ and $d(e_{11})=0$ we get $d(e_{12})=e_{11}d(e_{12})=pe_{12}$, so $q=0$. Now compute $d(te_{12})$ in two ways, using $d(te_{11})=e_{11}$ and $d(te_{22})=0$:
$$\begin{aligned}
d\bigl((te_{11})e_{12}\bigr)&=e_{11}e_{12}+te_{11}\,pe_{12}\\&=(1+tp)\,e_{12},\\
d\bigl(e_{12}(te_{22})\bigr)&=pe_{12}\,te_{22}+0\\&=tp\,e_{12}.
\end{aligned}$$
The two results differ by $e_{12}\neq0$, a contradiction. So the components of nonzero degree put real constraints on the maps.

## Deciding that a ring is commutative

The second half of the paper goes in the opposite direction. Instead of studying the maps on a given ring, it starts from a map with a special property and draws a conclusion about the ring. The conclusion is strong: all products commute. Such a theorem replaces the verification of $xy=yx$ for all pairs by the existence of one map with one identity on an ideal.

From here on $\Gamma$ is abelian. The arguments use commutators $[x,y]=xy-yx$, and over a nonabelian group the commutator of two homogeneous elements need not be homogeneous. Indeed $xy$ has degree $\tau\sigma$ and $yx$ has degree $\sigma\tau$. Example 1.1 shows this in $M_4(k)$, graded by the dihedral group of order $10$ generated by $a$ and $b$ with $a^5=b^2=e$ and $bab=a^{-1}$. For $x=e_{24}+e_{42}$ of degree $b$ and $y=e_{21}+e_{32}$ of degree $a^4$ one finds $[x,y]=e_{41}-e_{34}$, whose two terms have degrees $ab$ and $a^4b$.

The first theorem concerns two derivations applied one after the other.

::: theorem Theorem 4.5 (composition of derivations)
Let $R$ be a gr-prime ring of characteristic different from $2$, and let $d_1$, $d_2$ be nonzero homogeneous derivations of $R$ with $d_1d_2(x)\in Z(R)$ for all $x\in R$. Then $R$ is commutative.
:::

Characteristic $2$ has to be excluded. In $M_2(\mathbb F_2)$, graded by $\Z/2$ with diagonal and antidiagonal matrices, let $d(x)=[e_{12},x]$. This is a nonzero homogeneous derivation. Since $e_{12}^2=0$, we get $d(d(x))=-2e_{12}xe_{12}=0$. All values of $d\circ d$ are central, and the ring is not commutative.

Over $\mathbb C$ the same ring behaves as the theorem predicts. For $d_1=d_2=[e_{11},\cdot\,]$ on $M_2(\mathbb C)$ we have $d(e_{12})=e_{12}$, hence $d(d(e_{12}))=e_{12}$, which is not central. So the hypothesis of the theorem is not satisfied, and it cannot be, since the ring is not commutative.

The next theorems concern the identities of Ashraf, Ali and Ali. An ideal $\mathfrak a$ is *graded* if it contains the homogeneous components of its elements.

::: theorem Theorems 4.8 and 4.9 (identities on an ideal)
Let $R$ be a gr-prime ring and $\mathfrak a$ a nonzero graded ideal. Then $R$ is commutative in each of the following cases, for one choice of the sign:

- $R$ has a generalized homogeneous derivation $F$, with nonzero associated homogeneous derivation, such that $F(xy)\pm xy\in Z(R)$ for all $x,y\in\mathfrak a$;
- $R$ has generalized homogeneous derivations $F_1$, $F_2$, both with nonzero associated homogeneous derivations, such that $F_1(x)F_2(y)\pm xy\in Z(R)$ for all $x,y\in\mathfrak a$.
:::

It is enough to know the identity on an ideal, which may be much smaller than the ring. Read backwards, the theorem says that on a noncommutative gr-prime ring the identity must fail somewhere for every such $F$. For instance, take $M_2(\mathbb C)$ with the $\Z/2$-grading above, $\mathfrak a=R$ and $F(x)=d(x)=[e_{11},x]$. Then $F(e_{12})=e_{12}$ and $F(e_{21})=-e_{21}$. With the sign $+$, the products $e_{11}e_{12}=e_{12}$ give $2e_{12}$. With the sign $-$, the products $e_{21}e_{11}=e_{21}$ give $-2e_{21}$. Neither value is central.

The associated derivations have to be nonzero. With $F=F_1=F_2=\mathrm{id}$ and $d=0$, the identities with the minus sign hold in every ring. For ordinary homogeneous derivations no such condition was needed in Theorem 3.8 of the earlier paper, since the identity map is not a derivation there.

Gr-primeness cannot be dropped either, and the two derivations of the introduction show it.

::: example One noncommutative ring for the three theorems
Let $R=\mathbb C[t_1,t_2,t_3]\times M_2(\mathbb C)$, graded by $\Z$. The component of degree $n$ is $\mathbb C[t_1,t_2,t_3]_n\times0$ for $n\neq0$, and all of $M_2(\mathbb C)$ is placed in degree $0$. This ring is not commutative. It is not gr-prime, because $(1,0)\,R\,(0,1)=0$ and both elements are homogeneous of degree $0$. Let
$$d_1(f,M)=\Bigl(t_3\frac{\partial f}{\partial t_1},0\Bigr),\qquad d_2(f,M)=\Bigl(\frac{\partial f}{\partial t_2},0\Bigr).$$
They are nonzero homogeneous derivations, and all their values lie in $\mathfrak a=\mathbb C[t_1,t_2,t_3]\times0$. This $\mathfrak a$ is a nonzero graded ideal contained in $Z(R)$. Hence $d_1d_2(x)$ is central for every $x\in R$. For $x,y\in\mathfrak a$, the elements $d_1(xy)\pm xy$ and $d_1(x)d_2(y)\pm xy$ also lie in $\mathfrak a$, so they are central. All the identities hold, with both signs, and the conclusion fails.
:::

The ring in this example is even *gr-semiprime*, which means that $aRa=0$ with $a$ homogeneous implies $a=0$. So gr-primeness cannot be weakened to gr-semiprimeness. Example 4.6 of the paper makes this point for Theorem 4.5, with $\mathbb C[t_1,t_2,t_3,t_4]\times M_2(\mathbb C)$ and derivations acting on the first factor by $t_2t_4\,\partial/\partial t_1$ and $t_1t_3\,\partial/\partial t_2$.

::: plain
Suppose that a ring with degrees cannot be cut into two pieces that annihilate each other, at least as far as homogeneous elements can see. If it carries one map of derivative type whose values are tied to the products $xy$ by a certain identity, then multiplication in the whole ring is commutative. If the ring can be cut into two pieces, a commutative piece can satisfy the identity while the other piece stays noncommutative.
:::

## From the identity to commutativity

We follow the proof of Theorem 4.8, for the minus sign (the other sign reduces to it by replacing $F$ with $-F$). Let $x,y,z\in\mathfrak a$. Since $F(xyz)=F(xy)z+xyd(z)$,
$$F(xyz)-xyz=\bigl(F(xy)-xy\bigr)z+xy\,d(z).$$
The left side and the element $F(xy)-xy$ are central, so they commute with $z$. Hence $xy\,d(z)$ commutes with $z$. Replacing $x$ by $z_1x$ with $z_1\in\mathfrak a$, and using
$$[z_1xyd(z),z]=z_1[xyd(z),z]+[z_1,z]xyd(z),$$
we obtain
$$[z,z_1]\,x\,y\,d(z)=0\qquad(x,y,z,z_1\in\mathfrak a).$$
Since $y$ ranges over an ideal, this gives $[z,z_1]\,x\,R\,\mathfrak a\,d(z)=0$. This says that a product of two factors vanishes, with the whole ring in the middle. In a prime ring we could conclude that, for each $z$, one of two things happens: $z$ satisfies $[z,z_1]x=0$ for all $x,z_1\in\mathfrak a$, or $d(z)=0$.

Each of these two conditions defines an additive subgroup of $\mathfrak a$. A group is not the union of two proper subgroups, so in a prime ring one of the conditions would hold for all $z$. In a gr-prime ring the alternative is known only for homogeneous $z$, and the homogeneous elements do not form a group. A priori the first condition could hold in some degrees and the second in others.

```tikz Why homogeneous elements are not enough. In the group $\mathbb Z^2$ with two degrees, the homogeneous elements are the points of the two axes. They are covered by two proper subgroups, one for each axis. The element $u+v$ belongs to neither.
\begin{tikzpicture}[>=Stealth,line width=.8pt,scale=.85]
\foreach \x in {-2,...,3} \foreach \y in {-1,...,3} \fill[mute] (\x,\y) circle (1.3pt);
\draw[leaf,line width=1.2pt] (-2.5,0)--(3.6,0); \draw[ochre,line width=1.2pt] (0,-1.5)--(0,3.6);
\foreach \x in {-2,-1,1,2,3} \fill[leaf] (\x,0) circle (2.6pt);
\foreach \y in {-1,1,2,3} \fill[ochre] (0,\y) circle (2.6pt);
\fill (0,0) circle (2.6pt);
\node[right] at (3.7,0) {\small first degree, subgroup $Z_1$};
\node[right] at (.15,3.65) {\small second degree, subgroup $Z_2$};
\draw[mute,dashed] (2,0)--(2,2)--(0,2);
\node[rust,fill=white,inner sep=2pt] at (2.62,2.42) {\small $u+v$}; \fill[rust] (2,2) circle (3.2pt);
\node[below] at (2,-.1) {\small $u$}; \node[left] at (-.1,2) {\small $v$};
\end{tikzpicture}
```

This step has no counterpart in the ungraded theory, and the paper isolates it in a lemma.

::: theorem Lemma 4.7 (no splitting between degrees)
Let $R$ be gr-prime, $\mathfrak a\neq0$ a graded ideal, $d$ a homogeneous derivation, $S$ a graded additive subgroup of $R$, and $(c_x)_{x\in E}$ a nonempty family of additive maps $S\to R$ with
$$c_x(z)\,R\,\mathfrak a\,d(z)=0\qquad\text{for all }z\in S,\ x\in E .$$
Then either all $c_x$ vanish on $S$, or $d$ vanishes on $S$.
:::

The proof uses the point $u+v$ of the figure. For homogeneous $z$ the alternative follows from gr-primeness. Suppose that it splits. Then there are homogeneous $u$ and $v$ in $S$ with $d(u)=0$ and $c_{x}(u)\neq0$ for some $x$, while $d(v)\neq0$ and all $c_x(v)=0$. The hypothesis holds for all elements of $S$, so we may apply it to $z=u+v$. It becomes
$$c_x(u)\,R\,\mathfrak a\,d(v)=0,$$
and gr-primeness gives $c_x(u)=0$ or $d(v)=0$, a contradiction. This is why the identities are assumed for all elements of the ideal, homogeneous or not.

The idea is to test the hypothesis on an element that has two degrees. For $u$ alone the product is zero because $d(u)=0$, and for $v$ alone it is zero because $c_x(v)=0$. Neither test says anything new. For $u+v$ we have $c_x(u+v)=c_x(u)$ and $d(u+v)=d(v)$, and both are different from zero.

For Theorem 4.8, the lemma applies with $S=\mathfrak a$ and $c_{(x,z_1)}(z)=[z,z_1]x$. Since $d\neq0$, it cannot vanish on $\mathfrak a$, so all the maps $c_{(x,z_1)}$ vanish. It follows that $\mathfrak a$ is commutative, and then $R$ is. In Theorem 4.9 the lemma is used twice, once for each derivation.

## How the results fit together

```tikz Dependencies in the paper. An arrow means "is used in". The dashed frames are results of the earlier paper, with its published numbering. Green marks the structural results, orange the commutativity theorems.
\begin{tikzpicture}[>=Stealth,line width=.6pt,
 b/.style={draw,rounded corners=2pt,align=center,font=\small,inner sep=5pt},g/.style={fill=tint},o/.style={fill=sand}]
\node[b] (e) at (.2,0) {Examples 2.5, 2.6\\ sums and products fail};
\node[b] (d) at (.2,-2.2) {Definition 2.7\\ preserve every degree};
\node[b,g] (p36) at (-.7,-4.6) {Prop. 3.6, 3.7\\ module,\\ Lie ring};
\node[b,g] (p313) at (1.75,-4.6) {Prop. 3.13\\ finite\\ products};
\node[b,dashed] (p21) at (5.6,0) {Earlier Prop. 2.1\\ one homogeneous\\ factor};
\node[b,dashed] (o) at (9.9,0) {Earlier Lemma 2.8,\\ Theorem 3.5};
\node[b,g] (t42) at (4.05,-4.6) {Thm 4.2\\ derivation +\\ multiplier};
\node[b] (l47) at (7.2,-2.2) {Lemma 4.7\\ no splitting\\ between degrees};
\node[b,o] (t48) at (6.3,-4.6) {Thm 4.8\\ $F(xy)\pm xy$};
\node[b,o] (t49) at (8.7,-4.6) {Thm 4.9\\ $F_1(x)F_2(y)$\\ $\pm xy$};
\node[b,o] (t45) at (10.4,-2.2) {Thm 4.5\\ $d_1d_2(x)$\\ central};
\draw[->] (e)--(d); \draw[->] (d)--(p36); \draw[->] (d)--(p313); \draw[->] (d)--(t42);
\draw[->] (p21)--(t42); \draw[->] (p21)--(l47);
\draw[->] (l47)--(t48); \draw[->] (l47)--(t49); \draw[->] (o)--(t45);
\end{tikzpicture}
```

The graph has two parts, joined at Theorem 4.2. On the left, the two failures motivate the definition of gr-generalized derivations, and the structural results follow by checking that sums, brackets and products keep each degree. On the right, the main tool is Proposition 2.1 of the earlier paper: in a gr-prime ring, if $aRb=0$ and one of the two elements is homogeneous, then one of them is zero. The proofs of Theorems 4.8 and 4.9 also use this proposition directly. Theorem 4.5 takes another route and reduces to the graded version of Herstein's theorem, applied to $d_2$ alone.

## Modules

The last section carries the definitions to a graded module $M$ over $R$. The condition becomes
$$F_M(rm)=d(r)\,m+r\,F_M(m)\qquad(r\in R,\ m\in M),$$
a Leibniz rule like the one satisfied by a covariant derivative along a vector field. If two modules carry such maps with the same $d$, and both maps preserve degrees, then so does their direct sum (Proposition 5.7).

When $R$ is commutative, the tensor product $M\otimes_RN$ carries the map $F_M\otimes1+1\otimes F_N$. Neither term is well defined alone. In $M\otimes_RN$ the elements $rm\otimes n$ and $m\otimes rn$ are equal, but $F_M\otimes1$ sends the first to $rF_M(m)\otimes n+d(r)m\otimes n$ and the second to $F_M(m)\otimes rn$. The extra term $d(r)m\otimes n$ appears once on each side when the two maps are added, so the sum is well defined. This works because both maps have the same associated derivation. Theorem 5.13 assembles rings, modules and maps into one category.

The paper thus gives a common language for derivations, multiplications and Leibniz-type operators in the graded setting, and it separates two demands that are easily confused. The commutativity theorems need only that homogeneous elements go to homogeneous elements. The algebraic structure needs the preservation of degrees. A related condition, in which all degrees move by the same amount, decides when a [differential polynomial ring](graded-differential-polynomial-rings.html) is graded.

## References

- Y. Ait Mohamed, *Generalized homogeneous derivations on graded rings*, [arXiv:2412.17187](https://arxiv.org/abs/2412.17187).
- Y. Ait Mohamed, *On graded rings with homogeneous derivations*, Rev. Un. Mat. Argentina, [doi:10.33044/revuma.4934](https://doi.org/10.33044/revuma.4934).
- M. Ashraf, A. Ali, S. Ali, *Some commutativity theorems for rings with generalized derivations*, Southeast Asian Bull. Math. 31 (2007), 415–421.
- M. Brešar, *On the distance of the composition of two derivations to the generalized derivations*, Glasgow Math. J. 33 (1991), 89–93.
- B. Hvala, *Generalized derivations in rings*, Comm. Algebra 26 (1998), 1147–1166.
- A. L. Kanunnikov, *Graded quotient rings*, J. Math. Sci. 233 (2018).
- T. K. Lee, W. K. Shiue, *Identities with generalized derivations*, Comm. Algebra 29 (2001), 4437–4450.
