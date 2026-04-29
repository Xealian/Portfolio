const langData = {
    ru: { label: 'RU', icon: 'images/russia-icon.png' },
    ua: { label: 'UA', icon: 'images/ukraine-icon.png' },
    en: { label: 'EN', icon: 'images/grbr-icon.png' },
    dk: { label: 'DK', icon: 'images/denmark-icon.png' }
};

i18next
  .use(i18nextHttpBackend) // Подключаем загрузку файлов
  .init({
    lng: 'ru', 
    fallbackLng: 'en',
    backend: {
      // Путь к файлам: {{lng}} заменится на 'ru', 'en' и т.д.
      loadPath: '/locales/{{lng}}/translation.json', 
    }
  }, function(err, t) {
    updateContent();
  });

function updateContent() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    element.innerHTML = i18next.t(key);
  });
}

window.changeLang = function(lang) {
  i18next.changeLanguage(lang, (err) => {
    if (err) return console.error(err);
    updateContent();
    
    // Обновляем кнопку
    const currentBtn = document.getElementById('lang-current');
    currentBtn.innerHTML = `<img src="${langData[lang].icon}" class="flag-icon"> ${langData[lang].label}`;
  });
};
