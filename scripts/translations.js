(function () {
  const TRANSLATIONS = {
    es: {
      lab_mode_title: 'Laboratory Mode',
      btn_back: 'Volver al menu',
      solve_problem: 'Resolver Problema',
      btn_verify: 'Verificar Circuito',
      btn_next: '-> Ver Resumen',
      btn_restart: 'Reiniciar',
      ranking: 'Ranking',
      lab_mission_default: 'Arrastra componentes y completa el circuito.',
    },
    en: {
      lab_mode_title: 'Laboratory Mode',
      btn_back: 'Back to menu',
      solve_problem: 'Solve Problem',
      btn_verify: 'Verify Circuit',
      btn_next: '-> View Summary',
      btn_restart: 'Restart',
      ranking: 'Ranking',
      lab_mission_default: 'Drag components and complete the circuit.',
    },
  };

  function loadLanguage(lang) {
    const selected = TRANSLATIONS[lang] ? lang : 'es';
    const map = TRANSLATIONS[selected];

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (map[key]) {
        node.textContent = map[key];
      }
    });

    localStorage.setItem('gameLang', selected);
    localStorage.setItem('circuit_lang', selected);
    document.documentElement.lang = selected;
  }

  window.loadLanguage = loadLanguage;
})();
