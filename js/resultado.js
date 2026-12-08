// Gera a imagem do resultado do jogo (formato story 1080x1920) e compartilha.

const carregar = (src) =>
  new Promise((ok, erro) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = erro;
    im.src = src;
  });

function quebrar(ctx, texto, larg) {
  const linhas = [];
  let atual = "";
  for (const p of texto.split(" ")) {
    const teste = atual ? atual + " " + p : p;
    if (ctx.measureText(teste).width > larg && atual) { linhas.push(atual); atual = p; }
    else atual = teste;
  }
  if (atual) linhas.push(atual);
  return linhas;
}

function retang(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function gerarImagem(acertos, total, siteUrl) {
  try { await document.fonts.ready; } catch {}
  const W = 1080, H = 1920;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");
  const serif = '"Fraunces", Georgia, serif';
  const sans = '"Nunito", system-ui, sans-serif';

  // Fundo
  ctx.fillStyle = "#0f5c4a"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#0a3f33";
  ctx.beginPath(); ctx.arc(W + 60, 520, 460, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-120, H - 300, 360, 0, Math.PI * 2); ctx.fill();

  // Cabeçalho
  ctx.fillStyle = "#f3c969";
  ctx.font = `800 34px ${sans}`;
  ctx.fillText("JOGO MITO OU VERDADE", 90, 200);
  ctx.fillStyle = "#fff";
  ctx.font = `800 86px ${serif}`;
  ctx.fillText("Eu acertei", 90, 320);

  // Placar
  ctx.fillStyle = "#f3c969";
  ctx.font = `800 360px ${serif}`;
  const placar = `${acertos}/${total}`;
  ctx.fillText(placar, 70, 680);

  // Mensagem
  const msg = acertos === total
    ? "Sei separar mito de verdade sobre vacinas!"
    : acertos >= total / 2
      ? "Já sei bastante sobre vacinas, e aprendi ainda mais!"
      : "Aprendi muita coisa nova sobre vacinas!";
  ctx.fillStyle = "#fff";
  ctx.font = `700 64px ${serif}`;
  quebrar(ctx, msg, W - 180).forEach((l, i) => ctx.fillText(l, 90, 820 + i * 80));

  // Cartão de desafio
  const cy = 1080;
  ctx.fillStyle = "#fdf6e8";
  retang(ctx, 70, cy, W - 140, 520, 40); ctx.fill();
  ctx.fillStyle = "#c4572e";
  ctx.font = `800 30px ${sans}`;
  ctx.fillText("E VOCÊ?", 130, cy + 80);
  ctx.fillStyle = "#0a3f33";
  ctx.font = `800 58px ${serif}`;
  ["Vacina faz virar jacaré?", "Tem chip? Muda o DNA?"].forEach((l, i) => ctx.fillText(l, 130, cy + 160 + i * 70));
  ctx.fillStyle = "#55615d";
  ctx.font = `600 38px ${sans}`;
  quebrar(ctx, "Faça o teste e veja as respostas do Ministério da Saúde.", 560)
    .forEach((l, i) => ctx.fillText(l, 130, cy + 330 + i * 50));

  try {
    const qr = await carregar("img/qrcode.png");
    ctx.drawImage(qr, W - 140 - 40 - 220, cy + 270, 220, 220);
  } catch {}

  // Rodapé
  ctx.fillStyle = "#f3c969";
  ctx.font = `800 40px ${sans}`;
  ctx.fillText(siteUrl.replace(/^https?:\/\//, ""), 90, 1720);
  ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.font = `600 32px ${sans}`;
  ctx.fillText("Projeto Vacinas Salvam Vidas · IFMA · São Luís – MA", 90, 1780);

  return new Promise((ok) => c.toBlob(ok, "image/png"));
}

export function textoResultado(acertos, total, siteUrl) {
  return `Acertei ${acertos} de ${total} no jogo "Mito ou Verdade" sobre vacinas! 💉 Será que você acerta mais? Faça o teste: ${siteUrl}`;
}

// Tenta abrir o menu de compartilhar do celular com a imagem.
// Retorna "ok", "cancelado" ou "sem-suporte".
export async function compartilharImagem(blob, texto) {
  const arquivo = new File([blob], "meu-resultado-vacinas.png", { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [arquivo] })) {
    try {
      await navigator.share({ files: [arquivo], text: texto });
      return "ok";
    } catch (e) {
      return e && e.name === "AbortError" ? "cancelado" : "sem-suporte";
    }
  }
  return "sem-suporte";
}

export function baixar(blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "meu-resultado-vacinas.png";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
