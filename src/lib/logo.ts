const carregar = (src: string) =>
  new Promise<HTMLImageElement>((ok, erro) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => erro(new Error("imagem"));
    img.src = src;
  });

/** Cola a logo do OrgânicaLab (fundo claro translúcido) no canto inferior esquerdo de uma imagem PNG. */
export async function comLogo(pngUri: string): Promise<string> {
  const base = await carregar(pngUri);
  const logo = await carregar("/logo.svg");
  const c = document.createElement("canvas");
  c.width = base.width;
  c.height = base.height;
  const ctx = c.getContext("2d");
  if (!ctx) return pngUri;
  ctx.drawImage(base, 0, 0);
  const h = Math.max(28, Math.round(c.height * 0.07));
  const w = Math.round((h * logo.width) / logo.height);
  const m = Math.round(h * 0.4);
  const x = m;
  const y = c.height - h - m;
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.beginPath();
  ctx.roundRect(x - m / 2, y - m / 2, w + m, h + m, m);
  ctx.fill();
  ctx.drawImage(logo, x, y, w, h);
  return c.toDataURL("image/png");
}
