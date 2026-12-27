---
title: Why draw diagrams, and why make posters
date: 2026-12-24
category: On writing
tags: exposition, diagrams
summary: A diagram states what goes where and can be checked in any order. A poster forces the choice of one question and one picture.
---

Here is a sentence: "Every map from $A$ to $C$ that sends $B$ to zero factors in a unique way through the quotient of $A$ by $B$." It is correct, but it usually has to be read more than once. Here is the same statement as a picture.

```tikz The universal property of a quotient. The solid arrows are given, and the dashed arrow is what the statement provides.
\begin{tikzcd}[column sep=large,row sep=large]
B \arrow[r,hook]\arrow[dr,rust,"0"'] & A \arrow[r,two heads]\arrow[d,"f"] & A/B \arrow[dl,dashed,leaf,"\text{unique}"]\\
 & C &
\end{tikzcd}
```

The picture separates what is given from what is claimed. It names each object once and puts it in one place. Every post on this blog contains pictures for this reason, and this one explains what they are asked to do.

<!--more-->

## Reading in any order

A sentence is read from left to right. A diagram records the source and target of every map and every equality between composites, and the reader can check them in any order. The difference grows with the number of objects.

Consider two squares placed side by side. A square is **cartesian** if its upper left corner is determined by the rest, as the set of pairs that agree in the lower right corner. In words: given two composable squares, if the square on the right is cartesian, then the square on the left is cartesian if and only if the square formed by composing the horizontal maps of both is cartesian.

```tikz If the right square is cartesian, then the left square is cartesian if and only if the outer rectangle is.
\begin{tikzcd}[column sep=large,row sep=large]
A \arrow[r]\arrow[d] & B \arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start] & C \arrow[d]\\
A' \arrow[r] & B' \arrow[r] & C'
\end{tikzcd}
```

The picture carries the hypotheses. The sentence has to name every object before it can say anything about them.

## What a good diagram does

**It fixes the types.** An arrow drawn the wrong way is visible at once, while a wrong composition in a formula can survive several readings.

**It shows the missing arrow.** Many constructions amount to filling in a dashed arrow. The diagram shows what this arrow has to be compatible with, as in the quotient above.

**It travels.** The square for symplectic reduction in [the post on shifted geometry](what-is-shifted.html) keeps its shape when the target $[\g^*/G]$ is replaced by another 1-shifted symplectic stack. The formulas change and the picture stays.

```tikz The same square with two targets. On the left, classical reduction. On the right, reduction with moment maps that take values in the group, for a group $G$ with a nondegenerate invariant quadratic form.
\begin{tikzcd}[column sep=normal,row sep=large]
|[leaf]| {[\mu^{-1}(0)/G]} \arrow[r]\arrow[d] & {[M/G]} \arrow[d,"\mu"] &[2em] |[leaf]| {[\mu^{-1}(1)/G]} \arrow[r]\arrow[d] & {[M/G]} \arrow[d,"\mu"]\\
BG \arrow[r,"0"'] & {[\mathfrak g^*/G]} & BG \arrow[r,"1"'] & {[G/G]}
\end{tikzcd}
```

A diagram can also hide things. It does not say whether a square commutes strictly or up to a chosen homotopy, and in derived geometry this choice is often what matters. The caption has to say it.

## Pictures of a phenomenon

A commutative diagram shows how objects are related. Another kind of picture shows why something is true, or why it fails. The [post on graded Ore extensions](group-graded-ore.html) reduces a question about ideals of a noncommutative ring to the movement of points on a line. If some points only move among themselves, there is an ideal. If every point escapes to infinitely many others, there is none.

```tikz A finite orbit (red) gives an equation with these points as roots, and this equation generates an ideal. An infinite orbit (green) gives no polynomial equation.
\begin{tikzpicture}[>={Stealth[length=5pt]},line width=.8pt]
\begin{scope}[rust]\foreach \a in {90,210,330} \fill (\a:.95) circle (2.6pt); \foreach \a/\b in {90/210,210/330,330/90} \draw[->,shorten <=5pt,shorten >=5pt] (\a:.95)--(\b:.95);\end{scope}
\node at (0,-1.35) {\small three points and no more};
\begin{scope}[xshift=3.2cm,yshift=.1cm]\draw[mute,line width=.4pt] (-.3,0)--(6,0); \begin{scope}[leaf]\foreach \i in {0,...,4} \fill (1.3*\i,0) circle (2.6pt); \foreach \i in {0,...,3} \draw[->,shorten <=5pt,shorten >=5pt] (1.3*\i,0) to[bend left=45] (1.3*\i+1.3,0); \node at (5.75,.3) {$\cdots$};\end{scope}\node at (2.8,-1.45) {\small infinitely many points};\end{scope}
\end{tikzpicture}
```

Such a picture does not replace the proof. It tells the reader which statement the proof has to establish, and it is what remains when the details are forgotten.

## Why posters

A talk can recover from a slow start. A poster cannot, because the reader decides in a few seconds whether to stop. This leaves room for one question, one picture and one answer, in that order. If a paper resists this, the main result is often not yet stated in its simplest form.

```tikz The layout used for every poster of this site. The centre is read first and can be read alone.
\begin{tikzpicture}[line width=.7pt]
\draw[mute] (0,0) rectangle (10,6.6);
\fill[leaf] (0,5.6) rectangle (10,6.6); \node[white] at (5,6.1) {\small title and authors};
\fill[tint] (2.7,1.9) rectangle (7.3,5.4); \node[align=center] at (5,4.75) {one question}; \draw[ochre,line width=1.2pt] (4.2,3) circle (.55) (5.7,3) ellipse (.8 and .45); \node at (5,2.15) {\small one picture};
\fill[leaf] (2.7,1.2) rectangle (7.3,1.75); \node[white] at (5,1.475) {\small one answer};
\fill[sand] (2.7,.25) rectangle (7.3,1.05); \node at (5,.65) {\small when it holds, when it fails};
\foreach \y in {4.9,4.5,4.1,3.7,3.3,2.9} \draw[mute,line width=1.6pt] (.4,\y)--(2.3,\y); \node[align=center] at (1.35,1.9) {\small the setting};
\foreach \y in {4.2,3.1,2} \draw[leaf,fill=tint] (7.7,\y) rectangle (9.6,\y+.85); \node[align=center] at (8.65,1.45) {\small the theorems};
\end{tikzpicture}
```

The [posters page](../posters.html) applies the rule to each of the ten papers explained here.
