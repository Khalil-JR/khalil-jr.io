{
const dna=()=>{const v=matchMedia('(max-width:860px)').matches;document.querySelectorAll('.dna').forEach(g=>{const n=+g.dataset.n,W=300,H=200,A=74,sg=n%2?-1:1;const y=(x,k)=>H/2-k*sg*A*Math.sin(Math.PI*x/W);const P=(x,q)=>v?`${q} ${x}`:`${x} ${q}`;
const line=k=>'M'+Array.from({length:31},(_,i)=>P(i*10,y(i*10,k).toFixed(1))).join('L');
let o='';for(let x=25;x<W;x+=25){const a=y(x,1),b=y(x,-1),m=H/2;o+=`<path d="M${P(x,a.toFixed(1))}L${P(x,m)}" stroke="var(--acc)" stroke-opacity=".75"/><path d="M${P(x,m)}L${P(x,b.toFixed(1))}" stroke="#fff" stroke-opacity=".45"/>`}
const S1=`<path d="${line(1)}" stroke="var(--dark)" stroke-width="17"/><path d="${line(1)}" stroke="var(--acc)" stroke-width="9"/>`,S2=`<path d="${line(-1)}" stroke="var(--dark)" stroke-width="17"/><path d="${line(-1)}" stroke="#fff" stroke-width="9"/>`;
g.setAttribute('viewBox',v?`0 0 ${H} ${W}`:`0 0 ${W} ${H}`);g.setAttribute('preserveAspectRatio','none');g.innerHTML=`<g fill="none" stroke-width="4" stroke-linejoin="round">${o}${n%2?S1+S2:S2+S1}</g>`;g.querySelectorAll('path').forEach(e=>e.setAttribute('vector-effect','non-scaling-stroke'))})};
dna();matchMedia('(max-width:860px)').addEventListener('change',dna);
}
// Bouton pause du bandeau des outils.
{
  const b = document.getElementById('pause'), noms = b && [b.textContent, b.dataset.r];
  b?.addEventListener('click', () => { b.textContent = noms[+b.closest('.tools').classList.toggle('stop')]; });
}
