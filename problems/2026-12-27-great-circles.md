---
title: Two great circles on the Poisson sphere
date: 2026-12-27
number: 1
level: warm-up
tags: Poisson geometry, shifted Lagrangians
summary: Two distinct great circles always cross transversely. When is their shifted intersection clean?
---

Two distinct great circles on a sphere always cross at two opposite points, and never touch. For ordinary geometry their intersection could not be simpler. This problem shows that the answer changes when the sphere carries a Poisson structure.

Let $S^2$ carry the Poisson structure $z\,\partial_z\wedge\partial_\theta$. It is nondegenerate on the two open hemispheres and vanishes on the equator $D$. Every curve $N$ that meets $D$ in finitely many points, or that is equal to $D$, defines a Lagrangian subgroupoid $L$, and two such curves have a homotopy fibre product $L_1\times^hL_2$, the shifted version of their intersection. This product is called **clean** if it is as smooth as its linearized equations predict.

Let $N_1$ and $N_2$ be two great circles, possibly equal. For which pairs is $L_1\times^h L_2$ clean?

<!--more-->

No groupoid has to be computed. You may use the criterion of Theorem C in [this post](../posts/curves-radko-surfaces.html): the product is clean if and only if, at every point of $N_1\cap N_2\cap D$, either both curves contain $D$, or exactly one of them is tangent to $D$.

```tikz Three pairs of great circles, drawn with the equator $D$ (dashed). Which of them have a clean product?
\begin{tikzpicture}[line width=1.2pt]
\newcommand\gc[3]{\pgfmathsetmacro\s{atan2(sin(#2)*.342,.94)}
 \draw[#1,#3] plot[domain=\s-90:\s+90,samples=50] ({1.35*sin(\x)*cos(#2)},{1.35*(sin(\x)*sin(#2)*.94-cos(\x)*.342)});
 \draw[#1,#3,opacity=.35] plot[domain=\s+90:\s+270,samples=50] ({1.35*sin(\x)*cos(#2)},{1.35*(sin(\x)*sin(#2)*.94-cos(\x)*.342)});}
\newcommand\me[2]{\pgfmathsetmacro\s{atan2(cos(#2)*.94,.342)}
 \draw[#1] plot[domain=\s-90:\s+90,samples=50] ({1.35*sin(\x)*sin(#2)},{1.35*(cos(\x)*.94-sin(\x)*cos(#2)*.342)});
 \draw[#1,opacity=.35] plot[domain=\s+90:\s+270,samples=50] ({1.35*sin(\x)*sin(#2)},{1.35*(cos(\x)*.94-sin(\x)*cos(#2)*.342)});}
\foreach \s/\t in {0/{two meridians},4.2/{the equator and a meridian},8.4/{two circles through the}} {\draw[mute,line width=.6pt] (\s,0) circle (1.35); \node at (\s,-1.75) {\small \t};}
\node at (8.4,-2.15) {\small same points of $D$};
\gc{rust}{0}{densely dashed} \me{leaf}{-35} \me{ochre}{40}
\begin{scope}[xshift=4.2cm]\gc{leaf}{0}{} \gc{rust}{0}{densely dashed} \me{ochre}{30}\end{scope}
\begin{scope}[xshift=8.4cm]\gc{rust}{0}{densely dashed} \gc{leaf}{35}{} \gc{ochre}{-55}{} \fill (0,-.462) circle (2.6pt); \fill[opacity=.35] (0,.462) circle (2.6pt);\end{scope}
\end{tikzpicture}
```

::: hint
A great circle different from the equator meets the equator at two antipodal points. Is the contact transverse or tangential?
:::

::: hint A second hint
A curve that contains $D$ counts as tangent to $D$ at each of its points.
:::

::: solution
By the criterion, only the points that the two circles share on the equator matter, and what matters there is which circle is tangent to $D$. A great circle other than $D$ crosses $D$ transversely at two antipodal points. There are three cases.

1. **Both circles are the equator.** Both contain $D$, so the product is clean.
2. **Exactly one is the equator.** At each of the two common points, the equator is tangent to $D$ and the other circle is not. Exactly one is tangent, so the product is clean.
3. **Neither is the equator.** If they share a point of $D$, neither is tangent there and the product is not clean. This includes $N_1=N_2$. If they share no point of $D$, there is nothing to check and the product is clean.

So the product is clean if and only if one of the circles is the equator, or the two circles have no common point on the equator.

Two distinct meridians cross at the poles only, so their product is clean. Two distinct great circles through the same two points of the equator also cross transversely in $S^2$, and their product is not clean. Transversality in the sphere therefore does not decide the question.
:::

**To go further.** Replace $N_2$ by a small circle tangent to the equator at a point of $N_1$. Is the product clean?
