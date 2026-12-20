/**
 * Mobile Testing Labs
 * Real device + emulator configurations for mobile QA
 */

window.TG_MOBILE_LABS = [
  {
    id: "lab-android-basic",
    name: "Android Emulator — Básico",
    type: "emulator",
    reviewed: "2026-12-20",
    device: "Pixel 5",
    os: "Android",
    version: "13",
    screen: "6.0 inch",
    resolution: "1080x2340",
    objectives: [
      "Criar e iniciar um emulador Android no Android Studio",
      "Identificar os dados de dispositivo usados na configuração do Appium",
    ],
    prerequisites: ["Android Studio e Android SDK", "Um Android Virtual Device disponível", "Node.js LTS/npm para o Appium"],
    practice: "Obtenha o APK ApiDemos pela página de releases do Appium ou compile-o pelo repositório oficial. Inicie o emulador, confirme o identificador com adb devices, substitua appium:udid e appium:app pelos valores locais e abra a sessão. Registre AVD, versão do Android, app, resultado e falhas, sem incluir segredos.",
    expectedResult: "A sessão Appium inicia o app no emulador, imprime parte da árvore de acessibilidade e encerra a sessão sem erro.",
    successCriteria: [
      "O emulador esperado aparece em adb devices e o caminho do APK existe.",
      "A sessão abre o app e retorna uma árvore de acessibilidade não vazia.",
      "O registro inclui AVD/Android, app, resultado e falhas; deleteSession() encerra a sessão.",
    ],
    troubleshooting: [
      "Se o device não aparecer, confirme que o AVD está iniciado e listado por adb devices.",
      "Se a sessão não abrir, confirme que o driver UiAutomator2 está instalado e que o caminho do APK existe.",
      "Se o Appium não responder, confirme que o servidor está escutando em 127.0.0.1:4723.",
    ],
    commonMistakes: [
      "Confundir o nome exibido pelo sistema com o identificador usado pela sessão",
      "Executar testes sem confirmar que o emulador está iniciado",
    ],
    recap: "Um emulador Android bem identificado permite registrar devices e reproduzir falhas com dados consistentes.",
    resources: [
      { label: "Android Studio: Device Manager", url: "https://developer.android.com/studio/run/managing-avds" },
      { label: "Appium: Install the server", url: "https://appium.io/docs/en/latest/quickstart/install/" },
      { label: "Appium: Android setup", url: "https://appium.io/docs/en/latest/quickstart/uiauto2-driver/" },
      { label: "Appium: ApiDemos sample app and build", url: "https://github.com/appium/appium-android/tree/main/packages/android-apidemos" },
      { label: "Appium Android releases", url: "https://github.com/appium/appium-android/releases" },
    ],
    setup: `
# Android setup (local emulator)
1. Install Android Studio and create an Android Virtual Device in Device Manager.
2. Obtain ApiDemos-debug.apk from the Appium Android releases page, or build it from the official appium-android monorepo. Building from source requires Java 17; from the repo root run npm install and npm run build:debug --workspace android-apidemos. The APK is app/build/outputs/apk/debug/app-debug.apk.
3. In a terminal, list the exact AVD name with: emulator -list-avds
4. Start that AVD: emulator -avd <AVD_NAME>
5. Confirm the device identifier: adb devices
6. Install Appium and the Android driver:
   npm install -g appium
   appium driver install uiautomator2
7. Start the local Appium server: appium --address 127.0.0.1 --port 4723
8. Install WebdriverIO in a separate demo project: npm install --save-dev webdriverio

# Replace appium:udid with the exact adb devices value and appium:app with the full APK path.
# Minimal session example (save as an ES module in the demo project)
import { remote } from 'webdriverio';

const driver = await remote({
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',
  capabilities: {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:udid': 'emulator-5554',
    'appium:app': '/absolute/path/to/ApiDemos-debug.apk',
  },
});

try {
  const source = await driver.getPageSource();
  if (!source.trim()) throw new Error('The app accessibility tree is empty.');
  console.log(source.slice(0, 500));
} finally {
  await driver.deleteSession();
}

# Expected result
The app opens, a short page-source excerpt is printed, and the session closes.
    `,
    tools: ["Appium", "WebDriver.io", "Android Studio"],
    cost: "Free",
    en: {
      name: "Android Emulator — Basics",
      practice: "Obtain ApiDemos-debug.apk from the Appium Android releases or build it from the linked official repository. Start the emulator, confirm its identifier with adb devices, replace appium:udid and appium:app with local values, and open the session. Record AVD/Android, app, result, and failures without secrets.",
      expectedResult: "The Appium session opens the app in the emulator, prints part of its accessibility tree, and closes without an error.",
      successCriteria: [
        "The expected emulator appears in adb devices and the APK path exists.",
        "The session opens the app and returns a non-empty accessibility tree.",
        "The run log records AVD/Android, app, result, and failures; deleteSession() closes the session.",
      ],
      troubleshooting: [
        "If the device is missing, confirm the AVD is running and listed by adb devices.",
        "If the session does not start, confirm the UiAutomator2 driver is installed and the APK path exists.",
        "If Appium does not respond, confirm the server is listening on 127.0.0.1:4723.",
      ],
      commonMistakes: [
        "Confusing the device's display name with the identifier used by the session",
        "Running tests before confirming the emulator is started",
      ],
      recap: "A correctly identified Android emulator helps make device configuration and failure reproduction consistent.",
      setup: `
# Android setup (local emulator)
1. Install Android Studio and create an Android Virtual Device in Device Manager.
2. Obtain ApiDemos-debug.apk from the Appium Android releases page, or build it from the official appium-android monorepo. Building from source requires Java 17; from the repo root run npm install and npm run build:debug --workspace android-apidemos. The APK is app/build/outputs/apk/debug/app-debug.apk.
3. In a terminal, list the exact AVD name: emulator -list-avds
4. Start that AVD: emulator -avd <AVD_NAME>
5. Confirm the device identifier: adb devices
6. Install Appium and the Android driver:
   npm install -g appium
   appium driver install uiautomator2
7. Start the local Appium server: appium --address 127.0.0.1 --port 4723
8. Install WebdriverIO in a separate demo project: npm install --save-dev webdriverio

# Replace appium:udid with the exact adb devices value and appium:app with the full APK path.
# Minimal session example (save as an ES module in the demo project)
import { remote } from 'webdriverio';

const driver = await remote({
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',
  capabilities: {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:udid': 'emulator-5554',
    'appium:app': '/absolute/path/to/ApiDemos-debug.apk',
  },
});

try {
  const source = await driver.getPageSource();
  if (!source.trim()) throw new Error('The app accessibility tree is empty.');
  console.log(source.slice(0, 500));
} finally {
  await driver.deleteSession();
}

# Expected result
The app opens, a short page-source excerpt is printed, and the session closes.
      `,
      cost: "Free",
    }
  },
  {
    id: "lab-ios-basic",
    name: "iOS Simulator — Básico",
    type: "emulator",
    reviewed: "2026-12-20",
    device: "iPhone 14",
    os: "iOS",
    version: "16",
    screen: "6.1 inch",
    resolution: "1170x2532",
    objectives: [
      "Iniciar um simulador iOS pelo Xcode",
      "Configurar o nome do dispositivo iOS para uma sessão Appium",
    ],
    prerequisites: ["macOS com Xcode instalado", "Node.js LTS/npm para o Appium", "Um runtime de simulador instalado no Xcode"],
    practice: "Compile o UIKitCatalog de demonstração pelo repositório oficial appium-ios. Inicie um simulador disponível no Xcode, substitua appium:deviceName e appium:app pelos valores locais e abra a sessão. Registre simulador/iOS, app, resultado e falhas, sem incluir segredos.",
    expectedResult: "A sessão Appium inicia o app no simulador, imprime parte da árvore de acessibilidade e encerra a sessão sem erro.",
    successCriteria: [
      "O simulador escolhido está instalado e o caminho do build .app corresponde a ele.",
      "A sessão abre o app e retorna uma árvore de acessibilidade não vazia.",
      "O registro inclui simulador/iOS, app, resultado e falhas; deleteSession() encerra a sessão.",
    ],
    troubleshooting: [
      "Se nenhum simulator estiver disponível, confirme a instalação do runtime no Xcode e liste devices disponíveis com xcrun simctl.",
      "Se a sessão não abrir, confirme que o driver XCUITest está instalado e que o caminho aponta para um build .app de simulador.",
      "Se o Appium não responder, confirme que o servidor está escutando em 127.0.0.1:4723.",
    ],
    commonMistakes: [
      "Executar um simulador iOS em um sistema que não seja macOS",
      "Usar um nome de device inexistente na instalação atual",
    ],
    recap: "A configuração iOS depende de Xcode, simulador e capabilities coerentes com a sessão Appium.",
    resources: [
      { label: "Apple Developer: Xcode documentation", url: "https://developer.apple.com/documentation/xcode" },
      { label: "Appium: Install the server", url: "https://appium.io/docs/en/latest/quickstart/install/" },
      { label: "Appium XCUITest Driver: Getting Started", url: "https://appium.github.io/appium-xcuitest-driver/latest/getting-started/" },
      { label: "Appium: UIKitCatalog sample app", url: "https://github.com/appium/appium-ios/tree/main/packages/uicatalog" },
    ],
    setup: `
# iOS setup (macOS with Xcode only)
1. Install Xcode and accept its license.
2. Build the UIKitCatalog simulator app from the official appium-ios repository using its documented build:uicatalog:simulator command; use the resulting .app path below.
3. List available simulators: xcrun simctl list devices available
4. Boot an installed simulator by its exact name in Xcode or with xcrun simctl.
5. Install Appium and the iOS driver:
   npm install -g appium
   appium driver install xcuitest
6. Start the local Appium server: appium --address 127.0.0.1 --port 4723
7. Install WebdriverIO in a separate demo project: npm install --save-dev webdriverio

# Replace appium:deviceName with the exact installed simulator name and appium:app with the generated .app path.
# Minimal simulator session example (save as an ES module in the demo project)
import { remote } from 'webdriverio';

const driver = await remote({
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',
  capabilities: {
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': 'iPhone 14',
    'appium:app': '/absolute/path/to/UIKitCatalog.app',
  },
});

try {
  const source = await driver.getPageSource();
  if (!source.trim()) throw new Error('The app accessibility tree is empty.');
  console.log(source.slice(0, 500));
} finally {
  await driver.deleteSession();
}

# Expected result
The app opens, a short page-source excerpt is printed, and the session closes.
    `,
    tools: ["Appium", "WebDriver.io", "Xcode"],
    cost: "Free",
    en: {
      name: "iOS Simulator — Basics",
      practice: "Build UIKitCatalog for the simulator from the linked Appium iOS repository. Start an available simulator in Xcode, replace appium:deviceName and appium:app with local values, and open the session. Record simulator/iOS, app, result, and failures without secrets.",
      expectedResult: "The Appium session opens the app in the simulator, prints part of its accessibility tree, and closes without an error.",
      successCriteria: [
        "The selected simulator is installed and the .app build path matches it.",
        "The session opens the app and returns a non-empty accessibility tree.",
        "The run log records simulator/iOS, app, result, and failures; deleteSession() closes the session.",
      ],
      troubleshooting: [
        "If no simulator is available, confirm the Xcode runtime is installed and list available devices with xcrun simctl.",
        "If the session does not start, confirm the XCUITest driver is installed and the app path points to a simulator .app build.",
        "If Appium does not respond, confirm the server is listening on 127.0.0.1:4723.",
      ],
      commonMistakes: [
        "Trying to run an iOS simulator on a non-macOS system",
        "Using a device name that is not installed on the current system",
      ],
      recap: "An iOS Appium session depends on Xcode, an installed simulator, and capabilities that match that simulator.",
      setup: `
# iOS setup (macOS with Xcode only)
1. Install Xcode and accept its license.
2. Build the UIKitCatalog simulator app from the official appium-ios repository using its documented build:uicatalog:simulator command; use the resulting .app path below.
3. List available simulators: xcrun simctl list devices available
4. Boot an installed simulator by its exact name in Xcode or with xcrun simctl.
5. Install Appium and the iOS driver:
   npm install -g appium
   appium driver install xcuitest
6. Start the local Appium server: appium --address 127.0.0.1 --port 4723
7. Install WebdriverIO in a separate demo project: npm install --save-dev webdriverio

# Replace appium:deviceName with the exact installed simulator name and appium:app with the generated .app path.
# Minimal simulator session example (save as an ES module in the demo project)
import { remote } from 'webdriverio';

const driver = await remote({
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',
  capabilities: {
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': 'iPhone 14',
    'appium:app': '/absolute/path/to/UIKitCatalog.app',
  },
});

try {
  const source = await driver.getPageSource();
  if (!source.trim()) throw new Error('The app accessibility tree is empty.');
  console.log(source.slice(0, 500));
} finally {
  await driver.deleteSession();
}

# Expected result
The app opens, a short page-source excerpt is printed, and the session closes.
      `,
      cost: "Free",
    }
  },
  {
    id: "lab-saucelabs",
    name: "Sauce Labs — Devices Reais",
    type: "real-devices",
    reviewed: "2026-12-20",
    devices: ["iPhone 13", "iPhone 14", "Pixel 6", "Pixel 7"],
    os: ["iOS", "Android"],
    objectives: [
      "Configurar capabilities para uma sessão de dispositivo real na nuvem",
      "Manter credenciais de serviço fora do código-fonte",
    ],
    prerequisites: ["Conta Sauce Labs e API key", "Node.js LTS e WebdriverIO", "Conceitos básicos de Appium"],
    practice: "Envie um APK/IPA autorizado, como o ApiDemos do laboratório Android ou um UIKitCatalog preparado para device real. Configure credenciais por variáveis de ambiente, escolha um device disponível e registre provider, região, device/OS, app, capabilities não secretas, nome/ID da sessão e resultado. Nunca registre credenciais. Para iOS, confira os requisitos atuais de assinatura do provider.",
    expectedResult: "A sessão remota inicia o app enviado ao Sauce App Storage, imprime parte da árvore de acessibilidade e aparece no dashboard da conta.",
    successCriteria: [
      "O app enviado, o device, a versão do sistema e a região estão disponíveis para a conta.",
      "A sessão abre o app e retorna uma árvore de acessibilidade não vazia no dashboard.",
      "O registro de execução não contém credenciais e inclui device/OS, app, capabilities, sessão e resultado; deleteSession() encerra a sessão.",
    ],
    troubleshooting: [
      "Confirme que SAUCE_USERNAME e SAUCE_ACCESS_KEY estão definidos no terminal atual.",
      "Confirme que o identificador do app corresponde a um APK ou IPA enviado ao Sauce App Storage.",
      "Confirme que o nome do device, a versão do sistema e o endpoint regional correspondem à disponibilidade da conta.",
    ],
    commonMistakes: [
      "Salvar usuário ou API key diretamente no código-fonte",
      "Escolher um device indisponível ou fora dos planos da conta",
    ],
    recap: "A nuvem de devices reais amplia a cobertura de hardware, mas credenciais e custos devem ser tratados com cuidado.",
    resources: [
      { label: "Sauce Labs: Appium real-device testing", url: "https://docs.saucelabs.com/mobile-apps/automated-testing/appium/real-devices/" },
      { label: "Sauce Labs: App Storage", url: "https://docs.saucelabs.com/mobile-apps/app-storage/" },
      { label: "Sauce Labs: Environment variables", url: "https://docs.saucelabs.com/basics/environment-variables/" },
      { label: "Appium: Android UiAutomator2 setup", url: "https://appium.io/docs/en/latest/quickstart/uiauto2-driver/" },
      { label: "Appium: iOS XCUITest setup", url: "https://appium.github.io/appium-xcuitest-driver/latest/getting-started/" },
      { label: "Appium: ApiDemos sample app", url: "https://github.com/appium/appium-android/tree/main/packages/android-apidemos" },
      { label: "Appium: UIKitCatalog sample app", url: "https://github.com/appium/appium-ios/tree/main/packages/uicatalog" },
    ],
    setup: `
# Sauce Labs Real Device Cloud
1. Confirme se o plano permite sessões Appium em devices reais.
2. Envie um APK ou IPA autorizado ao Sauce App Storage e copie o nome do arquivo. Você pode usar ApiDemos do laboratório Android ou UIKitCatalog preparado para device real; confirme os requisitos de assinatura iOS atuais do provider. Substitua "your-uploaded-app.apk" no exemplo pelo nome exato enviado.
3. No PowerShell, defina as credenciais apenas no terminal atual:
   $env:SAUCE_USERNAME = 'seu-usuario'
   $env:SAUCE_ACCESS_KEY = 'sua-chave'
   Nunca salve ou envie credenciais ao repositório.
   Em macOS/Linux, use export SAUCE_USERNAME='seu-usuario' e export SAUCE_ACCESS_KEY='sua-chave'.
4. No projeto demo, execute npm install --save-dev webdriverio.

# Sessao WebdriverIO minima (salve como arquivo .mjs)
import { remote } from 'webdriverio';

const user = process.env.SAUCE_USERNAME;
const key = process.env.SAUCE_ACCESS_KEY;
if (!user || !key) throw new Error('Set SAUCE_USERNAME and SAUCE_ACCESS_KEY first.');

const driver = await remote({
  protocol: 'https',
  hostname: 'ondemand.us-west-1.saucelabs.com',
  port: 443,
  path: '/wd/hub',
  user,
  key,
  capabilities: {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Google Pixel 7',
    'appium:platformVersion': '14',
    'appium:app': 'storage:filename=your-uploaded-app.apk',
    'sauce:options': {
      appiumVersion: 'stable',
      name: 'QA course mobile smoke session',
    },
  },
});

try {
  const source = await driver.getPageSource();
  if (!source.trim()) throw new Error('The app accessibility tree is empty.');
  console.log(source.slice(0, 500));
} finally {
  await driver.deleteSession();
}

# Expected result
The remote app session opens, a short page-source excerpt is printed, and the session closes.
    `,
    tools: ["Appium", "Sauce Labs", "WebDriver.io"],
    cost: "Planos pagos; teste grátis e acesso a devices variam conforme a conta",
    freeAlternative: "Sem uma conta/plano que já permita testes, não pague para concluir o curso. Use o Appium local do laboratório Android/iOS e escreva um plano de sessão remota com região, device/OS, app, capabilities não secretas, evidência esperada e condição de parada. Marque claramente que a sessão cloud não foi executada.",
    en: {
      name: "Sauce Labs — Real Devices",
      prerequisites: ["Sauce Labs account and API key", "Supported Node.js LTS and WebdriverIO", "Basic Appium concepts"],
      practice: "Upload an authorized APK/IPA to Sauce App Storage, such as ApiDemos from the Android lab or a UIKitCatalog build prepared for a real device. Set credentials through environment variables, select an available device, and record provider, region, device/OS, app, non-secret capabilities, session name/ID, and result. Never include credentials in the log. For iOS, check current signing requirements.",
      freeAlternative: "If you do not already have an account/plan that permits device testing, do not pay to complete the course. Use the local Android/iOS Appium lab and write a remote-session plan with region, device/OS, app, non-secret capabilities, expected evidence, and a stop condition. State clearly that no cloud session was run.",
      expectedResult: "The remote session opens the uploaded app, prints part of its accessibility tree, and appears in the account dashboard.",
      successCriteria: [
        "The uploaded app, device, OS version, and region are available to the account.",
        "The session opens the app and returns a non-empty accessibility tree in the dashboard.",
        "The run log omits credentials and records device/OS, app, capabilities, session, and result; deleteSession() closes the session.",
      ],
      troubleshooting: [
        "Confirm SAUCE_USERNAME and SAUCE_ACCESS_KEY are set in the current terminal.",
        "Confirm the app identifier points to an APK or IPA uploaded to Sauce App Storage.",
        "Confirm the device name, OS version, and regional endpoint match the account's available devices.",
      ],
      commonMistakes: [
        "Hard-coding a username or access key in source code",
        "Assuming a device is available or included in every account plan",
      ],
      recap: "Sauce Labs real devices can extend hardware coverage; app uploads, credentials, device availability, and plan costs must be checked first.",
        setup: `
# Sauce Labs Real Device Cloud
1. Confirm your plan allows real-device Appium sessions.
2. Upload an authorized APK or IPA to Sauce App Storage and copy its filename. ApiDemos from the Android lab or a UIKitCatalog build prepared for a real device can be used; check the provider's current iOS signing requirements. Replace "your-uploaded-app.apk" in the example with the uploaded filename.
3. In PowerShell, set credentials for the current terminal only:
   $env:SAUCE_USERNAME = 'your-username'
   $env:SAUCE_ACCESS_KEY = 'your-access-key'
   Never commit credentials.
   On macOS/Linux, use export SAUCE_USERNAME='your-username' and export SAUCE_ACCESS_KEY='your-access-key'.
4. In the demo project, run npm install --save-dev webdriverio.

# Minimal WebdriverIO session (save as an .mjs file)
import { remote } from 'webdriverio';

const user = process.env.SAUCE_USERNAME;
const key = process.env.SAUCE_ACCESS_KEY;
if (!user || !key) throw new Error('Set SAUCE_USERNAME and SAUCE_ACCESS_KEY first.');

const driver = await remote({
  protocol: 'https',
  hostname: 'ondemand.us-west-1.saucelabs.com',
  port: 443,
  path: '/wd/hub',
  user,
  key,
  capabilities: {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': 'Google Pixel 7',
      'appium:platformVersion': '14',
      'appium:app': 'storage:filename=your-uploaded-app.apk',
      'sauce:options': {
        appiumVersion: 'stable',
        name: 'QA course mobile smoke session',
      },
  },
});

try {
  const source = await driver.getPageSource();
  if (!source.trim()) throw new Error('The app accessibility tree is empty.');
  console.log(source.slice(0, 500));
} finally {
  await driver.deleteSession();
}

# Expected result
The remote app session opens, a short page-source excerpt is printed, and the session closes.
        `,
        cost: "Paid plans; trial availability and device access vary",
    }
  },
  {
    id: "lab-browserstack",
    name: "BrowserStack — App Testing",
    type: "real-devices",
    reviewed: "2026-12-20",
    devices: ["iPhone", "Samsung", "OnePlus", "Pixel"],
    os: ["iOS", "Android"],
    objectives: [
      "Configurar capabilities para uma sessão de dispositivo real na BrowserStack",
      "Manter credenciais de serviço fora do código-fonte",
    ],
    prerequisites: ["Conta BrowserStack e credenciais", "Node.js LTS e WebdriverIO", "Conceitos básicos de Appium"],
    practice: "Envie um APK/IPA autorizado, como o ApiDemos do laboratório Android ou um UIKitCatalog preparado para device real, configure credenciais por variáveis de ambiente, execute uma sessão em device disponível e confirme as evidências no dashboard. Registre provider, região, device/OS, app, capabilities não secretas, ID da sessão e resultado, nunca credenciais. Para iOS, confira os requisitos atuais de assinatura do provider.",
    expectedResult: "A sessão remota abre o app enviado ao App Automate, imprime parte da árvore de acessibilidade e fica visível no dashboard.",
    successCriteria: [
      "O app enviado e a combinação de device/OS estão disponíveis para a conta.",
      "A sessão abre o app e retorna uma árvore de acessibilidade não vazia no dashboard.",
      "O registro de execução não contém credenciais e inclui device/OS, app, capabilities, sessão e resultado; deleteSession() encerra a sessão.",
    ],
    troubleshooting: [
      "Confirme que BROWSERSTACK_USERNAME e BROWSERSTACK_ACCESS_KEY estão definidos no terminal atual.",
      "Confirme que o valor bs:// aponta para um app enviado ao App Automate.",
      "Confirme que o device e a versão do sistema estão disponíveis para a conta e para o app enviado.",
    ],
    commonMistakes: [
      "Reutilizar uma chave de API em arquivos públicos",
      "Ignorar a versão Android/iOS esperada pela aplicação",
    ],
    recap: "BrowserStack permite validar o app em devices reais com capabilities explícitas e observabilidade da execução remota.",
    resources: [
      { label: "BrowserStack: WebdriverIO App Automate setup", url: "https://www.browserstack.com/docs/app-automate/appium/getting-started/nodejs/webdriverio" },
      { label: "BrowserStack: WebdriverIO capabilities", url: "https://www.browserstack.com/docs/app-automate/appium/wdio-browserstack-capabilities?fw-lang=nodejs%2Fwebdriverio" },
      { label: "WebDriverIO: Appium", url: "https://webdriver.io/docs/appium/" },
      { label: "Appium: ApiDemos sample app", url: "https://github.com/appium/appium-android/tree/main/packages/android-apidemos" },
      { label: "Appium: UIKitCatalog sample app", url: "https://github.com/appium/appium-ios/tree/main/packages/uicatalog" },
    ],
    setup: `
# BrowserStack App Automate
1. Confirme se o plano permite a sessão App Automate desejada.
2. Envie um APK ou IPA autorizado ao App Automate e copie o identificador bs://. Você pode usar ApiDemos do laboratório Android ou UIKitCatalog preparado para device real; confirme os requisitos de assinatura iOS atuais do provider. Substitua "YOUR_UPLOADED_APP_ID" pelo identificador completo recebido.
3. No PowerShell, defina as credenciais apenas no terminal atual:
   $env:BROWSERSTACK_USERNAME = 'seu-usuario'
   $env:BROWSERSTACK_ACCESS_KEY = 'sua-chave'
   Nunca salve ou envie credenciais ao repositório.
   Em macOS/Linux, use export BROWSERSTACK_USERNAME='seu-usuario' e export BROWSERSTACK_ACCESS_KEY='sua-chave'.
4. No projeto demo, execute npm install --save-dev webdriverio.

# Sessao WebdriverIO minima (salve como arquivo .mjs)
import { remote } from 'webdriverio';

const user = process.env.BROWSERSTACK_USERNAME;
const key = process.env.BROWSERSTACK_ACCESS_KEY;
if (!user || !key) throw new Error('Set BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY first.');

const driver = await remote({
  protocol: 'https',
  hostname: 'hub-cloud.browserstack.com',
  port: 443,
  path: '/wd/hub',
  capabilities: {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:app': 'bs://YOUR_UPLOADED_APP_ID',
    'bstack:options': {
      deviceName: 'Google Pixel 7',
      osVersion: '14.0',
      projectName: 'QA Course',
      buildName: 'Mobile smoke session',
      sessionName: 'Open demo app and read accessibility tree',
    },
  },
  user,
  key,
});

try {
  const source = await driver.getPageSource();
  if (!source.trim()) throw new Error('The app accessibility tree is empty.');
  console.log(source.slice(0, 500));
} finally {
  await driver.deleteSession();
}

# Expected result
The remote app session opens, a short page-source excerpt is printed, and the session closes.
    `,
    tools: ["Appium", "BrowserStack", "WebDriver.io"],
    cost: "Planos pagos; teste grátis e acesso a devices variam conforme a conta",
    freeAlternative: "Sem uma conta/plano que já permita testes, não pague para concluir o curso. Use o Appium local do laboratório Android/iOS e escreva um plano de sessão remota com região, device/OS, app, capabilities não secretas, evidência esperada e condição de parada. Marque claramente que a sessão cloud não foi executada.",
    en: {
      name: "BrowserStack — App Testing",
      prerequisites: ["BrowserStack account and credentials", "Supported Node.js LTS and WebdriverIO", "Basic Appium concepts"],
      practice: "Upload an authorized APK/IPA to App Automate, such as ApiDemos from the Android lab or a UIKitCatalog build prepared for a real device. Set credentials through environment variables, run a session on an available device, and confirm the evidence in the dashboard. Record provider, region, device/OS, app, non-secret capabilities, session name/ID, and result; never include credentials. For iOS, check current signing requirements.",
      freeAlternative: "If you do not already have an account/plan that permits device testing, do not pay to complete the course. Use the local Android/iOS Appium lab and write a remote-session plan with region, device/OS, app, non-secret capabilities, expected evidence, and a stop condition. State clearly that no cloud session was run.",
      expectedResult: "The remote session opens the uploaded app, prints part of its accessibility tree, and appears in the account dashboard.",
      successCriteria: [
        "The uploaded app and selected device/OS combination are available to the account.",
        "The session opens the app and returns a non-empty accessibility tree in the dashboard.",
        "The run log omits credentials and records device/OS, app, capabilities, session, and result; deleteSession() closes the session.",
      ],
      troubleshooting: [
        "Confirm BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY are set in the current terminal.",
        "Confirm the bs:// identifier points to an app uploaded to App Automate.",
        "Confirm the selected device and OS version are available for the account and uploaded app.",
      ],
      commonMistakes: [
        "Reusing an access key in a public or version-controlled file",
        "Ignoring the app's supported Android/iOS version or the account's device availability",
      ],
      recap: "BrowserStack App Automate can validate apps on remote devices; upload the right build, protect credentials, and check device and plan availability.",
        setup: `
# BrowserStack App Automate
1. Confirm your plan allows the required App Automate device session.
2. Upload an authorized APK or IPA to App Automate and copy its bs:// app identifier. ApiDemos from the Android lab or a UIKitCatalog build prepared for a real device can be used; check the provider's current iOS signing requirements. Replace "YOUR_UPLOADED_APP_ID" with the full identifier returned.
3. In PowerShell, set credentials for the current terminal only:
   $env:BROWSERSTACK_USERNAME = 'your-username'
   $env:BROWSERSTACK_ACCESS_KEY = 'your-access-key'
   Never commit credentials.
   On macOS/Linux, use export BROWSERSTACK_USERNAME='your-username' and export BROWSERSTACK_ACCESS_KEY='your-access-key'.
4. In the demo project, run npm install --save-dev webdriverio.

# Minimal WebdriverIO session (save as an .mjs file)
import { remote } from 'webdriverio';

const user = process.env.BROWSERSTACK_USERNAME;
const key = process.env.BROWSERSTACK_ACCESS_KEY;
if (!user || !key) throw new Error('Set BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY first.');

const driver = await remote({
  protocol: 'https',
  hostname: 'hub-cloud.browserstack.com',
  port: 443,
  path: '/wd/hub',
  capabilities: {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:app': 'bs://YOUR_UPLOADED_APP_ID',
      'bstack:options': {
        deviceName: 'Google Pixel 7',
        osVersion: '14.0',
        projectName: 'QA Course',
        buildName: 'Mobile smoke session',
        sessionName: 'Open demo app and read accessibility tree',
      },
  },
  user,
  key,
});

try {
  const source = await driver.getPageSource();
  if (!source.trim()) throw new Error('The app accessibility tree is empty.');
  console.log(source.slice(0, 500));
} finally {
  await driver.deleteSession();
}

# Expected result
The remote app session opens, a short page-source excerpt is printed, and the session closes.
        `,
        cost: "Paid plans; trial availability and device access vary",
    }
  }
];

window.TG_MOBILE_AUTOMATION_EXAMPLES = [
  {
    id: "mobile-tap",
    name: "Tap/Click em Elemento",
    nameEn: "Tap/click an element",
    code: `// Tap em botão mobile
const button = await $('~my_button_id'); // iOS
// ou
const button = await $('id=my_button'); // Android

await button.click();
await browser.pause(1000);`
  },
  {
    id: "mobile-scroll",
    name: "Scroll Vertical",
    nameEn: "Vertical scroll",
    code: `// Scroll até elemento aparecer
const element = await $('text=Continue');
await element.scrollIntoView();

// Scroll genérico
await browser.execute('mobile: scroll', {
  direction: 'down',
  percent: 75
});`
  },
  {
    id: "mobile-gesture",
    name: "Gestos (Swipe, Long Press)",
    nameEn: "Gestures (swipe, long press)",
    code: `// Swipe left
await browser.touchAction({
  type: 'swipe',
  direction: 'left',
  duration: 1000
});

// Long press
const element = await $('id=my_element');
await browser.touchAction({
  type: 'longPress',
  element: element.elementId,
  duration: 2000
});`
  },
  {
    id: "mobile-input",
    name: "Input de Texto (Teclado)",
    nameEn: "Text input (keyboard)",
    code: `// Digitar texto
const input = await $('id=email_input');
await input.click();
await input.setValue('user@example.com');

// Para password (hidden keyboard)
await browser.hideKeyboard();`
  },
  {
    id: "mobile-orientation",
    name: "Trocar Orientação",
    nameEn: "Change orientation",
    code: `// Muda para landscape
await browser.setOrientation('LANDSCAPE');
await browser.pause(1000);

// Volta para portrait
await browser.setOrientation('PORTRAIT');

// Valida orientação
const orientation = await browser.getOrientation();
expect(orientation).toBe('LANDSCAPE');`
  },
  {
    id: "mobile-performance",
    name: "Medir Performance Mobile",
    nameEn: "Measure mobile performance",
    code: `// Captura logs de performance
const logs = await browser.getLogs('performance');

// Mede time to interactive
const startTime = Date.now();
await $('~main_content').waitForDisplayed({ timeout: 5000 });
const loadTime = Date.now() - startTime;

console.log(\`Time to Load: \${loadTime}ms\`);
expect(loadTime).toBeLessThan(3000);`
  }
];

window.TG_MOBILE_BEST_PRACTICES = [
  {
    category: "Test Isolation",
    tips: [
      "Comece cada teste com app clean (reinstalar)",
      "Limpe dados entre testes (localStorage, BD)",
      "Use IDs estáveis (não dependa de text content)"
    ]
  },
  {
    category: "Emulator vs Real",
    tips: [
      "Emulatores: rápido, barato, debugging fácil",
      "Real devices: comportamento real, rede real, bateria real",
      "Usa emulator para CI/CD, real para QA"
    ]
  },
  {
    category: "Performance",
    tips: [
      "Monitora battery drain",
      "Valida load time < 3s (mobile)",
      "Testa com network throttling (3G, LTE)"
    ]
  },
  {
    category: "Gestos",
    tips: [
      "Testa all swipe directions (up, down, left, right)",
      "Valida double tap, pinch-to-zoom",
      "Testa com orientação portrait e landscape"
    ]
  }
];
