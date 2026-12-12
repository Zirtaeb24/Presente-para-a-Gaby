document.querySelectorAll(".raios i").forEach((r,i)=>r.style.rotate=i*22.5+"deg");
const $ = id => document.getElementById(id);
function reinicia(){
  $("v1").hidden = false;
  $("premio").hidden = true;
  $("caixa").classList.remove("aberta");
}
function revela(){
  $("v1").hidden = true;
  $("premio").hidden = false;
  for(let i=0;i<80;i++){
    const c = document.createElement("i");
    c.className = "conf";
    c.style.left = Math.random()*100+"vw";
    c.style.background = ["#9b75cc","#c9a23f","#b99ae0","#e8cc7a"][i%4];
    c.style.animationDuration = 2+Math.random()*2+"s";
    document.body.append(c);
    setTimeout(()=>c.remove(),4200);
  }
}
let espera;
$("de-novo").onclick = reinicia;
$("caixa").onclick = () => {$("caixa").classList.add("aberta"); clearTimeout(espera); espera = setTimeout(revela,1100)};
const msgs = ["Essa música é nossa. Aumenta o volume☝️","Vivemos tantos momentos...", "Vimos o crescimento uma da outra", "E que bom que estamos juntas nessa nova fase", "Espero que você goste do que preparei pra vc..."];
let n = 0;
const musica = $("musica");
const rotulo = () => $("som").textContent = musica.paused ? "▶ Música" : "⏸ Música";
musica.onplay = musica.onpause = rotulo;
$("seguir").onclick = () => {
  if(n === 0){ $("som").hidden = false; musica.play().catch(rotulo); }
  if(n === msgs.length){ cena(-1); $("intro").hidden = true; $("site").hidden = false; return; }
  const m = $("msg");
  m.textContent = msgs[n++];
  m.style.animation = "none"; m.offsetWidth; m.style.animation = "";
  mostraCarrossel(n === 2);
  cena(n - 1);
  $("seguir").textContent = n === msgs.length ? "Ver meu presente" : "Continuar";
};
$("som").onclick = () => musica.paused ? musica.play() : musica.pause();

// Carrossel de fotos: gira sem parar, maior no centro e menor nas bordas
const fotos = Array.from({length: 25}, (_, i) => `fotos/foto${i + 1}.jpg`);
const cartoes = fotos.map(src => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "Foto de nós duas";
  $("carrossel").append(img);
  return img;
});
let quadro, posicao = 0, antes;
function gira(agora){
  posicao += (agora - (antes ?? agora)) / 2000; // menor número = mais rápido
  antes = agora;
  const passo = cartoes[0].offsetWidth + 10;
  const total = cartoes.length;
  cartoes.forEach((c, i) => {
    let d = ((i - posicao) % total + total + total / 2) % total - total / 2;
    const a = Math.abs(d);
    c.style.visibility = a > 4 ? "hidden" : "visible";
    const x = Math.sign(d) * passo * (a - .09 * Math.min(a, 4) ** 2);
    c.style.transform = `translateX(${x}px) scale(${Math.max(.45, 1 - .18 * a)})`;
    c.style.zIndex = 100 - Math.round(a * 10);
  });
  quadro = requestAnimationFrame(gira);
}
function mostraCarrossel(sim){
  cancelAnimationFrame(quadro);
  antes = undefined;
  $("carrossel").hidden = !sim;
  if(sim) quadro = requestAnimationFrame(gira);
}

// Corações subindo nas mensagens
setInterval(() => {
  if($("intro").hidden || document.hidden) return;
  const c = document.createElement("span");
  c.className = "coracao";
  c.textContent = "\u2665\uFE0E";
  c.style.left = Math.random() * 95 + "vw";
  c.style.fontSize = 14 + Math.random() * 20 + "px";
  c.style.color = Math.random() < .5 ? "#b99ae0" : "#c9a23f";
  document.body.append(c);
  setTimeout(() => c.remove(), 6000);
}, 500);
