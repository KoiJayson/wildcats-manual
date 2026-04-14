/* ============================================
   Wildcats Manual — Language Toggle
   ============================================ */

(function () {
    const STORAGE_KEY = 'wildcats-lang';

    function setLang(lang) {
        document.body.classList.remove('lang-en', 'lang-vn');
        document.body.classList.add('lang-' + lang);
        localStorage.setItem(STORAGE_KEY, lang);

        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }

    // Initialize on DOM ready
    document.addEventListener('DOMContentLoaded', function () {
        var saved = localStorage.getItem(STORAGE_KEY) || 'en';
        setLang(saved);

        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                setLang(btn.dataset.lang);
            });
        });
    });
})();
