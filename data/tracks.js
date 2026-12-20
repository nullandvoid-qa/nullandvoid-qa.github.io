window.TG_QAWAY_TRACKS = [
  {
    id: "starter",
    slug: "guild-initiation",
    title: "🚀 Iniciação da Guilda",
    icon: "🚀",
    color: "#10b981",
    description: "Explique o papel de QA no ciclo de vida e crie critérios verificáveis para riscos e fluxos comuns.",
    level: "Iniciante",
    topics: ["Fundamentos de QA", "Ciclo de vida", "Tipos de teste"],
    courses: [
      {
        id: "c1",
        title: "Introdução à Qualidade de Software",
        lessons: [
          {
            id: "l1",
            title: "O que é QA e por que importa",
            duration: "40 min",
            reviewed: "2026-12-20",
            objectives: [
              "Explicar como QA contribui para a confiança no produto",
              "Descrever responsabilidades comuns de uma pessoa de QA",
            ],
            prerequisites: [],
            content: `
<h3>Conceito</h3>
<p>QA é uma prática contínua para reduzir riscos e construir confiança no produto. Qualidade é responsabilidade do time; QA ajuda a torná-la explícita e verificável.</p>
<h3>O que uma pessoa de QA faz</h3>
<ul><li>Entende riscos e expectativas do usuário</li><li>Propõe cenários de teste</li><li>Colabora desde a definição do trabalho</li><li>Comunica evidências e impacto</li></ul>
<h3>Exemplo: do risco ao critério verificável</h3>
<p>Risco: o subtotal do carrinho não acompanha a quantidade escolhida, levando a pessoa a confirmar uma compra por um valor incorreto.</p>
<p>Critério: dado um produto de R$ 10,00 e quantidade 2, quando a pessoa altera a quantidade para 3, então o carrinho mostra quantidade 3 e subtotal de R$ 30,00 antes de frete e impostos. Se a quantidade for 0, o sistema informa que ela é inválida e mantém o último valor válido.</p>
<h3>Prática guiada</h3>
<ol><li>Escolha uma função simples de um produto que você conhece.</li><li>Liste três formas de essa função falhar para o usuário.</li><li>Para cada risco, descreva uma observação ou teste que ajudaria a detectá-lo.</li><li>Transforme um dos riscos em um critério com ação e resultado observável, como no exemplo.</li></ol>
<h3>Erros comuns</h3>
<ul><li>Tratar QA como a última etapa antes da publicação.</li><li>Confundir qualidade com ausência total de bugs.</li><li>Relatar um problema sem explicar quem é afetado ou qual é o impacto.</li></ul>
<h3>Recap</h3>
<p>QA trabalha com o time para prevenir problemas, avaliar riscos e proteger a experiência do usuário.</p>`,
            answerKey: {
              exercise: "Example risk set: (1) quantity changes but subtotal does not—change quantity from 2 to 3 and compare the total; (2) zero or negative quantity is accepted—submit 0 and expect validation while retaining the last valid quantity; (3) removing an item leaves its price in the subtotal—remove it and verify the total updates. Criterion: given an item priced at $10.00 and quantity 2, when the user changes quantity to 3, the cart shows quantity 3 and subtotal $30.00 before shipping and tax.",
              rubric: "Names three distinct user risks and impacts (3 pts); gives a detection check for each (3 pts); writes one condition/action with an observable result (2 pts); includes an invalid or boundary case (1 pt); separates the user-visible result from implementation assumptions (1 pt).",
              exercisePt: "Conjunto de riscos de exemplo: (1) a quantidade muda, mas o subtotal não—alterar de 2 para 3 e comparar o total; (2) quantidade zero ou negativa é aceita—enviar 0 e esperar validação mantendo o último valor válido; (3) remover um item não retira seu preço do subtotal—remover e verificar se o total atualiza. Critério: dado um produto de R$ 10,00 e quantidade 2, quando a pessoa altera a quantidade para 3, o carrinho mostra quantidade 3 e subtotal de R$ 30,00 antes de frete e impostos.",
              rubricPt: "Identifica três riscos distintos e impactos para a pessoa usuária (3 pts); descreve uma verificação para cada risco (3 pts); escreve condição/ação com resultado observável (2 pts); inclui caso inválido ou de limite (1 pt); separa o resultado visível de suposições de implementação (1 pt)."
            },
            resources: [
              { label: "ISTQB Certified Tester Foundation Level", url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/" }
            ]
          },
          {
            id: "l2",
            title: "Papéis: QA, QC e Tester",
            duration: "35 min",
            reviewed: "2026-12-20",
            objectives: [
              "Diferenciar garantia da qualidade, controle da qualidade e teste",
              "Relacionar cada papel à prevenção ou verificação de problemas",
            ],
            prerequisites: ["O que é QA e por que importa"],
            content: `
<h3>Diferenças importantes</h3>
<ul><li><strong>QA:</strong> foco em processos e prevenção de defeitos.</li><li><strong>QC:</strong> foco em avaliar se o produto atende aos critérios de qualidade.</li><li><strong>Tester:</strong> atividade de desenhar e executar testes; não define sozinho a qualidade do produto.</li></ul>
<h3>Cenário: cupom de desconto no checkout</h3>
<p>O time está adicionando cupons a uma loja. Produto explica as regras de valor mínimo e validade; desenvolvimento propõe a implementação e cria verificações de unidade; QA pergunta sobre cupons expirados, itens não elegíveis e combinação de descontos antes de fechar os critérios. Depois, alguém executa testes no checkout e registra evidências contra esses critérios.</p>
<p>Esses focos se sobrepõem: a mesma pessoa pode contribuir para prevenção (QA), avaliar o produto (QC) e desenhar ou executar testes. Os nomes não determinam, por si só, cargos rígidos ou responsabilidade exclusiva pela qualidade.</p>
<h3>Prática guiada</h3>
<p>Classifique cada ação pelo foco principal: revisar critérios de aceite antes do desenvolvimento; verificar um fluxo de compra; executar um teste de regressão após uma correção. Explique como as ações podem se complementar.</p>
<h3>Erros comuns</h3>
<ul><li>Tratar QA, QC e Tester como cargos universais com fronteiras rígidas.</li><li>Achar que prevenção elimina a necessidade de verificar o produto.</li><li>Atribuir a qualidade somente à pessoa que testa.</li></ul>
<h3>Recap</h3>
<p>QA enfatiza prevenção e processo; QC enfatiza verificação; testar é uma atividade que contribui para ambas.</p>`,
            answerKey: {
             exercise: "Example classification: reviewing acceptance criteria is primarily a QA/prevention activity; checking the purchase flow is QC/evaluation; running regression checks is testing and contributes to QC. A team may share each activity, and the labels do not imply exclusive job ownership.",
             rubric: "Identifies the primary focus of all three actions (3 pts); explains how they complement one another (1 pt); avoids treating the labels as fixed job boundaries (1 pt).",
             exercisePt: "Classificação possível: revisar critérios de aceite é principalmente uma atividade de QA/prevenção; verificar o fluxo de compra é avaliação de QC; executar regressão é teste e contribui para QC. O time pode compartilhar essas atividades, e os termos não definem cargos exclusivos.",
             rubricPt: "Identifica o foco principal das três ações (3 pts); explica como se complementam (1 pt); evita tratar os termos como fronteiras fixas de cargos (1 pt)."
            },
            resources: [
              { label: "ISTQB Certified Tester Foundation Level", url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/" }
            ]
          }
        ]
      },
      {
        id: "c2",
        title: "Ciclo de Vida e Tipos de Teste",
        lessons: [
          {
            id: "l3",
            title: "SDLC e onde o QA se encaixa",
            duration: "45 min",
            reviewed: "2026-12-20",
            objectives: [
              "Descrever etapas comuns do ciclo de vida de software",
              "Identificar oportunidades para QA participar antes da implementação",
            ],
            prerequisites: ["O que é QA e por que importa", "Papéis: QA, QC e Tester"],
            content: `
<h3>O ciclo de vida do software</h3>
<p>O SDLC reúne atividades de planejamento, entendimento de requisitos, design, implementação, verificação, entrega e manutenção. Os nomes e a ordem variam conforme o processo.</p>
<h3>QA desde o início</h3>
<p>QA pode revisar requisitos e riscos antes do código, colaborar durante a implementação e verificar a solução antes e depois da entrega. Essa participação antecipada é frequentemente chamada de shift-left.</p>
<h3>Exemplo percorrido: adicionar um cupom ao checkout</h3>
<ol>
  <li><strong>Entendimento:</strong> esclarecer validade, valor mínimo e produtos elegíveis. Evidência: critérios de aceite revisados pelo time.</li>
  <li><strong>Design:</strong> definir como exibir cupons inválidos sem perder os dados do carrinho. Evidência: fluxo ou protótipo com os estados de sucesso e erro.</li>
  <li><strong>Implementação:</strong> discutir limites e cálculo do subtotal com desenvolvimento. Evidência: teste de unidade para o cálculo e revisão do comportamento esperado.</li>
  <li><strong>Verificação:</strong> testar cupom válido, expirado e abaixo do valor mínimo. Evidência: resultados registrados com dados, esperado e atual.</li>
  <li><strong>Entrega e manutenção:</strong> confirmar o fluxo liberado e observar falhas relacionadas a cupons. Evidência: checklist de smoke e indicador ou chamado acompanhado após a publicação.</li>
</ol>
<p>Essas atividades podem acontecer em ordens diferentes ou em ciclos curtos; o objetivo é tornar riscos e evidências explícitos, não impor fases rígidas.</p>
<h3>Prática guiada</h3>
<p>Escolha uma funcionalidade e desenhe as etapas pelas quais ela passa no seu time. Para cada etapa, registre uma pergunta ou atividade de QA e a evidência que ajudaria a equipe a decidir se o risco está controlado.</p>
<h3>Erros comuns</h3>
<ul><li>Assumir que todo time segue fases lineares e isoladas.</li><li>Deixar a análise de qualidade para depois da implementação.</li><li>Confundir shift-left com testar tudo mais cedo sem considerar risco.</li></ul>
<h3>Recap</h3>
<p>QA participa ao longo do ciclo de vida; quanto antes riscos e critérios são discutidos, menor a chance de retrabalho evitável.</p>`,
            answerKey: {
              exercise: "Example: requirements—clarify coupon expiry and minimum spend; evidence—reviewed acceptance criteria. Design—define invalid-coupon feedback; evidence—success/error flow. Implementation—review subtotal calculation and unit checks; evidence—review record and unit result. Verification—test valid, expired, and below-minimum coupons; evidence—recorded expected/actual results. Release—smoke-check checkout and monitor coupon-related failures; evidence—a completed smoke note and follow-up metric or support issue.",
              rubric: "Covers at least four relevant lifecycle points (2 pts); gives a QA question/activity at each point (1 pt); names reviewable evidence (1 pt); adapts the sequence to the team's iterative process rather than requiring fixed phases (1 pt).",
              exercisePt: "Exemplo: entendimento—esclarecer validade e valor mínimo do cupom; evidência—critérios de aceite revisados. Design—definir a mensagem para cupom inválido; evidência—fluxo de sucesso/erro. Implementação—revisar cálculo do subtotal e verificações de unidade; evidência—registro de revisão e resultado de unidade. Verificação—testar cupons válido, expirado e abaixo do mínimo; evidência—resultados esperado/atual registrados. Entrega—verificar checkout e acompanhar falhas ligadas a cupons; evidência—smoke concluído e métrica ou chamado acompanhado.",
              rubricPt: "Cobre ao menos quatro pontos relevantes do ciclo (2 pts); indica atividade/pergunta de QA (1 pt); cita evidências revisáveis (1 pt); adapta a sequência ao processo iterativo do time em vez de exigir fases fixas (1 pt)."
            },
            resources: [
              { label: "Atlassian: Software Development Life Cycle", url: "https://www.atlassian.com/agile/software-development/sdlc" }
            ]
          },
          {
            id: "l4",
            title: "Testes funcionais vs não-funcionais",
            duration: "45 min",
            reviewed: "2026-12-20",
            objectives: [
              "Distinguir objetivos de testes funcionais e não funcionais",
              "Classificar exemplos comuns de qualidade de software",
            ],
            prerequisites: ["SDLC e onde o QA se encaixa"],
            content: `
<h3>Funcionais</h3>
<p>Verificam comportamentos e resultados: por exemplo, se uma pessoa consegue entrar ou concluir uma compra.</p>
<h3>Não funcionais</h3>
<p>Avaliam características como desempenho, segurança, acessibilidade, usabilidade e compatibilidade. Elas se aplicam aos fluxos funcionais e não são uma categoria de menor importância.</p>
<h3>Exemplo: checklist de qualidade para login</h3>
<ul>
  <li><strong>Funcional:</strong> credenciais válidas abrem a página inicial; credenciais inválidas não criam uma sessão e mostram uma mensagem compreensível.</li>
  <li><strong>Desempenho:</strong> medir a latência do login no ambiente de teste acordado; um objetivo como P95 abaixo de 1,5 s é apenas um exemplo e deve ser confirmado com o time.</li>
  <li><strong>Acessibilidade:</strong> todos os campos e o botão podem ser usados por teclado, e o foco fica visível.</li>
  <li><strong>Compatibilidade:</strong> repetir o fluxo nos navegadores e versões que o produto declara suportar.</li>
</ul>
<h3>Prática guiada</h3>
<p>Crie um checklist de pelo menos quatro verificações para um fluxo de login. Para cada item, registre a categoria, a condição de teste, o resultado observável e a evidência; evite limites vagos ou não acordados.</p>
<h3>Erros comuns</h3>
<ul><li>Considerar que testes funcionais e não funcionais são mutuamente exclusivos.</li><li>Esperar até o fim para pensar em desempenho ou acessibilidade.</li><li>Usar critérios vagos, como rápido ou fácil, sem definir como observar o resultado.</li></ul>
<h3>Recap</h3>
<p>Testes funcionais avaliam o que o sistema faz; testes não funcionais avaliam como ele se comporta e qual qualidade oferece.</p>`,
            answerKey: {
              exercise: "Sample checklist: (1) Functional—valid credentials open the home page and invalid credentials do not create a session; record the visible outcome. (2) Performance—measure login latency in the agreed test environment and compare it with the product's approved objective; P95 < 1.5 s is only an example. (3) Accessibility—tab through labeled fields and the submit button; confirm visible focus and that the flow can be completed by keyboard. (4) Compatibility—repeat the functional flow on the product's declared supported browsers and record versions/results.",
              rubric: "Includes at least four relevant checks (2 pts); states measurable or observable conditions and expected outcomes (2 pts); identifies evidence/environment and treats performance limits as product-specific (1 pt).",
              exercisePt: "Checklist de exemplo: (1) Funcional—credenciais válidas abrem a página inicial e inválidas não criam sessão; registre o resultado visível. (2) Desempenho—meça a latência no ambiente de teste acordado e compare com o objetivo aprovado pelo produto; P95 < 1,5 s é apenas um exemplo. (3) Acessibilidade—navegue por teclado entre campos identificados e botão; confirme foco visível e conclusão do fluxo. (4) Compatibilidade—repita o fluxo funcional nos navegadores suportados declarados pelo produto e registre versões/resultados.",
              rubricPt: "Inclui pelo menos quatro verificações relevantes (2 pts); define condições mensuráveis/observáveis e resultados esperados (2 pts); identifica evidências/ambiente e trata limites de desempenho como específicos do produto (1 pt)."
            },
            resources: [
              { label: "W3C: Web Content Accessibility Guidelines", url: "https://www.w3.org/WAI/standards-guidelines/wcag/" },
              { label: "web.dev: Learn Performance", url: "https://web.dev/learn/performance/" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "intermediate",
    slug: "advanced-testing",
    title: "⚡ Técnicas de Teste",
    icon: "⚡",
    color: "#f59e0b",
    description: "Aplique partições, valores-limite e exploração guiada para produzir casos e notas de teste revisáveis.",
    level: "Intermediário",
    topics: ["Partição de equivalência", "Valores-limite", "Testes exploratórios"],
    courses: [
      {
        id: "c3",
        title: "Técnicas de Teste",
        lessons: [
          {
            id: "l5",
            title: "Partição de Equivalência e Valor Limite",
            duration: "50 min",
            reviewed: "2026-12-20",
            objectives: [
              "Separar entradas em partições equivalentes válidas e inválidas",
              "Selecionar valores de fronteira para reduzir casos redundantes",
            ],
            prerequisites: ["Fundamentos de QA e noções de casos de teste"],
            content: `
<h3>Partição de equivalência</h3>
<p>Agrupe entradas que devem receber tratamento semelhante. Uma partição não substitui a análise dos requisitos: valores de grupos diferentes podem revelar comportamentos diferentes.</p>
<h3>Valor-limite</h3>
<p>Erros são frequentes nas fronteiras entre partições. Considere o requisito explícito: idade em anos inteiros de 18 a 65, inclusive.</p>
<table>
  <thead><tr><th scope="col">Partição</th><th scope="col">Valores de exemplo</th><th scope="col">Resultado esperado</th></tr></thead>
  <tbody>
    <tr><td>Inválida: abaixo do mínimo</td><td>17 e valores menores</td><td>Rejeitar</td></tr>
    <tr><td>Válida</td><td>18 a 65</td><td>Aceitar</td></tr>
    <tr><td>Inválida: acima do máximo</td><td>66 e valores maiores</td><td>Rejeitar</td></tr>
  </tbody>
</table>
<p>Para testar as transições, use 17, 18 e 19 no limite inferior, e 64, 65 e 66 no superior. O requisito inclusivo significa que 18 e 65 devem ser aceitos.</p>
<h3>Prática guiada</h3>
<p>Para esse requisito, registre as partições válidas e inválidas, depois selecione os seis valores de fronteira e indique aceitar/rejeitar para cada um. Explique como a palavra “inclusive” afeta os resultados de 18 e 65.</p>
<h3>Erros comuns</h3>
<ul><li>Testar somente um valor válido e um inválido.</li><li>Esquecer se os limites são inclusivos.</li><li>Escolher muitos valores sem explicar que risco adicional eles cobrem.</li></ul>
<h3>Recap</h3>
<p>Partições reduzem redundância; valores-limite concentram testes nas transições entre comportamentos.</p>`,
            answerKey: {
              exercise: "Partitions: integer ages below 18 are invalid; 18–65 inclusive are valid; ages above 65 are invalid. Boundary results: 17 reject, 18 accept, 19 accept, 64 accept, 65 accept, 66 reject. The word “inclusive” means both stated endpoints belong to the valid partition.",
              rubric: "Identifies all three partitions (2 pts); correctly classifies all six boundary values (2 pts); explains inclusive endpoints (1 pt).",
              exercisePt: "Partições: idades inteiras abaixo de 18 são inválidas; de 18 a 65, inclusive, são válidas; acima de 65 são inválidas. Fronteiras: 17 rejeitar, 18 aceitar, 19 aceitar, 64 aceitar, 65 aceitar, 66 rejeitar. “Inclusive” significa que os dois limites pertencem à partição válida.",
              rubricPt: "Identifica as três partições (2 pts); classifica corretamente os seis valores de fronteira (2 pts); explica os limites inclusivos (1 pt)."
            },
            resources: [
              { label: "ISTQB Certified Tester Foundation Level", url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/" }
            ]
          },
          {
            id: "l6",
            title: "Teste exploratório",
            duration: "45 min",
            reviewed: "2026-12-20",
            objectives: [
              "Explicar como aprendizado, desenho e execução se combinam no teste exploratório",
              "Escrever um charter com missão e limite de tempo",
            ],
            prerequisites: ["Partição de Equivalência e Valor Limite"],
            content: `
<h3>Teste exploratório</h3>
<p>Aprendizado, desenho e execução de testes acontecem juntos. O resultado depende de uma investigação deliberada, com observações registradas e riscos em mente — não de navegar sem objetivo.</p>
<h3>Charter</h3>
<p>Um charter define missão, escopo e limite de tempo. Exemplo: explorar o fluxo de recuperação de senha por 15 minutos, observando mensagens, limites de tentativa e retorno ao fluxo principal.</p>
<h3>Exemplo completo: checkout de demonstração</h3>
<ul>
  <li><strong>Missão:</strong> explorar a aplicação de cupom e os totais do carrinho, sem concluir uma compra.</li>
  <li><strong>Escopo:</strong> adicionar/remover cupom, mensagens de sucesso/erro e atualização do subtotal. Exclua pagamento real e produção.</li>
  <li><strong>Ambiente e dados:</strong> demo local autorizado, conta de teste, um cupom válido e um expirado fornecidos pelo exercício.</li>
  <li><strong>Tempo:</strong> 15 minutos; pare ao atingir o limite e registre o que ficou sem cobertura.</li>
</ul>
<p>Notas fictícias de exemplo: minuto 4 — cupom válido aplicado; subtotal mudou, mas não ficou claro se o frete foi recalculado. Evidência: captura do subtotal antes/depois. Próximo passo: confirmar regra de frete com Produto. Minuto 9 — cupom expirado mostrou mensagem e manteve o carrinho. Evidência: captura da mensagem e dados de teste. Próximo passo: comparar texto com o critério aprovado. Use notas como estas para comunicar observações, não como afirmações sobre um produto real.</p>
<h3>Prática guiada</h3>
<p>Escreva um charter para explorar o checkout de uma aplicação local/autorizada sem concluir uma compra real. Registre missão, escopo, ambiente, dados, tempo e limite de segurança; depois escreva três notas com ação, resultado observado, evidência e próximo passo.</p>
<h3>Erros comuns</h3>
<ul><li>Confundir exploração guiada com teste sem registro ou objetivo.</li><li>Executar ações em produção sem autorização e dados seguros.</li><li>Continuar a sessão sem resumir riscos e evidências encontrados.</li></ul>
<h3>Recap</h3>
<p>Um charter mantém a exploração focada; boas notas transformam descobertas em informação acionável.</p>`,
            answerKey: {
              exercise: "Sample charter: Mission—explore coupon application and cart totals in an authorized local demo without placing an order. Scope—add/remove a valid and expired test coupon; observe messages and subtotal. Data—demo account and exercise-provided coupons. Time—15 minutes; stop on any production data or real-payment path. Fictional notes: minute 4—valid coupon changes subtotal; evidence: before/after capture; next step: confirm shipping rules. Minute 9—expired coupon shows an error but cart remains; evidence: screenshot and test data; next step: compare copy with acceptance criteria. Minute 13—removing the coupon leaves the old total; evidence: screen recording; next step: file a reproducible defect. These are examples, not claims about a real product.",
              rubric: "Mission and scope are focused (2 pts); environment, data, and timebox are explicit (2 pts); safe stop condition is defined (2 pts); three notes each include action, observation, evidence, and next step (3 pts); distinguishes observation from inference (1 pt).",
              exercisePt: "Charter de exemplo: missão—explorar aplicação de cupons e totais do carrinho em um demo local autorizado, sem fazer pedido. Escopo—adicionar/remover cupom de teste válido e expirado; observar mensagens e subtotal. Dados—conta demo e cupons do exercício. Tempo—15 minutos; parar diante de qualquer caminho com dados de produção ou pagamento real. Notas fictícias: minuto 4—cupom válido muda o subtotal; evidência: captura antes/depois; próximo passo: confirmar regra de frete. Minuto 9—cupom expirado mostra erro, mas o carrinho permanece; evidência: captura e dados; próximo passo: comparar texto com critérios. Minuto 13—remover cupom mantém o total anterior; evidência: gravação; próximo passo: registrar defeito reproduzível. São exemplos, não afirmações sobre produto real.",
              rubricPt: "Missão e escopo focados (2 pts); ambiente, dados e tempo definidos (2 pts); condição segura de parada (2 pts); três notas com ação, observação, evidência e próximo passo (3 pts); distingue observação de inferência (1 pt)."
            },
            resources: [
              { label: "Satisfice: Exploratory Testing", url: "https://www.satisfice.com/exploratory-testing" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "senior",
    slug: "mastery",
    title: "👑 Práticas Ágeis para QA",
    icon: "👑",
    color: "#8b5cf6",
    description: "Contribua para eventos Scrum e refinamentos Three Amigos com perguntas, critérios e evidências úteis ao time.",
    level: "Intermediário",
    topics: ["Scrum", "Cerimônias ágeis", "Three Amigos"],
    courses: [
      {
        id: "c4",
        title: "Agile e Scrum",
        lessons: [
          {
            id: "l7",
            title: "Eventos do Scrum e contribuições de QA",
            duration: "50 min",
            reviewed: "2026-12-20",
            objectives: [
              "Diferenciar a Sprint e seus quatro eventos formais",
              "Relacionar contribuições de QA ao propósito de cada evento",
            ],
            prerequisites: [],
            content: `
<h3>A Sprint e seus eventos formais</h3>
<p>Na Scrum Guide 2020, a Sprint contém todos os outros eventos. Além da Sprint Planning, do Daily Scrum, da Sprint Review e da Sprint Retrospective, o Scrum Guide descreve Refinement como uma atividade contínua do Product Backlog, não como um evento formal.</p>
<ul>
  <li><strong>Sprint Planning:</strong> ajuda o Scrum Team a definir por que a Sprint é valiosa, o que pode ser concluído e como o trabalho será feito. QA pode esclarecer critérios, riscos, dados e evidências que ajudam a construir um Incremento que atenda à Definition of Done.</li>
  <li><strong>Daily Scrum:</strong> Developers inspecionam o progresso em direção ao Sprint Goal e adaptam o plano. QA pode comunicar um bloqueio ou risco que afete o objetivo e combinar a próxima ação, sem transformar a conversa em relatório para um gerente.</li>
  <li><strong>Sprint Review:</strong> Scrum Team e stakeholders inspecionam o resultado da Sprint e decidem próximos passos. QA pode apresentar evidências relevantes e perguntas em aberto; a Review não é uma aprovação formal de QA.</li>
  <li><strong>Sprint Retrospective:</strong> o Scrum Team planeja formas de aumentar qualidade e eficácia. QA pode propor uma melhoria pequena e verificável, como registrar a causa de falhas de regressão e revisar a tendência na próxima Sprint.</li>
</ul>
<h3>Exemplo: história de cupom com risco de regressão</h3>
<p>O time está entregando cupons no checkout; os critérios de desconto estão claros, mas a regressão do carrinho falhou uma vez. Em Planning, leve uma pergunta sobre arredondamento e uma evidência necessária para a Definition of Done. No Daily, informe se a falha bloqueia o Sprint Goal e combine quem investiga o próximo passo. Na Review, mostre resultados do fluxo de cupom e o estado da regressão, explicando limites conhecidos. Na Retrospective, proponha um experimento: adicionar um caso de regressão para o subtotal e revisar sua estabilidade na próxima Sprint.</p>
<h3>Prática guiada</h3>
<p>Use a história de cupom ou outra história do seu contexto. Para cada evento formal, produza uma contribuição de QA e um artefato útil: pergunta/critério na Planning, bloqueio e próximo passo no Daily, evidência e questão para stakeholders na Review, e uma ação de melhoria mensurável na Retrospective. Explique como cada item serve ao propósito do evento.</p>
<h3>Erros comuns</h3>
<ul><li>Tratar a Daily como reunião de status ou exigir que QA seja o único responsável por qualidade.</li><li>Usar a Review como aprovação formal de QA ou apenas listar defeitos.</li><li>Transformar a Retrospective em busca por culpados ou em uma lista de ações sem dono.</li><li>Chamar Refinement de evento formal do Scrum.</li></ul>
<h3>Recap</h3>
<p>A Sprint contém os quatro eventos formais; cada um oferece uma oportunidade diferente de inspeção e adaptação. QA contribui com o time, relacionando evidências e ações ao objetivo de cada evento.</p>`,
            answerKey: {
              exercise: "Planning: ask how coupon rounding is specified and add the needed subtotal check to the team's quality plan. Daily Scrum: state whether the regression failure threatens the Sprint Goal and agree on the next investigation. Sprint Review: show coupon-flow evidence and disclose the known regression status to stakeholders. Retrospective: assign an owner to add a subtotal regression check and review its stability next Sprint.",
              rubric: "Provides a contribution and useful artifact for all four formal events (4 pts); ties each to its purpose and avoids treating Refinement as a formal event or QA as the sole quality owner (1 pt).",
              exercisePt: "Planning: pergunte como o arredondamento do cupom foi especificado e inclua a verificação de subtotal necessária no plano de qualidade do time. Daily Scrum: informe se a falha de regressão ameaça o Sprint Goal e combine a próxima investigação. Sprint Review: mostre evidências do fluxo do cupom e comunique aos stakeholders o estado conhecido da regressão. Retrospective: atribua a alguém adicionar uma verificação de regressão do subtotal e revisar sua estabilidade na próxima Sprint.",
              rubricPt: "Apresenta contribuição e artefato útil para os quatro eventos formais (4 pts); relaciona cada um ao seu propósito e não trata Refinement como evento formal ou QA como único responsável pela qualidade (1 pt)."
            },
            resources: [
              { label: "The Scrum Guide", url: "https://scrumguides.org/scrum-guide.html" }
            ]
          },
          {
            id: "l8",
            title: "Three Amigos",
            duration: "40 min",
            reviewed: "2026-12-20",
            objectives: [
              "Descrever as perspectivas de produto, desenvolvimento e QA",
              "Usar refinamento colaborativo para reduzir ambiguidades antes do desenvolvimento",
            ],
            prerequisites: ["Cerimônias Agile"],
            content: `
<h3>Três perspectivas</h3>
<p>Produto esclarece valor e regras; desenvolvimento discute solução e restrições; QA explora exemplos, riscos e condições de falha. O grupo refina a história antes de começar a implementação.</p>
<h3>Exemplo completo: alterar endereço de entrega</h3>
<p><strong>História:</strong> como cliente, quero corrigir o endereço antes do envio para que o pedido chegue ao local certo.</p>
<ul>
  <li><strong>Produto pergunta:</strong> até que momento a alteração é permitida? Regra acordada: antes de o pedido ser despachado.</li>
  <li><strong>Desenvolvimento pergunta:</strong> qual estado do pedido é a fonte confiável? Regra acordada: usar o estado atual do pedido retornado pelo serviço de pedidos.</li>
  <li><strong>QA pergunta:</strong> o que acontece com pedido já despachado e com CEP inválido? Regra acordada: bloquear alteração após despacho e validar CEP antes de salvar.</li>
</ul>
<p><strong>Critérios verificáveis:</strong> dado um pedido não despachado e um endereço com CEP válido, quando o cliente salva a alteração, então o novo endereço aparece no resumo do pedido. Dado um pedido despachado, quando o cliente tenta editar o endereço, então a alteração não é salva e uma mensagem explica o limite.</p>
<p><strong>Artefato de refinamento:</strong> história, perguntas respondidas, dois exemplos acordados e critérios de aceite revisáveis. As perguntas não aprovam uma solução técnica; elas ajudam o time a esclarecer valor, comportamento e risco.</p>
<h3>Prática guiada</h3>
<p>Use a história de endereço ou outra do seu contexto. Registre uma pergunta de Produto, Desenvolvimento e QA; defina dois exemplos, incluindo uma condição inválida ou de limite; e escreva critérios que possam ser revisados pelo time antes da implementação.</p>
<h3>Erros comuns</h3>
<ul><li>Usar a conversa para aprovar uma solução já decidida.</li><li>Deixar uma perspectiva dominar ou transformar QA em aprovador final.</li><li>Adiar a discussão de exemplos e exceções para depois do desenvolvimento.</li></ul>
<h3>Recap</h3>
<p>Three Amigos é uma conversa colaborativa para tornar valor, comportamento e riscos mais claros antes da implementação.</p>`,
            answerKey: {
              exercise: "Example artifact: Product—ask when edits are allowed; answer: before dispatch. Development—ask which order state is authoritative; answer: the current order-service state. QA—ask about dispatched orders and invalid postal codes; agree to block edits after dispatch and validate the postal code before saving. Criteria: a valid address saves for an undispatched order; a dispatched order remains unchanged and shows an explanation.",
              rubric: "Includes a useful question from each perspective (3 pts); defines two concrete examples or criteria including an invalid/boundary case (1 pt); records an agreed, reviewable outcome without assigning QA final approval (1 pt).",
              exercisePt: "Artefato de exemplo: Produto—perguntar até quando a alteração é permitida; resposta: antes do despacho. Desenvolvimento—perguntar qual estado do pedido é confiável; resposta: estado atual do serviço de pedidos. QA—perguntar sobre pedidos despachados e CEP inválido; acordar bloqueio após despacho e validação do CEP. Critérios: endereço válido é salvo em pedido não despachado; pedido despachado permanece inalterado e mostra uma explicação.",
              rubricPt: "Inclui pergunta útil de cada perspectiva (3 pts); define dois exemplos ou critérios concretos, incluindo caso inválido/de limite (1 pt); registra resultado acordado e revisável sem tornar QA aprovador final (1 pt)."
            },
            resources: [
              { label: "The Scrum Guide", url: "https://scrumguides.org/scrum-guide.html" }
            ]
          }
        ]
      }
    ]
  }
,
  {
    id: "web",
    slug: "web-automation",
    title: "Automação Web",
    icon: "web-auto",
    color: "#3b82f6",
    description: "Compare ferramentas por contexto e execute um teste Playwright isolado de uma interface sintética.",
    level: "Intermediário",
    topics: ["Estratégia de automação", "Playwright", "Cypress", "Selenium"],
    courses: [
      {
        id: "cw1",
        title: "Fundamentos de Automação Web",
        lessons: [
          {
            id: "cw1-l1",
            title: "Por que Automatizar e Escolha de Ferramenta",
            duration: "45 min",
            objectives: [
              "Explicar a pirâmide de testes como uma heurística, não como uma regra fixa",
              "Comparar ferramentas pelos requisitos do projeto",
              "Criar e executar um teste Playwright para um comportamento válido e inválido",
            ],
            prerequisites: ["Conceitos básicos de QA", "Familiaridade com aplicações web"],
            content: `
<h3>Quando automatizar</h3>
<p>A automação complementa testes manuais e é útil para verificações repetidas, determinísticas e valiosas. Considere risco, frequência, estabilidade e custo de manutenção. A pirâmide de testes é uma heurística para discutir níveis de teste, não uma proporção obrigatória para todo projeto.</p>
<h3>Comparando ferramentas</h3>
<ul><li><strong>Playwright:</strong> automação multi-browser com auto-waiting e suporte a várias linguagens; avalie a adequação ao stack e ao ecossistema do time.</li><li><strong>Cypress:</strong> runner integrado e ferramentas de depuração para testes web em JavaScript/TypeScript; considere seu modelo de execução e requisitos do projeto.</li><li><strong>Selenium:</strong> ecossistema maduro, ampla cobertura de navegadores e bindings para várias linguagens; setup e sincronização dependem da configuração escolhida.</li></ul>
<h3>Exemplo executável: interação em uma interface isolada</h3>
<p>Este teste usa <code>page.setContent</code> para criar uma interface pequena na memória; não acessa sites ou serviços externos. Ele demonstra interação, acessibilidade básica e asserções, mas não substitui testes da aplicação real. Salve como <code>tests/cart.spec.js</code>.</p>
<pre><code>import { test, expect } from '@playwright/test';

test('updates subtotal and rejects an invalid quantity', async ({ page }) =&gt; {
  await page.setContent('&lt;main&gt;&lt;h1&gt;Cart&lt;/h1&gt;&lt;label for=quantity&gt;Quantity&lt;/label&gt;&lt;input id=quantity type=number min=1 max=5 value=1&gt;&lt;button type=button&gt;Update total&lt;/button&gt;&lt;output aria-label=Subtotal&gt;$10.00&lt;/output&gt;&lt;p role=alert&gt;&lt;/p&gt;&lt;/main&gt;');
  await page.evaluate(() =&gt; {
    const input = document.querySelector('#quantity');
    const subtotal = document.querySelector('[aria-label="Subtotal"]');
    const alert = document.querySelector('[role="alert"]');
    document.querySelector('button').addEventListener('click', () =&gt; {
      const quantity = Number(input.value);
      if (!Number.isInteger(quantity) || quantity &lt; 1 || quantity &gt; 5) {
        alert.textContent = 'Enter a quantity from 1 to 5.';
        return;
      }
      alert.textContent = '';
      subtotal.textContent = '$' + (quantity * 10).toFixed(2);
    });
  });

  await page.getByLabel('Quantity').fill('3');
  await page.getByRole('button', { name: 'Update total' }).click();
  await expect(page.getByLabel('Subtotal')).toHaveText('$30.00');

  await page.getByLabel('Quantity').fill('0');
  await page.getByRole('button', { name: 'Update total' }).click();
  await expect(page.getByRole('alert')).toHaveText('Enter a quantity from 1 to 5.');
  await expect(page.getByLabel('Subtotal')).toHaveText('$30.00');
});</code></pre>
<p>Em um projeto Node existente, instale o runner e o navegador:</p>
<pre><code>npm install --save-dev @playwright/test
npx playwright install chromium
npx playwright test tests/cart.spec.js</code></pre>
<p>O exemplo testa apenas a interface sintética criada no próprio teste.</p>
<h3>Escolha de ferramenta pelo contexto</h3>
<ul>
  <li><strong>Playwright:</strong> considere quando precisar de fluxos multi-browser, isolamento de contexto e a linguagem suportada pelo time.</li>
  <li><strong>Cypress:</strong> considere quando o time trabalha principalmente com aplicações web em JavaScript/TypeScript e valoriza o runner integrado e seu modelo de depuração.</li>
  <li><strong>Selenium:</strong> considere quando a compatibilidade com uma grade, linguagem ou ecossistema WebDriver existente for importante; avalie o custo de configuração e sincronização.</li>
</ul>
<p>Não há uma ferramenta universalmente melhor: compare cobertura necessária, familiaridade do time, integração, estabilidade e custo de manutenção.</p>
<h3>Prática guiada</h3>
<p>Liste cinco cenários do seu projeto. Para cada um, compare risco, frequência, estabilidade e custo; decida entre teste manual e automação, escolha um nível de teste e justifique a ferramenta com base nos requisitos do time.</p>
<h3>Erros comuns</h3>
<ul><li>Automatizar uma interface instável antes de esclarecer o comportamento esperado.</li><li>Escolher ferramenta apenas por popularidade ou preferência pessoal.</li><li>Concentrar a estratégia em testes E2E sem considerar verificações mais rápidas e isoladas.</li></ul>
<h3>Recap</h3>
<p>Automatize quando o benefício recorrente justificar o custo total. Escolha a ferramenta pelo contexto e distribua verificações pelos níveis adequados.</p>`,
            answerKey: {
              exercise: "Example decision set: (1) repeated quantity/subtotal regression—high frequency, stable, low maintenance; automate a fast UI check. (2) poorly understood coupon wording—explore manually first, then automate stable rules. (3) price calculation boundaries—prefer a fast unit/integration check and retain a critical end-to-end example. (4) supported-browser smoke flow—automate a small cross-browser set if coverage is a requirement. (5) one-time prototype with changing UI—manual review until behavior stabilizes. Choose Playwright, Cypress, or Selenium by required browsers, language, existing grid, debugging, and maintenance cost—not popularity.",
              rubric: "Compares five scenarios using risk/frequency/stability/cost (4 pts); justifies manual vs automation and test level for each (3 pts); explains tool selection against project constraints (2 pts); names one maintenance or reliability trade-off (1 pt).",
              exercisePt: "Decisões de exemplo: (1) regressão repetida de quantidade/subtotal—alta frequência, estável e barata de manter; automatizar uma verificação rápida de UI. (2) texto de cupom pouco compreendido—explorar manualmente primeiro e automatizar regras estáveis depois. (3) limites do cálculo de preço—preferir verificação rápida de unidade/integração e manter um exemplo E2E crítico. (4) smoke em navegadores suportados—automatizar um conjunto pequeno se a cobertura for requisito. (5) protótipo pontual com UI em mudança—revisar manualmente até o comportamento estabilizar. Escolha Playwright, Cypress ou Selenium por navegadores, linguagem, grid existente, depuração e custo de manutenção, não por popularidade.",
              rubricPt: "Compara cinco cenários por risco/frequência/estabilidade/custo (4 pts); justifica manual vs automação e nível em cada caso (3 pts); relaciona ferramenta às restrições do projeto (2 pts); identifica um trade-off de manutenção ou confiabilidade (1 pt)."
            },
            resources: [
              { label: "Playwright Docs", url: "https://playwright.dev/docs/intro" },
              { label: "Cypress Docs", url: "https://docs.cypress.io/" },
              { label: "Selenium Documentation", url: "https://www.selenium.dev/documentation/" }
            ],
            reviewed: "2026-12-20"
          }
        ]
      }
    ]
  }

];
