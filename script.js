const tabuleiro = document.getElementById("tabuleiro");
const contadorPares = document.getElementById("pares");
const contadorTentativas = document.getElementById("tentativas");
const mensagem = document.getElementById("mensagem");
const botaoReiniciar = document.getElementById("reiniciar");
let temporizadorErro = null;

const cartasOriginais = [
  { elemento: "fogo", tipo: "escola", imagem: "imagens/Magia fogo.png" },
  { elemento: "fogo", tipo: "runa", imagem: "imagens/Runa fogo.png" },
  { elemento: "agua", tipo: "escola", imagem: "imagens/Magia agua.png" },
  { elemento: "agua", tipo: "runa", imagem: "imagens/Runa agua.png" },
  { elemento: "terra", tipo: "escola", imagem: "imagens/Magia terra.png" },
  { elemento: "terra", tipo: "runa", imagem: "imagens/Runa terra.png" },
  { elemento: "vento", tipo: "escola", imagem: "imagens/Magia vento.png" },
  { elemento: "vento", tipo: "runa", imagem: "imagens/Runa vento.png" },
  { elemento: "gelo", tipo: "escola", imagem: "imagens/Magia gelo.png" },
  { elemento: "gelo", tipo: "runa", imagem: "imagens/Runa gelo.png" },
  { elemento: "planta", tipo: "escola", imagem: "imagens/Magia planta.png" },
  { elemento: "planta", tipo: "runa", imagem: "imagens/Runa planta.png" },
  { elemento: "metal", tipo: "escola", imagem: "imagens/Magia metal.png" },
  { elemento: "metal", tipo: "runa", imagem: "imagens/Runa metal.png" },
  {
    elemento: "relampago",
    tipo: "escola",
    imagem: "imagens/Magia relampago.png",
  },
  {
    elemento: "relampago",
    tipo: "runa",
    imagem: "imagens/Runa relampago.png",
  },
];

let primeiraCarta = null;
let segundaCarta = null;
let bloqueioTabuleiro = false;
let paresEncontrados = 0;
let tentativas = 0;

function embaralharCartas(cartas) {
  const cartasEmbaralhadas = [...cartas];
  for (let i = cartasEmbaralhadas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartasEmbaralhadas[i], cartasEmbaralhadas[j]] = [
      cartasEmbaralhadas[j],
      cartasEmbaralhadas[i],
    ];
  }
  return cartasEmbaralhadas;
}

function criarCarta(carta) {
  const elementoCarta = document.createElement("button");
  elementoCarta.classList.add("carta");
  elementoCarta.type = "button";
  elementoCarta.dataset.elemento = carta.elemento;
  elementoCarta.dataset.tipo = carta.tipo;
  elementoCarta.dataset.imagem = carta.imagem;
  elementoCarta.setAttribute("aria-label", "Carta fechada");
  const interior = document.createElement("div");
  interior.classList.add("carta-inner");
  const frente = document.createElement("div");
  frente.classList.add("carta-frente");
  const imagemFrente = document.createElement("img");
  imagemFrente.src = "imagens/Verso.png";
  imagemFrente.alt = "Verso de carta";
  frente.appendChild(imagemFrente);
  const verso = document.createElement("div");
  verso.classList.add("carta-verso");
  const imagemVerso = document.createElement("img");
  imagemVerso.src = carta.imagem;
  imagemVerso.alt = carta.tipo + " de " + carta.elemento;
  verso.appendChild(imagemVerso);
  interior.appendChild(frente);
  interior.appendChild(verso);
  elementoCarta.appendChild(interior);
  elementoCarta.addEventListener("click", function () {
    revelarCarta(elementoCarta);
  });
  return elementoCarta;
}

function criarTabuleiro() {
  tabuleiro.innerHTML = "";
  const cartasEmbaralhadas = embaralharCartas(cartasOriginais);
  cartasEmbaralhadas.forEach(function (carta) {
    const elementoCarta = criarCarta(carta);
    tabuleiro.appendChild(elementoCarta);
  });
}

function revelarCarta(carta) {
  if (bloqueioTabuleiro) return;
  if (carta.classList.contains("revelada")) return;
  if (carta.classList.contains("encontrada")) return;
  carta.classList.add("revelada");
  carta.setAttribute(
    "aria-label",
    carta.dataset.tipo + " de " + carta.dataset.elemento,
  );
  if (primeiraCarta === null) {
    primeiraCarta = carta;
    return;
  }
  segundaCarta = carta;
  tentativas++;
  atualizarContadores();
  verificarPar();
}

function criarEfeitoElemental(elemento, carta1, carta2) {
  const configuracoes = {
    fogo: { quantidade: 18, classe: "particula-fogo" },
    agua: { quantidade: 18, classe: "particula-agua" },
    terra: { quantidade: 14, classe: "particula-terra" },
    vento: { quantidade: 20, classe: "particula-vento" },
    gelo: { quantidade: 16, classe: "particula-gelo" },
    planta: { quantidade: 18, classe: "particula-planta" },
    metal: { quantidade: 16, classe: "particula-metal" },
    relampago: { quantidade: 22, classe: "particula-relampago" },
  };

  const configuracao = configuracoes[elemento];
  if (!configuracao) return;

  const area = document.createElement("div");
  area.classList.add("particulas-elementais");
  tabuleiro.appendChild(area);

  const limiteTabuleiro = tabuleiro.getBoundingClientRect();
  const limiteCarta1 = carta1.getBoundingClientRect();
  const limiteCarta2 = carta2.getBoundingClientRect();
  const centroX =
    (limiteCarta1.left +
    limiteCarta1.width / 2 +
    limiteCarta2.left + limiteCarta2.width / 2) / 2 -
    limiteTabuleiro.left;
  const centroY =
    (limiteCarta1.top +
    limiteCarta1.height / 2 +
    limiteCarta2.top + limiteCarta2.height / 2) / 2 -
    limiteTabuleiro.top;

  for (let i = 0; i < configuracao.quantidade; i++) {
    const particula = document.createElement("span");
    particula.classList.add("particula", configuracao.classe);

    const deslocamentoX = (Math.random() - 0.5) * 100;
    const deslocamentoY = (Math.random() - 0.5) * 35;

    const destinoX = (Math.random() - 0.5) * 180;
    const destinoY = -40 - Math.random() * 130;

    const tamanho = 4 + Math.random() * 8;
    const duracao = 0.7 + Math.random() * 0.9;
    const atraso = Math.random() * 0.3;

    particula.style.left = centroX + deslocamentoX + "px";
    particula.style.top = centroY + deslocamentoY + "px";
    particula.style.setProperty("--destino-x", destinoX + "px");
    particula.style.setProperty("--destino-y", destinoY + "px");
    particula.style.setProperty("--tamanho", tamanho + "px");
    particula.style.setProperty("--duracao", duracao + "s");
    particula.style.setProperty("--atraso", atraso + "s");
    area.appendChild(particula);
  }
  setTimeout(function () {
    area.remove();
  }, 2200);
}

function verificarPar() {
  const elemento1 = primeiraCarta.dataset.elemento;
  const elemento2 = segundaCarta.dataset.elemento;
  const tipo1 = primeiraCarta.dataset.tipo;
  const tipo2 = segundaCarta.dataset.tipo;
  const mesmoElemento = elemento1 === elemento2;
  const tiposDiferentes = tipo1 !== tipo2;

  if (mesmoElemento && tiposDiferentes) {
    primeiraCarta.classList.add("encontrada");
    segundaCarta.classList.add("encontrada");
    primeiraCarta.classList.add("efeito-" + elemento1);
    segundaCarta.classList.add("efeito-" + elemento1);
    criarEfeitoElemental(elemento1, primeiraCarta, segundaCarta);
    paresEncontrados++;
    atualizarContadores();
    const elementoFormatado =
      elemento1.charAt(0).toUpperCase() + elemento1.slice(1);
    mensagem.textContent =
      "Par elemental encontrado: " + elementoFormatado + "!";
    limparSelecao();
    verificarVitoria();
  } else {
    bloqueioTabuleiro = true;
    mensagem.textContent = "As cartas não correspondem!";
    primeiraCarta.classList.add("erro");
    segundaCarta.classList.add("erro");
    if (temporizadorErro !== null) {
      clearTimeout(temporizadorErro);
    }
    temporizadorErro = setTimeout(function () {
      fecharCarta(primeiraCarta);
      fecharCarta(segundaCarta);
      limparSelecao();
      bloqueioTabuleiro = false;
      temporizadorErro = null;
    }, 1000);
  }
}

function fecharCarta(carta) {
  if (carta === null) return;
  carta.classList.remove("revelada");
  carta.classList.remove("erro");
  carta.setAttribute("aria-label", "Carta fechada");
}

function limparSelecao() {
  primeiraCarta = null;
  segundaCarta = null;
}

function atualizarContadores() {
  contadorPares.textContent = paresEncontrados;
  contadorTentativas.textContent = tentativas;
}

function verificarVitoria() {
  if (paresEncontrados === 8) {
    mensagem.textContent = "Todos os elementos foram despertados! Você venceu!";
    bloqueioTabuleiro = true;
    tabuleiro.classList.add("jogo-finalizado");
  }
}

function reiniciarPartida() {
  if (temporizadorErro !== null) {
    clearTimeout(temporizadorErro);
    temporizadorErro = null;
  }
  primeiraCarta = null;
  segundaCarta = null;
  bloqueioTabuleiro = false;
  paresEncontrados = 0;
  tentativas = 0;
  atualizarContadores();
  mensagem.textContent = "Encontre os oito pares elementais!";
  tabuleiro.classList.remove("jogo-finalizado");
  criarTabuleiro();
}

botaoReiniciar.addEventListener("click", reiniciarPartida);
reiniciarPartida();
