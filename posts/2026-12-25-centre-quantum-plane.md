---
title: The quantum plane at a root of unity
date: 2026-12-25
category: Expository
tags: noncommutative algebra, Azumaya algebras, Poisson geometry
summary: When $q$ is a root of unity, the algebra $yx=q\,xy$ becomes a family of matrix algebras over an ordinary plane, and that plane carries a Poisson bracket.
---

Take two operations on functions of one variable $s$. The first, $x$, multiplies a function by $s$. The second, $y$, rescales the variable: $(yf)(s)=f(qs)$, where $q$ is a fixed nonzero number. If we multiply and then rescale, the factor $s$ is rescaled too, so $(yxf)(s)=qs\,f(qs)$. If we rescale and then multiply, we get $(xyf)(s)=s\,f(qs)$. Hence
$$yx=q\,xy .$$
The algebra of all polynomials in $x$ and $y$ subject to this rule is called the **quantum plane**. For $q=1$ it is the algebra of polynomials in two variables, the functions on an ordinary plane.

Which elements of this algebra commute with everything? For most values of $q$, only the constants. But if $q=-1$, rescaling twice does nothing, and $y^2$ commutes with $x$. When some power of $q$ equals $1$, there is a large commutative part, and it turns the noncommutative algebra into something one can draw.

<!--more-->

```applet Each dot is a monomial $x^ay^b$. The filled dots commute with everything. Select one to see its commutation rules.
qplane
```

## The centre

The **centre** of an algebra is the set of elements that commute with all others. To find it, we move $x$ and $y$ across a monomial. Each exchange of a $y$ with an $x$ costs one factor $q$:
$$\begin{aligned}y\cdot x^ay^b&=q^{a}\,x^ay^b\cdot y,\\ x^ay^b\cdot x&=q^{b}\,x\cdot x^ay^b.\end{aligned}$$

The first line comes from applying the rule $yx=q\,xy$ several times. For $a=2$,
$$y\,x^2=(yx)\,x=q\,x\,(yx)=q\cdot q\,x^2y=q^2\,x^2y .$$
The letter $y$ has crossed two letters $x$, and each crossing has produced one factor $q$. With $a$ letters it produces $q^a$. The second line is obtained in the same way, by moving $x$ to the left across $b$ letters $y$.

So $x^ay^b$ is central exactly when $q^a=q^b=1$. The factor attached to a monomial depends only on its own exponents, so an element is central if and only if each of its monomials is.

If $q$ is not a root of unity, the condition forces $a=b=0$, and only the constants are central. Suppose now that $q$ is a **primitive $\ell$-th root of unity**, which means that $q^\ell=1$ and no smaller positive power equals $1$. Then $a$ and $b$ must be multiples of $\ell$, and the centre is the polynomial ring
$$Z=k[X,Y],\qquad X=x^\ell,\quad Y=y^\ell .$$
Every monomial $x^ay^b$ is a central one times a monomial with both exponents smaller than $\ell$. For $\ell=3$, for instance, $x^7y^5=x^6y^3\cdot xy^2=X^2Y\cdot xy^2$. We divide each exponent by $\ell$, the quotients go to the centre, and the remainders are smaller than $\ell$. There are $\ell^2$ possible pairs of remainders, so the algebra is free of rank $\ell^2$ over its centre.

```tikz The case $\ell=3$. The green monomials generate the centre. Every monomial is a green one times one of the nine in the shaded square.
\begin{tikzpicture}[scale=.72,line width=.7pt]
\fill[sand] (-.35,-.35) rectangle (2.35,2.35);
\foreach \a in {0,...,6} \foreach \b in {0,...,6} \fill[mute] (\a,\b) circle (1.8pt);
\foreach \a in {0,3,6} \foreach \b in {0,3,6} \fill[leaf] (\a,\b) circle (4.2pt);
\draw[-{Stealth},rust] (3,3)--(3.93,4.86); \node[rust,right] at (3.9,5.35) {\small $x^4y^5=XY\cdot xy^2$};
\draw[rust] (4,5) circle (4pt);
\node[below] at (3,-.2) {\small $X=x^3$}; \node[left] at (-.2,3) {\small $Y=y^3$}; \node[below left] at (0,0) {\small $1$};
\end{tikzpicture}
```

## A family of matrix algebras

The centre is a polynomial ring in two variables, so it is the ring of functions on an ordinary plane with coordinates $X$ and $Y$. Let $k$ be algebraically closed. Choosing a point of this plane means giving values to $X$ and $Y$, and what remains is an algebra of dimension $\ell^2$. The quantum plane is thus a family of finite-dimensional algebras, one over each point.

Let us make this concrete for $\ell=2$. Every element of the algebra is a combination of $1,x,y,xy$ whose coefficients are polynomials in $X=x^2$ and $Y=y^2$. If we decide that $X=4$ and $Y=9$, the coefficients become numbers, and we are left with combinations $a+bx+cy+d\,xy$. They are multiplied with the rules $x^2=4$, $y^2=9$ and $yx=-xy$. This is the algebra over the point $(4,9)$, and it has dimension four. Another point gives other numbers in the same rules, hence another algebra of dimension four.

::: example The case $q=-1$
Here $\ell=2$ and $yx=-xy$. Choose a number $\alpha$ and a value of $Y$, and consider the matrices
$$x=\begin{pmatrix}\alpha&0\\0&-\alpha\end{pmatrix},\qquad y=\begin{pmatrix}0&Y\\1&0\end{pmatrix}.$$
They satisfy $x^2=\alpha^2$ and $y^2=Y$, and
$$xy=\begin{pmatrix}0&\alpha Y\\-\alpha&0\end{pmatrix}=-yx .$$
If $\alpha\neq0$ and $Y\neq0$, the four matrices $1,x,y,xy$ are linearly independent, so they span all $2\times2$ matrices. The algebra over the point $(\alpha^2,Y)$ is $M_2(k)$. If $\alpha=0$, the matrices $x$ and $xy$ are zero, and only polynomials in $y$ remain.
:::

The same happens for every $\ell$. Let us say how the algebra over a point acts on vector spaces. A **simple module** is a nonzero vector space on which the algebra acts and which contains no smaller one stable under the action. The matrix algebra $M_\ell(k)$ has exactly one, the space $k^\ell$.

```tikz The plane with coordinates $X$ and $Y$. Away from the axes (green), the algebra over a point is $M_\ell(k)$. On the axes (red), it is not.
\begin{tikzpicture}[line cap=round,line width=.8pt]
\fill[tint] (-3.3,-1.9) rectangle (3.3,1.9);
\draw[rust,line width=1.6pt] (-3.3,0)--(3.3,0) node[right]{\small $Y=0$};
\draw[rust,line width=1.6pt] (0,-1.9)--(0,1.9) node[above]{\small $X=0$};
\node[leaf,align=center] at (1.7,1) {\small one simple module\\ \small of dimension $\ell$};
\fill[leaf] (-1.4,1) circle (2.4pt) node[left]{\small $M_\ell(k)$};
\fill[rust] (-1.7,0) circle (2.6pt); \node[rust,align=center] at (-1.75,-.75) {\small all simple modules\\ \small of dimension $1$};
\end{tikzpicture}
```

Off the axes, each algebra of the family is a matrix algebra. An algebra with this property at a point is called **Azumaya** there, and these points form the *Azumaya locus*. On the axis $X=0$, the element $x$ satisfies $x^\ell=0$ on every module over the point. The vectors killed by $x$ form a nonzero subspace, and it is stable under $y$ because $xy=q^{-1}yx$. On a simple module this subspace is everything, so $x$ acts by zero. Only $y$ is left, and it has an eigenvector. All simple modules have dimension one, and the same argument works on the other axis.

::: plain
At a root of unity, the noncommutative algebra is spread over an ordinary plane. Over almost every point it is the algebra of square matrices of a fixed size. Along two lines it degenerates, and the big representation breaks into representations of dimension one.
:::

## A bracket on the ordinary plane

The centre is commutative, but it still carries a trace of noncommutativity. Let $q$ move slightly away from the root of unity $\zeta$, say $q=\zeta(1+\hbar)$ with $\hbar$ small. The elements $x^\ell$ and $y^\ell$ no longer commute, and their commutator is divisible by $\hbar$. Dividing by $\hbar$ and then setting $\hbar=0$ leaves a function on the plane:
$$\{X,Y\}=\frac{x^\ell y^\ell-y^\ell x^\ell}{\hbar}\Big|_{\hbar=0}.$$

This is a **Poisson bracket**, the operation that classical mechanics uses to write equations of motion. Quantum mechanics obtains it in the same way, as the first-order term of a commutator. Each of the $\ell$ letters $y$ crosses each of the $\ell$ letters $x$, so $y^\ell x^\ell=q^{\ell^2}x^\ell y^\ell$ with $q^{\ell^2}=(1+\hbar)^{\ell^2}=1+\ell^2\hbar+O(\hbar^2)$. Hence $\{X,Y\}=-\ell^2\,XY$, which is not zero.

The computation can be followed for $\ell=2$. Put $q=-(1+\hbar)$. Moving $y^2$ across $x^2$ takes four exchanges, so $y^2x^2=q^4\,x^2y^2$, and $q^4=(1+\hbar)^4=1+4\hbar+\cdots$. The commutator $x^2y^2-y^2x^2$ is therefore $-4\hbar\,x^2y^2$ plus terms that contain $\hbar^2$. We divide by $\hbar$, set $\hbar=0$, and find $\{X,Y\}=-4\,XY$.

```tikz Two readings of the same two lines. On the left, the points where the algebra is not Azumaya. On the right, the points where the bracket vanishes.
\begin{tikzpicture}[line width=.8pt,>=Stealth]
\foreach \s in {0,6} {\begin{scope}[xshift=\s cm]\fill[tint] (-1.7,-1.4) rectangle (1.7,1.4); \draw[rust,line width=1.6pt] (-1.7,0)--(1.7,0) (0,-1.4)--(0,1.4);\end{scope}}
\foreach \x in {-1,1} \foreach \y in {-.75,.75} \node[leaf] at (\x,\y) {\small $M_\ell(k)$};
\foreach \x/\y in {7/.75,5/-.75} {\draw[leaf,->] (\x+.35,\y) arc (0:300:.32);} \foreach \x/\y in {5/.75,7/-.75} {\draw[leaf,->] (\x+.35,\y) arc (0:-300:.32);}
\draw[<->] (2.1,0)--node[above]{\small $q=\zeta(1+\hbar)$}(3.9,0);
\node at (0,-1.85) {\small algebra over each point}; \node at (6,-1.85) {\small $\{X,Y\}=c\,XY$};
\end{tikzpicture}
```

The bracket vanishes when $X=0$ or $Y=0$, on the two lines where the algebra stops being Azumaya. In this example the noncommutative algebra and the Poisson geometry degenerate at the same points.

This is the simplest case of a pattern studied for quantized Weyl algebras in the paper on [section ideals](section-ideals-ore.html). There the relation is $tx-q\,xt=q-1$, the two lines are replaced by the curve $w^\ell=0$ with $w=1+xt$, and the paper compares the two degenerations precisely.
