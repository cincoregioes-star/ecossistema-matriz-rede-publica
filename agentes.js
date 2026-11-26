/* =====================================================================
   ECOSISTEMA MATRIZ EDUCACIONAL — ASSISTENTES (botão flutuante)
   Mesmo funcionamento dos assistentes do Semear SPAECE, com troca de
   assistente por público (secretaria, gestão, professor, famílias).
   Depende de: agentes-conteudo.js (carregar antes deste arquivo)
   ===================================================================== */
(function(){
  "use strict";
  if (window.__ecoAgentes) return;
  window.__ecoAgentes = true;

  const DADOS = window.ECO_AGENTES || {};
  const ORDEM = (window.ECO_AGENTES_ORDEM || Object.keys(DADOS)).filter(k => DADOS[k]);
  const WHATSAPP = "5585997120397";
  const CHAVE_SALVA = "eco_agente";

  /* ---------- estilos ---------- */
  const css = `
  .ag-btn{position:fixed;right:18px;bottom:18px;z-index:2147483000;display:flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;border-radius:999px;border:2px solid var(--ag-cor);background:#071220ee;color:#fff;font:800 15px/1 Inter,Arial,sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.45),0 0 18px color-mix(in srgb,var(--ag-cor) 45%,transparent);backdrop-filter:blur(8px);transition:transform .15s}
  .ag-btn:hover{transform:translateY(-2px)}
  .ag-av{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:26px;line-height:1;background:color-mix(in srgb,var(--ag-cor) 22%,#0b1626);border:2px solid var(--ag-cor);flex:none}
  .ag-btn small{display:block;font-weight:600;font-size:11px;color:#cbd5e1;margin-top:3px}
  .ag-btn .ag-pulse{position:absolute;left:4px;top:4px;width:50px;height:50px;border-radius:50%;animation:agPulse 2.4s infinite;pointer-events:none}
  @keyframes agPulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ag-cor) 60%,transparent)}70%{box-shadow:0 0 0 14px transparent}100%{box-shadow:0 0 0 0 transparent}}
  .ag-balao{position:fixed;right:18px;bottom:84px;z-index:2147483000;max-width:260px;padding:10px 14px;border-radius:14px 14px 4px 14px;background:#0b1626;color:#e2e8f0;border:1px solid var(--ag-cor);font:600 14px/1.4 Inter,Arial,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.4);cursor:pointer;animation:agIn .2s ease-out}
  .ag-painel{position:fixed;right:18px;bottom:88px;z-index:2147483001;width:min(390px,calc(100vw - 24px));max-height:min(74vh,640px);display:none;flex-direction:column;background:#0b1626;color:#e2e8f0;border:1px solid color-mix(in srgb,var(--ag-cor) 55%,transparent);border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.55);overflow:hidden;font:15px/1.5 Inter,Arial,sans-serif}
  .ag-painel.aberto{display:flex;animation:agIn .18s ease-out}
  @keyframes agIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .ag-topo{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(135deg,color-mix(in srgb,var(--ag-cor) 28%,#0b1626),#0b1626);border-bottom:1px solid #1e293b}
  .ag-topo .ag-av{width:40px;height:40px;font-size:22px}
  .ag-topo b{display:block;font-size:16px;color:#fff}
  .ag-topo span{font-size:12px;color:#94a3b8}
  .ag-x{margin-left:auto;background:none;border:0;color:#cbd5e1;font-size:22px;cursor:pointer;padding:4px 8px;border-radius:8px}
  .ag-x:hover{background:#1e293b}
  .ag-troca{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px 0}
  .ag-chip{flex:none;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;border:1px solid #243247;background:#0f1d30;color:#cbd5e1;font:700 12px/1 Inter,Arial,sans-serif;cursor:pointer}
  .ag-chip[aria-pressed="true"]{border-color:var(--chip-cor);background:color-mix(in srgb,var(--chip-cor) 22%,#0f1d30);color:#fff}
  .ag-busca{padding:10px 14px 0}
  .ag-busca input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid #334155;background:#020617;color:#fff;font:14px Inter,Arial,sans-serif}
  .ag-busca input:focus{outline:2px solid var(--ag-cor);border-color:transparent}
  .ag-corpo{padding:12px 14px 14px;overflow:auto}
  .ag-msg{background:#111f33;border:1px solid #1e293b;border-radius:14px 14px 14px 4px;padding:10px 12px;margin-bottom:10px;color:#e2e8f0}
  .ag-msg ul,.ag-msg ol{margin:6px 0 0 18px;padding:0}
  .ag-msg li{margin:3px 0}
  .ag-trilha{font-size:12px;color:#94a3b8;margin-bottom:8px}
  .ag-op{display:flex;align-items:center;gap:8px;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:12px;border:1px solid #243247;background:#0f1d30;color:#f1f5f9;font:600 14px/1.35 Inter,Arial,sans-serif;cursor:pointer}
  .ag-op:hover,.ag-op:focus-visible{border-color:var(--ag-cor);background:#13253c;outline:none}
  .ag-op::after{content:"›";margin-left:auto;color:var(--ag-cor);font-size:18px}
  .ag-acoes{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
  .ag-acao{padding:9px 12px;border-radius:10px;border:0;cursor:pointer;font:800 13px Inter,Arial,sans-serif}
  .ag-ir{background:var(--ag-cor);color:#04121c}
  .ag-voltar{background:#1e293b;color:#e2e8f0}
  .ag-vazio{color:#94a3b8;font-size:14px}
  .ag-destaque{outline:3px solid #fbbf24!important;outline-offset:4px;border-radius:16px;animation:agBrilho 1s ease-in-out 3}
  @keyframes agBrilho{50%{outline-color:transparent}}
  @media (max-width:600px){.ag-btn{right:12px;bottom:12px;padding:5px}.ag-btn .ag-txt{display:none}.ag-painel{right:8px;left:8px;width:auto;bottom:78px;max-height:78vh}.ag-balao{right:12px;bottom:76px}}
  @media print{.ag-btn,.ag-painel,.ag-balao{display:none!important}}
  `;
  const estilo = document.createElement("style");
  estilo.id = "eco-agentes-css";
  estilo.textContent = css;
  document.head.appendChild(estilo);

  /* ---------- elementos ---------- */
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "ag-btn";
  btn.setAttribute("aria-haspopup", "dialog");
  btn.setAttribute("aria-expanded", "false");
  const painel = document.createElement("div");
  painel.className = "ag-painel"; painel.setAttribute("role", "dialog");
  document.body.append(btn, painel);

  let chaveAtual = null, A = null, pilha = [], escolhaManual = false;

  function el(tag, cls, html){ const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function semTags(s){ return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }
  function normalizar(s){ return semTags(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function guardar(ch){ try { sessionStorage.setItem(CHAVE_SALVA, ch); } catch(e){} }
  function lido(){ try { return sessionStorage.getItem(CHAVE_SALVA); } catch(e){ return null; } }

  function montarBotao(){
    document.documentElement.style.setProperty("--ag-cor", A.cor);
    btn.innerHTML = `<span class="ag-pulse"></span><span class="ag-av" aria-hidden="true">${A.emoji}</span><span class="ag-txt">${A.nome}<small>Precisa de ajuda?</small></span>`;
    btn.setAttribute("aria-label", `Abrir ${A.nome}, ${A.papel}`);
    btn.title = `${A.nome} — ${A.papel}`;
  }

  function montarPainel(){
    painel.setAttribute("aria-label", `${A.nome}, ${A.papel}`);
    painel.innerHTML = "";
    const topo = el("div", "ag-topo", `<span class="ag-av" aria-hidden="true">${A.emoji}</span><div><b>${A.nome}</b><span>${A.papel}</span></div>`);
    const x = el("button", "ag-x", "×"); x.type = "button"; x.setAttribute("aria-label", "Fechar"); x.onclick = fechar;
    topo.appendChild(x);

    const troca = el("div", "ag-troca"); troca.setAttribute("role", "group"); troca.setAttribute("aria-label", "Trocar de assistente");
    ORDEM.forEach(ch => {
      const d = DADOS[ch];
      const c = el("button", "ag-chip", `<span aria-hidden="true">${d.emoji}</span>${d.papel.replace(/^assistente d[aoe]s? /, "").replace(/^guia da plataforma$/, "visitante")}`);
      c.type = "button"; c.style.setProperty("--chip-cor", d.cor);
      c.title = `${d.nome} — ${d.papel}`;
      c.setAttribute("aria-pressed", ch === chaveAtual ? "true" : "false");
      c.onclick = () => { escolhaManual = true; trocar(ch, true); };
      troca.appendChild(c);
    });

    const busca = el("div", "ag-busca");
    const inp = el("input"); inp.type = "search"; inp.placeholder = "Buscar: piloto, LGPD, busca ativa…"; inp.setAttribute("aria-label", "Buscar uma dúvida");
    inp.addEventListener("input", () => inp.value.trim() ? mostrarBusca(inp.value) : mostrarNivel());
    busca.appendChild(inp);
    const corpo = el("div", "ag-corpo"); corpo.id = "agCorpo";
    painel.append(topo, troca, busca, corpo);
  }

  function corpo(){ return painel.querySelector("#agCorpo"); }
  function trilha(){ return pilha.length ? `<div class="ag-trilha">Início › ${pilha.map(p => semTags(p.t)).join(" › ")}</div>` : ""; }

  function botaoOpcao(item){
    const b = el("button", "ag-op", item.t); b.type = "button";
    b.onclick = () => { pilha.push(item); mostrarNivel(); };
    return b;
  }

  function mostrarNivel(){
    const c = corpo(); c.innerHTML = "";
    const atual = pilha[pilha.length - 1];
    c.insertAdjacentHTML("beforeend", trilha());
    if (!atual){
      c.appendChild(el("div", "ag-msg", A.saudacao));
      A.perguntas.forEach(p => c.appendChild(botaoOpcao(p)));
      return;
    }
    if (atual.r) c.appendChild(el("div", "ag-msg", atual.r));
    if (atual.sub) atual.sub.forEach(p => c.appendChild(botaoOpcao(p)));
    const acoes = el("div", "ag-acoes");
    if (atual.pacote){
      const pk = el("button", "ag-acao ag-ir", "✅ Quero este pacote"); pk.type = "button";
      pk.onclick = () => { pilha = []; fechar(); if (window.registrarPacote) window.registrarPacote(atual.pacote); };
      acoes.appendChild(pk);
    } else if (atual.ir){
      const ir = el("button", "ag-acao ag-ir", "📍 Me leve até lá"); ir.type = "button";
      ir.onclick = () => levarAte(atual.ir);
      acoes.appendChild(ir);
    }
    if (atual.whats){
      const w = el("button", "ag-acao ag-ir", "💬 Abrir WhatsApp"); w.type = "button";
      w.onclick = () => window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(atual.whats)}`, "_blank", "noopener");
      acoes.appendChild(w);
    }
    const v = el("button", "ag-acao ag-voltar", "← Voltar"); v.type = "button"; v.onclick = () => { pilha.pop(); mostrarNivel(); };
    acoes.appendChild(v);
    if (pilha.length > 1){ const i = el("button", "ag-acao ag-voltar", "Início"); i.type = "button"; i.onclick = () => { pilha = []; mostrarNivel(); }; acoes.appendChild(i); }
    c.appendChild(acoes);
    c.scrollTop = 0;
  }

  function todasPerguntas(lista, caminho, saida){
    (lista || []).forEach(p => { const cam = [...caminho, p]; saida.push(cam); todasPerguntas(p.sub, cam, saida); });
    return saida;
  }
  function mostrarBusca(texto){
    const termos = normalizar(texto).split(" ").filter(t => t.length > 1);
    const c = corpo(); c.innerHTML = "";
    const vistos = new Set();
    const achados = todasPerguntas(A.perguntas, [], [])
      .filter(cam => { const p = cam[cam.length - 1]; if (vistos.has(p)) return false; vistos.add(p); return true; })
      .map(cam => { const p = cam[cam.length - 1]; const alvo = normalizar(p.t + " " + (p.r || "")); const tit = normalizar(p.t);
        let pts = 0; termos.forEach(t => { if (tit.includes(t)) pts += 3; else if (alvo.includes(t)) pts += 1; }); return {cam, pts}; })
      .filter(x => x.pts > 0).sort((a, b) => b.pts - a.pts).slice(0, 8);
    if (!achados.length){ c.appendChild(el("div", "ag-vazio", "Não encontrei essa dúvida com este assistente. Tente outra palavra ou troque de assistente nos botões acima.")); return; }
    c.appendChild(el("div", "ag-trilha", "Resultados da busca"));
    achados.forEach(({cam}) => {
      const p = cam[cam.length - 1];
      const b = el("button", "ag-op", p.t + (cam.length > 1 ? `<br><small style="color:#94a3b8;font-weight:500">${cam.slice(0, -1).map(x => semTags(x.t)).join(" › ")}</small>` : ""));
      b.type = "button"; b.onclick = () => { pilha = cam.slice(); painel.querySelector(".ag-busca input").value = ""; mostrarNivel(); };
      c.appendChild(b);
    });
  }

  /* ---------- "Me leve até lá" ---------- */
  function levarAte(ir){
    const alvo = ir.sel ? document.querySelector(ir.sel) : null;
    if (!alvo){
      const aviso = el("div", "ag-msg", "Não encontrei essa parte na página agora.");
      corpo().appendChild(aviso); aviso.scrollIntoView({block: "nearest"});
      return;
    }
    fechar();
    alvo.scrollIntoView({behavior: "smooth", block: alvo.offsetHeight > window.innerHeight * .8 ? "start" : "center"});
    alvo.classList.add("ag-destaque");
    setTimeout(() => alvo.classList.remove("ag-destaque"), 3600);
  }

  /* ---------- abrir / fechar ---------- */
  let balao = null;
  function tirarBalao(){ if (balao){ balao.remove(); balao = null; } }
  function abrir(){
    tirarBalao();
    painel.classList.add("aberto"); btn.setAttribute("aria-expanded", "true"); mostrarNivel();
    setTimeout(() => { const i = painel.querySelector(".ag-busca input"); if (i && window.innerWidth > 600) i.focus(); }, 50);
  }
  function fechar(){ painel.classList.remove("aberto"); btn.setAttribute("aria-expanded", "false"); }
  btn.onclick = () => painel.classList.contains("aberto") ? fechar() : abrir();
  document.addEventListener("keydown", e => { if (e.key === "Escape" && painel.classList.contains("aberto")) fechar(); });

  function trocar(ch, manterAberto){
    if (!DADOS[ch]) return;
    chaveAtual = ch; A = DADOS[ch]; pilha = [];
    guardar(ch);
    montarBotao(); montarPainel();
    if (manterAberto && painel.classList.contains("aberto")) mostrarNivel();
  }

  function mostrarBalao(texto){
    tirarBalao();
    balao = el("div", "ag-balao", texto);
    balao.onclick = abrir;
    document.body.appendChild(balao);
    setTimeout(tirarBalao, 7000);
  }

  /* Usado pelo diagnóstico: quando a pessoa diz de onde fala, o assistente certo assume. */
  window.EcoAgentes = {
    sugerir(ch){
      if (escolhaManual || ch === chaveAtual || !DADOS[ch]) return;
      trocar(ch, true);
      if (!painel.classList.contains("aberto")) mostrarBalao(`${A.emoji} Oi! Eu sou ${A.nome === "Jandaia" || A.nome === "Asa-Branca" ? "a" : "o"} ${A.nome}, ${A.papel}. Clique se precisar de ajuda.`);
    },
    abrir, trocar: (ch) => { escolhaManual = true; trocar(ch, true); }
  };

  const salvo = lido();
  if (salvo && DADOS[salvo]) escolhaManual = true;
  trocar(salvo && DADOS[salvo] ? salvo : ORDEM[0], false);
})();
