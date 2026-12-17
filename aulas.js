/* ===================== AULAS (mapa mental + matéria) ===================== */
// Cada aula: resumo, mapa mental (centro + ramos), seções de teoria, pegadinhas de prova e base legal.
// Conteúdo escrito a partir do texto das leis e das regras gramaticais da norma-padrão.
window.AULAS = window.AULAS || {};
Object.assign(window.AULAS, {

/* ---------------- TJSP ---------------- */
"tj-port":{
 resumo:"A Vunesp cobra Português em dois blocos: interpretação de texto (sentido no contexto, inferência, ideia central) e gramática aplicada (crase, concordância, regência, colocação pronominal, pontuação e conectivos). Gramática é o que mais dá ponto rápido, porque as regras se repetem.",
 mapa:{centro:"Português Vunesp",ramos:[
  ["Interpretação",["ideia central","inferência","sentido no contexto","reescrita sem mudar sentido"]],
  ["Crase",["preposição a + artigo a","proibida antes de verbo e masculino","facultativa: possessivo, nome de mulher, após até"]],
  ["Concordância",["haver = existir → singular","fazer (tempo) → singular","vende-se/vendem-se","anexo, mesmo, bastante, meio"]],
  ["Regência",["assistir (ver) a","aspirar (desejar) a","visar (objetivar) a","preferir A a B","chegar a"]],
  ["Colocação",["atrativos → próclise","início de frase → ênclise","futuro → mesóclise","nunca após particípio"]],
  ["Pontuação",["sem vírgula entre sujeito e verbo","adjunto deslocado","aposto","oração explicativa x restritiva"]],
  ["Conectivos",["mas/porém = oposição","embora = concessão","logo/portanto = conclusão","porque/já que = causa"]]]},
 secoes:[
  ["Crase",`<p>Crase é a fusão da <b>preposição a</b> com o <b>artigo a</b> (ou com o "a" de aquele, aquela, aquilo). Para haver crase, as duas coisas precisam existir: um termo que exija a preposição e uma palavra feminina que aceite artigo.</p>
  <p><b>Teste prático:</b> troque a palavra feminina por uma masculina. Se aparecer "ao", há crase. "Fui à secretaria" → "Fui ao cartório".</p>
  <ul><li><b>Nunca há crase:</b> antes de verbo (começou a chover), de palavra masculina (a pé), de pronomes pessoais e de tratamento (a ela, a Vossa Excelência), de "esta/essa", de pronomes indefinidos (a todos, a qualquer), entre palavras repetidas (dia a dia, frente a frente) e quando o "a" está no singular diante de palavra no plural (refiro-me a decisões).</li>
  <li><b>Sempre há crase:</b> na indicação de horas (às 9h), em locuções femininas (à noite, às pressas, à medida que) e em "à moda de" (bife à milanesa).</li>
  <li><b>Facultativa:</b> antes de pronome possessivo feminino (à sua / a sua), de nome próprio feminino de pessoa (à Maria / a Maria) e depois de "até" (até à porta / até a porta).</li></ul>`],
  ["Concordância verbal",`<ul><li>Sujeito composto antes do verbo → plural: "O juiz e o escrevente <b>saíram</b>".</li>
  <li><b>Haver</b> no sentido de existir ou de tempo decorrido é impessoal e fica no singular: "<b>Havia</b> muitos processos"; "<b>Deve haver</b> recursos". O verbo auxiliar também fica no singular.</li>
  <li><b>Fazer</b> indicando tempo é impessoal: "<b>Faz</b> dois anos que trabalho aqui".</li>
  <li>Voz passiva sintética: o verbo concorda com o sujeito paciente. "<b>Vendem-se</b> casas" (casas são vendidas). </li>
  <li>Índice de indeterminação do sujeito (verbo com preposição): singular. "<b>Precisa-se</b> de escreventes".</li></ul>`],
  ["Concordância nominal",`<ul><li><b>Anexo, incluso, obrigado, mesmo, próprio, quite</b> concordam: "seguem anexas as cópias"; "elas mesmas assinaram".</li>
  <li><b>Bastante</b> antes de substantivo = muitos (varia): "bastantes servidores". Antes de adjetivo ou verbo = advérbio (não varia): "estão bastante cansados".</li>
  <li><b>Meio</b> = metade varia ("meia hora"); = um pouco não varia ("ela está meio cansada").</li>
  <li><b>É proibido / é necessário / é bom</b>: sem artigo, fica invariável ("é proibido entrada"); com artigo, concorda ("é proibida a entrada").</li></ul>`],
  ["Regência",`<ul><li><b>Assistir</b> (ver, presenciar) pede "a": assisti <b>ao</b> julgamento. No sentido de ajudar, é direto: o advogado assiste o cliente.</li>
  <li><b>Aspirar</b> (desejar) pede "a": aspiro <b>ao</b> cargo. (Aspirar = respirar é direto.)</li>
  <li><b>Visar</b> (objetivar) pede "a": a medida visa <b>ao</b> bem comum. (Visar = mirar ou dar visto é direto.)</li>
  <li><b>Obedecer / desobedecer</b> pedem "a": obedecer <b>ao</b> regimento.</li>
  <li><b>Preferir</b>: prefere-se uma coisa <b>a</b> outra, sem "mais" e sem "do que".</li>
  <li><b>Implicar</b> (acarretar) é direto: a decisão implica custos (não "implica em").</li>
  <li>Verbos de movimento (ir, chegar, voltar) pedem "a": cheguei <b>ao</b> fórum.</li></ul>`],
  ["Colocação pronominal",`<ul><li><b>Próclise</b> (pronome antes do verbo) é obrigatória quando há palavra atrativa: negativas (não, nunca, jamais), pronomes relativos (que, quem, onde), conjunções subordinativas (quando, se, porque), advérbios sem vírgula, pronomes indefinidos (alguém, tudo) e em frases exclamativas ou optativas ("Deus o ajude").</li>
  <li><b>Ênclise</b> (depois do verbo): não se inicia frase com pronome oblíquo átono na norma-padrão. "Avise-me" e não "Me avise".</li>
  <li><b>Mesóclise</b>: com verbo no futuro do presente ou do pretérito sem palavra atrativa: "Far-se-á a audiência".</li>
  <li><b>Nunca</b> há ênclise com particípio: "tinha-me informado" ou "me tinha informado", nunca "tinha informado-me".</li></ul>`],
  ["Pontuação",`<ul><li>Não se separa por vírgula o sujeito do verbo nem o verbo de seus complementos.</li>
  <li>Adjunto adverbial deslocado (no início ou no meio) costuma vir com vírgula; se for curto, a vírgula é facultativa.</li>
  <li>Aposto explicativo e vocativo ficam entre vírgulas.</li>
  <li>Oração adjetiva <b>explicativa</b> tem vírgula ("Os servidores, que estudaram, passaram" = todos estudaram). A <b>restritiva</b> não tem ("Os servidores que estudaram passaram" = só os que estudaram). A vírgula muda o sentido: isso cai muito.</li></ul>`],
  ["Conectivos e interpretação",`<p>Grande parte das questões de interpretação pergunta que relação um conectivo estabelece, ou se uma reescrita mantém o sentido.</p>
  <ul><li><b>Oposição (adversativa):</b> mas, porém, contudo, todavia, entretanto, no entanto.</li>
  <li><b>Concessão:</b> embora, ainda que, mesmo que, apesar de (verbo no subjuntivo).</li>
  <li><b>Conclusão:</b> logo, portanto, por isso, assim (quando conclui).</li>
  <li><b>Causa:</b> porque, já que, visto que, uma vez que.</li>
  <li><b>Condição:</b> se, caso, desde que (com subjuntivo).</li>
  <li><b>Finalidade:</b> para que, a fim de que.</li></ul>
  <p>Na interpretação, responda pelo que <b>está no texto</b>. Alternativas que extrapolam, generalizam ("sempre", "todos") ou trazem opinião sua costumam ser as erradas.</p>`]],
 pegadinhas:["\"Haviam muitos processos\" está errado: haver = existir fica no singular.","\"Assistimos o jogo\" está errado na norma-padrão: assistir (ver) pede \"a\".","\"Me avise\" no início da frase está errado na norma-padrão.","Trocar \"embora\" por \"porque\" muda o sentido (concessão x causa).","Retirar as vírgulas de uma oração explicativa a transforma em restritiva e muda o sentido."],
 base:"Norma-padrão da língua portuguesa (gramática normativa). Edital TJSP 2026, conteúdo de Língua Portuguesa."},

"tj-penal":{
 resumo:"O edital cobra os crimes contra a fé pública (falsidades) e contra a Administração Pública. O segredo é decorar o verbo de cada crime: é ele que diferencia peculato, concussão, corrupção e prevaricação.",
 mapa:{centro:"Crimes contra a Administração",ramos:[
  ["Quem é funcionário (art. 327)",["exerce cargo, emprego ou função","mesmo transitório ou sem remuneração","equiparado: paraestatal e empresa contratada para atividade típica"]],
  ["Funcionário contra a Adm.",["peculato 312: apropriar/desviar","concussão 316: EXIGIR","corrupção passiva 317: solicitar/receber/aceitar promessa","prevaricação 319: interesse ou sentimento pessoal","advocacia administrativa 321"]],
  ["Particular contra a Adm.",["resistência 329: violência ou ameaça","desobediência 330","desacato 331","tráfico de influência 332","corrupção ativa 333: oferecer/prometer"]],
  ["Fé pública",["documento público 297","documento particular 298","falsidade ideológica 299","uso de documento falso 304"]],
  ["Adm. da Justiça",["denunciação caluniosa 339","comunicação falsa de crime 340","falso testemunho 342","coação no curso do processo 344","exercício arbitrário 345"]]]},
 secoes:[
  ["Quem é funcionário público para o Código Penal",`<p>Pelo <b>art. 327</b>, é funcionário público quem, <b>embora transitoriamente ou sem remuneração</b>, exerce cargo, emprego ou função pública. Um mesário ou um jurado, por exemplo, entram no conceito.</p>
  <p>O §1º <b>equipara</b> a funcionário quem trabalha em entidade paraestatal e quem trabalha em empresa contratada ou conveniada para executar atividade típica da Administração. O §2º aumenta a pena em um terço quando o autor ocupa cargo em comissão ou função de direção ou assessoramento.</p>`],
  ["Crimes do funcionário: diferencie pelo verbo",`<ul><li><b>Peculato (312):</b> o funcionário se <b>apropria</b> de dinheiro, valor ou bem de que tem a posse em razão do cargo, ou o <b>desvia</b>. Também há o peculato-furto (§1º: subtrai valendo-se da facilidade do cargo) e o <b>peculato culposo</b> (§2º: concorre culposamente para o crime de outro). No culposo, a reparação do dano <b>antes</b> da sentença irrecorrível extingue a punibilidade; <b>depois</b>, reduz a pena pela metade (§3º).</li>
  <li><b>Peculato mediante erro de outrem (313):</b> apropria-se de dinheiro que recebeu por erro de alguém.</li>
  <li><b>Concussão (316):</b> <b>exigir</b> vantagem indevida em razão da função. Há imposição, quase uma extorsão.</li>
  <li><b>Excesso de exação (316, §1º):</b> exigir tributo que sabe ou deveria saber indevido, ou cobrar de forma vexatória.</li>
  <li><b>Corrupção passiva (317):</b> <b>solicitar</b>, <b>receber</b> ou <b>aceitar promessa</b> de vantagem indevida.</li>
  <li><b>Prevaricação (319):</b> retardar, deixar de praticar ou praticar contra a lei ato de ofício para satisfazer <b>interesse ou sentimento pessoal</b>. Não há vantagem oferecida por outra pessoa.</li>
  <li><b>Condescendência criminosa (320):</b> deixar, por indulgência, de responsabilizar o subordinado que cometeu infração.</li>
  <li><b>Advocacia administrativa (321):</b> patrocinar interesse privado perante a Administração, valendo-se da qualidade de funcionário.</li></ul>`],
  ["Crimes do particular contra a Administração",`<ul><li><b>Resistência (329):</b> opor-se à execução de ato legal mediante <b>violência ou ameaça</b> ao funcionário.</li>
  <li><b>Desobediência (330):</b> desobedecer a ordem legal de funcionário público, sem violência.</li>
  <li><b>Desacato (331):</b> desacatar funcionário no exercício da função ou em razão dela.</li>
  <li><b>Tráfico de influência (332):</b> pedir ou obter vantagem a pretexto de influir em ato de funcionário.</li>
  <li><b>Corrupção ativa (333):</b> <b>oferecer ou prometer</b> vantagem indevida a funcionário para que ele pratique, omita ou retarde ato de ofício. É o "par" da corrupção passiva, mas um crime pode existir sem o outro.</li></ul>`],
  ["Falsidades (fé pública)",`<ul><li><b>Falsificação de documento público (297)</b> e <b>de documento particular (298)</b>: falsidade <b>material</b>, isto é, o documento é forjado ou alterado.</li>
  <li><b>Falsidade ideológica (299):</b> o documento é verdadeiro na forma, mas a <b>informação</b> é falsa (omitir declaração que devia constar ou inserir declaração falsa).</li>
  <li><b>Uso de documento falso (304):</b> fazer uso de qualquer dos papéis falsificados ou alterados.</li></ul>`],
  ["Crimes contra a Administração da Justiça",`<ul><li><b>Denunciação caluniosa (339):</b> dar causa a investigação ou processo contra alguém, imputando crime de que o sabe inocente.</li>
  <li><b>Comunicação falsa de crime (340):</b> provocar a ação da autoridade comunicando crime que sabe não ter ocorrido (sem apontar culpado).</li>
  <li><b>Autoacusação falsa (341)</b>, <b>falso testemunho ou falsa perícia (342)</b> e <b>coação no curso do processo (344)</b>.</li>
  <li><b>Exercício arbitrário das próprias razões (345):</b> fazer justiça pelas próprias mãos, ainda que a pretensão seja legítima.</li></ul>`]],
 pegadinhas:["Exigiu = concussão; solicitou = corrupção passiva.","Prevaricação não envolve vantagem paga por terceiro: o motivo é interesse ou sentimento pessoal.","Peculato culposo: reparar o dano antes da sentença irrecorrível extingue a punibilidade; depois, só reduz a pena pela metade.","Funcionário público para fins penais inclui quem atua sem remuneração ou de forma transitória.","Falsidade ideológica = conteúdo falso em documento formalmente verdadeiro."],
 base:"Código Penal, arts. 293 a 359 (recortes do edital TJSP 2026)."},

"tj-ppenal":{
 resumo:"Processo Penal no TJSP é muito prático: quem atua no processo, como o réu é citado, qual procedimento seguir, prazos dos recursos e os institutos do Juizado Especial Criminal.",
 mapa:{centro:"Processo Penal",ramos:[
  ["Sujeitos",["juiz: polícia da audiência","MP","defensor obrigatório (261)","impedimento x suspeição"]],
  ["Citação",["pessoal por mandado","hora certa se ocultar (362)","edital se não encontrado","art. 366: suspende processo e prescrição"]],
  ["Procedimentos",["ordinário: pena máx ≥ 4 anos","sumário: < 4 anos","sumaríssimo: menor potencial","júri: crimes dolosos contra a vida"]],
  ["Recursos",["apelação: 5 dias","RESE: 5 dias","embargos de declaração: 2 dias","revisão criminal","habeas corpus"]],
  ["JECrim (9.099)",["pena máx ≤ 2 anos","composição civil","transação penal","sursis processual: pena mín ≤ 1 ano"]]]},
 secoes:[
  ["Juiz, MP e defensor",`<ul><li>O juiz mantém a ordem nas audiências (poder de polícia, art. 251).</li>
  <li><b>Impedimento (252)</b> tem hipóteses objetivas (ex.: ter atuado como advogado no processo, parente que atuou). <b>Suspeição (254)</b> envolve relação subjetiva (amigo íntimo, inimigo capital, aconselhou a parte).</li>
  <li><b>Nenhum acusado será processado ou julgado sem defensor</b> (art. 261), mesmo ausente ou foragido. Se não tiver advogado, o juiz nomeia um (263).</li>
  <li>As regras de suspeição se estendem, no que couber, aos serventuários e funcionários da justiça (274).</li></ul>`],
  ["Citação e intimação",`<ul><li>A regra é a citação <b>pessoal, por mandado</b>, cumprida pelo oficial de justiça (351). Se o réu está em outra comarca, expede-se carta precatória (353); no exterior em lugar conhecido, carta rogatória (368).</li>
  <li><b>Hora certa (362):</b> se o réu se oculta, o oficial certifica e cita com hora certa, como no CPC. Se o réu não comparecer, recebe defensor dativo.</li>
  <li><b>Edital (361):</b> quando o réu não é encontrado.</li>
  <li><b>Art. 366:</b> citado por edital, se o réu não comparecer nem constituir advogado, <b>ficam suspensos o processo e o prazo prescricional</b>. O juiz pode antecipar provas urgentes e decretar a preventiva, se cabível.</li></ul>`],
  ["Procedimentos",`<p>O art. 394 divide o procedimento comum pela <b>pena máxima</b> do crime:</p>
  <ul><li><b>Ordinário:</b> pena máxima igual ou superior a 4 anos. Denúncia → recebimento → citação → <b>resposta escrita em 10 dias</b> (396) → possibilidade de absolvição sumária (397) → audiência de instrução e julgamento em até 60 dias. Até 8 testemunhas por parte.</li>
  <li><b>Sumário:</b> pena máxima inferior a 4 anos. Audiência em até 30 dias; até 5 testemunhas por parte.</li>
  <li><b>Sumaríssimo:</b> infrações de menor potencial ofensivo, na Lei 9.099/95.</li>
  <li><b>Júri:</b> crimes dolosos contra a vida, em duas fases. Na primeira, o juiz pode pronunciar, impronunciar, desclassificar ou absolver sumariamente. Na segunda, julga o Conselho de Sentença, com 7 jurados sorteados entre os 25 convocados.</li></ul>`],
  ["Recursos",`<ul><li><b>Apelação (593):</b> prazo de 5 dias, contra sentenças de condenação ou absolvição.</li>
  <li><b>Recurso em sentido estrito (581):</b> prazo de 5 dias, contra decisões listadas na lei, como a que não recebe a denúncia.</li>
  <li><b>Embargos de declaração (619):</b> 2 dias, contra ambiguidade, obscuridade, contradição ou omissão.</li>
  <li><b>Revisão criminal (621):</b> contra condenação transitada em julgado, a qualquer tempo, só em favor do réu.</li>
  <li><b>Habeas corpus (647):</b> sempre que alguém sofrer ou estiver ameaçado de sofrer violência ou coação ilegal na liberdade de ir e vir.</li></ul>`],
  ["Juizado Especial Criminal (Lei 9.099/95)",`<ul><li><b>Menor potencial ofensivo (61):</b> contravenções e crimes com pena máxima de até 2 anos.</li>
  <li>Critérios: oralidade, informalidade, economia processual e celeridade (62).</li>
  <li><b>Composição civil dos danos (74):</b> acordo homologado, na ação privada ou pública condicionada, vale como renúncia ao direito de queixa ou representação.</li>
  <li><b>Transação penal (76):</b> o MP propõe pena restritiva de direitos ou multa, sem processo. Não cabe, por exemplo, para quem foi beneficiado nos últimos 5 anos.</li>
  <li><b>Lesão corporal leve ou culposa (88):</b> ação depende de representação.</li>
  <li><b>Suspensão condicional do processo (89):</b> crimes com pena <b>mínima</b> de até 1 ano, por 2 a 4 anos.</li>
  <li>Recurso de apelação no JECrim: prazo de 10 dias (82).</li></ul>`]],
 pegadinhas:["Menor potencial ofensivo olha a pena MÁXIMA (até 2 anos); sursis processual olha a pena MÍNIMA (até 1 ano).","Procedimento ordinário: pena máxima de 4 anos ou mais (\"igual ou superior\").","Apelação no CPP: 5 dias; no JECrim: 10 dias.","Embargos de declaração no CPP: 2 dias (no CPC são 5).","Art. 366 suspende o processo E a prescrição."],
 base:"Código de Processo Penal (arts. 251–258, 261–267, 274, 351–372, 394–497, 531–538, 574–667) e Lei 9.099/95 (arts. 60–83, 88 e 89)."},

"tj-pcivil":{
 resumo:"Processo Civil é a matéria do dia a dia do cartório: prazos, citação e intimação, tutela provisória, procedimento comum e recursos. Prazos em dias úteis e a lista de recursos caem em toda prova.",
 mapa:{centro:"Processo Civil",ramos:[
  ["Juiz",["impedimento 144 (objetivo)","suspeição 145 (subjetivo)","vale para auxiliares (148)"]],
  ["Prazos",["dias úteis (219)","suspensão 20/12 a 20/01 (220)","exclui o 1º dia, inclui o último","Fazenda, MP, Defensoria: em dobro"]],
  ["Comunicação",["citação: preferência eletrônica (246)","hora certa (252)","edital (256)","intimação"]],
  ["Tutela provisória",["urgência: probabilidade + perigo","evidência: sem perigo","antecipada pode estabilizar (304)"]],
  ["Procedimento comum",["petição inicial 319","conciliação 334","contestação 15 dias","sentença 485/487"]],
  ["Recursos",["15 dias úteis","embargos de declaração: 5 dias","apelação, agravo de instrumento","ED interrompem o prazo"]],
  ["Juizados",["JEC: até 40 SM","sem advogado até 20 SM","JEFaz: até 60 SM"]]]},
 secoes:[
  ["Impedimento e suspeição",`<p>O <b>impedimento (art. 144)</b> traz situações objetivas que proíbem o juiz de atuar: por exemplo, quando ele já atuou no processo como advogado ou quando parte é seu cônjuge ou parente. A <b>suspeição (art. 145)</b> envolve relações subjetivas: amigo íntimo ou inimigo de alguma das partes, quem recebeu presentes, quem aconselhou a parte. As mesmas causas se aplicam ao MP e aos auxiliares da justiça, como escrivão e oficial de justiça (art. 148).</p>`],
  ["Atos e prazos",`<ul><li>Atos processuais se realizam em dias úteis, das 6h às 20h (art. 212).</li>
  <li>Prazos em dias contam <b>somente dias úteis</b> (219). Exclui-se o dia do começo e inclui-se o do vencimento (224).</li>
  <li>De <b>20 de dezembro a 20 de janeiro</b>, inclusive, os prazos ficam suspensos (220).</li>
  <li>Fazenda Pública, Ministério Público e Defensoria Pública têm <b>prazo em dobro</b> para todas as manifestações (183, 180, 186).</li>
  <li>Litisconsortes com procuradores diferentes, de escritórios distintos, também têm prazo em dobro, mas não em autos eletrônicos (229).</li>
  <li>Sem prazo fixado por lei ou pelo juiz, o prazo é de 5 dias (218, §3º).</li></ul>`],
  ["Citação e intimação",`<ul><li><b>Citação</b> é o ato que convoca o réu para integrar o processo (238). Desde 2021, é feita <b>preferencialmente por meio eletrônico</b> (246). Também pode ser pelo correio, por oficial de justiça, pelo escrivão (se o citando comparecer em cartório) ou por edital.</li>
  <li><b>Hora certa (252):</b> se o oficial procurar o réu duas vezes sem encontrá-lo e houver suspeita de ocultação, intima pessoa da família ou vizinho de que voltará no dia útil seguinte, na hora marcada, para fazer a citação.</li>
  <li><b>Edital (256):</b> réu desconhecido ou incerto, lugar ignorado, incerto ou inacessível.</li>
  <li><b>Intimação</b> é o ato que dá ciência a alguém dos atos e termos do processo (269).</li></ul>`],
  ["Tutela provisória",`<ul><li><b>Urgência (300):</b> exige <b>probabilidade do direito</b> e <b>perigo de dano ou risco ao resultado útil do processo</b>. Pode ser cautelar (protege o resultado) ou antecipada (adianta o próprio pedido). A antecipada não é concedida se houver perigo de irreversibilidade.</li>
  <li><b>Estabilização (304):</b> a tutela antecipada requerida em caráter antecedente se torna estável se não houver recurso contra a decisão que a concedeu.</li>
  <li><b>Evidência (311):</b> independe de perigo; cabe, por exemplo, quando há abuso do direito de defesa ou tese firmada em julgamento de casos repetitivos.</li></ul>`],
  ["Procedimento comum",`<ul><li><b>Petição inicial</b> com os requisitos do art. 319. Se faltar algo, o juiz manda emendar em 15 dias (321).</li>
  <li><b>Improcedência liminar (332):</b> o juiz pode julgar improcedente antes de citar o réu, em hipóteses como pedido contrário a súmula do STF ou STJ.</li>
  <li><b>Audiência de conciliação ou mediação (334)</b>, designada com antecedência mínima de 30 dias, com citação do réu pelo menos 20 dias antes.</li>
  <li><b>Contestação</b> em 15 dias (335). Se o réu não contestar, ocorre a <b>revelia</b>: presumem-se verdadeiros os fatos alegados pelo autor (344), com exceções.</li>
  <li><b>Sentença</b> sem resolução do mérito (485) ou com resolução do mérito (487).</li>
  <li>Cumprimento de sentença de pagar quantia: o devedor é intimado a pagar em 15 dias; se não pagar, multa de 10% e honorários de 10% (523).</li></ul>`],
  ["Recursos",`<ul><li>Lista do art. 994: apelação, agravo de instrumento, agravo interno, embargos de declaração, recurso ordinário, recurso especial, recurso extraordinário, agravo em recurso especial ou extraordinário e embargos de divergência.</li>
  <li>Prazo: <b>15 dias</b>, exceto embargos de declaração, que têm <b>5 dias</b> (1.003, §5º, e 1.023).</li>
  <li><b>Apelação</b>: contra sentença. <b>Agravo de instrumento</b>: contra decisões interlocutórias da lista do art. 1.015, como as que tratam de tutela provisória.</li>
  <li><b>Embargos de declaração</b> (1.022): obscuridade, contradição, omissão ou erro material. Eles <b>interrompem</b> o prazo dos outros recursos (1.026).</li></ul>`],
  ["Juizados Especiais",`<ul><li><b>Juizado Especial Cível (Lei 9.099/95):</b> causas de até 40 salários mínimos. Até 20 salários mínimos, o advogado é facultativo (9). Não podem ser partes, entre outros, o incapaz, o preso e as pessoas jurídicas de direito público (8).</li>
  <li><b>Juizado da Fazenda Pública (Lei 12.153/09):</b> causas de até 60 salários mínimos contra Estados, DF, Municípios e suas autarquias, fundações e empresas públicas. Podem ser autores pessoas físicas, microempresas e empresas de pequeno porte.</li></ul>`]],
 pegadinhas:["Prazo processual conta dias úteis, não corridos.","Embargos de declaração: 5 dias no CPC, 2 dias no CPP.","Embargos de declaração INTERROMPEM o prazo (recomeça do zero), não apenas suspendem.","Prazo em dobro para litisconsortes não vale em processo eletrônico.","JEC: teto de 40 salários mínimos; sem advogado só até 20."],
 base:"CPC (arts. 144–155, 188–275, 294–311, 318–538, 994–1.026), Lei 9.099/95 (arts. 3º a 19) e Lei 12.153/09."},

"tj-const":{
 resumo:"O edital recorta três blocos da Constituição: direitos fundamentais (art. 5º), direitos sociais e nacionalidade; administração pública e servidores (arts. 37 a 41); e a lista de órgãos do Judiciário (art. 92).",
 mapa:{centro:"Constituição Federal",ramos:[
  ["Direitos individuais (art. 5º)",["igualdade e legalidade","casa: inviolável","sigilo das comunicações","não há juízo de exceção"]],
  ["Remédios",["habeas corpus: liberdade","mandado de segurança: direito líquido e certo","habeas data: informação pessoal","mandado de injunção: falta de norma","ação popular: cidadão"]],
  ["Direitos sociais",["art. 6º: educação, saúde, alimentação...","art. 7º: trabalhadores"]],
  ["Nacionalidade",["nato x naturalizado","cargos privativos de nato","perda"]],
  ["Administração Pública",["LIMPE","concurso público","acumulação de cargos","estabilidade em 3 anos"]],
  ["Judiciário (art. 92)",["STF, CNJ, STJ, TST","tribunais federais, do trabalho, eleitorais, militares","tribunais dos Estados e do DF","MP não é órgão do Judiciário"]]]},
 secoes:[
  ["Direitos e garantias individuais (art. 5º)",`<ul><li>Todos são iguais perante a lei. Ninguém é obrigado a fazer ou deixar de fazer algo senão em virtude de lei (legalidade).</li>
  <li><b>Casa (XI):</b> só se entra sem consentimento em flagrante delito, desastre, para prestar socorro ou, <b>durante o dia</b>, por ordem judicial.</li>
  <li><b>Sigilo (XII):</b> correspondência e comunicações são invioláveis; a quebra das comunicações telefônicas depende de ordem judicial, para investigação criminal ou instrução processual penal.</li>
  <li>Não haverá juízo ou tribunal de exceção (XXXVII). Ninguém será processado nem sentenciado senão pela autoridade competente (LIII).</li>
  <li>Contraditório e ampla defesa são assegurados aos litigantes em processo judicial ou administrativo (LV).</li>
  <li>Não há pena de morte (salvo guerra declarada), de caráter perpétuo, de trabalhos forçados, de banimento nem cruel (XLVII).</li></ul>`],
  ["Remédios constitucionais",`<ul><li><b>Habeas corpus:</b> protege a liberdade de locomoção. Gratuito.</li>
  <li><b>Mandado de segurança:</b> protege direito líquido e certo não amparado por HC ou habeas data, contra ilegalidade ou abuso de autoridade.</li>
  <li><b>Habeas data:</b> conhecer ou retificar informações sobre a própria pessoa em bancos de dados de entidades governamentais ou de caráter público. Gratuito.</li>
  <li><b>Mandado de injunção:</b> quando a falta de norma regulamentadora torna inviável o exercício de direitos constitucionais.</li>
  <li><b>Ação popular:</b> qualquer <b>cidadão</b> pode propor para anular ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural. O autor fica isento de custas, salvo má-fé.</li></ul>`],
  ["Direitos sociais e nacionalidade",`<p><b>Art. 6º:</b> são direitos sociais a educação, a saúde, a alimentação, o trabalho, a moradia, o transporte, o lazer, a segurança, a previdência social, a proteção à maternidade e à infância e a assistência aos desamparados.</p>
  <p><b>Brasileiros natos (art. 12, I):</b> nascidos no Brasil (ainda que de pais estrangeiros, desde que estes não estejam a serviço de seu país); nascidos no exterior de pai ou mãe brasileiros a serviço do Brasil; e nascidos no exterior de pai ou mãe brasileiros, desde que registrados em repartição brasileira competente ou que venham residir no Brasil e optem pela nacionalidade.</p>
  <p><b>Cargos privativos de brasileiro nato (§3º):</b> Presidente e Vice-Presidente da República, Presidente da Câmara, Presidente do Senado, Ministro do STF, carreira diplomática, oficial das Forças Armadas e Ministro de Estado da Defesa.</p>`],
  ["Administração Pública e servidores (arts. 37 a 41)",`<ul><li>Princípios (<b>LIMPE</b>): legalidade, impessoalidade, moralidade, publicidade e eficiência.</li>
  <li>Investidura em cargo ou emprego público depende de <b>concurso</b>, ressalvados os cargos em comissão de livre nomeação e exoneração. O concurso vale até 2 anos, prorrogável uma vez por igual período.</li>
  <li><b>Acumulação remunerada</b> é proibida, salvo, com compatibilidade de horários: dois cargos de professor; um de professor com outro técnico ou científico; dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas.</li>
  <li><b>Estabilidade (41):</b> após 3 anos de efetivo exercício, com avaliação especial de desempenho. O estável só perde o cargo por sentença judicial transitada em julgado, processo administrativo com ampla defesa ou avaliação periódica de desempenho, na forma de lei complementar.</li></ul>`],
  ["Órgãos do Poder Judiciário (art. 92)",`<p>São órgãos do Judiciário: o Supremo Tribunal Federal; o Conselho Nacional de Justiça; o Superior Tribunal de Justiça; o Tribunal Superior do Trabalho; os Tribunais Regionais Federais e juízes federais; os Tribunais e juízes do Trabalho; os Tribunais e juízes Eleitorais; os Tribunais e juízes Militares; e os Tribunais e juízes dos Estados e do Distrito Federal e Territórios.</p>
  <p>Atenção: o CNJ é órgão do Judiciário, mas não julga processos. O <b>Ministério Público</b> e a <b>Defensoria</b> <b>não</b> são órgãos do Judiciário: são funções essenciais à Justiça.</p>`]],
 pegadinhas:["Ordem judicial autoriza entrar na casa só durante o dia.","Senador e Deputado não precisam ser natos; os Presidentes das Casas, sim.","CNJ está no art. 92; MP não está.","Estabilidade: 3 anos de exercício + avaliação especial de desempenho.","Ação popular é do cidadão (eleitor), não de qualquer pessoa."],
 base:"Constituição Federal: Título II (caps. I a III), Título III (cap. VII, seções I e II) e art. 92."},

"tj-adm":{
 resumo:"Dois diplomas: o Estatuto dos Funcionários Públicos Civis do Estado de São Paulo (Lei 10.261/68), com deveres, proibições, penas e processo disciplinar; e a Lei de Improbidade (Lei 8.429/92), reformada em 2021.",
 mapa:{centro:"Direito Administrativo",ramos:[
  ["Deveres (241)",["assiduidade e pontualidade","cumprir ordens (salvo manifestamente ilegais)","sigilo","urbanidade","zelar pelo material"]],
  ["Penas (251)",["repreensão","suspensão até 90 dias","multa","demissão","demissão a bem do serviço público","cassação de aposentadoria/disponibilidade"]],
  ["Apuração",["sindicância: repreensão, suspensão, multa","processo: demissão e cassação","contraditório e ampla defesa"]],
  ["Prescrição (261)",["2 anos: repreensão, suspensão, multa","5 anos: demissão e cassação","conta do dia da falta"]],
  ["Improbidade (8.429)",["exige dolo","enriquecimento ilícito (9)","dano ao erário (10)","princípios (11)","prescrição: 8 anos"]]]},
 secoes:[
  ["Deveres e proibições do servidor paulista",`<p><b>Deveres (art. 241):</b> ser assíduo e pontual; cumprir as ordens superiores, representando quando forem manifestamente ilegais; desempenhar com zelo as atribuições; guardar sigilo sobre os assuntos da repartição; levar ao conhecimento da autoridade superior as irregularidades de que tiver ciência; tratar as pessoas com urbanidade; zelar pela conservação do material público.</p>
  <p><b>Proibições (arts. 242 e 243):</b> entre outras, retirar documentos ou objetos da repartição sem permissão; tratar de interesses particulares na repartição; usar material público em serviço particular; praticar usura; atuar como procurador ou intermediário perante repartição pública, salvo para cônjuge ou parente até o 2º grau; valer-se da função para obter proveito pessoal.</p>`],
  ["Penas disciplinares",`<ul><li><b>Repreensão (253):</b> por escrito, em casos de indisciplina ou falta de cumprimento dos deveres.</li>
  <li><b>Suspensão (254):</b> até <b>90 dias</b>, em caso de falta grave ou reincidência. Pode ser convertida em multa.</li>
  <li><b>Multa (255):</b> nos casos previstos em lei ou regulamento.</li>
  <li><b>Demissão (256):</b> entre as hipóteses, procedimento irregular de natureza grave, ineficiência (quando não houver readaptação possível), aplicação indevida de dinheiros públicos e <b>inassiduidade</b>: mais de 15 dias consecutivos de ausência sem causa justificável, ou mais de 20 dias úteis intercalados no ano.</li>
  <li><b>Demissão a bem do serviço público (257):</b> casos mais graves, como crime contra a Administração, a fé pública ou a Fazenda Estadual; receber propinas ou comissões; lesar o patrimônio público; insubordinação grave; ofensas físicas em serviço (salvo legítima defesa); improbidade.</li>
  <li><b>Cassação de aposentadoria ou disponibilidade (259):</b> se o inativo tiver praticado, em atividade, falta grave punível com demissão, entre outras hipóteses.</li></ul>
  <p>Na aplicação, consideram-se a natureza e a gravidade da infração e os danos que dela decorram para o serviço (252).</p>`],
  ["Como a falta é apurada",`<ul><li>A apuração é feita por <b>sindicância</b> ou <b>processo administrativo</b>, sempre com contraditório e ampla defesa (268).</li>
  <li><b>Sindicância (269):</b> quando a falta pode levar a repreensão, suspensão ou multa.</li>
  <li><b>Processo administrativo (270):</b> obrigatório quando a falta pode levar a demissão, demissão a bem do serviço público ou cassação.</li>
  <li>Se a autoria ou a infração não estiverem claras, faz-se antes uma <b>apuração preliminar</b>, a ser concluída em 30 dias (265).</li>
  <li>Contra a decisão que aplica penalidade cabe <b>recurso uma única vez</b>, em 30 dias, sem efeito suspensivo. A <b>revisão</b> pode ser pedida a qualquer tempo diante de fatos novos e não pode agravar a pena.</li></ul>`],
  ["Prescrição disciplinar",`<ul><li><b>2 anos:</b> repreensão, suspensão ou multa.</li>
  <li><b>5 anos:</b> demissão, demissão a bem do serviço público e cassação.</li>
  <li>Se a falta também for crime, vale o prazo da lei penal quando for maior que 5 anos.</li>
  <li>O prazo corre do dia em que a falta foi cometida (nas faltas continuadas ou permanentes, do dia em que cessaram). A portaria que instaura sindicância ou processo <b>interrompe</b> a prescrição.</li></ul>`],
  ["Improbidade administrativa (Lei 8.429/92, após a Lei 14.230/21)",`<ul><li>Todo ato de improbidade exige <b>dolo</b>: não existe mais improbidade culposa.</li>
  <li><b>Art. 9º – enriquecimento ilícito:</b> auferir vantagem patrimonial indevida em razão do cargo (ex.: receber dinheiro para omitir ato de ofício).</li>
  <li><b>Art. 10 – prejuízo ao erário:</b> ação ou omissão que cause perda patrimonial, desvio ou dilapidação de bens.</li>
  <li><b>Art. 11 – violação de princípios:</b> o rol de condutas passou a ser <b>taxativo</b>.</li>
  <li><b>Sanções (12):</b> perda dos bens acrescidos ilicitamente, ressarcimento, perda da função, suspensão dos direitos políticos (até 14 anos no art. 9º; até 12 no art. 10), multa e proibição de contratar com o poder público. No art. 11 não há suspensão de direitos políticos.</li>
  <li><b>Prescrição (23):</b> 8 anos, contados da ocorrência do fato (ou do dia em que cessou a permanência).</li></ul>`]],
 pegadinhas:["\"Advertência\" não existe no Estatuto paulista: a pena mais leve é a repreensão.","Suspensão no Estatuto paulista vai até 90 dias.","Inassiduidade = mais de 15 dias consecutivos ou mais de 20 dias úteis intercalados no ano.","Sindicância serve para penas leves; demissão exige processo administrativo.","Improbidade culposa deixou de existir em 2021."],
 base:"Lei estadual 10.261/1968 (arts. 1º–86, 171–175, 239–323) e Lei 8.429/1992 com a redação da Lei 14.230/2021."},

"tj-interna":{
 resumo:"Legislação interna é exclusiva do cargo de Escrevente. São normas próprias do TJSP; a prova costuma cobrar a literalidade, então o estudo deve ser feito no texto oficial de cada norma. Aqui está o mapa do que cada uma regula.",
 mapa:{centro:"Legislação interna TJSP",ramos:[
  ["Res. 850/2021",["teletrabalho dos servidores"]],
  ["Res. 963/2025",["sistema eproc","processo eletrônico"]],
  ["LC 1.111/2010",["Plano de Cargos e Carreiras","servidores do TJSP"]],
  ["Regimento Interno",["organização do Tribunal","Órgão Especial: 25 desembargadores"]],
  ["NSCGJ",["Normas da Corregedoria","rotina dos ofícios judiciais"]]]},
 secoes:[
  ["O que cada norma regula",`<ul><li><b>Resolução TJSP 850/2021:</b> disciplina o <b>teletrabalho</b> dos servidores do Tribunal.</li>
  <li><b>Resolução TJSP 963/2025:</b> trata do <b>eproc</b>, o sistema de processo judicial eletrônico adotado pelo TJSP.</li>
  <li><b>Lei Complementar estadual 1.111/2010:</b> institui o <b>Plano de Cargos e Carreiras</b> dos servidores do Tribunal de Justiça.</li>
  <li><b>Regimento Interno do TJSP:</b> organização e funcionamento do Tribunal. O <b>Órgão Especial</b>, previsto no art. 93, XI, da Constituição para tribunais com mais de 25 julgadores, tem 25 desembargadores no TJSP: metade por antiguidade e metade por eleição do Tribunal Pleno.</li>
  <li><b>Normas de Serviço da Corregedoria Geral da Justiça (NSCGJ):</b> padronizam a rotina dos ofícios de justiça (cartórios judiciais) e dos serviços extrajudiciais.</li></ul>`],
  ["Como estudar",`<p>Essas normas não têm "teoria" por trás: a banca cobra o que está escrito. Leia cada uma no texto oficial publicado pelo TJSP e faça os treinos desta matéria no app. Não confie em resumos que não citem o artigo.</p>`]],
 pegadinhas:["Teletrabalho = Res. 850/2021; eproc = Res. 963/2025. A prova troca os números.","LC 1.111/2010 é plano de carreira, não estatuto disciplinar (o disciplinar é a Lei 10.261/68).","Órgão Especial do TJSP: 25 membros."],
 base:"Edital TJSP 2026 (Escrevente), item de Legislação interna; CF, art. 93, XI."},

"tj-civil":{
 resumo:"Para Oficial de Justiça, o Direito Civil cobrado está na Parte Geral do Código: pessoas, capacidade, domicílio, bens e prescrição. São regras muito objetivas.",
 mapa:{centro:"Direito Civil – Parte Geral",ramos:[
  ["Pessoa natural",["personalidade: nascimento com vida","nascituro tem direitos resguardados","fim: morte"]],
  ["Capacidade",["absolutamente incapaz: < 16 anos","relativamente incapaz: 16–18, ébrios, pródigos...","emancipação"]],
  ["Domicílio",["residência com ânimo definitivo","várias residências: qualquer uma","necessário: incapaz, servidor, militar, preso"]],
  ["Bens",["móveis x imóveis","benfeitorias: necessárias, úteis, voluptuárias","públicos: uso comum, especial, dominicais"]],
  ["Prescrição",["geral: 10 anos","reparação civil: 3 anos","prescrição: pretensão","decadência: direito"]]]},
 secoes:[
  ["Pessoa e capacidade",`<ul><li>A personalidade civil começa do <b>nascimento com vida</b>; a lei põe a salvo, desde a concepção, os direitos do nascituro (art. 2º).</li>
  <li><b>Absolutamente incapazes (3º):</b> apenas os <b>menores de 16 anos</b>.</li>
  <li><b>Relativamente incapazes (4º):</b> maiores de 16 e menores de 18; ébrios habituais e viciados em tóxico; quem, por causa transitória ou permanente, não pode exprimir sua vontade; e os pródigos.</li>
  <li><b>Emancipação (5º, parágrafo único):</b> por concessão dos pais (a partir dos 16, por instrumento público, sem precisar de juiz); por sentença, ouvido o tutor; pelo casamento; pelo exercício de emprego público efetivo; pela colação de grau em curso superior; por estabelecimento civil ou comercial ou relação de emprego que dê economia própria ao maior de 16.</li></ul>`],
  ["Domicílio",`<ul><li>Domicílio da pessoa natural é o lugar onde ela estabelece sua residência <b>com ânimo definitivo</b> (70). Se tiver várias residências, qualquer delas vale (71).</li>
  <li><b>Domicílio necessário (76):</b> o incapaz tem o do seu representante; o servidor público, o lugar onde exerce permanentemente suas funções; o militar, onde serve; o preso, onde cumpre a sentença.</li></ul>`],
  ["Bens",`<ul><li><b>Benfeitorias (96):</b> <b>necessárias</b> conservam o bem ou evitam que se deteriore; <b>úteis</b> aumentam ou facilitam o uso; <b>voluptuárias</b> são de mero deleite ou recreio.</li>
  <li><b>Bens públicos (99):</b> de uso comum do povo (rios, ruas, praças), de uso especial (prédios de serviço público, como o fórum) e dominicais (patrimônio disponível do ente).</li>
  <li>Bens de uso comum e de uso especial são inalienáveis enquanto conservarem essa qualificação (100); os dominicais podem ser alienados, observada a lei (101).</li>
  <li><b>Bens públicos não estão sujeitos a usucapião</b> (102).</li></ul>`],
  ["Prescrição e decadência",`<ul><li>Violado o direito, nasce para o titular a <b>pretensão</b>, que se extingue pela prescrição (189).</li>
  <li>Prazo geral: <b>10 anos</b> (205). Reparação civil: <b>3 anos</b> (206, §3º, V).</li>
  <li>Os prazos de prescrição <b>não podem ser alterados por acordo</b> das partes (192).</li>
  <li>Não corre prescrição entre cônjuges na constância da sociedade conjugal nem contra os absolutamente incapazes (197 e 198).</li>
  <li>A interrupção da prescrição só pode ocorrer <b>uma vez</b> (202).</li>
  <li><b>Decadência</b> extingue o próprio direito. A decadência fixada em lei não pode ser renunciada e o juiz deve conhecê-la de ofício (209 e 210).</li></ul>`]],
 pegadinhas:["Hoje só o menor de 16 anos é absolutamente incapaz.","Bem público não se adquire por usucapião, nem o dominical.","Prescrição geral é de 10 anos, não 20 (o prazo de 20 era do Código de 1916).","Interrupção da prescrição: uma única vez.","Servidor público tem domicílio necessário no lugar onde exerce permanentemente as funções."],
 base:"Código Civil (Lei 10.406/2002), Parte Geral."},

"tj-especial":{
 resumo:"Legislação específica do Oficial de Justiça: execução fiscal (Lei 6.830/80), cumprimento digital de atos (Res. CNJ 354/2020), taxa judiciária paulista (Lei 11.608/03) e as Normas da Corregedoria. A execução fiscal é a parte mais cobrada.",
 mapa:{centro:"Legislação do Oficial",ramos:[
  ["LEF – art. 1º e 2º",["cobra a Dívida Ativa","União, Estados, DF, Municípios e autarquias","CPC só subsidiário","CDA = título executivo"]],
  ["LEF – art. 7º",["despacho já ordena:","citação, penhora, arresto","registro e avaliação"]],
  ["LEF – art. 8º",["citação para pagar ou garantir","prazo: 5 dias","regra: correio com AR"]],
  ["LEF – art. 11",["1º dinheiro","títulos","pedras e metais preciosos","imóveis → ... → direitos e ações"]],
  ["LEF – art. 37",["oficial: diligências em 10 dias","auxiliar que prejudicar a execução responde"]],
  ["Outras normas",["CNJ 354: atos digitais","Lei 11.608: taxa judiciária","NSCGJ: rotina do oficial"]]]},
 secoes:[
  ["Execução fiscal: o que é",`<p>A Lei 6.830/80 (LEF) rege a cobrança judicial da <b>Dívida Ativa</b> da União, dos Estados, do DF, dos Municípios e de suas autarquias; o CPC se aplica só de forma <b>subsidiária</b> (art. 1º). A Dívida Ativa abrange créditos tributários e não tributários (art. 2º), e a inscrição gera a <b>Certidão de Dívida Ativa (CDA)</b>, título que embasa a execução.</p>`],
  ["Do despacho à penhora",`<ul><li><b>Art. 7º:</b> o despacho do juiz que defere a inicial já importa ordem para <b>citação</b>; <b>penhora</b>, se não houver pagamento nem garantia; <b>arresto</b>, se o executado não tiver domicílio ou se ocultar; <b>registro</b> da penhora ou do arresto; e <b>avaliação</b> dos bens.</li>
  <li><b>Art. 8º:</b> o executado é citado para, em <b>5 dias</b>, pagar a dívida com juros, multa de mora e encargos, ou garantir a execução. A citação, em regra, é feita <b>pelo correio, com aviso de recebimento</b>, se a Fazenda não pedir outra forma.</li>
  <li><b>Art. 11 – ordem de penhora:</b> 1) dinheiro; 2) título da dívida pública e título de crédito com cotação em bolsa; 3) pedras e metais preciosos; 4) imóveis; 5) navios e aeronaves; 6) veículos; 7) móveis ou semoventes; 8) direitos e ações.</li>
  <li><b>Art. 37:</b> o auxiliar da justiça que, por ação ou omissão, culposa ou dolosa, prejudicar a execução responde civil, penal e administrativamente. O <b>oficial de justiça deve cumprir as diligências em 10 dias</b>, salvo força maior justificada ao juízo.</li></ul>`],
  ["Demais normas do edital",`<ul><li><b>Resolução CNJ 354/2020:</b> regula o <b>cumprimento digital</b> de atos processuais e de ordens judiciais, como audiências por videoconferência e comunicação de atos por meio eletrônico.</li>
  <li><b>Lei estadual 11.608/2003:</b> dispõe sobre a <b>taxa judiciária</b> paulista, devida pelos serviços públicos de natureza forense.</li>
  <li><b>NSCGJ:</b> as Normas da Corregedoria trazem a rotina do oficial de justiça no TJSP (distribuição e devolução de mandados, certidões).</li></ul>
  <p>Para essas três normas, a prova cobra o texto: estude a literalidade na fonte oficial.</p>`]],
 pegadinhas:["Prazo do executado na LEF: 5 dias (não 3, como na execução do CPC).","Na LEF a citação é, em regra, pelo correio com AR.","Dinheiro é o primeiro da ordem de penhora; direitos e ações, o último.","O oficial tem 10 dias para cumprir as diligências na execução fiscal."],
 base:"Lei 6.830/80 (arts. 1º, 2º, 7º, 8º, 11 e 37), Res. CNJ 354/2020, Lei estadual 11.608/03 e NSCGJ."},

"tj-atual":{
 resumo:"O bloco junta Atualidades (fatos a partir de 2026) e o Estatuto da Pessoa com Deficiência (Lei 13.146/15). O Estatuto é previsível e vale ponto certo; Atualidades se estuda acompanhando o noticiário.",
 mapa:{centro:"Estatuto da Pessoa com Deficiência",ramos:[
  ["Conceito (art. 2º)",["impedimento de longo prazo","físico, mental, intelectual ou sensorial","+ barreiras = deficiência","avaliação biopsicossocial"]],
  ["Igualdade (arts. 4º e 5º)",["discriminação inclui recusa de adaptação razoável","proteção contra negligência e violência"]],
  ["Capacidade (art. 6º)",["pode casar e ter união estável","decide sobre filhos","exerce guarda, tutela e adoção"]],
  ["Prioridade (art. 9º)",["atendimento prioritário","tramitação processual"]],
  ["Trabalho (34–38)",["livre escolha","ambiente acessível","sem exigência de aptidão plena"]],
  ["Justiça (79–87)",["acesso à justiça","curatela: extraordinária","só atos patrimoniais e negociais","tomada de decisão apoiada"]]]},
 secoes:[
  ["Conceito e princípios",`<p>Pessoa com deficiência é aquela que tem <b>impedimento de longo prazo</b> de natureza física, mental, intelectual ou sensorial que, <b>em interação com uma ou mais barreiras</b>, pode obstruir sua participação plena e efetiva na sociedade em igualdade de condições (art. 2º). Quando necessária, a avaliação é <b>biopsicossocial</b>, feita por equipe multiprofissional e interdisciplinar.</p>
  <p>O art. 3º define termos que caem em prova: <b>acessibilidade</b>, <b>desenho universal</b>, <b>tecnologia assistiva</b>, <b>barreiras</b> (urbanísticas, arquitetônicas, nos transportes, nas comunicações e na informação, atitudinais e tecnológicas) e <b>adaptações razoáveis</b>.</p>
  <p>Discriminação é qualquer distinção, restrição ou exclusão que prejudique direitos, <b>incluindo a recusa de adaptações razoáveis</b> e de fornecimento de tecnologias assistivas (art. 4º, §1º).</p>`],
  ["Capacidade civil e consentimento",`<p>A deficiência <b>não afeta a plena capacidade civil</b> (art. 6º), inclusive para casar e constituir união estável, exercer direitos sexuais e reprodutivos, decidir sobre o número de filhos, conservar sua fertilidade (é vedada a esterilização compulsória), exercer o direito à família e à convivência e exercer guarda, tutela, curatela e adoção.</p>
  <p>A pessoa com deficiência não pode ser obrigada a intervenção clínica ou cirúrgica, a tratamento ou a institucionalização forçada (art. 11). O consentimento prévio, livre e esclarecido é indispensável (art. 12), salvo em risco de morte e emergência (art. 13).</p>`],
  ["Atendimento prioritário (art. 9º)",`<p>Inclui, entre outros: proteção e socorro em quaisquer circunstâncias; atendimento em instituições e serviços de atendimento ao público; disponibilização de recursos humanos e tecnológicos acessíveis; e <b>tramitação processual e procedimentos judiciais e administrativos</b> em que for parte ou interessada, em todos os atos e diligências.</p>`],
  ["Trabalho (arts. 34 a 38)",`<p>A pessoa com deficiência tem direito ao trabalho de sua <b>livre escolha e aceitação</b>, em ambiente acessível e inclusivo, em igualdade de oportunidades. É vedada a restrição ao trabalho e a discriminação em razão da deficiência, inclusive nas etapas de recrutamento, seleção, admissão, permanência e ascensão, e é vedada a <b>exigência de aptidão plena</b>. A entidade contratada para concursos públicos deve garantir as adaptações e o atendimento previstos na lei.</p>`],
  ["Acesso à justiça e curatela (arts. 79 a 87)",`<ul><li>O poder público deve assegurar o acesso à justiça em igualdade de oportunidades, com adaptações e recursos de tecnologia assistiva (79 e 80).</li>
  <li>A pessoa com deficiência tem assegurado o direito ao exercício de sua capacidade legal (84). A <b>curatela</b> é medida protetiva <b>extraordinária</b>, proporcional às necessidades e durará o menor tempo possível.</li>
  <li>A curatela afeta <b>apenas atos de natureza patrimonial e negocial</b>; não alcança o direito ao próprio corpo, à sexualidade, ao matrimônio, à privacidade, à educação, à saúde, ao trabalho e ao voto (85).</li>
  <li>É facultada a <b>tomada de decisão apoiada</b>.</li>
  <li>Para emissão de documentos oficiais, não se exige a situação de curatela (86).</li></ul>`],
  ["Atualidades",`<p>O edital cobra fatos a partir de 2026 (política, economia, sociedade, meio ambiente, ciência e tecnologia). Não há como o app "prever" esses fatos sem inventar: a melhor estratégia é ler um noticiário confiável por alguns minutos por dia até a prova e prestar atenção a temas de grande repercussão no Brasil e no mundo.</p>`]],
 pegadinhas:["Deficiência não afeta a capacidade civil: casar e ter filhos não dependem de curador.","Curatela é extraordinária e só alcança atos patrimoniais e negociais.","Recusar adaptação razoável é discriminação.","A avaliação da deficiência é biopsicossocial e multiprofissional, não só médica."],
 base:"Lei 13.146/2015 (arts. 1º a 13, 34 a 38 e 79 a 87)."},

"tj-mat":{
 resumo:"A matemática da Vunesp é de nível médio e cai em problemas do cotidiano: porcentagem, regra de três, razão e proporção, médias, juros simples, MMC/MDC e frações. Saber montar a conta vale mais que decorar fórmula.",
 mapa:{centro:"Matemática",ramos:[
  ["Porcentagem",["x% = x/100","aumento: × (1 + x/100)","desconto: × (1 − x/100)","aumentos sucessivos multiplicam"]],
  ["Regra de três",["direta: grandezas crescem juntas","inversa: uma cresce, outra cai","composta: várias grandezas"]],
  ["Razão e proporção",["a/b","divisão proporcional"]],
  ["Médias",["aritmética","ponderada: Σ(valor×peso)/Σpesos"]],
  ["Juros simples",["J = C·i·t","M = C + J","taxa e tempo na mesma unidade"]],
  ["MMC e MDC",["MMC: quando coincidem","MDC: dividir em partes iguais máximas"]]]},
 secoes:[
  ["Porcentagem",`<p>x% significa x/100. Para aumentar 20%, multiplique por 1,20; para dar 12% de desconto, multiplique por 0,88.</p>
  <p><b>Aumentos sucessivos não se somam:</b> subir 10% e depois 10% dá 1,1 × 1,1 = 1,21, ou seja, 21%. Subir 10% e depois cair 10% dá 1,1 × 0,9 = 0,99: queda de 1%.</p>`],
  ["Regra de três",`<p>Monte uma tabela com as grandezas. Se elas aumentam juntas, são <b>diretamente</b> proporcionais; se uma aumenta e a outra diminui, <b>inversamente</b>. Na composta, compare cada grandeza com a incógnita separadamente.</p>
  <p><b>Exemplo:</b> 6 servidores processam 120 autos em 4 dias. Quantos autos 9 servidores processam em 6 dias? Mais servidores → mais autos (direta); mais dias → mais autos (direta). 120 × 9/6 × 6/4 = 270.</p>
  <p><b>Exemplo inverso:</b> 4 pessoas fazem um serviço em 6 dias; 8 pessoas fazem em 6 × 4/8 = 3 dias.</p>`],
  ["Médias",`<p><b>Aritmética:</b> soma dos valores dividida pela quantidade. <b>Ponderada:</b> cada valor é multiplicado pelo seu peso e a soma é dividida pela soma dos pesos. Notas 6 (peso 2) e 8 (peso 3): (12 + 24) ÷ 5 = 7,2.</p>`],
  ["Juros simples",`<p>J = C × i × t, com a taxa e o tempo na mesma unidade. Montante M = C + J. R$ 2.000 a 1,5% ao mês por 8 meses: J = 2.000 × 0,015 × 8 = R$ 240.</p>`],
  ["MMC e MDC",`<ul><li><b>MMC</b> resolve "quando voltam a coincidir": alarmes de 12 e 18 minutos coincidem a cada 36 minutos.</li>
  <li><b>MDC</b> resolve "dividir no maior tamanho possível, sem sobra": fitas de 24 m e 36 m cortadas em pedaços iguais, os maiores possíveis, dão pedaços de 12 m.</li></ul>`]],
 pegadinhas:["Dois aumentos de 10% não dão 20%, dão 21%.","Na regra de três composta, analise cada grandeza em relação à incógnita.","Juros simples com taxa ao mês e prazo em anos: converta antes."],
 base:"Conteúdo de Matemática do edital TJSP 2026 (nível médio)."},

"tj-rl":{
 resumo:"Raciocínio lógico na Vunesp cobra lógica proposicional (negação e equivalência), diagramas com \"todo, algum, nenhum\", sequências e problemas de associação. São poucas regras, muito repetidas.",
 mapa:{centro:"Raciocínio Lógico",ramos:[
  ["Conectivos",["e: só V se ambas V","ou: só F se ambas F","se...então: só F em V→F","se e somente se: V se iguais"]],
  ["Negações",["não(p e q) = não p ou não q","não(p ou q) = não p e não q","não(p→q) = p e não q","não(todo) = algum não"]],
  ["Equivalências",["p→q = não q → não p","p→q = não p ou q"]],
  ["Quantificadores",["todo A é B: A dentro de B","algum A é B: interseção","nenhum A é B: separados"]],
  ["Sequências",["diferença constante","razão constante","regras combinadas"]]]},
 secoes:[
  ["Conectivos e tabela-verdade",`<ul><li><b>p e q</b>: verdadeira só se as duas forem verdadeiras.</li>
  <li><b>p ou q</b>: falsa só se as duas forem falsas.</li>
  <li><b>se p, então q</b>: falsa só quando p é verdadeira e q é falsa ("Vera Fischer é Falsa": V→F = F).</li>
  <li><b>p se e somente se q</b>: verdadeira quando p e q têm o mesmo valor.</li></ul>`],
  ["Negações (as mais cobradas)",`<ul><li>não (p <b>e</b> q) = não p <b>ou</b> não q.</li>
  <li>não (p <b>ou</b> q) = não p <b>e</b> não q.</li>
  <li>não (se p, então q) = <b>p e não q</b>. "Se chove, o fórum fecha" → negação: "Chove e o fórum não fecha".</li>
  <li>não (todo A é B) = algum A não é B. não (algum A é B) = nenhum A é B.</li></ul>`],
  ["Equivalências da condicional",`<p>"Se p, então q" equivale a "se não q, então não p" (contrapositiva) e a "não p ou q". Atenção: "se q, então p" (a recíproca) <b>não</b> é equivalente.</p>`],
  ["Diagramas e quantificadores",`<p>Desenhe conjuntos. "Todos os juízes são bacharéis" põe o conjunto dos juízes dentro do dos bacharéis; daí se conclui que algum bacharel é juiz. Só marque como certa a conclusão que vale em <b>qualquer</b> desenho possível compatível com as premissas.</p>`],
  ["Sequências",`<p>Teste, nessa ordem: diferença entre termos; razão entre termos; operações combinadas (×2 + 1); sequências intercaladas (posições ímpares e pares seguindo regras diferentes). Ex.: 3, 7, 15, 31 → cada termo é o anterior × 2 + 1 → 63.</p>`]],
 pegadinhas:["A negação de \"se p, então q\" não é outra condicional: é \"p e não q\".","A recíproca (se q, então p) não é equivalente à condicional.","Negação de \"todo\" é \"algum... não\", e não \"nenhum\"."],
 base:"Conteúdo de Raciocínio Lógico do edital TJSP 2026."},

"tj-info":{
 resumo:"Informática cobra o uso prático das ferramentas de escritório: Windows, Word, Excel, Teams, OneDrive, e-mail e internet. A Vunesp gosta de atalhos de teclado e fórmulas de planilha.",
 mapa:{centro:"Informática",ramos:[
  ["Windows",["Alt+Tab: alternar janelas","Win+L: bloquear","Win+E: Explorador","Win+D: área de trabalho"]],
  ["Word",["Ctrl+Enter: quebra de página","Shift+Enter: quebra de linha","Ctrl+N/I/S: negrito/itálico/sublinhado"]],
  ["Excel",["fórmula começa com =","A1:A10 intervalo; A1;A10 células","SOMA, MÉDIA, MÁXIMO, MÍNIMO","SE, CONT.SE, PROCV","$ fixa referência"]],
  ["Nuvem e Teams",["OneDrive: arquivos na nuvem","Teams: chat, reuniões, equipes"]],
  ["E-mail",["Para / Cc / Cco","Cco = cópia oculta","Responder a todos"]]]},
 secoes:[
  ["Windows",`<ul><li><b>Alt + Tab</b>: alterna entre janelas abertas. <b>Windows + L</b>: bloqueia o computador. <b>Windows + E</b>: abre o Explorador de Arquivos. <b>Windows + D</b>: mostra a área de trabalho.</li>
  <li><b>Ctrl + C / X / V</b>: copiar, recortar, colar. <b>Ctrl + Z</b>: desfazer. <b>Shift + Delete</b>: excluir sem enviar à Lixeira.</li></ul>`],
  ["Word (versão em português)",`<ul><li><b>Ctrl + N</b>: negrito; <b>Ctrl + I</b>: itálico; <b>Ctrl + S</b>: sublinhado.</li>
  <li><b>Ctrl + Enter</b>: quebra de página. <b>Shift + Enter</b>: quebra de linha sem criar novo parágrafo.</li>
  <li>Alinhamentos: <b>Ctrl + E</b> centralizar, <b>Ctrl + J</b> justificar.</li></ul>`],
  ["Excel",`<ul><li>Toda fórmula começa com <b>=</b>. <b>Dois-pontos</b> indicam intervalo (B2:B10 = de B2 até B10); <b>ponto e vírgula</b> separa argumentos (B2;B10 = só as duas células).</li>
  <li>Funções básicas: SOMA, MÉDIA, MÁXIMO, MÍNIMO, CONT.VALORES (conta células não vazias), CONT.SE (conta com critério), SE (=SE(teste; valor se verdadeiro; valor se falso)), PROCV (busca vertical).</li>
  <li><b>Referência absoluta</b>: o cifrão fixa a linha ou a coluna ao copiar a fórmula ($A$1 fixa as duas).</li></ul>`],
  ["Nuvem, Teams e e-mail",`<ul><li><b>OneDrive</b>: armazenamento em nuvem da Microsoft, com sincronização e compartilhamento de arquivos.</li>
  <li><b>Teams</b>: chat, reuniões online, equipes e canais, com arquivos compartilhados.</li>
  <li><b>E-mail</b>: em <b>Para</b> vai o destinatário principal; em <b>Cc</b>, cópia visível a todos; em <b>Cco</b>, cópia oculta: ninguém vê os endereços desse campo.</li></ul>`]],
 pegadinhas:["No Word em português, negrito é Ctrl+N (Ctrl+B é do Word em inglês).","=MÉDIA(B2;B10) faz a média só de duas células; com dois-pontos é o intervalo.","Quem está em Cco recebe a mensagem, mas os outros não veem que ele recebeu."],
 base:"Conteúdo de Informática do edital TJSP 2026."}
});
