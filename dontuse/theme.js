/* Перемикач світлої/темної теми. Підключати в <head> без defer, щоб не було «спалаху». */
(function () {
    'use strict';
    var KEY = 'theme';
    var root = document.documentElement;

    function stored() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }
    function save(v) {
        try { localStorage.setItem(KEY, v); } catch (e) {}
    }

    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var current = stored() || (prefersDark ? 'dark' : 'light');
    root.setAttribute('data-theme', current);

    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.getElementById('theme-toggle');
        if (!btn) return;

        function render() {
            var dark = root.getAttribute('data-theme') === 'dark';
            btn.innerHTML = dark
                ? '☀️<span class="theme-toggle-label"> Світла</span>'
                : '🌙<span class="theme-toggle-label"> Темна</span>';
            var label = dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему';
            btn.setAttribute('aria-label', label);
            btn.title = label;
        }

        btn.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            save(next);
            render();
        });
        render();
    });
})();
