---
title: Shifted Lagrangian geometry of curves in Radko surfaces
authors: Yassine Ait Mohamed | Université de Sherbrooke; Maxence Mayrand | Université de Sherbrooke
ref: arXiv:2611.08248
---
=== left

## The setting

A Radko surface is a compact oriented surface with a Poisson bivector $\sigma$ vanishing transversely along circles $D$. Near $D$,
$$\sigma=r\,\partial_r\wedge\partial_t .$$

Every curve $N$ is coisotropic, so it carries a homotopy Poisson algebra with brackets $\lambda_1,\lambda_2,\dots$ The higher ones depend on a tubular neighbourhood.

## Three kinds of contact

```tikz 24.5
\begin{tikzpicture}[line width=1pt,every node/.style={right,align=left}]
\draw[rust] (0,0)--(3,0); \draw[leaf,line width=1.8pt] (1,-.75)--(2,.75); \fill (1.5,0) circle (2.6pt); \node at (3.4,0) {transverse\\ multiplicity $1$};
\begin{scope}[yshift=-2.1cm]\draw[rust] (0,0)--(3,0); \draw[leaf,line width=1.8pt] (.6,.9) parabola bend (1.5,0) (2.4,.9); \fill (1.5,0) circle (2.6pt); \node at (3.4,0) {tangential\\ multiplicity at least $2$};\end{scope}
\begin{scope}[yshift=-3.7cm]\draw[leaf,line width=2.6pt] (0,0)--(3,0); \draw[rust,line width=1pt,dashed] (0,0)--(3,0); \node at (3.4,0) {contained: $N$ is a\\ component of $D$};\end{scope}
\end{tikzpicture}
```

=== stage

::: question
Both circles meet the equator with total multiplicity $2$. Can Poisson geometry tell them apart?
:::

<div style="display:grid;grid-template-columns:1fr 1fr;gap:3rem"><div><svg id="a" viewBox="-110 -110 220 220" style="width:20rem"></svg><br><b>Meridian</b><br>two transverse contacts</div><div><svg id="c" viewBox="-110 -110 220 220" style="width:20rem"></svg><br><b>Tangent circle</b><br>one contact of multiplicity 2</div></div>

<script>
{const P=(x,y,z,az=-35*Math.PI/180,t=20*Math.PI/180)=>{const X=-x*Math.sin(az)+y*Math.cos(az),d=x*Math.cos(az)+y*Math.sin(az);return[100*X,-100*(z*Math.cos(t)-d*Math.sin(t)),d*Math.cos(t)+z*Math.sin(t)]};
const draw=(id,L,r,pts)=>{let o='<circle r="100" fill="none" stroke="#b5cbc1"/>';const c=(f,k)=>{let run=[],fr=null;const fl=()=>{if(run.length>1)o+=`<path fill="none" ${k}${fr?'':' opacity=".45" stroke-dasharray="3 5"'} d="M${run.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}"/>`};for(let i=0;i<=240;i++){const p=P(...f(i/120*Math.PI)),n=p[2]>=0;if(fr===null)fr=n;if(n!==fr){run.push(p);fl();run=[];fr=n}run.push(p)}fl()};
const a=L*Math.PI/180,b=r*Math.PI/180;c(t=>[Math.cos(t),Math.sin(t),0],'stroke="#f0c987" stroke-width="2.4"');c(t=>[Math.cos(b)*Math.cos(a)-Math.sin(b)*Math.cos(t)*Math.sin(a),Math.sin(b)*Math.sin(t),Math.cos(b)*Math.sin(a)+Math.sin(b)*Math.cos(t)*Math.cos(a)],'stroke="#f1f5ee" stroke-width="3.6"');
for(const q of pts){const p=P(...q);o+=`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#f0c987" stroke="#1b3a33" stroke-width="1.5" opacity="${p[2]<0?.5:1}"/>`}document.getElementById(id).innerHTML=o};
draw('a',0,90,[[0,1,0],[0,-1,0]]);draw('c',45,45,[[1,0,0]]);}
</script>

=== below

::: answer
The algebra cannot: the two homotopy Poisson algebras are $L_\infty$-isomorphic. The geometry can.
:::

:::: pair
::: yes Meridian
A suitable tubular neighbourhood removes all the higher brackets.
:::
::: no Tangent circle
No tubular neighbourhood does. The modular vector field is the obstruction.
:::
::::

=== right

## Main results

::: result Classification
For connected curves not contained in $D$, the $L_\infty$-class is determined by the total multiplicity $\sum_p m_p$.
:::

::: result Linearization
The brackets of arity at least two can be removed by a change of tubular neighbourhood if and only if all contacts are transverse.
:::

::: result Integration
An admissible curve integrates to an embedded Lagrangian subgroupoid of $\mathcal G_\Sigma$, a 1-shifted Lagrangian.
:::

::: result Intersection
$L_1\times^h_{\mathcal G_\Sigma}L_2$ is clean if and only if, at each point of $N_1\cap N_2\cap D$, both curves contain the component of $D$ or exactly one is tangent to $D$.
:::
