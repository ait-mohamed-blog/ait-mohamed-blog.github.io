---
title: Why draw diagrams
date: 2026-12-24
category: On writing
tags: exposition, diagrams
summary: A diagram states what goes where and can be checked in any order.
---

Here is a sentence: "Every map from $A$ to $C$ that sends $B$ to zero factors in a unique way through the quotient of $A$ by $B$." It is correct, but it usually has to be read more than once. Here is the same statement as a picture.

```tikz The universal property of a quotient. The solid arrows are given, and the dashed arrow is what the statement provides.
\begin{tikzcd}[column sep=large,row sep=large]
B \arrow[r,hook]\arrow[dr,rust,"0"'] & A \arrow[r,two heads]\arrow[d,"f"] & A/B \arrow[dl,dashed,leaf,"\text{unique}"]\\
 & C &
\end{tikzcd}
```

The picture separates what is given from what is claimed. It names each object once and puts it in one place. Every post on this blog contains pictures for this reason, and this one explains what they are asked to do.

To read it, start at $A$ and follow the arrows to $C$. There are two ways to go: directly by $f$, or first to $A/B$ and then along the dashed arrow. The statement says that the dashed arrow exists, that there is only one, and that the two ways give the same result.

Here is a case with numbers. Take $A=\mathbb Z$, let $B$ be the multiples of $6$, and let $f$ send an integer to its remainder modulo $3$. A multiple of $6$ has remainder $0$, so $f$ sends $B$ to zero. The dashed arrow goes from the integers modulo $6$ to the integers modulo $3$. It sends the class of $n$ to the remainder of $n$ modulo $3$. If we replace $n$ by $n+6$, the class is the same, and so is the remainder modulo $3$. This is where the hypothesis on $B$ is used. The map is unique because the class of $n$ has to go to $f(n)$.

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

The proof can be read on the picture as well. When the right square is cartesian, a point of $B$ is a pair made of a point $b'$ of $B'$ and a point $c$ of $C$ with the same image in $C'$. Suppose that the left square is cartesian too. Then a point of $A$ is a point $a'$ of $A'$ together with a point $b=(b',c)$ of $B$, where $b'$ is the image of $a'$. Since $b'$ is determined by $a'$, only the pair $(a',c)$ matters, and the condition is that $a'$ and $c$ have the same image in $C'$. This is what it means for the large rectangle to be cartesian. The other direction is the same argument read backwards.

## What a good diagram does

**It fixes the types.** An arrow drawn the wrong way is easy to see, while a wrong composition in a formula can survive several readings.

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

On the left, the three points are the roots of a polynomial of degree three, and moving the points only permutes its roots. On the right, if the set of roots of a polynomial is preserved by the moves and contains one of the points, it contains all of them. A nonzero polynomial has finitely many roots, so there is no such polynomial.

The picture does not replace the proof. It tells the reader which statement the proof has to establish.
