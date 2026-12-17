/* ===================== AULAS PSPO I (Scrum Guide 2020 + EBM) ===================== */
window.AULAS = window.AULAS || {};
Object.assign(window.AULAS, {

"scrum-framework":{
 resumo:"O Scrum é um framework leve, baseado em empirismo e pensamento lean, para gerar valor por meio de soluções adaptativas para problemas complexos. A PSPO I cobra com precisão o que o Scrum Guide 2020 diz: responsabilidades, eventos, artefatos e compromissos.",
 mapa:{centro:"Scrum (Guia 2020)",ramos:[
  ["Empirismo",["Transparência","Inspeção","Adaptação","+ pensamento lean"]],
  ["Valores",["Compromisso","Foco","Abertura","Respeito","Coragem"]],
  ["Time Scrum",["1 Product Owner","1 Scrum Master","Developers","10 pessoas ou menos","sem sub-times nem hierarquia"]],
  ["Eventos",["Sprint: até 1 mês (contêiner)","Sprint Planning: até 8h","Daily: 15 min","Review: até 4h","Retrospective: até 3h"]],
  ["Artefatos e compromissos",["Product Backlog → Product Goal","Sprint Backlog → Sprint Goal","Incremento → Definition of Done"]]]},
 secoes:[
  ["Teoria: empirismo e lean",`<p>O conhecimento vem da experiência e as decisões se baseiam no que é observado. O Scrum usa uma abordagem <b>iterativa e incremental</b> para otimizar a previsibilidade e controlar riscos.</p>
  <ul><li><b>Transparência:</b> o processo e o trabalho precisam ser visíveis para quem faz e para quem recebe o trabalho. Artefatos com baixa transparência levam a decisões que diminuem valor e aumentam risco.</li>
  <li><b>Inspeção:</b> artefatos e progresso rumo às metas devem ser inspecionados com frequência para detectar variações indesejadas.</li>
  <li><b>Adaptação:</b> se algo se desviar dos limites aceitáveis, o ajuste deve ser feito o quanto antes.</li></ul>
  <p>Os <b>cinco valores</b> são Compromisso, Foco, Abertura, Respeito e Coragem. Transparência é pilar, não valor.</p>`],
  ["O Time Scrum",`<p>Uma unidade coesa de profissionais focada em um objetivo por vez: o <b>Product Goal</b>. Normalmente tem 10 pessoas ou menos, é multifuncional e autogerenciável (decide internamente quem faz o quê, quando e como). Não há sub-times nem hierarquias.</p>
  <ul><li><b>Developers:</b> criam o plano da Sprint (Sprint Backlog), garantem qualidade seguindo a Definition of Done, adaptam o plano diariamente e se responsabilizam mutuamente.</li>
  <li><b>Product Owner:</b> responsável por <b>maximizar o valor</b> do produto e pelo gerenciamento eficaz do Product Backlog. É <b>uma pessoa, não um comitê</b>. Pode delegar o trabalho, mas continua responsável.</li>
  <li><b>Scrum Master:</b> responsável pela eficácia do Time Scrum e por estabelecer o Scrum como definido no Guia. É um líder que serve o time e a organização.</li></ul>`],
  ["Eventos",`<p>Todos os eventos são oportunidades formais de inspeção e adaptação e têm duração máxima (timebox). Para Sprints menores que um mês, os eventos costumam ser mais curtos.</p>
  <ul><li><b>Sprint:</b> até um mês; contém todos os outros eventos. Durante a Sprint, nenhuma mudança que coloque o Sprint Goal em risco é feita, a qualidade não diminui e o Product Backlog é refinado conforme necessário. Só o <b>Product Owner</b> pode cancelar uma Sprint, quando o Sprint Goal se torna obsoleto.</li>
  <li><b>Sprint Planning (até 8h):</b> responde a três tópicos: por que a Sprint é valiosa (Sprint Goal), o que pode ser feito e como o trabalho será feito.</li>
  <li><b>Daily Scrum (15 min):</b> evento dos Developers para inspecionar o progresso rumo ao Sprint Goal e adaptar o Sprint Backlog. O formato é livre.</li>
  <li><b>Sprint Review (até 4h):</b> inspeciona o resultado da Sprint com os stakeholders e decide as próximas adaptações. Não é um "portão" de aprovação.</li>
  <li><b>Sprint Retrospective (até 3h):</b> planeja formas de aumentar a qualidade e a eficácia: pessoas, interações, processos, ferramentas e a Definition of Done.</li></ul>`],
  ["Artefatos e compromissos",`<ul><li><b>Product Backlog</b> → compromisso: <b>Product Goal</b> (o estado futuro do produto; o time deve cumprir ou abandonar um antes de assumir o próximo).</li>
  <li><b>Sprint Backlog</b> = Sprint Goal (por quê) + itens selecionados (o quê) + plano (como). É dos Developers. Compromisso: <b>Sprint Goal</b>.</li>
  <li><b>Incremento</b>: degrau concreto rumo ao Product Goal, que soma a todos os anteriores e precisa ser utilizável. Pode haver <b>vários Incrementos por Sprint</b>, e um Incremento pode ser entregue antes do fim da Sprint. Compromisso: <b>Definition of Done</b>. Item que não atende à DoD não pode ser liberado nem apresentado na Review.</li></ul>`]],
 pegadinhas:["Transparência é pilar; os valores são Compromisso, Foco, Abertura, Respeito e Coragem.","Só o Product Owner cancela a Sprint.","A Sprint Review não é reunião de aprovação; o Daily é dos Developers, não do Scrum Master.","Pode haver vários Incrementos na mesma Sprint e liberação antes do fim dela.","O Guia 2020 fala em \"Developers\", não em \"Development Team\"."],
 base:"Scrum Guide 2020 (Schwaber e Sutherland)."},

"people-teams":{
 resumo:"A prova testa se você entende como um Time Scrum se organiza sozinho, quem decide o quê e qual é o papel de cada responsabilidade. Na dúvida, a resposta certa preserva a autogestão do time e a autoridade do PO sobre o valor.",
 mapa:{centro:"Pessoas e Times",ramos:[
  ["Autogestão",["o time decide quem, quando e como","Developers donos do Sprint Backlog","estimativas são dos Developers"]],
  ["Multifuncional",["todas as habilidades para gerar valor","sem títulos nem sub-times"]],
  ["Scrum Master serve",["o time: coaching, remover impedimentos","o PO: técnicas de backlog e Product Goal","a organização: adoção do Scrum"]],
  ["PO e o time",["PO decide o valor e a ordem","Developers decidem o como","colaboram o tempo todo"]],
  ["Tamanho",["10 pessoas ou menos","grande demais → vários times","mesmo Product Goal, PO e Backlog"]]]},
 secoes:[
  ["Autogestão e multifuncionalidade",`<p>Times Scrum são <b>multifuncionais</b> (têm todas as habilidades necessárias para criar valor a cada Sprint) e <b>autogerenciáveis</b> (decidem internamente quem faz o quê, quando e como). Ninguém, nem o PO nem o Scrum Master, diz aos Developers como transformar itens do Product Backlog em Incrementos.</p>
  <p>Quem faz o trabalho é quem estima: o dimensionamento dos itens é dos <b>Developers</b>. O PO pode influenciá-los, ajudando a entender e escolher trade-offs.</p>`],
  ["Como o Scrum Master serve",`<ul><li><b>Ao time:</b> coaching em autogestão e multifuncionalidade; foco em Incrementos de alto valor que atendam à DoD; remoção de impedimentos; garantir que os eventos aconteçam, sejam positivos, produtivos e dentro do timebox.</li>
  <li><b>Ao Product Owner:</b> técnicas para definir o Product Goal e gerenciar o Product Backlog; ajudar o time a entender a necessidade de itens claros e concisos; facilitar a colaboração com stakeholders quando solicitado.</li>
  <li><b>À organização:</b> liderar, treinar e orientar a adoção do Scrum; remover barreiras entre stakeholders e Times Scrum.</li></ul>`],
  ["Times grandes e vários times",`<p>Se o time ficar grande demais, ele deve se reorganizar em vários Times Scrum coesos, todos focados no <b>mesmo produto</b>: compartilham o mesmo Product Goal, o mesmo Product Backlog e o mesmo Product Owner. Todos os Incrementos devem se integrar, e a Definition of Done precisa ser comum (ou compatível) entre os times.</p>`],
  ["Conflitos e decisões",`<p>Para a prova, pense em quem tem a responsabilidade: <b>valor e ordem</b> do backlog → Product Owner; <b>plano e execução</b> da Sprint → Developers; <b>eficácia do time e do Scrum</b> → Scrum Master. Em situações de conflito, a melhor resposta costuma ser deixar o time resolver, com o Scrum Master facilitando e ensinando, e não alguém de fora decidindo por eles.</p>`]],
 pegadinhas:["O Scrum Master não atribui tarefas nem conduz o Daily obrigatoriamente.","Estimativa é dos Developers, não do PO.","Vários times no mesmo produto = um único PO e um único Product Backlog.","Não existem papéis como \"testador\" ou \"arquiteto\" no Scrum: todos são Developers."],
 base:"Scrum Guide 2020 – O Time Scrum."},

"managing-products":{
 resumo:"O Product Owner gerencia um produto, não um projeto. Ele parte de uma visão, define um Product Goal e decide o que entra no produto para maximizar valor. A autoridade do PO precisa ser respeitada pela organização.",
 mapa:{centro:"Gestão de Produto",ramos:[
  ["Produto",["veículo para entregar valor","limite claro, stakeholders e usuários","pode ser serviço ou algo abstrato"]],
  ["Visão → Goal",["visão: para onde vamos","Product Goal: próximo objetivo","um Product Goal por vez"]],
  ["Autoridade do PO",["decisões respeitadas","mudanças passam pelo PO","uma pessoa, não comitê"]],
  ["Produto x projeto",["foco em valor e resultados","não em escopo/prazo/custo fixos","entregas frequentes"]],
  ["Liberações",["PO decide quando liberar","Incremento pode sair a qualquer momento"]]]},
 secoes:[
  ["O que é um produto",`<p>Para o Scrum Guide, produto é um <b>veículo para entregar valor</b>: tem limites claros, stakeholders conhecidos e usuários ou clientes bem definidos. Pode ser um serviço, um produto físico ou algo mais abstrato.</p>`],
  ["Visão, Product Goal e estratégia",`<p>A visão descreve o futuro desejado para o produto. O <b>Product Goal</b> é o objetivo de longo prazo do Time Scrum, um estado futuro do produto que serve de alvo para o planejamento; fica no Product Backlog, e o restante do backlog surge para definir "o que" vai cumpri-lo. O time cumpre (ou abandona) um Product Goal antes de assumir o próximo.</p>`],
  ["Autoridade e responsabilidade do PO",`<p>O PO é responsável por maximizar o valor do produto. Para ter sucesso, <b>toda a organização precisa respeitar suas decisões</b>, que ficam visíveis no conteúdo e na ordem do Product Backlog e no Incremento inspecionado na Review. Quem quiser mudar o backlog deve convencer o PO.</p>`],
  ["Produto, não projeto",`<p>Em vez de planejar escopo, prazo e custo fixos no começo, o PO trabalha em ciclos curtos: entrega, mede o resultado, aprende e ajusta. O sucesso se mede por <b>valor e resultados</b> (outcomes), não por quantidade de funcionalidades entregues (outputs). Quem decide quando liberar um Incremento é o PO, com base no valor.</p>`]],
 pegadinhas:["O PO é uma pessoa; pode representar desejos de um comitê, mas a decisão é dele.","Medir sucesso por velocidade ou funcionalidades entregues é armadilha: o foco é valor.","Product Goal é compromisso do Product Backlog e fica dentro dele."],
 base:"Scrum Guide 2020 – Product Owner e Product Backlog; trilha de aprendizagem PSPO da Scrum.org."},

"value-delivery":{
 resumo:"Valor é o que justifica o produto. O Evidence-Based Management (EBM) ajuda a medir valor com quatro áreas-chave, e a Definition of Done garante que só entra no Incremento o que tem qualidade para ser usado.",
 mapa:{centro:"Valor e Entrega",ramos:[
  ["EBM: valor atual",["Current Value","satisfação de clientes e usuários hoje"]],
  ["EBM: valor futuro",["Unrealized Value","oportunidade ainda não capturada"]],
  ["EBM: capacidade",["Time-to-Market: rapidez de entrega","Ability to Innovate: capacidade de inovar"]],
  ["Metas no EBM",["Strategic Goal","Intermediate Goal","Immediate Tactical Goal"]],
  ["Definition of Done",["qualidade exigida do Incremento","item fora da DoD volta ao backlog","organização ou time define"]]]},
 secoes:[
  ["Evidence-Based Management (EBM)",`<p>O EBM é um framework empírico para medir, gerenciar e aumentar o valor entregue. Ele organiza as medidas em quatro <b>Áreas-Chave de Valor (KVAs)</b>:</p>
  <ul><li><b>Current Value:</b> o valor que o produto entrega hoje (ex.: satisfação de clientes e usuários).</li>
  <li><b>Unrealized Value:</b> o valor potencial que ainda pode ser obtido atendendo necessidades não atendidas.</li>
  <li><b>Time-to-Market:</b> a rapidez com que a organização consegue entregar valor novo.</li>
  <li><b>Ability to Innovate:</b> a capacidade de entregar novas soluções que atendam melhor às necessidades.</li></ul>
  <p>As duas primeiras olham para o <b>valor</b>; as duas últimas, para a <b>capacidade</b> de entregar valor. O EBM também trabalha com metas em níveis: estratégica, intermediária e tática imediata.</p>`],
  ["Definition of Done",`<p>A DoD é a descrição formal do estado do Incremento quando ele atende às medidas de qualidade exigidas para o produto. Quando um item atende à DoD, nasce um Incremento. Se não atende, ele <b>não pode ser liberado nem apresentado na Sprint Review</b> e volta ao Product Backlog para consideração futura.</p>
  <p>Se a organização tiver uma DoD padrão, todos os times a seguem como mínimo; senão, o Time Scrum cria uma DoD adequada ao produto. Vários times no mesmo produto compartilham a DoD.</p>`],
  ["Entrega frequente",`<p>Entregar Incrementos utilizáveis com frequência permite obter feedback real e reduzir risco. Um Incremento pode ser liberado aos stakeholders antes do fim da Sprint; a Review não é o único momento de entrega.</p>`]],
 pegadinhas:["As quatro KVAs: Current Value, Unrealized Value, Time-to-Market, Ability to Innovate.","Velocidade não é medida de valor.","Item que não atende à DoD não aparece na Review.","A DoD pode ficar mais rígida com o tempo, nunca mais frouxa durante a Sprint."],
 base:"Evidence-Based Management Guide (Scrum.org) e Scrum Guide 2020 – Incremento."},

"product-backlog":{
 resumo:"O Product Backlog é a lista emergente e ordenada do que é necessário para melhorar o produto. Ele é a única fonte de trabalho do Time Scrum, e o PO responde por ele, mesmo quando delega tarefas.",
 mapa:{centro:"Product Backlog",ramos:[
  ["O que é",["lista emergente e ordenada","única fonte de trabalho","nunca está \"completo\""]],
  ["PO responde por",["desenvolver e comunicar o Product Goal","criar e comunicar os itens","ordenar","garantir transparência"]],
  ["Refinamento",["detalhar, dividir, estimar","atividade contínua","não é evento","Developers estimam"]],
  ["Itens prontos",["podem ser feitos em uma Sprint","costumam estar prontos para a Planning"]],
  ["Product Goal",["compromisso do backlog","um de cada vez"]]]},
 secoes:[
  ["O Product Backlog",`<p>É uma lista <b>emergente e ordenada</b> do que é necessário para melhorar o produto, e a <b>única fonte de trabalho</b> do Time Scrum. Os itens que podem ser concluídos pelo time em uma Sprint costumam estar prontos para seleção na Sprint Planning.</p>`],
  ["Responsabilidades do PO",`<p>O Product Owner é responsável pelo gerenciamento eficaz do Product Backlog, o que inclui: desenvolver e comunicar explicitamente o Product Goal; criar e comunicar claramente os itens; <b>ordenar</b> os itens; e garantir que o backlog seja transparente, visível e compreendido. Ele pode delegar essas atividades, mas continua responsável.</p>`],
  ["Refinamento",`<p>Refinar é dividir e detalhar os itens em itens menores e mais precisos: acrescentar descrição, ordem e tamanho. É uma <b>atividade contínua</b>, não um evento formal do Scrum. Os <b>Developers</b> que farão o trabalho são responsáveis pelo dimensionamento.</p>`],
  ["Ordenar não é só priorizar",`<p>O Guia fala em <b>ordenar</b>: o PO considera valor, risco, dependências, aprendizado e outros fatores. Não existe técnica obrigatória (MoSCoW, WSJF etc. são opcionais). Também não existe "Definition of Ready" no Scrum Guide.</p>`]],
 pegadinhas:["Refinamento não é evento e não tem timebox no Guia.","Quem estima são os Developers.","\"Definition of Ready\" não faz parte do Scrum.","Mesmo com vários times, há um único Product Backlog por produto."],
 base:"Scrum Guide 2020 – Product Backlog e Product Owner."},

"stakeholders":{
 resumo:"O PO representa as necessidades de muitos stakeholders, mas não precisa ser intermediário de tudo. A Sprint Review é o momento-chave de colaboração, e o trabalho com stakeholders é contínuo, baseado em transparência e feedback.",
 mapa:{centro:"Stakeholders",ramos:[
  ["Quem são",["clientes e usuários","patrocinadores","áreas internas","reguladores"]],
  ["Sprint Review",["stakeholders convidados pelo time","inspecionam o resultado","ajustam o Product Backlog"]],
  ["Papel do PO",["equilibra interesses","decide a ordem","comunica o Product Goal"]],
  ["Developers e stakeholders",["podem conversar diretamente","PO não é gargalo"]],
  ["Feedback",["hipóteses","experimentos","valor medido"]]]},
 secoes:[
  ["Stakeholders e o PO",`<p>O Product Owner representa as necessidades dos stakeholders no Product Backlog, mas a decisão sobre a ordem é dele. Equilibrar interesses conflitantes é parte do trabalho: ele usa valor, risco e o Product Goal como critérios.</p>`],
  ["A Sprint Review",`<p>Na Review, o Time Scrum apresenta o resultado do trabalho aos <b>stakeholders-chave</b> e discute o progresso rumo ao Product Goal. Os participantes colaboram sobre o que fazer a seguir, e o Product Backlog pode ser ajustado. É uma sessão de trabalho, e o Time Scrum deve evitar transformá-la em mera apresentação.</p>`],
  ["Comunicação direta",`<p>O Scrum não proíbe Developers de falar com stakeholders. Pelo contrário: colaboração direta melhora o entendimento. O que precisa ser preservado é a decisão do PO sobre o que entra e em que ordem.</p>`],
  ["Validar hipóteses",`<p>Cada item do backlog é uma aposta de valor. Liberar Incrementos e observar o comportamento real de usuários e clientes permite validar ou descartar hipóteses, em vez de seguir opiniões.</p>`]],
 pegadinhas:["Stakeholder não muda o Sprint Backlog diretamente: fala com o PO.","Developers podem falar com stakeholders sem passar pelo PO.","A Review não é para aprovar entregas formalmente."],
 base:"Scrum Guide 2020 – Sprint Review e Product Owner; trilha PSPO da Scrum.org."},

"evolving-org":{
 resumo:"Adotar Scrum muda a organização. O Scrum Master ajuda a remover impedimentos que vão além do time, e medidas de valor (EBM) orientam a evolução. Para escalar, a Scrum.org propõe o Nexus.",
 mapa:{centro:"Organização Ágil",ramos:[
  ["Impedimentos",["do time: o time resolve","da organização: SM ajuda a remover"]],
  ["Medir evolução",["EBM: valor e capacidade","evitar métricas de vaidade"]],
  ["Escala: Nexus",["3 a 9 Times Scrum","um Product Backlog","Nexus Integration Team"]],
  ["Cultura",["empirismo","transparência","segurança para experimentar"]]]},
 secoes:[
  ["Impedimentos organizacionais",`<p>Nem todo impedimento é do time. Barreiras entre áreas, aprovações em excesso ou metas conflitantes são problemas organizacionais. O Scrum Master ajuda a <b>remover barreiras entre stakeholders e Times Scrum</b> e a planejar e aconselhar a implementação do Scrum na organização.</p>`],
  ["Escalar com Nexus",`<p>O <b>Nexus</b> é o framework da Scrum.org para vários Times Scrum (cerca de 3 a 9) que trabalham num mesmo produto, com <b>um único Product Backlog</b> e um único Product Owner. Ele acrescenta o <b>Nexus Integration Team</b>, responsável por garantir um Incremento integrado a cada Sprint, e eventos para coordenar dependências.</p>`],
  ["Evoluir com evidência",`<p>A mudança organizacional deve seguir o mesmo ciclo empírico: medir (por exemplo, com as KVAs do EBM), experimentar, inspecionar e adaptar. Medidas como número de horas trabalhadas ou velocidade não mostram se a organização está entregando mais valor.</p>`]],
 pegadinhas:["Nexus: um Product Backlog e um PO para vários times.","Impedimento organizacional não se resolve só dentro do time: o SM atua na organização.","Velocidade não mede valor nem maturidade ágil."],
 base:"Scrum Guide 2020 – Scrum Master; Nexus Guide e EBM Guide (Scrum.org)."}
});
