/* =====================================================================
   ECOSISTEMA MATRIZ EDUCACIONAL — EDIÇÃO REDE PÚBLICA
   CONTEÚDO DOS ASSISTENTES (agentes)
   Cada pergunta tem:
     t      → texto da pergunta (aparece como botão)
     r      → resposta (pode usar <b>, <br>, <ul><li>)
     ir     → (opcional) onde levar a pessoa: {sel:"#id"}
     pacote → (opcional) registra o interesse num pacote e leva ao diagnóstico
     whats  → (opcional) texto pronto para abrir uma conversa no WhatsApp
     sub    → (opcional) lista de novas perguntas
   Para editar uma orientação, altere apenas o texto entre aspas.
   ===================================================================== */
(function(){

/* ---------- Blocos compartilhados ---------- */
const MODULOS = {t:"Conhecer os módulos", sub:[
  {t:"SisME — diagnóstico por descritores", r:"Mostra, por estudante, turma e escola, quais <b>descritores das matrizes do SPAECE e do SAEB</b> já foram dominados e quais precisam de reforço. É a base para planejar a recomposição.<br><br>O <b>Semear SPAECE</b> é uma demonstração prática desse módulo.", ir:{sel:"#mod-sisme"}},
  {t:"PROAE — recomposição da aprendizagem", r:"Organiza os estudantes que precisam de reforço em grupos, por descritor, e acompanha a evolução de cada grupo ao longo do bimestre.", ir:{sel:"#mod-proae"}},
  {t:"PAE — frequência", r:"Registra a frequência e avisa quando um estudante começa a faltar demais, antes que a falta vire abandono.", ir:{sel:"#mod-pae"}},
  {t:"RASE — busca ativa", r:"Lista os estudantes em risco de abandono e registra cada contato feito com o estudante e a família: ligação, visita, conversa na escola.", ir:{sel:"#mod-rase"}},
  {t:"SIADI — diagnóstico interdisciplinar", r:"Junta a visão de todos os componentes curriculares sobre o mesmo estudante.", ir:{sel:"#mod-siadi"}},
  {t:"SADE — alto desempenho", r:"Identifica estudantes com desempenho acima do esperado para olimpíadas, monitoria e projetos.", ir:{sel:"#mod-sade"}},
  {t:"SEDE — secretaria escolar", r:"Apoia a rotina da secretaria da escola. <b>Não substitui</b> o sistema oficial da rede: trabalha ao lado dele, sem lançamento em dobro.", ir:{sel:"#mod-sede"}},
  {t:"CONECTA — famílias", r:"Comunicados, agenda e convocações para reuniões, que as famílias recebem pelo celular.", ir:{sel:"#mod-conecta"}},
  {t:"GERESC — biblioteca e patrimônio", r:"Controle de livros, material didático, estoque e patrimônio da escola.", ir:{sel:"#mod-geresc"}},
  {t:"SIMPRED — infraestrutura", r:"Pedidos de manutenção, segurança e acompanhamento das condições do prédio escolar.", ir:{sel:"#mod-simpred"}},
]};

const PACOTES = {t:"Pacotes", sub:[
  {t:"Aprendizagem e Permanência", r:"<b>O mais indicado para começar.</b> SisME, PROAE, PAE, RASE, SIADI e SADE: avaliação diagnóstica, recomposição, frequência e busca ativa.", ir:{sel:"#pacotes"}, pacote:"Pacote Aprendizagem e Permanência"},
  {t:"Gestão da Escola Pública", r:"SEDE, CONECTA, GERESC e SIMPRED: secretaria escolar, famílias, biblioteca, patrimônio e prédio.", ir:{sel:"#pacotes"}, pacote:"Pacote Gestão da Escola Pública"},
  {t:"Secretaria e Rede Completa", r:"Todos os 10 módulos para todas as escolas, com painel da rede, metas por escola, formação das equipes e implantação por etapas.", ir:{sel:"#pacotes"}, pacote:"Pacote Secretaria e Rede Completa"},
]};

const LGPD = {t:"Proteção dos dados (LGPD)", sub:[
  {t:"Quem é responsável pelos dados?", r:"Na rede pública, o <b>órgão público</b> (escola ou secretaria) é o <b>controlador</b> dos dados dos estudantes. O EcoSistema atua como <b>operador</b>: trata os dados só para a finalidade pedagógica combinada em contrato.", ir:{sel:".trust"}},
  {t:"Quem vê o quê?", r:"O acesso é por perfil:<ul><li><b>Professor:</b> as suas turmas.</li><li><b>Gestão da escola:</b> a escola toda.</li><li><b>Secretaria:</b> os indicadores da rede.</li></ul>Para reuniões e apresentações, os relatórios saem <b>anonimizados</b>, sem nomes."},
  {t:"Que dados são usados?", r:"Só o necessário para o acompanhamento pedagógico: nome, turma, frequência e resultados. Não é preciso CPF nem endereço do estudante para usar os módulos pedagógicos."},
  {t:"E os dados deste site?", r:"O formulário do diagnóstico <b>não guarda nada no site</b>: os dados vão apenas na mensagem que você envia pelo WhatsApp.", ir:{sel:"#leadForm"}},
]};

const DIAGNOSTICO = {t:"Fazer o diagnóstico gratuito", r:"São <b>3 perguntas</b> sobre a sua escola ou rede. No final aparece uma recomendação de pacote e de módulos, que você pode enviar a um consultor pelo WhatsApp.", ir:{sel:"#diagnostico"}};

const DEMO = {t:"Ver uma demonstração funcionando", r:"O <b>Semear SPAECE</b> mostra o SisME na prática: simulados por descritor para o 2º, 5º e 9º ano e um painel para professor e coordenação.<br><br><a href='https://cincoregioes-star.github.io/semear-spaece/' target='_blank' rel='noopener' style='color:var(--ag-cor);font-weight:800'>Abrir o Semear SPAECE →</a>", ir:{sel:"#mod-sisme"}};

const CONTATO = {t:"Falar com um consultor", r:"Atendimento pelo WhatsApp <b>(85) 99712-0397</b>. Se preferir, faça antes o diagnóstico: o consultor já recebe as suas respostas.", whats:"Olá! Sou da rede pública e quero falar com um consultor do EcoSistema Matriz Educacional 360º."};

/* ---------- SABIÁ — guia da plataforma (visitante) ---------- */
const GUIA = [
 {t:"O que é o EcoSistema?", r:"É um conjunto de <b>10 módulos</b> para a escola pública e a secretaria de educação: diagnóstico por descritores, recomposição, frequência, busca ativa, comunicação com as famílias e gestão da escola.<br><br>A escola pode começar por um módulo ou por um pacote e ampliar aos poucos. É uma ferramenta independente, não é produto oficial da SEDUC, do CAEd ou do INEP.", ir:{sel:".hero"}},
 {t:"Para quem é?", r:"<ul><li>Escolas municipais e estaduais</li><li>Secretarias municipais de educação</li><li>Coordenadorias regionais e programas de recomposição ou busca ativa</li></ul>", ir:{sel:"#segmentos"}},
 PACOTES,
 MODULOS,
 {t:"Como a rede pública começa a usar?", r:"<ol style='margin:6px 0 0 18px;padding:0'><li>Diagnóstico gratuito</li><li>Piloto em 1 ou 2 escolas</li><li>Relatório de resultados do piloto</li><li>Contratação formal pela secretaria</li><li>Ampliação para a rede</li></ol>", ir:{sel:"#implantacao"}},
 DEMO,
 DIAGNOSTICO,
 {t:"Quem são os outros assistentes?", r:"<ul><li><b>Carcará 🦅</b> — para a secretaria de educação</li><li><b>Jandaia 🦜</b> — para diretores e coordenadores</li><li><b>Asa-Branca 🕊️</b> — para professores</li><li><b>Galo-de-campina 🐤</b> — para as famílias</li></ul>Troque de assistente pelos botões no alto desta janela."},
 CONTATO,
];

/* ---------- CARCARÁ — secretaria de educação ---------- */
const SECRETARIA = [
 {t:"Como a secretaria pode contratar?", sub:[
   {t:"Passo a passo", r:"<ol style='margin:6px 0 0 18px;padding:0'><li><b>Diagnóstico</b> com a equipe da secretaria.</li><li><b>Piloto</b> em 1 ou 2 escolas, com formação.</li><li><b>Relatório</b> com os indicadores antes e depois.</li><li><b>Proposta técnica e comercial</b> com a documentação exigida para compras públicas.</li><li><b>Ampliação</b> escola a escola.</li></ol>", ir:{sel:"#implantacao"}},
   {t:"Qual a forma de contratação?", r:"As compras públicas seguem a <b>Lei 14.133/2021</b>. A forma (licitação, dispensa, inexigibilidade ou adesão a ata, quando cabível) depende do valor e do caso concreto e é definida pelo <b>setor de compras e pelo jurídico</b> da secretaria. O EcoSistema entrega a proposta e os documentos que o órgão pedir."},
   {t:"Quanto custa?", r:"Depende do número de escolas e estudantes e dos módulos escolhidos. Depois do diagnóstico, o consultor envia uma proposta com valores por etapa. O piloto pode ser combinado antes de qualquer contratação.", whats:"Olá! Sou da secretaria de educação e quero uma proposta do EcoSistema Matriz Educacional 360º para a rede."},
   {t:"Como funciona o piloto?", r:"1 ou 2 escolas usam os módulos prioritários com turmas reais durante um período combinado, com formação da equipe. No final, a secretaria recebe um relatório com os resultados para decidir sobre a ampliação.", ir:{sel:"#implantacao"}},
 ]},
 {t:"Indicadores da rede", sub:[
   {t:"Avaliações externas (SPAECE/SAEB)", r:"O <b>SisME</b> mostra os descritores mais críticos por escola e por etapa, para a secretaria direcionar formação e recomposição onde mais precisa.", ir:{sel:"#mod-sisme"}},
   {t:"Infrequência e abandono", r:"O <b>PAE</b> e o <b>RASE</b> mostram quantos estudantes estão infrequentes ou em risco em cada escola e o andamento da busca ativa.", ir:{sel:"#mod-rase"}},
   {t:"Metas por escola", r:"No pacote <b>Secretaria e Rede Completa</b>, cada escola acompanha as próprias metas e a secretaria vê o conjunto num só painel.", ir:{sel:"#pacotes"}, pacote:"Pacote Secretaria e Rede Completa"},
 ]},
 {t:"Integração com os sistemas oficiais", r:"O EcoSistema <b>não substitui</b> o SIGE Escola, o Educacenso nem outro sistema oficial: trabalha ao lado deles. Na implantação, combinamos como aproveitar as listas de turmas e estudantes que a rede já tem, para ninguém digitar tudo de novo.", ir:{sel:".split-visual"}},
 {t:"Formação das equipes", r:"A implantação inclui formação para gestores, coordenadores e professores, com foco no uso dos dados para planejar a recomposição e a busca ativa."},
 LGPD,
 PACOTES,
 DEMO,
 DIAGNOSTICO,
 CONTATO,
];

/* ---------- JANDAIA — direção e coordenação da escola ---------- */
const GESTAO = [
 {t:"Por onde a escola deve começar?", r:"Pela maior dor da escola hoje. Na maioria das escolas públicas, o melhor começo é o pacote <b>Aprendizagem e Permanência</b>: descritores (SisME), recomposição (PROAE), frequência (PAE) e busca ativa (RASE). Faça o diagnóstico para ver a recomendação para a sua escola.", ir:{sel:"#diagnostico"}},
 {t:"Melhorar o resultado no SPAECE/SAEB", sub:[
   {t:"Como o SisME ajuda?", r:"Mostra os descritores em que cada turma mais erra. A coordenação vê onde concentrar o reforço e o professor sabe exatamente o que revisar.", ir:{sel:"#mod-sisme"}},
   {t:"E depois do diagnóstico?", r:"O <b>PROAE</b> organiza os grupos de recomposição por descritor e acompanha se cada grupo está avançando.", ir:{sel:"#mod-proae"}},
   DEMO,
 ]},
 {t:"Frequência e busca ativa", sub:[
   {t:"Saber quem está faltando", r:"O <b>PAE</b> avisa quando um estudante passa do limite de faltas combinado pela escola.", ir:{sel:"#mod-pae"}},
   {t:"Organizar a busca ativa", r:"O <b>RASE</b> lista os estudantes em risco e registra cada contato com a família, para a equipe não repetir ligações nem perder casos.", ir:{sel:"#mod-rase"}},
 ]},
 {t:"Comunicação com as famílias", r:"O <b>CONECTA</b> envia comunicados, agenda e convocações para reuniões, que as famílias recebem pelo celular.", ir:{sel:"#mod-conecta"}},
 {t:"Biblioteca, patrimônio e prédio", r:"O <b>GERESC</b> cuida de livros, material e patrimônio. O <b>SIMPRED</b> organiza pedidos de manutenção e segurança do prédio.", ir:{sel:"#gestao"}},
 {t:"A escola pode contratar sozinha?", r:"Normalmente a contratação é feita pela <b>secretaria de educação</b>. A escola pode pedir o diagnóstico e propor um <b>piloto</b>: os resultados ajudam a convencer a secretaria.", ir:{sel:"#implantacao"}},
 MODULOS,
 LGPD,
 CONTATO,
];

/* ---------- ASA-BRANCA — professor ---------- */
const PROFESSOR = [
 {t:"O que muda na minha rotina?", r:"Você passa a ver, por descritor, o que cada estudante já sabe e o que precisa revisar. Assim o planejamento da recomposição sai dos dados da sua turma, e não de um palpite."},
 {t:"Vou ter que lançar tudo duas vezes?", r:"Não é essa a ideia. O EcoSistema trabalha <b>ao lado</b> do sistema oficial da rede, sem substituir o diário oficial. Na implantação, a escola combina o que é lançado em cada lugar.", ir:{sel:".split-visual"}},
 {t:"Como vejo os descritores da turma?", r:"No <b>SisME</b>, cada questão está ligada a um descritor da matriz. O painel mostra as habilidades com mais erros e quais estudantes precisam de apoio em cada uma. Veja funcionando no Semear SPAECE.", ir:{sel:"#mod-sisme"}},
 {t:"Como organizo o reforço?", r:"O <b>PROAE</b> sugere agrupamentos por descritor. Você acompanha se cada grupo está avançando de uma avaliação para a outra.", ir:{sel:"#mod-proae"}},
 {t:"Um estudante sumiu das aulas. O que faço?", r:"Registre as faltas no <b>PAE</b>. Quando ele passa do limite, o caso aparece para a coordenação no <b>RASE</b>, que organiza a busca ativa com a família.", ir:{sel:"#mod-rase"}},
 {t:"Funciona no celular?", r:"Sim. As páginas são leves e funcionam no celular, pensando na internet da escola."},
 {t:"Posso projetar os resultados na sala?", r:"Use sempre os relatórios <b>sem nomes</b> (anonimizados) para projetar ou compartilhar. Assim nenhum estudante é exposto."},
 DEMO,
];

/* ---------- GALO-DE-CAMPINA — famílias ---------- */
const FAMILIAS = [
 {t:"O que é esta plataforma?", r:"É um sistema que a escola pública pode usar para acompanhar a aprendizagem e a frequência dos estudantes e para se comunicar com as famílias."},
 {t:"Como a escola vai falar comigo?", r:"Pelo módulo <b>CONECTA</b>, você recebe no celular comunicados, a agenda da escola e convites para reuniões.", ir:{sel:"#mod-conecta"}},
 {t:"Por que a escola me procurou quando meu filho faltou?", r:"É a <b>busca ativa</b>: quando um estudante falta muito, a escola entra em contato para entender o que está acontecendo e ajudar ele a continuar estudando. Não é punição, é cuidado.", ir:{sel:"#mod-rase"}},
 {t:"Os dados do meu filho ficam protegidos?", r:"Sim. Os dados são usados só para o acompanhamento pedagógico, e cada pessoa da escola vê apenas o que precisa. A escola ou a secretaria é a responsável pelos dados, conforme a <b>LGPD</b>."},
 {t:"Como acompanho o meu filho?", r:"Procure a direção ou a coordenação da escola dele. Elas informam se a escola usa o EcoSistema e como as famílias recebem os comunicados."},
 {t:"Quero que a escola do meu filho use", r:"Converse com a direção da escola ou o conselho escolar. Eles podem pedir um diagnóstico gratuito e uma demonstração.", whats:"Olá! Sou responsável por um estudante e gostaria de indicar o EcoSistema Matriz Educacional 360º para a escola."},
];

window.ECO_AGENTES = {
  sabia:    {nome:"Sabiá",           emoji:"🐦", papel:"guia da plataforma",                  cor:"#34d399", saudacao:"Olá! Eu sou o Sabiá 🐦. Posso apresentar o EcoSistema para a rede pública?", perguntas:GUIA},
  carcara:  {nome:"Carcará",         emoji:"🦅", papel:"assistente da secretaria de educação", cor:"#fb923c", saudacao:"Olá! Eu sou o Carcará 🦅. Vamos olhar a rede do alto? Escolha um assunto:", perguntas:SECRETARIA},
  jandaia:  {nome:"Jandaia",         emoji:"🦜", papel:"assistente da direção e coordenação",  cor:"#facc15", saudacao:"Olá! Eu sou a Jandaia 🦜. Como posso ajudar a gestão da sua escola?", perguntas:GESTAO},
  asabranca:{nome:"Asa-Branca",      emoji:"🕊️", papel:"assistente do professor",              cor:"#a78bfa", saudacao:"Olá, professor(a)! Eu sou a Asa-Branca 🕊️. Do que você precisa?", perguntas:PROFESSOR},
  galo:     {nome:"Galo-de-campina", emoji:"🐤", papel:"assistente das famílias",              cor:"#f87171", saudacao:"Olá! Eu sou o Galo-de-campina 🐤. Posso tirar suas dúvidas sobre a escola:", perguntas:FAMILIAS},
};
window.ECO_AGENTES_ORDEM = ["sabia","carcara","jandaia","asabranca","galo"];
})();
