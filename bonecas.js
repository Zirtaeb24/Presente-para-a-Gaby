// Bonequinhas de palito que contam a história
const palco = document.getElementById("bonecas");
const L = '#4b2e73';
const linha = (a,b,c,d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`;
const bola = (x,y,r,f,extra='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;

function cabelo(cor, longo, cheio){
  const r = cheio ? 10 : 7.5, k = cheio ? 22 : 18;
  let atras = '', franja = '';
  for(let a = 160; a <= 380; a += 22){
    const x = Math.cos(a*Math.PI/180)*k, y = -92 + Math.sin(a*Math.PI/180)*k;
    atras += bola(x, y, r, cor);
  }
  if(longo) for(let y = -88; y <= -52; y += 9) atras += bola(-k+2, y, r, cor) + bola(k-2, y, r, cor) + bola(0, y, r+4, cor);
  for(let x = -12; x <= 12; x += 8) franja += bola(x, -108 + Math.abs(x)/4, cheio ? 7 : 6, cor);
  return [`<g stroke="none">${atras}</g>`, `<g stroke="none">${franja}</g>`];
}

function boneca(o){
  const d = o.olha, p = o.anda ? Math.sin(o.passo)*14 : 7, h = o.cabeca || 0;
  const [atras, franja] = cabelo(o.cor, o.longo, o.cheio);
  let bracos = linha(0,-68,-p-4,-44) + linha(0,-68,p+4,-44);
  if(o.braco === 'segura') bracos = linha(0,-68,d*22,-56) + linha(0,-62,d*22,-50);
  if(o.braco === 'costas') bracos = linha(0,-68,-d*16,-52) + linha(-d*16,-52,-d*6,-42);
  if(o.braco === 'feliz') bracos = linha(0,-68,-24,-96) + linha(0,-68,24,-96);
  if(o.braco === 'selfie') bracos = linha(0,-68,d*34,-98) + linha(0,-68,-d*12,-46);
  const f = d*3;
  const boca = o.boca === 'fala' ? bola(f,-84+h,o.abre ? 4 : 1.5,L)
    : o.boca === 'sopro' ? bola(f+d*5,-84+h,3,'none')
    : `<path d="M${f-6} ${-86+h}q6 ${o.boca === 'rindo' ? 11 : 6} 12 0" fill="${o.boca === 'rindo' ? L : 'none'}"/>`;
  const oculos = o.oculos ? bola(f-7,-94+h,5.5,'none') + bola(f+7,-94+h,5.5,'none') + linha(f-1.5,-94+h,f+1.5,-94+h) : '';
  return `<g transform="translate(${o.x} ${185 + (o.pulo||0)}) scale(${o.s})" stroke="${L}" stroke-width="3" stroke-linecap="round">
    <g transform="translate(0 ${h})">${atras}</g>
    ${linha(0,-76,0,-38)}${linha(0,-38,-p,0)}${linha(0,-38,p,0)}${bracos}
    ${bola(0,-92+h,17,'#fffdf8')}<g transform="translate(0 ${h})">${franja}</g>
    ${bola(f-7,-94+h,1.8,L)}${bola(f+7,-94+h,1.8,L)}${oculos}${boca}</g>`;
}

const balao = (x,y,t) => `<g><rect x="${x-32}" y="${y-18}" width="64" height="26" rx="13" fill="#fffdf8" stroke="#c9a23f" stroke-width="2"/><text x="${x}" y="${y}" text-anchor="middle" font-size="14" fill="${L}">${t}</text></g>`;
const livros = x => `<rect x="${x-9}" y="-0" width="18" height="6" fill="#c9a23f"/><rect x="${x-10}" y="6" width="20" height="6" fill="#9b75cc"/>`;
const bolo = (x,y,aceso) => `<g transform="translate(${x} ${y})"><rect x="-18" y="0" width="36" height="20" rx="4" fill="#f28cb8"/><path d="M-18 5q6 8 12 0t12 0t12 0" stroke="#fffdf8" stroke-width="3" fill="none"/><rect x="-8" y="-17" width="16" height="17" rx="2" fill="#7e3fb8"/><text y="-5" text-anchor="middle" font-size="11" fill="#fff">18</text>${aceso ? '<ellipse cy="-23" rx="4" ry="6" fill="#f5a623"/>' : ''}</g>`;
const caixinha = (x,y,aberta) => `<g transform="translate(${x} ${y})"><rect x="-13" y="0" width="26" height="20" fill="#9b75cc"/><rect x="-3" y="0" width="6" height="20" fill="#d4af4c"/><rect x="-15" y="${aberta ? -22 : -6}" width="30" height="7" fill="#7e57b0"/>${aberta ? '<text y="-4" text-anchor="middle" font-size="22" fill="#d99a00">★ ✦</text>' : ''}</g>`;

let animacao;
function cena(c){
  cancelAnimationFrame(animacao);
  palco.style.display = c < 0 ? 'none' : 'block';
  if(c < 0) return;
  const s = [.68, .75, .9, 1, 1][c], parada = [0, 3.5, 0, 6.5, 6.5][c], vel = 55, dist = 74*s + 6;
  let inicio;
  function quadro(agora){
    inicio ??= agora;
    const W = palco.clientWidth, centro = W/2 - dist/2, comeco = -dist - 60;
    const chega = (centro - comeco)/vel;
    let t = (agora - inicio)/1000;
    if(comeco + vel*(t - parada) > W + 70){ inicio = agora; t = 0; }
    const q = t - chega, parou = parada && q >= 0 && q < parada;
    const x = parou ? centro : comeco + vel*(q >= parada ? t - parada : t);
    const abre = Math.floor(t*6) % 2, vez = Math.floor(t/1.6) % 2;
    const eu = {x, s, olha:1, anda:!parou, passo:t*7, cor:'#5a3218', cheio:true, longo:c < 2};
    const ela = {x:x+dist, s, olha:-1, anda:!parou, passo:t*7+2, cor:c < 2 ? '#9a6331' : '#e8741e', longo:c !== 1, oculos:true};
    let extra = '';
    const topo = 185 - 125*s, mao = 185 - 56*s;
    if(c === 0){
      eu.braco = ela.braco = 'segura'; ela.boca = 'fala'; ela.abre = abre; eu.cabeca = Math.max(0, Math.sin(t*6))*4;
      extra = `<g transform="translate(0 ${mao-8})">${livros(x+22*s)}${livros(x+dist-22*s)}</g>` + balao(x+dist, topo, 'blá blá');
    } else if(c === 1 || c === 2){
      eu.boca = ela.boca = c === 2 ? 'rindo' : 'fala'; eu.abre = vez ? abre : 0; ela.abre = vez ? 0 : abre;
      extra = balao(vez ? x : x+dist, topo, c === 2 ? 'kkkk' : (vez ? 'sério?!' : 'e aí…'));
      if(parou){
        eu.braco = 'selfie'; eu.boca = ela.boca = 'rindo'; ela.olha = -1;
        const px = x+34*s, py = 185-98*s;
        extra = `<rect x="${px-6}" y="${py-10}" width="13" height="20" rx="3" fill="${L}"/>` + (q > 1.8 && q < 2.1 ? bola(px,py,45,'#fff') : '') + (q > 2.1 ? balao(x+dist/2, topo, '📸 xis!') : '');
      }
    } else {
      eu.boca = ela.boca = 'rindo';
      if(!parou) extra = q < 0 ? balao(vez ? x : x+dist, topo, 'haha') : '';
      if(c === 3){
        if(parou) eu.braco = 'costas';
        if(q >= 1.5){
          eu.braco = 'segura';
          const aceso = q < 4.6;
          extra = bolo(x+28, mao-14, aceso);
          ela.braco = q < 3.5 ? 'feliz' : undefined;
          if(q >= 3.8 && q < 4.8){ ela.boca = 'sopro'; extra += balao(x+dist, topo, 'fuuu~'); }
          if(q >= 4.8 && parou){ ela.braco = 'feliz'; extra += balao(x+dist, topo, 'amei!'); }
        }
      } else {
        if(parou) eu.braco = q < 1.2 ? 'costas' : 'segura';
        if(q >= 1.2 && q < 2.4) extra = caixinha(x+26, mao-8, false);
        if(q >= 2.4){
          eu.braco = undefined; ela.braco = 'segura';
          const aberta = q >= 3.5;
          if(aberta && parou){ ela.braco = 'feliz'; ela.pulo = -Math.abs(Math.sin(q*7))*12; extra = balao(x+dist, topo-14, 'AAAH!'); }
          extra += caixinha(x+dist-22, aberta && parou ? mao+14 : mao-8, aberta);
        }
      }
    }
    palco.innerHTML = boneca(eu) + boneca(ela) + extra;
    animacao = requestAnimationFrame(quadro);
  }
  animacao = requestAnimationFrame(quadro);
}
