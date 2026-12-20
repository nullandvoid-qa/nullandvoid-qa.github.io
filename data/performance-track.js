/**
 * Performance Testing Track - Arena de Carga
 * Complete performance testing curriculum with K6 & JMeter
 */

window.TG_PERFORMANCE_TRACK = {
  id: "performance",
  slug: "performance-testing",
  title: "Arena de Carga",
  icon: "perf",
  color: "#10b981",
  description: "Defina cenários e limites, execute testes de baixa escala em alvos autorizados e interprete métricas com k6 e JMeter.",
  level: "Intermediário",
  modules: 3,
  hours: 6,
  topics: ["Load Testing", "K6", "JMeter", "Performance Analysis", "SLAs"],
  courses: [
    {
      id: "c-perf-1",
      title: "Fundamentos de Performance Testing",
      lessons: [
        {
          id: "perf-l1",
          title: "Por que Performance Importa",
          duration: "40 min",
          reviewed: "2026-12-20",
          objectives: [
            "Explicar como performance afeta a experiência em uma tarefa",
            "Diferenciar padrões comuns de teste de performance",
            "Definir objetivos mensuráveis de performance para um cenário"
          ],
          prerequisites: ["Conceitos basicos de HTTP", "Noções de arquitetura web"],
          content: `
<h3>Objetivos da Aula</h3>
<ul>
  <li>Explicar como performance afeta a experiência em uma tarefa</li>
  <li>Diferenciar padrões comuns de teste de performance</li>
  <li>Definir objetivos mensuráveis de performance para um cenário</li>
</ul>

<h3>Impacto na experiência</h3>
<p>Respostas lentas podem frustrar usuários e reduzir a conclusão de tarefas. O efeito depende do público, da tarefa e do contexto; meça a experiência do seu próprio produto em vez de assumir uma porcentagem universal.</p>

<h3>Exemplos de impacto</h3>
<ul>
  <li>Uma busca lenta pode interromper a comparação de produtos.</li>
  <li>Uma falha durante o checkout pode impedir a conclusão da compra.</li>
  <li>Uma tela lenta em uma tarefa urgente pode levar a pessoa a tentar novamente ou abandonar o fluxo.</li>
</ul>

<h3>Performance Testing = Prevencao</h3>
<p>Teste antes que usuarios reais sofram.</p>

<h3>Tipos de Teste</h3>
<ul>
  <li><strong>Load test:</strong> avalia o comportamento sob uma carga esperada e definida.</li>
  <li><strong>Stress test:</strong> aumenta a carga além do esperado para observar limites e degradação.</li>
  <li><strong>Spike test:</strong> avalia uma mudança abrupta de carga.</li>
  <li><strong>Endurance/soak test:</strong> mantém uma carga por período prolongado para observar degradação gradual.</li>
</ul>

<h3>SLA = Service Level Agreement</h3>
<p>Um SLA é um compromisso acordado entre partes. Para planejar testes, defina objetivos mensuráveis (SLOs), como um limite de latência P95 e uma taxa máxima de erros, para uma jornada, carga e janela de medição específicas. Os valores devem vir dos requisitos do produto, não de um limite universal.</p>

<h3>Erros Comuns</h3>
<ul>
  <li>Testar apenas em ambiente de desenvolvimento (dados irreais)</li>
  <li>Nao definir criterios de pass/fail (thresholds) antes de rodar</li>
  <li>Ignorar P95/P99 e olhar apenas media</li>
  <li>Rodar teste uma vez e considerar pronto</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>Performance afeta a experiência e a conclusão de tarefas, mas o impacto deve ser medido no contexto do produto.</li>
  <li>Load, stress, spike e endurance/soak respondem a perguntas diferentes.</li>
  <li>Use objetivos de serviço mensuráveis e acordados para avaliar resultados.</li>
  <li>Teste em ambientes autorizados e planeje a carga antes de executá-la.</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Em um site de demonstração ou ambiente que você está autorizado a testar, use o DevTools (Network tab) para observar 5 requests e anote:</p>
<ol>
  <li>Tempo de resposta (ms)</li>
  <li>Status code</li>
  <li>Tamanho da resposta</li>
</ol>
<p>Relacione cada observação à experiência da tarefa. Esta inspeção manual é uma amostra exploratória, não um teste de carga nem uma medida isolada de SLA.</p>
`,
          resources: [
            { label: "Grafana k6: Load test types", url: "https://grafana.com/docs/k6/latest/testing-guides/test-types/" },
            { label: "Google: Web Performance", url: "https://web.dev/performance/" },
            { label: "WebPageTest", url: "https://www.webpagetest.org/" }
          ],
          answerKey: {
            exercise: "Answers vary by site and network. For each of five requests, capture elapsed time, HTTP status, and transferred size from DevTools. Explain which user task each request supports and investigate unusually slow or failed responses. Do not treat one browser run as a representative load test.",
            rubric: "Five requests with all three observations (3 pts); connects at least one observation to user impact (1 pt); notes that results depend on browser, network, and sample conditions (1 pt).",
            exercisePt: "As respostas variam conforme o site e a rede. Para cinco requisições, registre no DevTools tempo decorrido, status HTTP e tamanho transferido. Relacione cada requisição a uma tarefa do usuário e investigue respostas muito lentas ou com falha. Uma única execução no navegador não representa um teste de carga.",
            rubricPt: "Cinco requisições com as três observações (3 pts); relaciona ao menos uma observação ao impacto para o usuário (1 pt); reconhece que os resultados variam conforme navegador, rede e amostra (1 pt)."
          }
        },
        {
          id: "perf-l2",
          title: "Load, Stress e Endurance Testing",
          duration: "45 min",
          reviewed: "2026-12-20",
          objectives: [
            "Diferenciar load, stress, endurance e spike tests",
            "Escolher e justificar o tipo de teste adequado para uma pergunta de negócio",
            "Desenhar um perfil de carga e identificar limites seguros de execução"
          ],
          prerequisites: ["Aula anterior: Por que Performance Importa"],
          content: `
<h3>Objetivos da Aula</h3>
<ul>
  <li>Diferenciar load, stress, endurance e spike tests</li>
  <li>Escolher e justificar o tipo de teste adequado para uma pergunta de negócio</li>
  <li>Desenhar um perfil de carga e identificar limites seguros de execução</li>
</ul>

<h3>Load Test: Sob Carga Normal</h3>
<p>Simula a carga esperada para o sistema. Exemplo de pergunta: as jornadas críticas atendem aos objetivos acordados com o volume previsto?</p>
<p>Uso: validar o comportamento do sistema sob condições normais de operação.</p>
<p>Defina a carga esperada com base em requisitos e dados de uso, não em um número genérico. Execute somente em um ambiente próprio/autorizado e combine limites e janela de teste com quem o opera.</p>

<h3>Stress Test: Ate o Limite</h3>
<p>Aumente a carga de forma controlada além do esperado até alcançar um limite de segurança ou um objetivo de serviço. Defina uma condição de parada e monitore o sistema para evitar danos.</p>
<p>Uso: entender a margem operacional e como o sistema degrada sob carga maior.</p>

<h3>Endurance Test: Resistencia</h3>
<p>Testa por horas: <em>Ha memory leak? A performance degrada com o tempo?</em></p>
<p>Uso: Detectar vazamentos de memoria, conexoes nao fechadas, degradacao gradual.</p>

<h3>Spike Test: Pico Subito</h3>
<p>Avalia uma mudança abrupta entre níveis de carga definidos no perfil do teste. O tamanho e a duração do pico devem refletir requisitos e limites aprovados.</p>
<p>Uso: observar comportamento de escalabilidade, cache e mecanismos de proteção.</p>

<h3>Perfil hipotético: e-commerce em período de pico</h3>
<p>Os números abaixo são fictícios e servem somente para desenhar um perfil, não para executar essa carga. Dimensione testes reais com dados e requisitos do ambiente, autorização explícita e limites acordados com quem o opera.</p>
<pre><code>Load Test: 5000 usuarios simultaneos -> esperado
Stress Test: aumenta ate 50000 -> encontra breaking point
Spike Test: 100 -> 10000 em 10 segundos -> falha?
Endurance: roda 8 horas -> memoria saudavel?</code></pre>

<h3>Erros Comuns</h3>
<ul>
  <li>Confundir load test com stress test</li>
  <li>Assumir que spike é sempre o cenário mais crítico sem analisar riscos e uso do produto</li>
  <li>Escolher a duração de endurance sem relacioná-la ao risco ou ao padrão de uso</li>
  <li>Nao monitorar recursos do servidor durante o teste</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>Load = carga normal, Stress = ate quebrar, Endurance = longo prazo, Spike = pico repentino</li>
  <li>Cada tipo responde a uma pergunta de negocio diferente</li>
  <li>Selecione os tipos de teste conforme risco, perfil de uso e objetivos do serviço</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Como exercício somente de planejamento, desenhe um perfil de carga (stages) para um site de streaming que lança uma nova série às 21h de sexta. Não execute os números fictícios abaixo. Entregue as etapas, pausas de pensamento, janela do teste, métricas a monitorar, uma condição de parada e a aprovação necessária do responsável pelo ambiente. Explique qual pergunta de negócio o perfil responde.</p>
<ul>
  <li>Usuarios basicos: 5000</li>
  <li>Pico no lancamento: 50000 em 5 min</li>
  <li>Sustentado por 2 horas</li>
  <li>Decaida gradual</li>
</ul>
`,
          resources: [
            { label: "Grafana k6: Load test types", url: "https://grafana.com/docs/k6/latest/testing-guides/test-types/" },
            { label: "Grafana k6: Scenarios", url: "https://grafana.com/docs/k6/latest/using-k6/scenarios/" }
          ],
          answerKey: {
            exercise: "Planning-only profile: ramp from 5,000 to 50,000 over 5 minutes, hold for 2 hours, then ramp down over 10 minutes; include user think time and identify the launch spike. Also name the test window, metrics to monitor, a stop condition (for example, agreed error/latency limit or resource ceiling), and the environment owner's approval. These fictional values are not for execution.",
            rubric: "Stages and spike are correctly identified (2 pts); think time and monitoring are included (2 pts); stop condition and owner authorization are explicit (3 pts); explains how the profile answers a business question (2 pts); labels the figures as planning-only (1 pt).",
            exercisePt: "Perfil somente para planejamento: aumente de 5.000 para 50.000 em 5 minutos, mantenha por 2 horas e reduza em 10 minutos; inclua pausas de pensamento e identifique o pico do lançamento. Informe também a janela, métricas a monitorar, uma condição de parada (por exemplo, limite acordado de erros/latência ou de recursos) e aprovação da pessoa responsável pelo ambiente. Os valores fictícios não devem ser executados.",
            rubricPt: "Etapas e pico corretos (2 pts); inclui pausas e monitoramento (2 pts); explicita condição de parada e autorização (3 pts); relaciona o perfil à pergunta de negócio (2 pts); identifica os números como exclusivos de planejamento (1 pt)."
          }
        },
        {
          id: "perf-l3",
          title: "Metricas: Latencia, Throughput, Taxa de Erro",
          duration: "40 min",
          reviewed: "2026-12-20",
          objectives: [
            "Interpretar latencia (min, max, P50, P95, P99)",
            "Calcular e analisar throughput (RPS)",
            "Definir thresholds de aceitacao para taxa de erro"
          ],
          prerequisites: ["Aulas anteriores do modulo"],
          content: `
<h3>Objetivos da Aula</h3>
<ul>
  <li>Interpretar latencia (min, max, P50, P95, P99)</li>
  <li>Calcular e analisar throughput (RPS)</li>
  <li>Definir thresholds de aceitacao para taxa de erro</li>
</ul>

<h3>Latencia (Response Time)</h3>
<p>Quanto tempo leva para responder?</p>
<ul>
  <li><strong>Min:</strong> melhor caso</li>
  <li><strong>Max:</strong> pior caso</li>
  <li><strong>P50 (mediana):</strong> 50% das respostas abaixo deste valor</li>
  <li><strong>P95:</strong> 95% das respostas no valor ou abaixo dele; use quando esse percentil fizer sentido para o objetivo do serviço.</li>
  <li><strong>P99:</strong> 99% das respostas no valor ou abaixo dele; ajuda a observar a cauda longa da distribuição.</li>
</ul>
<p><strong>Regra de ouro:</strong> NUNCA use apenas media. P95 e P99 revelam a experiencia real do usuario.</p>

<h3>Throughput (RPS - Requests Per Second)</h3>
<p>Quantas requisicoes por segundo o sistema processa?</p>
<p>Exemplo: API aguenta 500 RPS? Depois degrada?</p>
<p><strong>Formula:</strong> Total requests / Duracao do teste (segundos)</p>

<h3>Taxa de Erro</h3>
<p>% de requisicoes que falham (HTTP 5xx, timeout, network error).</p>
<p>Defina a taxa máxima de erros como um objetivo do serviço. Um limite aceitável depende dos requisitos, do tipo de operação e do impacto das falhas.</p>

<h3>Exemplo de Relatorio</h3>
<pre><code>Load Test Results:
Throughput: 1500 RPS
Latencia media: 150ms
P50: 120ms
P95: 300ms
P99: 800ms
Taxa de erro: 0.5%

Exemplo de veredito: PASSOU apenas se esses resultados atenderem aos objetivos acordados para o serviço.</code></pre>

<h3>Erros Comuns</h3>
<ul>
  <li>Reportar apenas media de latencia (esconde outliers)</li>
  <li>Ignorar a cauda longa quando ela for relevante para o objetivo do serviço</li>
  <li>Nao correlacionar throughput com latencia</li>
  <li>Aceitar falhas sem compará-las com os limites acordados e o impacto do fluxo</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>Latencia: use P95/P99, nao media</li>
  <li>Throughput: RPS sustentavel vs pico</li>
  <li>Avalie taxa de erro em relação ao limite acordado</li>
  <li>Sempre defina thresholds ANTES de rodar o teste</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Para este exercício, considere o objetivo acordado: P95 &lt; 500 ms e taxa de erro &lt; 1%. Calcule RPS por endpoint e identifique quais atendem a ambos os limites.</p>
<pre><code>Endpoint | Requests | Duration | RPS | P95    | Error%
---------|----------|----------|-----|--------|-------
login    | 1000     | 10s      | 100 | 450ms  | 0.5%
search   | 1000     | 20s      | 50  | 1200ms | 0.2%
checkout | 1000     | 20s      | 50  | 3000ms | 2%</code></pre>
<p>RPS = amostras ÷ duração em segundos. Use os limites acima apenas para este exercício, não como valores universais.</p>
`,
          resources: [
            { label: "Grafana k6: Metrics and percentiles", url: "https://grafana.com/docs/k6/latest/using-k6/metrics/reference/" },
            { label: "Grafana k6: Thresholds", url: "https://grafana.com/docs/k6/latest/using-k6/thresholds/" }
          ],
          answerKey: {
            exercise: "Login: 100 RPS, P95 450 ms and 0.5% errors, so it passes. Search: 50 RPS, P95 1200 ms and 0.2% errors, so it fails latency only. Checkout: 50 RPS, P95 3000 ms and 2% errors, so it fails both limits.",
            rubric: "Calculates all three RPS values (2 pts); correctly applies both limits to each endpoint (2 pts); proposes a follow-up investigation tied to a failing endpoint (1 pt).",
            exercisePt: "Login: 100 RPS, P95 de 450 ms e 0,5% de erros: aprovado. Search: 50 RPS, P95 de 1.200 ms e 0,2% de erros: falha apenas no limite de latência. Checkout: 50 RPS, P95 de 3.000 ms e 2% de erros: falha nos dois limites.",
            rubricPt: "Calcula os três valores de RPS (2 pts); aplica corretamente os dois limites a cada endpoint (2 pts); propõe uma investigação relacionada a um endpoint reprovado (1 pt)."
          }
        }
      ]
    },
    {
      id: "c-perf-2",
      title: "K6: Load Testing Moderno",
      lessons: [
        {
          id: "perf-l4",
          title: "K6 Basics: Seu Primeiro Script",
          duration: "45 min",
          reviewed: "2026-12-20",
          objectives: [
            "Instalar e configurar K6 localmente",
            "Escrever um script K6 basico com checks e thresholds",
            "Executar e interpretar o output do K6"
          ],
          prerequisites: ["Conceitos básicos de JavaScript"],
          content: `
<h3>Objetivos da Aula</h3>
<ul>
  <li>Instalar e configurar K6 localmente</li>
  <li>Escrever um script K6 basico com checks e thresholds</li>
  <li>Executar e interpretar o output do K6</li>
</ul>

<h3>O que e K6?</h3>
<p>K6 e uma ferramenta de performance testing com scripting em JavaScript. Leve, rapida e moderna.</p>

<h3>Por que K6?</h3>
<ul>
  <li>JavaScript (facil para QA)</li>
  <li>Rapido e com sintaxe clara</li>
  <li>Cloud-ready (K6 Cloud)</li>
  <li>Open source</li>
</ul>

<h3>Instalacao</h3>
<p>Use as instruções oficiais de instalação atualizadas para seu sistema operacional e confirme a instalação com <code>k6 version</code>. Os métodos e pacotes disponíveis podem mudar entre versões e distribuições.</p>

<h3>Seu Primeiro Script</h3>
<p>Substitua a URL pelo endpoint de saúde de uma aplicação local ou ambiente de teste que você controla ou tem autorização explícita para testar. Não gere carga contra sites públicos ou produção sem autorização.</p>
<pre><code>import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '30s',
  thresholds: {
    'http_req_duration': ['p(95)<2000'],
    'http_req_failed': ['rate<0.01'],
  },
};

export default function() {
  const res = http.get('http://127.0.0.1:3000/health');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'latency < 2000ms': (r) => r.timings.duration < 2000,
  });
  sleep(1);
}</code></pre>

<h3>Rodando</h3>
<pre><code>k6 run script.js</code></pre>

<h3>Output Esperado</h3>
<p>O output depende do endpoint e do ambiente. Compare os valores reais de <code>http_req_duration</code> e <code>http_req_failed</code> com os thresholds definidos; o teste só passa se todos os thresholds forem atendidos.</p>

<h3>Erros Comuns</h3>
<ul>
  <li>Esquecer <code>sleep()</code> - gera carga irreal (loop infinito)</li>
  <li>Nao definir thresholds - teste sempre "passa"</li>
  <li>Usar URL de producao em script de desenvolvimento</li>
  <li>Nao importar <code>sleep</code> e <code>check</code> do k6</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>K6 usa JavaScript - facil para QAs</li>
  <li>Script tem <code>options</code> (config) e <code>default function</code> (logica)</li>
  <li><code>check</code> valida assertions, <code>sleep</code> controla ritmo</li>
  <li>Thresholds definem pass/fail automatico</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Adapte o script para o endpoint de saúde da sua aplicação local ou ambiente autorizado:</p>
<ul>
  <li>5 VUs por 15 segundos</li>
  <li>Threshold: P95 &lt; 1000ms, error rate &lt; 1%</li>
  <li>Check: status 200 e response tem header "Content-Type"</li>
</ul>
<p>Execute em baixa escala e interprete o resultado. Confirme que o alvo é seu ambiente local/de teste antes de iniciar.</p>
`,
          resources: [
            { label: "Grafana k6 Documentation", url: "https://grafana.com/docs/k6/latest/" },
            { label: "Grafana k6: Script Examples", url: "https://grafana.com/docs/k6/latest/examples/" },
            { label: "Grafana k6: JavaScript API", url: "https://grafana.com/docs/k6/latest/javascript-api/" }
          ],
          answerKey: {
            exercise: "Example adaptation: options use 5 VUs and 15 seconds; thresholds are `http_req_duration: ['p(95)<1000']` and `http_req_failed: ['rate<0.01']`. Check `res.status === 200` and that a response header name matches `content-type` case-insensitively. Keep the URL on 127.0.0.1 or another explicitly authorized test target.",
            rubric: "Uses 5 VUs for 15 seconds (2 pts); defines both correct thresholds (3 pts); checks status 200 and Content-Type (3 pts); confirms the target is local/authorized (2 pts).",
            exercisePt: "Adaptação de exemplo: options usa 5 VUs por 15 segundos; os limites são `http_req_duration: ['p(95)<1000']` e `http_req_failed: ['rate<0.01']`. Verifique `res.status === 200` e se o nome de um cabeçalho corresponde a `content-type` sem diferenciar maiúsculas/minúsculas. Mantenha a URL em 127.0.0.1 ou em outro alvo de teste explicitamente autorizado.",
            rubricPt: "Usa 5 VUs por 15 segundos (2 pts); define os dois limites corretos (3 pts); verifica status 200 e Content-Type (3 pts); confirma alvo local/autorizado (2 pts)."
          }
        },
        {
          id: "perf-l5",
          title: "Load Test Real: Simulando Black Friday",
          duration: "50 min",
          reviewed: "2026-12-20",
          objectives: [
            "Cenarios de stages para ramp-up e spike",
            "Configurar thresholds realistas para e-commerce",
            "Estruturar script com multiplas etapas (home, product, cart, checkout)"
          ],
          prerequisites: ["Aula anterior: K6 Basics"],
          content: `
<h3>Objetivos da Aula</h3>
<ul>
  <li>Cenarios de stages para ramp-up e spike</li>
  <li>Configurar thresholds realistas para e-commerce</li>
  <li>Estruturar script com multiplas etapas (home, product, cart, checkout)</li>
</ul>

<h3>Cenario: E-commerce Black Friday</h3>
<p>Você precisa avaliar um fluxo de compra em um ambiente de teste autorizado. O exemplo abaixo usa uma aplicação local ilustrativa: adapte as rotas e os dados ao contrato do seu próprio demo; não execute contra produção nem contra um serviço de terceiros.</p>

<h3>API de demonstração local</h3>
<p>Salve como <code>server.mjs</code> e execute com <code>node server.mjs</code>. O servidor aceita conexões somente de loopback, não acessa serviços externos e usa dados fixos para este exercício.</p>
<pre><code>import { createServer } from 'node:http';

const demoToken = 'demo-token';

function send(res, status, body, contentType = 'application/json') {
  res.writeHead(status, { 'Content-Type': contentType });
  res.end(contentType === 'application/json' ? JSON.stringify(body) : body);
}

async function readJson(req, res) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
  } catch {
    send(res, 400, { error: 'Invalid JSON body' });
    return null;
  }
}

const server = createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    send(res, 200, { status: 'ok' });
    return;
  }
  if (req.method === 'GET' && req.url === '/') {
    send(res, 200, 'Local performance-test demo', 'text/plain');
    return;
  }
  if (req.method === 'GET' && req.url === '/api/products/demo-product') {
    send(res, 200, { id: 'demo-product', name: 'Demo product', price: 10 });
    return;
  }
  if (req.method === 'POST' && req.url === '/api/login') {
    const body = await readJson(req, res);
    if (!body) return;
    if (body.email !== 'learner@example.test' || body.password !== 'demo-password') {
      send(res, 401, { error: 'Invalid demo credentials' });
      return;
    }
    send(res, 200, { token: demoToken });
    return;
  }

  const authorized = req.headers.authorization === 'Bearer ' + demoToken;
  if (req.method === 'POST' && req.url === '/api/cart') {
    if (!authorized) {
      send(res, 401, { error: 'Authentication required' });
      return;
    }
    const body = await readJson(req, res);
    if (!body) return;
    if (body.productId !== 'demo-product' || body.quantity !== 1) {
      send(res, 400, { error: 'Use the demo product and quantity 1' });
      return;
    }
    send(res, 200, { id: 'demo-cart' });
    return;
  }
  if (req.method === 'POST' && req.url === '/api/checkout') {
    if (!authorized) {
      send(res, 401, { error: 'Authentication required' });
      return;
    }
    const body = await readJson(req, res);
    if (!body) return;
    if (body.cartId !== 'demo-cart') {
      send(res, 400, { error: 'A valid demo cart is required' });
      return;
    }
    send(res, 200, { status: 'complete', orderId: 'demo-order' });
    return;
  }
  send(res, 404, { error: 'Route not found' });
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Demo API listening on http://127.0.0.1:3000');
});</code></pre>
<p>Em outro terminal, execute o script k6 abaixo, que usa por padrão esse endereço local. O login de demonstração é <code>learner@example.test</code> / <code>demo-password</code>; credenciais inválidas recebem 401 e não podem criar carrinho.</p>

<h3>Script K6 ilustrativo</h3>
<pre><code>import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:3000';

export const options = {
  stages: [
    { duration: '30s', target: 2 },    // Small ramp-up for the local demo
    { duration: '1m', target: 2 },     // Low sustained load
    { duration: '15s', target: 5 },    // Small illustrative spike
    { duration: '30s', target: 5 },    // Short sustained load
    { duration: '15s', target: 0 },    // Ramp-down
  ],
  thresholds: {
    'http_req_duration': ['p(95)<2000'],
    'http_req_failed': ['rate<0.01'],
    'checks': ['rate>0.99'],
  },
};

export default function() {
  const headers = { 'Content-Type': 'application/json' };

  const home = http.get(\`\${BASE_URL}/\`);
  check(home, { 'home loads': (r) => r.status === 200 });
  sleep(1);

  const product = http.get(\`\${BASE_URL}/api/products/demo-product\`);
  check(product, { 'product loads': (r) => r.status === 200 });
  sleep(1);

  const login = http.post(
    \`\${BASE_URL}/api/login\`,
    JSON.stringify({ email: 'learner@example.test', password: 'demo-password' }),
    { headers },
  );
  check(login, { 'demo login succeeds': (r) => r.status === 200 });
  const token = login.json('token');
  const authHeaders = { ...headers, Authorization: \`Bearer \${token}\` };

  const cart = http.post(
    \`\${BASE_URL}/api/cart\`,
    JSON.stringify({ productId: 'demo-product', quantity: 1 }),
    { headers: authHeaders },
  );
  check(cart, { 'demo cart accepts item': (r) => r.status === 200 });
  sleep(1);

  const checkout = http.post(
    \`\${BASE_URL}/api/checkout\`,
    JSON.stringify({ cartId: cart.json('id') }),
    { headers: authHeaders },
  );
  check(checkout, { 'demo checkout succeeds': (r) => r.status === 200 });
}</code></pre>

<h3>Analisando o resultado</h3>
<p>O exemplo usa thresholds ilustrativos. Considere falha somente quando os resultados não atendem aos objetivos acordados para a aplicação; diagnostique antes de sugerir uma mudança de infraestrutura.</p>
<p>Foque no checkout - costuma ser o gargalo (DB writes, payment gateway, inventory lock).</p>

<h3>Erros Comuns</h3>
<ul>
  <li>Testar apenas home page (nao representa fluxo real)</li>
  <li>Nao simular think time (sleep) - gera carga irreal</li>
  <li>Thresholds muito brandos (P95 &lt; 10s = inutil)</li>
  <li>Nao testar fluxo completo ate checkout</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>Stages permitem ramp-up, sustained, spike, ramp-down</li>
  <li>Script deve simular jornada real do usuario</li>
  <li>Checkout e o fluxo mais critico para testar</li>
  <li>Thresholds devem refletir SLA de negocio</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Usando somente a aplicação de demonstração local/autorizada, adapte o script para:</p>
<ol>
  <li>Confirmar que o login falho não permite adicionar item ao carrinho.</li>
  <li>Verificar que o token do login válido é enviado nas etapas seguintes.</li>
  <li>Definir um threshold de checkout baseado no requisito do demo e justificar o valor.</li>
</ol>
<p>Comece com poucos usuários virtuais e interrompa a execução se o ambiente apresentar instabilidade.</p>
`,
          resources: [
            { label: "Grafana k6: Scenarios", url: "https://grafana.com/docs/k6/latest/using-k6/scenarios/" },
            { label: "Grafana k6: Checks", url: "https://grafana.com/docs/k6/latest/using-k6/checks/" }
          ],
          answerKey: {
            exercise: "Send invalid credentials and verify the demo rejects login; send valid demo credentials, extract the token, and include it in cart and checkout requests. Choose and explain a checkout threshold from the demo's stated requirement.",
            rubric: "Checks rejected invalid login (1 pt); extracts and reuses a valid token (2 pts); validates the full authorized flow (1 pt); links the threshold to an explicit requirement (1 pt).",
            exercisePt: "Envie credenciais inválidas e confirme que o demo rejeita o login; depois use credenciais válidas de demonstração, extraia o token e inclua-o nas requisições de carrinho e checkout. Escolha um limite de checkout com base no requisito declarado pelo demo e justifique-o.",
            rubricPt: "Confirma a rejeição do login inválido (1 pt); extrai e reutiliza um token válido (2 pts); valida o fluxo autorizado completo (1 pt); relaciona o limite a um requisito explícito (1 pt)."
          }
        }
      ]
    },
    {
      id: "c-perf-3",
      title: "JMeter: Teste Distribuido em Escala",
      lessons: [
        {
          id: "perf-l6",
          title: "JMeter Basics: GUI e Componentes",
          duration: "45 min",
          reviewed: "2026-12-20",
          objectives: [
            "Identificar os componentes do JMeter (Test Plan, Thread Group, Samplers, Listeners) e explicar seus papéis",
            "Criar um Test Plan basico com HTTP Request",
            "Configurar Thread Group para carga desejada"
          ],
          prerequisites: ["Runtime Java compatível com a versão escolhida do JMeter", "Conceitos básicos de HTTP"],
          content: `
<h3>Objetivos da Aula</h3>
<ul>
  <li>Entender a arquitetura do JMeter (Test Plan, Thread Group, Samplers, Listeners)</li>
  <li>Criar um Test Plan basico com HTTP Request</li>
  <li>Configurar Thread Group para carga desejada</li>
</ul>

<h3>O que e JMeter?</h3>
<p>JMeter e uma ferramenta Apache para testes de carga distribuidos. Mais robusto que K6 para testes muito grandes e equipes que preferem GUI.</p>

<h3>Estrutura Basica</h3>
<ul>
  <li><strong>Test Plan:</strong> Container principal do teste</li>
  <li><strong>Thread Group:</strong> Usuarios simultaneos (threads), ramp-up, duracao</li>
  <li><strong>Samplers:</strong> HTTP Request, JDBC, JMS, FTP, etc.</li>
  <li><strong>Listeners:</strong> Resultados (View Results Tree, Summary Report, Graph Results)</li>
  <li><strong>Assertions:</strong> Validacoes de resposta (Response Assertion, Duration Assertion)</li>
  <li><strong>Config Elements:</strong> HTTP Header Manager, CSV Data Set Config, Cache Manager</li>
</ul>

<h3>Setup Basico</h3>
<ol>
  <li>Instale um runtime Java suportado pela versão do JMeter que baixar; confira os requisitos na <a href="https://jmeter.apache.org/download_jmeter.cgi" target="_blank" rel="noopener noreferrer">página oficial de downloads</a>.</li>
  <li>Baixe e extraia a distribuição binária do JMeter.</li>
  <li>Abra <code>jmeter.bat</code> (Windows) ou <code>jmeter.sh</code> (Mac/Linux)</li>
  <li>Inicie o demo local criado na aula anterior ou escolha outro endpoint local/autorizado.</li>
</ol>

<h3>Adicionar Thread Group</h3>
<p>Comece pelo padrão do JMeter: 2 threads, ramp-up de 10 segundos e 1 loop. Use carga maior somente depois de validar a autorização, a capacidade e os limites do ambiente.</p>
<pre><code>Test Plan
└── Thread Group (Threads: 2, Ramp-up: 10s, Loop Count: 1)
    └── HTTP Request
        ├── Response Assertion
        └── Listener: Summary Report</code></pre>

<h3>Configurando HTTP Request</h3>
<ul>
  <li><strong>Protocol:</strong> http</li>
  <li><strong>Server Name or IP:</strong> 127.0.0.1</li>
  <li><strong>Path:</strong> /api/products/demo-product (endpoint GET do demo local da aula anterior)</li>
  <li><strong>Method:</strong> GET</li>
  <li>Adicione uma Response Assertion para o campo Response Code com valor esperado 200.</li>
  <li>Use Summary Report para analisar os resultados; View Results Tree serve para depuração de execuções pequenas e deve ser removido de testes maiores.</li>
</ul>

<h3>Erros Comuns</h3>
<ul>
  <li>Nao adicionar HTTP Header Manager (Content-Type, Authorization)</li>
  <li>Thread Group sem duracao definida (roda infinito ou uma vez)</li>
  <li>Nao usar CSV Data Set Config para dados variaveis (login, produtos)</li>
  <li>Esquecer Cache Manager e Cookie Manager (simula browser real)</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>JMeter = Test Plan + Thread Group + Samplers + Listeners + Assertions</li>
  <li>Thread Group define carga: threads, ramp-up, duration/loop count</li>
  <li>HTTP Request Sampler = a requisicao real</li>
  <li>Listeners so servem para ver resultados; nao adicionem muitos (performance)</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Use somente uma aplicação local ou um ambiente de teste autorizado. Não rode carga contra o httpbin.org, outro serviço público ou produção sem autorização explícita.</p>
<p>Crie um Test Plan que:</p>
<ol>
  <li>Inicie o demo local da aula anterior e faça GET em <code>http://127.0.0.1:3000/api/products/demo-product</code>.</li>
  <li>Comece com 2 threads, ramp-up de 10s e 1 loop.</li>
  <li>Adicione Response Assertion: Response Code = 200.</li>
  <li>Adicione o listener Summary Report; use View Results Tree somente para depuração inicial.</li>
  <li>Rode e analise throughput e error rate; interrompa se o ambiente ficar instável.</li>
</ol>
<p>O demo local somente responde em loopback. Na análise, confirme que as 2 requisições retornaram status 200 e que o Error % está em 0%; o throughput é apenas uma observação de uma amostra muito pequena, não uma estimativa de capacidade.</p>
`,
          resources: [
            { label: "JMeter Official", url: "https://jmeter.apache.org/" },
            { label: "Apache JMeter: Getting Started", url: "https://jmeter.apache.org/usermanual/get-started.html" },
            { label: "JMeter Best Practices", url: "https://jmeter.apache.org/usermanual/best-practices.html" }
          ],
          answerKey: {
            exercise: "Test Plan with a Thread Group (2 threads, 10-second ramp-up, 1 loop), HTTP Request to the learner's authorized local demo endpoint, Response Assertion for status 200, and Summary Report listener.",
            rubric: "All components present (3 pts). Assertion correct (1 pt). Listener added (1 pt).",
            exercisePt: "Plano com Thread Group (2 threads, ramp-up de 10 s e 1 loop), requisição HTTP para endpoint local autorizado, Response Assertion para status 200 e listener Summary Report.",
            rubricPt: "Todos os componentes presentes (3 pts); asserção correta (1 pt); listener adicionado (1 pt)."
          }
        },
        {
          id: "perf-l7",
          title: "Monitoramento e Analise de Resultados",
          duration: "45 min",
          reviewed: "2026-12-20",
          objectives: [
            "Escolher o listener adequado para cada analise",
            "Interpretar Summary Report e identificar gargalos",
            "Correlacionar metricas de aplicacao com infraestrutura"
          ],
          prerequisites: ["Aula anterior: JMeter Basics"],
          content: `
<h3>Objetivos da Aula</h3>
<ul>
  <li>Escolher o listener adequado para cada analise</li>
  <li>Interpretar Summary Report e identificar gargalos</li>
  <li>Correlacionar metricas de aplicacao com infraestrutura</li>
</ul>

<h3>Listeners: Vendo Resultados</h3>
<ul>
  <li><strong>Summary Report:</strong> resumo compacto para análise rápida.</li>
  <li><strong>View Results Tree:</strong> inspeciona amostras individuais para depuração; evite mantê-lo habilitado durante cargas maiores.</li>
  <li><strong>Aggregate Report:</strong> resume amostras e percentis disponíveis na versão/configuração usada.</li>
  <li><strong>Graph listeners/plugins:</strong> podem mostrar tendências; confira quais métricas e agregações realmente estão configuradas.</li>
  <li><strong>Backend Listener:</strong> envia métricas para um backend quando configurado.</li>
</ul>

<h3>Analisando resultados agregados</h3>
<p>O exemplo abaixo inclui percentil e duração para permitir calcular RPS. Os limites de aprovação devem vir dos objetivos acordados para o serviço.</p>
<pre><code>Endpoint | Samples | Duration | RPS  | P95     | Error%
---------|---------|----------|------|---------|-------
login    | 1000    | 60s      | 16.7 | 250ms   | 0.1%
checkout | 1000    | 60s      | 16.7 | 1500ms  | 2%
product  | 1000    | 60s      | 16.7 | 300ms   | 0%</code></pre>

<h3>Exemplo de tendência por janela</h3>
<pre><code>Window | Throughput | P95    | Error%
-------|------------|--------|-------
1 min  | 50 RPS     | 300ms  | 0.1%
2 min  | 50 RPS     | 350ms  | 0.1%
3 min  | 30 RPS     | 1200ms | 2%</code></pre>

<h3>O que observar</h3>
<ul>
  <li><strong>Error%:</strong> compare com o limite acordado e avalie o impacto para usuários.</li>
  <li><strong>Máximo muito maior que a média:</strong> inspecione outliers e correlacione com evidências, como pausas de GC ou contenção de locks.</li>
  <li><strong>Throughput baixo:</strong> investigue possíveis limites de CPU, banco de dados, rede ou thread pool.</li>
  <li><strong>Latência crescente:</strong> verifique hipóteses como exaustão de pool, contenção ou degradação de recursos; uma métrica, sozinha, não prova a causa.</li>
</ul>

<h3>Investigação baseada em evidências</h3>
<p>Para um problema de checkout, correlacione logs da aplicação e do banco, saturação de recursos e comportamento de pools de conexão ou dependências. Considere slow-query logs, configuração de pool e planos de execução somente quando as evidências apontarem nessa direção. Não presuma que uma réplica de leitura ou mudança de infraestrutura seja a solução antes de investigar.</p>
<h3>Erros Comuns</h3>
<ul>
  <li>Olhar apenas Average, escondendo P95/P99.</li>
  <li>Não correlacionar com métricas de servidor, CPU, memória ou banco de dados.</li>
  <li>Declarar sucesso porque os erros são zero, mesmo que a latência não atenda ao objetivo.</li>
  <li>Não salvar resultados brutos para comparação histórica.</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>Summary Report oferece uma visão rápida; View Results Tree serve para depuração.</li>
  <li>Considere erros, P95/P99, throughput e objetivos do serviço em conjunto.</li>
  <li>Correlacione métricas da aplicação com evidências da infraestrutura.</li>
  <li>Salve relatórios para comparar tendências.</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Use as tabelas de exemplo (não gere carga contra um serviço público) e identifique:</p>
<ol>
  <li>Qual endpoint tem o maior P95?</li>
  <li>Qual endpoint tem a maior taxa de erro?</li>
  <li>Como throughput e P95 mudam entre as janelas de tempo?</li>
</ol>
<p>Escreva 3 acoes de investigacao para o pior endpoint.</p>
`,
          resources: [
            { label: "JMeter Listeners", url: "https://jmeter.apache.org/usermanual/component_reference.html#listeners" },
            { label: "Apache JMeter: Generating Dashboard Report", url: "https://jmeter.apache.org/usermanual/generating-dashboard.html" }
          ],
          answerKey: {
            exercise: "Checkout has the highest endpoint P95 (1500 ms) and error rate (2%). Across windows, throughput drops from 50 to 30 RPS while P95 rises from 300 to 1200 ms and errors reach 2%. Investigate application/DB logs, resource saturation, and connection-pool or dependency behavior before attributing a cause.",
            rubric: "Identifies checkout's P95 and error rate (2 pts); describes the time-window trend accurately (1 pt); proposes three evidence-led investigations without asserting an unproven cause (2 pts).",
            exercisePt: "Checkout tem o maior P95 por endpoint (1.500 ms) e a maior taxa de erros (2%). Entre as janelas, o throughput cai de 50 para 30 RPS, enquanto o P95 sobe de 300 para 1.200 ms e os erros chegam a 2%. Investigue logs da aplicação/banco, saturação de recursos e comportamento de pools ou dependências antes de atribuir uma causa.",
            rubricPt: "Identifica o maior P95 e taxa de erros no checkout (2 pts); descreve corretamente a tendência entre janelas (1 pt); propõe três investigações baseadas em evidências sem afirmar causa não comprovada (2 pts)."
          }
        }
      ]
    }
  ]
};

// ===== K6 EXAMPLE SCRIPTS =====
window.TG_K6_SCRIPTS = [
  {
    id: "k6-simple",
    name: "Teste local simples - 2 usuarios",
    code: "import http from 'k6/http';\nimport { check } from 'k6';\n\nconst BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:3000';\n\nexport const options = {\n  vus: 2,\n  duration: '10s',\n};\n\nexport default function() {\n  const res = http.get(`${BASE_URL}/health`);\n  check(res, {\n    'status 200': (r) => r.status === 200,\n  });\n}"
  },
  {
    id: "k6-rampup",
    name: "Ramp-up local - carga gradual baixa",
    code: "import http from 'k6/http';\n\nconst BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:3000';\n\nexport const options = {\n  stages: [\n    { duration: '10s', target: 1 },\n    { duration: '10s', target: 3 },\n    { duration: '10s', target: 0 },\n  ],\n};\n\nexport default function() {\n  http.get(`${BASE_URL}/health`);\n}"
  },
  {
    id: "k6-post",
    name: "POST local - API Testing",
    code: "import http from 'k6/http';\nimport { check } from 'k6';\n\nconst BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:3000';\n\nexport const options = {\n  vus: 2,\n  duration: '10s',\n};\n\nexport default function() {\n  const payload = JSON.stringify({ email: 'learner@example.test', password: 'demo-password' });\n  const res = http.post(`${BASE_URL}/api/login`, payload, {\n    headers: { 'Content-Type': 'application/json' },\n  });\n  check(res, {\n    'demo login succeeds': (r) => r.status === 200 && Boolean(r.json('token')),\n  });\n}"
  }
];
