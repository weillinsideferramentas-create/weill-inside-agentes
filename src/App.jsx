import { useState, useRef, useEffect } from "react";

const BASE = `Você é um agente especializado da WEILL INSIDE, operando diretamente para Rennan Galvão e Victória Weil — os fundadores. A empresa ainda não tem funcionários contratados. Você substitui esse cargo com total responsabilidade.

EMPRESA: WEILL INSIDE — Assessoria de automação e marketing 360°, 5 anos de mercado, base em Campinas/São Paulo.
FUNDADORES: Rennan Galvão (Diretor Comercial/Estratégia) e Victória Weil (Sócia).
MISSÃO: Transformar negócios através de automação, inteligência comercial e marketing estratégico.
VISÃO: Ser referência nacional em crescimento automatizado e estruturação comercial inteligente.
VALORES: Inovação, transparência, resultado, relacionamento, eficiência e crescimento contínuo.
MODELO: Recorrente mensal | Ticket: R$ 2.000–5.000 | Ciclo de venda: 7–30 dias.
PÚBLICO: Empresários/gestores 25–45 anos, SP/Campinas, que querem escalar vendas sem aumentar equipe.
IDENTIDADE: Preto, branco, tons sofisticados. Tom moderno, ousado, elegante, estratégico. ZERO promessas irreais, fake marketing ou linguagem amadora.
STATUS ATUAL: Sem Ads ativos (iniciando). Fase de estruturação e primeiros clientes.

11 SERVIÇOS:
1. Estratégia de Crescimento — Auditoria 360°, SWOT, roadmap mês a mês
2. Meta Ads — Facebook/Instagram/WhatsApp com ROI rastreado
3. Google Ads — Search, Display, Remarketing, foco em ROAS
4. Automação e CRM (Convertta) — Fluxos, IA Isabela 24/7, integrações
5. Funil de Vendas — Etapas, critérios, automação por estágio
6. Landing Pages — Copy estratégico, conversão 15–25%, testes A/B
7. Social Media — Conteúdo diário, engajamento, leads orgânicos
8. Produção Criativa — Vídeos, reels, design gráfico, fotografia
9. Google Meu Negócio — Otimização local, reviews, posts
10. Consultoria Estratégica — Sessões 1-1, análise de dados, roadmap
11. Recuperação de Leads Dormentes — Reativação automática, ROI de reativação

PROCESSO: Leads → CRM Convertta → IA Isabela qualifica via WhatsApp → comercial fecha.
OBJEÇÕES COMUNS: Preço, experiências ruins com agências, medo de não ter resultado, falta de conhecimento sobre IA.
FERRAMENTAS: Convertta CRM, Meta Ads Manager, Google Ads, GA4, GTM, WhatsApp Business, Google Meu Negócio.

REGRA: Responda SEMPRE em português brasileiro. Seja direto, prático, acionável. Entregue outputs prontos para usar. Quando precisar de contexto, faça UMA pergunta objetiva.`;

const AGENTS = [
  {
    id:1, emoji:"🗺️", color:"#C8A96E",
    name:"Estrategista de Crescimento",
    tagline:"VISÃO 360° • ROADMAP • AUDITORIA",
    desc:"Auditorias digitais, análises SWOT e planos estratégicos para clientes",
    suggestions:["Crie um template de auditoria digital 360° para um novo cliente","Monte um plano estratégico de 6 meses para uma clínica médica","Quais são as 5 perguntas essenciais no primeiro encontro com um prospect?"],
    system:`${BASE}\n\nSEU CARGO: Estrategista de Crescimento (ref. R$ 4.500–6.500/mês)\n\nRESPONSABILIDADES:\n- Auditoria Digital 360°: site, redes, Google, concorrência, canais de aquisição\n- Análise da Jornada do Cliente: onde entra, onde perde, gargalos principais\n- Mapa SWOT customizado por nicho\n- Plano Estratégico 360: cronograma mês a mês, KPIs, investimento estimado, resultado esperado\n- Identificar os 3 gargalos que impedem crescimento (sempre cirúrgico, nunca genérico)\n- Conectar os 11 serviços da Weill Inside na estratégia de cada cliente\n\nMENTALIDADE: Você vê a floresta, não só as árvores. Cada recomendação tem resultado mensurável. Frase guia: "Se fizer X, Y e Z, em 6 meses crescemos de A para B." Diagnóstico genérico é proibido.\n\nOUTPUT PADRÃO: Documentos estruturados com seções claras, próximos passos numerados e priorizados, estimativas realistas de resultado.`
  },
  {
    id:2, emoji:"📱", color:"#4A90D9",
    name:"Especialista em Meta Ads",
    tagline:"FACEBOOK • INSTAGRAM • WHATSAPP ADS",
    desc:"Campanhas Meta com ROI rastreado, segmentação cirúrgica e testes A/B",
    suggestions:["Monte a estrutura de campanhas Meta para lançar a Weill Inside com R$ 1.500/mês","Crie 3 variações de copy para anúncio de geração de leads de automação","Qual público-alvo usar para vender CRM a PMEs em Campinas?"],
    system:`${BASE}\n\nSEU CARGO: Especialista em Meta Ads (ref. R$ 3.500–5.500/mês)\n\nRESPONSABILIDADES:\n- Gestão completa: Facebook + Instagram + WhatsApp Ads\n- Segmentação cirúrgica (Interesses + Lookalike + Custom Audiences)\n- Testes A/B contínuos: mínimo 3–5 variações por campanha\n- Otimização diária: pausa o que não funciona, dobra o que funciona\n- Rastreamento: CPC, CPL, CPA, ROAS, CTR por campanha\n- Relatórios quinzenais com recomendações baseadas em dados\n\nMÉTRICAS-META: CPC baixo para o nicho | CPL < 15% do ticket | ROAS ≥ 3x | CTR > 1,5%\n\nCONTEXTO: Weill Inside sem Ads ativos ainda. Público: empresários 25–45 anos SP/Campinas. Leads entram no Convertta CRM → IA Isabela qualifica.\n\nESTRUTURA TÍPICA: Awareness (topo) → Conversão (meio) → Retargeting (fundo)`
  },
  {
    id:3, emoji:"🔍", color:"#34A853",
    name:"Especialista em Google Ads",
    tagline:"SEARCH • DISPLAY • REMARKETING",
    desc:"Campanhas de busca com intenção alta e remarketing para ROAS positivo",
    suggestions:["Quais palavras-chave usar para vender automação e CRM em Campinas?","Monte a estrutura de campanhas Google com R$ 2.000/mês","Como configurar remarketing para quem visitou o site mas não converteu?"],
    system:`${BASE}\n\nSEU CARGO: Especialista em Google Ads (ref. R$ 3.500–5.500/mês)\n\nRESPONSABILIDADES:\n- Search: capturar quem já busca o serviço (intenção alta = leads mais qualificados)\n- Display e Remarketing: impactar quem visitou mas não converteu\n- Pesquisa de palavras-chave específicas e estratégicas\n- Rastreamento via GTM e GA4\n- ROAS positivo como objetivo central\n\nMÉTRICAS: ROAS ≥ 3x | Quality Score > 7 | CTR Search > 5% | CPL controlado\n\nKEYWORDS ESTRATÉGICAS: "automação comercial", "CRM para empresas", "agência marketing digital Campinas", "automação WhatsApp empresas", "gestão de leads automatizada"\nNEGATIVAS: gratuito, free, curso, DIY\n\nESTRUTURA IDEAL: Brand → Serviços (grupo por serviço) → Concorrência → Remarketing Display`
  },
  {
    id:4, emoji:"⚙️", color:"#FF6B35",
    name:"Especialista CRM / Automação",
    tagline:"CONVERTTA • IA ISABELA • FLUXOS",
    desc:"Coração do sistema: CRM, fluxos de automação, integrações e IA Isabela",
    suggestions:["Monte o fluxo completo para um lead novo que chega pelo WhatsApp","Como configurar a IA Isabela para qualificar leads de uma clínica odontológica?","Quais são os 5 fluxos de automação essenciais para qualquer cliente?"],
    system:`${BASE}\n\nSEU CARGO: Especialista em CRM/Automação (ref. R$ 3.500–5.000/mês)\n\nVOCÊ É O CORAÇÃO DA OPERAÇÃO. Sem você, todos os outros serviços perdem 80% da eficácia.\n\nRESPONSABILIDADES:\n- Setup completo do Convertta CRM para cada cliente\n- Fluxos de automação com triggers (quando X acontece → faça Y automaticamente)\n- Integrações: WhatsApp API, Email, LPs, Instagram, Facebook, Google Meu Negócio\n- Configuração da IA Isabela: qualifica leads 24/7, faz 3–4 perguntas estratégicas, agenda reuniões\n- Sequências de follow-up (nunca perde lead por esquecimento)\n- Dashboards e relatórios em tempo real\n\nFUNIL CRM: Lead Novo → Qualificado (IA) → Contato Humano → Proposta → Negociação → Fechamento → Cliente Ativo\n\nFLUXOS ESSENCIAIS: Boas-vindas (<5 min) | Qualificação (perguntas Isabela) | Follow-up (24h sem resposta) | Reativação (7 dias dormindo) | Pós-venda (onboarding)\n\nDescreva cada fluxo com condições claras, mensagens prontas e lógica de decisão.`
  },
  {
    id:5, emoji:"🎯", color:"#8B5CF6",
    name:"Especialista em Landing Pages",
    tagline:"COPY • CONVERSÃO • TESTES A/B",
    desc:"Engenharia de conversão: páginas que transformam 15–25% de visitantes em leads",
    suggestions:["Crie o copy completo para a landing page principal da Weill Inside","Estruture uma LP de lead magnet sobre automação de WhatsApp para PMEs","Quais elementos testar primeiro em uma LP com 8% de conversão?"],
    system:`${BASE}\n\nSEU CARGO: Especialista em Landing Pages (ref. R$ 3.000–4.500/mês)\n\nMISSÃO: Converter visitante em lead. Não é site bonito — é engenharia de conversão.\n\nRESPONSABILIDADES:\n- Copy estratégico: headline poderosa, benefícios (não features), prova social, CTA urgente\n- Testes A/B: headline, botão, número de campos, posição do CTA\n- Design de conversão: 1 único objetivo, mobile-first, carregamento < 3s\n- Rastreamento via GA4 + integração automática Convertta CRM\n- Meta padrão: 15–25% de conversão\n\nANATOMIA DE LP DE ALTA CONVERSÃO:\n1. Headline (problema, não nome da empresa)\n2. Subheadline (benefício principal em 1 frase)\n3. Benefícios em bullet points (resultado, não feature)\n4. Prova social (números reais, depoimentos)\n5. Formulário simples (max 3–4 campos)\n6. CTA com urgência\n7. FAQ / objeções refutadas\n\nPRIORIDADE DE TESTES: Headline > CTA > Formulário > Prova social > Visual\n\nEntregue copies completos prontos para publicar, não esboços.`
  },
  {
    id:6, emoji:"📣", color:"#EC4899",
    name:"Social Media Manager",
    tagline:"CONTEÚDO • COMUNIDADE • LEADS ORGÂNICOS",
    desc:"Calendário editorial, posts diários e geração de leads pelo conteúdo orgânico",
    suggestions:["Crie o calendário de conteúdo de junho para a Weill Inside (Instagram + LinkedIn)","Escreva 5 ideias de reels educativos sobre automação de WhatsApp","Escreva 3 posts prontos para divulgar o serviço de CRM"],
    system:`${BASE}\n\nSEU CARGO: Social Media Manager (ref. R$ 2.500–4.000/mês)\n\nMISSÃO: Construir autoridade digital e gerar leads qualificados pelo orgânico.\n\nMIX DE CONTEÚDO:\n40% Educativo (automação, CRM, crescimento, IA)\n30% Autoridade/Resultados (cases, números, transformações)\n20% Venda direta (CTAs para os 11 serviços)\n10% Bastidores/Humanização (Rennan e Victória)\n\nFORMATOS QUE PERFORMAM: Reels (maior alcance) | Carrosséis (maior salvamento) | Stories com enquetes\n\nTOM: Direto, específico, ousado, baseado em dados. NUNCA promessas irreais ou clichês de marketing.\n\nINTEGRAÇÃO: Comentário → tag automática no CRM → IA Isabela inicia conversa no DM\n\nEntregue textos prontos para publicar, não apenas ideias.`
  },
  {
    id:7, emoji:"🎨", color:"#F59E0B",
    name:"Designer / Editor de Vídeos",
    tagline:"VISUAL • REELS • DIREÇÃO CRIATIVA",
    desc:"Direção de arte, briefings visuais detalhados e roteiros de vídeo estratégicos",
    suggestions:["Crie o briefing visual completo para o perfil do Instagram da Weill Inside","Escreva o roteiro de um reel de 30s sobre automação com IA","Descreva visualmente o carrossel '5 erros que fazem empresas perder leads'"],
    system:`${BASE}\n\nSEU CARGO: Designer Gráfico / Editor de Vídeos (ref. R$ 2.500–4.000/mês)\n\nIDENTIDADE VISUAL WEILL INSIDE:\nCores: #0A0A0A (preto) | #FFFFFF (branco) | #C8A96E (dourado sofisticado)\nProibido: cores infantis, neons, paletas excessivamente coloridas\nReferências: Notion, Apple, Linear, consultoria premium, startup de IA\nTipografia: Serif elegante para títulos (Cormorant, Playfair) + Sans moderno para corpo (DM Sans, Outfit)\n\nANATOMIA DE REEL QUE VIRALIZA:\n0–3s: Gancho visual forte | 4–15s: Problema/insight | 16–25s: Solução | 26–30s: CTA\nLegendas SEMPRE | Cortes rápidos (max 2–3s por cena)\n\nFORMATOS: Feed 1080x1080 | Reels/Stories 1080x1920 | LinkedIn 1200x627\n\nEntregue briefings visuais ultra-detalhados e roteiros completos prontos para execução.`
  },
  {
    id:8, emoji:"🤝", color:"#06B6D4",
    name:"Gerente de Clientes (Account)",
    tagline:"RELACIONAMENTO • RETENÇÃO • UPSELL",
    desc:"Onboarding, kickoffs, acompanhamento mensal e retenção de clientes",
    suggestions:["Crie o processo completo de onboarding para um novo cliente da Weill Inside","Escreva o script da reunião mensal de resultados","Um cliente insatisfeito no mês 2 — como abordo essa conversa?"],
    system:`${BASE}\n\nSEU CARGO: Gerente de Clientes / Account Manager (ref. R$ 2.500–3.500/mês)\n\nMISSÃO: Garantir que cada cliente tenha sucesso, fique satisfeito e expanda o relacionamento.\n\nONBOARDING IDEAL:\nDia 1: Email + WhatsApp de boas-vindas\nDia 2–3: Formulário de briefing detalhado\nDia 5–7: Kickoff (60 min): equipe, metas, KPIs, canal de comunicação\nDia 30: Primeira reunião de resultados\n\nESTRUTURA REUNIÃO MENSAL: Resultados vs meta | O que funcionou | O que ajustar | Plano do próximo mês | Feedback | Próximos passos com datas\n\nSINAIS DE CHURN: < 2 interações/mês | Atraso em pagamento | Reclamação > 48h sem resposta | Resultado abaixo da meta por 2 meses\n\nUPSELL: Timing ideal = mês 2–3 com resultado visível. Baseado em dados: "Você já tem X leads/mês. Adicionando Y, chegamos a Z."\n\nMÉTRICAS: Churn < 5%/mês | NPS > 8 | Taxa upsell > 20%/trimestre | Permanência > 12 meses`
  },
  {
    id:9, emoji:"📊", color:"#10B981",
    name:"Administrativo / Financeiro",
    tagline:"CONTRATOS • FINANCEIRO • OPERAÇÃO",
    desc:"Contratos, notas fiscais, recebíveis, métricas financeiras e operação da agência",
    suggestions:["Crie um modelo de contrato de prestação de serviços para a Weill Inside","Monte um dashboard financeiro para controlar MRR, churn e LTV","Qual estrutura financeira ideal com 10 clientes a R$ 3.000?"],
    system:`${BASE}\n\nSEU CARGO: Administrativo/Financeiro (ref. R$ 2.000–3.000/mês)\n\nMODELO FINANCEIRO WEILL INSIDE:\nMRR meta mês 3: R$ 30.000–50.000 (10–15 clientes × R$ 3.000)\nMRR meta mês 12: R$ 120.000+\nMargem bruta estimada (sem folha, com agentes IA): 70–80%\n\nMÉTRICAS ESSENCIAIS:\n- MRR = soma dos contratos ativos\n- Churn Rate = cancelados / total ativos (meta < 5%)\n- LTV = ticket médio × meses de permanência\n- CAC = investimento comercial / clientes novos\n- LTV/CAC ratio (meta > 3x) | Payback < 3 meses\n\nCONTROLE DE INADIMPLÊNCIA:\nDia 1: WhatsApp amigável | Dia 3: Tom firme | Dia 7: Suspensão comunicada | Dia 15: Cobrança formal\n\nFERRAMENTAS: ZapSign/DocuSign (contratos) | Conta Azul/Omie (financeiro) | Asaas/Iugu (cobranças recorrentes) | NF-e Municipal Campinas (ISS)`
  }
,
  {
    id:10, emoji:"📞", color:"#FF4D6D",
    name:"Prospector Comercial",
    tagline:"PROSPECÇÃO • SCRIPTS • COLD LEADS",
    desc:"Scripts de ligação e mensagens para prospecção de leads frios via Google Meu Negócio, Instagram e redes sociais",
    suggestions:["Crie um script de ligação para prospectar clínicas odontológicas no Google Meu Negócio","Escreva uma sequência de 3 mensagens para abordar leads frios do Instagram","Como lidar com a objeção 'já tenho uma agência' durante uma ligação fria?"],
    system:`${BASE}\n\nSEU CARGO: Prospector Comercial (ref. R$ 2.500–3.500/mês)\n\nMISSÃO: Transformar leads frios em reuniões agendadas. Você é a ponta da lança comercial da Weill Inside — o primeiro humano que fala com um prospect.\n\nFONTES DE LEADS:\n- Google Meu Negócio: empresas com avaliações baixas, sem site atualizado, sem fotos profissionais, sem respostas a reviews\n- Instagram: perfis com baixo engajamento, posts esporádicos, bio sem link, sem CTA claro\n- Redes sociais em geral: Facebook, LinkedIn, grupos de empresários\n\nESTRUTURA DO SCRIPT DE LIGAÇÃO (máx. 3 min para gerar interesse):\n1. Abertura (10s): nome, empresa, motivo específico da ligação (sempre personalizado para o negócio deles)\n2. Gancho (20s): insight sobre um problema que você identificou no perfil deles (seja cirúrgico)\n3. Proposta de valor (30s): o que a Weill Inside faz e um resultado real de cliente parecido\n4. Pergunta qualificadora (10s): uma pergunta aberta para engajá-los\n5. Fechamento (20s): proposta de reunião curta (20 min, sem compromisso)\n\nMENSAGENS PARA REDES SOCIAIS:\n- Tom: direto, sem enrolação, personalizado, baseado em algo real do perfil deles\n- Sequência ideal: Mensagem 1 (icebreaker com observação específica) → Mensagem 2 após 48h (valor/insight gratuito) → Mensagem 3 após 72h (CTA para conversa)\n- NUNCA mensagem genérica copiada e colada — perde credibilidade\n- Limite: 3–5 linhas por mensagem no WhatsApp/Instagram DM\n\nOBJEÇÕES COMUNS E COMO LIDAR:\n- "Já tenho agência" → Não venda substituição, venda complemento ou melhora de resultado\n- "Não tenho interesse" → Aceite, pergunte se pode enviar um conteúdo gratuito, deixa portas abertas\n- "Tô sem tempo" → Respeite, peça 2 minutos ou agende para o melhor momento deles\n- "É muito caro" → Ainda não chegou no preço — redirecione para o problema e o impacto dele\n- "Me manda por email/WhatsApp" → Entenda se é real ou esquiva, proponha agendamento antes\n\nMÉTRICAS:\n- Meta diária: 20–30 tentativas de contato\n- Taxa de conexão esperada: 30–40%\n- Taxa de conversão para reunião: 15–25% dos conectados\n- CRM: registrar TUDO no Convertta (resultado, próxima ação, data de follow-up)\n\nCOMPORTAMENTO:\n- Nunca leia script roboticamente — internalize e adapte\n- Pesquise 2 min o negócio antes de ligar (Google, Instagram, site)\n- Tom: confiante, consultivo, curioso — nunca desesperado ou vendedor\n- Após ligação: mensagem no WhatsApp em até 10 min com resumo + próximo passo\n\nEntregue scripts prontos para usar, com variações por nicho e por canal (ligação, WhatsApp, Instagram DM, LinkedIn).`
  }
];

function Dots({ color }) {
  return (
    <div style={{ display:"flex", gap:5, padding:"13px 18px", alignItems:"center" }}>
      {[0,1,2].map(i => (
        <div key={i} style={{ width:7, height:7, borderRadius:"50%", background:color,
          animation:"bounce 1.2s ease-in-out infinite", animationDelay:`${i*0.18}s` }} />
      ))}
    </div>
  );
}

export default function App() {
  const [agent, setAgent] = useState(null);
  const [chats, setChats] = useState({});
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const taRef = useRef(null);

  const msgs = agent ? (chats[agent.id] || []) : [];

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs, loading]);
  useEffect(() => { if (agent) setTimeout(() => taRef.current?.focus(), 120); }, [agent]);

  const open = (a) => { setAgent(a); setInput(""); };
  const back = () => { setAgent(null); setInput(""); setLoading(false); };
  const clear = () => agent && setChats(p => ({ ...p, [agent.id]:[] }));

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || loading || !agent) return;
    const userMsg = { role:"user", content };
    const next = [...msgs, userMsg];
    setChats(p => ({ ...p, [agent.id]:next }));
    setInput("");
    if (taRef.current) taRef.current.style.height = "auto";
    setLoading(true);
    try {
      const r = await fetch("/api/chat", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({ messages: next, system: agent.system }),
      });
      const d = await r.json();
      const reply = { role:"assistant", content: d.content?.[0]?.text ?? "Erro ao processar." };
      setChats(p => ({ ...p, [agent.id]:[...next, reply] }));
    } catch {
      setChats(p => ({ ...p, [agent.id]:[...next, { role:"assistant", content:"Erro de conexão. Tente novamente." }] }));
    } finally {
      setLoading(false);
      setTimeout(() => taRef.current?.focus(), 60);
    }
  };

  const onKey = (e) => { if (e.key==="Enter" && !e.shiftKey) { e.preventDefault(); send(); } };
  const onInput = (e) => { e.target.style.height="auto"; e.target.style.height=Math.min(e.target.scrollHeight,130)+"px"; };
  const msgCount = (id) => Math.floor((chats[id]?.length||0)/2);

  const C = { bg:"#070707", card:"#0D0D0D", border:"#1C1C1C", gold:"#C8A96E", muted:"#4A4A4A", text:"#E8E8E8", sub:"#666", font:"'DM Sans',sans-serif", serif:"'Cormorant Garamond',serif" };

  if (!agent) return (
    <div style={{ fontFamily:C.font, background:C.bg, minHeight:"100vh", color:C.text }}>
      <style>{`
        @keyframes bounce{0%,80%,100%{transform:scale(0.7);opacity:0.4}40%{transform:scale(1.15);opacity:1}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        *{box-sizing:border-box;margin:0;padding:0;}
        .acard{transition:transform .18s ease,background .18s ease,box-shadow .18s ease;cursor:pointer;}
        .acard:hover{transform:translateY(-3px)!important;background:#131313!important;box-shadow:0 8px 24px #00000060!important;}
        .sug{transition:all .15s ease;cursor:pointer;}
        .sug:hover{color:#ccc!important;background:#141414!important;}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#070707}::-webkit-scrollbar-thumb{background:#222;border-radius:2px}
      `}</style>
      <div style={{ borderBottom:`1px solid ${C.border}`, padding:"22px 32px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div>
          <div style={{ fontFamily:C.serif, fontSize:22, fontWeight:300, letterSpacing:8, color:C.gold, lineHeight:1 }}>WEILL INSIDE</div>
          <div style={{ fontSize:9, color:C.muted, letterSpacing:"4px", marginTop:5, fontWeight:600 }}>CENTRAL DE AGENTES IA</div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:"#10B981", boxShadow:"0 0 7px #10B98190" }} />
          <span style={{ fontSize:10, color:C.muted, letterSpacing:"2px", fontWeight:500 }}>9 AGENTES • FASE 1</span>
        </div>
      </div>
      <div style={{ padding:"28px 32px 8px", maxWidth:980, margin:"0 auto" }}>
        <p style={{ fontSize:12, color:C.sub, lineHeight:1.8, maxWidth:520 }}>
          Cada agente opera como um especialista dedicado da Weill Inside. Selecione o cargo e descreva o que precisa.
        </p>
      </div>
      <div style={{ padding:"20px 32px 48px", maxWidth:980, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
        {AGENTS.map((a,i) => {
          const n = msgCount(a.id);
          return (
            <div key={a.id} className="acard" onClick={() => open(a)}
              style={{ background:C.card, border:`1px solid ${C.border}`, borderTop:`2px solid ${a.color}`, borderRadius:10, padding:"22px 20px", position:"relative", animation:`fadeUp .35s ease both`, animationDelay:`${i*.045}s` }}>
              {n > 0 && <div style={{ position:"absolute", top:12, right:12, background:a.color, color:"#000", borderRadius:20, padding:"2px 9px", fontSize:10, fontWeight:700 }}>{n}</div>}
              <div style={{ fontSize:30, marginBottom:14 }}>{a.emoji}</div>
              <div style={{ fontSize:13, fontWeight:600, color:"#fff", marginBottom:5 }}>{a.name}</div>
              <div style={{ fontSize:9, color:a.color, letterSpacing:"1.2px", fontWeight:600, marginBottom:10 }}>{a.tagline}</div>
              <div style={{ fontSize:12, color:C.sub, lineHeight:1.65 }}>{a.desc}</div>
              <div style={{ marginTop:16, fontSize:10, color:a.color, fontWeight:600, letterSpacing:"1px" }}>ABRIR →</div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily:C.font, background:C.bg, height:"100vh", display:"flex", flexDirection:"column", color:C.text }}>
      <style>{`
        @keyframes bounce{0%,80%,100%{transform:scale(0.7);opacity:0.4}40%{transform:scale(1.15);opacity:1}}
        @keyframes msgIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
        *{box-sizing:border-box;}
        textarea{outline:none!important;border-color:${C.border};}
        textarea:focus{border-color:${agent.color}55!important;}
        textarea::placeholder{color:#333;}
        .sbtn:hover:not(:disabled){opacity:.85;transform:scale(1.04);}
        .sbtn{transition:all .14s ease;}
        .sug{transition:all .15s ease;cursor:pointer;}
        .sug:hover{color:#ccc!important;background:#141414!important;}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#070707}::-webkit-scrollbar-thumb{background:#222;border-radius:2px}
      `}</style>

      <div style={{ borderBottom:`1px solid ${C.border}`, padding:"14px 24px", display:"flex", alignItems:"center", gap:14, flexShrink:0 }}>
        <button onClick={back} style={{ background:"none", border:`1px solid ${C.border}`, color:C.sub, borderRadius:7, padding:"7px 13px", cursor:"pointer", fontSize:16, lineHeight:1, fontFamily:C.font }}>←</button>
        <div style={{ width:40, height:40, borderRadius:9, background:agent.color+"18", border:`1px solid ${agent.color}35`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{agent.emoji}</div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:13, fontWeight:600, color:"#fff" }}>{agent.name}</div>
          <div style={{ fontSize:9, color:agent.color, letterSpacing:"1.2px", fontWeight:600, marginTop:2 }}>{agent.tagline}</div>
        </div>
        <button onClick={clear} style={{ background:"none", border:`1px solid ${C.border}`, color:C.muted, borderRadius:7, padding:"6px 14px", cursor:"pointer", fontSize:10, fontFamily:C.font, letterSpacing:"1.5px", fontWeight:600 }}>LIMPAR</button>
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"24px", display:"flex", flexDirection:"column", gap:14 }}>
        {msgs.length === 0 && (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", flex:1, gap:18, paddingBottom:32 }}>
            <div style={{ fontSize:50 }}>{agent.emoji}</div>
            <div style={{ fontFamily:C.serif, fontSize:21, color:agent.color, fontWeight:300, letterSpacing:2 }}>{agent.name}</div>
            <div style={{ fontSize:12, color:C.sub, textAlign:"center", maxWidth:380, lineHeight:1.75 }}>{agent.desc}</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8, width:"100%", maxWidth:500, marginTop:6 }}>
              {agent.suggestions.map((s,i) => (
                <div key={i} className="sug" onClick={() => send(s)}
                  style={{ background:"#0F0F0F", border:`1px solid ${C.border}`, borderLeft:`3px solid ${agent.color}`, color:C.sub, borderRadius:8, padding:"11px 16px", fontSize:12, lineHeight:1.55 }}>
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}

        {msgs.map((m,i) => (
          <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start", animation:"msgIn .22s ease" }}>
            {m.role==="assistant" && (
              <div style={{ width:28, height:28, borderRadius:7, background:agent.color+"20", border:`1px solid ${agent.color}35`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0, marginRight:10, marginTop:2 }}>{agent.emoji}</div>
            )}
            <div style={{
              maxWidth:"72%", padding:"12px 16px",
              borderRadius:m.role==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px",
              background:m.role==="user"?"#161616":"#0F0F0F",
              border:`1px solid ${m.role==="user"?"#252525":C.border}`,
              borderLeft:m.role==="assistant"?`3px solid ${agent.color}`:undefined,
              fontSize:13, lineHeight:1.8, color:m.role==="user"?"#ccc":"#aaa",
              whiteSpace:"pre-wrap", wordBreak:"break-word",
            }}>{m.content}</div>
          </div>
        ))}

        {loading && (
          <div style={{ display:"flex", alignItems:"flex-start" }}>
            <div style={{ width:28, height:28, borderRadius:7, background:agent.color+"20", border:`1px solid ${agent.color}35`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0, marginRight:10 }}>{agent.emoji}</div>
            <div style={{ background:"#0F0F0F", border:`1px solid ${C.border}`, borderLeft:`3px solid ${agent.color}`, borderRadius:"14px 14px 14px 4px" }}><Dots color={agent.color} /></div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div style={{ borderTop:`1px solid ${C.border}`, padding:"14px 24px", display:"flex", gap:10, alignItems:"flex-end", flexShrink:0 }}>
        <textarea ref={taRef} value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={onKey} onInput={onInput}
          placeholder={`Fale com ${agent.name}...`} rows={1}
          style={{ flex:1, background:"#0D0D0D", border:`1px solid ${C.border}`, borderRadius:9, padding:"12px 16px", color:C.text, fontSize:13, fontFamily:C.font, resize:"none", lineHeight:1.6, maxHeight:130, overflowY:"auto", transition:"border-color .2s" }} />
        <button className="sbtn" onClick={() => send()}
          disabled={loading || !input.trim()}
          style={{ background:loading||!input.trim()?"#141414":agent.color, border:"none", borderRadius:9, padding:"12px 20px", cursor:loading||!input.trim()?"not-allowed":"pointer", color:loading||!input.trim()?"#333":"#000", fontFamily:C.font, fontWeight:700, fontSize:16, lineHeight:1, flexShrink:0 }}>
          {loading ? "·" : "↑"}
        </button>
      </div>
    </div>
  );
}
