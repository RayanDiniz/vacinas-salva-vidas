import { projeto, etapas, mitos, quiz, dicas, links } from "./dados.js";
import { icones } from "./icones.js";
import { gerarImagem, textoResultado, compartilharImagem, baixar, nivel, linkJogo } from "./resultado.js";

const $ = (sel) => document.querySelector(sel);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- Projeto ----------
$("#proj-titulo").textContent = projeto.tituloCompleto;
$("#proj-sub").textContent = projeto.subtitulo;
$("#proj-inst").textContent = `${projeto.curso} · ${projeto.instituicao}`;
$("#proj-meta").innerHTML = [
  ["Disciplina", projeto.disciplina],
  ["Orientação", projeto.docente],
  ["Eixo", projeto.eixo],
].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
$("#etapas").innerHTML = etapas
  .map((e, i) => `<li><span class="etapa-icone">${icones[e.icone] || ""}</span><span class="etapa-num">Etapa ${i + 1}</span><strong>${esc(e.t)}</strong><p>${esc(e.d)}</p></li>`)
  .join("");
$("#equipe").innerHTML = projeto.equipe
  .map((p) => `<li><strong>${esc(p.nome)}</strong><span>${esc(p.funcao)}</span></li>`)
  .join("");
$("#rodape-inst").textContent = `${projeto.titulo} — ${projeto.curso}, ${projeto.instituicao}`;

// Logo da instituição: só aparece se o arquivo existir
if (projeto.logo) {
  const logo = $("#logo-inst");
  logo.onload = () => (logo.hidden = false);
  logo.src = projeto.logo;
}

// ---------- Cards de mitos (viram ao tocar) ----------
$("#mitos-grid").innerHTML = mitos
  .map(
    (m, i) => `
  <article class="mito" id="mito-${m.id}">
    <button class="mito-virar" aria-expanded="false" aria-controls="v-${m.id}">
      <span class="mito-icone">${icones[m.icone] || ""}</span>
      <span class="selo selo-mito">${icones.x} Mito</span>
      <span class="mito-frase">“${esc(m.mito)}”</span>
      <span class="mito-acao">Toque para ver a verdade</span>
    </button>
    <div class="mito-verdade" id="v-${m.id}" hidden>
      <span class="selo selo-verdade">${icones.check} O que a ciência diz</span>
      <p>${esc(m.verdade)}</p>
      <a class="fonte" href="${m.fonte.url}" target="_blank" rel="noopener">${icones.link}<span>${esc(m.fonte.nome)}</span></a>
    </div>
  </article>`
  )
  .join("");

document.querySelectorAll(".mito-virar").forEach((btn) => {
  btn.addEventListener("click", () => {
    const aberto = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!aberto));
    btn.closest(".mito").classList.toggle("aberto", !aberto);
    document.getElementById(btn.getAttribute("aria-controls")).hidden = aberto;
  });
});

$("#abrir-todos").addEventListener("click", (e) => {
  const abrir = e.currentTarget.dataset.estado !== "aberto";
  document.querySelectorAll(".mito-virar").forEach((b) => {
    b.setAttribute("aria-expanded", String(abrir));
    b.closest(".mito").classList.toggle("aberto", abrir);
    document.getElementById(b.getAttribute("aria-controls")).hidden = !abrir;
  });
  e.currentTarget.dataset.estado = abrir ? "aberto" : "";
  e.currentTarget.textContent = abrir ? "Esconder as respostas" : "Mostrar todas as respostas";
});

// ---------- Jogo Mito ou Verdade ----------
let q = 0, acertos = 0;
const jogo = $("#jogo");

function telaPergunta() {
  const p = quiz[q];
  jogo.innerHTML = `
    <p class="jogo-cont">Pergunta ${q + 1} de ${quiz.length}</p>
    <p class="jogo-frase">“${esc(p.frase)}”</p>
    <div class="jogo-botoes">
      <button class="btn btn-mito" data-r="false">${icones.x} Mito</button>
      <button class="btn btn-verdade" data-r="true">${icones.check} Verdade</button>
    </div>
    <div class="jogo-resp" aria-live="polite"></div>`;
  jogo.querySelectorAll("[data-r]").forEach((b) =>
    b.addEventListener("click", () => responder(b.dataset.r === "true"))
  );
}

function responder(r) {
  const p = quiz[q];
  const certo = r === p.verdade;
  if (certo) acertos++;
  jogo.querySelectorAll("[data-r]").forEach((b) => (b.disabled = true));
  const ultimo = q === quiz.length - 1;
  jogo.querySelector(".jogo-resp").innerHTML = `
    <p class="${certo ? "ok" : "erro"}"><strong>${certo ? "Acertou!" : "Não foi dessa vez."}</strong>
    É ${p.verdade ? "verdade" : "mito"}. ${esc(p.explica)}</p>
    <button class="btn btn-prox">${ultimo ? "Ver resultado" : "Próxima pergunta"}</button>`;
  jogo.querySelector(".btn-prox").addEventListener("click", () => {
    q++;
    q < quiz.length ? telaPergunta() : telaFim();
  });
  jogo.querySelector(".btn-prox").focus();
}

function telaFim() {
  const total = quiz.length;
  jogo.innerHTML = `
    <p class="jogo-frase">Seu desempenho: ${Math.round((acertos / total) * 100)}% ${nivel(Math.round((acertos / total) * 100)).emoji}</p>
    <p class="jogo-cont">Você acertou ${acertos} de ${total}. Nível: <strong>${nivel(Math.round((acertos / total) * 100)).nome}</strong></p>
    <p class="jogo-cont">${acertos === total ? "Parabéns, você já sabe separar mito de verdade." : "Agora você sabe um pouco mais. Desafie a família!"}</p>
    <div class="resultado">
      <img class="resultado-img" alt="Imagem do seu resultado para compartilhar" hidden>
      <div class="resultado-acoes">
        <p class="resultado-tit">Compartilhe seu resultado</p>
        <button class="btn btn-claro" data-acao="imagem">Compartilhar imagem (status e stories)</button>
        <button class="btn btn-whats" data-acao="whats">Desafiar no WhatsApp (imagem + mensagem)</button>
        <button class="btn btn-contorno-claro" data-acao="baixar">Baixar imagem</button>
        <button class="btn btn-contorno-claro" data-acao="copiar">Copiar link do jogo</button>
        <p class="resultado-dica">Dica: nos stories do Instagram, cole o link do jogo com o adesivo “Link” para quem vir poder tocar e jogar.</p>
        <p class="resultado-aviso" aria-live="polite"></p>
      </div>
    </div>
    <div class="jogo-botoes"><button class="btn btn-prox">Jogar de novo</button></div>`;

  const texto = textoResultado(acertos, total, projeto.siteUrl);
  const aviso = jogo.querySelector(".resultado-aviso");
  let blobPronto = null;

  // WhatsApp: manda a imagem do resultado com a mensagem como legenda.
  // Se o navegador não permitir enviar imagem, manda só a mensagem com o link.
  jogo.querySelector('[data-acao="whats"]').addEventListener("click", async () => {
    try { navigator.clipboard && navigator.clipboard.writeText(texto).catch(() => {}); } catch {}
    const blob = blobPronto || (await pronta);
    const r = await compartilharImagem(blob, texto);
    if (r === "ok") {
      aviso.textContent = "Se a legenda não aparecer junto da imagem no WhatsApp, é só colar: a mensagem já foi copiada.";
    } else if (r === "sem-suporte") {
      window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank", "noopener");
      aviso.textContent = "Este navegador não deixa enviar a imagem direto, então abrimos o WhatsApp só com a mensagem. Para mandar a imagem, use “Baixar imagem” e anexe na conversa.";
    }
  });
  const img = jogo.querySelector(".resultado-img");
  const pronta = gerarImagem(acertos, total, projeto.siteUrl).then((blob) => {
    img.src = URL.createObjectURL(blob);
    img.hidden = false;
    blobPronto = blob;
    return blob;
  });

  jogo.querySelector('[data-acao="imagem"]').addEventListener("click", async () => {
    const blob = await pronta;
    const r = await compartilharImagem(blob, texto);
    if (r === "sem-suporte") {
      baixar(blob);
      aviso.textContent = "Seu navegador não abre o compartilhamento direto, então a imagem foi baixada. É só postar no status ou nos stories pela galeria.";
    }
  });
  jogo.querySelector('[data-acao="copiar"]').addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(linkJogo(projeto.siteUrl));
      aviso.textContent = "Link do jogo copiado!";
    } catch {
      aviso.textContent = linkJogo(projeto.siteUrl);
    }
  });
  jogo.querySelector('[data-acao="baixar"]').addEventListener("click", async () => {
    baixar(await pronta);
    aviso.textContent = "Imagem salva! Agora é só postar no status do WhatsApp ou nos stories do Instagram.";
  });
  jogo.querySelector(".btn-prox").addEventListener("click", () => { q = 0; acertos = 0; telaPergunta(); });
}
telaPergunta();

// ---------- Dicas e links ----------
$("#dicas").innerHTML = dicas
  .map((d, i) => `<li><span class="dica-num">${i + 1}</span><div><strong>${esc(d.t)}</strong><p>${esc(d.d)}</p></div></li>`)
  .join("");

$("#links").innerHTML = links
  .map(
    (l) => `<li><a href="${l.url}" target="_blank" rel="noopener"><strong>${esc(l.nome)}</strong><span>${esc(l.desc)}</span><span class="seta" aria-hidden="true">→</span></a></li>`
  )
  .join("");

// ---------- Compartilhar ----------
$("#compartilhar").addEventListener("click", async () => {
  const dadosShare = { title: projeto.titulo, text: "Vacina não é boato. Veja os mitos e as verdades:", url: projeto.siteUrl };
  try {
    if (navigator.share) return await navigator.share(dadosShare);
    await navigator.clipboard.writeText(projeto.siteUrl);
    $("#compartilhar").textContent = "Link copiado!";
  } catch {}
});
$("#whats").href = "https://wa.me/?text=" + encodeURIComponent("Vacina não é boato! Veja os mitos e as verdades: " + projeto.siteUrl);
