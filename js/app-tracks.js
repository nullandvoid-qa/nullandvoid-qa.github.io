/* app-tracks.js
 * Extracted helper to merge track data sources.
 */
(function () {
  function buildMobileLessonContent(lab, index, language) {
    const english = language === 'en';
    const translated = english ? lab.en || {} : {};
    const escapeHtml = window.escapeHtml || ((value) => String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;'));
    const name = translated.name || lab.name || `Mobile Lab ${index + 1}`;
    const device = lab.device || (Array.isArray(lab.devices) ? lab.devices.join(', ') : 'N/A');
    const tools = Array.isArray(lab.tools) ? lab.tools.join(', ') : 'Appium + WebDriverIO';
    const expectedResult = translated.expectedResult || lab.expectedResult ||
      (english
        ? 'The session starts the app, allows you to inspect the result, and closes without leaving resources running.'
        : 'A sessão inicia o app, permite observar o resultado e encerra sem deixar recursos em execução.');
    const successCriteria = translated.successCriteria || lab.successCriteria || [];
    const freeAlternative = translated.freeAlternative || lab.freeAlternative;
    const troubleshooting = translated.troubleshooting || lab.troubleshooting || (
      english
        ? ['Confirm the device state and required tools.', 'Review server logs and configured app paths.']
        : ['Confirme o estado do device e as ferramentas necessárias.', 'Verifique os logs do servidor e os caminhos do app.']
    );
    const commonMistakes = translated.commonMistakes || lab.commonMistakes || (
      english
        ? ['Starting without validating the environment', 'Committing service credentials']
        : ['Iniciar sem validar o ambiente', 'Versionar credenciais de serviço']
    );
    const listHtml = (items) => items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
    const labels = english
      ? { concept: 'Concept', type: 'Type', device: 'Device', tools: 'Tools', cost: 'Cost', alternative: 'No-cost alternative', practice: 'Guided practice', setup: 'Setup guide and session example', expected: 'Expected result', criteria: 'Success criteria', troubleshooting: 'Troubleshooting', mistakes: 'Common mistakes', recap: 'Recap' }
      : { concept: 'Conceito', type: 'Tipo', device: 'Dispositivo', tools: 'Ferramentas', cost: 'Custo', alternative: 'Alternativa sem custo', practice: 'Prática guiada', setup: 'Passos de configuração e exemplo de sessão', expected: 'Resultado esperado', criteria: 'Critérios de sucesso', troubleshooting: 'Resolução de problemas', mistakes: 'Erros comuns', recap: 'Recapitulando' };
    const type = lab.type === 'real-devices'
      ? (english ? 'Real devices' : 'Devices reais')
      : (english ? 'Emulator or simulator' : 'Emulador ou simulador');

    return `
      <h2>${escapeHtml(name)}</h2>
      <h3>${labels.concept}</h3>
      <p>${english
        ? 'This lab applies mobile testing in a controlled simulator or real-device environment.'
        : 'Este laboratório aplica testes mobile em um ambiente real ou simulador controlado.'}</p>
      <p><strong>${labels.type}:</strong> ${escapeHtml(type)}</p>
      <p><strong>${labels.device}:</strong> ${escapeHtml(device)}</p>
      <p><strong>${labels.tools}:</strong> ${escapeHtml(tools)}</p>
      <p><strong>${labels.cost}:</strong> ${escapeHtml(translated.cost || lab.cost || 'N/A')}</p>
      ${freeAlternative ? `<h3>${labels.alternative}</h3><p>${escapeHtml(freeAlternative)}</p>` : ''}
      <h3>${labels.practice}</h3>
      <p>${escapeHtml(translated.practice || lab.practice || (english
        ? 'Configure the environment, run a test session, and record reproducible evidence.'
        : 'Configure o ambiente, execute uma sessão de teste e registre evidências reproduzíveis.'))}</p>
      <h3>${labels.setup}</h3>
      <pre><code>${escapeHtml(translated.setup || lab.setup || '')}</code></pre>
      <h3>${labels.expected}</h3>
      <p>${escapeHtml(expectedResult)}</p>
      <h3>${labels.criteria}</h3>
      <ul>${listHtml(successCriteria)}</ul>
      <h3>${labels.troubleshooting}</h3>
      <ul>${listHtml(troubleshooting)}</ul>
      <h3>${labels.mistakes}</h3>
      <ul>${listHtml(commonMistakes)}</ul>
      <h3>${labels.recap}</h3>
      <p>${escapeHtml(translated.recap || lab.recap || (english
        ? 'Choose the appropriate mobile environment and keep each run reproducible.'
        : 'Use o ambiente mobile adequado e mantenha a execução reproduzível.'))}</p>
    `;
  }

  function mergeTrackSources() {
    const baseTracks = Array.isArray(window.TG_QAWAY_TRACKS) ? window.TG_QAWAY_TRACKS : [];
    const mergedTracks = [...baseTracks];

    const sources = [
      {
        key: 'TG_PERFORMANCE_TRACK',
        id: 'performance',
        slug: 'performance-testing',
        icon: 'perf',
        title: 'Arena de Carga',
        color: '#f59e0b',
        description: 'Defina cenários e limites, execute testes de baixa escala em alvos autorizados e interprete métricas com k6 e JMeter.',
        level: 'Intermediário',
        modules: 3,
        hours: 6,
        topics: ['Load Testing', 'K6', 'JMeter'],
      },
      {
        key: 'TG_MENTORSHIP',
        id: 'mentorship',
        slug: 'mentorship',
        icon: 'mentor',
        title: 'Mentorship',
        color: '#6366f1',
        description: 'Programa de mentoria e liderança.',
        level: 'Intermediário',
        modules: 3,
        hours: 30,
        topics: ['Mentoring', 'Liderança'],
      },
    ];

    sources.forEach((source) => {
      const dataset = window[source.key];
      if (dataset && dataset.courses && !mergedTracks.find((track) => track.id === source.id)) {
        mergedTracks.push({
          id: source.id,
          slug: source.slug,
          icon: source.icon,
          title: source.title,
          color: source.color,
          description: source.description,
          level: source.level,
          modules: source.modules,
          hours: source.hours,
          topics: source.topics,
          courses: dataset.courses,
        });
      }
    });

    if (window.TG_MOBILE_LABS && Array.isArray(window.TG_MOBILE_LABS)) {
      const mobileLessons = window.TG_MOBILE_LABS.map((lab, index) => ({
        id: `mobile-lab-${index + 1}-${lab.id}`,
        title: lab.name || `Mobile Lab ${index + 1}`,
        duration: '20 min',
        reviewed: lab.reviewed,
        objectives: Array.isArray(lab.objectives) ? lab.objectives : [],
        prerequisites: Array.isArray(lab.prerequisites) ? lab.prerequisites : [],
        resources: Array.isArray(lab.resources) ? lab.resources : [],
        content: buildMobileLessonContent(lab, index, 'pt'),
        contentEn: buildMobileLessonContent(lab, index, 'en'),
      }));

      const mobileTrack = mergedTracks.find((track) => track.id === 'mobile');
      const mobileTrackPayload = {
        id: 'mobile',
        slug: 'mobile-testing',
        icon: 'mobile',
        title: 'Trilha de Testes Mobile',
        color: '#22c55e',
        description: 'Configure sessões Appium guiadas em emuladores, simuladores ou serviços de devices reais e registre resultados reproduzíveis.',
        level: 'Intermediário',
        modules: mobileLessons.length,
        hours: Math.max(4, mobileLessons.length),
        topics: ['Appium', 'WebDriverIO', 'Android', 'iOS', 'Emuladores', 'Devices reais'],
        courses: [
          {
            id: 'mobile-labs-course',
            title: 'Laboratórios de Testes Mobile',
            lessons: mobileLessons,
          },
        ],
      };

      if (mobileTrack) {
        Object.assign(mobileTrack, mobileTrackPayload);
      } else {
        mergedTracks.push(mobileTrackPayload);
      }
    }

    return mergedTracks;
  }

  function countLessons(track) {
    if (!track || !track.courses || !Array.isArray(track.courses)) return 0;
    return track.courses.reduce((sum, course) => sum + (course.lessons ? course.lessons.length : 0), 0);
  }

  function getTrackModules(track) {
    if (!track) return 0;
    return typeof track.modules === 'number' && track.modules > 0 ? track.modules : countLessons(track);
  }

  function getTrackHours(track) {
    if (!track) return 0;
    if (typeof track.hours === 'number' && track.hours > 0) return track.hours;
    const lessons = countLessons(track);
    return lessons > 0 ? lessons : 0;
  }

  function getTrackProgress(track, progress) {
    if (!track || !track.courses) return { done: 0, total: 0, pct: 0 };
    const total = countLessons(track);
    const done = track.courses.reduce(
      (sum, course) => sum + (course.lessons ? course.lessons.filter((lesson) => progress[lesson.id]).length : 0),
      0,
    );
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function getGlobalProgress(tracks, progress) {
    const allLessons = tracks
      .filter((track) => track && track.courses && Array.isArray(track.courses))
      .flatMap((track) => track.courses.flatMap((course) => course.lessons || []));

    const done = allLessons.filter((lesson) => lesson && progress[lesson.id]).length;
    return {
      done,
      total: allLessons.length,
      pct: allLessons.length ? Math.round((done / allLessons.length) * 100) : 0,
    };
  }

  function getAllLessons(tracks, { localizedTrack, localizedCourse, localizedLesson }) {
    const lessons = [];
    tracks.forEach((track) => {
      if (!track || !track.courses || !Array.isArray(track.courses)) return;
      const lt = localizedTrack(track);
      track.courses.forEach((course) => {
        if (!course || !course.lessons || !Array.isArray(course.lessons)) return;
        const lc = localizedCourse(course);
        course.lessons.forEach((lesson) => {
          lessons.push({
            ...localizedLesson(lesson),
            trackId: track.id,
            trackTitle: lt.title,
            courseTitle: lc.title,
          });
        });
      });
    });
    return lessons;
  }

  function findTrack(tracks, id) {
    return tracks.find((track) => track.id === id);
  }

  function findLesson(tracks, lessonId, { localizedTrack, localizedCourse, localizedLesson }) {
    for (const track of tracks) {
      if (!track || !track.courses || !Array.isArray(track.courses)) continue;
      for (const course of track.courses) {
        if (!course || !course.lessons || !Array.isArray(course.lessons)) continue;
        const lesson = course.lessons.find((l) => l.id === lessonId);
        if (lesson) {
          return {
            track: localizedTrack(track),
            course: localizedCourse(course),
            lesson: localizedLesson(lesson),
            rawTrack: track,
            rawCourse: course,
            rawLesson: lesson,
          };
        }
      }
    }
    return null;
  }

  window.NVAppTracks = window.NVAppTracks || {};
  window.NVAppTracks.mergeTrackSources = mergeTrackSources;
  window.NVAppTracks.countLessons = countLessons;
  window.NVAppTracks.getTrackModules = getTrackModules;
  window.NVAppTracks.getTrackHours = getTrackHours;
  window.NVAppTracks.getTrackProgress = getTrackProgress;
  window.NVAppTracks.getGlobalProgress = getGlobalProgress;
  window.NVAppTracks.getAllLessons = getAllLessons;
  window.NVAppTracks.findTrack = findTrack;
  window.NVAppTracks.findLesson = findLesson;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      mergeTrackSources,
      countLessons,
      getTrackModules,
      getTrackHours,
      getTrackProgress,
      getGlobalProgress,
      getAllLessons,
      findTrack,
      findLesson,
    };
  }
})();
