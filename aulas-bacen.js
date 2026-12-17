/* ===================== AULAS BACEN (Auditor e Técnico) ===================== */
window.AULAS = window.AULAS || {};
(function(A){
const pick=(id,keep)=>A[id]?A[id].secoes.filter(([h])=>keep.includes(h)):[];
Object.assign(A,{

"bc-port":{
 resumo:"No Bacen, Português pesa muito em Conhecimentos Básicos. As bancas (Cebraspe nas últimas provas, FGV na próxima) cobram interpretação, reescrita que preserva o sentido e correção gramatical. A gramática é a mesma de qualquer banca: crase, concordância, regência, colocação, pontuação e conectivos.",
 mapa:{centro:"Português (Bacen)",ramos:[
  ["Interpretação",["ideia central","inferência","tipologia: argumentativo/expositivo","valor dos conectivos"]],
  ["Reescrita",["mantém sentido e correção?","troca de conectivo","mudança de pontuação","voz ativa ↔ passiva"]],
  ["Gramática",["crase","concordância","regência","colocação pronominal","pontuação"]],
  ["Coesão",["referência: pronomes retomam termos","substituição e elipse","conectivos ligam ideias"]]]},
 secoes:[
  ["Coesão e referência",`<p>Coesão é a ligação entre as partes do texto. Pronomes e expressões <b>retomam</b> termos anteriores (anáfora) ou anunciam termos seguintes (catáfora). Questões típicas: "o pronome 'ela' retoma qual termo?". Leia a frase anterior e teste a substituição: o sentido precisa se manter.</p>`],
  ["Reescrita",`<p>Para julgar uma reescrita, faça duas perguntas: <b>o sentido foi mantido?</b> e <b>a frase continua correta?</b> Trocas perigosas: conectivo de outra classe (embora → porque), retirada de vírgulas que muda uma oração explicativa para restritiva, e passagem para a voz passiva com erro de concordância.</p>
  <p><b>Voz passiva:</b> "O Banco Central fixou a meta" → "A meta foi fixada pelo Banco Central" (analítica) → "Fixou-se a meta" (sintética). O verbo concorda com o sujeito paciente: "Fixaram-se as metas".</p>`],
  ...pick("tj-port",["Crase","Concordância verbal","Concordância nominal","Regência","Colocação pronominal","Pontuação","Conectivos e interpretação"])],
 pegadinhas:["Reescrita só está certa se mantiver o sentido E a correção.","\"Haver\" = existir fica no singular, inclusive com auxiliar (deve haver).","Retirar vírgulas de oração explicativa muda o sentido.","Na passiva sintética, o verbo concorda com o sujeito: \"Divulgaram-se os dados\"."],
 base:"Norma-padrão da língua portuguesa; edital BCB 2024 (Conhecimentos básicos)."},

"bc-logica":{
 resumo:"O bloco junta lógica proposicional (conectivos, negações, equivalências, argumentos) com noções de probabilidade e estatística descritiva. A lógica tem poucas regras e muita repetição; a estatística exige saber calcular média, mediana, moda, variância e probabilidades simples.",
 mapa:{centro:"Lógica e Estatística",ramos:[
  ["Conectivos",["e / ou / se...então / se e somente se","condicional só é F em V→F"]],
  ["Negações",["De Morgan","não(p→q) = p e não q","não(todo) = algum não"]],
  ["Probabilidade",["P = favoráveis / possíveis","P(A ou B) = P(A)+P(B)−P(A e B)","independentes: P(A e B)=P(A)·P(B)"]],
  ["Estatística descritiva",["média, mediana, moda","variância e desvio-padrão","amplitude"]],
  ["Contagem",["princípio multiplicativo","permutação n!","combinação C(n,p)"]]]},
 secoes:[
  ...pick("tj-rl",["Conectivos e tabela-verdade","Negações (as mais cobradas)","Equivalências da condicional","Diagramas e quantificadores"]),
  ["Probabilidade",`<ul><li>Probabilidade clássica: casos favoráveis ÷ casos possíveis (igualmente prováveis).</li>
  <li><b>União:</b> P(A ou B) = P(A) + P(B) − P(A e B). Se A e B são mutuamente exclusivos, P(A e B) = 0.</li>
  <li><b>Independência:</b> A e B são independentes se P(A e B) = P(A) · P(B).</li>
  <li><b>Condicional:</b> P(A | B) = P(A e B) ÷ P(B).</li>
  <li><b>Complementar:</b> P(não A) = 1 − P(A). Útil em "pelo menos um": 1 − P(nenhum).</li></ul>`],
  ["Contagem",`<ul><li><b>Princípio multiplicativo:</b> etapas independentes se multiplicam (3 camisas × 4 calças = 12 combinações).</li>
  <li><b>Permutação:</b> n! modos de ordenar n elementos distintos.</li>
  <li><b>Combinação:</b> C(n,p) = n! ÷ [p!(n−p)!], quando a ordem não importa (comissões). Se a ordem importa, é arranjo: n! ÷ (n−p)!.</li></ul>`],
  ["Estatística descritiva",`<ul><li><b>Média:</b> soma ÷ quantidade. É sensível a valores extremos.</li>
  <li><b>Mediana:</b> valor central dos dados ordenados (com quantidade par, média dos dois centrais). É robusta a valores extremos.</li>
  <li><b>Moda:</b> valor mais frequente.</li>
  <li><b>Variância:</b> média dos quadrados dos desvios em relação à média; <b>desvio-padrão</b> é sua raiz quadrada, na mesma unidade dos dados.</li>
  <li>Somar uma constante a todos os dados muda a média, mas não a variância; multiplicar por k multiplica a média por k e a variância por k².</li></ul>`]],
 pegadinhas:["Negação de \"todo\" é \"algum não\".","Mutuamente exclusivos ≠ independentes.","Somar constante não altera variância nem desvio-padrão.","Comissão (ordem não importa) = combinação."],
 base:"Edital BCB 2024 – Noções de lógica e estatística."},

"bc-dadm":{
 resumo:"Direito Administrativo no Bacen gira em torno de princípios, atos e poderes administrativos, do regime dos servidores federais (Lei 8.112/90), da improbidade e das leis de informação (LAI e LGPD). O Bacen é autarquia federal, então vale o regime federal.",
 mapa:{centro:"Dir. Administrativo",ramos:[
  ["Princípios",["LIMPE (CF, art. 37)","supremacia e indisponibilidade do interesse público","autotutela"]],
  ["Atos",["elementos: competência, finalidade, forma, motivo, objeto","atributos: presunção, imperatividade, autoexecutoriedade","anulação x revogação"]],
  ["Poderes",["vinculado e discricionário","hierárquico e disciplinar","regulamentar","de polícia"]],
  ["Lei 8.112/90",["provimento e vacância","penalidades","PAD e sindicância"]],
  ["Informação",["LAI: 20 + 10 dias","sigilo: 25/15/5 anos","LGPD: bases legais e dados sensíveis"]],
  ["Improbidade",["exige dolo","arts. 9, 10 e 11","prescrição: 8 anos"]]]},
 secoes:[
  ["Atos administrativos",`<ul><li><b>Elementos:</b> competência, finalidade, forma (vinculados) e motivo e objeto (que podem ser discricionários: o "mérito").</li>
  <li><b>Atributos:</b> presunção de legitimidade e veracidade, imperatividade, autoexecutoriedade e tipicidade.</li>
  <li><b>Anulação:</b> por ilegalidade, pela própria Administração ou pelo Judiciário; efeitos retroativos (ex tunc). Na esfera federal, o direito de anular atos que beneficiem o destinatário decai em <b>5 anos</b>, salvo má-fé (Lei 9.784/99, art. 54).</li>
  <li><b>Revogação:</b> por conveniência e oportunidade, só pela própria Administração; efeitos para frente (ex nunc). Atos vinculados não se revogam.</li></ul>`],
  ["Poderes administrativos",`<ul><li><b>Hierárquico:</b> organizar, ordenar, rever e delegar dentro da estrutura.</li>
  <li><b>Disciplinar:</b> apurar infrações e punir servidores e quem tem vínculo especial com a Administração.</li>
  <li><b>Regulamentar:</b> editar normas para a fiel execução das leis, sem inovar no ordenamento.</li>
  <li><b>De polícia:</b> limitar o exercício de direitos individuais em favor do interesse público. Atributos: discricionariedade, autoexecutoriedade e coercibilidade.</li></ul>`],
  ["Servidores federais (Lei 8.112/90)",`<ul><li><b>Provimento:</b> nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução.</li>
  <li><b>Penalidades:</b> advertência, suspensão (até 90 dias), demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e destituição de função comissionada.</li>
  <li><b>Sindicância:</b> 30 dias, prorrogáveis por igual período; pode resultar em arquivamento, advertência ou suspensão de até 30 dias, ou na instauração de PAD.</li>
  <li><b>PAD:</b> obrigatório para penas mais graves; prazo de 60 dias, prorrogável por igual período.</li>
  <li><b>Prescrição:</b> 5 anos (demissão, cassação, destituição), 2 anos (suspensão) e 180 dias (advertência).</li></ul>`],
  ["LAI e LGPD",`<ul><li><b>LAI (Lei 12.527/11):</b> publicidade é a regra, sigilo a exceção. Pedido de informação respondido em até <b>20 dias, prorrogáveis por 10</b>. Prazos máximos de sigilo: ultrassecreta 25 anos, secreta 15 e reservada 5.</li>
  <li><b>LGPD (Lei 13.709/18):</b> tratamento de dados pessoais só com base legal (consentimento, cumprimento de obrigação legal, execução de políticas públicas, entre outras). Dados <b>sensíveis</b> incluem origem racial, convicção religiosa, opinião política, saúde, vida sexual, dado genético ou biométrico. A fiscalização é da ANPD.</li></ul>`],
  ...pick("tj-adm",["Improbidade administrativa (Lei 8.429/92, após a Lei 14.230/21)"])],
 pegadinhas:["Revogação é só pela Administração e não retroage; anulação pode ser judicial e retroage.","No regime federal existe advertência; no estadual paulista, não.","LAI: 20 dias + 10 de prorrogação.","Poder regulamentar não cria obrigação nova sem lei."],
 base:"CF, art. 37; Lei 9.784/99; Lei 8.112/90; Lei 8.429/92; Lei 12.527/11; Lei 13.709/18."},

"bc-sfn":{
 resumo:"Conhecer o Sistema Financeiro Nacional é obrigatório para qualquer cargo do Bacen: quem decide (CMN), quem executa e fiscaliza (BCB), como funciona a política monetária (Copom e metas de inflação) e as regras da autonomia do Banco Central (LC 179/2021).",
 mapa:{centro:"SFN e Banco Central",ramos:[
  ["Normativos",["CMN: órgão máximo","CNSP (seguros)","CNPC (previdência fechada)"]],
  ["Supervisores",["Banco Central","CVM","Susep","Previc"]],
  ["CMN",["Ministro da Fazenda (preside)","Ministro do Planejamento","Presidente do BCB","fixa a meta de inflação"]],
  ["Copom",["presidente + diretores do BCB","define a meta da Selic","8 reuniões por ano"]],
  ["Autonomia (LC 179/21)",["objetivo: estabilidade de preços","mandatos de 4 anos não coincidentes","autarquia sem vínculo a ministério"]],
  ["Proteção e pagamentos",["FGC: R$ 250 mil por CPF/instituição","Pix (2020)","Sistema de Pagamentos Brasileiro"]]]},
 secoes:[
  ["Estrutura do SFN",`<p>O SFN tem órgãos <b>normativos</b>, <b>supervisores</b> e <b>operadores</b>. No mercado de moeda, crédito, capitais e câmbio, o normativo é o <b>Conselho Monetário Nacional (CMN)</b> e os supervisores são o <b>Banco Central</b> e a <b>CVM</b>. Seguros privados ficam com CNSP/Susep, e a previdência fechada com CNPC/Previc. Operadores são bancos, cooperativas, corretoras, bolsas e demais instituições.</p>`],
  ["Conselho Monetário Nacional",`<p>Integram o CMN o <b>Ministro da Fazenda</b> (que o preside), o <b>Ministro do Planejamento e Orçamento</b> e o <b>Presidente do Banco Central</b>. Ele formula a política da moeda e do crédito, edita as normas do sistema (resoluções) e <b>fixa a meta de inflação</b>.</p>`],
  ["Política monetária: Copom e metas",`<ul><li>O <b>Copom</b> é formado pelo presidente e pelos diretores do Banco Central e define a <b>meta da taxa Selic</b>, principal instrumento para levar a inflação à meta. Reúne-se 8 vezes por ano.</li>
  <li>Desde 2025, a meta de inflação é <b>contínua</b>: 3% ao ano, com intervalo de tolerância de 1,5 ponto percentual. Considera-se descumprida se a inflação acumulada em 12 meses ficar fora do intervalo por 6 meses consecutivos; nesse caso, o BCB divulga nota e carta pública explicando as causas e as providências.</li>
  <li>Selic mais alta encarece o crédito, reduz a demanda e ajuda a conter a inflação.</li></ul>`],
  ["Autonomia do Banco Central (LC 179/2021)",`<ul><li>Objetivo fundamental: <b>assegurar a estabilidade de preços</b>. Sem prejuízo dele, o BCB deve zelar pela estabilidade e eficiência do sistema financeiro, suavizar as flutuações da atividade econômica e fomentar o pleno emprego.</li>
  <li>O BCB é autarquia de natureza especial, <b>sem vinculação a ministério</b>, com autonomia técnica, operacional, administrativa e financeira.</li>
  <li>Diretoria: presidente e 8 diretores, nomeados pelo Presidente da República após aprovação do Senado, com <b>mandatos de 4 anos</b> não coincidentes com o do Presidente da República. O mandato do presidente do BCB começa no 1º dia útil do 3º ano do mandato presidencial.</li></ul>`],
  ["Proteção ao depositante e pagamentos",`<ul><li><b>FGC:</b> garante até <b>R$ 250 mil por CPF ou CNPJ, por instituição</b>, com teto global de R$ 1 milhão a cada 4 anos para garantias pagas. Cobre depósitos à vista, poupança, CDB, LCI e LCA, entre outros.</li>
  <li><b>Pix:</b> pagamento instantâneo criado e regulado pelo BCB, em funcionamento desde novembro de 2020.</li></ul>`]],
 pegadinhas:["Quem fixa a meta de inflação é o CMN; quem define a Selic é o Copom.","O CMN tem três membros, e o presidente do BCB é um deles.","Objetivo FUNDAMENTAL do BCB é a estabilidade de preços; pleno emprego é objetivo acessório.","FGC: R$ 250 mil por pessoa e por instituição, não por conta."],
 base:"Lei 4.595/64; LC 179/2021; Decreto 12.079/2024 (meta contínua); estatuto do FGC."},

"bc-dconst":{
 resumo:"Para o Técnico, Constitucional cobra direitos fundamentais, remédios constitucionais e a administração pública. Os mesmos temas valem para qualquer concurso; acrescente o capítulo do Sistema Financeiro Nacional (art. 192) e as regras sobre o Banco Central (art. 164).",
 mapa:{centro:"Constitucional (Bacen)",ramos:[
  ["Direitos fundamentais",["art. 5º","direitos sociais","nacionalidade"]],
  ["Remédios",["HC, MS, HD, MI","ação popular"]],
  ["Administração Pública",["LIMPE","concurso","acumulação","estabilidade"]],
  ["Banco Central na CF",["art. 164: emissão de moeda é da União, pelo BCB","BCB não financia o Tesouro","art. 192: SFN regulado por leis complementares"]]]},
 secoes:[
  ...pick("tj-const",["Direitos e garantias individuais (art. 5º)","Remédios constitucionais","Direitos sociais e nacionalidade","Administração Pública e servidores (arts. 37 a 41)"]),
  ["O Banco Central na Constituição",`<ul><li><b>Art. 164:</b> a competência da União para emitir moeda é exercida exclusivamente pelo Banco Central. É vedado ao BCB conceder, direta ou indiretamente, empréstimos ao Tesouro Nacional ou a órgão ou entidade que não seja instituição financeira. O BCB pode comprar e vender títulos do Tesouro para regular a oferta de moeda ou a taxa de juros.</li>
  <li><b>Art. 192:</b> o Sistema Financeiro Nacional deve promover o desenvolvimento equilibrado do país e servir aos interesses da coletividade, e é regulado por <b>leis complementares</b>.</li></ul>`]],
 pegadinhas:["O BCB não pode emprestar ao Tesouro, mas pode operar com títulos do Tesouro.","O SFN é regulado por leis complementares (art. 192).","Ordem judicial só autoriza entrar na casa durante o dia."],
 base:"Constituição Federal: arts. 5º a 13, 37 a 41, 164 e 192."},

"bc-info":{
 resumo:"Informática para o Técnico cobra uso de planilhas e de ferramentas de escritório e, principalmente, segurança da informação: ameaças, backup, criptografia, assinatura digital e nuvem.",
 mapa:{centro:"Informática e Segurança",ramos:[
  ["Princípios",["confidencialidade","integridade","disponibilidade","autenticidade"]],
  ["Ameaças",["vírus: precisa de hospedeiro","worm: se propaga sozinho","ransomware: sequestra dados","phishing: engana o usuário"]],
  ["Backup",["completo","incremental: desde o último backup","diferencial: desde o último completo"]],
  ["Criptografia",["simétrica: uma chave","assimétrica: pública e privada","assinatura digital: chave privada do autor"]],
  ["Nuvem",["IaaS","PaaS","SaaS"]]]},
 secoes:[
  ["Princípios da segurança",`<ul><li><b>Confidencialidade:</b> só quem tem autorização acessa a informação.</li>
  <li><b>Integridade:</b> a informação não é alterada indevidamente.</li>
  <li><b>Disponibilidade:</b> a informação está acessível quando necessária.</li>
  <li><b>Autenticidade</b> (garante a origem) e <b>não repúdio</b> (o autor não pode negar a autoria) completam a lista.</li></ul>`],
  ["Ameaças",`<ul><li><b>Vírus:</b> se anexa a arquivos ou programas e depende da execução deles.</li>
  <li><b>Worm:</b> se propaga sozinho pela rede, explorando vulnerabilidades.</li>
  <li><b>Cavalo de Troia:</b> parece legítimo, mas executa funções maliciosas.</li>
  <li><b>Ransomware:</b> torna os dados inacessíveis (geralmente por criptografia) e exige resgate.</li>
  <li><b>Spyware / keylogger:</b> coletam informações; o keylogger captura o que é digitado.</li>
  <li><b>Phishing:</b> engenharia social para obter dados, geralmente por e-mail ou site falso.</li></ul>`],
  ["Backup",`<ul><li><b>Completo:</b> copia tudo.</li>
  <li><b>Incremental:</b> copia só o que mudou desde o <b>último backup de qualquer tipo</b>. É mais rápido de fazer; para restaurar, precisa do completo e de todos os incrementais.</li>
  <li><b>Diferencial:</b> copia o que mudou desde o <b>último completo</b>. Restaurar exige o completo e o último diferencial.</li></ul>`],
  ["Criptografia e assinatura",`<ul><li><b>Simétrica:</b> a mesma chave cifra e decifra (rápida; o desafio é compartilhar a chave).</li>
  <li><b>Assimétrica:</b> par de chaves. Cifrar com a chave <b>pública</b> do destinatário garante confidencialidade (só a privada dele abre).</li>
  <li><b>Assinatura digital:</b> o autor assina com sua chave <b>privada</b> e qualquer um verifica com a pública dele. Garante autenticidade, integridade e não repúdio, mas não confidencialidade.</li>
  <li><b>Certificado digital:</b> vincula a chave pública a uma identidade, emitido por uma autoridade certificadora.</li></ul>`],
  ["Nuvem e planilhas",`<ul><li><b>IaaS</b>: infraestrutura (máquinas, rede). <b>PaaS</b>: plataforma para desenvolver e rodar aplicações. <b>SaaS</b>: software pronto pela internet (e-mail web, suítes de escritório online).</li></ul>`],
  ...pick("tj-info",["Excel"])],
 pegadinhas:["Incremental: desde o último backup; diferencial: desde o último completo.","Assinatura digital usa a chave privada do autor e não garante sigilo.","Worm não precisa de hospedeiro; vírus precisa."],
 base:"Edital BCB 2013 (Técnico) – Informática; cartilha de segurança do CERT.br."},

"bc-macro":{
 resumo:"Macroeconomia é a matéria de maior peso para Auditor. A prova vai de contas nacionais a modelos (IS-LM, Mundell-Fleming, curva de Phillips, oferta e demanda agregadas) e política monetária no regime de metas.",
 mapa:{centro:"Macroeconomia",ramos:[
  ["Contas nacionais",["PIB = C + I + G + (X − M)","PIB x PNB (renda líquida do exterior)","nominal x real (deflator)"]],
  ["Moeda",["M1: papel-moeda + depósitos à vista","multiplicador monetário","compulsório"]],
  ["IS-LM",["IS: mercado de bens","LM: mercado monetário","política fiscal desloca a IS","política monetária desloca a LM"]],
  ["Economia aberta",["Mundell-Fleming","câmbio fixo: monetária ineficaz","câmbio flutuante: fiscal ineficaz (mob. perfeita)"]],
  ["Inflação e emprego",["Phillips: trade-off no curto prazo","expectativas: vertical no longo prazo","regra de Taylor"]],
  ["Oferta e demanda agregadas",["choque de demanda","choque de oferta: estagflação"]]]},
 secoes:[
  ["Contas nacionais",`<ul><li>Pela ótica da despesa, <b>PIB = C + I + G + (X − M)</b>.</li>
  <li>PIB mede a produção dentro do território; o <b>PNB</b> soma a renda líquida recebida do exterior (PNB = PIB + RLRE). Como o Brasil envia mais renda do que recebe, em geral o PNB é menor que o PIB.</li>
  <li>PIB a preço de mercado − impostos indiretos + subsídios = PIB a custo de fatores.</li>
  <li><b>Deflator</b> = PIB nominal ÷ PIB real. O PIB real mede a variação de quantidades.</li>
  <li>Identidade: poupança = investimento (S = I), considerando poupança privada, do governo e externa.</li></ul>`],
  ["Moeda e bancos",`<ul><li><b>M1</b> = papel-moeda em poder do público + depósitos à vista. Os agregados mais amplos (M2, M3, M4) incluem ativos menos líquidos.</li>
  <li>Base monetária = papel-moeda emitido + reservas bancárias.</li>
  <li>Multiplicador monetário = M1 ÷ base. Ele cai quando o <b>compulsório</b> sobe ou quando o público retém mais papel-moeda.</li>
  <li>Instrumentos do BC: operações de mercado aberto, compulsório e redesconto.</li></ul>`],
  ["IS-LM",`<ul><li><b>IS:</b> combinações de juros e renda que equilibram o mercado de bens. Inclinação negativa. Política fiscal expansionista desloca a IS para a direita.</li>
  <li><b>LM:</b> combinações que equilibram o mercado monetário. Inclinação positiva. Política monetária expansionista desloca a LM para a direita.</li>
  <li><b>Armadilha da liquidez</b> (LM horizontal): a política monetária é ineficaz e a fiscal é totalmente eficaz.</li>
  <li><b>Caso clássico</b> (LM vertical): a política fiscal só gera crowding out total; a monetária é eficaz.</li></ul>`],
  ["Mundell-Fleming (mobilidade perfeita de capitais)",`<ul><li><b>Câmbio fixo:</b> política fiscal é eficaz; política monetária é ineficaz (o BC precisa defender o câmbio).</li>
  <li><b>Câmbio flutuante:</b> política monetária é eficaz; política fiscal é ineficaz (a apreciação cambial anula o efeito sobre a renda).</li></ul>`],
  ["Inflação, desemprego e política monetária",`<ul><li><b>Curva de Phillips:</b> no curto prazo há trade-off entre inflação e desemprego. Com expectativas adaptativas ou racionais, no longo prazo ela é <b>vertical</b> na taxa natural de desemprego.</li>
  <li><b>Regra de Taylor:</b> o juro nominal reage à diferença entre a inflação e a meta e ao hiato do produto.</li>
  <li><b>Oferta e demanda agregadas:</b> choque de demanda positivo eleva produto e preços; choque de oferta negativo eleva preços e reduz o produto (estagflação).</li></ul>`]],
 pegadinhas:["Câmbio fixo + mobilidade perfeita: política monetária ineficaz.","Câmbio flutuante + mobilidade perfeita: política fiscal ineficaz.","Armadilha da liquidez: LM horizontal, monetária ineficaz.","Phillips é vertical no longo prazo."],
 base:"Edital BCB 2024 – Macroeconomia (manuais de referência: Blanchard, Mankiw, Dornbusch-Fischer)."},

"bc-micro":{
 resumo:"Microeconomia cobra teoria do consumidor e da firma, estruturas de mercado, teoria dos jogos e falhas de mercado. As questões são conceituais e de cálculo simples (elasticidades, equilíbrio, maximização de lucro).",
 mapa:{centro:"Microeconomia",ramos:[
  ["Consumidor",["utilidade e restrição orçamentária","bem normal, inferior, de Giffen","efeito substituição e renda"]],
  ["Elasticidades",["preço: |E|>1 elástica","renda: <0 inferior","cruzada: >0 substitutos"]],
  ["Firma",["lucro máximo: RMg = CMg","CMg corta CMe no mínimo","curto x longo prazo"]],
  ["Mercados",["concorrência perfeita: P = CMg","monopólio: RMg = CMg, P > CMg","oligopólio: Cournot, Bertrand"]],
  ["Jogos",["equilíbrio de Nash","estratégia dominante","dilema dos prisioneiros"]],
  ["Falhas de mercado",["externalidades","bens públicos","informação assimétrica","poder de mercado"]]]},
 secoes:[
  ["Consumidor",`<ul><li>O consumidor maximiza utilidade sujeito à restrição orçamentária; no ótimo, a taxa marginal de substituição iguala a razão de preços.</li>
  <li><b>Bem normal:</b> consumo sobe com a renda. <b>Inferior:</b> cai com a renda. <b>Giffen:</b> bem inferior em que o efeito renda supera o efeito substituição, e a demanda sobe com o preço.</li>
  <li>Efeito substituição de uma alta de preço é sempre no sentido de consumir menos do bem.</li></ul>`],
  ["Elasticidades",`<ul><li><b>Preço da demanda:</b> |E| > 1 elástica (aumento de preço reduz a receita), |E| < 1 inelástica (aumento de preço eleva a receita), |E| = 1 unitária.</li>
  <li><b>Renda:</b> positiva para bens normais (maior que 1: bens de luxo), negativa para inferiores.</li>
  <li><b>Cruzada:</b> positiva para substitutos, negativa para complementares.</li></ul>`],
  ["Firma e custos",`<ul><li>Lucro máximo quando <b>receita marginal = custo marginal</b>.</li>
  <li>O custo marginal corta o custo médio e o custo variável médio em seus pontos mínimos.</li>
  <li>No curto prazo, a firma em concorrência perfeita produz se o preço cobrir o custo variável médio (ponto de fechamento).</li></ul>`],
  ["Estruturas de mercado",`<ul><li><b>Concorrência perfeita:</b> firmas tomadoras de preço; P = CMg; lucro econômico zero no longo prazo.</li>
  <li><b>Monopólio:</b> produz onde RMg = CMg e cobra P > CMg, gerando peso morto.</li>
  <li><b>Oligopólio:</b> Cournot (competição em quantidades), Bertrand (em preços; com produto homogêneo e custos iguais, leva a P = CMg), Stackelberg (líder e seguidora).</li></ul>`],
  ["Jogos e falhas de mercado",`<ul><li><b>Equilíbrio de Nash:</b> nenhum jogador ganha mudando sozinho de estratégia. No dilema dos prisioneiros, o equilíbrio não é o melhor resultado conjunto.</li>
  <li><b>Externalidades:</b> custos ou benefícios a terceiros não refletidos no preço (corrigidos por impostos pigouvianos, regulação, negociação à Coase).</li>
  <li><b>Bens públicos:</b> não rivais e não excludentes, sujeitos ao "carona" (free rider).</li>
  <li><b>Informação assimétrica:</b> seleção adversa (antes do contrato) e risco moral (depois do contrato).</li></ul>`]],
 pegadinhas:["Seleção adversa é antes do contrato; risco moral, depois.","Demanda inelástica: subir o preço aumenta a receita.","Monopólio: P > CMg; concorrência perfeita: P = CMg.","Bem de Giffen é necessariamente inferior."],
 base:"Edital BCB 2024 – Microeconomia (referências: Varian, Pindyck-Rubinfeld)."},

"bc-fin":{
 resumo:"Finanças cobra matemática financeira aplicada, renda fixa (preço, taxa e duration), teoria de carteiras, CAPM e gestão de riscos. Entender a relação entre preço e taxa de títulos resolve muitas questões.",
 mapa:{centro:"Finanças",ramos:[
  ["Valor do dinheiro",["VP = VF/(1+i)^n","VPL > 0: aceita","TIR: taxa que zera o VPL"]],
  ["Renda fixa",["taxa sobe → preço cai","duration: sensibilidade ao juro","zero-cupom: duration = prazo"]],
  ["Carteiras",["diversificação reduz risco específico","risco sistemático não se diversifica","fronteira eficiente"]],
  ["CAPM",["E(R) = Rf + β(E(Rm) − Rf)","β mede risco sistemático","Sharpe: (R − Rf)/σ"]],
  ["Riscos",["mercado","crédito","liquidez","operacional","VaR"]]]},
 secoes:[
  ["Valor do dinheiro no tempo",`<ul><li>Juros compostos: VF = VP × (1 + i)^n.</li>
  <li><b>VPL:</b> soma dos fluxos descontados menos o investimento. VPL > 0 cria valor.</li>
  <li><b>TIR:</b> taxa que torna o VPL igual a zero. Projetos com fluxos não convencionais podem ter mais de uma TIR.</li></ul>`],
  ["Renda fixa",`<ul><li>Preço do título = valor presente dos cupons e do principal. <b>Quando a taxa de juros sobe, o preço cai</b>, e vice-versa.</li>
  <li><b>Duration de Macaulay:</b> prazo médio ponderado dos fluxos pelo valor presente. Num título zero-cupom, é igual ao prazo.</li>
  <li><b>Duration modificada</b> = Macaulay ÷ (1 + y): variação percentual aproximada do preço para cada 1 ponto de variação na taxa. A <b>convexidade</b> corrige a aproximação.</li>
  <li>Quanto maior o prazo e menor o cupom, maior a duration e o risco de taxa.</li></ul>`],
  ["Carteiras e CAPM",`<ul><li>Diversificar reduz o risco <b>específico</b> (não sistemático). O risco <b>sistemático</b> (de mercado) permanece.</li>
  <li>O risco de uma carteira depende das correlações: quanto menor a correlação entre os ativos, maior o ganho da diversificação.</li>
  <li><b>CAPM:</b> E(R) = Rf + β × [E(Rm) − Rf]. β = 1 move-se como o mercado; β > 1 amplifica.</li>
  <li><b>Índice de Sharpe:</b> (retorno − taxa livre de risco) ÷ desvio-padrão.</li></ul>`],
  ["Riscos financeiros",`<ul><li><b>Mercado:</b> perdas por variação de preços, juros, câmbio e ações.</li>
  <li><b>Crédito:</b> contraparte não paga. <b>Liquidez:</b> não conseguir honrar obrigações ou vender ativos sem perda. <b>Operacional:</b> falhas de processos, pessoas, sistemas ou eventos externos.</li>
  <li><b>VaR:</b> perda máxima esperada num horizonte e nível de confiança (ex.: VaR de 1 dia a 99%).</li></ul>`]],
 pegadinhas:["Taxa sobe → preço do título prefixado cai.","Zero-cupom: duration de Macaulay = prazo.","Diversificação não elimina risco sistemático.","Beta mede risco sistemático, não risco total."],
 base:"Edital BCB 2024 – Finanças (referências: Ross-Westerfield-Jaffe, Bodie-Kane-Marcus, Hull)."},

"bc-econo":{
 resumo:"Estatística e Econometria cobram inferência (intervalos e testes), regressão linear por MQO e suas hipóteses, problemas como multicolinearidade, heterocedasticidade e autocorrelação, além de noções de séries temporais e dados em painel.",
 mapa:{centro:"Econometria",ramos:[
  ["Inferência",["H0 x H1","erro tipo I (α) e tipo II (β)","p-valor < α → rejeita H0"]],
  ["MQO",["minimiza soma dos quadrados dos resíduos","BLUE (Gauss-Markov)","R² e R² ajustado"]],
  ["Problemas",["multicolinearidade","heterocedasticidade","autocorrelação","endogeneidade → VI"]],
  ["Séries temporais",["estacionariedade","raiz unitária (Dickey-Fuller)","cointegração","AR, MA, ARIMA"]],
  ["Painel",["efeitos fixos","efeitos aleatórios","teste de Hausman"]]]},
 secoes:[
  ["Inferência",`<ul><li><b>Erro tipo I:</b> rejeitar H0 verdadeira (probabilidade α, nível de significância). <b>Erro tipo II:</b> não rejeitar H0 falsa (β). Poder do teste = 1 − β.</li>
  <li><b>p-valor:</b> menor nível de significância com que se rejeita H0. Se p-valor < α, rejeita-se H0.</li></ul>`],
  ["Regressão por MQO",`<ul><li>O MQO escolhe os coeficientes que minimizam a soma dos quadrados dos resíduos.</li>
  <li>Pelo <b>teorema de Gauss-Markov</b>, sob as hipóteses clássicas (linearidade, amostra aleatória, ausência de multicolinearidade perfeita, média condicional do erro zero e homocedasticidade), o MQO é o melhor estimador linear não viesado (BLUE).</li>
  <li><b>R²:</b> fração da variação de y explicada pelo modelo; nunca diminui quando se acrescenta variável. O <b>R² ajustado</b> penaliza variáveis extras.</li></ul>`],
  ["Problemas da regressão",`<ul><li><b>Multicolinearidade</b> (não perfeita): estimadores continuam não viesados, mas com variâncias altas.</li>
  <li><b>Heterocedasticidade:</b> MQO continua não viesado, mas não é mais eficiente e os erros-padrão usuais ficam errados (usar erros-padrão robustos). Teste de White ou Breusch-Pagan.</li>
  <li><b>Autocorrelação:</b> comum em séries temporais; teste de Durbin-Watson.</li>
  <li><b>Endogeneidade</b> (variável omitida, simultaneidade, erro de medida): MQO fica viesado e inconsistente; solução clássica são variáveis instrumentais.</li></ul>`],
  ["Séries temporais e painel",`<ul><li>Série <b>estacionária</b>: média, variância e autocovariâncias constantes no tempo. Regressões entre séries não estacionárias podem ser espúrias, salvo se houver <b>cointegração</b>.</li>
  <li><b>Dickey-Fuller:</b> a hipótese nula é de raiz unitária (não estacionariedade).</li>
  <li><b>Painel:</b> efeitos fixos controlam características não observadas constantes no tempo; efeitos aleatórios supõem que elas não se correlacionam com os regressores. O <b>teste de Hausman</b> ajuda a escolher.</li></ul>`]],
 pegadinhas:["Heterocedasticidade não causa viés no MQO, só ineficiência e erros-padrão errados.","Dickey-Fuller: H0 = raiz unitária.","R² sempre aumenta (ou fica igual) com nova variável; R² ajustado não.","Erro tipo I = rejeitar H0 verdadeira."],
 base:"Edital BCB 2024 – Estatística e econometria (referências: Wooldridge, Gujarati)."},

"bc-cosif":{
 resumo:"A contabilidade das instituições financeiras segue o COSIF e as normas do CMN e do BCB. Desde 1º de janeiro de 2025, a Resolução CMN 4.966/2021 trouxe para os bancos conceitos alinhados ao IFRS 9: classificação de instrumentos financeiros e perda esperada.",
 mapa:{centro:"COSIF e Res. 4.966",ramos:[
  ["COSIF",["plano contábil do SFN","padroniza registros","base das demonstrações"]],
  ["Classificação (4.966)",["custo amortizado","VJORA (resultado abrangente)","VJR (resultado)"]],
  ["Critérios",["modelo de negócios","teste SPPI (só principal e juros)"]],
  ["Perda esperada",["estágio 1: 12 meses","estágio 2: aumento significativo de risco","estágio 3: problema de recuperação"]],
  ["Vigência",["1º/1/2025"]]]},
 secoes:[
  ["O COSIF",`<p>O <b>Plano Contábil das Instituições do Sistema Financeiro Nacional (COSIF)</b> unifica os critérios de registro e a estrutura de contas das instituições autorizadas pelo Banco Central, permitindo comparação e supervisão. Ele traz normas básicas, elenco de contas e modelos de documentos.</p>`],
  ["Classificação de ativos financeiros (Res. CMN 4.966/2021)",`<p>A classificação depende de dois critérios: o <b>modelo de negócios</b> da instituição para gerir o ativo e se os fluxos contratuais são <b>somente pagamento de principal e juros</b> (teste SPPI).</p>
  <ul><li><b>Custo amortizado:</b> modelo de manter para receber os fluxos + passa no SPPI.</li>
  <li><b>Valor justo em outros resultados abrangentes (VJORA):</b> modelo de receber fluxos e também vender + passa no SPPI.</li>
  <li><b>Valor justo no resultado (VJR):</b> os demais casos.</li></ul>`],
  ["Perda esperada",`<p>A norma substituiu a lógica de perda incorrida pela de <b>perda esperada</b>, em três estágios:</p>
  <ul><li><b>Estágio 1:</b> sem aumento significativo do risco de crédito desde o reconhecimento; provisão para perdas esperadas em 12 meses.</li>
  <li><b>Estágio 2:</b> aumento significativo do risco de crédito; provisão para a vida toda do instrumento.</li>
  <li><b>Estágio 3:</b> ativo com problema de recuperação de crédito; provisão para a vida toda.</li></ul>
  <p>A resolução entrou em vigor em <b>1º de janeiro de 2025</b>.</p>`]],
 pegadinhas:["Classificação = modelo de negócios + teste SPPI.","Estágio 1 provisiona 12 meses; estágios 2 e 3, a vida toda.","A Res. 4.966 aproxima a contabilidade dos bancos do IFRS 9."],
 base:"COSIF; Resolução CMN 4.966/2021."},

"bc-contab":{
 resumo:"Fundamentos de Contabilidade (Técnico Área 1) cobram a lógica do patrimônio, débito e crédito, regime de competência, depreciação e as principais demonstrações. Entendida a equação patrimonial, quase tudo se resolve.",
 mapa:{centro:"Contabilidade",ramos:[
  ["Patrimônio",["Ativo = Passivo + PL","bens e direitos","obrigações"]],
  ["Débito e crédito",["ativo e despesa: aumentam a débito","passivo, PL e receita: aumentam a crédito","partidas dobradas"]],
  ["Competência",["receita quando ganha","despesa quando incorrida","não importa o caixa"]],
  ["Depreciação",["perda de valor pelo uso","linear: (custo − residual)/vida útil","terrenos não depreciam"]],
  ["Demonstrações",["Balanço Patrimonial","DRE","DFC","DMPL","DVA"]]]},
 secoes:[
  ["Patrimônio",`<p><b>Ativo = Passivo + Patrimônio Líquido.</b> Ativo são bens e direitos controlados; passivo, obrigações com terceiros; PL, a parte dos sócios (capital, reservas, lucros ou prejuízos acumulados).</p>`],
  ["Débito e crédito",`<ul><li>Pelo método das partidas dobradas, todo lançamento tem débito e crédito de mesmo valor.</li>
  <li>Contas de <b>ativo</b> e de <b>despesa</b> aumentam a débito; contas de <b>passivo</b>, <b>PL</b> e <b>receita</b> aumentam a crédito.</li>
  <li>Ex.: compra de material à vista → débito em estoque (ativo sobe), crédito em caixa (ativo desce).</li></ul>`],
  ["Regime de competência",`<p>Receitas e despesas são reconhecidas quando <b>ocorrem</b>, independentemente do recebimento ou pagamento. O aluguel de dezembro pago em janeiro é despesa de dezembro.</p>`],
  ["Depreciação",`<p>Reconhece a perda de valor do imobilizado pelo uso ou obsolescência. No método linear: (custo − valor residual) ÷ vida útil. <b>Terrenos não são depreciados.</b> A depreciação acumulada é conta redutora do ativo.</p>`],
  ["Demonstrações",`<ul><li><b>Balanço Patrimonial:</b> posição em uma data (ativo, passivo e PL).</li>
  <li><b>DRE:</b> resultado do período (receitas − custos − despesas).</li>
  <li><b>DFC:</b> entradas e saídas de caixa, em atividades operacionais, de investimento e de financiamento.</li>
  <li><b>DMPL</b> (mutações do PL) e <b>DVA</b> (valor adicionado).</li></ul>`]],
 pegadinhas:["Despesa aumenta a débito; receita, a crédito.","Competência ignora quando o dinheiro entrou ou saiu.","Terreno não deprecia.","Balanço é uma foto em uma data; DRE cobre um período."],
 base:"Edital BCB 2013 (Técnico) – Fundamentos de contabilidade; Lei 6.404/76 e CPC 00."},

"bc-gpub":{
 resumo:"Gestão Pública cobra organização do Estado e da Administração, modelos de administração pública, governança, qualidade do atendimento e ética no serviço público federal.",
 mapa:{centro:"Gestão Pública",ramos:[
  ["Estado",["República Federativa","presidencialismo","Poderes independentes e harmônicos"]],
  ["Organização",["desconcentração: órgãos","descentralização: novas entidades","direta x indireta"]],
  ["Modelos",["patrimonialista","burocrático (DASP)","gerencial (1995)"]],
  ["Governança (Dec. 9.203/17)",["capacidade de resposta","integridade","confiabilidade","prestação de contas","transparência"]],
  ["Ética",["Dec. 1.171/94","deveres e vedações","comissões de ética"]]]},
 secoes:[
  ["Organização administrativa",`<ul><li><b>Desconcentração:</b> distribuição de competências dentro da mesma pessoa jurídica, criando órgãos (com hierarquia).</li>
  <li><b>Descentralização:</b> transferência para outra pessoa. Por <b>outorga</b> (lei cria entidade e transfere a titularidade: autarquias, fundações, empresas estatais) ou por <b>delegação</b> (contrato ou ato transfere só a execução: concessionárias, permissionárias).</li>
  <li>Administração <b>indireta</b>: autarquias, fundações públicas, empresas públicas e sociedades de economia mista. O Bacen é autarquia.</li></ul>`],
  ["Modelos de administração pública",`<ul><li><b>Patrimonialista:</b> confusão entre o público e o privado, nepotismo.</li>
  <li><b>Burocrático:</b> impessoalidade, hierarquia, formalismo e mérito; no Brasil, marcado pela criação do DASP (1938). Problema: foco excessivo em processos.</li>
  <li><b>Gerencial:</b> foco em resultados, eficiência e cidadão-cliente; no Brasil, ganhou força com o Plano Diretor da Reforma do Aparelho do Estado (1995).</li></ul>`],
  ["Governança pública",`<p>O Decreto 9.203/2017 define como princípios da governança da administração federal: capacidade de resposta, integridade, confiabilidade, melhoria regulatória, prestação de contas e responsabilidade, e transparência. Mecanismos: liderança, estratégia e controle.</p>`],
  ["Ética no serviço público federal",`<p>O Código de Ética do servidor civil do Executivo federal (Decreto 1.171/1994) traz regras deontológicas, deveres e vedações. É vedado, entre outros, usar o cargo, a posição ou influências para obter favorecimento; deixar de atender o público com cortesia; e receber presentes ou vantagens para cumprir sua missão. As comissões de ética podem aplicar a pena de <b>censura</b>.</p>`]],
 pegadinhas:["Desconcentração cria órgãos; descentralização cria ou usa outras pessoas.","Outorga transfere a titularidade; delegação, só a execução.","A pena aplicada pela comissão de ética é a censura."],
 base:"Edital BCB 2013 (Técnico) – Gestão pública; Decretos 9.203/2017 e 1.171/1994."},

"bc-gpes":{
 resumo:"Gestão de Pessoas (Técnico Área 1) cobra os subsistemas de RH: recrutamento e seleção, competências, avaliação de desempenho, treinamento e desenvolvimento, liderança, motivação, clima e cultura.",
 mapa:{centro:"Gestão de Pessoas",ramos:[
  ["Recrutamento",["interno: motiva, mais barato","externo: ideias novas"]],
  ["Competências",["CHA: conhecimento, habilidade, atitude","mapeamento → lacuna (gap)"]],
  ["Desempenho",["360 graus","escalas gráficas","erros: halo, tendência central"]],
  ["Treinamento",["diagnóstico (LNT)","programação","execução","avaliação (Kirkpatrick)"]],
  ["Liderança e motivação",["Hersey-Blanchard: situacional","Maslow","Herzberg: higiênicos x motivacionais"]],
  ["Clima x cultura",["clima: percepção momentânea","cultura: valores profundos"]]]},
 secoes:[
  ["Recrutamento e seleção",`<p><b>Recrutamento interno</b> motiva, aproveita quem já conhece a organização e costuma ser mais rápido e barato, mas pode trazer pouca renovação. <b>Externo</b> traz ideias e experiências novas, com custo e tempo maiores. A seleção compara candidatos com o perfil do cargo (entrevistas, provas, dinâmicas).</p>`],
  ["Competências",`<p>Competência é o conjunto de <b>conhecimentos, habilidades e atitudes (CHA)</b> que gera desempenho. A gestão por competências mapeia o que a organização precisa, compara com o que já tem e identifica a <b>lacuna (gap)</b>, que orienta capacitação e captação.</p>`],
  ["Avaliação de desempenho",`<ul><li><b>360 graus:</b> avaliação por chefia, pares, subordinados, clientes e autoavaliação.</li>
  <li>Erros comuns do avaliador: <b>efeito halo</b> (uma característica contamina as outras), <b>tendência central</b> (notas medianas para todos), leniência ou rigor excessivos e recência (pesar só os fatos recentes).</li></ul>`],
  ["Treinamento e desenvolvimento",`<p>Ciclo: <b>diagnóstico</b> das necessidades → <b>programação</b> → <b>execução</b> → <b>avaliação</b>. O modelo de Kirkpatrick avalia em quatro níveis: reação, aprendizagem, comportamento e resultados.</p>`],
  ["Liderança e motivação",`<ul><li><b>Liderança situacional (Hersey e Blanchard):</b> o estilo depende da maturidade do liderado: determinar (baixa), persuadir, compartilhar e delegar (alta).</li>
  <li><b>Maslow:</b> necessidades em hierarquia: fisiológicas, segurança, sociais, estima e autorrealização.</li>
  <li><b>Herzberg:</b> fatores <b>higiênicos</b> (salário, condições, chefia) evitam insatisfação, mas não motivam; fatores <b>motivacionais</b> (reconhecimento, responsabilidade, o próprio trabalho) geram satisfação.</li>
  <li><b>Clima</b> é a percepção momentânea do ambiente; <b>cultura</b>, os valores e pressupostos compartilhados e duradouros.</li></ul>`]],
 pegadinhas:["Salário é fator higiênico em Herzberg.","Liderado com baixa maturidade: estilo determinar.","Efeito halo = uma característica contamina a avaliação inteira.","Clima muda rápido; cultura é estável."],
 base:"Edital BCB 2013 (Técnico Área 1) – Gestão de Pessoas (referência: Chiavenato)."},

"bc-gmat":{
 resumo:"Gestão de Materiais e Patrimônio (Técnico Área 1) cobra estoques, classificação ABC, compras e licitações, armazenagem, inventário, administração patrimonial e manutenção.",
 mapa:{centro:"Gestão de Materiais",ramos:[
  ["Estoques",["estoque de segurança","ponto de pedido","lote econômico"]],
  ["Curva ABC",["A: poucos itens, muito valor","C: muitos itens, pouco valor"]],
  ["Compras e licitações",["Lei 14.133/21","pregão, concorrência, concurso, leilão, diálogo competitivo"]],
  ["Inventário",["periódico","rotativo"]],
  ["Patrimônio",["tombamento","baixa","alienação"]],
  ["Manutenção",["corretiva","preventiva","preditiva"]]]},
 secoes:[
  ["Estoques",`<ul><li><b>Estoque de segurança:</b> reserva para absorver variações de demanda e de prazo de entrega.</li>
  <li><b>Ponto de pedido:</b> nível em que se deve emitir novo pedido = consumo médio × tempo de reposição + estoque de segurança.</li>
  <li><b>Lote econômico de compra:</b> equilibra custo de pedir e custo de manter estoque.</li></ul>`],
  ["Curva ABC",`<p>Classifica os itens pelo valor de consumo: a <b>classe A</b> reúne poucos itens que concentram a maior parte do valor (controle rigoroso); a <b>C</b>, muitos itens de baixo valor (controle simplificado); a <b>B</b> fica no meio.</p>`],
  ["Compras públicas (Lei 14.133/2021)",`<p>Modalidades: <b>pregão</b> (bens e serviços comuns), <b>concorrência</b>, <b>concurso</b> (trabalho técnico, científico ou artístico), <b>leilão</b> (alienação) e <b>diálogo competitivo</b> (contratações inovadoras e complexas). Tomada de preços e convite deixaram de existir na nova lei.</p>`],
  ["Inventário, patrimônio e manutenção",`<ul><li><b>Inventário periódico:</b> todos os itens contados em datas definidas. <b>Rotativo:</b> grupos contados ao longo do ano, sem parar o almoxarifado.</li>
  <li><b>Tombamento:</b> registro e identificação do bem no patrimônio (número patrimonial). <b>Baixa:</b> retirada do bem do patrimônio (por alienação, perda, obsolescência).</li>
  <li><b>Manutenção corretiva</b> (após a falha), <b>preventiva</b> (em intervalos programados) e <b>preditiva</b> (monitorando condições do equipamento para agir antes da falha).</li></ul>`]],
 pegadinhas:["Na Lei 14.133 não existem mais tomada de preços nem convite.","Classe A: poucos itens, maior valor.","Preditiva monitora condição; preventiva segue calendário."],
 base:"Edital BCB 2013 (Técnico Área 1) – Recursos materiais; Lei 14.133/2021."},

"bc-risco":{
 resumo:"Gestão de Riscos e Inteligência (Técnico Área 2) cobra o processo de gestão de riscos, continuidade de negócios, prevenção de fraudes, atividade de inteligência e proteção da informação classificada.",
 mapa:{centro:"Riscos e Inteligência",ramos:[
  ["Conceitos",["ameaça: o que pode explorar","vulnerabilidade: a fragilidade","risco: probabilidade × impacto"]],
  ["Tratamento",["evitar","mitigar","transferir (seguro)","aceitar"]],
  ["Continuidade",["BIA: impacto da parada","plano de continuidade","gestão de crises"]],
  ["Inteligência",["ciclo: planejamento, coleta, análise, difusão","contrainteligência protege"]],
  ["Informação classificada",["ultrassecreta 25 anos","secreta 15","reservada 5"]]]},
 secoes:[
  ["Ameaça, vulnerabilidade e risco",`<p><b>Ameaça</b> é o agente ou evento que pode causar dano; <b>vulnerabilidade</b> é a fragilidade que pode ser explorada; <b>risco</b> combina a probabilidade de a ameaça explorar a vulnerabilidade com o impacto resultante. Controles reduzem probabilidade ou impacto; o que sobra é o <b>risco residual</b>.</p>`],
  ["Tratamento de riscos",`<ul><li><b>Evitar:</b> deixar de fazer a atividade que gera o risco.</li>
  <li><b>Mitigar (reduzir):</b> implantar controles.</li>
  <li><b>Transferir (compartilhar):</b> passar parte das consequências a terceiros, como em seguros ou contratos.</li>
  <li><b>Aceitar:</b> conviver com o risco, quando está dentro do apetite da organização.</li></ul>`],
  ["Continuidade de negócios",`<p>A <b>análise de impacto nos negócios (BIA)</b> identifica processos críticos e os efeitos de sua interrupção ao longo do tempo, definindo tempos máximos toleráveis de parada. A partir dela se definem estratégias e o <b>plano de continuidade</b>, testado periodicamente, e o plano de gestão de crises.</p>`],
  ["Inteligência e informação classificada",`<ul><li>Ciclo de inteligência: <b>planejamento</b>, <b>coleta</b>, <b>análise</b> (transformar dados em conhecimento) e <b>difusão</b> ao usuário.</li>
  <li><b>Contrainteligência</b> protege os conhecimentos sensíveis da organização contra ações adversas.</li>
  <li>Pela LAI, informações classificadas ficam restritas por até <b>25 anos</b> (ultrassecreta), <b>15</b> (secreta) ou <b>5</b> (reservada).</li></ul>`]],
 pegadinhas:["Seguro = transferência do risco.","Porta sem controle de acesso é vulnerabilidade, não ameaça.","Reservada: 5 anos; secreta: 15; ultrassecreta: 25."],
 base:"Edital BCB 2013 (Técnico Área 2) – Gestão de riscos; ABNT NBR ISO 31000 e 22301; Lei 12.527/11."},

"bc-segfis":{
 resumo:"Segurança Física, Operacional e Pública (Técnico Área 2) cobra proteção de instalações, controle de acesso, vigilância, prevenção e combate a incêndio, primeiros socorros, proteção de autoridades e a segurança pública no art. 144 da Constituição.",
 mapa:{centro:"Segurança Física",ramos:[
  ["Instalações",["barreiras perimetrais","controle de acesso","eclusa","CFTV"]],
  ["Incêndio",["A: sólidos (água)","B: líquidos (espuma, pó, CO2)","C: elétricos (CO2, pó)","D: metais"]],
  ["Primeiros socorros",["1º: segurança da cena","acionar socorro","não mover sem necessidade"]],
  ["Autoridades",["análise de riscos","itinerários","círculos de proteção"]],
  ["CF art. 144",["PF, PRF, PFF, polícias civis e militares","bombeiros","polícias penais","guardas municipais"]]]},
 secoes:[
  ["Proteção de instalações",`<p>A segurança física trabalha em camadas: barreiras perimetrais, controle de acesso de pessoas e veículos, vigilância humana e eletrônica (CFTV, alarmes) e procedimentos. A <b>eclusa</b> (duas portas intertravadas) só permite abrir uma porta por vez.</p>`],
  ["Incêndio",`<ul><li><b>Classe A:</b> materiais sólidos que deixam brasa (madeira, papel): água é o agente típico.</li>
  <li><b>Classe B:</b> líquidos e gases inflamáveis: espuma, pó químico ou CO2; nunca jato de água.</li>
  <li><b>Classe C:</b> equipamentos elétricos energizados: CO2 ou pó químico; água conduz eletricidade.</li>
  <li><b>Classe D:</b> metais pirofóricos: pó especial.</li></ul>`],
  ["Primeiros socorros e autoridades",`<ul><li>A primeira providência do socorrista é <b>avaliar a segurança da cena</b>, para não se tornar outra vítima; depois, acionar o socorro especializado.</li>
  <li>A proteção de autoridades começa pela <b>análise de riscos</b>, que define efetivo, itinerários, locais e medidas de proteção.</li></ul>`],
  ["Segurança pública (CF, art. 144)",`<p>A segurança pública é dever do Estado, direito e responsabilidade de todos, exercida pela Polícia Federal, Polícia Rodoviária Federal, Polícia Ferroviária Federal, polícias civis, polícias militares e corpos de bombeiros militares e polícias penais. Os municípios podem constituir <b>guardas municipais</b> para proteção de seus bens, serviços e instalações.</p>`]],
 pegadinhas:["Água em incêndio classe C é proibida.","Primeiro passo no socorro: segurança da cena.","Guarda municipal protege bens, serviços e instalações do município."],
 base:"Edital BCB 2013 (Técnico Área 2) – Segurança; CF, art. 144."},

"bc-segcont":{
 resumo:"Fiscalização de contratos terceirizados de segurança (Técnico Área 2) cobra licitações e contratos (Lei 14.133/21), terceirização, o Estatuto do Desarmamento (Lei 10.826/03) e a lei da segurança privada (Lei 7.102/83).",
 mapa:{centro:"Contratos de Segurança",ramos:[
  ["Contratos (14.133)",["fiscal acompanha e registra","gestor coordena","responsabilidade por encargos"]],
  ["Terceirização",["dedicação exclusiva de mão de obra","previdenciários: solidária","trabalhistas: subsidiária se falhar a fiscalização"]],
  ["Armas (10.826)",["SINARM na Polícia Federal","registro e porte","porte é exceção"]],
  ["Segurança privada (7.102)",["sistema aprovado pela PF","vigilante: 21 anos","curso de formação"]]]},
 secoes:[
  ["Fiscalização de contratos",`<p>A Lei 14.133/2021 exige que a execução do contrato seja acompanhada e fiscalizada por fiscais designados pela Administração. O <b>fiscal</b> anota em registro próprio as ocorrências e determina o necessário para regularizar faltas ou defeitos, informando aos superiores o que exceder sua competência (art. 117).</p>`],
  ["Terceirização e encargos",`<p>Em contratos de serviços contínuos com <b>dedicação exclusiva de mão de obra</b> (como vigilância), a Administração responde <b>solidariamente</b> pelos encargos previdenciários e <b>subsidiariamente</b> pelos trabalhistas, se ficar comprovada falha na fiscalização do cumprimento das obrigações da contratada (art. 121, §2º). Por isso o fiscal confere documentos trabalhistas e previdenciários.</p>`],
  ["Armas e segurança privada",`<ul><li><b>Estatuto do Desarmamento (Lei 10.826/03):</b> o <b>SINARM</b> funciona no âmbito da Polícia Federal. O porte de arma é proibido em regra, salvo as exceções da lei, entre elas as empresas de segurança privada e de transporte de valores.</li>
  <li><b>Lei 7.102/83:</b> estabelecimento financeiro com guarda de valores ou movimentação de numerário só funciona com sistema de segurança aprovado pelo órgão competente (hoje, a Polícia Federal). Para ser vigilante, exige-se, entre outros requisitos, idade mínima de <b>21 anos</b> e curso de formação aprovado.</li></ul>`]],
 pegadinhas:["Encargos previdenciários: solidária; trabalhistas: subsidiária (se a fiscalização falhar).","SINARM fica na Polícia Federal, não no Exército.","Vigilante: idade mínima de 21 anos."],
 base:"Lei 14.133/2021 (arts. 117 e 121); Lei 10.826/2003; Lei 7.102/1983."}
});
})(window.AULAS);
