const fs = require("fs");
const content = fs.readFileSync("data/tracks.js", "utf8");

// Find the array end
const arrayEnd = content.lastIndexOf("];");
console.log("Array end:", arrayEnd);

// The senior track ends just before the final ];
// Find the last } before the final ];
const beforeArrayEnd = content.substring(0, arrayEnd);
const lastBrace = beforeArrayEnd.lastIndexOf("}");
console.log("Last brace before array end:", lastBrace);

// Insert new tracks after the last } (end of senior track) but before ];
const newTracks = `
  // NEW TRACKS START
  {
    id: "web",
    slug: "web-automation",
    title: "Automação Web",
    icon: "web-auto",
    color: "#3b82f6",
    description: "Domine automação de testes web com Playwright, Cypress e Selenium. Do básico a frameworks escaláveis.",
    level: "Intermediário",
    topics: ["Playwright", "Cypress", "Page Objects", "CI/CD", "Visual Regression"],
    courses: [
      {
        id: "w1",
        title: "Fundamentos de Automação Web",
        lessons: [
          {
            id: "w1-l1",
            title: "Por que Automatizar e Escolha de Ferramenta",
            duration: "45 min",
            objectives: ["Entender pirâmide de testes", "Comparar ferramentas", "Definir estratégia"],
            prerequisites: ["JavaScript básico", "HTML/CSS", "Conceitos de QA"],
            content: "<h3>Objetivos</h3><ul><li>Entender quando automatizar vs testar manualmente</li><li>Comparar Playwright, Cypress e Selenium</li><li>Definir critérios de escolha para seu contexto</li></ul><h3>Conteúdo</h3><p>A automação não substitui testes manuais - ela complementa. A regra 70/20/10: 70% unitários, 20% integração, 10% E2E.</p><h3>Comparação</h3><table><tr><th>Ferramenta</th><th>Prós</th><th>Contras</th></tr><tr><td>Playwright</td><td>Multi-browser, rápido, API moderna</td><td>Curva de aprendizado média</td></tr><tr><td>Cypress</td><td>DX excelente, time-travel debugging</td><td>Single browser tab, apenas JS</td></tr><tr><td>Selenium</td><td>Multi-linguagem, padrão da indústria</td><td>Lento, flaky, setup complexo</td></tr></table><h3>Exercício</h3><p>Liste 5 cenários do seu projeto e decida: automatizar ou manual? Justifique.</p>",
            resources: [
              { label: "Playwright Docs", url: "https://playwright.dev/" },
              { label: "Cypress Docs", url: "https://docs.cypress.io/" }
            ],
            reviewed: "2026-04-15"
          }
        ]
      }
    ]
  }
];
