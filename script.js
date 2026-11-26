const WHATSAPP = "5585997120397";

/* ---------- Menu do celular ---------- */
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");
if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

/* ---------- Diagnóstico (chat) ---------- */
const perguntas = [
  {
    chave: "perfil",
    texto: "Para começar, de onde você fala?",
    opcoes: ["Escola municipal", "Escola estadual", "Secretaria municipal de Educação", "Coordenadoria regional / programa"]
  },
  {
    chave: "area",
    texto: "Qual área mais precisa de apoio agora?",
    opcoes: ["Aprendizagem e avaliações externas", "Frequência e abandono", "Comunicação com as famílias", "Secretaria escolar", "Biblioteca, patrimônio e prédio", "Tudo integrado"]
  },
  {
    chave: "prioridade",
    texto: "Qual meta é mais urgente?",
    opcoes: ["Melhorar o SPAECE/SAEB", "Recompor a aprendizagem", "Reduzir a infrequência", "Fazer busca ativa", "Aproximar as famílias", "Indicadores para a secretaria"]
  }
];

const MODULOS = {
  SisME:   { nome: "SisME — diagnóstico por descritores (SPAECE/SAEB)", grupo: "ped" },
  PROAE:   { nome: "PROAE — recomposição da aprendizagem", grupo: "ped" },
  PAE:     { nome: "PAE — frequência e alertas de infrequência", grupo: "ped" },
  RASE:    { nome: "RASE — risco de abandono e busca ativa", grupo: "ped" },
  SIADI:   { nome: "SIADI — diagnóstico interdisciplinar", grupo: "ped" },
  SADE:    { nome: "SADE — alto desempenho", grupo: "ped" },
  SEDE:    { nome: "SEDE — rotina da secretaria escolar", grupo: "ges" },
  CONECTA: { nome: "CONECTA — comunicação com as famílias", grupo: "ges" },
  GERESC:  { nome: "GERESC — biblioteca e patrimônio", grupo: "ges" },
  SIMPRED: { nome: "SIMPRED — infraestrutura e segurança", grupo: "ges" }
};

const PORPRIORIDADE = {
  "Melhorar o SPAECE/SAEB": ["SisME", "PROAE"],
  "Recompor a aprendizagem": ["PROAE", "SisME"],
  "Reduzir a infrequência": ["PAE", "RASE"],
  "Fazer busca ativa": ["RASE", "PAE"],
  "Aproximar as famílias": ["CONECTA", "PAE"],
  "Indicadores para a secretaria": ["SisME", "PAE"]
};

const PORAREA = {
  "Aprendizagem e avaliações externas": ["SisME", "SIADI"],
  "Frequência e abandono": ["PAE", "RASE"],
  "Comunicação com as famílias": ["CONECTA"],
  "Secretaria escolar": ["SEDE"],
  "Biblioteca, patrimônio e prédio": ["GERESC", "SIMPRED"],
  "Tudo integrado": []
};

// Qual assistente combina com cada perfil do diagnóstico.
const AGENTE_DO_PERFIL = {
  "Escola municipal": "jandaia",
  "Escola estadual": "jandaia",
  "Secretaria municipal de Educação": "carcara",
  "Coordenadoria regional / programa": "carcara"
};

let etapa = 0;
let respostas = {};
let pacoteInteresse = "";
let recomendacao = null;

const chatBody = document.getElementById("chatBody");
const chatOptions = document.getElementById("chatOptions");
const chatRestart = document.getElementById("chatRestart");

function addMsg(conteudo, tipo = "bot") {
  if (!chatBody) return;
  const div = document.createElement("div");
  div.className = `msg ${tipo}`;
  if (conteudo instanceof Node) div.appendChild(conteudo); else div.textContent = conteudo;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function recomendar(r) {
  const lista = [...(PORPRIORIDADE[r.prioridade] || []), ...(PORAREA[r.area] || [])];
  const modulos = [...new Set(lista)].slice(0, 3);
  const temPed = modulos.some(m => MODULOS[m].grupo === "ped");
  const temGes = modulos.some(m => MODULOS[m].grupo === "ges");
  const ehRede = /Secretaria|Coordenadoria/.test(r.perfil || "");

  let pacote;
  if (r.area === "Tudo integrado") {
    pacote = ehRede ? "Pacote Secretaria e Rede Completa, começando por um piloto" : "Pacote Aprendizagem e Permanência + Gestão da Escola Pública";
  } else if (temPed && temGes) {
    pacote = "Combinação Aprendizagem e Permanência + Gestão da Escola Pública";
  } else if (temPed) {
    pacote = "Pacote Aprendizagem e Permanência";
  } else {
    pacote = "Pacote Gestão da Escola Pública";
  }
  if (ehRede && r.area !== "Tudo integrado") pacote += ", em piloto com 1 ou 2 escolas da rede";
  return { modulos, pacote };
}

function mostrarRecomendacao() {
  recomendacao = recomendar(respostas);
  const box = document.createElement("div");
  const titulo = document.createElement("strong");
  titulo.textContent = "Recomendação inicial";
  const p = document.createElement("p");
  p.textContent = `Sugestão: ${recomendacao.pacote}. Para começar, os módulos que mais ajudam são:`;
  const ul = document.createElement("ul");
  (recomendacao.modulos.length ? recomendacao.modulos : ["SisME", "PAE", "CONECTA"]).forEach(m => {
    const li = document.createElement("li");
    li.textContent = MODULOS[m].nome;
    ul.appendChild(li);
  });
  box.append(titulo, p, ul);
  addMsg(box, "result");
  setTimeout(() => addMsg("Preencha os dados abaixo para enviar este resultado a um consultor pelo WhatsApp."), 300);
}

function renderPergunta() {
  if (!chatOptions) return;
  chatOptions.innerHTML = "";
  if (etapa >= perguntas.length) { mostrarRecomendacao(); return; }
  const p = perguntas[etapa];
  addMsg(p.texto);
  p.opcoes.forEach(opcao => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = opcao;
    btn.addEventListener("click", () => {
      chatOptions.innerHTML = "";
      respostas[p.chave] = opcao;
      addMsg(opcao, "user");
      if (p.chave === "perfil" && AGENTE_DO_PERFIL[opcao]) window.EcoAgentes?.sugerir(AGENTE_DO_PERFIL[opcao]);
      etapa += 1;
      if (chatRestart) chatRestart.hidden = false;
      setTimeout(renderPergunta, 350);
    });
    chatOptions.appendChild(btn);
  });
}

function reiniciarChat() {
  etapa = 0;
  respostas = {};
  recomendacao = null;
  if (chatBody) chatBody.innerHTML = "";
  if (pacoteInteresse) addMsg(`Interesse registrado: ${pacoteInteresse}`, "user");
  if (chatRestart) chatRestart.hidden = true;
  renderPergunta();
}

chatRestart?.addEventListener("click", reiniciarChat);
renderPergunta();

/* ---------- Formulário ---------- */
const campos = ["leadNome", "leadEmail", "leadTelefone", "leadCargo", "leadInstituicao", "leadMunicipio"].map(id => document.getElementById(id));
const formError = document.getElementById("formError");
const consent = document.getElementById("leadConsent");

function mostrarErro(msg, campo) {
  if (!formError) return null;
  formError.textContent = msg;
  formError.hidden = false;
  if (campo) { campo.setAttribute("aria-invalid", "true"); campo.focus(); }
  return null;
}

campos.forEach(c => c?.addEventListener("input", () => {
  c.removeAttribute("aria-invalid");
  if (formError) formError.hidden = true;
}));

function validarLead() {
  campos.forEach(c => c.removeAttribute("aria-invalid"));
  if (formError) formError.hidden = true;

  const [nome, email, telefone, cargo, instituicao, municipio] = campos.map(c => c.value.trim());
  const digitos = telefone.replace(/\D/g, "");

  if (nome.length < 3 || !nome.includes(" ")) return mostrarErro("Digite o nome completo (nome e sobrenome).", campos[0]);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return mostrarErro("Digite um e-mail válido, por exemplo nome@escola.ce.gov.br.", campos[1]);
  if (digitos.length < 10 || digitos.length > 13) return mostrarErro("Digite o telefone com DDD, por exemplo (85) 99999-9999.", campos[2]);
  if (!cargo) return mostrarErro("Informe o seu cargo.", campos[3]);
  if (!instituicao) return mostrarErro("Informe o nome da escola ou da secretaria.", campos[4]);
  if (!municipio) return mostrarErro("Informe o município.", campos[5]);
  if (consent && !consent.checked) return mostrarErro("Marque a autorização de uso dos dados para enviar.", consent);

  return { nome, email, telefone, cargo, instituicao, municipio };
}

function montarMensagem() {
  const lead = validarLead();
  if (!lead) return null;

  const linhasDiag = [];
  if (pacoteInteresse) linhasDiag.push(`- Pacote de interesse: ${pacoteInteresse}`);
  perguntas.forEach(p => { if (respostas[p.chave]) linhasDiag.push(`- ${p.texto} ${respostas[p.chave]}`); });
  if (!linhasDiag.length) linhasDiag.push("- Diagnóstico ainda não respondido");

  const linhasRec = recomendacao
    ? ["", "Recomendação inicial do site:", `- ${recomendacao.pacote}`, ...recomendacao.modulos.map(m => `- ${MODULOS[m].nome}`)]
    : [];

  const texto = [
    "Olá! Sou da rede pública e tenho interesse no EcoSistema Matriz Educacional 360º.",
    "",
    "Dados do contato:",
    `Nome: ${lead.nome}`,
    `Cargo: ${lead.cargo}`,
    `Escola/secretaria: ${lead.instituicao}`,
    `Município: ${lead.municipio}`,
    `E-mail: ${lead.email}`,
    `Telefone: ${lead.telefone}`,
    "",
    "Respostas do diagnóstico:",
    ...linhasDiag,
    ...linhasRec,
    "",
    "Quero agendar uma demonstração e conversar sobre um projeto-piloto."
  ].join("\n");

  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

document.getElementById("leadForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const url = montarMensagem();
  if (url) window.open(url, "_blank", "noopener");
});

/* ---------- Botões "Quero este pacote" ---------- */
function registrarPacote(pacote) {
  document.getElementById("diagnostico")?.scrollIntoView({ behavior: "smooth" });
  if (!pacote || pacote === pacoteInteresse) return;
  pacoteInteresse = pacote;
  addMsg(`Interesse registrado: ${pacote}`, "user");
}
window.registrarPacote = registrarPacote;

document.querySelectorAll(".select-package").forEach(btn => {
  btn.addEventListener("click", () => registrarPacote(btn.dataset.pacote));
});
