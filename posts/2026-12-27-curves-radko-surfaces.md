---
title: Crossing the equator or touching it
date: 2026-12-27
order: 5
category: Papers explained
papertitle: Shifted Lagrangian geometry of curves in Radko surfaces
paper: 2611.08248
status: Submitted
with: Maxence Mayrand
tags: shifted symplectic geometry, Poisson geometry, Lie groupoids
summary: On a sphere whose rule for areas vanishes on the equator, a circle that crosses the equator and a circle that touches it have equivalent algebras, but only the first one can be straightened.
---

Draw a circle on a globe. It can miss the equator, cross it at two points, touch it at one point, or be the equator itself. The height $z$ tells crossing from touching. Along a meridian, $z$ changes sign at two points and has a simple zero at each of them. Along a circle that touches the equator, $z$ has only one zero, and this zero is double. Counted with multiplicity, both circles meet the equator twice.

Now measure small oriented areas on the globe with a weight equal to the height. The weight is positive in the north, negative in the south, and zero on the equator. Near a given circle, one can expand this weight in powers of the distance to the circle, and the coefficients define an algebra attached to the circle. Can this algebra tell a circle that crosses from a circle that touches?

The answer depends on what one calls the same algebra. If any algebraic equivalence is allowed, only the total number of contacts is visible, and it is $2$ for both circles. If the equivalence must come from a change of coordinates near the circle, the two cases separate. Around the meridian one can choose coordinates in which the expansion stops at its first term. Around the tangent circle this is impossible, and the obstruction is a vector at the point of contact that no change of coordinates can move.

<!--more-->

## The problem in simple words

A surface can carry a rule that measures small areas with a weight, and the weight may vanish along some circles. On the globe we take the height as weight, and the circle is the equator. We draw a curve on the surface and ask how it meets the zeros of the weight. It can cross them, or it can touch them without crossing.

Two objects are attached to the curve. The first is an algebra, obtained by expanding the weight in powers of the distance to the curve. The second is a space of arrows between the points of the curve. The aim of the paper is to compute both objects and to say which of them sees the difference between crossing and touching.

We follow two circles through the whole post, one that crosses the equator twice and one that touches it once. All the general statements can be tested on them.

```applet Move the circle. It touches the equator exactly when its angular radius equals the latitude of its centre.
sphere
```

## Counting contacts with multiplicity

Take the unit sphere, and a circle whose centre has latitude $L$ and whose angular radius is $\rho>0$, both at most $\pi/2$ and with $L\ge0$. Let $\varphi$ be the angle along the circle, measured from its highest point. The height of the points of the circle is
$$z(\varphi)=\sin L\cos\rho+\cos L\sin\rho\,\cos\varphi .$$
For $L<\rho$ this function has two simple zeros and the circle crosses the equator twice. For $L>\rho$ it has no zero. In the limiting case $0<L=\rho<\pi/2$ it equals $\sin L\cos L\,(1+\cos\varphi)$, which has one double zero, at $\varphi=\pi$. When $\rho$ decreases to $L$, the two simple zeros come together and merge.

Two circles will accompany us. The first one is a meridian $N$, that is, a great circle through the poles. The second one is the circle $N'$ with $L=\rho=\pi/4$. Along them,
$$z|_N=\cos\varphi,\qquad z|_{N'}=\tfrac12\,(1+\cos\varphi).$$

The circle $N'$ has its centre at latitude $45$ degrees and its radius is also $45$ degrees. Its highest point is therefore the north pole, where $z=1$, and its lowest point is on the equator, where $z=0$. The formula gives these two values at $\varphi=0$ and $\varphi=\pi$.

```tikz The meridian $N$ (green), the tangent circle $N'$ (red) and the equator $D$ (orange). On the right, the height along each circle. The green graph crosses zero twice, the red one touches zero once.
\begin{tikzpicture}[line cap=round,line width=.7pt]
\begin{scope}[scale=2.15]
\draw[mute] (0,0) circle (1);
\draw[ochre,line width=1.1pt,densely dotted] plot[domain=90:270,samples=50] ({sin(\x)},{-.342*cos(\x)});
\draw[ochre,line width=1.5pt] plot[domain=-90:90,samples=50] ({sin(\x)},{-.342*cos(\x)});
\draw[leaf,line width=1pt,densely dotted] plot[domain=112.8:292.8,samples=60] ({-.5*cos(\x)},{.9397*sin(\x)-.2962*cos(\x)});
\draw[leaf,line width=1.5pt] plot[domain=-67.2:112.8,samples=60] ({-.5*cos(\x)},{.9397*sin(\x)-.2962*cos(\x)});
\draw[rust,line width=1.5pt] plot[domain=0:360,samples=80,smooth cycle] ({.25*(1-cos(\x))+.6124*sin(\x)},{.4698*(1+cos(\x))-.1481*(1-cos(\x))+.1209*sin(\x)});
\fill[leaf] (-.5,-.296) circle (.04);
\fill[leaf] (.5,.296) circle (.03);
\fill[rust] (.5,-.296) circle (.04);
\node[leaf] at (-.62,.42) {\small $N$};
\node[rust] at (.36,.55) {\small $N'$};
\node[ochre] at (1.14,-.05) {\small $D$};
\node[rust] at (.52,-.45) {\small $p$};
\end{scope}
\begin{scope}[xshift=4.1cm,yshift=1.15cm]
\draw[ochre,line width=1.1pt] (0,0)--(5.4,0);
\draw[leaf,line width=1.5pt] plot[domain=0:360,samples=80] ({\x/72+.2},{.75*cos(\x)});
\fill[leaf] ({90/72+.2},0) circle (2.2pt) ({270/72+.2},0) circle (2.2pt);
\node at (2.7,-1.02) {\small two simple zeros: $1+1=2$};
\node[ochre] at (5.95,0) {\small $z=0$};
\end{scope}
\begin{scope}[xshift=4.1cm,yshift=-1.55cm]
\draw[ochre,line width=1.1pt] (0,0)--(5.4,0);
\draw[rust,line width=1.5pt] plot[domain=0:360,samples=80] ({\x/72+.2},{.6*(1+cos(\x))});
\fill[rust] ({180/72+.2},0) circle (2.2pt);
\node at (2.7,-.45) {\small one double zero: $2$};
\node[ochre] at (5.95,0) {\small $z=0$};
\end{scope}
\end{tikzpicture}
```

For a general curve on the sphere, the **contact multiplicity** $m_p$ at a common point $p$ with the equator is the order of vanishing at $p$ of the height restricted to the curve. A transverse crossing has $m_p=1$, and tangency means $m_p\ge2$. Circles only give $1$ and $2$, but a curve given near $\theta=0$ by $z=\theta^5$, where $\theta$ is the longitude, has a contact of multiplicity $5$. The value $m_p=\infty$ also occurs, for a curve so flat that all derivatives of the height vanish at $p$.

## A rule for areas that vanishes on the equator

Let $\theta$ be the longitude. The ordinary area of the sphere is $d\theta\,dz$. Two functions $f,g$ on the sphere produce a third one,
$$\{f,g\}=z\Big(\frac{\partial f}{\partial z}\frac{\partial g}{\partial\theta}-\frac{\partial f}{\partial\theta}\frac{\partial g}{\partial z}\Big).$$
The parenthesis is the oriented area of the parallelogram spanned by the variations of $f$ and $g$, and $z$ is the weight. The object that takes the variations of two functions and returns this number is written
$$\sigma=z\,\partial_z\wedge\partial_\theta$$
and is called a **Poisson bivector**. The operation $\{\cdot,\cdot\}$ is its Poisson bracket.

```tikz The weight $z$, drawn as oriented parallelograms. Their area is proportional to $\lvert z\rvert$ and their orientation changes across the equator, where they shrink to points.
\begin{tikzpicture}[line width=.7pt,line cap=round]
\draw[mute] (-.9,-1.85) rectangle (8.1,1.85);
\draw[ochre,line width=1.6pt] (-.9,0)--(8.1,0);
\node[ochre,right] at (8.15,0) {\small $D$, weight $0$};
\node[right] at (8.15,1.3) {\small north, weight $>0$};
\node[right] at (8.15,-1.3) {\small south, weight $<0$};
\foreach \x in {0,1.8,3.6,5.4,7.2} {
 \draw[leaf,fill=tint] (\x-.36,1.32-.36) rectangle (\x+.36,1.32+.36);
 \draw[leaf,fill=tint] (\x-.208,.44-.208) rectangle (\x+.208,.44+.208);
 \draw[ochre,fill=sand] (\x-.36,-1.32-.36) rectangle (\x+.36,-1.32+.36);
 \draw[ochre,fill=sand] (\x-.208,-.44-.208) rectangle (\x+.208,-.44+.208);
 \fill[ochre] (\x,0) circle (1.8pt);
 \draw[leaf,-{Stealth[length=4pt]}] ([shift={(\x,1.32)}]150:.2) arc (150:-130:.2);
 \draw[ochre,-{Stealth[length=4pt]}] ([shift={(\x,-1.32)}]30:.2) arc (30:310:.2);
}
\end{tikzpicture}
```

For the two coordinates themselves, $\{z,\theta\}=z$. At height $\tfrac12$ the value is $\tfrac12$, on the equator it is $0$, and in the southern hemisphere it is negative.

The set where the bivector vanishes is its **degeneracy locus** $D$, here the equator. Where the bivector does not vanish, it can be inverted into an area form, and the surface is called symplectic there. On the sphere this inverse is an area with density $1/\lvert z\rvert$, which blows up at the equator.

The paper works with every surface of this kind. A **Radko surface** is a compact oriented surface $\Sigma$ with a Poisson bivector $\sigma$ that vanishes transversely along a nonempty union of circles $D$. "Transversely" means that the weight has a nonzero derivative at each of its zeros. Near a component $D_j$ of $D$ there are coordinates $(t,r)$, with $t\in\R/\ell_j\Z$, in which
$$\sigma = r\,\partial_r\wedge\partial_t,\qquad D_j=\{r=0\}.$$
On the sphere, $t=\theta$ and $r=z$. The number $\ell_j>0$ is the **modular period** of $D_j$. On the sphere it is $2\pi$.

This period is attached to a vector field. A function $f$ generates a motion, the Hamiltonian vector field $X_f$ defined by $X_f(g)=\{f,g\}$. Fix a volume form and ask how much this motion dilates it. The answer, the divergence of $X_f$, depends on $f$ through a vector field called the **modular vector field** $X_{\mathrm{vol}}$, introduced by Weinstein (1997). On the sphere with its ordinary area, the computation takes one line:
$$X_f=z\,\frac{\partial f}{\partial z}\,\partial_\theta-z\,\frac{\partial f}{\partial\theta}\,\partial_z,\qquad
\operatorname{div}X_f=-\frac{\partial f}{\partial\theta}.$$
Hence $X_{\mathrm{vol}}=-\partial_\theta$. Another volume form changes $X_{\mathrm{vol}}$ by a Hamiltonian vector field, and all of these vanish on $D$. So the restriction of $X_{\mathrm{vol}}$ to $D$ depends only on $\sigma$. It equals $-\partial_t$ on $D_j$, and $\ell_j$ is the time it needs to go once around.

::: plain
The sphere carries a rule that gives a signed size to small parallelograms. The size is proportional to the height, so it is zero on the equator. The rule also singles out a rotation of the equator at a definite speed. This rotation is intrinsic, because it depends on the rule and on no other choice. It will come back as the obstruction for the tangent circle.
:::

## Where the question comes from

A submanifold $N$ of a Poisson manifold is **coisotropic** if the bracket of two functions that vanish on $N$ also vanishes on $N$. Such a submanifold has two companions.

The first one is infinitesimal. Cattaneo and Felder (2007) attached to $N$ a homotopy Poisson algebra, which records how the Poisson bivector varies in the directions normal to $N$. It depends on a choice of coordinates near $N$. Cattaneo and Schätz (2008) proved that another choice gives an equivalent algebra, for a flexible notion of equivalence explained below. The second one is global. Cattaneo (2004) constructed a groupoid, that is, a space of arrows between the points of $N$, inside a larger groupoid attached to the ambient manifold. In general it is only immersed, so it may cross itself.

Shifted Poisson geometry treats the two companions together. Mayrand (2025) showed that the intersection of two such groupoids, taken in a suitable derived sense, carries a Poisson structure when it is clean and the induced Dirac structure is smooth. The [previous paper](one-shifted-coisotropics.html) extends the infinitesimal and global constructions to general 1-shifted coisotropics.

To use this theory on an example, one has to answer concrete questions. Is the groupoid of $N$ embedded? When is the intersection of two of them clean? Which part of the algebra depends on $N$, and which part on the coordinates? In a surface, every curve is coisotropic: if $f$ and $g$ vanish on the curve, their variations are proportional along it and $\{f,g\}=0$ there. So there are many examples. If the surface is symplectic and connected, the answers are simple. Any two points are joined by exactly one arrow, intersections of curves are always clean, and all brackets beyond the differential can be removed. What remains to understand is the neighbourhood of the zeros of the bivector.

The surfaces with the simplest zeros are the ones above. Radko (2002) classified them by the oriented degeneracy locus, the modular periods and a regularized volume. Radko and Shlyakhtenko (2006) wrote the symplectic form of the groupoid of the local model. The same surfaces are the compact oriented log symplectic surfaces with nonempty degeneracy locus. Guillemin, Miranda and Pires (2014) studied log symplectic manifolds, also called $b$-symplectic, and Gualtieri and Li (2014) described the groupoids that integrate them. Geudens and Zambon (2021, 2022) studied coisotropic and Lagrangian submanifolds in this setting. The paper computes both companions for the admissible curves defined below, and compares what they retain.

## Three kinds of contact

A curve is a closed embedded one-dimensional submanifold. It is **admissible** if each component lies in $\Sigma\setminus D$, or is a component of $D$, or meets $D$ in finitely many points. At a point of $N\cap D$, three things can happen.

```tikz The three local pictures of a curve $N$ near the degeneracy locus $D$ (orange).
\begin{tikzpicture}[line cap=round,line width=.7pt]
\foreach \x/\name in {0/{transverse, $m=1$},4.3/{tangent, $m\geq 2$},8.6/{contained, $N\supset D_j$}} {
  \draw[ochre,line width=1.3pt] (\x-1.5,0)--(\x+1.5,0);
  \node at (\x,-1.5) {\small \name};
}
\node[ochre] at (-1.8,.0) {\small $D$};
\draw[leaf,line width=1.7pt] (-.75,-1)--(.75,1) node[right]{\small $N$};
\fill[leaf] (0,0) circle (2.4pt);
\draw[rust,line width=1.7pt] plot[domain=-1.3:1.3,samples=40] ({4.3+\x},{.6*\x*\x}) node[right]{\small $N$};
\fill[rust] (4.3,0) circle (2.4pt);
\draw[leaf,line width=2.6pt] (7.1,0)--(10.1,0);
\draw[ochre,line width=1.1pt,densely dashed] (7.1,0)--(10.1,0) node[right,leaf]{\small $N$};
\end{tikzpicture}
```

The contact multiplicity $m_p$ is defined as on the sphere, with $r$ in place of the height. We say that $N$ is tangent to $D$ at $p$ if $T_pN=T_pD$. This includes the case where $N$ contains the component of $D$ through $p$.

## The algebra of a curve

In this section, we attach to each component of the curve an algebra with brackets, and we compute these brackets.

Let $N_c$ be a component of the curve. To expand $\sigma$ near $N_c$, we need coordinates $(x,y)$ in which $x$ runs along $N_c$ and $y$ measures the distance to it, so that $N_c=\{y=0\}$. The lines $x=\text{constant}$ leave the curve in a transverse direction. Such a choice of normal lines and of a coordinate on them is what a **tubular neighbourhood** $\psi$ provides, up to the choice of $x$ and of a unit of length $e$ on the normal lines. By definition, two tubular neighbourhoods agree along the curve to first order, up to the slope of the normal lines. They may differ by this slope and by terms of order $y^2$. In these coordinates, we expand the weight in powers of $y$:
$$\sigma=\Big(\sum_{k\ge0}\upsilon_k(x)\,y^k\Big)\,\partial_x\wedge\partial_y .$$

The algebra lives on $\mathfrak a_c=C^\infty(N_c)\oplus C^\infty(\nu_{N_c})$. In degree $0$ it contains the functions $f$ on the curve. In degree $1$ it contains the sections $g\,e$ of the normal bundle $\nu_{N_c}$, that is, infinitesimal displacements of the curve. It has a differential $\lambda_1$, a bracket $\lambda_2$ with two arguments, a bracket $\lambda_3$ with three arguments, and so on. Each bracket obeys the product rule in each argument, and together they satisfy the Jacobi identity up to controlled corrections. This is what the words **homotopy Poisson algebra** mean here.

::: theorem Proposition 6.1 (the brackets)
Up to antisymmetry, the only possibly nonzero brackets are
$$\lambda_n(f,g_1e,\dots,g_{n-1}e)=(n-1)!\;\upsilon_{n-1}\,f'\,g_1\cdots g_{n-1}\,e,\qquad n\ge1.$$
:::

The brackets are the Taylor coefficients of the weight in the normal direction, one by one. The first two are $\lambda_1(f)=\upsilon_0f'e$ and $\lambda_2(f,ge)=\upsilon_1f'g\,e$. The coefficient $\upsilon_0$ is the weight on the curve itself. Changing the coordinates or the neighbourhood multiplies it by a function without zeros. So it vanishes exactly at the contacts, to order $m_p$, whatever the choices. The other coefficients depend on the neighbourhood, as the simplest example shows.

For instance, let the weight be $x^2+y$, so that $\upsilon_0=x^2$, $\upsilon_1=1$ and all other coefficients are zero. Then $\lambda_1(f)=x^2f'e$ and $\lambda_2(f,ge)=f'g\,e$, and there is no bracket with three or more arguments. If the weight were $x^2+y+5y^2$, there would be one more bracket, $\lambda_3(f,ge,he)=10\,f'gh\,e$, where $10=2!\cdot5$.

::: example A circle of latitude
Let $N=\{z=z_0\}$ with $0<\lvert z_0\rvert<1$. With $x=\theta$ and $y=z-z_0$,
$$\sigma=-(z_0+y)\,\partial_x\wedge\partial_y .$$
Here $\upsilon_1=-1$, and the bracket $\lambda_2$ is not zero. Now replace $y$ by $\tilde y=z_0\log(1+y/z_0)$. It agrees with $y$ to first order along $N$, and
$$\sigma=-z_0\,\partial_x\wedge\partial_{\tilde y}.$$
To see this, differentiate the new coordinate: $\frac{d\tilde y}{dy}=\frac{z_0}{z_0+y}$, so $\partial_y=\frac{z_0}{z_0+y}\,\partial_{\tilde y}$, and the factor $z_0+y$ cancels. The weight no longer depends on the normal coordinate, and all brackets beyond the differential vanish. The bracket $\lambda_2$ came from the first choice of coordinate.
:::

The logarithm breaks down as $z_0\to0$, when the circle reaches the equator. This suggests that something in $\lambda_2$ becomes intrinsic at $D$.

## The two circles have the same cohomology

The simplest invariant of the algebra is the cohomology of $\lambda_1$. In degree $1$ it is the space of all sections $g\,e$ divided by those of the form $\lambda_1(f)=\upsilon_0f'e$. Its dimension counts the conditions that $g$ must satisfy to be of this form. We can compute it by hand for our two circles. After a choice of the angle $\varphi$ and of the frame $e$, we may take $\upsilon_0=\sin\varphi$ for the meridian, with zeros at $0$ and $\pi$, and $\upsilon_0=1+\cos\varphi$ for the tangent circle, with a double zero at $\pi$.

- **Meridian.** The equation $g=\sin\varphi\,f'$ forces $g(0)=0$ and $g(\pi)=0$. Then $g/\sin\varphi$ is smooth, and it is the derivative of a function on the circle exactly when its integral is zero. This makes $3$ conditions.
- **Tangent circle.** The equation $g=(1+\cos\varphi)\,f'$ forces $g(\pi)=0$ and $g'(\pi)=0$. Again $g/(1+\cos\varphi)$ must have integral zero. This also makes $3$ conditions.

In both cases the functions $1,\cos\varphi,\sin\varphi$ represent a basis of the quotient. Two simple contacts and one double contact cost the same number of conditions. In general, if $N_c\not\subset D$ and all multiplicities are finite, the same count gives
$$\dim H^1(\mathfrak a_c,\lambda_1)=1+\sum_p m_p .$$

## Straightening a curve

The goal of this section is to decide when the higher brackets can be removed by a change of coordinates near the curve.

We say that a tubular neighbourhood **straightens** the curve if all brackets $\lambda_n$ with $n\ge2$ vanish. By Proposition 6.1 this means that $\upsilon_k=0$ for all $k\ge1$, so the expansion of the weight does not involve $y$. Let us try this near a contact, on two models.

- **Transverse contact.** Let $\sigma=(x+y)\,\partial_x\wedge\partial_y$. The weight vanishes on the line $x+y=0$, which crosses the curve $y=0$. Put $X=x+y$. Then $\partial_x\wedge\partial_y=\partial_X\wedge\partial_y$ and $\sigma=X\,\partial_X\wedge\partial_y$. The curve is straightened. We have tilted the normal lines so that one of them is $D$.
- **Tangential contact.** Let $\sigma=(x^2+y)\,\partial_x\wedge\partial_y$. The weight vanishes on a parabola tangent to the curve $y=0$ at the origin. Tilting the normal lines replaces $x$ by $X+\kappa y$, and $x^2$ becomes $X^2+2\kappa Xy+\cdots$. At $X=0$ the new terms vanish and the coefficient of $y$ is still $1$.

```tikz Straightening asks for normal lines (grey) along which the weight is constant. Then the normal line through a contact lies in $D$ (orange). At a transverse contact the normal lines can be tilted until this happens. At a tangential contact $D$ has the direction of the curve, and no normal line has this direction.
\begin{tikzpicture}[line cap=round,line width=.7pt]
\begin{scope}
\clip (-1.75,-1.25) rectangle (1.75,1.25);
\foreach \x in {-1.5,-1,...,1.5} \draw[mute] (\x,-1.2)--(\x,1.2);
\draw[ochre,line width=1.7pt] (.8,-1.2)--(-.8,1.2);
\draw[leaf,line width=1.7pt] (-1.7,0)--(1.7,0);
\fill (0,0) circle (2pt);
\end{scope}
\node at (0,-1.6) {\small transverse, first choice};
\draw[-{Stealth[length=6pt]}] (1.95,0)--(2.65,0);
\begin{scope}[xshift=4.6cm]
\begin{scope}
\clip (-1.75,-1.25) rectangle (1.75,1.25);
\foreach \x in {-2.5,-2,...,2.5} \draw[mute] (\x+.8,-1.2)--(\x-.8,1.2);
\draw[ochre,line width=1.7pt] (.8,-1.2)--(-.8,1.2);
\draw[leaf,line width=1.7pt] (-1.7,0)--(1.7,0);
\fill (0,0) circle (2pt);
\end{scope}
\node at (0,-1.6) {\small transverse, straightened};
\end{scope}
\begin{scope}[xshift=9.4cm]
\begin{scope}
\clip (-1.75,-1.25) rectangle (1.75,1.25);
\foreach \x in {-1.5,-1,...,1.5} \draw[mute] (\x,-1.2)--(\x,1.2);
\draw[ochre,line width=1.7pt] plot[domain=-1.6:1.6,samples=40] (\x,{-.45*\x*\x});
\draw[rust,line width=1.7pt] (-1.7,0)--(1.7,0);
\fill (0,0) circle (2pt);
\end{scope}
\node at (0,-1.6) {\small tangent, never straightened};
\end{scope}
\end{tikzpicture}
```

The same argument works at any tangential contact $p$. The weight has a nonzero derivative at $p$, because it vanishes transversely along $D$. Its derivative in the direction of the curve is $\upsilon_0'(p)=0$, since $m_p\ge2$. So its derivative in the normal direction, which is $\upsilon_1(p)$, cannot be zero.

For the tangent circle $N'$, everything is explicit. In space, $N'$ is cut out by the plane $u+z=1$, where $u=\sqrt{1-z^2}\cos\theta$ is the horizontal coordinate in the direction $\theta=0$. Squaring $1-z=u$ and dividing by $1-z$ gives $(1+z)\cos^2\theta=1-z$. Away from the north pole, $N'$ is therefore the graph
$$z=h(\theta)=\frac{\sin^2\theta}{1+\cos^2\theta}=\tfrac12\theta^2+O(\theta^4),\qquad \lvert\theta\rvert<\tfrac{\pi}{2}.$$
In the coordinates $x=\theta$ and $y=z-h(\theta)$, we get
$$\begin{aligned}\sigma&=-(h(x)+y)\,\partial_x\wedge\partial_y,\\ \lambda_1(f)&=-h\,f'\,e,\qquad \lambda_2(f,ge)=-f'g\,e .\end{aligned}$$
At the contact point, $\upsilon_1=-1$. The bracket $\lambda_2$ differentiates $f$ along $-\partial_\theta$, and this is the modular vector field computed above.

::: plain
Straightening a curve means finding coordinates in which the rule for areas does not change when one moves away from the curve. Near a crossing, the zeros of the rule leave the curve, and the coordinates can follow them. Near a tangency, the zeros of the rule follow the curve itself. The rule must then change as soon as one moves away, and the first rate of change is a fixed vector.
:::

## Two ways to compare algebras

To say precisely what "the same algebra" means, we need the maps between homotopy algebras. An **$L_\infty$-isomorphism** $F$ is a sequence of maps $F_1,F_2,\dots$, where $F_n$ takes $n$ arguments. The first map $F_1$ is bijective. It need not preserve the bracket $\lambda_2$ exactly. The map $F_2$ corrects the defect, $F_3$ corrects the next one, and so on. This is the flexible equivalence announced above.

Two tubular neighbourhoods of the same submanifold produce such an $F$, with $F_1=\mathrm{id}$. An isomorphism obtained in this way comes from geometry. It is natural to ask how to recognize these isomorphisms among all the others. The tool is the logarithm. The sequence $F$ can be encoded as a single automorphism of a coalgebra, which makes sense of $\log F$ when $F_1=\mathrm{id}$. The answer holds for any coisotropic submanifold, in any dimension.

::: theorem Theorem A (isomorphisms induced by a change of neighbourhood)
Let $\psi,\psi'$ be tubular neighbourhoods of a coisotropic submanifold of a Poisson manifold, and let $\mathfrak a$ be the algebra of sections of $\wedge^\bullet\nu_N$. An $L_\infty$-isomorphism $F\colon(\mathfrak a,\lambda^\psi)\to(\mathfrak a,\lambda^{\psi'})$ is induced by a change of tubular neighbourhood if and only if $F_1=\mathrm{id}$ and the Taylor coefficients of positive arity of $\log F$ are multiderivations of $\mathfrak a$.
:::

The Taylor coefficients of $\log F$ are its components with $1,2,3,\dots$ arguments. A **multiderivation** is a map that obeys the product rule in each argument. A change of tubular neighbourhood is here a formal diffeomorphism $\varphi$ of the normal bundle along $N$, equal to the identity on $N$ and on $\nu_N$, that carries one formal Poisson bivector to the other. "Formal" means that only the Taylor expansion along $N$ matters. The theorem turns a question about the existence of coordinates into a test on $F$ alone.

```tikz The proof of Theorem A. Higher derived brackets turn a formal vector field into a coderivation whose coefficients are multiderivations. The map $\Phi$ is defined so that the square commutes.
\begin{tikzcd}[column sep=5.4em,row sep=3em]
{\{\text{formal vector fields of weight}\geq 1\}} \arrow[r,hook,"\mathcal D"] \arrow[d,leaf,"\exp"',"\cong"] & {\{\text{coderivations of arity}\geq2\}} \arrow[d,leaf,"\exp","\cong"']\\
{\{\text{formal changes }\varphi\}} \arrow[r,hook,"\Phi"'] & {\{\text{isomorphisms with } F_1=\mathrm{id}\}}
\end{tikzcd}
```

The square explains why the logarithm appears. A change of neighbourhood $\varphi$ is the flow at time $1$ of a formal vector field of weight at least $1$, which means that it vanishes on $N$ and acts trivially on $\nu_N$ to first order. For vector fields the correspondence $\mathcal D$ is linear, it is injective, and its image consists precisely of the coderivations whose coefficients are multiderivations (Lemma 2.6). Taking exponentials gives the isomorphisms, and taking the logarithm goes back. The logarithm cannot be dropped from the statement. The paper gives an induced isomorphism in $\R^4$ whose third coefficient $F_3$ is not a multiderivation (Remark 2.14).

## Algebraic and geometric equivalence of the two circles

We can now compare the two circles. The next theorem says which information on the contacts is preserved by each notion of equivalence.

::: theorem Theorem D
Let $N_c\not\subset D$ be a component of an admissible curve in a Radko surface, and let $\psi$ be a tubular neighbourhood of $N_c$.

1. The algebra $(\mathfrak a_c,\lambda^\psi)$ is $L_\infty$-isomorphic to the complex $(\mathfrak a_c,\lambda_1)$. Two such components have $L_\infty$-isomorphic algebras if and only if they have the same total multiplicity $\sum_p m_p\in\{0,1,2,\dots\}\cup\{\infty\}$.
2. An $L_\infty$-isomorphism $(\mathfrak a_c,\lambda^\psi)\to(\mathfrak a_c,\lambda_1)$ can be chosen to be induced by a change of tubular neighbourhood if and only if all contacts of $N_c$ with $D$ are transverse. For every $\psi$, the binary bracket is $\lambda_2^\psi(f,v)=X(f)\,v$ for a vector field $X$ on $N_c$, with $X(p)=X_{\mathrm{vol}}(p)$ at every tangential contact $p$.
:::

In part 1, isomorphisms are purely algebraic: no continuity, locality or compatibility with products is required. For the sphere (Example 6.21 of the paper), both $N$ and $N'$ have total multiplicity $2$, so their algebras are $L_\infty$-isomorphic. The meridian can be straightened, and in a suitable neighbourhood its only nonzero bracket is $\lambda_1(f)=\sin(\varphi)f'e$. The tangent circle cannot, and $X(p)=-\partial_\theta$ in every neighbourhood.

**Why part 1 holds.** A bracket $\lambda_n$ with $n\ge2$ needs exactly one function among its arguments, and this function is differentiated. The cohomology of $\lambda_1$ is represented by the constant functions, whose derivative is zero, and by normal sections. So all brackets vanish on these representatives. By Kontsevich's decomposition theorem, the algebra is then isomorphic to its complex. Two such complexes are isomorphic as soon as their cohomologies have the same dimension, and this dimension is governed by $\sum_p m_p$.

**Why part 2 holds.** A change of neighbourhood involves at lowest order two free functions on $N_c$. The function $\kappa$ tilts the normal lines, and $\rho$ rescales them to second order. By Lemma 6.3, the coefficient $\upsilon_1$ becomes
$$\tilde\upsilon_1=\upsilon_1+\kappa\,\upsilon_0'-(\kappa'+2\rho)\,\upsilon_0 .$$
Away from $D$, $\upsilon_0\neq0$ and $\rho$ can be used to cancel $\upsilon_1$, as the logarithm did for the circle of latitude. At a transverse contact, $\upsilon_0=0$ but $\upsilon_0'\neq0$, and $\kappa$ does the work. At a tangential contact both vanish, so $\tilde\upsilon_1(p)=\upsilon_1(p)$. A local computation identifies this value with the modular vector field, which has no zero on $D$. When every contact is transverse, the same method applies to $\upsilon_2,\upsilon_3,\dots$ in turn.

We can try the formula on the two models of the previous section. For the transverse contact, $\upsilon_0=x$ and $\upsilon_1=1$. With $\kappa=-1$ and $\rho=0$ we get $\tilde\upsilon_1=1-1=0$. This is the tilt $X=x+y$ found above. For the tangential contact, $\upsilon_0=x^2$ and $\upsilon_1=1$. At $x=0$ both $\upsilon_0$ and $\upsilon_0'=2x$ vanish, so $\tilde\upsilon_1(0)=1$ for every choice of $\kappa$ and $\rho$.

For $N_c=D_j$ the differential vanishes, $\lambda_2(f,v)=X_{\mathrm{vol}}(f)\,v$ for every neighbourhood, and no $L_\infty$-isomorphism removes the binary bracket. Yet all these algebras are $L_\infty$-isomorphic to each other, whatever the modular period (Proposition 6.16).

## The arrows of a curve

The second companion of a curve is made of arrows. A **groupoid** over $\Sigma$ is a space of arrows between points of $\Sigma$, which can be composed when the end of one is the start of the next, and which can be reversed. The groupoid used here is the adjoint symplectic groupoid $\mathcal G_\Sigma$, the smallest source-connected one attached to $\sigma$. The paper writes it explicitly (Proposition 3.6).

On the sphere it looks as follows. Between two points of the same open hemisphere there is exactly one arrow. Between two different hemispheres there is none. Near the equator, an arrow is described by two numbers $a>0$ and $b$, and it sends $(\theta,z)$ to
$$(\theta+bz,\;az).$$
So $a$ is the ratio of the two heights, and $b$ is the horizontal displacement divided by the height, up to a discrete identification that records the length $2\pi$ of the equator. At a point of the equator, $z=0$ and all these arrows are loops. The loops form the group $\mathrm{Aff}^+(\R)=\{(a,b):a>0\}$. The elements $(1,b)$ form its translation subgroup, and the conjugates of $\{(a,0)\}$ are its dilation subgroups. The same description holds near every $D_j$, with $(t,r)$ in place of $(\theta,z)$ and $\ell_j$ in place of $2\pi$.

Now keep only the arrows that join points of a curve. What happens when both ends tend to a contact?

- **Along the meridian** $\theta=0$, an arrow goes from height $z$ to height $az$, with $b=0$. When $z\to0$ the ratio $a$ is preserved, and the limit is the loop $(a,0)$.
- **Along the curve** $z=\theta^2$, an arrow goes from $\theta$ to $\theta+b\theta^2$, and the ratio of the heights is $a=(1+b\theta)^2$. For $b=1$ it is $1.21$ at $\theta=0.1$ and $1.0201$ at $\theta=0.01$. When $\theta\to0$ the ratio tends to $1$, and the limit is the loop $(1,b)$.

```tikz Arrows near a contact, drawn as pairs (source, target). Each line collects the arrows with the same limit loop at the centre. For a transverse contact the lines have different slopes $a$. For a tangent one they all have slope $1$ and differ by their curvature $b$.
\begin{tikzpicture}[line width=.6pt,line cap=round]
\begin{scope}
\draw[mute] (-1.6,-1.6) rectangle (1.6,1.6);
\draw[mute,densely dashed] (-1.6,0)--(1.6,0) (0,-1.6)--(0,1.6);
\begin{scope}\clip (-1.6,-1.6) rectangle (1.6,1.6);
\foreach \a in {.25,.55,1,1.8,4} \draw[leaf,line width=1.1pt] (-1.6,{-1.6*\a})--(1.6,{1.6*\a});
\end{scope}
\draw[leaf,fill=white,line width=1pt] (0,0) circle (3pt);
\node[leaf,right] at (1.65,.4) {\small $a=\frac14$};
\node[leaf,right] at (1.65,1.55) {\small $a=1$};
\node[leaf] at (.55,1.85) {\small $a=4$};
\node at (0,-1.95) {\small source $z$};
\node[rotate=90] at (-1.95,0) {\small target $z'$};
\node at (0,2.4) {\small transverse: $z'=az$};
\end{scope}
\begin{scope}[xshift=6.4cm]
\draw[mute] (-1.6,-1.6) rectangle (1.6,1.6);
\draw[mute,densely dashed] (-1.6,0)--(1.6,0) (0,-1.6)--(0,1.6);
\begin{scope}\clip (-1.6,-1.6) rectangle (1.6,1.6);
\foreach \b in {-.3,-.15,0,.15,.3} \draw[rust,line width=1.1pt] plot[domain=-1.6:1.6,samples=40] (\x,{\x+\b*\x*\x});
\end{scope}
\draw[rust,fill=white,line width=1pt] (0,0) circle (3pt);
\node[rust,right] at (1.65,.8) {\small $b<0$};
\node[rust] at (1.05,1.85) {\small $b>0$};
\node at (0,-1.95) {\small source $\theta$};
\node[rotate=90] at (-1.95,0) {\small target $\theta'$};
\node at (0,2.4) {\small tangent, $m=2$: $\theta'=\theta+b\theta^2$};
\end{scope}
\end{tikzpicture}
```

In the second case, the ratio of the heights comes from one line of computation. The target has longitude $\theta+b\theta^2=\theta(1+b\theta)$, and since it is on the curve, its height is the square of this number, $\theta^2(1+b\theta)^2$. Dividing by the height $\theta^2$ of the source gives $(1+b\theta)^2$.

This is the general behaviour. In the statement, $TN^\circ$ is the conormal bundle of $N$, which is the infinitesimal form of the groupoid we are looking for. A subgroupoid is Lagrangian if it has half the dimension of $\mathcal G_\Sigma$ and the symplectic form of $\mathcal G_\Sigma$ vanishes on it.

::: theorem Theorem B
Let $N$ be an admissible curve in a Radko surface. Then $TN^\circ$ integrates to an embedded Lagrangian subgroupoid $\mathcal L\rightrightarrows N$ of $\mathcal G_\Sigma$, whose isotropy group at $p\in N\cap D$ is the translation subgroup if $N$ is tangent to $D$ at $p$, and a dilation subgroup otherwise.
:::

The isotropy group at $p$ is the group of loops at $p$. So the groupoid distinguishes crossing from touching by the type of the group that closes it up at the contact. Away from $D$, an arrow of $\mathcal L$ is a pair of points in the same component of $N\setminus D$. The word "embedded" is the part that requires work. The paper describes the arrows near an arbitrary contact by smooth divided differences (Lemmas 4.6 and 4.8), and then checks that the local pieces glue to an embedded surface. Care is needed when the two sides of a tangential contact belong to the same arc, as for $N'$, because then $\mathcal L$ also contains arrows joining them.

## Intersecting two curves

The groupoids $\mathcal L_1$ and $\mathcal L_2$ of two curves are 1-shifted Lagrangians in $\mathcal G_\Sigma$, and shifted geometry gives a meaning to their intersection. A point of it is a triple $(x,g,y)$ with $x\in N_1$, $y\in N_2$ and $g$ an arrow from $x$ to $y$. So the two points need not coincide, and it is enough that an arrow joins them. The resulting groupoid is the homotopy fibre product $\mathcal L_1\times^h_{\mathcal G_\Sigma}\mathcal L_2$. It is **clean** if the space of triples is a submanifold whose tangent space at each point is the one predicted by the linearized equations. When it is clean, the general theory gives it a 0-shifted Poisson structure.

Let us compute three examples near a loop, with the coordinates $(a,b,\theta,z)$ on arrows.

- **The meridian with itself.** The source $(\theta,z)$ and the target $(\theta+bz,az)$ must lie on $\theta=0$. This gives $\theta=0$ and $bz=0$. The solutions form two surfaces, $\{z=0\}$ and $\{b=0\}$, that cross along a curve. The product is not clean.
- **The curve $z=\theta^2$ with the meridian.** The equations are $z=\theta^2$ and $\theta+b\theta^2=0$. Near a loop, the only solution is $\theta=0$, hence $z=0$. The solutions form the surface of all loops $(a,b)$, and the linearized equations also predict dimension $2$. The product is clean.
- **The curve $z=\theta^2$ with itself.** The equations are $z=\theta^2$ and $\theta^2\big(a-(1+b\theta)^2\big)=0$. The solutions form two sheets that meet where $\theta=0$ and $a=1$. At every loop the linearized equations predict dimension $3$, but the solutions have dimension $2$. The product is not clean.

```tikz Slices of the space of triples near the loops, for the three examples. Green sheets are where the dimension is the predicted one. Red marks the points where cleanness fails.
\begin{tikzpicture}[line width=.7pt,line cap=round]
\begin{scope}
\draw[mute] (-1.5,-1.3) rectangle (1.5,1.3);
\draw[leaf,line width=1.7pt] (0,-1.3)--(0,1.3) (-1.5,0)--(1.5,0);
\fill[rust] (0,0) circle (3.2pt);
\node at (0,-1.62) {\small height $z$};
\node[rotate=90] at (-1.78,0) {\small $b$};
\node at (0,1.68) {\small meridian, meridian};
\node at (0,-2.15) {\small $bz=0$};
\end{scope}
\begin{scope}[xshift=4.5cm]
\draw[mute] (-1.5,-1.3) rectangle (1.5,1.3);
\draw[leaf,line width=1.7pt] (0,-1.3)--(0,1.3);
\node at (0,-1.62) {\small longitude $\theta$};
\node[rotate=90] at (-1.78,0) {\small $b$};
\node at (0,1.68) {\small tangent, meridian};
\node at (0,-2.15) {\small $\theta=0$};
\end{scope}
\begin{scope}[xshift=9cm]
\draw[mute] (-1.5,-1.3) rectangle (1.5,1.3);
\begin{scope}\clip (-1.5,-1.3) rectangle (1.5,1.3);
\draw[leaf,line width=1.7pt] plot[domain=-1.5:1.5,samples=40] (\x,{-.45+.85*((1+.42*\x)*(1+.42*\x)-1)});
\draw[rust,line width=1.7pt] (0,-1.3)--(0,1.3);
\end{scope}
\fill[rust] (0,-.45) circle (3.2pt);
\node[right] at (.05,-.68) {\small $a=1$};
\node at (0,-1.62) {\small longitude $\theta$};
\node[rotate=90] at (-1.78,0) {\small $a$ ($b$ fixed)};
\node at (0,1.68) {\small tangent, tangent};
\node at (0,-2.15) {\small $\theta^2\big(a-(1+b\theta)^2\big)=0$};
\end{scope}
\end{tikzpicture}
```

In the first example, the failure can be located. The linearized equations at a solution with $\theta=z=0$ are $d\theta=0$ and $b\,dz=0$. If $b\neq0$, they leave two free directions, $da$ and $db$, and the solutions form a surface, as predicted. If $b=0$, the second equation is empty and three directions are left. The solutions still have dimension two there. The prediction is wrong exactly on the curve where the two surfaces cross.

The general criterion follows the same pattern.

::: theorem Theorem C
Let $N_1,N_2$ be admissible curves in a Radko surface. Then $\mathcal L_1\times^h_{\mathcal G_\Sigma}\mathcal L_2$ is clean if and only if, at every point of $N_1\cap N_2\cap D$, either both curves contain the component of $D$ through this point, or exactly one of them is tangent to $D$.
:::

Recall that a curve containing $D_j$ counts as tangent to $D$ along $D_j$. The proof lists six local configurations at a point $x\in N_1\cap N_2\cap D$ (Proposition 5.2). In the table, the second column is the dimension predicted by the linearized equations.

| Contacts of the two curves | Predicted dimension | Space of triples near the isotropy group at $x$ | Clean |
|:--|:-:|:--|:-:|
| both contain $D_j$ | 3 | a 3-manifold | yes |
| one contains $D_j$, one transverse | 2 | a surface | yes |
| one tangential, one transverse | 2 | a surface | yes |
| both transverse | 2, but 3 along a curve | two surfaces crossing along that curve | no |
| one contains $D_j$, one tangential | 3 | a surface | no |
| both tangential | 3 | not a 3-manifold | no |

The fourth row fails even for two curves that cross each other transversely in $\Sigma$. A loop $g=(a,b)$ at $x$ acts on $T_x\Sigma$ by a matrix that fixes the direction of $D$, and these matrices act transitively on the other directions. So the two directions $T_xN_1$ and $T_xN_2$ are matched by a whole curve of loops $g$, and there the second surface of solutions branches off. This happens whatever the angle between the curves, so the criterion has nothing to do with transversality in $\Sigma$. On the sphere, two distinct great circles through the same two points of the equator cross transversely, and their product is not clean.

When the product is clean, it is Morita equivalent, that is, equivalent as a quotient space with symmetries, to finitely many points together with one piece for each common component $D_j$ (Proposition 5.5). This piece is a trivial bundle of groups over the cylinder $(\R/\ell_j\Z)\times\R$, with coordinates $t$ and $\alpha=\log a$ and symplectic form $d\alpha\wedge dt$. The Hamiltonian vector field of $\alpha$ is $-\partial_t$, whose flow has period $\ell_j$. So the self-intersection of $D_j$ recovers the modular period, thanks to the canonical function $\alpha$. The symplectic cylinder alone does not determine it, since the area-preserving map $(t,\alpha)\mapsto(ct,\alpha/c)$ changes the length of the circle.

::: plain
To each curve we attach the arrows between its points. When two points approach the equator, the arrow between them has a limit, which is a stretching if the curve crosses the equator and a sliding if it touches it. Two curves then intersect well at a point of the equator when one provides the stretchings and the other the slidings, or when both follow the equator. They intersect badly when both provide the same kind.
:::

## How the results fit together

```tikz Dependencies between the main results. An arrow means "is used in". Arrows implied by composition are omitted. The global side is on the left, the infinitesimal side on the right.
\begin{tikzpicture}[b/.style={draw=mute,rounded corners=2pt,align=center,font=\small,inner sep=5pt,text width=3.2cm},T/.style={b,draw=leaf,fill=tint,line width=1pt},>={Stealth[length=5pt]},line width=.6pt]
\node[b] (g) at (0,0) {\textbf{Prop.\ 3.6}\\ explicit adjoint groupoid $\mathcal G_\Sigma$};
\node[b] (loc) at (4.5,0) {\textbf{Lemmas 4.2, 4.3}\\ normal form of a curve at a contact};
\node[T] (A) at (9,0) {\textbf{Theorem A}\\ which isomorphisms\\ are geometric};
\node[T] (B) at (0,-2.4) {\textbf{Theorem B}\\ embedded\\ Lagrangian subgroupoid};
\node[b] (br) at (4.5,-2.4) {\textbf{6.1, 6.4, 6.6}\\ brackets, cohomology,\\ multiplicities};
\node[b] (phi) at (9,-2.4) {\textbf{2.8, 2.9}\\ changes of tube give isomorphisms};
\node[T] (C) at (0,-4.8) {\textbf{Theorem C}\\ clean intersections, six configurations};
\node[b] (cl) at (4.5,-4.8) {\textbf{Prop.\ 6.16}\\ algebraic classification by total multiplicity};
\node[b] (lin) at (9,-4.8) {\textbf{6.12, 6.14, 6.19}\\ straightening and its obstruction};
\node[b] (per) at (0,-7.2) {\textbf{Prop.\ 5.5}\\ modular period from a Hamiltonian flow};
\node[T,text width=3.9cm] (D) at (6.75,-7.2) {\textbf{Theorem D}\\ algebraic versus\\ geometric linearization};
\draw[->] (g)--(B); \draw[->] (loc)--(B); \draw[->] (loc)--(br);
\draw[->] (B)--(C); \draw[->] (C)--(per); \draw[->] (br)--(cl); \draw[->] (br)--(lin);
\draw[->] (phi)--(A); \draw[->] (phi)--(lin); \draw[->] (cl)--(D); \draw[->] (lin)--(D);
\end{tikzpicture}
```

The graph has two halves, joined at the top by the normal forms of a contact. The left half goes from the explicit groupoid to the subgroupoid of a curve, the intersections and the modular period. In the right half, the brackets and the cohomology of $\lambda_1$ feed both parts of Theorem D. The proof of Theorem D uses the map $\Phi$ from changes of neighbourhood to isomorphisms and its effect on brackets (Proposition 2.8). Theorem A adds the converse, a test that decides from the isomorphism alone whether it comes from geometry.

## What each structure retains

| Structure | What it retains |
|:--|:--|
| $L_\infty$-isomorphism class, for $N_c\not\subset D$ | the total multiplicity $\sum_p m_p$ |
| isomorphisms induced by changes of neighbourhood | also the modular vector field at tangential contacts |
| $L_\infty$-isomorphism class, for $N_c=D_j$ | a nonzero binary bracket, but not the period |
| self-intersection of $D_j$, with the function $\alpha$ | the modular period $\ell_j$ |

The table is a practical guide. To decide whether two curves have equivalent algebras, count their contacts with multiplicity. To decide whether a curve can be straightened, look for a tangency. To decide whether two curves have a clean shifted intersection, compare their tangent lines with $D$ at the common points. For someone working in shifted Poisson geometry, Radko surfaces thus provide a family of examples where both the groupoids and the brackets can be written down.

There are links with neighbouring subjects. For transverse contacts, the dimension of $H^1$ agrees with the Mazzeo-Melrose formula for $b$-manifolds, and when all contacts have the same order it agrees with the cohomology of Scott's $b^k$-manifolds. When the curve meets $D$, the same number gives the first differentiable cohomology of the subgroupoid, through the van Est map.

## References

- Y. Ait Mohamed, M. Mayrand, *Shifted Lagrangian geometry of curves in Radko surfaces*, [arXiv:2611.08248](https://arxiv.org/abs/2611.08248) (2026).
- Y. Ait Mohamed, M. Mayrand, *Integration and quantization of 1-shifted coisotropics*, [arXiv:2610.10151](https://arxiv.org/abs/2610.10151) (2026).
- O. Radko, *A classification of topologically stable Poisson structures on a compact oriented surface*, J. Symplectic Geom. 1 (2002), 523-542.
- M. Gualtieri, S. Li, *Symplectic groupoids of log symplectic manifolds*, Int. Math. Res. Not. (2014), 3022-3074.
- V. Guillemin, E. Miranda, A. R. Pires, *Symplectic and Poisson geometry on b-manifolds*, Adv. Math. 264 (2014), 864-896.
- A. S. Cattaneo, G. Felder, *Relative formality theorem and quantisation of coisotropic submanifolds*, Adv. Math. 208 (2007), 521-548.
- A. S. Cattaneo, F. Schätz, *Equivalences of higher derived brackets*, J. Pure Appl. Algebra 212 (2008), 2450-2460.
- S. Geudens, M. Zambon, *Coisotropic submanifolds in b-symplectic geometry*, Canad. J. Math. 73 (2021), 737-768.
- M. Mayrand, *Shifted coisotropic structures for differentiable stacks*, Adv. Math. 475 (2025), 110345.
- A. Weinstein, *The modular automorphism group of a Poisson manifold*, J. Geom. Phys. 23 (1997), 379-394.
- G. Scott, *The geometry of $b^k$ manifolds*, J. Symplectic Geom. 14 (2016), 71-95.
