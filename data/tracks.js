window.TG_QAWAY_TRACKS = [
  {
    id: "starter",
    slug: "guild-initiation",
    title: "🚀 Iniciação da Guilda",
    icon: "🚀",
    color: "#10b981",
    description: "Sua jornada como recruta da Guilda. Fundamentos de QA, testes manuais e primeiros passos em automação.",
    level: "Iniciante",
    topics: ["Fundamentos de QA", "Testes manuais", "BDD/Gherkin", "Agile", "Git"],
    courses: [
      {
        id: "c1",
        title: "Introdução à Qualidade de Software",
        lessons: [
          {
            id: "l1",
            title: "O que é QA e por que importa",
            duration: "40 min",
            content: "<h3>QA é mais que encontrar bugs</h3><p>Qualidade de software é criar confiança no produto antes dele chegar ao usuário.</p><h3>O que um QA faz</h3><ul><li>Entende o risco</li><li>Cria cenários de teste</li><li>Colabora cedo com o time</li><li>Protege o usuário final</li></ul>",
            resources: []
          },
          {
            id: "l2",
            title: "Papéis: QA, QC e Tester",
            duration: "35 min",
            content: "<h3>Diferenças importantes</h3><ul><li><strong>QA:</strong> processos e prevenção</li><li><strong>QC:</strong> verificação do produto</li><li><strong>Tester:</strong> executa os testes</li></ul>",
            resources: []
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
            content: "<h3>O SDLC</h3><p>Software Development Lifecycle: planejamento, requisitos, design, desenvolvimento, testes, deploy.</p><h3>Shift-left</h3><p>Trazer QA para perto da definição da solução, antes do código existir.</p>",
            resources: []
          },
          {
            id: "l4",
            title: "Testes funcionais vs não-funcionais",
            duration: "45 min",
            content: "<h3>Funcionais</h3><p>Validam se a aplicação faz o que foi prometida.</p><h3>Não-funcionais</h3><p>Performance, segurança, acessibilidade, usabilidade.</p>",
            resources: []
          }
        ]
      }
    ]
  },
  {
    id: "intermediate",
    slug: "advanced-testing",
    title: "⚡ Testes Avançados",
    icon: "⚡",
    color: "#f59e0b",
    description: "Técnicas de teste mais sofisticadas: automação, performance, segurança.",
    level: "Intermediário",
    topics: ["Automação", "Performance", "Segurança", "API Testing"],
    courses: [
      {
        id: "c3",
        title: "Técnicas de Teste",
        lessons: [
          {
            id: "l5",
            title: "Partição de Equivalência e Valor Limite",
            duration: "50 min",
            content: "<h3>Partição de Equivalência</h3><p>Dividir valores em grupos onde todos produzem o mesmo comportamento.</p><h3>Valor Limite</h3><p>Testar nos limites exatos e vizinhos: 0, 1, 100, 101.</p>",
            resources: []
          },
          {
            id: "l6",
            title: "Exploratório Testing",
            duration: "45 min",
            content: "<h3>Teste sem Script</h3><p>Aprendizado e design de testes acontecem simultaneamente.</p><h3>Charter</h3><p>Missão de teste com tempo limitado.</p>",
            resources: []
          }
        ]
      }
    ]
  },
  {
    id: "senior",
    slug: "mastery",
    title: "👑 Maestria em QA",
    icon: "👑",
    color: "#8b5cf6",
    description: "Liderança em qualidade, estratégia de testes, mentoring.",
    level: "Sênior",
    topics: ["Liderança", "Estratégia", "CI/CD", "Arquitetura de Testes"],
    courses: [
      {
        id: "c4",
        title: "Agile e Scrum",
        lessons: [
          {
            id: "l7",
            title: "Cerimônias Agile",
            duration: "50 min",
            content: "<h3>Sprint Planning</h3><p>Seleção de histórias e planejamento.</p><h3>Daily Standup</h3><p>Sincronização de 15 minutos.</p><h3>Sprint Review</h3><p>Demonstração do trabalho pronto.</p><h3>Retrospective</h3><p>Reflexão sobre o processo.</p>",
            resources: []
          },
          {
            id: "l8",
            title: "Three Amigos",
            duration: "40 min",
            content: "<h3>PO + Dev + QA</h3><p>Três perspectivas diferentes refinando histórias juntas.</p><h3>Benefícios</h3><p>Elimina ambiguidade, alinha expectativas, reduz retrabalho.</p>",
            resources: []
          }
        ]
      }
    ]
  }
,
  {
    id: "web",
    slug: "web-automation",
    title: "Automacao Web",
    icon: "web-auto",
    color: "#3b82f6",
    description: "Domine automacao de testes web com Playwright, Cypress e Selenium. Do basico a frameworks escalaveis.",
    level: "Intermediario",
    topics: ["Playwright", "Cypress", "Page Objects", "CI/CD", "Visual Regression"],
    courses: [
      {
        id: "cw1",
        title: "Fundamentos de Automacao Web",
        lessons: [
          {
            id: "cw1-l1",
            title: "Por que Automatizar e Escolha de Ferramenta",
            duration: "45 min",
            objectives: ["Entender piramide de testes", "Comparar ferramentas", "Definir estrategia"],
            prerequisites: ["JavaScript basico", "HTML/CSS", "Conceitos de QA"],
            content: "<h3>Objetivos</h3><ul><li>Entender quando automatizar vs testar manualmente</li><li>Comparar Playwright, Cypress e Selenium</li><li>Definir criterios de escolha para seu contexto</li></ul><h3>Conteudo</h3><p>A automacao nao substitui testes manuais - ela complementa. A regra 70/20/10: 70% unitarios, 20% integracao, 10% E2E.</p><h3>Comparacao</h3><table><tr><th>Ferramenta</th><th>Pros</th><th>Contras</th></tr><tr><td>Playwright</td><td>Multi-browser, rapido, API moderna</td><td>Curva de aprendizado media</td></tr><tr><td>Cypress</td><td>DX excelente, time-travel debugging</td><td>Single browser tab, apenas JS</td></tr><tr><td>Selenium</td><td>Multi-linguagem, padrao da industria</td><td>Lento, flaky, setup complexo</td></tr></table><h3>Exercicio</h3><p>Liste 5 cenarios do seu projeto e decida: automatizar ou manual? Justifique.</p>",
            resources: [
              { "label": "Playwright Docs", "url": "https://playwright.dev/" },
              { "label": "Cypress Docs", "url": "https://docs.cypress.io/" }
            ],
            reviewed: "2026-04-15"
          }
        ]
      }
    ]
  }

];
