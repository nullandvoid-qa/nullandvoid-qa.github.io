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
  description: "Domine testes de performance: load testing, stress testing, profiling e otimizacao com K6, JMeter e ferramentas reais.",
  level: "Senior",
  modules: 3,
  hours: 40,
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
          reviewed: "2026-04-15",
          objectives: [
            "Entender o impacto financeiro da performance ruim",
            "Conhecer os principais tipos de teste de performance",
            "Saber definir SLAs realistas para sua aplicacao"
          ],
          prerequisites: ["Conceitos basicos de HTTP", "Noções de arquitetura web"],
          content: `
<h3>Objetivos da Aula</h3>
<ul>
  <li>Entender o impacto financeiro da performance ruim</li>
  <li>Conhecer os principais tipos de teste de performance</li>
  <li>Saber definir SLAs realistas para sua aplicacao</li>
</ul>

<h3>O Custo Real</h3>
<p>Cada segundo que sua app demora = usuarios deixam. Dados:</p>
<ul>
  <li>1s de atraso -> 7% perda de conversao</li>
  <li>3s de atraso -> 40% de bounce</li>
  <li>Pagina lenta no mobile -> 50% saem antes de carregar</li>
</ul>

<h3>Exemplos Reais</h3>
<ul>
  <li><strong>Amazon:</strong> 100ms de delay = 1% perda de vendas</li>
  <li><strong>Google:</strong> Adicionou 0.5s ao search = trafego caiu 20%</li>
  <li><strong>Walmart:</strong> Melhorou load time em 1s = conversao +2%</li>
</ul>

<h3>Performance Testing = Prevencao</h3>
<p>Teste antes que usuarios reais sofram.</p>

<h3>Tipos de Teste</h3>
<ul>
  <li><strong>Load Test:</strong> Comportamento normal (1000 usuarios)</li>
  <li><strong>Stress Test:</strong> Quebra o sistema (10000 usuarios)</li>
  <li><strong>Endurance Test:</strong> Longo prazo (8 horas de trafego)</li>
  <li><strong>Spike Test:</strong> Pico subito (1000 -> 10000 usuarios instantaneamente)</li>
  <li><strong>Soak Test:</strong> Vazamento de memoria (roda 24h)</li>
</ul>

<h3>SLA = Service Level Agreement</h3>
<p>Seu compromisso: <em>Pagina carrega em &lt;2s com &lt;1% erro</em>. Performance testing valida SLA.</p>

<h3>Erros Comuns</h3>
<ul>
  <li>Testar apenas em ambiente de desenvolvimento (dados irreais)</li>
  <li>Nao definir criterios de pass/fail (thresholds) antes de rodar</li>
  <li>Ignorar P95/P99 e olhar apenas media</li>
  <li>Rodar teste uma vez e considerar pronto</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>Performance impacta diretamente receita e retencao</li>
  <li>Existem 5 tipos principais de teste de carga</li>
  <li>SLA define o contrato de qualidade com o usuario</li>
  <li>Teste de performance e prevencao, nao apenas validacao</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Escolha um site que voce usa diariamente. Usando o DevTools (Network tab), faca 5 requests e anote:</p>
<ol>
  <li>Tempo de resposta (ms)</li>
  <li>Status code</li>
  <li>Tamanho da resposta</li>
</ol>
<p>O que isso te diz sobre a experiencia do usuario?</p>
`,
          resources: [
            { label: "Performance Testing Guide", url: "https://www.perfmatrix.com/performance-testing/" },
            { label: "Google: Web Performance", url: "https://web.dev/performance/" },
            { label: "WebPageTest", url: "https://www.webpagetest.org/" }
          ],
          answerKey: {
            exercise: "Edge cases vary by app. Examples: 1) Login without internet -> expect offline error message. 2) Password with special chars -> should accept or show validation. 3) Rapid click submit -> should debounce or disable button.",
            rubric: "3 distinct edge cases (1 pt each). Bonus: identifies security/performance implications (1 pt)."
          }
        },
        {
          id: "perf-l2",
          title: "Load, Stress e Endurance Testing",
          duration: "45 min",
          reviewed: "2026-04-15",
          objectives: [
            "Diferenciar load, stress, endurance e spike tests",
            "Saber quando usar cada tipo de teste",
            "Definir cenarios realistas para Black Friday"
          ],
          prerequisites: ["Aula anterior: Por que Performance Importa"],
          content: `
<h3>Objetivos da Aula</h3>
<ul>
  <li>Diferenciar load, stress, endurance e spike tests</li>
  <li>Saber quando usar cada tipo de teste</li>
  <li>Definir cenarios realistas para Black Friday</li>
</ul>

<h3>Load Test: Sob Carga Normal</h3>
<p>Simula carga esperada: <em>Pagina carrega em &lt;2s com 1000 usuarios simultaneos?</em></p>
<p>Uso: Validar que o sistema atende SLA em condicoes normais.</p>

<h3>Stress Test: Ate o Limite</h3>
<p>Aumenta carga ate quebrar: <em>Quando falha? Em 5000? 10000 usuarios?</em></p>
<p>Uso: Encontrar breaking point e entender comportamento sob pressao.</p>

<h3>Endurance Test: Resistencia</h3>
<p>Testa por horas: <em>Ha memory leak? A performance degrada com o tempo?</em></p>
<p>Uso: Detectar vazamentos de memoria, conexoes nao fechadas, degradacao gradual.</p>

<h3>Spike Test: Pico Subito</h3>
<p>Traffic jump: Black Friday de 100 para 10000 users em segundos. O sistema aguenta?</p>
<p>Uso: Validar auto-scaling, cache warmup, circuit breakers.</p>

<h3>Exemplo real: e-commerce na Black Friday</h3>
<pre><code>Load Test: 5000 usuarios simultaneos -> esperado
Stress Test: aumenta ate 50000 -> encontra breaking point
Spike Test: 100 -> 10000 em 10 segundos -> falha?
Endurance: roda 8 horas -> memoria saudavel?</code></pre>

<h3>Erros Comuns</h3>
<ul>
  <li>Confundir load test com stress test</li>
  <li>Nao testar spike (o cenario mais critico para e-commerce)</li>
  <li>Rodar endurance por tempo insuficiente (&lt;2h)</li>
  <li>Nao monitorar recursos do servidor durante o teste</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>Load = carga normal, Stress = ate quebrar, Endurance = longo prazo, Spike = pico repentino</li>
  <li>Cada tipo responde a uma pergunta de negocio diferente</li>
  <li>Black Friday exige os 4 tipos</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Desenhe o perfil de carga (stages) para um site de streaming que lança uma nova serie as 21h de sexta. Considere:</p>
<ul>
  <li>Usuarios basicos: 5000</li>
  <li>Pico no lancamento: 50000 em 5 min</li>
  <li>Sustentado por 2 horas</li>
  <li>Decaida gradual</li>
</ul>
`,
          resources: [
            { label: "Types of Performance Testing", url: "https://www.blazemeter.com/blog/types-of-performance-testing" },
            { label: "k6 Test Types", url: "https://k6.io/docs/test-types/" }
          ],
          answerKey: {
            exercise: "Stages: 1) Ramp-up 5000->50000 over 5 min. 2) Sustained 50000 for 2 hours. 3) Ramp-down 50000->0 over 10 min. Include think time.",
            rubric: "Correct stage definitions (2 pts). Realistic think time (1 pt). Identifies spike at launch (2 pts)."
          }
        },
        {
          id: "perf-l3",
          title: "Metricas: Latencia, Throughput, Taxa de Erro",
          duration: "40 min",
          reviewed: "2026-04-15",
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
  <li><strong>P95:</strong> 95% das respostas abaixo (padrao de SLA)</li>
  <li><strong>P99:</strong> 99% abaixo (mede outliers)</li>
</ul>
<p><strong>Regra de ouro:</strong> NUNCA use apenas media. P95 e P99 revelam a experiencia real do usuario.</p>

<h3>Throughput (RPS - Requests Per Second)</h3>
<p>Quantas requisicoes por segundo o sistema processa?</p>
<p>Exemplo: API aguenta 500 RPS? Depois degrada?</p>
<p><strong>Formula:</strong> Total requests / Duracao do teste (segundos)</p>

<h3>Taxa de Erro</h3>
<p>% de requisicoes que falham (HTTP 5xx, timeout, network error).</p>
<p>Esperado: &lt;1%. Se 2%, problema.</p>

<h3>Exemplo de Relatorio</h3>
<pre><code>Load Test Results:
Throughput: 1500 RPS
Latencia media: 150ms
P50: 120ms
P95: 300ms
P99: 800ms
Taxa de erro: 0.5%

Veredito: PASSOU (dentro de SLA: &lt;2s, &lt;1% erro)</code></pre>

<h3>Erros Comuns</h3>
<ul>
  <li>Reportar apenas media de latencia (esconde outliers)</li>
  <li>Ignorar P99 - 1% dos usuarios tem experiencia terrivel</li>
  <li>Nao correlacionar throughput com latencia</li>
  <li>Aceitar taxa de erro &gt;1% como "normal"</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>Latencia: use P95/P99, nao media</li>
  <li>Throughput: RPS sustentavel vs pico</li>
  <li>Taxa de erro: &lt;1% e o padrao</li>
  <li>Sempre defina thresholds ANTES de rodar o teste</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Dado o relatorio abaixo, o teste PASSA ou FALHA para SLA: P95 &lt; 500ms, Error &lt; 1%?</p>
<pre><code>Label    | Samples | Avg   | P95   | P99   | Error%
---------|---------|-------|-------|-------|-------
login    | 1000    | 200ms | 450ms | 900ms | 0.5%
search   | 1000    | 800ms | 1200ms| 2500ms| 0.2%
checkout | 1000    | 1500ms| 3000ms| 5000ms| 2%</code></pre>
<p><em>Resposta: FALHA - checkout P95=3000ms (&gt;500ms) e error=2% (&gt;1%)</em></p>
`,
          resources: [
            { label: "Understanding Percentiles", url: "https://k6.io/docs/results-analysis/percentiles/" },
            { label: "k6 Thresholds", url: "https://k6.io/docs/using-k6/thresholds/" }
          ],
          answerKey: {
            exercise: "FAIL. Checkout P95=3000ms (>500ms SLA) and error=2% (>1% SLA). Login and Search pass.",
            rubric: "Identifies checkout failure (2 pts). Cites both P95 and error rate (2 pts). Recommends DB/caching investigation (1 pt)."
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
          reviewed: "2026-04-15",
          objectives: [
            "Instalar e configurar K6 localmente",
            "Escrever um script K6 basico com checks e thresholds",
            "Executar e interpretar o output do K6"
          ],
          prerequisites: ["Node.js instalado", "Conceitos basicos de JavaScript"],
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
<pre><code># macOS
brew install k6

# Linux
sudo apt-get install k6

# Windows (Chocolatey)
choco install k6

# Verificar
k6 version</code></pre>

<h3>Seu Primeiro Script</h3>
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
  const res = http.get('https://httpbin.org/delay/1');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'latency < 2000ms': (r) => r.timings.duration < 2000,
  });
  sleep(1);
}</code></pre>

<h3>Rodando</h3>
<pre><code>k6 run script.js</code></pre>

<h3>Output Esperado</h3>
<pre><code>running (30.0s), 00/10 VUs, 300 complete and 0 interrupted iterations
default ✓ [======================================] 10 VUs  30s

checks.........................: 100.00% ✓ 600/600
http_req_duration............: avg=1100ms p(95)=1150ms
http_req_failed..............: 0.00%   ✓ 0/300

Thresholds:
http_req_duration p(95)<2000    ✓
http_req_failed rate<0.01       ✓

Resultado: PASSOU</code></pre>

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
<p>Crie um script que testa <code>https://httpbin.org/get</code> com:</p>
<ul>
  <li>5 VUs por 15 segundos</li>
  <li>Threshold: P95 &lt; 1000ms, error rate &lt; 1%</li>
  <li>Check: status 200 e response tem header "Content-Type"</li>
</ul>
<p>Execute e interprete o resultado.</p>
`,
          resources: [
            { label: "K6 Official Docs", url: "https://k6.io/docs/" },
            { label: "K6 Script Examples", url: "https://k6.io/docs/examples/" },
            { label: "k6 API Reference", url: "https://k6.io/docs/javascript-api/" }
          ],
          answerKey: {
            exercise: "Script with 5 VUs, 15s duration, thresholds P95<1000ms and error<1%, checks status 200 and Content-Type header.",
            rubric: "Correct VUs/duration (1 pt). Thresholds defined (2 pts). Both checks implemented (2 pts)."
          }
        },
        {
          id: "perf-l5",
          title: "Load Test Real: Simulando Black Friday",
          duration: "50 min",
          reviewed: "2026-04-15",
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
<p>Voce precisa testar se seu checkout aguenta o pico da Black Friday.</p>

<h3>Script K6 Realista</h3>
<pre><code>import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 100 },   // Ramp-up
    { duration: '5m', target: 100 },   // Sustained
    { duration: '2m', target: 200 },   // Spike
    { duration: '5m', target: 200 },   // Sustained high
    { duration: '2m', target: 0 },     // Ramp-down
  ],
  thresholds: {
    'http_req_duration': ['p(95)<2000'],
    'http_req_failed': ['rate<0.01'],
    'checks': ['rate>0.99'],
  },
};

export default function() {
  // 1. Home page
  http.get('https://seu-ecommerce.com/');
  sleep(1);

  // 2. Product page
  let res = http.get('https://seu-ecommerce.com/products/123');
  check(res, { 'product loads': (r) => r.status === 200 });
  sleep(2);

  // 3. Add to cart
  res = http.post('https://seu-ecommerce.com/api/cart', {
    product_id: 123,
    qty: 1
  });
  check(res, { 'add to cart: 200': (r) => r.status === 200 });
}</code></pre>

<h3>Analisando o resultado</h3>
<p>Se P95 &gt; 2s ou error &gt; 1%: FALHA. Precisa otimizar infraestrutura.</p>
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
<p>Modifique o script acima para:</p>
<ol>
  <li>Adicionar etapa de login (POST /login)</li>
  <li>Capturar token e usar em requests subsequentes</li>
  <li>Adicionar threshold especifico para checkout: P95 &lt; 3000ms</li>
</ol>
`,
          resources: [
            { label: "k6 Stages", url: "https://k6.io/docs/using-k6/scenarios/" },
            { label: "k6 Checks", url: "https://k6.io/docs/using-k6/checks/" }
          ],
          answerKey: {
            exercise: "Add POST /login step, extract token from response, set Authorization header for subsequent requests. Add checkout-specific threshold P95<3000ms.",
            rubric: "Login step with token extraction (2 pts). Token used in headers (2 pts). Checkout threshold added (1 pt)."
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
          reviewed: "2026-04-15",
          objectives: [
            "Entender a arquitetura do JMeter (Test Plan, Thread Group, Samplers, Listeners)",
            "Criar um Test Plan basico com HTTP Request",
            "Configurar Thread Group para carga desejada"
          ],
          prerequisites: ["Java 8+ instalado", "Conceitos basicos de HTTP"],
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
  <li>Download JMeter de <a href="https://jmeter.apache.org/download_jmeter.cgi" target="_blank">apache.org</a></li>
  <li>Abra <code>jmeter.bat</code> (Windows) ou <code>jmeter.sh</code> (Mac/Linux)</li>
  <li>Crie Test Plan (ja vem padrao)</li>
</ol>

<h3>Adicionar Thread Group</h3>
<pre><code>Test Plan
└── Thread Group (Threads: 100, Ramp-up: 60s, Duration: 300s)
    └── HTTP Request Sampler
        ├── Response Assertion
        └── Listener: View Results Tree</code></pre>

<h3>Configurando HTTP Request</h3>
<ul>
  <li><strong>Protocol:</strong> https</li>
  <li><strong>Server Name:</strong> seu-site.com</li>
  <li><strong>Path:</strong> /api/endpoint</li>
  <li><strong>Method:</strong> GET/POST</li>
  <li><strong>Parameters/Body Data:</strong> para POST</li>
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
<p>Crie um Test Plan que:</p>
<ol>
  <li>Faca GET em <code>https://httpbin.org/get</code></li>
  <li>50 threads, ramp-up 30s, 10 loops</li>
  <li>Adicione Response Assertion: status = 200</li>
  <li>Adicione Summary Report listener</li>
  <li>Rode e analise throughput e error rate</li>
</ol>
`,
          resources: [
            { label: "JMeter Official", url: "https://jmeter.apache.org/" },
            { label: "JMeter Tutorial", url: "https://www.perfmatrix.com/jmeter-tutorial/" },
            { label: "JMeter Best Practices", url: "https://jmeter.apache.org/usermanual/best-practices.html" }
          ],
          answerKey: {
            exercise: "Test Plan with Thread Group (50 threads, 30s ramp-up, 10 loops), HTTP Request to httpbin.org/get, Response Assertion status=200, Summary Report listener.",
            rubric: "All components present (3 pts). Assertion correct (1 pt). Listener added (1 pt)."
          }
        },
        {
          id: "perf-l7",
          title: "Monitoramento e Analise de Resultados",
          duration: "45 min",
          reviewed: "2026-04-15",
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
  <li><strong>Summary Report:</strong> Resumo rapido (recomendado para CI/CD)</li>
  <li><strong>View Results Tree:</strong> Cada requisicao individualmente (debug)</li>
  <li><strong>Graph Results:</strong> Grafico de latencia ao longo do tempo</li>
  <li><strong>Response Time Graph:</strong> Visualiza P95, P99</li>
  <li><strong>Aggregate Report:</strong> Similar ao Summary com mais metricas</li>
  <li><strong>Backend Listener:</strong> Envia metricas para InfluxDB/Grafana (producao)</li>
</ul>

<h3>Analisando Summary Report</h3>
<pre><code>Label    | Samples | Avg   | Min   | Max   | Error%
---------|---------|-------|-------|-------|-------
login    | 1000    | 250ms | 100ms | 800ms | 0%
checkout | 1000    | 1500ms| 500ms | 3000ms| 2%
product  | 1000    | 300ms | 50ms  | 2000ms| 0%

Problema: checkout lento (1500ms avg, 3000ms max, 2% error)</code></pre>

<h3>O que observar</h3>
<ul>
  <li><strong>Error% &gt; 1%:</strong> Falha critica - investigar logs do servidor</li>
  <li><strong>Max muito alto vs Avg:</strong> Outliers - verificar GC pauses, lock contention</li>
  <li><strong>Throughput baixo:</strong> Gargalo de CPU, DB, network ou thread pool</li>
  <li><strong>Latencia crescendo ao longo do tempo:</strong> Memory leak ou connection pool exhaustion</li>
</ul>

<h3>Próximos Passos</h3>
<p>Checkout com problema: investigar query de banco de dados, caching, e capacidade do servidor.</p>
<ul>
  <li>Ativar slow query log no DB</li>
  <li>Verificar connection pool size</li>
  <li>Analisar execution plan da query</li>
  <li>Considerar read replicas para SELECTs</li>
</ul>

<h3>Erros Comuns</h3>
<ul>
  <li>Olhar apenas Average (esconde P95/P99)</li>
  <li>Nao correlacionar com metricas de servidor (CPU, RAM, DB)</li>
  <li>Concluir "passou" so porque error% = 0 (latencia pode ser inaceitavel)</li>
  <li>Nao salvar resultados brutos para comparacao historica</li>
</ul>

<h3>Recap</h3>
<ul>
  <li>Summary Report = visao rapida; View Results Tree = debug</li>
  <li>Foque em Error%, P95, P99, Throughput</li>
  <li>Correlacione app metrics com infra metrics</li>
  <li>Salve relatorios para trend analysis</li>
</ul>

<h3>Exercicio Pratico</h3>
<p>Gere um relatorio JMeter (Summary Report) e identifique:</p>
<ol>
  <li>Qual endpoint tem maior P95?</li>
  <li>Qual tem maior taxa de erro?</li>
  <li>O throughput esta estavel ou decaindo ao longo do tempo?</li>
</ol>
<p>Escreva 3 acoes de investigacao para o pior endpoint.</p>
`,
          resources: [
            { label: "JMeter Listeners", url: "https://jmeter.apache.org/usermanual/component_reference.html#listeners" },
            { label: "Analyzing JMeter Results", url: "https://www.perfmatrix.com/analyze-jmeter-results/" }
          ],
          answerKey: {
            exercise: "Identify endpoint with highest P95, highest error rate, and throughput trend. Write 3 investigation actions for worst endpoint (e.g., enable slow query log, check connection pool, analyze execution plan).",
            rubric: "Correctly identifies worst endpoint (2 pts). Three specific investigation actions (3 pts)."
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
    name: "Teste Simples - 10 usuarios",
    code: "import http from 'k6/http';\nimport { check } from 'k6';\n\nexport const options = {\n  vus: 10,\n  duration: '30s',\n};\n\nexport default function() {\n  const res = http.get('https://httpbin.org/get');\n  check(res, {\n    'status 200': (r) => r.status === 200,\n  });\n}"
  },
  {
    id: "k6-rampup",
    name: "Ramp-up Test - Carga gradual",
    code: "import http from 'k6/http';\n\nexport const options = {\n  stages: [\n    { duration: '1m', target: 50 },\n    { duration: '1m', target: 100 },\n    { duration: '1m', target: 50 },\n    { duration: '1m', target: 0 },\n  ],\n};\n\nexport default function() {\n  http.get('https://httpbin.org/delay/1');\n}"
  },
  {
    id: "k6-post",
    name: "POST Request - API Testing",
    code: "import http from 'k6/http';\nimport { check } from 'k6';\n\nexport const options = {\n  vus: 20,\n  duration: '1m',\n};\n\nexport default function() {\n  const payload = JSON.stringify({\n    name: 'Test User',\n    email: 'test@example.com'\n  });\n\n  const res = http.post('https://httpbin.org/post', payload);\n  check(res, {\n    'is status 200': (r) => r.status === 200,\n  });\n}"
  }
];
