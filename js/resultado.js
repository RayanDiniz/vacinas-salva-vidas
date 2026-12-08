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

  const pct = Math.round((acertos / total) * 100);
  const niv = nivel(pct);

  // Cabeçalho
  ctx.fillStyle = "#f3c969";
  ctx.font = `800 36px ${sans}`;
  ctx.fillText("MEU DESEMPENHO NO JOGO", 90, 250);
  ctx.fillText("MITO OU VERDADE SOBRE VACINAS", 90, 300);

  // Percentual
  ctx.fillStyle = "#fff";
  ctx.font = `800 300px ${serif}`;
  ctx.fillText(`${pct}%`, 70, 620);
  ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.font = `700 44px ${sans}`;
  ctx.fillText(`Acertei ${acertos} de ${total} perguntas`, 90, 700);

  // Selo de nível
  ctx.font = `800 52px ${sans}`;
  const tNivel = `${niv.emoji}  ${niv.nome}`;
  const wN = ctx.measureText(tNivel).width + 80;
  ctx.fillStyle = "#f3c969";
  retang(ctx, 90, 760, wN, 100, 50); ctx.fill();
  ctx.fillStyle = "#0a3f33";
  ctx.fillText(tNivel, 130, 830);

  // Cartão de desafio
  const cy = 980;
  ctx.fillStyle = "#fdf6e8";
  retang(ctx, 70, cy, W - 140, 580, 40); ctx.fill();
  ctx.fillStyle = "#c4572e";
  ctx.font = `800 32px ${sans}`;
  ctx.fillText("E VOCÊ?", 130, cy + 90);
  ctx.fillStyle = "#0a3f33";
  ctx.font = `800 64px ${serif}`;
  quebrar(ctx, "Qual é o seu nível de informação sobre vacinas?", W - 260)
    .forEach((l, i) => ctx.fillText(l, 130, cy + 175 + i * 76));
  ctx.fillStyle = "#55615d";
  ctx.font = `700 40px ${sans}`;
  quebrar(ctx, "Toque no link ou aponte a câmera e faça o teste.", 520)
    .forEach((l, i) => ctx.fillText(l, 130, cy + 380 + i * 52));

  try {
    const qr = await carregar("img/qrcode-jogo.png");
    ctx.drawImage(qr, W - 140 - 40 - 230, cy + 310, 230, 230);
  } catch {}

  // Rodapé
  ctx.fillStyle = "#f3c969";
  ctx.font = `800 40px ${sans}`;
  ctx.fillText(siteUrl.replace(/^https?:\/\//, ""), 90, 1740);
  ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.font = `600 32px ${sans}`;
  ctx.fillText("Projeto Vacinas Salvam Vidas · IFMA · São Luís – MA", 90, 1800);

  return new Promise((ok) => c.toBlob(ok, "image/png"));
}

export function nivel(pct) {
  if (pct === 100) return { nome: "Especialista em vacinas", emoji: "🏆" };
  if (pct >= 70) return { nome: "Bem informado", emoji: "⭐" };
  if (pct >= 40) return { nome: "Aprendendo rápido", emoji: "📚" };
  return { nome: "Curioso por saber mais", emoji: "🔎" };
}

export const linkJogo = (siteUrl) => `${siteUrl}/#jogo-sec`;

export function textoResultado(acertos, total, siteUrl) {
  const pct = Math.round((acertos / total) * 100);
  const n = nivel(pct);
  return `Meu desempenho no jogo "Mito ou Verdade" sobre vacinas: ${pct}% ${n.emoji} Nível: ${n.nome}!\nE você, qual é o seu nível de informação? Faça o teste: ${linkJogo(siteUrl)}`;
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
