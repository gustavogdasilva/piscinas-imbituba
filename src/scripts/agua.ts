/**
 * Água de piscina vista de cima, desenhada em tempo real (WebGL, sem bibliotecas).
 *
 * As linhas de luz no fundo não são imagem nem vídeo. A cada quadro:
 *  1. uma malha de raios de sol atravessa a superfície ondulada, refrata e cai no
 *     piso. Onde os raios se juntam, o brilho soma (é assim que a cáustica se forma);
 *  2. o piso de azulejo é desenhado visto através da mesma superfície, com a cor,
 *     a turbidez e as algas que o pH e o cloro pedirem.
 */

const ONDAS = `
precision highp float;
uniform float uT;
uniform vec3 uGota[6];
// inclinação da superfície no ponto p (metros): soma de ondas + gotas
vec2 onda(vec2 p){
  vec2 g = vec2(0.);
  p += .12 * sin(p.yx * 1.1 + uT * .11);
  float a = .7, k = 3.3, inc = .046;
  for (int i = 0; i < 11; i++) {
    vec2 d = vec2(cos(a), sin(a));
    g += d * inc * cos(dot(d, p) * k + uT * .58 * sqrt(k) + float(i) * 1.9);
    a += 2.39996; k *= 1.19; inc *= .93;
  }
  for (int i = 0; i < 6; i++) {
    float t = uGota[i].z;
    if (t >= 0.) {
      vec2 r = p - uGota[i].xy; float l = length(r) + 1e-4;
      float x = l - t * .85;
      g += r / l * cos(22. * x) * exp(-x * x * 24. - t * 1.2) * .26;
    }
  }
  return g;
}
uniform vec2 uTam;     // tamanho da piscina, em metros
uniform float uVert;   // 0: aprofunda para a direita; 1: para baixo
float profundidade(vec2 p){ vec2 f = p / uTam; return mix(.80, 1.90, smoothstep(0., 1., mix(f.x, f.y, uVert))); }
`;

/* ---- passo 1: raios de sol caindo no piso ---- */
const RAIOS_V = `${ONDAS}
attribute vec2 a;
varying vec2 vO;
void main(){
  vec2 o = a * (uTam + 1.) - .5;
  vO = o;
  vec2 p = o - onda(o) * (.44 + profundidade(o) * .42);
  gl_Position = vec4(p.x / uTam.x * 2. - 1., 1. - p.y / uTam.y * 2., 0., 1.);
}`;
const RAIOS_F = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
varying vec2 vO; uniform vec2 uPorMetro;
void main(){
  vec2 x = dFdx(vO), y = dFdy(vO);
  float area = abs(x.x * y.y - x.y * y.x) * uPorMetro.x * uPorMetro.y;  // feixe original / feixe no piso
  gl_FragColor = vec4(vec3(min(area, 5.) * .20), 1.);
}`;

/* ---- passo 2: o piso visto através da água ---- */
const PISO_V = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;
const PISO_F = `${ONDAS}
uniform vec2 uRes; uniform float uS, uTurvo, uAlga, uRaia;
uniform sampler2D uLuz;

float acaso(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float ruido(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(acaso(i), acaso(i + vec2(1., 0.)), f.x), mix(acaso(i + vec2(0., 1.)), acaso(i + 1.), f.x), f.y);
}
float manchas(vec2 p){ return ruido(p * 1.1) * .55 + ruido(p * 2.7 + 7.) * .3 + ruido(p * 6.1 + 3.) * .15; }
float amostra(vec2 q){ vec2 c = q / uTam; return texture2D(uLuz, vec2(c.x, 1. - c.y)).r * 5.; }
float luzEm(vec2 q){            // média de 4 pontos: o disco do sol nunca é um ponto perfeito
  const float d = .0085;
  return .25 * (amostra(q + vec2(d, d * .4)) + amostra(q + vec2(-d * .4, d)) + amostra(q - vec2(d, d * .4)) + amostra(q - vec2(-d * .4, d)));
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uS;
  float fundo = profundidade(p);
  vec2 g = onda(p);
  vec2 q = p - g * fundo * .42;                 // onde o olhar encontra o piso
  vec2 e = g * .06 + vec2(.004);                // leve separação de cores, como num prisma
  vec3 luz = vec3(luzEm(q - e), luzEm(q), luzEm(q + e));

  // azulejo de 20 cm com rejunte claro
  float T = .20;
  vec2 c = floor(q / T), f = abs(fract(q / T) - .5);
  float rej = smoothstep(.460, .488, max(f.x, f.y));
  float v = acaso(c);
  vec3 azul = mix(vec3(.50, .85, .92), vec3(.62, .92, .96), v);
  // faixas escuras de raia, com o T na ponta
  vec2 m = (c + .5) * T;
  float raia = abs(mod(m.x - uRaia + 1.4, 2.8) - 1.4);
  float faixa = clamp(step(raia, .15) * step(.62, m.y) + step(raia, .55) * step(.62, m.y) * step(m.y, .82), 0., 1.);
  azul = mix(azul, mix(vec3(.03, .19, .40), vec3(.05, .25, .47), v), faixa);
  vec3 piso = mix(azul, mix(vec3(.93, .98, .98), vec3(.36, .58, .72), faixa), rej * .65);

  // algas nascem no rejunte e se espalham
  float n = manchas(q) + rej * .12;
  float alg = smoothstep(1.02 - uAlga * .82, 1.22 - uAlga * .82, n);
  piso = mix(piso, vec3(.15, .30, .08) * (.7 + .6 * v), alg * .82);

  float claro = clamp(1. - .80 * uTurvo - .50 * uAlga, .06, 1.);
  vec3 raio = mix(vec3(.95), luz, claro);
  vec3 col = piso * (.57 + .33 * min(raio, vec3(2.8)));
  col += mix(piso, vec3(1.), .72) * max(vec3(0.), raio - 1.25) * .18;

  // a coluna de água absorve o vermelho e espalha a própria cor
  col *= exp(-vec3(.56, .085, .035) * fundo);
  vec3 cor = mix(vec3(.02, .52, .66), vec3(.71, .85, .83), uTurvo * .90);
  cor = mix(cor, vec3(.27, .43, .10), uAlga * .92);
  float dens = .12 + 1.9 * uTurvo + 1.25 * uAlga;
  col = mix(col, cor * (.88 + .08 * raio.g * claro), 1. - exp(-dens * fundo));

  // brilho do sol e do céu na superfície
  vec3 nrm = normalize(vec3(-g * 3.4, 1.));
  col += vec3(1., 1., .97) * pow(max(dot(nrm, normalize(vec3(.42, -.50, 1.))), 0.), 300.) * .8 * (1. - .4 * uTurvo);
  col += vec3(.70, .90, .97) * (.02 + .20 * max(0., dot(g, vec2(.5, -.8))));

  // sombra da borda
  col *= mix(vec3(.36, .50, .60), vec3(1.), smoothstep(-.02, .32, p.y + g.y * .9));
  col += (acaso(gl_FragCoord.xy + fract(uT)) - .5) / 255.;
  gl_FragColor = vec4(col, 1.);
}`;

export interface Agua {
  /** Aparência alvo, de 0 (límpida) a 1. A água chega lá aos poucos. */
  definir(turbidez: number, algas: number): void;
  /** Solta uma gota em coordenadas do elemento (px CSS). */
  gota(x: number, y: number): void;
}

/** Espera a página aparecer e o aparelho ter uma folga. O Safari não tem requestIdleCallback. */
const folga = () => new Promise<void>((ok) => {
  if ('requestIdleCallback' in window) window.requestIdleCallback(() => ok(), { timeout: 1200 });
  else setTimeout(ok, 300);
});

/**
 * Liga a água sem travar a página: a placa de vídeo compila os programas em segundo
 * plano e só depois começamos a desenhar. Até lá aparece a água simples, feita em CSS.
 */
export async function iniciarAgua(canvas: HTMLCanvasElement): Promise<Agua | null> {
  await folga();
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl || !gl.getExtension('OES_standard_derivatives')) return null;

  const paralelo = gl.getExtension('KHR_parallel_shader_compile');
  const compilar = (vert: string, frag: string) => {
    const p = gl.createProgram()!;
    const partes = ([[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const).map(([tipo, fonte]) => {
      const s = gl.createShader(tipo)!;
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      gl.attachShader(p, s);
      return s;
    });
    gl.bindAttribLocation(p, 0, 'a');
    gl.linkProgram(p);
    return { p, partes };
  };
  // Perguntar o resultado antes da hora faz a página esperar parada. Por isso só
  // perguntamos "já terminou?", de tempos em tempos.
  const terminar = async ({ p, partes }: ReturnType<typeof compilar>) => {
    await new Promise<void>((ok) => {
      const ver = () => {
        if (!paralelo || gl.isContextLost() || gl.getProgramParameter(p, paralelo.COMPLETION_STATUS_KHR)) ok();
        else setTimeout(ver, 30);
      };
      setTimeout(ver, paralelo ? 30 : 300);
    });
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error([gl.getProgramInfoLog(p), ...partes.map((s) => gl.getShaderInfoLog(s))].filter(Boolean).join('\n') || 'link');
    const cache = new Map<string, WebGLUniformLocation | null>();
    return { p, u: (n: string) => (cache.has(n) ? cache.get(n)! : (cache.set(n, gl.getUniformLocation(p, n)), cache.get(n)!)) };
  };

  let raios: Awaited<ReturnType<typeof terminar>>, piso: Awaited<ReturnType<typeof terminar>>;
  try {
    const [a, b] = [compilar(RAIOS_V, RAIOS_F), compilar(PISO_V, PISO_F)];
    raios = await terminar(a);
    piso = await terminar(b);
    if (gl.isContextLost()) return null;
  } catch (e) {
    console.warn('Água em WebGL indisponível, usando a versão simples.', e);
    return null;
  }

  const tela = gl.createBuffer(), malha = gl.createBuffer(), indices = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, tela);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  const mapa = gl.createTexture(), quadroMapa = gl.createFramebuffer();
  let nIndices = 0, mapaL = 0, mapaA = 0;

  const parado = matchMedia('(prefers-reduced-motion: reduce)');
  let escala = Math.min(devicePixelRatio || 1, 1.5);
  let largura = 0, altura = 0, porMetro = 150;
  let alvo = { turbidez: 0, algas: 0 }, atual = { turbidez: 0, algas: 0 };
  let visivel = true, perdido = false, quadro = 0, antes = 0, tempo = 11.2;
  const gotas = new Float32Array(18).fill(-1);
  let proxima = 0;

  const medir = () => {
    if (perdido) return;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    largura = r.width; altura = r.height;
    canvas.width = Math.round(largura * escala);
    canvas.height = Math.round(altura * escala);
    const estreito = largura < 700;
    porMetro = estreito ? 118 : Math.max(140, Math.min(190, largura / 9.5));
    const L = largura / porMetro, A = altura / porMetro;

    // malha de raios: cerca de um a cada 3 cm, sem passar do limite de 65 mil vértices
    const passo = Math.max(0.03, Math.sqrt(((L + 1) * (A + 1)) / 60000));
    const nx = Math.ceil((L + 1) / passo) + 1, ny = Math.ceil((A + 1) / passo) + 1;
    const v = new Float32Array(nx * ny * 2);
    for (let j = 0, i = 0; j < ny; j++) for (let k = 0; k < nx; k++) { v[i++] = k / (nx - 1); v[i++] = j / (ny - 1); }
    const t = new Uint16Array((nx - 1) * (ny - 1) * 6);
    let i = 0;
    for (let j = 0; j < ny - 1; j++) for (let k = 0; k < nx - 1; k++) {
      const a = j * nx + k;
      t[i++] = a; t[i++] = a + 1; t[i++] = a + nx; t[i++] = a + 1; t[i++] = a + nx + 1; t[i++] = a + nx;
    }
    nIndices = t.length;
    gl.bindBuffer(gl.ARRAY_BUFFER, malha); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, t, gl.STATIC_DRAW);

    const densidade = Math.min(105, 2048 / Math.max(L, A));
    mapaL = Math.round(L * densidade); mapaA = Math.round(A * densidade);
    gl.bindTexture(gl.TEXTURE_2D, mapa);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, mapaL, mapaA, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [n, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, n, x);
    gl.bindFramebuffer(gl.FRAMEBUFFER, quadroMapa);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, mapa, 0);

    for (const x of [raios, piso]) {
      gl.useProgram(x.p);
      gl.uniform2f(x.u('uTam'), L, A);
      gl.uniform1f(x.u('uVert'), estreito ? 1 : 0);
    }
    gl.uniform2f(piso.u('uRes'), canvas.width, canvas.height);
    gl.uniform1f(piso.u('uS'), canvas.width / L);
    gl.uniform1f(piso.u('uRaia'), estreito ? L / 2 : 1.75);
    gl.useProgram(raios.p);
    gl.uniform2f(raios.u('uPorMetro'), mapaL / L, mapaA / A);
  };

  const desenhar = () => {
    if (!largura || perdido) return;
    gl.useProgram(raios.p);
    gl.uniform1f(raios.u('uT'), tempo);
    gl.uniform3fv(raios.u('uGota'), gotas);
    gl.bindFramebuffer(gl.FRAMEBUFFER, quadroMapa);
    gl.viewport(0, 0, mapaL, mapaA);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.bindBuffer(gl.ARRAY_BUFFER, malha); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
    gl.drawElements(gl.TRIANGLES, nIndices, gl.UNSIGNED_SHORT, 0);

    gl.useProgram(piso.p);
    gl.uniform1f(piso.u('uT'), tempo);
    gl.uniform3fv(piso.u('uGota'), gotas);
    gl.uniform1f(piso.u('uTurvo'), atual.turbidez);
    gl.uniform1f(piso.u('uAlga'), atual.algas);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.disable(gl.BLEND);
    gl.bindTexture(gl.TEXTURE_2D, mapa);
    gl.bindBuffer(gl.ARRAY_BUFFER, tela); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // Se o aparelho não acompanha, baixa a resolução em vez de travar a página.
  let amostras = 0, soma = 0;
  const ajustar = (dt: number) => {
    if (amostras < 0) return;
    soma += dt;
    if (++amostras === 45) {
      if (soma / amostras > 0.024 && escala > 0.6) {
        escala = Math.max(0.6, escala * 0.72);
        amostras = 0; soma = 0;
        medir();
      } else amostras = -1;
    }
  };

  const passo = (agora: number) => {
    quadro = 0;
    if (perdido) return;
    const dt = Math.min(0.05, (agora - antes) / 1000 || 0.016);
    antes = agora;
    tempo += dt;
    const k = 1 - Math.exp(-dt * 2.6);
    atual.turbidez += (alvo.turbidez - atual.turbidez) * k;
    atual.algas += (alvo.algas - atual.algas) * k;
    for (let i = 2; i < 18; i += 3) if (gotas[i] >= 0) gotas[i] = gotas[i] > 4 ? -1 : gotas[i] + dt;
    ajustar(dt);
    desenhar();
    rodar();
  };
  const rodar = () => {
    if (!quadro && !perdido && visivel && !document.hidden && !parado.matches) quadro = requestAnimationFrame(passo);
  };
  const quadroUnico = () => {
    if (perdido) return;
    atual = { ...alvo };
    desenhar();
  };

  const obsTam = new ResizeObserver(() => {
    const r = canvas.getBoundingClientRect();
    if (Math.abs(r.width - largura) < 0.5 && Math.abs(r.height - altura) < 0.5) return; // o primeiro aviso vem sem mudança
    medir();
    if (parado.matches) quadroUnico(); else desenhar();
  });
  obsTam.observe(canvas);
  const obsVis = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; antes = performance.now(); rodar(); });
  obsVis.observe(canvas);
  document.addEventListener('visibilitychange', () => { antes = performance.now(); rodar(); });
  parado.addEventListener('change', () => (parado.matches ? quadroUnico() : rodar()));
  canvas.addEventListener('webglcontextlost', () => {
    perdido = true;
    cancelAnimationFrame(quadro);
    quadro = 0;
    obsTam.disconnect();
    obsVis.disconnect();
    canvas.classList.remove('pronta');
  });

  medir();
  desenhar();
  rodar();

  return {
    definir(turbidez, algas) {
      alvo = { turbidez, algas };
      if (parado.matches) quadroUnico();
    },
    gota(x, y) {
      if (parado.matches || perdido) return;
      gotas.set([x / porMetro, y / porMetro, 0], proxima * 3);
      proxima = (proxima + 1) % 6;
    },
  };
}
