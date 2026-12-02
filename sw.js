<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8">
<meta name="color-scheme" content="light only">
<style>html,body{background:#fff;color-scheme:light}html.theme-dark,html.theme-dark body{background:#121316;color-scheme:dark}</style>
<script>try{if(localStorage.getItem('darkTheme')==='1')document.documentElement.classList.add('theme-dark')}catch(e){}</script>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="icon" type="image/png" href="favicon.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="manifest.json">
<title>Пошук</title>
<style>
*, *::before, *::after {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    margin: 0;
    padding: 0;
}
html, body {
    width: 100%;
    height: 100%;
    overflow: hidden;
    font-family: -apple-system, Arial, sans-serif;
    background: #fff;
    touch-action: none;
}
#pages-viewport {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
}
/* РІДНИЙ режим: горизонтальний свайп сторінок робить сам браузер (як вертикальний скрол) */
body.native-swipe #pages-viewport {
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    overscroll-behavior-x: contain;
    -webkit-overflow-scrolling: touch;
    touch-action: pan-x pan-y;
}
body.native-swipe #pages-viewport::-webkit-scrollbar { display: none; }
body.native-swipe #pages-viewport.native-lock,
body.native-swipe.mode-public #pages-viewport {
    overflow-x: hidden;
    touch-action: pan-y;
}
body.native-swipe #pages {
    transform: none !important;
    transition: none !important;
}
body.native-swipe .page {
    scroll-snap-align: start;
    scroll-snap-stop: always;
}
/* Режим «Чистий»: без кнопки «Очистити», видалення свайпом по назві */
body.mode-clean .pm-group-clear-btn {
    display: none !important;
}
body.native-swipe .scroll-area {
    overscroll-behavior-x: auto;
}
body.native-swipe #pages-viewport:not(.native-lock) .scroll-area,
body.native-swipe #pages-viewport:not(.native-lock) #page-articles table,
body.native-swipe #pages-viewport:not(.native-lock) #page-articles td,
body.native-swipe #pages-viewport:not(.native-lock) #page-articles th,
body.native-swipe #pages-viewport:not(.native-lock) #page-articles .result-card,
body.native-swipe #pages-viewport:not(.native-lock) #page-articles .premontage-title {
    touch-action: pan-x pan-y;
}
#pages {
    display: flex;
    width: 300%; /* Початкове розташування без очікування JavaScript */
    height: 100%;
    transform: translateX(-33.333333%); /* Одразу показуємо сторінку пошуку */
    transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
}
.page {
    width: 33.333333%; /* Геометрія сторінок доступна ще до запуску JS */
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    flex-shrink: 0;
}

/* ==================== SEARCH PAGE ==================== */
.search-header {
    padding: 16px 16px 8px;
    padding-top: calc(30px + env(safe-area-inset-top));
    flex-shrink: 0;
}
/* Горизонтальний «пейджер» рівнів артикулів: [попередній рівень][поточний], свайп назад робить браузер */
#articles-pager {
    flex: 1;
    min-height: 0;
    display: flex;
    overflow-x: hidden;
    overflow-y: hidden;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
}
#articles-pager::-webkit-scrollbar { display: none; }
#articles-pager.has-prev {
    overflow-x: auto;
    scroll-snap-type: x mandatory;
}
#articles-pager > .scroll-area {
    flex: 0 0 100%;
    width: 100%;
    min-width: 0;
    scroll-snap-align: start;
    /* always — один свайп = рівно один рівень, без проскакування */
    scroll-snap-stop: always;
}
/* Попередні рівні — не pointer-events:none: дотик по них має потрапляти на кнопку, а не на сам пейджер */
#articles-pager > .articles-prev-pane {
    overflow-y: hidden;
}
#page-articles .scroll-area,
#page-waitlist .scroll-area {
    padding-top: calc(30px + env(safe-area-inset-top));
}
/* ≡ — в одному ряді з першим артикулом, біля правого краю */
#page-waitlist .waitlist-title {
    position: relative;
    display: block;
    height: 0;
    padding: 0;
}
#page-waitlist .wl-menu-btn {
    position: absolute;
    right: 0;
    top: 5px;
    margin: 0;
    z-index: 5;
}
#page-waitlist .wl-shared-btn {
    position:absolute;
    left:0;
    top:5px;
    z-index:5;
}
#waitlist-result > .result-card.pm-flat:first-child .pm-group-clear-btn {
    margin-right: 50px;
}
#waitlist-result > :first-child:not(.pm-flat) {
    margin-top: 46px;
}
input#input {
    width: 100%;
    padding: 16px 18px;
    font-size: 22px;
    border-radius: 14px;
    border: 1px solid #e5e7eb;
    text-align: center;
    outline: none;
    background: #f9fafb;
    color: #111;
    caret-color: transparent;
    height: 60px;
}
.scroll-area {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 8px 16px 16px;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    touch-action: pan-y;
}
/* ==================== СВАЙП ВНУТРІШНІХ РІВНІВ ==================== */
.articles-drag-wrapper {
    display: flex;
    align-items: flex-start;
    width: 200%;
    will-change: transform;
}
.articles-drag-pane {
    width: 50%;
    flex: 0 0 50%;
    box-sizing: border-box;
    min-width: 0;
    padding: 0;
}
#page-articles.articles-swiping .scroll-area {
    overflow-y: hidden;
    touch-action: none;
}
#page-articles,
#page-articles * {
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
}
#page-articles table,
#page-articles td,
#page-articles th,
#page-articles .result-card,
#page-articles .premontage-title {
    touch-action: pan-y;
}
/* Заборона системного виділення / "Копіювати" на пошуку, обраних і панелях */
#page0,
#page0 *,
#page-waitlist,
#page-waitlist *,
#pm-qty-panel,
#pm-qty-panel * {
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
}
/* Поля коментаря лишаються редагованими */
#page0 textarea,
#page-waitlist textarea,
#pm-qty-panel textarea,
#page-articles textarea {
    -webkit-user-select: text;
    user-select: text;
    -webkit-touch-callout: default;
}
/* ==================== RESULT CARDS ==================== */
.result-card {
    background: #ffffff;
    border-radius: 22px;
    box-shadow: 0 2px 14px rgba(0,0,0,0.08);
    padding: 24px;
    margin-bottom: 16px;
}
.result-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
}
.result-material-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #111111;
    font-weight: 700;
    font-size: 20px;
    line-height: 1.1;
    white-space: nowrap;
}
.result-address-new {
    font-weight: 600;
    font-size: 14px;
    color: #059669;
    white-space: nowrap;
    text-align: right;
}
/* Іконки та зірочка: лише у класичному режимі / лише в читабельному */
body.interface-readable .ico {
    display: none;
}
body.interface-readable .star-right {
    display: none;
}
body.interface-classic .star-left {
    display: none;
}
/* Адреса на сторінці пошуку (читабельний режим): чорний шрифт у рамці */
body.interface-readable #result .result-address-new,
body.interface-readable #waitlist-result .result-address-new {
    color: #111111;
    font-size: 15px;
    font-weight: 700;
    border: 1px solid #e5e7eb;
    background: #f9fafb;
    border-radius: 14px;
    padding: 8px 14px;
}
.article-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    padding: 14px 0;
    border-top: 1px solid #ECECEC;
}
.article-row:first-child {
    border-top: none;
    padding-top: 0;
}
/* Обраний артикул у результатах пошуку: смужка зліва без заливки рядка */
/* Обраний артикул у результатах пошуку: лівий край рамки кольорового відтінку */
.art-r.art-r-fav {
    border-left: 4px solid #003366;
    padding-left: 11px;
}
.article-number {
    font-size: 15px;
    font-weight: 700;
    color: #111111;
    white-space: nowrap;
}
.article-number .art-g1 {
    margin-right: 3px;
}
.article-number .art-g2 {
    font-size: 1.2em;
    margin-right: 3px;
}
.article-stations {
    font-size: 20px;
    font-weight: 800;
    color: #111111;
    text-align: right;
    line-height: 1.3;
}
.article-row .article-stations {
    flex: 1;
    min-width: 0;
}
.station-list-classic {
    display: none;
}
.station-list-readable {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 4px;
}
.station-chip {
    display: inline-flex;
    min-width: 34px;
    min-height: 30px;
    align-items: center;
    justify-content: center;
    padding: 4px 8px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    background: #f3f4f6;
    color: #111;
    font-size: 15px;
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
}
body.interface-classic .station-list-classic {
    display: block;
}
body.interface-classic .station-list-readable {
    display: none;
}
body.interface-readable .station-list-classic {
    display: none;
}
body.interface-readable .station-list-readable {
    display: flex;
}
/* Читабельний вигляд артикулу: проєкт (сірий) · НАЗВА (акцент) · стан (сірий) */
.art-classic {
    display: inline;
}
.art-readable {
    display: none;
}
body.interface-classic .art-classic {
    display: inline;
}
body.interface-classic .art-readable {
    display: none;
}
body.interface-readable .art-classic {
    display: none;
}
body.interface-readable .art-readable {
    display: inline-flex;
}
.art-r {
    align-items: baseline;
    gap: 2px;
    white-space: nowrap;
    border: 1px solid #e5e7eb;
    background: #f9fafb;
    border-radius: 14px;
    padding: 8px 14px;
}
.art-r-base {
    font-size: 20px;
    font-weight: 800;
    line-height: 1.15;
    color: #111;
}
.art-r-stack {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
}
.art-r-stan {
    font-size: 14px;
    font-weight: 700;
    color: #6b7280;
    margin-left: 1px;
}
/* ==================== СПИСОК ОЧІКУВАННЯ ==================== */
.wl-menu-btn {
    border: 1px solid #e5e7eb;
    background: #f9fafb;
    color: #111;
    font-size: 20px;
    line-height: 1;
    border-radius: 10px;
    padding: 6px 10px;
    margin-left: 12px;
    cursor: pointer;
    touch-action: manipulation;
}
.wl-menu-btn.open {
    background: #eef2ff;
    border-color: #c7d2fe;
    color: #4338ca;
}
.wl-history {
    position: absolute;
    left: 16px;
    right: 16px;
    top: calc(88px + env(safe-area-inset-top));
    z-index: 40;
    max-height: 60%;
    overflow-y: auto;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    box-shadow: 0 8px 28px rgba(0,0,0,0.14);
    padding: 6px 0;
    touch-action: pan-y;
}
.wl-history-title {
    padding: 8px 14px;
    font-size: 13px;
    font-weight: 800;
    color: #6b7280;
}
.wl-history-row {
    display: flex;
    gap: 10px;
    padding: 10px 14px;
    border-top: 1px solid #f0f0f0;
    font-size: 14px;
    color: #111;
}
.wl-history-time {
    flex-shrink: 0;
    min-width: 78px;
    font-size: 12px;
    font-weight: 700;
    color: #6b7280;
}
.wl-history-text {
    word-break: break-word;
}
.wl-history-empty {
    padding: 12px 14px;
    font-size: 14px;
    color: #9ca3af;
}
.waitlist-title {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 700;
    color: #111111;
    text-align: center;
    padding: 8px 0;
}
.select-btn {
    border: none;
    background: transparent;
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
    padding: 2px 4px;
    color: #d1d5db;
    flex-shrink: 0;
}
.select-btn.selected {
    color: #FFC400;
}
.select-btn:active {
    transform: scale(.9);
}
.article-choice-row {
    display: flex;
    align-items: stretch;
    gap: 8px;
}
.article-choice-main {
    flex: 1;
    min-width: 0;
}
.article-favorite-btn {
    width: 54px;
    min-width: 54px;
    border: 1px solid #e5e7eb;
    background: #f9fafb;
    color: #9ca3af;
    border-radius: 14px;
    font-size: 22px;
    font-weight: 700;
    cursor: pointer;
}
.article-favorite-btn.selected {
    color: #FFC400;
    background: #fffaf0;
    border-color: #f3d37a;
}
.article-favorite-btn:active {
    transform: scale(.96);
}
.waitlist-actions-row {
    display: flex;
    gap: 8px;
    margin-top: 16px;
}
.waitlist-remove-btn {
    border: none;
    background: #fff7e0;
    color: #b45309;
    font-weight: 700;
    font-size: 14px;
    border-radius: 10px;
    padding: 10px 0;
    flex: 1;
    text-align: center;
    cursor: pointer;
}
.waitlist-remove-btn:active {
    background: #fdeeca;
}
.comment-toggle-btn {
    border: none;
    background: #eef2ff;
    color: #4338ca;
    font-weight: 700;
    font-size: 14px;
    border-radius: 10px;
    padding: 10px 0;
    flex: 1;
    text-align: center;
    cursor: pointer;
}
.comment-toggle-btn:active {
    background: #e0e7ff;
}
.comment-edit-area {
    margin-top: 12px;
}
.comment-textarea {
    width: 100%;
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    padding: 10px 12px;
    font-size: 14px;
    font-family: inherit;
    resize: vertical;
    min-height: 64px;
    outline: none;
    color: #111;
    background: #f9fafb;
}
.comment-save-btn {
    display: block;
    margin-top: 8px;
    border: none;
    background: #4338ca;
    color: #fff;
    font-weight: 700;
    font-size: 14px;
    border-radius: 10px;
    padding: 10px 0;
    width: 100%;
    text-align: center;
    cursor: pointer;
}
.comment-save-btn:active {
    background: #372ea8;
}
.waitlist-comment-text {
    margin-top: 12px;
    padding: 10px 12px;
    background: #f3f4f6;
    border-radius: 10px;
    font-size: 14px;
    color: #374151;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
/* ==================== ПАНЕЛЬ ПЕРЕДМОНТАЖУ ==================== */
.premontage-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 14px;
}
.premontage-nav-btn {
    border: none;
    background: #eef2ff;
    color: #4338ca;
    font-weight: 700;
    font-size: 14px;
    border-radius: 10px;
    padding: 10px 14px;
    cursor: pointer;
}
.premontage-nav-btn:active {
    background: #e0e7ff;
}
.premontage-nav-btn.active {
    background: #4338ca;
    color: #fff;
}
.premontage-close-btn {
    background: #fff7e0;
    color: #b45309;
    margin-left: auto;
}
.premontage-close-btn:active {
    background: #fdeeca;
}
.premontage-title {
    font-size: 16px;
    font-weight: 700;
    color: #111;
    margin-bottom: 14px;
}
.level-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    /* Закріплена шапка: назва артикулу + назва розділу лишаються зверху при прокручуванні */
    position: sticky;
    top: 0;
    z-index: 20;
    background: #fff;
}
.level-head::before {
    content: "";
    position: absolute;
    left: -16px;
    right: -16px;
    bottom: 100%;
    height: calc(30px + env(safe-area-inset-top));
    background: #fff;
}
.level-head-left {
    font-size: 20px;
    font-weight: 800;
    color: #111;
}
.level-head-main {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.level-head-tail {
    font-size: 0.7em;
    font-weight: 700;
    color: #6b7280;
    margin-left: 1px;
}
.level-head-right {
    font-size: 20px;
    font-weight: 800;
    color: #111;
    text-align: right;
}
.premontage-btn-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
}
.search-favorite-articles:not([hidden]) { margin-bottom:10px; }
.premontage-item-btn {
    border: 1px solid #e5e7eb;
    background: #f9fafb;
    color: #111;
    font-weight: 700;
    font-size: 15px;
    border-radius: 14px;
    padding: 12px 8px;
    text-align: center;
    cursor: pointer;
    white-space: normal;
    word-break: break-word;
}
.premontage-item-btn:active {
    background: #eef2ff;
}
.premontage-item-btn.favorite {
    background: #fffaf0;
    border-color: #f3d37a;
}
.wire-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.wire-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 12px 14px;
}
.wire-name {
    font-weight: 800;
    font-size: 16px;
    color: #111;
    flex-shrink: 0;
}
.wire-code {
    font-size: 13px;
    color: #6b7280;
    flex: 1;
    text-align: center;
}
.wr-slot {
    display: flex;
    align-items: center;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
}
.wr-name {
    flex: none;
    white-space: nowrap;
}
.wr-slot .pm-qty-badge {
    flex: none;
}
.result-card.pm-flat {
    background: transparent;
    box-shadow: none;
    border-radius: 0;
    padding: 0;
}
.result-card.pm-flat .pm-group-article {
    padding: 0 2px;
}
.list-station-box {
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    background: #fff;
    padding: 2px 12px 4px;
    margin-bottom: 10px;
}
.list-station-box .wire-row {
    border: none;
    background: transparent;
    border-radius: 0;
    padding: 12px 0;
    border-top: 1px solid #ECECEC;
}
.list-station-box > :first-child,
.list-station-box > :first-child.wire-row,
.list-group-head + .wire-row {
    border-top: none;
}
.list-group-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 0 2px;
    border-top: 1px solid #ECECEC;
}
/* Клікабельні заголовки груп передмонтажу: велика зона натискання */
.list-group-head[data-anav] {
    min-height: 48px;
    padding: 12px 0;
    margin: 2px 0;
    cursor: pointer;
}
.list-group-head[data-anav] > span:last-child {
    font-size: 20px !important;
    min-width: 44px;
    text-align: center;
    padding: 8px 0;
}
.list-group-head[data-anav]:active {
    background: #eef2ff;
    border-radius: 10px;
}
/* Заголовок групи передмонтажу: назва (клавіатура кількості) + стрілка (згорнути) */
.list-group-head.lg-group {
    min-height: 48px;
    padding: 0;
    margin: 2px 0;
}
.lg-name {
    font-size: 14px;
    font-weight: 800;
    color: #4338ca;
    white-space: nowrap;
    padding: 14px 10px 14px 0;
    cursor: pointer;
    border-radius: 10px;
}
.lg-name:active {
    background: #eef2ff;
}
.lg-name.qty-target {
    outline: 2px solid #4338ca;
    background: #eef2ff;
}
.lg-arrow {
    font-size: 20px;
    font-weight: 800;
    color: #4338ca;
    min-width: 56px;
    text-align: center;
    padding: 14px 0;
    cursor: pointer;
    border-radius: 10px;
}
.lg-arrow:active {
    background: #eef2ff;
}
.list-station-box > .list-group-head:first-child {
    border-top: none;
}
.wire-location {
    font-weight: 600;
    font-size: 14px;
    color: #059669;
    text-align: right;
    white-space: nowrap;
}
#pull-indicator {
    position: fixed;
    top: calc(14px + env(safe-area-inset-top));
    left: 50%;
    width: 38px;
    height: 38px;
    margin-left: 0;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 2px 12px rgba(0,0,0,0.18);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 800;
    color: #4338ca;
    opacity: 0;
    transform: translate(-50%, -30px) scale(0.6);
    pointer-events: none;
    z-index: 50;
}
#pull-indicator.ready {
    background: #eef2ff;
}
#pull-indicator .pull-arrow {
    display: inline-block;
    line-height: 1;
}
/* ==================== КІЛЬКІСТЬ → ОБРАНЕ ==================== */
.mat-pick {
    border: none;
    background: transparent;
    font: inherit;
    color: inherit;
    padding: 4px 6px;
    margin: -4px -6px;
    border-radius: 8px;
    cursor: pointer;
    text-align: left;
    white-space: nowrap;
    touch-action: manipulation;
}
.mat-pick:active {
    background: #eef2ff;
}
.mat-pick.qty-target {
    outline: 2px solid #4338ca;
    background: #eef2ff;
}
input#input.qty-mode {
    background: #eef2ff;
    border-color: #4338ca;
}
.qty-bar {
    margin-bottom: 10px;
}
.qty-title {
    font-size: 14px;
    font-weight: 700;
    color: #111;
    text-align: center;
    margin-bottom: 8px;
    word-break: break-word;
}
.qty-bar .comment-textarea {
    min-height: 48px;
    margin-bottom: 8px;
}
.qty-actions {
    display: flex;
    gap: 8px;
}
.qty-btn {
    flex: 1;
    border: 1px solid #222;
    background: #fff;
    color: #222;
    font-weight: 700;
    font-size: 14px;
    border-radius: 8px;
    padding: 12px 0;
    touch-action: manipulation;
    user-select: none;
}
.qty-btn:active {
    transform: scale(.97);
}
.qty-btn.qty-comment {
    background: #fff;
    border-color: #222;
    color: #222;
}
.qty-btn.qty-cancel {
    flex: 0 0 52px;
    background: #fff;
    border-color: #dc2626;
    color: #dc2626;
}
.qty-btn.qty-ok {
    background: #f1f5f9;
    border-color: #222;
    color: #222;
}
#pm-qty-title {
    display: none;
}
.pm-presets {
    display: flex;
    flex-wrap: nowrap;
    gap: 4px;
    margin-bottom: 10px;
}
.pm-preset {
    flex: 1 1 0;
    min-width: 0;
    font-size: 12px;
    line-height: 1.1;
    padding: 2px;
    aspect-ratio: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-word;
    overflow: hidden;
}
.pm-qty-display {
    white-space: nowrap;
    overflow: hidden;
}
.pm-preset.active {
    background: #e5e7eb;
    border-color: #222;
}
.waitlist-qty {
    font-weight: 800;
    font-size: 20px;
    color: #111;
    margin-left: 12px;
    padding-left: 12px;
    border-left: 2px solid #d1d5db;
    white-space: nowrap;
}
.waitlist-divider {
    height: 1px;
    background: #e5e7eb;
    margin-top: 14px;
}
/* ==================== ОБРАНЕ: БЛОК ПЕРЕДМОНТАЖІВ АРТИКУЛУ ==================== */
.pm-group-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}
.pm-group-article {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    font-size: 22px;
    font-weight: 800;
    color: #111;
    margin-bottom: 10px;
}
.wl-sort-row {
    display: flex;
    gap: 6px;
    margin: 0 0 10px;
}
.wl-sort-btn {
    flex: 1 1 0;
    min-width: 0;
    border: 1px solid #c7d2fe;
    background: #fff;
    color: #4338ca;
    border-radius: 10px;
    padding: 7px 4px;
    font-size: 13px;
    font-weight: 800;
    line-height: 1.15;
    touch-action: manipulation;
}
.wl-sort-btn.active {
    background: #4338ca;
    border-color: #4338ca;
    color: #fff;
}
.wl-sort-empty {
    padding: 10px 2px;
    color: #9ca3af;
    font-size: 14px;
}
.pm-group-clear-btn {
    border: none;
    background: #fff7e0;
    color: #b45309;
    font-weight: 700;
    font-size: 14px;
    border-radius: 10px;
    padding: 9px 14px;
    cursor: pointer;
}
.pm-group-clear-btn:active {
    background: #fdeeca;
}
/* Гліф: синя смужка зліва на рамці обраного артикулу */
.pm-group-article-frame.art-r-fav {
    border-left: 4px solid #003366;
    padding-left: 11px;
}
.pm-group-article-frame {
    display: inline-flex;
    align-items: baseline;
    gap: 2px;
    white-space: nowrap;
    border: 1px solid #e5e7eb;
    background: #f9fafb;
    border-radius: 14px;
    padding: 8px 14px;
}
.pm-group-item {
    padding: 10px 12px;
    border-radius: 12px;
    cursor: pointer;
}
.pm-group-item.qty-target {
    outline: 2px solid #4338ca;
    background: #eef2ff;
}
.pm-group-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
}
.waitlist-qty-right,
.pm-group-right .waitlist-qty {
    margin-left: 0;
    padding-left: 0;
    border-left: none;
}
.pm-group-addr {
    font-size: 14px;
    font-weight: 700;
    color: #059669;
    white-space: nowrap;
}
.pm-group-kind {
    margin-left: 8px;
    font-size: 13px;
    font-weight: 700;
    color: #6b7280;
}
.pm-btn-st { display:inline-block; margin-right:6px; vertical-align:middle; text-align:left; }
.pm-btn-st .station-list-readable { display:inline-flex; }
body.interface-classic .pm-btn-st .station-list-classic { display:inline; }
.pm-group-chips {
    display: inline-flex;
    margin-left: 8px;
    vertical-align: middle;
}
.pm-group-chips .station-list-readable {
    justify-content: flex-start;
}
.pm-group-stations-small {
    margin-left: 0;
    margin-top: 4px;
}
.pm-group-stations {
    margin-top: 8px;
    font-size: 15px;
}
.result-card.qty-target,
.wire-row.qty-target {
    outline: 2px solid #4338ca;
    background: #eef2ff;
}
.pm-group-name {
    font-size: 20px;
    font-weight: 800;
    color: #111;
    word-break: break-word;
}
.pm-group-sep {
    margin-top: 6px;
    border-top: 1px solid #ECECEC;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
}
/* ==================== ПЕРЕДМОНТАЖ: КІЛЬКІСТЬ ==================== */
.premontage-item-btn.qty-target {
    outline: 2px solid #4338ca;
    background: #eef2ff;
}
.pm-qty-badge {
    margin-left: 8px;
    padding-left: 8px;
    border-left: 2px solid #d1d5db;
    font-weight: 800;
    color: #4338ca;
    white-space: nowrap;
}
.pm-qty-panel {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 60;
    background: #fff;
    border-top: 1px solid #e5e7eb;
    padding: 12px;
    padding-bottom: calc(16px + env(safe-area-inset-bottom));
    box-shadow: 0 -4px 18px rgba(0,0,0,0.10);
}
.pm-qty-display {
    height: 52px;
    line-height: 50px;
    margin-bottom: 10px;
    border: 1px solid #4338ca;
    border-radius: 14px;
    background: #eef2ff;
    text-align: center;
    font-size: 22px;
    font-weight: 800;
    color: #111;
}
.pm-qty-display:empty::before {
    content: 'Кількість';
    color: #9ca3af;
    font-weight: 500;
}
.pm-qty-panel .qty-actions {
    margin-bottom: 10px;
}
/* ==================== HIGHLIGHT ==================== */
mark.hl {
    background: #fde047;
    color: #111;
    border-radius: 3px;
    padding: 0 2px;
    font-weight: inherit;
}
/* ==================== KEYBOARDS ==================== */
.kb-container {
    position: relative;
    flex-shrink: 0;
    background: #fff;
    border-top: 1px solid #e5e7eb;
    padding: 12px;
    padding-bottom: calc(12px + env(safe-area-inset-bottom));
}
.kb-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}
.filter-menu {
    position: absolute;
    left: 12px;
    right: 12px;
    top: 12px;
    bottom: calc(12px + env(safe-area-inset-bottom));
    z-index: 45;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(4, minmax(0, 1fr));
    gap: 10px;
    padding: 0;
    background: transparent;
}
.filter-option {
    min-width: 0;
    min-height: 0;
    height: 100%;
    padding: 4px 6px;
    border: 1px solid #222;
    border-radius: 8px;
    background: #fff;
    color: #000;
    font: 600 14px -apple-system, Arial, sans-serif;
    text-align: center;
    cursor: pointer;
    touch-action: manipulation;
}
.filter-option.active {
    border-color: #9ca3af;
    background: #e5e7eb;
    color: #000;
}
.filter-menu:not(.filter-options-open) .filter-choice {
    display: none;
}
.filter-menu:not(.interface-options-open) .interface-choice {
    display: none;
}
.filter-menu.filter-options-open .filter-menu-heading,
.filter-menu.interface-options-open .filter-menu-heading {
    display: none;
}
.filter-menu-heading {
    background: #f1f5f9;
    color: #000;
}
.filter-empty {
    border: 0;
    background: transparent;
    pointer-events: none;
}
.filter-panel-open #kb1 {
    visibility: hidden;
}
.hidden {
    display: none !important;
}
.btn {
    background: #fff;
    border: 1px solid #222;
    border-radius: 8px;
    color: #222;
    font-size: 18px;
    font-weight: 600;
    padding: 15px 0;
    text-align: center;
    touch-action: manipulation;
    user-select: none;
}
.btn:active {
    background: #F7F7F7;
    transform: scale(.96);
}
.btn-special {
    background: #f1f5f9;
}
.btn-version {
    background: #f1f5f9;
    color: #000;
    font-size: 13px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    user-select: none;
    cursor: pointer;
}
/* ==================== TABLE PAGES ==================== */
.table-page {
    background: #fff;
}
.table-header {
    padding: 16px;
    padding-top: calc(16px + env(safe-area-inset-top));
    border-bottom: 1px solid #e5e7eb;
    flex-shrink: 0;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
}
.table-title {
    font-weight: 700;
    font-size: 16px;
    color: #111;
}
.table-updated {
    font-size: 11px;
    color: #9ca3af;
}
.table-scroll {
    flex: 1;
    overflow: auto;
    -webkit-overflow-scrolling: touch;
}
table {
    border-collapse: collapse;
    font-size: 13px;
    min-width: 100%;
}
th {
    background: #f1f5f9;
    border: 1px solid #e2e8f0;
    padding: 12px 8px;
    text-align: left;
    font-weight: 700;
    color: #333;
}
td {
    border: 1px solid #e2e8f0;
    padding: 8px;
    white-space: nowrap;
    color: #444;
}
tr:nth-child(even) td {
    background: #f9fafb;
}

/* Instant launch surface: visible immediately while the full app initializes */
#instant-start {
    position: fixed; inset: 0; z-index: 99999;
    display: flex; flex-direction: column; background: #fff; color: #111;
    padding: 0 16px calc(10px + env(safe-area-inset-bottom));
    font-family: -apple-system, Arial, sans-serif;
}
#instant-start .instant-head { padding-top: calc(30px + env(safe-area-inset-top)); padding-bottom: 8px; }
#instant-start .instant-input { height: 60px; border: 1px solid #e5e7eb; border-radius: 14px; background: #f9fafb; display:flex; align-items:center; justify-content:center; font-size:22px; color:#6b7280; }
#instant-start .instant-spacer { flex: 1; min-height: 12px; }
#instant-start .instant-kb { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
#instant-start .instant-key { height: clamp(48px, 8.2vh, 68px); border:0; border-radius:14px; background:#f3f4f6; color:#111; font-size:24px; font-weight:500; }
#instant-start .instant-key.dim { color:#6b7280; font-size:18px; }
#instant-start .instant-note { text-align:center; font-size:11px; color:#9ca3af; padding-top:8px; }
@media (prefers-reduced-motion: no-preference) { #instant-start { animation: instantFade 0.12s ease-out; } }
@keyframes instantFade { from { opacity:.98; } to { opacity:1; } }

/* ==================== РЕЖИМИ: ПУБЛІЧНИЙ / АДМІНІСТРАТОР ==================== */
/* Публічний режим: лише пошук матеріалів. Усе інше приховано. */
body.mode-public #page-waitlist,
body.mode-public #page-articles {
    visibility: hidden;
}
body.mode-public #result .select-btn,
body.mode-public #result .pm-qty-badge,
body.mode-public #filter-menu [data-interface-expand],
body.mode-public #filter-menu .interface-choice,
body.mode-public #qty-bar,
body.mode-public #pm-qty-panel {
    display: none !important;
}
body.mode-public .mat-pick {
    pointer-events: none;
}
body.mode-public #result .art-r.art-r-fav {
    border-left: 1px solid #e5e7eb;
    padding-left: 14px;
}
.pw-dialog {
    position: fixed;
    inset: 0;
    z-index: 100000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(0,0,0,0.45);
}
.pw-box {
    width: 100%;
    max-width: 340px;
    background: #fff;
    border-radius: 18px;
    padding: 20px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.25);
}
.pw-title {
    font-size: 16px;
    font-weight: 800;
    color: #111;
    text-align: center;
    margin-bottom: 14px;
}
.pw-input {
    width: 100%;
    height: 52px;
    padding: 0 16px;
    font-size: 20px;
    text-align: center;
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    background: #f9fafb;
    color: #111;
    outline: none;
    -webkit-user-select: text;
    user-select: text;
}
.pw-error {
    min-height: 20px;
    margin: 8px 0 6px;
    font-size: 14px;
    font-weight: 700;
    color: #dc2626;
    text-align: center;
}
.pw-actions {
    display: flex;
    gap: 8px;
}
.access-toast {
    position: fixed;
    left: 50%;
    bottom: calc(90px + env(safe-area-inset-bottom));
    transform: translateX(-50%);
    z-index: 100001;
    padding: 10px 18px;
    border-radius: 12px;
    background: rgba(17,24,39,0.92);
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    pointer-events: none;
    white-space: nowrap;
}



  /* Усі стилі обмежені блоком #norma — не зачеплять решту вашого сайту */
  #norma{--bg:#fff;--card:#f6f7f9;--text:#1c2024;--muted:#6b7280;--line:#d9dde3;--accent:#2563eb;--good:#15803d;--bad:#b91c1c;
    font:15px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--text);background:var(--bg);max-width:560px;margin:0 auto;padding:6px 6px 90px;box-sizing:border-box}
  #norma *{box-sizing:border-box}
  #norma h2{margin:4px 0 8px;font-size:1.1rem}
  #norma .card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px;margin-bottom:8px}
  #norma .grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}
  #norma label{display:block;font-size:.7rem;color:var(--muted);margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #norma input{width:100%;min-width:0;padding:8px 6px;min-height:40px;font:inherit;font-size:16px;color:var(--text);background:var(--bg);border:1px solid var(--line);border-radius:8px}
  #norma input:focus{outline:2px solid var(--accent);outline-offset:-1px}
  #norma table,#norma tbody{display:block;width:100%}
  #norma thead{display:none}
  #norma button{font:inherit;cursor:pointer;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--text);padding:6px 10px;min-height:38px}
  #norma button:hover{border-color:var(--accent)}
  #norma button.x{padding:0;width:32px;min-height:40px;color:var(--muted);font-size:1rem}
  /* рядок роботи: артикул | назва | норма | к-сть | ✕ — в один ряд */
  #norma tr.item{display:grid;grid-template-columns:78px minmax(0,1fr) 58px 56px 32px;gap:4px;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:5px;margin-bottom:5px}
  #norma tr.item td{display:block;padding:0;min-width:0}
  #norma tr.item td.art{grid-column:2;grid-row:1}
  #norma tr.item td.name{grid-column:1;grid-row:1}
  #norma tr.item td.f1{grid-column:3;grid-row:1}
  #norma tr.item td.f2{grid-column:4;grid-row:1}
  #norma tr.item td.del{grid-column:5;grid-row:1}
  #norma tr.item td.sg{grid-column:1 / 6;grid-row:2}
  #norma tr.item td.calc{grid-column:1 / 6;grid-row:3;font-size:.75rem;color:var(--muted);font-variant-numeric:tabular-nums}
  #norma tr.item td.calc:has(.calc-line:empty),#norma tr.item td.sg:has(.sugg:empty){display:none}
  #norma .calc-line{display:flex;gap:12px}
  /* непродуктивний час: поле + ✕ в один ряд */
  #norma tr.dn{grid-template-columns:minmax(0,1fr) 32px}
  #norma tr.dn td.f1{grid-column:1}
  #norma tr.dn td.del{grid-column:2}
  #norma .dgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}
  #norma #n-down{display:contents}
  #norma .dhead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px}
  #norma .dhead label{margin:0}
  #norma .dhead button{min-height:30px;width:40px;padding:0}
  #norma .sugg{display:flex;flex-wrap:wrap;gap:4px;margin-top:2px;max-height:96px;overflow-y:auto}
  #norma .sugg .cap{flex-basis:100%;font-size:.7rem;color:var(--muted)}
  #norma .chip{display:inline-flex;align-items:center;gap:6px;max-width:100%;border:1px solid var(--accent);color:var(--accent);background:var(--bg);border-radius:999px;padding:4px 4px 4px 10px;font-size:.85rem;cursor:pointer;user-select:none}
  #norma .chip .t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #norma .chip .d{color:var(--muted);padding:0 6px}
  #norma .row-actions{display:flex;gap:6px;margin-top:4px}
  #norma .row-actions button{flex:1}
  #norma .result{display:grid;grid-template-columns:1fr;gap:6px}
  #norma .stat{background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:4px 8px}
  #norma .stat .v{font-size:1.3rem;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.2}
  #norma .stat .l{font-size:.7rem;color:var(--muted)}
  #norma .good{color:var(--good)} #norma .bad{color:var(--bad)}
  #norma .hint{font-size:.72rem;color:var(--muted);margin:6px 0 0}
  #norma .sticky{position:fixed;left:0;right:0;bottom:0;z-index:10;background:var(--card);border-top:1px solid var(--line);padding:6px 8px calc(6px + env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr 1fr;gap:6px}
  #norma .sticky .stat{display:flex;align-items:baseline;justify-content:space-between;gap:6px}
  #norma .sticky .stat .v{font-size:1.25rem;order:2}
  #norma .sticky .stat .l{order:1}

/* Білий інтерфейс у стилі основної сторінки пошуку */
#norma {
  --bg:#fff; --card:#fff; --text:#111; --muted:#6b7280; --line:#e5e7eb;
  --accent:#222; --good:#15803d; --bad:#b91c1c;
  width:100%; max-width:560px; margin:0 auto; padding:8px 12px 180px;
  background:#fff; color:#111; color-scheme:light;
  font-family:-apple-system,Arial,sans-serif; font-size:15px;
}
#norma h2 { margin:0 0 12px; padding:0; color:#111; font-size:18px; font-weight:600; text-align:center; }
#norma .card { padding:14px; margin:0 0 12px; border:0; border-radius:22px; background:#fff; box-shadow:0 2px 14px rgba(0,0,0,.08); }
#norma .grid { gap:8px; }
#norma label { color:#6b7280; font-size:12px; font-weight:500; }
#norma input { min-height:48px; padding:10px 8px; border:1px solid #e5e7eb; border-radius:12px; background:#f9fafb; color:#111; font-size:16px; text-align:center; color-scheme:light; }
#norma input:focus { outline:2px solid #9ca3af; outline-offset:0; background:#fff; }
#norma tr.item { grid-template-columns:minmax(0,1fr) 78px 58px 56px 32px; gap:5px; padding:8px 0; margin:0 0 7px; border:0; border-bottom:1px solid #e5e7eb; border-radius:0; background:#fff; }
#norma tr.item td.name { grid-column:1; grid-row:1; }
#norma tr.item td.art { grid-column:2; grid-row:1; }
#norma tr.item td.f1 { grid-column:3; grid-row:1; }
#norma tr.item td.f2 { grid-column:4; grid-row:1; }
#norma tr.item td.del { grid-column:5; grid-row:1; }
#norma tr.item td.sg, #norma tr.item td.calc { grid-column:1 / 6; }
#norma button { min-height:44px; border:1px solid #222; border-radius:8px; background:#fff; color:#111; font-size:14px; font-weight:600; }
#norma button:active { background:#f1f5f9; transform:scale(.97); }
#norma button.x { width:32px; min-height:44px; padding:0; border-color:#e5e7eb; background:#f1f5f9; }
#norma .chip { border:1px solid #222; background:#fff; color:#111; }
#norma .dgrid { gap:6px; }
#norma .dgrid input { min-width:0; }
#norma .row-actions { gap:8px; margin-top:10px; }
#norma .row-actions button { flex:1; }
#norma .stat { border:1px solid #e5e7eb; border-radius:14px; background:#f9fafb; }
#norma .stat .v { color:#111; }
#norma .good { color:#15803d !important; }
#norma .bad { color:#b91c1c !important; }
#norma .sticky { z-index:30; padding:8px 12px calc(8px + env(safe-area-inset-bottom)); border-top:1px solid #e5e7eb; background:#fff; box-shadow:0 -4px 14px rgba(0,0,0,.04); }
#norma .sticky .stat { min-height:52px; padding:7px 10px; border-radius:14px; background:#f9fafb; }
#norma .sticky .stat .v { font-size:20px; }
@media (max-width:390px) {
  #norma { padding-left:12px; padding-right:12px; }
  #norma tr.item { grid-template-columns:minmax(0,1fr) 70px 52px 50px 30px; gap:3px; }
  #norma input { padding-left:4px; padding-right:4px; }
}

#norma .chip.on { background:#222; color:#fff; }

/* нижня панель: 4 показники в один ряд */
#norma .sticky { grid-template-columns:repeat(4,minmax(0,1fr)); gap:5px; padding:6px 8px calc(6px + env(safe-area-inset-bottom)); }
#norma .sticky .stat { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1px; min-height:50px; padding:5px 2px; text-align:center; }
#norma .sticky .stat .l { order:1; font-size:10px; line-height:1.1; }
#norma .sticky .stat .v { order:2; font-size:17px; line-height:1.15; }


/* без обрізання: назва у верхньому рядку, під нею артикул / норма / кількість */
#norma label { white-space:normal; overflow:visible; text-overflow:clip; line-height:1.2; }
#norma input[type=time] { min-width:0; -webkit-appearance:none; appearance:none; }
#norma tr.item { grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; }
#norma tr.item td.name { grid-column:1 / 3; grid-row:1; }
#norma tr.item td.del { grid-column:3; grid-row:1; justify-self:end; }
#norma tr.item td.art { grid-column:1; grid-row:2; }
#norma tr.item td.f1 { grid-column:2; grid-row:2; }
#norma tr.item td.f2 { grid-column:3; grid-row:2; }
#norma tr.item td.sg { grid-column:1 / 4; grid-row:3; }
#norma tr.item td.calc { grid-column:1 / 4; grid-row:4; }
#norma tr.item td[data-lab]::before { content:attr(data-lab); display:block; margin-bottom:2px; font-size:11px; line-height:1.2; color:#6b7280; }
#norma tr.item input { padding-left:6px; padding-right:6px; }
#norma .dgrid input { padding-left:2px; padding-right:2px; }
#norma .chip .t { white-space:normal; overflow:visible; text-overflow:clip; word-break:break-word; }
#norma .sticky .stat .l { white-space:normal; overflow:visible; word-break:break-word; }

/* один рядок на телефонах від ~6.4": назва | артикул | норма | шт | ✕ (ширина екрана ≈ 390–412 px) */
#norma { padding-left:6px; padding-right:6px; }
#norma .card { padding:10px 8px; }
#norma tr.item, #norma .rowhead { grid-template-columns:minmax(0,1fr) 86px 60px 48px 30px; gap:4px; }
#norma tr.item { padding:6px 0; margin-bottom:0; }
#norma tr.item td.name { grid-column:1; grid-row:1; }
#norma tr.item td.art { grid-column:2; grid-row:1; }
#norma tr.item td.f1 { grid-column:3; grid-row:1; }
#norma tr.item td.f2 { grid-column:4; grid-row:1; }
#norma tr.item td.del { grid-column:5; grid-row:1; justify-self:stretch; }
#norma tr.item td.sg { grid-column:1 / 6; grid-row:2; }
#norma tr.item td.calc { grid-column:1 / 6; grid-row:3; }
#norma tr.item td[data-lab]::before { display:none; }
#norma tr.item input { padding-left:3px; padding-right:3px; }
#norma tr.item td.name input { text-align:left; padding-left:8px; }
#norma button.x { width:30px; }
#norma .rowhead { display:grid; margin-bottom:2px; font-size:11px; line-height:1.2; color:#6b7280; text-align:center; }
#norma .rowhead span:first-child { text-align:left; padding-left:8px; }
#norma input.inv { border-color:#b91c1c; background:#fef2f2; }

/* прибрано зайві розділові лінії */
#norma tr.item { border:0; padding:3px 0; margin:0; }
#norma .stat, #norma .sticky .stat { border:0; }
#norma .sticky { border-top:0; }
#norma tr.item td.f2 input { background:transparent; border:1px solid #9ca3af; }

/* налаштування зміни — згорнуті й малопомітні; непродуктивний час і очищення — унизу */
#norma { padding-bottom:230px; }
#norma .cfg { margin:0 0 8px; }
#norma .cfg summary { list-style:none; cursor:pointer; text-align:center; font-size:12px; color:#9ca3af; padding:2px 0; }
#norma .cfg summary::-webkit-details-marker { display:none; }
#norma .cfg[open] summary { margin-bottom:6px; }
#norma .cfg input { min-height:38px; background:#fff; }
#norma .sticky { display:flex; flex-direction:column; gap:4px; }
#norma .sticky .stats { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:5px; }
#norma .sticky .stat { min-height:44px; padding:3px 2px; }
#norma .dcap { font-size:10px; line-height:1; color:#6b7280; }
#norma .sticky .dgrid input { min-height:38px; padding:4px 2px; }
#norma .sticky .row-actions { margin-top:0; gap:6px; }
#norma .sticky .row-actions button { min-height:36px; font-size:13px; }

/* кнопки-вкладки «Зміна» і «Простої» + розкривні панелі */
#norma { padding-bottom:130px; }
#norma .tabs { display:grid; grid-template-columns:1.6fr 1fr; gap:8px; margin:0 0 8px; }
#norma .tab { display:flex; flex-direction:column; align-items:flex-start; gap:1px; min-height:46px; padding:6px 10px; border:1px solid #222; border-radius:12px; background:#fff; color:#111; text-align:left; }
#norma .tab .tn { font-size:14px; font-weight:700; }
#norma .tab .tv { font-size:12px; font-weight:500; color:#6b7280; white-space:normal; }
#norma .tab.on { background:#222; color:#fff; }
#norma .tab.on .tv { color:#d1d5db; }
#norma .panel { margin:0 0 8px; padding:8px; border-radius:12px; background:#f3f4f6; }
#norma .panel input { min-height:42px; background:#fff; }

/* «Зміна» — помітна кнопка-рядок; «Простої» — клітинки зверху */
#norma .cfg { margin:0 0 8px; }
#norma .cfg summary { list-style:none; cursor:pointer; text-align:center; font-size:13px; font-weight:600; color:#1e3a8a; background:#eef2ff; border:1px solid #c7d2fe; border-radius:12px; padding:10px 8px; }
#norma .cfg summary::-webkit-details-marker { display:none; }
#norma .cfg summary:active { background:#e0e7ff; }
#norma .cfg[open] summary { margin-bottom:8px; }
#norma .cfg input { min-height:42px; background:#fff; }
#norma .down { margin:0 0 10px; }
#norma .down label { margin-bottom:3px; }
#norma .down .dgrid input { min-height:42px; padding:4px 2px; }
#norma .down { margin:0 0 14px; padding-bottom:14px; border-bottom:1px solid #eceef1; }
#norma [hidden] { display:none !important; }

/* «Зміна»: у згорнутому вигляді — просто текст зі стрілкою; у розгорнутому — один підсвічений блок */
#norma .cfg { margin:0 0 8px; border-radius:14px; }
#norma .cfg summary { background:none; border:0; border-radius:0; padding:4px 8px; font-size:13px; font-weight:500; color:#6b7280; }
#norma .cfg summary:active { background:none; }
#norma .cfg[open] { background:#eef2ff; padding:6px 8px 8px; }
#norma .cfg[open] summary { margin-bottom:6px; color:#1e3a8a; font-weight:600; }

/* Рекомендації: рядки як у таблиці, заливка як у налаштуваннях зміни */
#norma tr.item .sugg:not(:empty) { display:flex; flex-direction:column; flex-wrap:nowrap; gap:4px; max-height:220px; padding:6px; background:#eef2ff; border-radius:12px; }
#norma tr.item .sugg .chip { display:grid; grid-template-columns:minmax(0,1fr) 86px 60px 30px; gap:4px; width:100%; min-height:38px; padding:4px 0; border:0; border-radius:8px; background:#eef2ff; color:#111; font-size:14px; }
#norma tr.item .sugg .chip .t { min-width:0; padding-left:8px; overflow-wrap:anywhere; }
#norma tr.item .sugg .chip .sa, #norma tr.item .sugg .chip .sn { text-align:center; font-variant-numeric:tabular-nums; }
#norma tr.item .sugg .chip .d { text-align:center; padding:6px 0; }
#norma tr.item .sugg .chip:active { background:#e0e7ff; }

/* ==================== ПРОДУКТИВНІСТЬ (калькулятор норми) ==================== */
/* ==================== ТЕСТУВАННЯ ==================== */
#tests-overlay { position:fixed; inset:0; z-index:9000; display:none; overflow-y:auto; -webkit-overflow-scrolling:touch; overscroll-behavior:contain; touch-action:pan-y; background:#fff; color:#111; }
#tests-overlay.open { display:flex; flex-direction:column; overflow:hidden; }
#tests-overlay .ts-bar { flex-shrink:0; }
#tests-overlay #tests-body { flex:1; min-height:0; width:100%; overflow-y:auto; touch-action:pan-y; padding-bottom:12px; }
#tests-footer { flex-shrink:0; }
#tests-status { display:flex; gap:8px; padding:8px 12px; }
#tests-status[hidden] { display:none; }
#tests-status button { flex:1; }
#tests-overlay .ts-bar { position:sticky; top:0; z-index:40; background:#fff; padding:calc(8px + env(safe-area-inset-top)) 12px 8px; display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
#tests-overlay .ts-bar button { min-height:40px; padding:6px 8px; border:1px solid #222; border-radius:10px; background:#fff; color:#111; font-size:13px; font-weight:600; }
#tests-overlay .ts-bar button:active { background:#f1f5f9; }
#tests-overlay .ts-bar button.on { background:#111; color:#fff; }
#tests-overlay .ts-bar .ts-sp { flex:1; }
#tests-overlay { overflow-x:hidden; }
#tests-stat { position:sticky; bottom:0; z-index:40; display:flex; justify-content:center; gap:16px; padding:10px 12px calc(10px + env(safe-area-inset-bottom)); background:#fff; border-top:1px solid #e5e7eb; font-size:15px; font-weight:700; }
#tests-stat .g { color:#166534; }
#tests-stat .b { color:#b91c1c; }
html.theme-dark #tests-stat { background:#121316; border-top-color:#2f333b; }
html.theme-dark #tests-stat .g { color:#86efac; }
html.theme-dark #tests-stat .b { color:#fca5a5; }
#tests-body { padding:4px 12px calc(40px + env(safe-area-inset-bottom)); max-width:720px; margin:0 auto; }
#tests-overlay .ts-chips { display:flex; gap:6px; overflow-x:auto; padding:2px 0 10px; -webkit-overflow-scrolling:touch; touch-action:pan-x; }
#tests-overlay .ts-chip { flex:0 0 auto; min-height:36px; padding:4px 12px; border:1px solid #cbd5e1; border-radius:18px; background:#fff; color:#111; font-size:13px; font-weight:600; white-space:nowrap; }
#tests-overlay .ts-chip.on { background:#111; color:#fff; border-color:#111; }
html.theme-dark #tests-overlay .ts-chip { background:#1a1c21; color:#e8eaed; border-color:#3a3f48; }
html.theme-dark #tests-overlay .ts-chip.on { background:#e8eaed; color:#121316; border-color:#e8eaed; }
#tests-overlay .tq { will-change:transform; border:1px solid #e5e7eb; border-radius:14px; padding:12px; margin-bottom:12px; background:#fafafa; }
#tests-overlay .tq-sec { font-size:12px; color:#6b7280; margin-bottom:4px; }
#tests-overlay .tq-q { font-size:17px; font-weight:700; line-height:1.3; margin-bottom:10px; }
#tests-overlay .tq-a { display:block; width:100%; text-align:left; margin:0 0 8px; padding:11px 12px; border:1px solid #d1d5db; border-radius:12px; background:#fff; color:#111; font-size:16px; line-height:1.3; white-space:normal; word-break:break-word; }
#tests-overlay .tq-a:active { background:#eef2ff; }
#tests-overlay .tq-a.ok { background:#dcfce7; border-color:#16a34a; }
#tests-overlay .tq-a.bad { background:#fee2e2; border-color:#dc2626; }
#tests-overlay .tq-a small { display:block; margin-top:3px; font-size:13px; font-weight:600; color:#166534; }
#tests-overlay .tq-fb { font-size:15px; font-weight:700; line-height:1.35; padding:2px 2px 0; }
#tests-overlay .tq-fb.ok { color:#166534; }
#tests-overlay .tq-fb.bad { color:#b91c1c; }
#tests-overlay .tq-fb.none { color:#92400e; }
#tests-overlay .ts-nav { display:flex; align-items:center; gap:8px; margin:6px 0 12px; }
#tests-overlay .ts-nav button { flex:1; min-height:44px; border:1px solid #222; border-radius:10px; background:#fff; color:#111; font-size:16px; font-weight:700; }
#tests-overlay .ts-nav span { min-width:70px; text-align:center; font-weight:700; }
#tests-overlay .ts-msg { text-align:center; padding:40px 10px; color:#9ca3af; }
html.theme-dark #tests-overlay { background:#121316; color:#e8eaed; }
html.theme-dark #tests-overlay .ts-bar { background:#121316; }
html.theme-dark #tests-overlay .ts-bar button, html.theme-dark #tests-overlay .ts-nav button { background:#1a1c21; color:#e8eaed; border-color:#5b6270; }
html.theme-dark #tests-overlay .ts-bar button.on { background:#e8eaed; color:#121316; }
html.theme-dark #tests-overlay .tq { background:#1a1c21; border-color:#2f333b; }
html.theme-dark #tests-overlay .tq-sec { color:#9aa3b2; }
html.theme-dark #tests-overlay .tq-a { background:#22252b; color:#e8eaed; border-color:#3a3f48; }
html.theme-dark #tests-overlay .tq-a.ok { background:#14391f; border-color:#22c55e; }
html.theme-dark #tests-overlay .tq-a.bad { background:#4a1d1d; border-color:#ef4444; }
html.theme-dark #tests-overlay .tq-a small { color:#86efac; }
html.theme-dark #tests-overlay .tq-fb.ok { color:#86efac; }
html.theme-dark #tests-overlay .tq-fb.bad { color:#fca5a5; }
html.theme-dark #tests-overlay .tq-fb.none { color:#fcd34d; }
#norma-overlay { position:fixed; inset:0; z-index:9000; display:none; overflow-y:auto; -webkit-overflow-scrolling:touch; overscroll-behavior:contain; touch-action:pan-y; background:#fff; color:#111; }
#norma-overlay.open { display:block; }
#norma-overlay, #norma-overlay * { -webkit-user-select:text; user-select:text; -webkit-touch-callout:default; }
#norma-overlay button, #norma-overlay summary, #norma-overlay .chip { -webkit-user-select:none; user-select:none; }
/* списки підказок: кожен рядок окремо, у стовпчик */
#norma .sugg { flex-direction:column; flex-wrap:nowrap; align-items:stretch; gap:4px; max-height:220px; }
#norma .sugg .chip { width:100%; justify-content:space-between; border-radius:12px; padding:9px 6px 9px 12px; font-size:15px; }
#norma .sugg .chip .t { white-space:normal; }
#norma-overlay .nrm-bar { position:sticky; top:0; z-index:40; background:#fff; padding:calc(8px + env(safe-area-inset-top)) 12px 4px; }
#norma-overlay .nrm-bar button { min-height:40px; padding:6px 14px; border:1px solid #222; border-radius:10px; background:#fff; color:#111; font-size:14px; font-weight:600; }
#norma-overlay .nrm-bar button:active { background:#f1f5f9; }
/* таблиці застосунку мають власні рамки на td — у калькуляторі їх не повинно бути (давали «квадратні поля» навколо круглих) */
#norma table, #norma tbody, #norma tr, #norma td, #norma th { border:0 !important; background:transparent; box-shadow:none; outline:0; }


/* ==================== ТЕМНА ТЕМА (генеровано) ==================== */
html.theme-dark,html.theme-dark body{background:#1a1c21}
html.theme-dark input#input{border:1px solid #2f333b;background:#1c1e23;color:#e8eaed}
html.theme-dark .result-card{background:#1a1c21}
html.theme-dark .result-material-badge{color:#e8eaed}
html.theme-dark .result-address-new{color:#34d399}
html.theme-dark body.interface-readable #result .result-address-new,html.theme-dark body.interface-readable #waitlist-result .result-address-new{color:#e8eaed;border:1px solid #2f333b;background:#1c1e23}
html.theme-dark .article-row{border-top:1px solid #2f333b}
html.theme-dark .article-number{color:#e8eaed}
html.theme-dark .article-stations{color:#e8eaed}
html.theme-dark .station-chip{border:1px solid #3a3f48;background:#24272d;color:#e8eaed}
html.theme-dark .art-r{border:1px solid #2f333b;background:#1c1e23}
html.theme-dark .art-r-base{color:#e8eaed}
html.theme-dark .art-r-stan{color:#9aa3b2}
html.theme-dark .wl-menu-btn{border:1px solid #2f333b;background:#1c1e23;color:#e8eaed}
html.theme-dark .wl-menu-btn.open{background:#262a4a;border-color:#4b5287;color:#a5b4fc}
html.theme-dark .wl-history{background:#1a1c21;border:1px solid #2f333b}
html.theme-dark .wl-history-title{color:#9aa3b2}
html.theme-dark .wl-history-row{border-top:1px solid #2a2d34;color:#e8eaed}
html.theme-dark .wl-history-time{color:#9aa3b2}
html.theme-dark .wl-history-empty{color:#7d8594}
html.theme-dark .waitlist-title{color:#e8eaed}
html.theme-dark .article-favorite-btn{border:1px solid #2f333b;background:#1c1e23;color:#7d8594}
html.theme-dark .article-favorite-btn.selected{background:#2a2418;border-color:#6b5a22}
html.theme-dark .waitlist-remove-btn{background:#3a3014;color:#fbbf24}
html.theme-dark .waitlist-remove-btn:active{background:#4a3b16}
html.theme-dark .comment-toggle-btn{background:#262a4a;color:#a5b4fc}
html.theme-dark .comment-toggle-btn:active{background:#30366a}
html.theme-dark .comment-textarea{border:1px solid #2f333b;color:#e8eaed;background:#1c1e23}
html.theme-dark .waitlist-comment-text{background:#24272d;color:#e8eaed}
html.theme-dark .premontage-nav-btn{background:#262a4a;color:#a5b4fc}
html.theme-dark .premontage-nav-btn:active{background:#30366a}
html.theme-dark .premontage-close-btn{background:#3a3014;color:#fbbf24}
html.theme-dark .premontage-close-btn:active{background:#4a3b16}
html.theme-dark .premontage-title{color:#e8eaed}
html.theme-dark .level-head{background:#121316}
html.theme-dark .level-head::before{background:#121316}
html.theme-dark .level-head-left{color:#e8eaed}
html.theme-dark .level-head-tail{color:#9aa3b2}
html.theme-dark .level-head-right{color:#e8eaed}
html.theme-dark .premontage-item-btn{border:1px solid #2f333b;background:#1c1e23;color:#e8eaed}
html.theme-dark .premontage-item-btn:active{background:#262a4a}
html.theme-dark .premontage-item-btn.favorite{background:#2a2418;border-color:#6b5a22}
html.theme-dark .wire-row{background:#1c1e23;border:1px solid #2f333b}
html.theme-dark .wire-name{color:#e8eaed}
html.theme-dark .wire-code{color:#9aa3b2}
html.theme-dark .list-station-box{border:1px solid #2f333b;background:#1a1c21}
html.theme-dark .list-station-box .wire-row{border-top:1px solid #2f333b}
html.theme-dark .list-group-head{border-top:1px solid #2f333b}
html.theme-dark .list-group-head[data-anav]:active{background:#262a4a}
html.theme-dark .lg-name{color:#a5b4fc}
html.theme-dark .lg-name:active{background:#262a4a}
html.theme-dark .lg-name.qty-target{background:#262a4a}
html.theme-dark .lg-arrow{color:#a5b4fc}
html.theme-dark .lg-arrow:active{background:#262a4a}
html.theme-dark .wire-location{color:#34d399}
html.theme-dark #pull-indicator{background:#1a1c21;color:#a5b4fc}
html.theme-dark #pull-indicator.ready{background:#262a4a}
html.theme-dark .mat-pick:active{background:#262a4a}
html.theme-dark .mat-pick.qty-target{background:#262a4a}
html.theme-dark input#input.qty-mode{background:#262a4a}
html.theme-dark .qty-title{color:#e8eaed}
html.theme-dark .qty-btn{border:1px solid #5b6270;background:#1a1c21;color:#e8eaed}
html.theme-dark .qty-btn.qty-comment{background:#1a1c21;border-color:#5b6270;color:#e8eaed}
html.theme-dark .qty-btn.qty-cancel{background:#1a1c21;color:#f87171}
html.theme-dark .qty-btn.qty-ok{background:#24272d;border-color:#5b6270;color:#e8eaed}
html.theme-dark .pm-preset.active{background:#2c3038;border-color:#5b6270}
html.theme-dark .waitlist-qty{color:#e8eaed;border-left:2px solid #3a3f48}
html.theme-dark .waitlist-divider{background:#2c3038}
html.theme-dark .pm-group-article{color:#e8eaed}
html.theme-dark .wl-sort-btn{border:1px solid #4b5287;background:#1a1c21;color:#a5b4fc}
html.theme-dark .wl-sort-empty{color:#7d8594}
html.theme-dark .pm-group-clear-btn{background:#3a3014;color:#fbbf24}
html.theme-dark .pm-group-clear-btn:active{background:#4a3b16}
html.theme-dark .pm-group-article-frame{border:1px solid #2f333b;background:#1c1e23}
html.theme-dark .pm-group-item.qty-target{background:#262a4a}
html.theme-dark .pm-group-addr{color:#34d399}
html.theme-dark .pm-group-kind{color:#9aa3b2}
html.theme-dark .result-card.qty-target,html.theme-dark .wire-row.qty-target{background:#262a4a}
html.theme-dark .pm-group-name{color:#e8eaed}
html.theme-dark .pm-group-sep{border-top:1px solid #2f333b}
html.theme-dark .premontage-item-btn.qty-target{background:#262a4a}
html.theme-dark .pm-qty-badge{border-left:2px solid #3a3f48;color:#a5b4fc}
html.theme-dark .pm-qty-panel{background:#1a1c21;border-top:1px solid #2f333b}
html.theme-dark .pm-qty-display{background:#262a4a;color:#e8eaed}
html.theme-dark .pm-qty-display:empty::before{color:#7d8594}
html.theme-dark .kb-container{background:#121316;border-top:1px solid #2f333b}
html.theme-dark .filter-option{border:1px solid #5b6270;background:#1a1c21;color:#e8eaed}
html.theme-dark .filter-option.active{background:#2c3038;color:#e8eaed}
html.theme-dark .filter-menu-heading{background:#24272d;color:#e8eaed}
html.theme-dark .btn{background:#1a1c21;border:1px solid #5b6270;color:#e8eaed}
html.theme-dark .btn:active{background:#24272d}
html.theme-dark .btn-special{background:#24272d}
html.theme-dark .btn-version{background:#24272d;color:#e8eaed}
html.theme-dark .table-page{background:#121316}
html.theme-dark .table-header{border-bottom:1px solid #2f333b}
html.theme-dark .table-title{color:#e8eaed}
html.theme-dark .table-updated{color:#7d8594}
html.theme-dark th{background:#24272d;border:1px solid #2f333b;color:#e8eaed}
html.theme-dark td{border:1px solid #2f333b;color:#e8eaed}
html.theme-dark tr:nth-child(even) td{background:#1c1e23}
html.theme-dark #instant-start{background:#121316;color:#e8eaed}
html.theme-dark #instant-start .instant-input{border:1px solid #2f333b;background:#1c1e23;color:#9aa3b2}
html.theme-dark #instant-start .instant-key{background:#24272d;color:#e8eaed}
html.theme-dark #instant-start .instant-key.dim{color:#9aa3b2}
html.theme-dark #instant-start .instant-note{color:#7d8594}
html.theme-dark body.mode-public #result .art-r.art-r-fav{border-left:1px solid #2f333b}
html.theme-dark .pw-box{background:#1a1c21}
html.theme-dark .pw-title{color:#e8eaed}
html.theme-dark .pw-input{border:1px solid #2f333b;background:#1c1e23;color:#e8eaed}
html.theme-dark .pw-error{color:#f87171}

html.theme-dark, html.theme-dark body { background:#121316; color-scheme: dark; }
html.theme-dark input, html.theme-dark textarea { color:#e8eaed; caret-color:#a5b4fc; }
html.theme-dark ::placeholder { color:#7d8594; }
html.theme-dark [style*="color:#aaa"], html.theme-dark [style*="color:#888"], html.theme-dark [style*="color:#9ca3af"] { color:#7d8594 !important; }
html.theme-dark [style*="color:#6b7280"] { color:#9aa3b2 !important; }
html.theme-dark [style*="color:#111"] { color:#e8eaed !important; }
html.theme-dark [style*="color:#4338ca"] { color:#a5b4fc !important; }
html.theme-dark [style*="background:#eef2ff"] { background:#262a4a !important; }
html.theme-dark [style*="background:#c7d2fe"] { background:#3f4684 !important; }
html.theme-dark [style*="background:#f3f4f6"], html.theme-dark [style*="background:#eceff4"] { background:#24272d !important; }
html.theme-dark [style*="background:#ffffff"] { background:#1c1e23 !important; }
html.theme-dark [style*="border-top:2px solid #e5e7eb"], html.theme-dark [style*="border:1px solid #c7d2fe"] { border-color:#3a3f48 !important; }
html.theme-dark [style*="#b6c0cf"] { border-color:#4a505c !important; }
html.theme-dark .wl-history, html.theme-dark .filter-menu { box-shadow:0 8px 28px rgba(0,0,0,0.6); }
html.theme-dark mark.hl { background:#fde047; color:#111; }
html.theme-dark .art-r.art-r-fav, html.theme-dark .pm-group-article-frame.art-r-fav { border-left:4px solid #93c5fd; }

/* темна тема калькулятора */
html.theme-dark #norma{background:#1a1c21;color:#e8eaed}
html.theme-dark #norma h2{color:#e8eaed}
html.theme-dark #norma .card{background:#1a1c21}
html.theme-dark #norma label{color:#9aa3b2}
html.theme-dark #norma input{border:1px solid #2f333b;background:#1c1e23;color:#e8eaed}
html.theme-dark #norma input:focus{outline:2px solid #5b6270;background:#1a1c21}
html.theme-dark #norma tr.item{border-bottom:1px solid #2f333b;background:#1a1c21}
html.theme-dark #norma button{border:1px solid #5b6270;background:#1a1c21;color:#e8eaed}
html.theme-dark #norma button:active{background:#24272d}
html.theme-dark #norma button.x{border-color:#2f333b;background:#24272d}
html.theme-dark #norma .chip{border:1px solid #5b6270;background:#1a1c21;color:#e8eaed}
html.theme-dark #norma .stat{border:1px solid #2f333b;background:#1c1e23}
html.theme-dark #norma .stat .v{color:#e8eaed}
html.theme-dark #norma .good{color:#4ade80 !important}
html.theme-dark #norma .bad{color:#f87171 !important}
html.theme-dark #norma .sticky{border-top:1px solid #2f333b;background:#1a1c21}
html.theme-dark #norma .sticky .stat{background:#1c1e23}
html.theme-dark #norma .chip.on{background:#e8eaed;color:#111}
html.theme-dark #norma tr.item td[data-lab]::before{color:#9aa3b2}
html.theme-dark #norma .rowhead{color:#9aa3b2}
html.theme-dark #norma input.inv{border-color:#f87171;background:#3a1a1a}
html.theme-dark #norma tr.item td.f2 input{border:1px solid #5b6270}
html.theme-dark #norma .cfg summary{color:#7d8594}
html.theme-dark #norma .cfg input{background:#1a1c21}
html.theme-dark #norma .dcap{color:#9aa3b2}
html.theme-dark #norma .tab{border:1px solid #5b6270;background:#1a1c21;color:#e8eaed}
html.theme-dark #norma .tab .tv{color:#9aa3b2}
html.theme-dark #norma .tab.on{background:#e8eaed;color:#111}
html.theme-dark #norma .tab.on .tv{color:#9aa3b2}
html.theme-dark #norma .panel{background:#24272d}
html.theme-dark #norma .panel input{background:#1a1c21}
html.theme-dark #norma .cfg summary{color:#a5b4fc;background:#262a4a;border:1px solid #4b5287}
html.theme-dark #norma .cfg summary:active{background:#30366a}
html.theme-dark #norma .cfg input{background:#1a1c21}
html.theme-dark #norma .down{border-bottom:1px solid #2c3038}
html.theme-dark #norma .cfg summary{color:#9aa3b2}
html.theme-dark #norma .cfg[open]{background:#262a4a}
html.theme-dark #norma .cfg[open] summary{color:#a5b4fc}
html.theme-dark #norma-overlay { background:#121316; color:#e8eaed; }
html.theme-dark #norma-overlay .nrm-bar { background:#121316; }
html.theme-dark #norma-overlay .nrm-bar button { background:#1a1c21; color:#e8eaed; border-color:#5b6270; }
html.theme-dark #norma { background:#121316; color:#e8eaed; color-scheme:dark; }
html.theme-dark #norma input { color-scheme:dark; }
html.theme-dark #norma .card { box-shadow:0 2px 14px rgba(0,0,0,.5); }
html.theme-dark #norma .sticky { box-shadow:0 -4px 14px rgba(0,0,0,.4); }
html.theme-dark #norma .cfg summary { background:none; border:0; color:#7d8594; }
html.theme-dark #norma .cfg summary:active { background:none; }
html.theme-dark #norma .cfg[open] { background:#262a4a; }
html.theme-dark #norma .cfg[open] summary { color:#a5b4fc; }

</style>
<style>
/* Кольори проводів: смужка на нижній рамці, без текстових кодів. */
.wire-color-field { display:inline-block; position:relative; padding:3px 6px 11px; border:1px solid #d1d5db; border-radius:9px; white-space:nowrap; }
/* Поза пошуком: ширина смужки дорівнює ширині номера, без адреси, кількості та станції. */
.wire-color-field.wire-inline-color { display:inline-block; position:relative; width:max-content; max-width:none; padding:0 0 8px; border:0; border-radius:0; white-space:nowrap; flex:none; vertical-align:middle; }
.wire-inline-color > .wire-color-band { height:7px; border-radius:0; }
.wire-color-band { position:absolute; left:0; right:0; bottom:0; height:7px; border-top:1px solid #9ca3af; border-bottom-left-radius:inherit; border-bottom-right-radius:inherit; background:var(--wire-colors); pointer-events:none; display:block; }
/* 157: кожен провід скрутки має окрему смужку під спільним номером. */
.wire-color-stack { display:block; position:static; width:auto; margin-top:1px; pointer-events:none; }
.wire-color-strip { display:block; width:100%; height:7px; border-top:1px solid #9ca3af; background:var(--wire-colors); }
.wire-color-field.wire-inline-color:has(> .wire-color-stack) { padding-bottom:0; }
#result .mat-pick.wire-color-field:has(> .wire-color-stack) { padding-bottom:0; }
#result .mat-pick.wire-color-field > .wire-color-stack { margin:4px -7px 0; }
#result .mat-pick.wire-color-field > .wire-color-stack > .wire-color-strip { height:5px; }
html.theme-dark .wire-color-field { border-color:#535965; }
/* Пошук: кольори лише на нижньому краї номера матеріалу.
   Кнопка залишається самостійним елементом, щоб зірочка та кількість не зміщувались. */
#result .mat-pick.wire-color-field {
    display:inline-block;
    position:relative;
    flex:0 0 auto;
    margin:0;
    padding:3px 7px 9px;
    border:1px solid #d1d5db;
    border-radius:9px;
    background:#fff;
    color:#111;
    line-height:1.1;
    white-space:nowrap;
    overflow:hidden;
    vertical-align:middle;
}
#result .mat-pick.wire-color-field > .wire-color-band {
    height:5px;
    bottom:0;
    left:0;
    right:0;
    border-radius:0;
    border-top:1px solid #9ca3af;
    pointer-events:none;
}
#result .mat-pick.wire-color-field > mark.hl {
    background:#fde047;
    color:#111;
    font-weight:inherit;
}
#result .mat-pick.wire-color-field:active,
#result .mat-pick.wire-color-field.qty-target { background:#eef2ff; }
html.theme-dark #result .mat-pick.wire-color-field {
    background:#1c1e23;
    color:#e8eaed;
    border-color:#535965;
}
html.theme-dark #result .mat-pick.wire-color-field:active,
html.theme-dark #result .mat-pick.wire-color-field.qty-target { background:#262a4a; }


/* Редактор матеріалів */
.mat-pick { -webkit-touch-callout:none; user-select:none; }
#gs-edit-modal {
    display:none; position:fixed; inset:0; z-index:100500; background:#0006;
    justify-content:center; align-items:center; padding:8px; box-sizing:border-box;
}
#gs-edit-modal[open] { display:flex; }
#gs-edit-modal { width:100%; height:100%; max-width:none; max-height:none; margin:0; border:0; overscroll-behavior:contain; }
#gs-edit-modal .gs-panel { overscroll-behavior:contain; }
#gs-edit-modal .gs-panel {
    width:min(100%,580px); max-height:94dvh; overflow-y:auto; overflow-x:hidden;
    background:#fff; color:#17191e; border-radius:16px; box-sizing:border-box; padding:12px;
}
#gs-edit-modal .gs-head {
    display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:start; gap:8px;
}
#gs-edit-modal .gs-title { font-size:clamp(18px,6vw,27px); font-weight:800; overflow-wrap:anywhere; }
#gs-edit-modal .gs-address-line { display:flex; gap:4px; align-items:center; }
#gs-edit-modal button, #gs-address-panel button:not(.btn) {
    min-height:40px; border:1px solid #d4dbe3; border-radius:10px; padding:5px 8px;
    background:#fff; color:#15171c; font:600 14px system-ui;
}
#gs-edit-modal button.gs-address-badge {
    border:1px solid #e5e7eb; border-radius:14px; padding:8px clamp(8px,3vw,14px);
    background:#f9fafb; color:#111; font-size:15px; font-weight:700;
}
#gs-edit-modal .gs-primary, #gs-address-panel .gs-primary { background:#1769d2; border-color:#1769d2; color:#fff; }
#gs-edit-modal .gs-status { margin:8px 0; font-size:14px; }
#gs-edit-modal .gs-status:empty { display:none; }
#gs-edit-modal .error, #gs-address-error { color:#b42318; font-size:14px; }
#gs-edit-modal .gs-article-card { border:1px solid #a8b8ce; border-radius:10px; overflow:hidden; margin:12px 0; }
#gs-edit-modal .gs-article-card h3 { background:#d6e4f7; margin:0; padding:7px 9px; font-size:15px; }
#gs-edit-modal .gs-entry {
    display:grid; grid-template-columns:clamp(49px,16vw,84px) minmax(0,1fr);
    align-items:center; gap:4px; padding:5px; border-top:1px solid #d8e1eb;
}
#gs-edit-modal .gs-station { text-align:center; font-size:10px; font-weight:700; }
#gs-edit-modal .gs-station input { display:block; }
#gs-edit-modal .gs-fields button { display:block; width:100%; min-width:0; min-height:38px; margin:0; padding:0; font-size:clamp(10px,3.5vw,14px); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
#gs-address-keyboard[hidden] { display:none; }
#gs-address-panel[open] { display:flex; flex-direction:column; gap:10px; }
#gs-address-panel .gs-address-card {
    width:min(calc(100% - 24px),580px); align-self:center; box-sizing:border-box;
    border:1px solid #d4dbe3; border-radius:14px; padding:12px; background:#fff;
}
html.theme-dark #gs-address-panel .gs-address-card { background:#17191e; border-color:#414852; }
#gs-address-panel #gs-address-keyboard { width:100%; box-sizing:border-box; }
#gs-address-panel:has(#gs-address-keyboard[hidden]) { padding-bottom:calc(12px + env(safe-area-inset-bottom)); }

#gs-address-panel .gs-address-slot[aria-pressed="true"] { border-color:#1769d2; outline:1px solid #1769d2; }
#gs-address-panel .gs-address-slot { font-size:19px; font-variant-numeric:tabular-nums; }
#gs-color-panel {
    position:fixed; inset:auto 0 0; margin:0 auto; width:min(100%,580px); max-height:80dvh;
    box-sizing:border-box; border:0; border-radius:16px 16px 0 0;
    padding:14px 12px calc(14px + env(safe-area-inset-bottom)); background:#fff; color:#17191e;
}
#gs-color-panel::backdrop { background:#0006; }
#gs-color-panel h3 { margin:0 0 10px; }
#gs-color-options { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; }
#gs-color-panel button { min-height:42px; border:1px solid #c5cdd8; border-radius:8px; background:transparent; color:inherit; font:600 14px system-ui; }
#gs-color-panel button[aria-pressed="true"] { border-color:#1769d2; outline:1px solid #1769d2; }
#gs-color-panel .gs-swatch { display:inline-block; width:13px; height:13px; border-radius:3px; border:1px solid #9299a3; margin-right:6px; vertical-align:-2px; }
#gs-color-panel footer { display:flex; gap:6px; margin-top:10px; }
#gs-color-panel footer button { flex:1; }
#gs-color-panel footer button[hidden] { display:none; }
html.theme-dark #gs-color-panel { background:#17191e; color:#f5f6f7; }
#gs-edit-modal .gs-fields { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:3px; }
#gs-edit-modal .gs-fields.gs-twist { grid-template-columns:repeat(6,minmax(0,1fr)); }
#gs-edit-modal .gs-fields label, #gs-edit-modal .gs-fields > span { min-width:0; text-align:center; font-size:11px; }
#gs-edit-modal input, #gs-edit-modal select, #gs-address-panel input, #gs-address-panel select {
    appearance:none; width:100%; min-width:0; min-height:38px; box-sizing:border-box;
    border:1px solid #b9c2cd; border-radius:6px; background:#fff; color:#111;
    padding:3px; font:16px system-ui; text-align:center; user-select:auto;
}
#gs-edit-modal input.gs-note-value { text-align:left; padding-inline:7px; }
#gs-edit-modal .gs-fields input, #gs-edit-modal .gs-fields select { padding-inline:0; letter-spacing:-.65px; }
#gs-color-preview { display:grid; gap:3px; margin-top:4px; width:100%; max-width:180px; }
#gs-color-preview span { height:5px; border:1px solid #c6cdd6; border-radius:2px; }
#gs-edit-modal .gs-savebar { display:flex; gap:8px; margin-top:12px; }
#gs-edit-modal .gs-savebar button { flex:1; }
#gs-address-panel {
    position:fixed; inset:auto 0 0; margin:0 auto; width:100%; max-width:none; max-height:100dvh; box-sizing:border-box;
    border:0; padding:8px 0 0; background:transparent; color:#17191e;
}
#gs-address-panel::backdrop { background:#0006; }
#gs-address-panel h3 { margin:0 0 12px; }
#gs-address-panel .gs-address-grid, #gs-address-letter {
    display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px;
}
#gs-address-letter { margin-bottom:8px; }
#gs-address-letter button[aria-pressed="true"] { background:#1769d2; color:#fff; border-color:#1769d2; }
#gs-address-panel footer { display:flex; gap:8px; margin-top:12px; }
#gs-address-panel footer button { flex:1; }
html.theme-dark #gs-edit-modal .gs-panel { background:#17191e; color:#f5f6f7; }
html.theme-dark #gs-address-panel { color:#f5f6f7; }
html.theme-dark #gs-edit-modal .gs-article-card h3 { background:#293950; }
html.theme-dark #gs-edit-modal input, html.theme-dark #gs-edit-modal select,
html.theme-dark #gs-address-panel input, html.theme-dark #gs-address-panel select,
html.theme-dark #gs-edit-modal button.gs-address-badge { background:#24272e; color:#f5f6f7; border-color:#515a68; }

.search-main-line { display:flex; align-items:stretch; gap:6px; }
.search-main-line input#input { flex:1; min-width:0; width:auto; }
.gs-favorites-open, #gs-favorites-panel button {
    border:1px solid #cbd5e1; border-radius:10px; background:#f9fafb; color:#17243a;
    padding:6px 8px; min-height:38px; font:600 13px system-ui;
}
#gs-favorites-panel {
    width:min(calc(100% - 24px),560px); max-height:86dvh; box-sizing:border-box;
    border:0; border-radius:14px; background:#fff; color:#17243a; padding:14px; overflow:auto;
}
#gs-favorites-panel::backdrop { background:#0006; }
#gs-favorites-panel header { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px; }
#gs-favorites-panel h2 { margin:0; font-size:19px; }
#gs-favorites-panel ul { padding:0; margin:8px 0 0; list-style:none; }
#gs-favorites-panel li { margin:0; padding:0; }
#gs-favorites-panel .result-card { margin-bottom:12px; padding:16px; box-shadow:0 2px 10px rgba(0,0,0,.08); }
#gs-favorites-panel .result-top { margin-bottom:12px; }
#gs-favorites-panel .gs-shared-station { color:#111; font-size:17px; font-weight:800; }
#gs-favorites-panel .gs-shared-qty { color:#4338ca; font-size:20px; font-weight:800; white-space:nowrap; }
#gs-favorites-panel .gs-shared-meta { color:#57708c; font-size:13px; font-weight:600; }
#gs-favorites-panel .gs-shared-address { color:#059669; font-size:16px; font-weight:700; white-space:nowrap; text-align:right; }
#gs-favorites-panel .gs-shared-note { margin-top:10px; padding:10px 12px; border-radius:12px; background:#f3f4f6; color:#374151; font-size:15px; white-space:pre-wrap; overflow-wrap:anywhere; }
#gs-favorites-panel .gs-shared-line { display:flex; align-items:center; gap:10px; min-width:0; }
#gs-favorites-panel .gs-shared-divider { flex:0 0 2px; align-self:stretch; background:#d1d5db; }
#gs-favorites-panel .gs-shared-material { min-width:0; overflow-wrap:anywhere; }
#gs-favorites-panel .gs-shared-row { display:flex; align-items:center; gap:10px; padding:12px 0; border-top:1px solid #ececec; }
#gs-favorites-panel .gs-shared-row:first-of-type { border-top:0; padding-top:0; }
#gs-favorites-panel .gs-shared-row .gs-shared-address { margin-left:auto; }
#gs-favorites-panel .gs-shared-details { min-width:0; flex:1; display:flex; justify-content:space-between; align-items:center; gap:8px; }
#gs-favorites-panel .gs-shared-comment { margin-top:10px; padding:10px 12px; border-radius:10px; background:#f3f4f6; color:#374151; font-size:14px; white-space:pre-wrap; overflow-wrap:anywhere; }
#gs-favorites-panel p:empty { display:none; }
#gs-favorites-admin:not([hidden]) { margin-top:8px; }
html.theme-dark #gs-favorites-panel { background:#17191e; color:#f5f6f7; }
html.theme-dark #gs-favorites-panel .gs-shared-station { color:#f5f6f7; }
html.theme-dark #gs-favorites-panel .gs-shared-qty { color:#a5b4fc; }
html.theme-dark #gs-favorites-panel .gs-shared-note, html.theme-dark #gs-favorites-panel .gs-shared-comment { background:#24272d; color:#e8eaed; }
html.theme-dark #gs-favorites-panel .gs-shared-divider { background:#3a3f48; }
html.theme-dark #gs-favorites-panel .gs-shared-row { border-color:#2f333b; }
html.theme-dark .gs-favorites-open, html.theme-dark #gs-favorites-panel button { background:#24272e; color:#f5f6f7; border-color:#515a68; }
</style>
<script src="https://accounts.google.com/gsi/client" async defer></script>
</head>
<body class="mode-public">
<div id="instant-start" aria-label="Пошук">
    <div class="instant-head"><div class="instant-input">Пошук</div></div>
    <div class="instant-spacer"></div>
    <div class="instant-kb" aria-hidden="true">
        <div class="instant-key">1</div><div class="instant-key">2</div><div class="instant-key">3</div>
        <div class="instant-key">4</div><div class="instant-key">5</div><div class="instant-key">6</div>
        <div class="instant-key">7</div><div class="instant-key">8</div><div class="instant-key">9</div>
        <div class="instant-key dim">⌕</div><div class="instant-key">0</div><div class="instant-key dim">⌫</div>
    </div>
    <div class="instant-note"> </div>
</div>
<div id="pages-viewport">
<div id="pages">
    <!-- PAGE (waitlist): свайп управо від пошуку -->
    <div class="page" id="page-waitlist">
        <div id="wl-history" class="wl-history hidden"></div>
        <div class="scroll-area">
            <div class="waitlist-title"><button type="button" class="gs-favorites-open wl-shared-btn" data-gs-favorites-open>Спільні обрані</button><button type="button" id="wl-menu-btn" class="wl-menu-btn" aria-label="Останні зміни" aria-expanded="false">≡</button></div>
            <div id="waitlist-result"></div>
        </div>
    </div>
    <!-- PAGE (search) -->
    <div class="page" id="page0">
        <div class="search-header">
            <div class="search-main-line">
                <input id="input" readonly>
            </div>
        </div>
        <div class="scroll-area">
            <div id="result"></div>
        </div>
        <div id="kb-wrapper" class="kb-container">
            <div id="qty-bar" class="qty-bar hidden">
                <textarea
                    id="qty-comment"
                    class="comment-textarea hidden"
                    placeholder="Коментар..."></textarea>
                <div class="qty-actions">
                    <button type="button" class="qty-btn qty-comment" data-qty="comment">💬 Коментар</button>
                    <button type="button" class="qty-btn qty-cancel" data-qty="cancel">✕</button>
                    <button type="button" class="qty-btn qty-ok" data-qty="ok">✓ Додати</button>
                </div>
            </div>
            <div id="search-favorite-articles" class="premontage-btn-grid search-favorite-articles" aria-label="Перші два обрані артикули" hidden></div>
            <div id="kb1" class="kb-grid">
                <button class="btn" data-v="1">1</button>
                <button class="btn" data-v="2">2</button>
                <button class="btn" data-v="3">3</button>
                <button class="btn" data-v="4">4</button>
                <button class="btn" data-v="5">5</button>
                <button class="btn" data-v="6">6</button>
                <button class="btn" data-v="7">7</button>
                <button class="btn" data-v="8">8</button>
                <button class="btn" data-v="9">9</button>
                <button
                    type="button"
                    class="btn btn-version"
                    id="kb-version"
                    aria-label="Фільтр пошуку"
                    aria-haspopup="true"
                    aria-expanded="false">v120</button>
                <button class="btn" data-v="0">0</button>
                <button class="btn btn-special" data-del="all">⌫</button>
            </div>
            <div id="filter-menu" class="filter-menu hidden" role="group" aria-label="Параметри пошуку">
                <button type="button" class="filter-option filter-menu-heading" data-filter-expand aria-expanded="false">Фільтр</button>
                <button type="button" class="filter-option filter-menu-heading" data-interface-expand aria-expanded="false">Інтерфейс</button>
                <button type="button" class="filter-option filter-menu-heading" data-productivity-open>Продуктивність</button>
                <button type="button" class="filter-option filter-menu-heading" data-tests-open>Тестування</button>
                <button type="button" class="filter-option filter-choice" data-search-filter="all">Усі дані</button>
                <button type="button" class="filter-option filter-choice" data-search-filter="audi">Audi</button>
                <button type="button" class="filter-option filter-choice" data-search-filter="bmw">BMW</button>
                <button type="button" class="filter-option filter-choice" data-search-filter="premontage">Передмонтажі</button>
                <button type="button" class="filter-option filter-choice" data-search-filter="wires">Проводи</button>
                <button type="button" class="filter-option filter-choice" data-search-filter="materials">Матеріал</button>
                <button type="button" class="filter-option interface-choice" data-interface-mode="classic">Класичний · v66</button>
                <button type="button" class="filter-option interface-choice" data-interface-mode="readable">Читабельний · v73</button>
                <button type="button" class="filter-option interface-choice" data-clean-toggle aria-pressed="false">Чистий</button>
                <button type="button" class="filter-option interface-choice" data-theme-toggle aria-pressed="false">Темна тема</button>
                <div class="filter-empty" aria-hidden="true"></div>
                <div class="filter-empty" aria-hidden="true"></div>
                <div class="filter-empty" aria-hidden="true"></div>
                <div class="filter-empty" aria-hidden="true"></div>
                <div class="filter-empty" aria-hidden="true"></div>
            </div>
        </div>
    </div>
    <!-- PAGE (артикули): свайп ліворуч від пошуку -->
    <div class="page" id="page-articles">
        <div id="articles-pager">
            <div class="scroll-area">
                <div id="articles-page-content"></div>
            </div>
        </div>
    </div>
</div>
</div>
<!-- ПАРОЛЬ АДМІНІСТРАТОРА (довге натискання кнопки версії) -->
<div id="pw-dialog" class="pw-dialog hidden" role="dialog" aria-modal="true" aria-label="Пароль адміністратора">
    <div class="pw-box">
        <div class="pw-title">Режим адміністратора</div>
        <input id="pw-input" class="pw-input" type="password" autocomplete="off" placeholder="Пароль">
        <div id="pw-error" class="pw-error"></div>
        <div class="pw-actions">
            <button type="button" class="qty-btn" id="pw-cancel">Скасувати</button>
            <button type="button" class="qty-btn qty-ok" id="pw-ok">Увійти</button>
        </div>
    </div>
</div>
<div id="access-toast" class="access-toast hidden"></div>
<!-- КЛАВІАТУРА КІЛЬКОСТІ ДЛЯ ПЕРЕДМОНТАЖУ (довге натискання) -->
<div id="pm-qty-panel" class="pm-qty-panel hidden">
    <div class="qty-title" id="pm-qty-title"></div>
    <div class="pm-qty-display" id="pm-qty-display"></div>
    <div class="pm-presets" id="pm-presets">
        <button type="button" class="btn pm-preset" data-pmp="Мало">Мало</button>
        <button type="button" class="btn pm-preset" data-pmp="Відсутній" data-short="Відсут.">Відсутній</button>
        <button type="button" class="btn pm-preset" data-pmp="Замовлено" data-short="Замовл.">Замовлено</button>
        <button type="button" class="btn pm-preset" data-pmp="9999">9999</button>
        <button type="button" class="btn pm-preset" data-pmp="Доставляється" data-short="Доставл.">Доставляється</button>
        <button type="button" class="btn pm-preset" data-pmp="Склад">Склад</button>
    </div>
    <textarea id="pm-qty-comment" class="comment-textarea hidden" placeholder="Коментар..."></textarea>
    <div class="qty-actions">
        <button type="button" class="qty-btn qty-comment" data-pm="comment">💬 Коментар</button>
        <button type="button" class="qty-btn qty-cancel" data-pm="cancel">✕</button>
        <button type="button" class="qty-btn qty-ok" data-pm="ok">✓ Додати</button>
    </div>
    <div class="kb-grid">
        <button class="btn" data-pmv="1">1</button>
        <button class="btn" data-pmv="2">2</button>
        <button class="btn" data-pmv="3">3</button>
        <button class="btn" data-pmv="4">4</button>
        <button class="btn" data-pmv="5">5</button>
        <button class="btn" data-pmv="6">6</button>
        <button class="btn" data-pmv="7">7</button>
        <button class="btn" data-pmv="8">8</button>
        <button class="btn" data-pmv="9">9</button>
        <div></div>
        <button class="btn" data-pmv="0">0</button>
        <button class="btn btn-special" data-pm="clear">⌫</button>
    </div>
</div>
<script>
/* Запобіжник: якщо основна ініціалізація помилиться, не залишаємо стартовий екран назавжди. */
setTimeout(() => document.getElementById("instant-start")?.remove(), 2200);
/* Спочатку примусово даємо браузеру намалювати інтерфейс. Увесь важкий JS запускається після першого кадру. */
requestAnimationFrame(() => setTimeout(() => {
/* ==================== ДЖЕРЕЛО ДАНИХ ==================== */
/* ==================== ВЕРСІЯ КОДУ ==================== */
const CODE_VERSION = 257;
const SPREADSHEET_ID = "1ii4oiQvbayKKN1tffS4X7WxH0NPZ0oiooaHPP6Ku6W8";
// Тільки нові аркуші та окремий довідник складу.
const SHARED_GID = "2115582321"; // новийBMW
const NEW_AUDI_GID = "92380269"; // новий audi
const SHARED_LAYOUT_GIDS = new Set([SHARED_GID, NEW_AUDI_GID]);
const ADDRESS_GID = "994923423"; // B — матеріал, E — адреса
const SEARCH_GIDS = [NEW_AUDI_GID, SHARED_GID, ADDRESS_GID];
/* ================================================================ */
/* Кеші для швидкодії */
const _expandCache = new Map();
let _actionsCache = {};
let _fullCodeMap = null;
let _isotapeSet = null;
let TOTAL_PAGES = 3;
const SEARCH_PAGE_INDEX = 1;
const ARTICLES_PAGE_INDEX = 2;
let currentPage = SEARCH_PAGE_INDEX;
let searchData = [];

/* Візуальні кольори з приміток (colD). Не змінюємо вихідні дані. */
const WIRE_COLORS = Object.freeze({
    'БІЛ':'#ffffff','ЧОР':'#171717','ЧЕР':'#dc2626','ЗЕЛ':'#258b43',
    'СИН':'#2563eb','КОР':'#79502f','ЖОВ':'#facc15','СІР':'#92979f',
    'ФІОЛ':'#8245c4','ПОМ':'#f08a24','РОЖ':'#e678b5','БЛАК':'#57b8ff'
});
const WIRE_COLOR_WORDS = Object.keys(WIRE_COLORS).sort((a,b)=>b.length-a.length).join('|');
const WIRE_COLOR_RUN = '(?:'+WIRE_COLOR_WORDS+')(?:\\s*/\\s*(?:'+WIRE_COLOR_WORDS+'))*';
const WIRE_NOTE_RE = new RegExp('^('+WIRE_COLOR_RUN+')(?=\\s|$)', 'iu');
// A/А = ліва сторона, B/В = права. AB (або A/B, A B) = обидві.
const WIRE_MARK_SIDE = '(?:[AА]\\s*(?:[/+,&]|і|та)?\\s*[BВ]|[BВ]\\s*(?:[/+,&]|і|та)?\\s*[AА]|[AАBВ])';
const WIRE_MARK_RE = new RegExp('^[МM]\\s*/\\s*(?:('+WIRE_MARK_SIDE+')\\s*/\\s*)?('+WIRE_COLOR_RUN+')(?=\\s|$)', 'iu');
const WIRE_NONCOLOR_RE = /(?:^|[\s;/])(?:SP|TS|MM|ММ|SL|трубка|роз['’ʼ]?єм|заглушка)(?=$|[\s;/\d])/iu;
function parseWireColors(note, material = '') {
    const combos = [], rest = [];
    const raw = String(note || '').trim();
    if (WIRE_NONCOLOR_RE.test(raw)) return {combos, text:raw, isColorNote:false};
    const twist = isTwisted157(material);
    const sharedA = [], sharedB = [];
    const toColors = value => value.toUpperCase().split(/\s*\/\s*/).map(c=>WIRE_COLORS[c]);
    const readMarks = text => {
        const marksA = [], marksB = [];
        let tail = text.trim(), mark;
        while ((mark = tail.match(WIRE_MARK_RE))) {
            const side = (mark[1] || '').toUpperCase();
            const values = toColors(mark[2]);
            // Старий запис М/КОЛІР без сторони: обидві сторони.
            if (!side || /[AА]/u.test(side)) marksA.push(...values);
            if (!side || /[BВ]/u.test(side)) marksB.push(...values);
            tail = tail.slice(mark[0].length).trim();
        }
        if (twist) { sharedA.push(...marksA); sharedB.push(...marksB); }
        return {marksA:[...new Set(marksA)], marksB:[...new Set(marksB)], tail};
    };
    for (const segment of raw.split(';')) {
        const t = segment.trim();
        if (!t) continue;
        const m = t.match(WIRE_NOTE_RE);
        if (m) {
            const colors = toColors(m[1]);
            const {marksA, marksB, tail} = readMarks(t.slice(m[0].length));
            combos.push({colors, marksA, marksB});
            if (tail) rest.push(tail);
        } else if (twist && WIRE_MARK_RE.test(t)) {
            // Допускаємо окремий сегмент маркування для всієї скрутки.
            const {tail} = readMarks(t);
            if (tail) rest.push(tail);
        } else if (twist && /^невідомий\s+колір(?:\s|$)/iu.test(t)) {
            // Зберігаємо попередню поведінку для невідомого кольору,
            // але маркування з цієї частини також належить всій скрутці.
            const unknown = t.match(/^невідомий\s+колір/iu)[0];
            const {tail} = readMarks(t.slice(unknown.length));
            rest.push(unknown + (tail ? ' '+tail : ''));
        } else rest.push(t);
    }
    // 157: маркування спільне для ВСІХ жил. Незалежно від того,
    // після якого кольору записано М/A/, М/B/ або М/AB/.
    if (twist) {
        const marksA = [...new Set(sharedA)], marksB = [...new Set(sharedB)];
        for (const combo of combos) {
            combo.marksA = [...marksA];
            combo.marksB = [...marksB];
        }
    }
    return {combos, text:rest.join('; '), isColorNote:combos.length>0 || /^невідомий\s+колір(?:\s|$)/iu.test(raw)};
}
function isColorWireNumber(material) {
    return /^15[2378]\d{5}$/.test(String(material||'').trim());
}
/* 157 — один матеріал, навіть якщо його жили записані окремими рядками.
   У джерелах зберігаємо їхні GID та групи; у поданні одного артикулу
   додатково об'єднуємо повтори з різних аркушів. Інші матеріали не змінюємо. */
function isTwisted157(material) {
    return /^157\d{5}$/.test(String(material || '').trim());
}
function mergeTwisted157Rows(rows, articleScope = null) {
    const out = [], groups = new Map();
    for (const row of rows) {
        if (!isTwisted157(row.material) || row.sourceGid === ADDRESS_GID) {
            out.push(row);
            continue;
        }
        const key = JSON.stringify([
            articleScope === null ? String(row.article || '').trim() : String(articleScope),
            String(row.station || '').trim().toLowerCase(),
            String(row.material || '').trim(), String(row.address || '').trim(),
            ...(articleScope === null ? [row.sourceGid || '', row.sharedGroup || ''] : [])
        ]);
        let g = groups.get(key);
        const rowRefs=Array.isArray(row.sourceRefs)?row.sourceRefs:[];
        if (!g) {
            const copy = {...row,sourceRefs:[...rowRefs]};
            g = {row:copy, segments:new Map()};
            groups.set(key,g);
            out.push(copy);
        } else if(rowRefs.length) {
            const seen=new Set(g.row.sourceRefs.map(x=>[x.gid,x.row,x.materialCol].join(':')));
            for(const ref of rowRefs){const k=[ref.gid,ref.row,ref.materialCol].join(':');if(!seen.has(k)){g.row.sourceRefs.push(ref);seen.add(k);}}
        }
        // Однакові записи з різних фото/аркушів не множать жили.
        // Якщо в одному записі однакова комбінація явно наведена кілька разів,
        // зберігаємо цю кількість. Різні кольори та маркування не губимо.
        const counts = new Map();
        for (const raw of String(row.colD || '').split(';')) {
            const text = raw.trim();
            if (!text) continue;
            const parsed = parseWireColors(text);
            const k = parsed.combos.length && !parsed.text
                ? JSON.stringify(parsed.combos[0])
                : text.toUpperCase().replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ');
            const c = counts.get(k) || {text, count:0};
            c.count++;
            counts.set(k,c);
        }
        for (const [k,c] of counts) {
            const prev = g.segments.get(k);
            if (!prev) g.segments.set(k,c);
            else prev.count = Math.max(prev.count,c.count);
        }
    }
    for (const g of groups.values()) {
        g.row.colD = [...g.segments.values()].flatMap(c=>Array(c.count).fill(c.text)).join('; ');
    }
    return out;
}
let wireIndexSource = null;
let wireColorIndex = new Map();
function wireRows(material, article, station, address) {
    if (wireIndexSource !== searchData) {
        wireIndexSource = searchData;
        wireColorIndex = new Map();
        searchData.forEach(r=>{
            const m = String(r.material||'').trim();
            if (!isColorWireNumber(m) || r.sourceGid === ADDRESS_GID) return;
            if (!wireColorIndex.has(m)) wireColorIndex.set(m, []);
            wireColorIndex.get(m).push(r);
        });
    }
    const st = String(station||'').trim().toLowerCase();
    const art = article ? String(article).trim() : '';
    return (wireColorIndex.get(String(material||'').trim())||[]).filter(r=>
        (!art || expandArticleValue(r.article).includes(art)) &&
        (!st || st === '—' || st === '-' || String(r.station||'').trim().toLowerCase()===st) &&
        (!address || String(r.address||'').trim()===String(address).trim())
    );
}
function wireBandGradient(combos) {
    if (!combos.length) return '';
    const stops = [];
    const n = combos.length;
    combos.forEach(({colors,marksA=[],marksB=[]},i)=>{
        const points = [0,100];
        if (colors.length>1) for (let j=0;j<colors.length-1;j++) points.push(70+j*30/(colors.length-1));
        const markers = [{start:10, values:marksA}, {start:85, values:marksB}];
        for (const {start,values} of markers) {
            if (!values.length) continue;
            for(let j=0;j<=values.length;j++) points.push(start+j*5/values.length);
        }
        const edges=[...new Set(points)].sort((a,b)=>a-b);
        for(let j=0;j<edges.length-1;j++) {
            const a=edges[j], b=edges[j+1], mid=(a+b)/2;
            let color = colors[0];
            if (colors.length>1 && mid>=70) color=colors[Math.min(colors.length-1,1+Math.floor((mid-70)/30*(colors.length-1)))];
            for(const {start,values} of markers) {
                if(values.length && mid>=start && mid<start+5) {
                    color=values[Math.min(values.length-1,Math.floor((mid-start)/5*values.length))];
                }
            }
            const pos=p=>((i+p/100)*100/n).toFixed(5)+'%';
            stops.push(color+' '+pos(a),color+' '+pos(b));
        }
    });
    return 'linear-gradient(to right,'+stops.join(',')+')';
}
function wireBandHtml(material, article='', station='', address='', exactRows=null) {
    if (!isColorWireNumber(material)) return '';
    const rows = exactRows || wireRows(material,article,station,address);
    const unique = new Map();
    const twist = isTwisted157(material);
    rows.forEach(r=>{
        if (String(r.material||'').trim()!==String(material).trim() || r.sourceGid===ADDRESS_GID) return;
        const counts = new Map();
        parseWireColors(r.colD, r.material).combos.forEach(c=>{
            const key = JSON.stringify(c);
            const count = (counts.get(key)||0)+1;
            counts.set(key,count);
            const prev=unique.get(key);
            if (!prev) unique.set(key,{combo:c,count:twist?count:1});
            else if (twist) prev.count=Math.max(prev.count,count);
        });
    });
    const combos = [...unique.values()].flatMap(c=>Array(c.count).fill(c.combo));
    if (twist && combos.length>1) {
        return `<span class="wire-color-stack" aria-hidden="true">${combos.map(c=>
            `<span class="wire-color-strip" style="--wire-colors:${wireBandGradient([c])}"></span>`
        ).join('')}</span>`;
    }
    const gradient = wireBandGradient(combos);
    return gradient ? `<span class="wire-color-band" aria-hidden="true" style="--wire-colors:${gradient}"></span>` : '';
}
function wireColorField(html, material, article='', station='', address='', rows=null) {
    const band=wireBandHtml(material,article,station,address,rows);
    return band ? `<span class="wire-color-field wire-inline-color">${html}${band}</span>` : html;
}
function wireBandForItem(item) {
    const k=String(item.key||'').split('|');
    if (k[0]==='pm') return '';
    if (k[0]==='spts') {
        const action=k[2]||'';
        if (action==='sp'||action==='ts') return '';
        return wireBandHtml(item.material,k[1],action.startsWith('pm:')?action.slice(3):k[3],item.address);
    }
    const arts=Object.keys(item.articles||{}).flatMap(a=>expandArticleValue(a));
    const rows=wireRows(item.material,'','',item.address).filter(r=>!arts.length||expandArticleValue(r.article).some(a=>arts.includes(a)));
    return wireBandHtml(item.material,'','','',rows);
}
function wireFieldForItem(html,item) {
    const band=wireBandForItem(item);
    return band?`<span class="wire-color-field wire-inline-color">${html}${band}</span>`:html;
}

let selectedSearchFilters = [];
let filterOptionsOpen = false;
let interfaceOptionsOpen = false;
let pageWidthPercent = 100 / TOTAL_PAGES;
let articleGroups = [];
/* Режим введення кількості для матеріалу з пошуку */
let qtyMode = false;
let qtyKey = null;
let qtySavedInput = "";
let qtyCardEl = null;
/* Режим кількості для передмонтажу (довге натискання) */
let pmQtyMode = false;
let pmQtyArticle = "";
let pmQtyCategory = "";
let pmQtyLabel = "";
let pmQtyValue = "";
let pmQtySource = "articles";
let pmQtyKey = "";
let pmQtyHad = false;
let pmKbWasHidden = false;
let pmSptsData = null;
/* ==================== СТЕК РІВНІВ АРТИКУЛІВ ==================== */
let articlesPageStack = [
    { level: 'articles' }
];
const ARTICLE_ACTION_KEYS = [
    "розміщення",
    "sp",
    "ts",
    "ізострічка",
    "мм",
    "передмонтаж",
    "проводи",
    "список"
];
const ACTION_LABELS = {
    "розміщення": '<span class="ico">📍 </span>Розміщення',
    "sp": '<span class="ico">🔩 </span>SP',
    "ts": '<span class="ico">🧷 </span>TS',
    "ізострічка": '<span class="ico">📏 </span>Ізострічка',
    "мм": '<span class="ico">📐 </span>ММ',
    "передмонтаж": '<span class="ico">🧵 </span>Передмонтаж',
    "проводи": '<span class="ico">⚡ </span>Проводи',
    "список": '<span class="ico">📋 </span>Список'
};
function actionLabel(key) {
    if (ACTION_LABELS[key]) return ACTION_LABELS[key];
    const k = String(key || "");
    return '<span class="ico">🏷 </span>' + escapeHtml(k.charAt(0).toUpperCase() + k.slice(1));
}
/* ==================== ELEMENTS ==================== */
const input = document.getElementById('input');
const resultBox = document.getElementById('result');
const waitlistBox = document.getElementById('waitlist-result');
const kbWrapper = document.getElementById('kb-wrapper');
const pagesEl = document.getElementById('pages');
const pagesViewport = document.getElementById('pages-viewport');
const articlesPageContent =
    document.getElementById('articles-page-content');
const CACHE_KEY_SEARCH = "searchDataCSV";
const CACHE_KEY_SEARCH_TIME = "searchDataCSVTime";
const CACHE_KEY_SEARCH_FILTERS = "searchActiveFilters";
const SEARCH_FILTER_KEYS = [
    'wires',
    'materials',
    'premontage',
    'audi',
    'bmw'
];
const SEARCH_SOURCE_FILTERS = [
    'audi',
    'bmw',
    'premontage'
];
const CACHE_KEY_INTERFACE_MODE =
    "searchInterfaceMode";
const INTERFACE_MODE_KEYS = [
    'classic',
    'readable'
];
function loadInterfaceMode() {
    try {
        const saved =
            localStorage.getItem(
                CACHE_KEY_INTERFACE_MODE
            );
        return INTERFACE_MODE_KEYS.includes(saved)
            ? saved
            : 'readable';
    } catch (e) {
        return 'readable';
    }
}
let interfaceMode = loadInterfaceMode();
/* ==================== РЕЖИМ ДОСТУПУ ==================== */
/*
    Публічний (за замовчуванням): лише пошук матеріалів.
    Адміністратор: усі функції. Режим зберігається в localStorage
    (так само, як "Обрані матеріали"). УВАГА: пароль зберігається в самому
    файлі, тож це обмеження інтерфейсу, а не справжній захист даних.
*/
const ACCESS_MODE_KEY = "appAccessMode";
const ADMIN_PASSWORD = "admin"; /* ЗМІНІТЬ на свій пароль */
function loadAccessMode() {
    try {
        return localStorage.getItem(ACCESS_MODE_KEY) === 'admin';
    } catch (e) {
        return false;
    }
}
let adminMode = loadAccessMode();
function loadSearchFilters() {
    try {
        const saved =
            JSON.parse(
                localStorage.getItem(
                    CACHE_KEY_SEARCH_FILTERS
                ) || "null"
            );
        if (saved && saved.version === 3 &&
            Array.isArray(saved.filters)) {
            return [...new Set(
                saved.filters
                    .map(String)
                    .filter(filter =>
                        SEARCH_FILTER_KEYS.includes(filter)
                    )
            )];
        }
        const previousFilters =
            saved && Array.isArray(saved.filters)
                ? saved.filters
                : Array.isArray(saved)
                    ? saved
                    : [];
        return [...new Set(
            previousFilters
                .map(String)
                .filter(filter =>
                    ['wires', 'materials', 'premontage']
                        .includes(filter)
                )
        )];
    } catch (e) {
        return [];
    }
}
function saveSearchFilters() {
    try {
        localStorage.setItem(
            CACHE_KEY_SEARCH_FILTERS,
            JSON.stringify({
                version: 3,
                filters: selectedSearchFilters
            })
        );
    } catch (e) {
        /* Збереження фільтрів не має блокувати пошук. */
    }
}
selectedSearchFilters = loadSearchFilters();
/* ==================== РОЗМІР СТОРІНОК ==================== */
const kbVersionEl = document.getElementById('kb-version');
const filterMenu = document.getElementById('filter-menu');
const SEARCH_FILTER_LABELS = {
    all: 'Усі дані',
    wires: 'Проводи',
    materials: 'Матеріал',
    premontage: 'Передмонт.',
    audi: 'Audi',
    bmw: 'BMW'
};
function updateSearchFilterButton() {
    if (kbVersionEl) {
        const selectedLabels =
            selectedSearchFilters
                .map(filter =>
                    SEARCH_FILTER_LABELS[filter]
                )
                .filter(Boolean);
        kbVersionEl.textContent =
            'v' + CODE_VERSION;
        kbVersionEl.title =
            `Фільтр: ${
                selectedLabels.length
                    ? selectedLabels.join(', ')
                    : SEARCH_FILTER_LABELS.all
            }`;
        kbVersionEl.setAttribute(
            'aria-label',
            `Фільтр пошуку, версія ${CODE_VERSION}`
        );
    }
    if (filterMenu) {
        filterMenu
            .querySelectorAll('[data-search-filter]')
            .forEach(option => {
                const filter =
                    option.dataset.searchFilter;
                const selected =
                    filter === 'all'
                        ? selectedSearchFilters.length === 0
                        : selectedSearchFilters.includes(
                            filter
                        );
                option.classList.toggle(
                    'active',
                    selected
                );
                option.setAttribute(
                    'aria-pressed',
                    String(selected)
                );
            });
    }
}
updateSearchFilterButton();
function setFilterPanelOpen(open) {
    if (!filterMenu) return;
    if (!open) {
        setFilterOptionsOpen(false);
        setInterfaceOptionsOpen(false);
    }
    filterMenu.classList.toggle(
        'hidden',
        !open
    );
    kbWrapper.classList.toggle(
        'filter-panel-open',
        open
    );
    if (kbVersionEl) {
        kbVersionEl.setAttribute(
            'aria-expanded',
            String(open)
        );
    }
}
function setFilterOptionsOpen(open) {
    if (!filterMenu) return;
    filterOptionsOpen = open;
    if (open) {
        interfaceOptionsOpen = false;
        filterMenu.classList.remove(
            'interface-options-open'
        );
        const interfaceTrigger =
            filterMenu.querySelector(
                '[data-interface-expand]'
            );
        if (interfaceTrigger) {
            interfaceTrigger.setAttribute(
                'aria-expanded',
                'false'
            );
        }
    }
    filterMenu.classList.toggle(
        'filter-options-open',
        open
    );
    const trigger =
        filterMenu.querySelector('[data-filter-expand]');
    if (trigger) {
        trigger.setAttribute(
            'aria-expanded',
            String(open)
        );
    }
}
function setInterfaceOptionsOpen(open) {
    if (!filterMenu) return;
    interfaceOptionsOpen = open;
    if (open) {
        filterOptionsOpen = false;
        filterMenu.classList.remove(
            'filter-options-open'
        );
        const filterTrigger =
            filterMenu.querySelector(
                '[data-filter-expand]'
            );
        if (filterTrigger) {
            filterTrigger.setAttribute(
                'aria-expanded',
                'false'
            );
        }
    }
    filterMenu.classList.toggle(
        'interface-options-open',
        open
    );
    const trigger =
        filterMenu.querySelector(
            '[data-interface-expand]'
        );
    if (trigger) {
        trigger.setAttribute(
            'aria-expanded',
            String(open)
        );
    }
}
function setInterfaceMode(mode) {
    if (!INTERFACE_MODE_KEYS.includes(mode)) {
        return;
    }
    interfaceMode = mode;
    document.body.classList.toggle(
        'interface-classic',
        mode === 'classic'
    );
    document.body.classList.toggle(
        'interface-readable',
        mode === 'readable'
    );
    try {
        localStorage.setItem(
            CACHE_KEY_INTERFACE_MODE,
            mode
        );
    } catch (e) {
        /* Режим інтерфейсу залишається доступним у цій сесії. */
    }
    if (filterMenu) {
        filterMenu
            .querySelectorAll('[data-interface-mode]')
            .forEach(option => {
                const selected =
                    option.dataset.interfaceMode === mode;
                option.classList.toggle(
                    'active',
                    selected
                );
                option.setAttribute(
                    'aria-pressed',
                    String(selected)
                );
            });
    }
}
setInterfaceMode(interfaceMode);
/* ---------- Режим «Чистий» ---------- */
const CLEAN_MODE_KEY = 'cleanMode';
let cleanMode = false;
try { cleanMode = localStorage.getItem(CLEAN_MODE_KEY) === '1'; } catch (e) {}
function applyCleanMode() {
    document.body.classList.toggle('mode-clean', cleanMode);
    document.querySelectorAll('[data-clean-toggle]').forEach(b => {
        b.classList.toggle('active', cleanMode);
        b.setAttribute('aria-pressed', String(cleanMode));
    });
}
function setCleanMode(on) {
    cleanMode = !!on;
    try { localStorage.setItem(CLEAN_MODE_KEY, cleanMode ? '1' : '0'); } catch (e) {}
    applyCleanMode();
}
applyCleanMode();

/* ==================== ТЕСТУВАННЯ ==================== */
const TESTS_GID = "1209507632";
const TESTS_CACHE_KEY = 'tests-csv-v1';
const testsOverlay = document.getElementById('tests-overlay');
const testsBody = document.getElementById('tests-body');
let testsData = [];
let testsRandomOrder = [], testsOptionOrders = new Map();
function testsShuffle(items) {
    const a = items.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
function testsRandomize() {
    testsRandomOrder = testsShuffle(testsData.map((_, i) => i));
    testsOptionOrders = new Map(testsData.map((t, i) => [i, testsShuffle(t.answers.map((_, k) => k))]));
}
let testsAnswered = {};
try { testsAnswered = JSON.parse(localStorage.getItem('tests-answers-v1') || '{}') || {}; } catch (_) { testsAnswered = {}; }
function testsSave() { try { localStorage.setItem('tests-answers-v1', JSON.stringify(testsAnswered)); } catch (_) {} }
let testsMode = 'one';
let testsPos = 0;
let testsKeyPos = 0;
try { const m0 = localStorage.getItem('tests-mode'); if (m0 === 'list' || m0 === 'key') testsMode = m0; } catch (_) {}
function parseTests(text) {
    const rows = parseCsvRows(text).map(r => [
        String(r[0] || '').trim(), String(r[1] || '').trim(), String(r[2] || '').trim()
    ]);
    const out = [];
    let i = 0;
    while (i < rows.length) {
        const [a, b, c] = rows[i];
        if (a && !b && !c && /^(тест|назва тесту)/i.test(a) && i + 1 < rows.length) {
            const sec = a;
            const q = rows[i + 1][0];
            let j = i + 2;
            const answers = [];
            while (j < rows.length && !(rows[j][0] && !rows[j][1] && !rows[j][2] && /^(тест|назва тесту)/i.test(rows[j][0]))) {
                const [t, ok, how] = rows[j];
                if (t) {
                    const h = how.toLowerCase();
                    answers.push({
                        t,
                        ok: /правильн/i.test(ok),
                        how: /фото/.test(h) ? 'photo' : (/тест/.test(h) ? 'test' : '')
                    });
                }
                j++;
            }
            /* Немає позначки, але є варіант «Обидві/всі відповіді правильні» — він і є правильним */
            if (!answers.some(x => x.ok)) {
                const all = answers.find(x => /^(обидві|обидва|всі|усі)\s.*(вірн|правильн)/i.test(x.t));
                if (all) all.ok = true;
            }
            if (q && answers.length) out.push({ sec, q, answers });
            i = j;
        } else {
            i++;
        }
    }
    return out;
}
function testsHow(how) {
    return how === 'photo' ? 'обведена' : (how === 'test' ? 'позначена тестом' : '');
}
function testsQHtml(i) {
    const t = testsData[i];
    const chosen = testsAnswered[t.q];
    const done = chosen !== undefined;
    const oks = t.answers.filter(a => a.ok);
    let h = `<div class="tq" data-q="${i}">${/^назва тесту/i.test(t.sec) ? '' : `<div class="tq-sec">${escapeHtml(t.sec)}</div>`}<div class="tq-q">${escapeHtml(t.q)}</div>`;
    (testsOptionOrders.get(i) || t.answers.map((_, k) => k)).forEach(k => {
        const a = t.answers[k];
        let cls = '';
        if (done) cls = a.ok ? ' ok' : (k === chosen ? ' bad' : '');
        const tag = done && a.ok && testsHow(a.how) ? `<small>✔ ${testsHow(a.how)}</small>` : '';
        h += `<button type="button" class="tq-a${cls}" data-a="${k}">${escapeHtml(a.t)}${tag}</button>`;
    });
    if (done) {
        if (!oks.length) {
            h += `<div class="tq-fb none">Тут правильної відповіді не було</div>`;
        } else if (t.answers[chosen] && t.answers[chosen].ok) {
            const w = testsHow(t.answers[chosen].how);
            h += `<div class="tq-fb ok">✔ Правильно${w ? ' — ця відповідь ' + w : ''}</div>`;
        } else {
            h += `<div class="tq-fb bad">✘ Неправильно. Правильна: ${oks.map(a => escapeHtml(a.t) + (testsHow(a.how) ? ' (' + testsHow(a.how) + ')' : '')).join('; ')}</div>`;
        }
    }
    return h + '</div>';
}
/* «Відповіді»: лише правильні, без інших варіантів; спершу питання з правильною відповіддю, потім без неї */
function testsKeyOrder() {
    const withOk = [], without = [];
    testsData.forEach((t, i) => (t.answers.some(a => a.ok) ? withOk : without).push(i));
    return withOk.concat(without);
}
function testsKeyHtml(i) {
    const t = testsData[i];
    const oks = t.answers.filter(a => a.ok);
    let h = `<div class="tq" data-q="${i}">${/^назва тесту/i.test(t.sec) ? '' : `<div class="tq-sec">${escapeHtml(t.sec)}</div>`}<div class="tq-q">${escapeHtml(t.q)}</div>`;
    if (!oks.length) {
        t.answers.forEach(a => { h += `<div class="tq-a">${escapeHtml(a.t)}</div>`; });
        h += `<div class="tq-fb none">У системі відповіді немає</div>`;
    } else {
        oks.forEach(a => {
            const w = testsHow(a.how);
            h += `<div class="tq-a ok">${escapeHtml(a.t)}${w ? `<small>✔ ${w}</small>` : ''}</div>`;
        });
    }
    return h + '</div>';
}
/* Фільтр за темою тесту */
let testsFilter = '';
let testsNoAns = false;
let testsStatus = '';
function testsState(t) {
    const c = testsAnswered[t.q];
    if (c === undefined || !t.answers.some(a => a.ok)) return '';
    return t.answers[c] && t.answers[c].ok ? 'good' : 'bad';
}
let testsCurPos = 0, testsCurN = 0;
function testsTheme(t) {
    return /^назва тесту/i.test(t.sec) ? '__none' : t.sec;
}
function testsThemeLabel(k) {
    if (k === '__none') return 'Без назви';
    const m = k.match(/«(.+)»/);
    return m ? m[1] : k;
}
function testsIsStandard(t) {
    return /[A-Za-z]/.test(t.q) || t.answers.some(a => /[A-Za-z]/.test(a.t));
}
function testsIdx() {
    const out = [];
    testsData.forEach((t, i) => {
        if (testsFilter === "__standards" ? !testsIsStandard(t) : testsFilter && testsTheme(t) !== testsFilter) return;
        if (testsStatus && testsMode !== 'key' && testsState(t) !== testsStatus) return;
        out.push(i);
    });
    if (testsMode === 'key') return out;
    const allowed = new Set(out);
    return testsRandomOrder.filter(i => allowed.has(i));
}
function testsFiltersHtml() {
    const cnt = new Map();
    testsData.forEach(t => cnt.set(testsTheme(t), (cnt.get(testsTheme(t)) || 0) + 1));
    const keys = [...cnt.keys()].sort((x, y) => (x === '__none') - (y === '__none'));
    let h = `<button type="button" class="ts-chip${testsFilter ? '' : ' on'}" data-tfilter="">Усі · ${testsData.length}</button>`;
    h += `<button type="button" class="ts-chip${testsFilter === '__standards' ? ' on' : ''}" data-tfilter="__standards">Стандарти · ${testsData.filter(testsIsStandard).length}</button>`;
    keys.forEach(k => {
        h += `<button type="button" class="ts-chip${testsFilter === k ? ' on' : ''}" data-tfilter="${escapeHtml(k)}">${escapeHtml(testsThemeLabel(k))} · ${cnt.get(k)}</button>`;
    });
    if (testsMode === 'key') {
        const n = testsData.filter(t => !t.answers.some(a => a.ok)).length;
        h += `<button type="button" class="ts-chip${testsNoAns ? ' on' : ''}" data-tnoans="1">Без відповіді · ${n}</button>`;
    }
    return `<div class="ts-chips">${h}</div>`;
}
function renderTestsStat() {
    const el = document.getElementById('tests-stat');
    if (!el) return;
    let a = 0, g = 0, b = 0;
    testsData.forEach(t => {
        if (testsAnswered[t.q] === undefined) return;
        a++;
        const st = testsState(t);
        if (st === 'good') g++; else if (st === 'bad') b++;
    });
    el.style.display = testsData.length ? '' : 'none';
    const status = document.getElementById('tests-status');
    status.hidden = testsMode === 'key' || !testsData.length;
    status.innerHTML = `<button type="button" class="ts-chip${testsStatus === 'bad' ? ' on' : ''}" data-tstatus="bad">✘ Невірно</button><button type="button" class="ts-chip${testsStatus === 'good' ? ' on' : ''}" data-tstatus="good">✔ Вірно</button>`;
    el.innerHTML = `<span>Відповіли: ${a} / ${testsData.length}</span><span class="g">✔ ${g}</span><span class="b">✘ ${b}</span>`;
}
function renderTests() {
    if (!testsBody) return;
    renderTestsStat();
    testsOverlay.querySelectorAll('[data-tmode]').forEach(b =>
        b.classList.toggle('on', b.dataset.tmode === testsMode));
    if (!testsData.length) {
        testsBody.innerHTML = '<div class="ts-msg">Завантаження тестів…</div>';
        return;
    }
    const idx = testsIdx();
    const f = testsFiltersHtml();
    if (!idx.length) {
        testsBody.innerHTML = f + '<div class="ts-msg">Немає питань</div>';
        return;
    }
    const navN = (pos, n) => `<div class="ts-nav"><button type="button" data-tnav="-1">‹</button><span>${pos + 1} / ${n}</span><button type="button" data-tnav="1">›</button></div>`;
    const nav = (pos) => `<div class="ts-nav"><button type="button" data-tnav="-1">‹</button><span>${pos + 1} / ${idx.length}</span><button type="button" data-tnav="1">›</button></div>`;
    if (testsMode === 'key') {
        let ord = testsKeyOrder().filter(i => idx.includes(i));
        if (testsNoAns) ord = ord.filter(i => !testsData[i].answers.some(a => a.ok));
        if (!ord.length) { testsBody.innerHTML = f + '<div class="ts-msg">Немає питань</div>'; return; }
        testsKeyPos = Math.max(0, Math.min(ord.length - 1, testsKeyPos));
        const okCount = ord.filter(i => testsData[i].answers.some(a => a.ok)).length;
        testsCurPos = testsKeyPos; testsCurN = ord.length;
        testsBody.innerHTML = f + navN(testsKeyPos, ord.length) +
            (testsKeyPos >= okCount ? '<div class="tq-sec" style="text-align:center;margin-bottom:8px">Питання без правильної відповіді</div>' : '') +
            testsKeyHtml(ord[testsKeyPos]);
    } else if (testsMode === 'list') {
        testsBody.innerHTML = f + idx.map(testsQHtml).join('');
    } else {
        testsPos = Math.max(0, Math.min(idx.length - 1, testsPos));
        testsCurPos = testsPos; testsCurN = idx.length;
        testsBody.innerHTML = f + nav(testsPos) + testsQHtml(idx[testsPos]);
    }
}
function testsStep(d) {
    if (testsMode === 'key') testsKeyPos += d; else testsPos += d;
    renderTests();
    testsBody.scrollTop = 0;
}
function loadTestsFromCache() {
    try {
        const t = localStorage.getItem(TESTS_CACHE_KEY);
        if (t) { testsData = parseTests(t); testsRandomize(); }
    } catch (_) {}
}
function fetchTests() {
    fetch(`https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/export?format=csv&gid=${TESTS_GID}&t=` + Date.now())
        .then(r => r.ok ? r.text() : null)
        .then(t => {
            if (!t || !t.trim() || /^\s*</.test(t)) throw 0;
            let old = '';
            try { old = localStorage.getItem(TESTS_CACHE_KEY) || ''; } catch (_) {}
            if (old === t && testsData.length) return;
            try { localStorage.setItem(TESTS_CACHE_KEY, t); } catch (_) {}
            testsData = parseTests(t);
            testsRandomize();
            if (testsOverlay.classList.contains('open')) renderTests();
        })
        .catch(() => {
            if (!testsData.length && testsBody) testsBody.innerHTML = '<div class="ts-msg">Не вдалося завантажити тести</div>';
        });
}
function openTests() {
    if (!testsOverlay) return;
    testsOverlay.classList.add('open');
    testsOverlay.setAttribute('aria-hidden', 'false');
    testsBody.scrollTop = 0;
    if (!testsData.length) loadTestsFromCache();
    renderTests();
    fetchTests();
}
function closeTests() {
    if (!testsOverlay) return;
    testsOverlay.classList.remove('open');
    testsOverlay.setAttribute('aria-hidden', 'true');
}
if (testsOverlay) {
    ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(ev => {
        testsOverlay.addEventListener(ev, e => e.stopPropagation(), { passive: true });
    });
    /* Гортання свайпом убік (режими «По одному» і «Відповіді»): картка їде за пальцем, як у пошуку */
    let swX = 0, swY = 0, swT = 0, swOn = false, swH = false, swCard = null;
    const swAnim = (el, x, ms, done) => {
        if (!el) { if (done) done(); return; }
        el.style.transition = ms ? `transform ${ms}ms ease-out` : 'none';
        el.style.transform = `translateX(${x}px)`;
        if (done) setTimeout(done, ms);
    };
    testsBody.addEventListener('touchstart', e => {
        const t = e.touches[0];
        swX = t.clientX; swY = t.clientY; swT = Date.now(); swH = false;
        swOn = e.touches.length === 1 && testsMode !== 'list' && !(e.target.closest && e.target.closest('.ts-chips'));
        swCard = swOn ? testsBody.querySelector('.tq') : null;
    }, { passive: true });
    testsBody.addEventListener('touchmove', e => {
        if (!swOn || !swCard) return;
        const t = e.touches[0];
        const dx = t.clientX - swX, dy = t.clientY - swY;
        if (!swH) {
            if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.3) swH = true;
            else if (Math.abs(dy) > 10) { swOn = false; return; }
            else return;
        }
        /* на краю списку — опір */
        const edge = (dx > 0 && testsCurPos <= 0) || (dx < 0 && testsCurPos >= testsCurN - 1);
        swAnim(swCard, edge ? dx / 4 : dx, 0);
    }, { passive: true });
    const swEnd = e => {
        if (!swOn) return;
        swOn = false;
        if (!swH || !swCard) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - swX;
        const v = Math.abs(dx) / Math.max(1, Date.now() - swT);
        const w = testsBody.clientWidth || 360;
        const dir = dx < 0 ? 1 : -1;
        const can = (dir > 0 && testsCurPos < testsCurN - 1) || (dir < 0 && testsCurPos > 0);
        const card = swCard;
        swCard = null;
        if (can && (Math.abs(dx) > w * 0.25 || (v > 0.45 && Math.abs(dx) > 25))) {
            swAnim(card, -dir * (w + 20), 160, () => {
                testsStep(dir);
                const nc = testsBody.querySelector('.tq');
                swAnim(nc, dir * (w + 20), 0);
                void (nc && nc.offsetWidth);
                swAnim(nc, 0, 180, () => { if (nc) { nc.style.transition = ''; nc.style.transform = ''; } });
            });
        } else {
            swAnim(card, 0, 160, () => { card.style.transition = ''; card.style.transform = ''; });
        }
    };
    testsBody.addEventListener('touchend', swEnd, { passive: true });
    testsBody.addEventListener('touchcancel', swEnd, { passive: true });
    testsOverlay.addEventListener('click', e => {
        const tg = e.target;
        if (tg.closest('#tests-close')) { closeTests(); return; }
        const m = tg.closest('[data-tmode]');
        if (m) {
            testsMode = m.dataset.tmode;
            try { localStorage.setItem('tests-mode', testsMode); } catch (_) {}
            renderTests();
            testsBody.scrollTop = 0;
            return;
        }
        if (tg.closest('#tests-reset')) {
            testsAnswered = {};
            testsRandomize();
            testsSave();
            testsStatus = '';
            testsPos = 0;
            renderTests();
            testsBody.scrollTop = 0;
            return;
        }
        const st = tg.closest('[data-tstatus]');
        if (st) {
            testsStatus = testsStatus === st.dataset.tstatus ? '' : st.dataset.tstatus;
            testsPos = 0;
            renderTests();
            testsBody.scrollTop = 0;
            return;
        }
        const fl = tg.closest('[data-tfilter]');
        if (fl) {
            testsFilter = fl.dataset.tfilter;
            testsPos = 0; testsKeyPos = 0;
            renderTests();
            testsBody.scrollTop = 0;
            return;
        }
        if (tg.closest('[data-tnoans]')) {
            testsNoAns = !testsNoAns;
            testsKeyPos = 0;
            renderTests();
            testsBody.scrollTop = 0;
            return;
        }
        const nv = tg.closest('[data-tnav]');
        if (nv) {
            testsStep(parseInt(nv.dataset.tnav, 10) || 0);
            testsBody.scrollTop = 0;
            return;
        }
        const a = tg.closest('.tq-a');
        if (a) {
            const card = a.closest('.tq');
            const t = testsData[parseInt(card.dataset.q, 10)];
            if (!t || testsAnswered[t.q] !== undefined) return;
            testsAnswered[t.q] = parseInt(a.dataset.a, 10);
            testsSave();
            const keep = testsBody.scrollTop;
            renderTests();
            testsBody.scrollTop = keep;
        }
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && testsOverlay.classList.contains('open')) closeTests();
    });
}
/* ==================== ПРОДУКТИВНІСТЬ: відкриття/закриття ==================== */
const normaOverlay = document.getElementById('norma-overlay');
function openNorma() {
    if (!normaOverlay) return;
    normaOverlay.classList.add('open');
    normaOverlay.setAttribute('aria-hidden', 'false');
    normaOverlay.scrollTop = 0;
    try { if (window.normaRefresh) window.normaRefresh(); } catch (_) {}
}
function closeNorma() {
    if (!normaOverlay) return;
    normaOverlay.classList.remove('open');
    normaOverlay.setAttribute('aria-hidden', 'true');
    const ae = document.activeElement;
    if (ae && normaOverlay.contains(ae) && ae.blur) ae.blur();
}
if (normaOverlay) {
    /* Дотики всередині калькулятора не мають доходити до обробників застосунку (свайпи, клавіатура пошуку) */
    ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(ev => {
        normaOverlay.addEventListener(ev, e => e.stopPropagation(), { passive: true });
    });
    const nc = document.getElementById('norma-close');
    if (nc) nc.addEventListener('click', closeNorma);
    /* Курсор (блимаюча риска) — у кінці тексту при вході в поле: можна одразу стирати або дописувати.
       На iOS/Android браузер ставить курсор у місце дотику вже ПІСЛЯ focus (на touchend/click),
       тому в короткому вікні після входу в поле повертаємо його в кінець при кожній зміні виділення. */
    let nFocusEl = null, nFocusUntil = 0;
    const nToEnd = () => {
        const t = nFocusEl;
        if (!t || performance.now() > nFocusUntil || document.activeElement !== t) return;
        try {
            const n = t.value.length;
            if (t.selectionStart !== n || t.selectionEnd !== n) t.setSelectionRange(n, n);
        } catch (_) {}
    };
    normaOverlay.addEventListener('focusin', e => {
        const t = e.target;
        if (!(t && t.matches && t.matches('input:not([type=time])'))) return;
        nFocusEl = t;
        nFocusUntil = performance.now() + 700;
        nToEnd();
        [0, 50, 120, 250, 400, 600].forEach(d => setTimeout(nToEnd, d));
    });
    document.addEventListener('selectionchange', nToEnd);
    ['touchend', 'pointerup', 'mouseup', 'click'].forEach(ev =>
        normaOverlay.addEventListener(ev, () => { setTimeout(nToEnd, 0); setTimeout(nToEnd, 40); }, true));
}
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && normaOverlay && normaOverlay.classList.contains('open')) closeNorma();
});

/* ---------- Темна тема ---------- */
const THEME_KEY = 'darkTheme';
let darkTheme = document.documentElement.classList.contains('theme-dark');
function applyDarkTheme() {
    document.documentElement.classList.toggle('theme-dark', darkTheme);
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', darkTheme ? '#121316' : '#ffffff');
    const cs = document.querySelector('meta[name="color-scheme"]');
    if (cs) cs.setAttribute('content', darkTheme ? 'dark' : 'light only');
    document.querySelectorAll('[data-theme-toggle]').forEach(b => {
        b.classList.toggle('active', darkTheme);
        b.setAttribute('aria-pressed', String(darkTheme));
    });
}
function setDarkTheme(on) {
    darkTheme = !!on;
    try { localStorage.setItem(THEME_KEY, darkTheme ? '1' : '0'); } catch (e) {}
    applyDarkTheme();
}
applyDarkTheme();
document.querySelectorAll('.page').forEach(p => {
    p.style.width = pageWidthPercent + '%';
});
pagesEl.style.width = (TOTAL_PAGES * 100) + '%';
pagesEl.style.transform =
    `translateX(-${currentPage * pageWidthPercent}%)`;
/* ==================== АРТИКУЛИ ==================== */
function normalizeArticlePart(part) {
    return String(part || "")
        .trim()
        .replace(/\s+/g, "");
}
function getArticleBase(code) {
    if (/^\d{7}/.test(code) && code.length > 7) {
        return code.slice(0, 7);
    }
    return code;
}
function expandArticleValue(raw) {
    const k = String(raw || "");
    let r = _expandCache.get(k);
    if (r === undefined) {
        r = expandArticleValueRaw(k);
        _expandCache.set(k, r);
    }
    return r;
}
function expandArticleValueRaw(raw) {
    raw = String(raw || "").trim();
    if (!raw) return [];
    const parts = raw
        .split("/")
        .map(normalizeArticlePart)
        .filter(Boolean);
    if (!parts.length) return [];
    if (parts.length === 1) {
        return [getArticleBase(parts[0])];
    }
    const first = getArticleBase(parts[0]);
    const result = [first];
    let prefix = "";
    if (/^\d+$/.test(first) && first.length >= 3) {
        prefix = first.slice(0, -3);
    }
    for (let i = 1; i < parts.length; i++) {
        const part = parts[i];
        if (/^\d{1,3}$/.test(part) && prefix) {
            result.push(
                prefix + part.padStart(3, "0")
            );
        } else {
            result.push(
                getArticleBase(part)
            );
        }
    }
    return [...new Set(result)];
}
/* ==================== ГРУПУВАННЯ ==================== */
function computeArticleGroups() {
    const groups = {};
    searchData.forEach(row => {
        const articles =
            expandArticleValue(row.article);
        articles.forEach(article => {
            if (!article) return;
            if (!groups[article]) {
                groups[article] = [];
            }
            groups[article].push(row);
        });
    });
    Object.keys(groups).forEach(article => {
        const seen = new Set();
        groups[article] =
            mergeTwisted157Rows(groups[article], article).filter(row => {
                const key = [
                    row.station,
                    row.material,
                    row.article,
                    row.colD,
                    row.address
                ].join("|||");
                if (seen.has(key)) {
                    return false;
                }
                seen.add(key);
                return true;
            });
    });
    const keys =
        Object.keys(groups).sort((a, b) =>
            a.localeCompare(
                b,
                "uk",
                {
                    numeric: true,
                    sensitivity: "base"
                }
            )
        );
    return keys.map(article => ({
        article,
        rows: groups[article]
    }));
}
/* ==================== ОБРАНІ АРТИКУЛИ ==================== */
const CACHE_KEY_ARTICLE_FAVORITES =
    "articleFavorites";
function loadArticleFavorites() {
    try {
        const value =
            JSON.parse(
                localStorage.getItem(
                    CACHE_KEY_ARTICLE_FAVORITES
                ) || "[]"
            );
        return Array.isArray(value)
            ? value.map(String)
            : [];
    } catch (e) {
        return [];
    }
}
function saveArticleFavorites(list) {
    localStorage.setItem(
        CACHE_KEY_ARTICLE_FAVORITES,
        JSON.stringify(
            [...new Set(list.map(String))]
        )
    );
}
function isArticleFavorite(article) {
    return loadArticleFavorites()
        .includes(String(article));
}
function toggleArticleFavorite(article) {
    const art = String(article || "");
    if (!art) return false;
    const list = loadArticleFavorites();
    const idx = list.indexOf(art);
    if (idx >= 0) {
        list.splice(idx, 1);
        saveArticleFavorites(list);
        return false;
    }
    list.push(art);
    saveArticleFavorites(list);
    return true;
}
/* Групи спільних артикулів (аркуш «спільна лінія»): стаття → групи, група → артикули в порядку таблиці */
let sharedIndexCache = { src: null, len: -1, byArt: null, byGroup: null };
function getSharedIndex() {
    if (
        sharedIndexCache.src === sharedGroupsList &&
        sharedIndexCache.len === searchData.length
    ) {
        return sharedIndexCache;
    }
    const byArt = new Map();
    const byGroup = new Map();
    const groups = sharedGroupsList.map(g => ({ id: g.id, articles: g.articles }));
    groups.forEach(g => {
        const members = [];
        g.articles.forEach(raw => {
            let arts = [];
            try { arts = expandArticleValue(raw); } catch (e) {}
            arts.filter(Boolean).map(String).forEach(a => {
                if (!members.includes(a)) members.push(a);
            });
        });
        byGroup.set(g.id, members);
        members.forEach(a => {
            if (!byArt.has(a)) byArt.set(a, []);
            byArt.get(a).push(g.id);
        });
    });
    sharedIndexCache = { src: sharedGroupsList, len: searchData.length, byArt, byGroup };
    return sharedIndexCache;
}
function sortArticlesWithFavorites(articles, withMates) {
    const favorites =
        new Set(loadArticleFavorites());
    const desc = (a, b) =>
        String(b).localeCompare(
            String(a),
            "uk",
            {
                numeric: true,
                sensitivity: "base"
            }
        );
    const all = [...articles];
    const favs = all.filter(a => favorites.has(String(a))).sort(desc);
    const out = [...favs];
    const placed = new Set(favs.map(String));
    if (withMates && favs.length) {
        /* Після всіх обраних — решта артикулів їхніх груп (порядок таблиці, без повторів) */
        const present = new Set(all.map(String));
        const idx = getSharedIndex();
        favs.forEach(f => {
            (idx.byArt.get(String(f)) || []).forEach(gid => {
                (idx.byGroup.get(gid) || []).forEach(m => {
                    if (present.has(m) && !placed.has(m)) {
                        placed.add(m);
                        out.push(m);
                    }
                });
            });
        });
    }
    const rest = all.filter(a => !placed.has(String(a))).sort(desc);
    return [...out, ...rest];
}
function renderSearchFavoriteArticles() {
    const box = document.getElementById('search-favorite-articles');
    if (!box) return;
    const available = articleGroups.map(group => String(group.article));
    const favorites = new Set(loadArticleFavorites());
    const firstTwo = sortArticlesWithFavorites(available, false)
        .filter(article => favorites.has(String(article)))
        .slice(0, 2);
    box.innerHTML = firstTwo.map(article => `
        <button type="button" class="premontage-item-btn favorite"
            data-search-favorite-article="${escapeHtml(article)}"
            aria-label="Відкрити артикул ${escapeHtml(article)}">
            ${renderArticleNumber(article, '', false, true)}
        </button>
    `).join('');
    box.hidden = !firstTwo.length;
}
document.getElementById('search-favorite-articles')?.addEventListener('click', event => {
    const button = event.target.closest('[data-search-favorite-article]');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    articlesPageStack = [
        { level: 'articles' },
        { level: 'actions', article: button.dataset.searchFavoriteArticle }
    ];
    renderArticlesPage(true);
    goToPage(ARTICLES_PAGE_INDEX);
});
function refreshArticleGroups() {
    articleGroups =
        computeArticleGroups();
    articlesPageStack.forEach(s => {
        delete s.cachedHtml;
    });
    renderArticlesPage(true);
    renderSearchFavoriteArticles();
}
/* ==================== КЛАВІАТУРА ==================== */
document
    .getElementById('kb-wrapper')
    .addEventListener('click', (e) => {
        const qtyBtn =
            e.target.closest('[data-qty]');
        if (qtyBtn) {
            e.preventDefault();
            e.stopPropagation();
            const act = qtyBtn.dataset.qty;
            if (act === 'comment') {
                qtyComment.classList.toggle('hidden');
                if (!qtyComment.classList.contains('hidden')) {
                    qtyComment.focus();
                }
            } else if (act === 'cancel') {
                exitQtyMode();
            } else if (act === 'ok') {
                confirmQty();
            }
            return;
        }
        const expandInterfaceButton =
            e.target.closest('[data-interface-expand]');
        /* Перемикач інтерфейсу — лише для адміністратора */
        if (
            !adminMode &&
            (expandInterfaceButton ||
                e.target.closest('[data-clean-toggle]') ||
                e.target.closest('[data-theme-toggle]') ||
                e.target.closest('[data-interface-mode]'))
        ) {
            return;
        }
        if (e.target.closest('[data-tests-open]')) {
            e.preventDefault();
            e.stopPropagation();
            setFilterPanelOpen(false);
            openTests();
            return;
        }
        if (e.target.closest('[data-productivity-open]')) {
            e.preventDefault();
            e.stopPropagation();
            setFilterPanelOpen(false);
            openNorma();
            return;
        }
        if (e.target.closest('[data-theme-toggle]')) {
            e.preventDefault();
            e.stopPropagation();
            setDarkTheme(!darkTheme);
            return;
        }
        if (e.target.closest('[data-clean-toggle]')) {
            e.preventDefault();
            e.stopPropagation();
            setCleanMode(!cleanMode);
            return;
        }
        if (expandInterfaceButton) {
            e.preventDefault();
            e.stopPropagation();
            setInterfaceOptionsOpen(
                !interfaceOptionsOpen
            );
            return;
        }
        const interfaceOption =
            e.target.closest('[data-interface-mode]');
        if (interfaceOption) {
            e.preventDefault();
            e.stopPropagation();
            setInterfaceMode(
                interfaceOption.dataset.interfaceMode
            );
            return;
        }
        const expandFilterButton =
            e.target.closest('[data-filter-expand]');
        if (expandFilterButton) {
            e.preventDefault();
            e.stopPropagation();
            setFilterOptionsOpen(!filterOptionsOpen);
            return;
        }
        const filterOption =
            e.target.closest('[data-search-filter]');
        if (filterOption) {
            e.preventDefault();
            e.stopPropagation();
            const filter =
                filterOption.dataset.searchFilter ||
                'all';
            if (filter === 'all') {
                selectedSearchFilters = [];
            } else if (
                selectedSearchFilters.includes(filter)
            ) {
                selectedSearchFilters =
                    selectedSearchFilters.filter(
                        item => item !== filter
                    );
            } else {
                selectedSearchFilters.push(filter);
            }
            saveSearchFilters();
            updateSearchFilterButton();
            search();
            return;
        }
        const btn =
            e.target.closest('.btn');
        if (!btn) return;
        e.stopPropagation();
        if (btn.id === 'kb-version') {
            /* Після довгого натискання (перемикання режиму) клік ігноруємо */
            if (Date.now() - versionLongPressAt < 1000) return;
            if (qtyMode) return;
            const isOpening =
                filterMenu.classList.contains('hidden');
            setFilterPanelOpen(isOpening);
            return;
        }
        if (btn.dataset.del) {
            input.value = "";
        } else if (
            btn.dataset.v !== undefined
        ) {
            input.value += btn.dataset.v;
        }
        if (qtyMode) return;
        search();
    });
document.addEventListener(
    'click',
    e => {
        if (
            !filterMenu ||
            filterMenu.classList.contains('hidden') ||
            e.target.closest(
                '#filter-menu .filter-option'
            ) ||
            e.target.closest('#kb-version')
        ) {
            return;
        }
        setFilterPanelOpen(false);
    }
);
/* ==================== CSV ==================== */
/* Розбір CSV з урахуванням лапок (для аркуша "спільна") */
function parseCsvRows(text) {
    const rows = [];
    let row = [], cell = "", q = false;
    const s = String(text || "");
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (q) {
            if (ch === '"' && s[i + 1] === '"') { cell += '"'; i++; }
            else if (ch === '"') q = false;
            else cell += ch;
        } else if (ch === '"') {
            q = true;
        } else if (ch === ",") {
            row.push(cell); cell = "";
        } else if (ch === "\n" || ch === "\r") {
            if (ch === "\r" && s[i + 1] === "\n") i++;
            row.push(cell); rows.push(row); row = []; cell = "";
        } else {
            cell += ch;
        }
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows;
}
/*
    Аркуш SHARED_GID ("спільна лінія"):
    рядок зі словом "спільна" → наступний рядок містить назви артикулів
    (з 2-го стовпчика) → нижче: 1-й стовпчик = номер станції,
    клітинки під назвою артикулу = матеріали цього артикулу.
    Усі артикули під цією лінією — спільні (shared: true).
*/
/* Групи спільних артикулів: упорядкований список {id, articles:[сирі значення]} у порядку таблиці */
let sharedGroupsList = [];
/* v251: кожна шапка визначає незалежний прямокутний блок.
   Не шукаємо порожній рядок або стовпчик по всьому аркушу.
   Стовпчики артикулів ідуть поруч; ліворуч станція, праворуч примітки.
   Межа блоку — локально порожній рядок або наступна шапка, що перетинає його.
   Блоки можна розмістити зі зміщенням; лишайте порожню смугу між блоками. */
function isSharedArticleHeader(value) {
    return /^\d{7}(?:\d{2}[A-Z]{0,3})?$/i.test(String(value ?? '').trim());
}
function normalizeMaterialNote(material, note) {
    let m=String(material ?? '').trim(), n=String(note ?? '').trim();
    // «штир» не є потрібною приміткою; не видаляємо матеріал.
    n=n.replace(/(?:^|[\s;,])штир(?=$|[\s;,])/gi,' ').replace(/\s{2,}/g,' ').replace(/^[\s;,]+|[\s;,]+$/g,'');
    const alu=m.match(/^alu\s+(\d{8})$/i);
    if(alu){m=alu[1]; if(!/(?:^|\s)alu(?:$|\s)/i.test(n))n=[n,'Alu'].filter(Boolean).join(' ');}
    if(/^[AА]4[56](?=\b|\*)/i.test(m)){
        n=n.replace(/^(?:TS|Передмонтаж)\s*\d+$/i,'TS');
        if(!/(?:^|\s)TS(?:$|\s)/i.test(n))n=[n,'TS'].filter(Boolean).join(' ');
    }
    if(n===m && /^\d{8}$/.test(m)) n='';
    return {material:m,colD:n};
}
function parseSharedSheet(text, gid) {
    const all=parseCsvRows(text).map(row=>row.map(v=>String(v ?? '').trim()));
    const out=[], headers=[];
    const stationHeader=v=>!v||/^(?:станці[яї]|станція\s*\/.*|місце|station)$/i.test(v);
    const noteHeader=v=>/^(?:примітк|notes?)(?:.*)$/i.test(v||'');
    const marker=v=>String(v||'').toLowerCase()==='спільна';
    // Знаходимо всі шапки, а не лише верхню шапку цілої смуги.
    for(let r=0;r<all.length;r++){
        const row=all[r];
        for(let c=0;c<row.length;c++){
            if(!isSharedArticleHeader(row[c]))continue;
            if(c>0&&!stationHeader(row[c-1]))continue;
            const articles=[];let j=c;
            while(j<row.length&&isSharedArticleHeader(row[j])){articles.push({j,a:row[j]});j++;}
            // Після шапки має бути примітка (або порожня клітинка).
            if(row[j]&&!noteHeader(row[j])){c=j-1;continue;}
            const left=Math.max(0,c-1),stationCol=c===0?-1:c-1;
            headers.push({r,left,right:j,stationCol,articles,notesCol:j,id:String(gid)+':'+r+':'+left});
            c=j-1;
        }
    }
    const byRow=new Map();
    for(const h of headers){if(!byRow.has(h.r))byRow.set(h.r,[]);byRow.get(h.r).push(h);}
    // Кожен блок читається за власними колонками та власною висотою.
    for(const h of headers){
        sharedGroupsList.push({id:h.id,articles:h.articles.map(x=>x.a)});
        let location='';
        for(let r=h.r+1;r<all.length;r++){
            const row=all[r]||[];
            const overlap=(byRow.get(r)||[]).some(other=>other.left<=h.right&&other.right>=h.left);
            if(overlap)break;
            const local=Array.from({length:h.right-h.left+1},(_,j)=>row[h.left+j]||'');
            if(local.every(v=>!v)||local.some(marker))break;
            if(h.stationCol>=0&&row[h.stationCol])location=row[h.stationCol];
            const note=row[h.notesCol]||'';
            for(const {j,a} of h.articles){
                const cell=row[j]||'';
                if(!cell)continue;
                if(isPremontageName(location)&&cell.toLowerCase()===location.toLowerCase())continue;
                const normalized=normalizeMaterialNote(cell,note);
                out.push({station:location,...normalized,article:a,address:'',sourceGid:String(gid),shared:true,sharedGroup:h.id,sourceRefs:[{gid:String(gid),row:r+1,materialCol:j+1,noteCol:h.notesCol+1,stationCol:h.stationCol+1,stationOriginal:row[h.stationCol]||'',materialOriginal:cell,noteOriginal:note}]});
            }
        }
    }
    return out;
}
/*
    Ключ за цифрами: найдовша послідовність цифр у назві матеріалу
    (додатковий текст і короткі числа на кшталт "SP340" ігноруються).
*/
function digitKey(s) {
    const runs = String(s || "").match(/\d+/g);
    if (!runs) return "";
    let best = "";
    runs.forEach(x => {
        if (x.length > best.length) best = x;
    });
    return best.length >= 5 ? best : "";
}
function parseSearchCSV(parts) {
    sharedGroupsList = [];
    _actionsCache = {};
    _fullCodeMap = null;
    _isotapeSet = null;
    const modernRows = [];
    const warehouseRows = [];
    // Навіть якщо передали застарілі CSV, вони не потраплять до пошуку.
    for (const part of (Array.isArray(parts) ? parts : [{gid:NEW_AUDI_GID,text:parts}])) {
        const gid = String(part.gid || '');
        const csv = String(part.text || '');
        if (!csv.trim()) continue;
        if (SHARED_LAYOUT_GIDS.has(gid)) {
            modernRows.push(...parseSharedSheet(csv, gid));
        } else if (gid === ADDRESS_GID) {
            const addressRows=parseCsvRows(csv);
            for(let ri=0;ri<addressRows.length;ri++) {
                const cells=addressRows[ri], material=String(cells[1]||'').trim();
                if(!material)continue;
                warehouseRows.push({station:'',material,article:'',colD:String(cells[5]||'').trim(),
                    address:String(cells[4]||'').trim(),sourceGid:ADDRESS_GID,
                    sourceRefs:[{gid:ADDRESS_GID,row:ri+1,materialCol:2,addressCol:5,noteCol:6,materialOriginal:material,noteOriginal:String(cells[5]||'').trim()}]});
            }
        }
    }
    // Єдине джерело адрес — «Адреса Складу». Точний текст має пріоритет;
    // за номером шукаємо тільки повний збіг, без часткових збігів.
    const addrMap = new Map(), addrByDigits = new Map();
    for (const row of warehouseRows) {
        if (!row.address) continue;
        const m = row.material, k = digitKey(m);
        if (!addrMap.has(m)) addrMap.set(m, row.address);
        if (k) {
            const addresses = addrByDigits.get(k) || new Set();
            addresses.add(row.address);
            addrByDigits.set(k, addresses);
        }
    }
    for (const row of modernRows) {
        const candidates = addrByDigits.get(digitKey(row.material));
        row.address = addrMap.get(row.material) ||
            (candidates?.size === 1 ? [...candidates][0] : '');
    }
    searchData = mergeTwisted157Rows([...modernRows, ...warehouseRows]);
}
/* ==================== CACHE ==================== */
function gidCacheKey(gid) {
    // Зберігаємо кеш нових аркушів із v251; старий основний кеш не читаємо.
    return CACHE_KEY_SEARCH + "_" + gid;
}
/*
   ШВИДКИЙ СТАРТ:
   Спочатку даємо браузеру намалювати інтерфейс. Читання кешу,
   розбір усіх CSV та побудова груп запускаються після першого кадру,
   щоб важкі таблиці не блокували появу пошуку.
*/
function initializeCachedSearch() {
    let cachedSearch = [];
    try {
        cachedSearch = SEARCH_GIDS.map(g => ({
            gid: g,
            text: localStorage.getItem(gidCacheKey(g)) || ""
        })).filter(part => part.text.trim());
    } catch (_) {}

    if (cachedSearch.length) {
        parseSearchCSV(cachedSearch);
        if (input.value) search();
    }
    refreshArticleGroups();
}

/* ==================== СВІЖІ ДАНІ ==================== */
function fetchSearchData() {
    const stamp = Date.now();
    Promise.all(
        SEARCH_GIDS.map(gid =>
            fetch(
                `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/export?format=csv&gid=${gid}&t=` +
                stamp
            )
                .then(r => r.ok ? r.text() : null)
                .then(t => {
                    /* Відсікаємо порожні відповіді та HTML-сторінки помилок */
                    if (
                        t === null ||
                        !t.trim() ||
                        /^\s*</.test(t)
                    ) {
                        return null;
                    }
                    return t;
                })
                .catch(() => null)
        )
    ).then(texts => {
        let changed = false;
        texts.forEach((t, i) => {
            if (t === null) return;
            const key = gidCacheKey(SEARCH_GIDS[i]);
            if (localStorage.getItem(key) !== t) {
                localStorage.setItem(key, t);
                changed = true;
            }
        });
        if (texts.some(t => t !== null)) {
            localStorage.setItem(
                CACHE_KEY_SEARCH_TIME,
                Date.now().toString()
            );
        }
        if (!changed) {
            /* Дані не змінились — нічого не перебудовуємо */
            return;
        }
        const all = SEARCH_GIDS.map(g => ({
            gid: g,
            text:
                localStorage.getItem(gidCacheKey(g)) ||
                ""
        }));
        parseSearchCSV(all);
        refreshArticleGroups();
        if (input.value) {
            search();
        }
    });
}
/* Запуск після того, як браузер показав готовий каркас сторінки. */
if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => {
        setTimeout(() => {
            initializeCachedSearch();
            /* Мережеве оновлення стартує після показу кешованого інтерфейсу. */
            setTimeout(fetchSearchData, 0);
        }, 0);
    });
} else {
    setTimeout(() => {
        initializeCachedSearch();
        setTimeout(fetchSearchData, 0);
    }, 0);
}
/* ==================== HTML ESCAPE ==================== */
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}
function highlight(text, v, fromEnd) {
    const safe = escapeHtml(text);
    if (!v) return safe;
    const lower =
        text.toLowerCase();
    if (fromEnd) {
        /* Кінець рахуємо без пробілів наприкінці ("SP340 15818931 ") */
        const endLen = lower.replace(/\s+$/, "").length;
        if (!lower.slice(0, endLen).endsWith(v)) {
            return safe;
        }
        return escapeHtml(text.slice(0, endLen - v.length)) +
            '<mark class="hl">' +
            escapeHtml(text.slice(endLen - v.length, endLen)) +
            '</mark>' +
            escapeHtml(text.slice(endLen));
    } else {
        if (!lower.startsWith(v)) {
            return safe;
        }
        return '<mark class="hl">' +
            escapeHtml(text.slice(0, v.length)) +
            '</mark>' +
            escapeHtml(text.slice(v.length));
    }
}
/* ==================== СТАНЦІЇ ==================== */
const STATIONS_PER_LINE = 5;
function buildStationsHtml(stationHtmlArr) {
    const lines = [];
    for (
        let i = 0;
        i < stationHtmlArr.length;
        i += STATIONS_PER_LINE
    ) {
        lines.push(
            stationHtmlArr
                .slice(i, i + STATIONS_PER_LINE)
                .join(" | ")
        );
    }
    const readableStations =
        stationHtmlArr
            .map(station =>
                `<span class="station-chip">${station}</span>`
            )
            .join("");
    return `
        <span class="station-list-classic">
            ${lines.join("<br>")}
        </span>
        <span class="station-list-readable">
            ${readableStations}
        </span>
    `;
}
/* ==================== НОМЕР АРТИКУЛУ ==================== */
/*
    "7370112/013" — це ДВА артикули (7370112 і 7370013), а не стан.
    У читабельному вигляді вони йдуть в ОДНОМУ рядку один під одним
    (станції справа — спільні), кожен зі своїм станом. Скорочена частина
    без власного стану успадковує стан першого артикулу.
*/
function readableMultiArticleHtml(art, v, isNumOnly, isSpecialSearch) {
    const parts = String(art)
        .split("/")
        .map(p => normalizeArticlePart(p))
        .filter(Boolean);
    const first = parts[0] || "";
    const firstBase =
        /^\d{7}/.test(first) ? first.slice(0, 7) : first;
    const firstTail = first.slice(firstBase.length);
    const prefix =
        /^\d{4,}$/.test(firstBase)
            ? firstBase.slice(0, -3)
            : "";
    const items = parts.map((p, i) => {
        if (i === 0) {
            return { base: firstBase, tail: firstTail };
        }
        const m = p.match(/^(\d{1,3})(\D.*)?$/);
        if (m && prefix) {
            return {
                base: prefix + m[1].padStart(3, "0"),
                tail: m[2] || firstTail
            };
        }
        const b = /^\d{7}/.test(p) ? p.slice(0, 7) : p;
        return { base: b, tail: p.slice(b.length) };
    });
    const baseHtmlOf = base => {
        if (
            !isSpecialSearch && v && isNumOnly &&
            base.toLowerCase().endsWith(v)
        ) {
            const idx = base.length - v.length;
            return escapeHtml(base.slice(0, idx)) +
                '<mark class="hl">' +
                escapeHtml(base.slice(idx)) +
                '</mark>';
        }
        if (
            !isSpecialSearch && v && !isNumOnly &&
            base.toLowerCase().startsWith(v)
        ) {
            return '<mark class="hl">' +
                escapeHtml(base.slice(0, v.length)) +
                '</mark>' +
                escapeHtml(base.slice(v.length));
        }
        return escapeHtml(base);
    };
    const favs = new Set(loadArticleFavorites());
    return '<span class="art-r-stack">' +
        items.map(it =>
            '<span class="art-r' +
            (favs.has(it.base) ? ' art-r-fav' : '') + '">' +
            `<span class="art-r-base">${baseHtmlOf(it.base)}</span>` +
            (it.tail
                ? `<span class="art-r-stan">${escapeHtml(it.tail)}</span>`
                : '') +
            '</span>'
        ).join('') +
        '</span>';
}
function renderArticleNumber(
    art,
    v,
    isNumOnly,
    isSpecialSearch,
    fancy
) {
    let matchStart = -1;
    let matchEnd = -1;
    if (!isSpecialSearch && v) {
        const lower =
            art.toLowerCase();
        if (isNumOnly) {
            if (lower.endsWith(v)) {
                matchStart =
                    art.length - v.length;
                matchEnd =
                    art.length;
            }
        } else {
            if (lower.startsWith(v)) {
                matchStart = 0;
                matchEnd = v.length;
            }
        }
    }
    function part(s, e) {
        const str = art.slice(s, e);
        if (matchStart === -1) {
            return escapeHtml(str);
        }
        const overlapStart =
            Math.max(s, matchStart);
        const overlapEnd =
            Math.min(e, matchEnd);
        if (overlapStart >= overlapEnd) {
            return escapeHtml(str);
        }
        let out = '';
        if (overlapStart > s) {
            out += escapeHtml(
                art.slice(s, overlapStart)
            );
        }
        out +=
            '<mark class="hl">' +
            escapeHtml(
                art.slice(
                    overlapStart,
                    overlapEnd
                )
            ) +
            '</mark>';
        if (overlapEnd < e) {
            out += escapeHtml(
                art.slice(overlapEnd, e)
            );
        }
        return out;
    }
    const len = art.length;
    const g1end =
        Math.min(4, len);
    const g2end =
        Math.min(7, len);
    let html;
    if (len <= 4) {
        html = `<span class="art-g1">${part(0, len)}</span>`;
    } else {
        html =
            `<span class="art-g1">${part(0, g1end)}</span>`;
        html +=
            `<span class="art-g2">${part(g1end, g2end)}</span>`;
        if (len > 7) {
            html +=
                `<span class="art-g3">${part(g2end, len)}</span>`;
        }
    }
    if (!fancy) {
        return html;
    }
    /* Кілька артикулів в одному записі (через "/") — в одній рамці */
    if (String(art).includes("/")) {
        return `<span class="art-classic">${html}</span>` +
            `<span class="art-readable">${readableMultiArticleHtml(art, v, isNumOnly, isSpecialSearch)}</span>`;
    }
    /* Читабельний варіант: як у шапці рівня — артикул + дрібний сірий стан, в рамці */
    const favBase = expandArticleValue(art)[0];
    const isFav =
        Boolean(favBase) &&
        loadArticleFavorites().includes(favBase);
    let readable =
        '<span class="art-r' +
        (isFav ? ' art-r-fav' : '') + '">';
    readable +=
        `<span class="art-r-base">${part(0, g2end)}</span>`;
    if (len > 7) {
        readable +=
            `<span class="art-r-stan">${part(g2end, len)}</span>`;
    }
    readable += '</span>';
    return `<span class="art-classic">${html}</span>` +
        `<span class="art-readable">${readable}</span>`;
}
/* ==================== СПИСОК ОЧІКУВАННЯ ==================== */
const CACHE_KEY_WAITLIST =
    "materialWaitlist";
function loadWaitlist() {
    try {
        return JSON.parse(
            localStorage.getItem(
                CACHE_KEY_WAITLIST
            ) || "[]"
        );
    } catch (e) {
        return [];
    }
}
const CACHE_KEY_WL_LOG = "waitlistHistory";
window.isMaterialFavoritesAdmin = () => adminMode;
window.getLocalMaterialFavorites = () => adminMode ? loadWaitlist() : [];
window.favoriteSyncNotice = message => showAccessToast(message);
function loadWaitlistLog() {
    try {
        const v = JSON.parse(
            localStorage.getItem(CACHE_KEY_WL_LOG) || "[]"
        );
        return Array.isArray(v) ? v : [];
    } catch (e) {
        return [];
    }
}
function pushWaitlistLog(texts) {
    if (!texts.length) return;
    try {
        const log = loadWaitlistLog();
        const t = Date.now();
        texts.forEach(x => log.unshift({ t, text: x }));
        localStorage.setItem(
            CACHE_KEY_WL_LOG,
            JSON.stringify(log.slice(0, 10))
        );
    } catch (e) {
        /* Історія не має блокувати роботу */
    }
}
function wlLabel(item) {
    let l =
        (item.kind ? item.kind + ' ' : '') +
        String(item.material || '');
    if (item.kind && item.station) {
        l += ' ст. ' + item.station;
    }
    const k = String(item.key || '');
    if (k.startsWith('pm|') || k.startsWith('spts|')) {
        l += ' (арт. ' + k.split('|')[1] + ')';
    }
    return l.trim();
}
function wlDiffTexts(prev, next) {
    const prevMap = new Map(prev.map(i => [i.key, i]));
    const nextMap = new Map(next.map(i => [i.key, i]));
    const out = [];
    const added = [];
    const removed = [];
    next.forEach(i => {
        const o = prevMap.get(i.key);
        if (!o) {
            added.push(i);
            return;
        }
        const oq = o.qty ? String(o.qty) : '';
        const nq = i.qty ? String(i.qty) : '';
        const oc = String(o.comment || '').trim();
        const nc = String(i.comment || '').trim();
        if (oq !== nq) {
            out.push(
                'Змінено: ' + wlLabel(i) + ' · ' +
                (oq ? oq + ' → ' : '') +
                (nq || 'без кількості')
            );
        } else if (oc !== nc) {
            out.push(
                'Коментар: ' + wlLabel(i) +
                (nc ? '' : ' (прибрано)')
            );
        }
    });
    prev.forEach(o => {
        if (!nextMap.has(o.key)) removed.push(o);
    });
    if (added.length > 2) {
        out.push('Додано: ' + added.length + ' позицій');
    } else {
        added.forEach(i =>
            out.push(
                'Додано: ' + wlLabel(i) +
                (i.qty ? ' · ' + i.qty : '')
            )
        );
    }
    if (removed.length > 2) {
        out.push('Видалено: ' + removed.length + ' позицій');
    } else {
        removed.forEach(o =>
            out.push(
                'Видалено: ' + wlLabel(o) +
                (o.qty ? ' · ' + o.qty : '')
            )
        );
    }
    return out;
}
/* Останнє видалення (все, що прибрано одним натисканням) — для кнопки «Відновити» */
const WL_LAST_REMOVED_KEY = 'wlLastRemoved';
function loadLastRemoved() {
    try {
        const v = JSON.parse(localStorage.getItem(WL_LAST_REMOVED_KEY) || 'null');
        return v && Array.isArray(v.items) && v.items.length ? v : null;
    } catch (e) {
        return null;
    }
}
function saveWaitlist(list) {
    const prev = loadWaitlist();
    try {
        const nextKeys = new Set(list.map(i => i.key));
        const removedItems = prev.filter(i => !nextKeys.has(i.key));
        if (removedItems.length) {
            localStorage.setItem(
                WL_LAST_REMOVED_KEY,
                JSON.stringify({ t: Date.now(), items: removedItems })
            );
        }
    } catch (e) {}
    localStorage.setItem(
        CACHE_KEY_WAITLIST,
        JSON.stringify(list)
    );
    if (adminMode) window.queuePublicFavorites?.(prev, list);
    try {
        pushWaitlistLog(wlDiffTexts(prev, list));
    } catch (e) {
        /* Історія не має блокувати збереження */
    }
    /* Позначки «є в обраних» на панелі артикулів мають оновитись */
    try {
        articlesPageStack.forEach(st => { delete st.cachedHtml; });
    } catch (e) {}
}
function isInWaitlist(key) {
    return loadWaitlist()
        .some(item => item.key === key);
}
function toggleWaitlistItem(
    key,
    material,
    address,
    articlesPlain
) {
    const list = loadWaitlist();
    const idx =
        list.findIndex(
            item => item.key === key
        );
    if (idx >= 0) {
        list.splice(idx, 1);
    } else {
        list.push({
            key,
            material,
            address,
            articles: articlesPlain,
            comment: ""
        });
    }
    saveWaitlist(list);
    return idx < 0;
}
function escAttr(v) {
    return escapeHtml(v).replace(/"/g, '&quot;');
}
function sptsAttrs(key, kind, station, stations, material, addr) {
    return `data-spts-key="${escAttr(key)}" ` +
        `data-spts-kind="${escAttr(kind)}" ` +
        `data-spts-station="${escAttr(station)}" ` +
        `data-spts-stations="${escAttr((stations || []).join(','))}" ` +
        `data-spts-material="${escAttr(material)}" ` +
        `data-spts-addr="${escAttr(addr)}"`;
}
function sptsBadge(key) {
    const it = loadWaitlist().find(i => i.key === key);
    return it && it.qty
        ? `<span class="pm-qty-badge">${escapeHtml(it.qty)}</span>`
        : '';
}
function sptsCardKey(state, matName, matAddr) {
    return ['spts', state.article, state.action, '-', matName, matAddr]
        .join('|');
}
function sptsCardAttrs(state, matName, matAddr, stations) {
    return sptsAttrs(
        sptsCardKey(state, matName, matAddr),
        plainActionName(state.action),
        '',
        stations,
        matName,
        matAddr
    );
}
function toSearchAttr(material) {
    return `data-anav="to-search" data-material="${encodeURIComponent(material)}"`;
}
function setWaitlistComment(key, text) {
    const list = loadWaitlist();
    const idx =
        list.findIndex(
            item => item.key === key
        );
    if (idx >= 0) {
        list[idx].comment = text;
        saveWaitlist(list);
    }
}
let waitlistCardKeys = [];
/* Слово скорочується рівно настільки, наскільки не влізає (число лишається) */
function fitQtyText(el, full, overflowFn) {
    el.textContent = full;
    if (!overflowFn()) return;
    const pt = pmSplitQty(full);
    if (!pt.word || !/\D/.test(pt.word)) return;
    for (let n = pt.word.length - 1; n >= 1; n--) {
        el.textContent =
            pmJoinQty(pt.num, pt.word.slice(0, n) + '.');
        if (!overflowFn()) return;
    }
}
function fitRowQty(root) {
    root.querySelectorAll('.wr-slot .pm-qty-badge').forEach(b => {
        if (b.dataset.full === undefined) {
            b.dataset.full = b.textContent;
        }
        const slot = b.parentElement;
        b.textContent = b.dataset.full;
        if (!slot.clientWidth) return;
        fitQtyText(
            b,
            b.dataset.full,
            () => slot.scrollWidth > slot.clientWidth + 1
        );
    });
}
function fitWaitlistQty() {
    fitRowQty(waitlistBox);
    const shortMap = {
        'Відсутній': 'Відсут.',
        'Замовлено': 'Замовл.',
        'Доставляється': 'Доставл.'
    };
    waitlistBox.querySelectorAll('.waitlist-comment-text').forEach(c => {
        if (c.dataset.full === undefined) {
            c.dataset.full = c.textContent;
        }
        c.textContent = c.dataset.full;
        if (c.scrollWidth > c.clientWidth + 1) {
            const abbr = [
                [/відсутній/gi, 'відсут.'],
                [/замовлено/gi, 'замовл.'],
                [/доставляється/gi, 'доставл.']
            ];
            let t = c.dataset.full;
            abbr.forEach(([re, sh]) => {
                t = t.replace(re, m =>
                    m[0] === m[0].toUpperCase()
                        ? sh[0].toUpperCase() + sh.slice(1)
                        : sh
                );
            });
            c.textContent = t;
        }
    });
    waitlistBox.querySelectorAll('.waitlist-qty, .pm-qty-badge').forEach(q => {
        if (q.closest('.wr-slot')) return;
        if (q.dataset.full === undefined) {
            q.dataset.full = q.textContent;
        }
        const host =
            q.closest('.wire-row, .article-row, .pm-group-line, .result-top, .pm-group-item') ||
            q.parentElement;
        const hr = host.getBoundingClientRect();
        const over = () => {
            if (host.scrollWidth > host.clientWidth + 1) return true;
            if (q.getBoundingClientRect().height > 34) return true;
            if (host.getBoundingClientRect().height > 56) return true;
            let o = false;
            host.querySelectorAll('*').forEach(el => {
                if (el.getBoundingClientRect().right > hr.right + 1) o = true;
            });
            return o;
        };
        fitQtyText(q, q.dataset.full, over);
    });
}
function renderWaitlistPage() {
    const list = loadWaitlist();
    if (!list.length) {
        waitlistBox.innerHTML =
            '<div style="text-align:center; padding:40px; color:#aaa;">Список порожній</div>';
        waitlistCardKeys = [];
        return;
    }
    waitlistCardKeys = [];
    let html = "";
    /* Передмонтажі одного артикулу збираємо в один блок з артикулом зверху */
    const pmDone = new Set();
    list.forEach(item => {
        const pmArt = pmArticleOfItem(item);
        if (pmArt !== null) {
            if (pmDone.has(pmArt)) return;
            pmDone.add(pmArt);
            html += buildPmGroupHtml(
                pmArt,
                list.filter(
                    i => pmArticleOfItem(i) === pmArt
                )
            );
            return;
        }
        const idx =
            waitlistCardKeys.push(item.key) - 1;
        const hasComment =
            !!(
                item.comment &&
                item.comment.trim()
            );
        html += `
            <div class="result-card">
                <div
                    class="result-top"
                    data-pm-edit="${idx}" style="cursor:pointer;${item.qty ? ' margin-bottom:0;' : ''}">
                    <span class="result-material-badge">
                        <button
                            type="button"
                            class="select-btn selected wl-star-btn"
                            data-star-idx="${idx}"
                            aria-label="Прибрати з обраних">★</button>
                        <span class="box-icon ico">📦</span>
                        ${wireFieldForItem(escapeHtml(item.material),item)}
                    </span>
                    <div style="display:flex; align-items:center; gap:8px;">
                        ${item.qty
                            ? `<span class="waitlist-qty waitlist-qty-right">${escapeHtml(item.qty)}</span>`
                            : `<span class="result-address-new">${escapeHtml(item.address)}</span>`}
                    </div>
                </div>
        `;
        for (let art in item.articles) {
            /* Якщо введена кількість — артикули і станції не показуємо */
            if (item.qty) continue;
            const stationHtmlArr =
                uniqueDisplayStations(
                    item.articles[art]
                )
                    .map(st => escapeHtml(st));
            const stationsHtml =
                buildStationsHtml(
                    stationHtmlArr
                );
            html += `
                <div class="article-row">
                    <span class="article-number">
                        ${renderArticleNumber(
                            art,
                            "",
                            false,
                            true,
                            !item.qty
                        )}
                    </span>
                    <span class="article-stations">${stationsHtml}</span>
                </div>
            `;
        }
        if (hasComment) {
            html += `
                <div class="waitlist-divider"></div>
                <div
                    class="waitlist-comment-text"
                    data-pm-edit="${idx}"
                    style="cursor:pointer;">
                    ${escapeHtml(item.comment)}
                </div>
            `;
        }
        html += `</div>`;
    });
    waitlistBox.innerHTML = html;
    fitWaitlistQty();
}
/* ---------- Меню "Останні зміни" ---------- */
const wlMenuBtn = document.getElementById('wl-menu-btn');
const wlHistoryEl = document.getElementById('wl-history');
function fmtLogTime(ts) {
    const d = new Date(ts);
    const p = n => String(n).padStart(2, '0');
    return p(d.getDate()) + '.' + p(d.getMonth() + 1) +
        ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
/* ---------- Статистика тривалості дотиків ---------- */
const TAP_STATS_KEY = 'tapStats';
function loadTapStats() {
    try {
        const a = JSON.parse(localStorage.getItem(TAP_STATS_KEY) || '[]');
        return Array.isArray(a) ? a : [];
    } catch (_) { return []; }
}
function saveTapStat(ms) {
    try {
        const a = loadTapStats();
        a.push(Math.round(ms));
        while (a.length > 300) a.shift();
        localStorage.setItem(TAP_STATS_KEY, JSON.stringify(a));
    } catch (_) {}
}
let tapT0 = 0, tapX = 0, tapY = 0, tapMoved = false;
document.addEventListener('touchstart', e => {
    if (!e.touches || e.touches.length !== 1) { tapT0 = 0; return; }
    tapT0 = performance.now();
    tapX = e.touches[0].clientX;
    tapY = e.touches[0].clientY;
    tapMoved = false;
}, { capture: true, passive: true });
document.addEventListener('touchmove', e => {
    if (!tapT0 || !e.touches.length) return;
    if (
        Math.abs(e.touches[0].clientX - tapX) > 10 ||
        Math.abs(e.touches[0].clientY - tapY) > 10
    ) tapMoved = true;
}, { capture: true, passive: true });
document.addEventListener('touchend', () => {
    if (tapT0 && !tapMoved) {
        const d = performance.now() - tapT0;
        if (d < 3000) saveTapStat(d);
    }
    tapT0 = 0;
}, { capture: true, passive: true });
function tapStatsRow(label, arr) {
    if (!arr.length) {
        return `<div class="wl-history-row"><span class="wl-history-text">${label}: —</span></div>`;
    }
    const a = [...arr].sort((x, y) => x - y);
    const q = f => a[Math.min(a.length - 1, Math.floor(f * a.length))];
    const avg = Math.round(a.reduce((x, y) => x + y, 0) / a.length);
    return `<div class="wl-history-row"><span class="wl-history-text">${label} (${a.length}): сер. ${avg} мс · мед. ${q(0.5)} · 90% ${q(0.9)} · макс ${a[a.length - 1]}</span></div>`;
}
function renderTapStatsHtml() {
    const all = loadTapStats();
    const taps = all.filter(d => d < PM_LONG_PRESS_MS);
    return '<div class="wl-history-title" style="margin-top:10px;">Тривалість дотиків</div>' +
        tapStatsRow('Тапи', taps) +
        '<div class="wl-history-row"><button type="button" id="tap-stats-reset" style="border:0;background:none;color:#888;font-size:12px;padding:4px 0;">Скинути статистику</button></div>';
}
function renderWaitlistLog() {
    const log = loadWaitlistLog();
    wlHistoryEl.innerHTML =
        '<div class="wl-history-title">Останні зміни</div>' +
        (log.length
            ? log.map(r => `
                <div class="wl-history-row">
                    <span class="wl-history-time">${fmtLogTime(r.t)}</span>
                    <span class="wl-history-text">${escapeHtml(r.text)}</span>
                </div>`).join('')
            : '<div class="wl-history-empty">Змін ще немає</div>') +
        renderTapStatsHtml();
    const lr = loadLastRemoved();
    const restoreHtml =
        '<div class="wl-history-row"><button type="button" id="wl-restore-btn" ' +
        (lr ? '' : 'disabled ') +
        'style="width:100%;border:1px solid #c7d2fe;background:' + (lr ? '#eef2ff' : '#f3f4f6') +
        ';color:' + (lr ? '#4338ca' : '#9ca3af') +
        ';border-radius:10px;padding:9px 6px;font-size:14px;font-weight:800;">' +
        (lr ? 'Відновити останні видалені (' + lr.items.length + ')' : 'Немає що відновлювати') +
        '</button></div>';
    wlHistoryEl.innerHTML = restoreHtml + wlHistoryEl.innerHTML;
    const restoreBtn = document.getElementById('wl-restore-btn');
    if (restoreBtn && lr) restoreBtn.onclick = ev => {
        ev.stopPropagation();
        const cur = loadWaitlist();
        const have = new Set(cur.map(i => i.key));
        const back = lr.items.filter(i => !have.has(i.key));
        saveWaitlist([...cur, ...back]);
        try { localStorage.removeItem(WL_LAST_REMOVED_KEY); } catch (_) {}
        renderWaitlistPage();
        renderWaitlistLog();
    };
    const rb = document.getElementById('tap-stats-reset');
    if (rb) rb.onclick = ev => {
        ev.stopPropagation();
        try { localStorage.removeItem(TAP_STATS_KEY); } catch (_) {}
        renderWaitlistLog();
    };
}
function setWaitlistLogOpen(open) {
    wlHistoryEl.classList.toggle('hidden', !open);
    wlMenuBtn.classList.toggle('open', open);
    wlMenuBtn.setAttribute('aria-expanded', String(open));
    if (open) renderWaitlistLog();
}
wlMenuBtn.addEventListener('click', e => {
    e.stopPropagation();
    setWaitlistLogOpen(wlHistoryEl.classList.contains('hidden'));
});
document.addEventListener('click', e => {
    if (wlHistoryEl.classList.contains('hidden')) return;
    if (
        e.target.closest('#wl-history') ||
        e.target.closest('#wl-menu-btn')
    ) {
        return;
    }
    setWaitlistLogOpen(false);
});
/* Ключ передмонтажу: "pm|артикул|назва" → повертає артикул (або null) */
function pmArticleOfItem(item) {
    const k = String((item && item.key) || "");
    if (k.startsWith('pm|') || k.startsWith('spts|')) {
        const art = k.split('|')[1];
        return art ? art : null;
    }
    /* Звичайний матеріал: у блок артикулу лише якщо введена кількість і артикул один; зірочка без кількості лишається окремою карткою */
    if (!item) return null;
    if (!item.qty || !item.articles) return null;
    const keys = Object.keys(item.articles);
    if (keys.length !== 1) return null;
    const arts = expandArticleValue(keys[0]);
    return arts.length === 1 && arts[0] ? arts[0] : null;
}
/* Сортування блоку артикулу на сторінці обраних: '' | 'pm' | 'wire' | 'pmwire' */
const WL_SORT_KEY = 'wlSortMode';
let wlSortMode = '';
try {
    const v = localStorage.getItem(WL_SORT_KEY);
    if (v === 'pm' || v === 'wire' || v === 'pmwire') wlSortMode = v;
} catch (e) {}
function wlSortButtonsHtml() {
    const b = (m, t) =>
        `<button type="button" class="wl-sort-btn${wlSortMode === m ? ' active' : ''}" data-wl-sort="${m}" aria-pressed="${wlSortMode === m}">${t}</button>`;
    return `<div class="wl-sort-row">${b('pm', 'Передмонтаж')}${b('wire', 'Провід')}${b('pmwire', 'Проводи передмонтажів')}</div>`;
}
function buildPmGroupHtml(article, items) {
    let html = `
        <div class="result-card pm-flat">
            <div class="pm-group-article">
                <span class="pm-group-article-frame${isArticleFavorite(article) ? ' art-r-fav' : ''}">${articleHeadHtml(article)}</span>
                <button
                    class="pm-group-clear-btn"
                    data-pm-clear="${escapeHtml(article)}">
                    Очистити
                </button>
            </div>
            ${wlSortButtonsHtml()}
    `;
    const renderItem = (item, first) => {
        const idx =
            waitlistCardKeys.push(item.key) - 1;
        const hasComment =
            !!(
                item.comment &&
                item.comment.trim()
            );
        const isPm = String(item.key).startsWith('pm|');
        const kindStations =
            item.station
                ? [item.station]
                : (item.stations || []);
        const stTxt = kindStations.length
            ? 'ст. ' + kindStations.map(st => escapeHtml(st)).join(', ')
            : '';
        const kindHtml = item.kind
            ? `<span class="pm-group-kind">${
                item.kind === 'Проводи'
                    ? stTxt
                    : escapeHtml(item.kind) + (stTxt ? ' · ' + stTxt : '')
            }</span>`
            : '';
        const addrHtml =
            !isPm && !item.qty && item.address
                ? `<span class="pm-group-addr">${escapeHtml(item.address)}</span>`
                : '';
        return `
            <div
                class="pm-group-item${first ? '' : ' pm-group-sep'}"
                data-pm-edit="${idx}">
                <div class="pm-group-line">
                    <span class="pm-group-name">
                        ${wireFieldForItem(escapeHtml(item.material),item)}${kindHtml}
                    </span>
                    <span class="pm-group-right">
                        ${addrHtml}
                        ${item.qty
                            ? `<span class="waitlist-qty">${escapeHtml(item.qty)}</span>`
                            : ''}
                    </span>
                </div>
                ${hasComment
                    ? `<div class="waitlist-comment-text">${escapeHtml(item.comment)}</div>`
                    : ''}
            </div>
        `;
    };
    /* Структура як у «Списку»: станції, передмонтажі під своєю станцією, без станції — внизу */
    const listMap = new Map();
    const groupStation = new Map();
    try {
        computeArticleList(article).forEach(li => {
            listMap.set(li.key, li);
            /* станція передмонтажу = станція його першого проводу (як у «Списку») */
            if (li.order === 3 && !groupStation.has(li.group) &&
                li.station && li.station !== '—') {
                groupStation.set(li.group, li.station);
            }
        });
    } catch (e) {}
    const cmpU = (x, y) =>
        String(x).localeCompare(
            String(y),
            'uk',
            { numeric: true, sensitivity: 'base' }
        );
    const hasStn = v => !!v && v !== '—';
    const inList = [];
    const other = [];
    let resolveSt = null;
    items.forEach(it => {
        const li = listMap.get(it.key);
        if (li) {
            inList.push({ it, li });
        } else if (String(it.key).startsWith('spts|') && it.kind) {
            /* Позиція зі списку, якої немає в поточному розрахунку (інший префікс тощо): розкладаємо за власними даними */
            const kp = String(it.key).split('|');
            const act = kp[2] || '';
            const order =
                act.startsWith('pm:') ? 3
                : it.kind === 'SP' ? 1
                : it.kind === 'TS' ? 2
                : 0;
            const st =
                it.station ||
                (Array.isArray(it.stations) && it.stations.length === 1 ? it.stations[0] : '');
            inList.push({
                it,
                li: {
                    order,
                    group: act.startsWith('pm:') ? act.slice(3) : '',
                    kind: order === 3 ? it.kind : (order === 0 ? 'Проводи' : it.kind),
                    station: st || '',
                    material: it.material || '',
                    address: it.address || '',
                    key: it.key
                }
            });
        } else if (String(it.key).startsWith('pm|')) {
            /* Передмонтаж цілком: рядок у списку з назвою передмонтажу замість матеріалу */
            if (!resolveSt) {
                try {
                    resolveSt = buildPmStationResolver(article);
                } catch (e) {
                    resolveSt = () => '';
                }
            }
            const cat = String(it.key).split('|').slice(2).join('|');
            inList.push({
                it,
                isGroup: true,
                li: {
                    order: 4,
                    group: cat,
                    kind: '',
                    station: resolveSt(cat) || groupStation.get(cat) || '',
                    material: premontageShortName(cat),
                    address: '',
                    key: it.key
                }
            });
        } else {
            other.push(it);
        }
    });
    const grp = inList
        .filter(x => x.isGroup)
        .sort((x, y) => cmpU(x.li.material, y.li.material));
    const regular = inList
        .filter(x => x.li.order !== 3 && !x.isGroup)
        .sort((x, y) =>
            (x.li.order - y.li.order) ||
            cmpU(x.li.material, y.li.material)
        );
    const pm = inList.filter(x => x.li.order === 3 && !x.isGroup);
    const groupsOf = arr => {
        const map = new Map();
        arr.forEach(x => {
            if (!map.has(x.li.group)) map.set(x.li.group, []);
            map.get(x.li.group).push(x);
        });
        return [...map.entries()]
            .sort((x, y) => cmpU(x[0], y[0]))
            .map(([group, list]) => ({
                group,
                list: list.sort((x, y) =>
                    cmpU(x.li.material, y.li.material)
                )
            }));
    };
    const renderListRow = x => {
        const idx =
            waitlistCardKeys.push(x.it.key) - 1;
        const li = x.li;
        const hasComment =
            !!(x.it.comment && x.it.comment.trim());
        return `
            <div
                class="wire-row"
                data-pm-edit="${idx}"
                style="cursor:pointer; display:grid; grid-template-columns:34px minmax(0,1fr) auto; align-items:center;">
                <span class="wire-name">
                    ${hasStn(li.station) ? escapeHtml(li.station) : ''}
                </span>
                <span class="qty-slot wr-slot" style="font-size:16px; font-weight:800; color:#111;">
                    <span class="wr-name">${wireFieldForItem(escapeHtml(li.material),x.it)}${(!li.kind || li.kind === 'Проводи') ? '' : `<span class="level-head-tail"> ${escapeHtml(li.kind)}</span>`}</span>${x.it.qty ? `<span class="pm-qty-badge">${escapeHtml(x.it.qty)}</span>` : ''}
                </span>
                <span class="wire-location">
                    ${escapeHtml(li.address)}
                </span>
            </div>
            ${hasComment
                ? `<div class="waitlist-comment-text" style="margin-top:0;">${escapeHtml(x.it.comment)}</div>`
                : ''}
        `;
    };
    const groupHeader = g => `
        <div class="list-group-head">
            <span style="font-size:14px; font-weight:800; color:#4338ca; white-space:nowrap;">${escapeHtml(premontageShortName(g.group))}</span>
            <span style="flex:1; height:1px; background:#c7d2fe;"></span>
        </div>
    `;
    const divider = '';
    let firstSection = true;
    const sectionStart = () => {
        if (!firstSection) html += divider;
        firstSection = false;
    };
    /* Сортування: вибране піднімаємо вгору (станції теж), решту опускаємо нижче; нічого не ховаємо (крім «Проводи передмонтажів») */
    /* «Передмонтаж» піднімає лише передмонтажі за назвою (рядок з назвою, без матеріалу всередині) */
    const isPmRel = x => !!x.isGroup || (x.li.order === 3 && !x.li.kind);
    const isWire = x => !x.isGroup && x.li.order === 0;
    const matcher =
        wlSortMode === 'pm' ? isPmRel
        : wlSortMode === 'wire' ? isWire
        : wlSortMode === 'pmwire' ? (x => !x.isGroup && x.li.order === 3)
        : null;
    /* Рядки блоку: station === null → без станції; pred — які рядки брати */
    const baseRows = (st, pred) => {
        const pick = arr => arr.filter(x =>
            (st === null ? !hasStn(x.li.station) : x.li.station === st) && pred(x)
        );
        const pmRows = [];
        groupsOf(pick(pm)).forEach(g => g.list.forEach(x => pmRows.push(x)));
        return [...pick(regular), ...pick(grp), ...pmRows];
    };
    /* Станції за зростанням, «без станції» — останні */
    const boxesFor = pred => {
        const sts = new Set();
        inList.forEach(x => {
            if (pred(x) && hasStn(x.li.station)) sts.add(x.li.station);
        });
        const out = [...sts].sort(cmpU).map(st => baseRows(st, pred));
        out.push(baseRows(null, pred));
        return out.filter(r => r.length);
    };
    const sections = [];
    if (!matcher) {
        sections.push(boxesFor(() => true));
    } else {
        sections.push(boxesFor(matcher));
        sections.push(boxesFor(x => !matcher(x)));
    }
    let anyRows = false;
    sections.forEach(boxes => {
        boxes.forEach(rows => {
            anyRows = true;
            sectionStart();
            html += '<div class="list-station-box">';
            rows.forEach(x => {
                html += renderListRow(x);
            });
            html += '</div>';
        });
    });
    if (other.length) {
        html += '<div class="list-station-box">';
        other.forEach((it, i) => {
            html += renderItem(it, i === 0);
        });
        html += '</div>';
    }
    html += `</div>`;
    return html;
}
/* ---------- «Чистий»: видалення свайпом зліва направо ---------- */
let cleanSwipedAt = 0;
let cleanSw = null;
function cleanDeleteItem(key) {
    if (key === undefined) return;
    saveWaitlist(loadWaitlist().filter(i => i.key !== key));
    renderWaitlistPage();
}
function cleanDeleteArticle(art) {
    if (!art) return;
    saveWaitlist(loadWaitlist().filter(i => pmArticleOfItem(i) !== art));
    articlesPageStack.forEach(st => { delete st.cachedHtml; });
    renderWaitlistPage();
}
waitlistBox.addEventListener('touchstart', e => {
    cleanSw = null;
    if (!cleanMode || pmQtyMode || !e.touches || e.touches.length !== 1) return;
    const t = e.touches[0];
    const head = e.target.closest('.pm-group-article');
    const row = e.target.closest('[data-pm-edit]');
    let el = null;
    let kind = '';
    if (head) {
        kind = 'article';
        el = head.closest('.result-card');
    } else if (row) {
        kind = 'item';
        const card = row.closest('.result-card');
        el = (card && !card.classList.contains('pm-flat')) ? card : row;
    }
    if (!el) return;
    cleanSw = { x: t.clientX, y: t.clientY, kind, el, row, head, active: false, dead: false, dx: 0 };
}, { passive: true });
waitlistBox.addEventListener('touchmove', e => {
    const c = cleanSw;
    if (!c || c.dead || !e.touches || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - c.x;
    const dy = t.clientY - c.y;
    if (!c.active) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { c.dead = true; return; }
        if (dx < -12) { c.dead = true; return; }
        if (!(dx > 12 && dx > Math.abs(dy) * 1.5)) return;
        c.active = true;
    }
    try { e.preventDefault(); } catch (_) {}
    c.dx = Math.max(0, dx);
    const w = waitlistBox.clientWidth || 360;
    c.el.style.transition = 'none';
    c.el.style.transform = `translateX(${c.dx}px)`;
    c.el.style.opacity = String(Math.max(0.25, 1 - c.dx / w));
}, { passive: false });
function cleanSwipeEnd(cancel) {
    const c = cleanSw;
    cleanSw = null;
    if (!c || !c.active) return;
    cleanSwipedAt = Date.now();
    const w = waitlistBox.clientWidth || 360;
    const done = !cancel && c.dx >= Math.max(90, w * 0.35);
    c.el.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
    if (!done) {
        c.el.style.transform = '';
        c.el.style.opacity = '';
        return;
    }
    c.el.style.transform = `translateX(${w}px)`;
    c.el.style.opacity = '0';
    setTimeout(() => {
        if (c.kind === 'article') {
            const b = c.head && c.head.querySelector('[data-pm-clear]');
            cleanDeleteArticle(b ? b.dataset.pmClear : '');
        } else {
            const idx = parseInt(c.row && c.row.dataset.pmEdit, 10);
            cleanDeleteItem(waitlistCardKeys[idx]);
        }
    }, 190);
}
waitlistBox.addEventListener('touchend', () => cleanSwipeEnd(false), { passive: true });
waitlistBox.addEventListener('touchcancel', () => cleanSwipeEnd(true), { passive: true });
/* Після свайпу не даємо спрацювати натисканню (правка кількості) */
waitlistBox.addEventListener('click', e => {
    if (Date.now() - cleanSwipedAt < 500) {
        e.preventDefault();
        e.stopPropagation();
    }
}, true);
waitlistBox.addEventListener('click', (e) => {
    const sortBtn = e.target.closest('[data-wl-sort]');
    if (sortBtn) {
        e.preventDefault();
        e.stopPropagation();
        const m = sortBtn.dataset.wlSort;
        wlSortMode = wlSortMode === m ? '' : m;
        try { localStorage.setItem(WL_SORT_KEY, wlSortMode); } catch (err) {}
        const sc = document.querySelector('#page-waitlist .scroll-area');
        const top = sc ? sc.scrollTop : 0;
        renderWaitlistPage();
        if (sc) sc.scrollTop = top;
        return;
    }
    const starBtn = e.target.closest('.wl-star-btn');
    if (starBtn) {
        if (pmQtyMode) return;
        const starKey =
            waitlistCardKeys[parseInt(starBtn.dataset.starIdx, 10)];
        if (starKey === undefined) return;
        saveWaitlist(
            loadWaitlist().filter(i => i.key !== starKey)
        );
        renderWaitlistPage();
        return;
    }
    const editRow =
        e.target.closest('[data-pm-edit]');
    if (editRow) {
        if (pmSkipWaitClick) {
            pmSkipWaitClick = false;
            return;
        }
        if (pmQtyMode) return;
        /* Тап по матеріалу = правка кількості */
        enterPmWaitlistEdit(parseInt(editRow.dataset.pmEdit, 10));
        return;
    }
    if (pmQtyMode) return;
    const clearBtn =
        e.target.closest('[data-pm-clear]');
    if (clearBtn) {
        const art = clearBtn.dataset.pmClear;
        saveWaitlist(
            loadWaitlist().filter(
                i => pmArticleOfItem(i) !== art
            )
        );
        articlesPageStack.forEach(st => {
            delete st.cachedHtml;
        });
        renderWaitlistPage();
        return;
    }
    const removeBtn =
        e.target.closest(
            '.waitlist-remove-btn'
        );
    if (removeBtn) {
        const key =
            waitlistCardKeys[
                parseInt(
                    removeBtn.dataset.idx,
                    10
                )
            ];
        if (key === undefined) return;
        const list =
            loadWaitlist()
                .filter(
                    item => item.key !== key
                );
        saveWaitlist(list);
        renderWaitlistPage();
        return;
    }
    const toggleBtn =
        e.target.closest(
            '.comment-toggle-btn'
        );
    if (toggleBtn) {
        const idx =
            toggleBtn.dataset.idx;
        const area =
            waitlistBox.querySelector(
                `.comment-edit-area[data-idx="${idx}"]`
            );
        if (area) {
            area.classList.toggle(
                'hidden'
            );
            if (
                !area.classList.contains(
                    'hidden'
                )
            ) {
                const ta =
                    area.querySelector(
                        '.comment-textarea'
                    );
                if (ta) ta.focus();
            }
        }
        return;
    }
    const saveBtn =
        e.target.closest(
            '.comment-save-btn'
        );
    if (saveBtn) {
        const idx =
            parseInt(
                saveBtn.dataset.idx,
                10
            );
        const key =
            waitlistCardKeys[idx];
        if (key === undefined) return;
        const textarea =
            waitlistBox.querySelector(
                `.comment-textarea[data-idx="${idx}"]`
            );
        const text =
            textarea
                ? textarea.value
                : "";
        setWaitlistComment(
            key,
            text
        );
        renderWaitlistPage();
        return;
    }
});
window.refreshSearchAfterSheetEdit = fetchSearchData;
/* ==================== ПОШУКОВІ ЗІРОЧКИ ==================== */
let searchCardKeys = [];
let searchResultLookup = {};
resultBox.addEventListener('click', (e) => {
    if (!adminMode) return;
    const pick =
        e.target.closest('.mat-pick');
    if (pick) {
        /* Тап по матеріалу = ввід кількості */
        if (
            pmSkipWaitClick ||
            currentPage !== SEARCH_PAGE_INDEX ||
            qtyMode ||
            pmQtyMode
        ) return;
        const pickKey =
            searchCardKeys[parseInt(pick.dataset.idx, 10)];
        if (pickKey === undefined) return;
        enterPmSearchMode(pickKey, pick);
        return;
    }
    const btn =
        e.target.closest('.select-btn');
    if (!btn) return;
    const key =
        searchCardKeys[
            parseInt(
                btn.dataset.idx,
                10
            )
        ];
    if (key === undefined) return;
    const data =
        searchResultLookup[key];
    if (!data) return;
    const nowSelected =
        toggleWaitlistItem(
            key,
            data.material,
            data.address,
            data.articles
        );
    /* Дві зірочки (читабельний / класичний) тримаємо синхронними */
    resultBox
        .querySelectorAll(
            `.select-btn[data-idx="${btn.dataset.idx}"]`
        )
        .forEach(b => {
            b.classList.toggle(
                'selected',
                nowSelected
            );
            b.textContent =
                nowSelected ? '★' : '☆';
        });
});
/* ==================== КІЛЬКІСТЬ → ОБРАНЕ ==================== */
const qtyBar = document.getElementById('qty-bar');
const qtyComment = document.getElementById('qty-comment');
function enterQtyMode(key, cardEl) {
    const data = searchResultLookup[key];
    if (!data) return;
    if (!qtyMode) {
        qtySavedInput = input.value;
    }
    qtyMode = true;
    qtyKey = key;
    if (qtyCardEl) {
        qtyCardEl.classList.remove('qty-target');
    }
    qtyCardEl = cardEl || null;
    if (qtyCardEl) {
        qtyCardEl.classList.add('qty-target');
    }
    setFilterPanelOpen(false);
    const existing =
        loadWaitlist().find(item => item.key === key);
    qtyComment.value =
        existing && existing.comment
            ? existing.comment
            : "";
    qtyComment.classList.toggle(
        'hidden',
        !qtyComment.value
    );
    qtyBar.classList.remove('hidden');
    input.classList.add('qty-mode');
    input.value = "";
    kbWrapper.classList.remove('hidden');
}
function exitQtyMode() {
    if (!qtyMode) return;
    qtyMode = false;
    qtyKey = null;
    qtyBar.classList.add('hidden');
    qtyComment.blur();
    qtyComment.value = "";
    qtyComment.classList.add('hidden');
    input.classList.remove('qty-mode');
    input.value = qtySavedInput;
    qtySavedInput = "";
    if (qtyCardEl) {
        qtyCardEl.classList.remove('qty-target');
        qtyCardEl = null;
    }
}
function addWaitlistWithQty(key, data, qty, comment) {
    const list = loadWaitlist();
    const idx =
        list.findIndex(item => item.key === key);
    if (idx >= 0) {
        list[idx].qty = qty;
        list[idx].comment = comment;
    } else {
        list.push({
            key,
            material: data.material,
            address: data.address,
            articles: data.articles || {},
            kind: data.kind,
            station: data.station,
            stations: data.stations,
            qty,
            comment
        });
    }
    saveWaitlist(list);
}
function confirmQty() {
    if (!qtyMode) return;
    const raw = input.value.trim();
    const qty = parseInt(raw, 10);
    if (!/^\d+$/.test(raw) || !(qty > 0)) {
        input.style.borderColor = '#ef4444';
        setTimeout(() => {
            input.style.borderColor = '';
        }, 600);
        return;
    }
    const data = searchResultLookup[qtyKey];
    if (!data) {
        exitQtyMode();
        return;
    }
    addWaitlistWithQty(
        qtyKey,
        data,
        qty,
        qtyComment.value.trim()
    );
    const cardIdx = searchCardKeys.indexOf(qtyKey);
    resultBox
        .querySelectorAll(
            `.select-btn[data-idx="${cardIdx}"]`
        )
        .forEach(b => {
            b.classList.add('selected');
            b.textContent = '★';
        });
    exitQtyMode();
}
/* ==================== MERGE ARTICLE ==================== */
function mergeAbbreviatedArticles(articleMap) {
    const arts =
        Object.keys(articleMap);
    const fullArts =
        arts.filter(
            a => a.length > 3
        );
    const shortArts =
        arts.filter(
            a => a.length <= 3
        );
    if (!shortArts.length) {
        return articleMap;
    }
    const fullByLast3 = {};
    fullArts.forEach(a => {
        const last3 =
            a.slice(-3);
        if (!fullByLast3[last3]) {
            fullByLast3[last3] = a;
        }
    });
    const merged = {};
    fullArts.forEach(a => {
        merged[a] =
            new Set(articleMap[a]);
    });
    shortArts.forEach(shortArt => {
        const target =
            fullByLast3[shortArt];
        if (target) {
            articleMap[shortArt]
                .forEach(st =>
                    merged[target].add(st)
                );
        } else {
            if (!merged[shortArt]) {
                merged[shortArt] =
                    new Set();
            }
            articleMap[shortArt]
                .forEach(st =>
                    merged[shortArt].add(st)
                );
        }
    });
    return merged;
}
/* ==================== ПЕРЕДМОНТАЖ ==================== */
function isPremontageName(value) {
    const raw =
        String(value || "").trim();
    if (!raw) return false;
    /*
        Назва передмонтажу: починається з літери, може містити
        цифри, _ - * і далі через пробіл ще частини
        (наприклад "KNDS 15825134", "lds1 15812345").
    */
    return /^[A-Za-zА-Яа-яІіЇїЄєҐґ][A-Za-zА-Яа-яІіЇїЄєҐґ0-9_*./-]*(?:\s+[A-Za-zА-Яа-яІіЇїЄєҐґ0-9_*./-]+)*$/
        .test(raw);
}
function getPremontageRows() {
    return searchData.filter(
        row =>
            SHARED_LAYOUT_GIDS.has(row.sourceGid) &&
            isPremontageName(row.station) &&
            row.article
    );
}
function getSearchRowsForFilters() {
    const materialFilters =
        selectedSearchFilters.filter(filter =>
            ['wires', 'materials']
                .includes(filter)
        );
    const sourceFilters =
        selectedSearchFilters.filter(filter =>
            SEARCH_SOURCE_FILTERS.includes(filter)
        );
    return searchData.filter(row => {
        const matchesMaterial =
            !materialFilters.length ||
            materialFilters.some(filter => {
                if (filter === 'wires') {
                    return isWireMaterial(
                        row.material
                    );
                }
                if (filter === 'materials') {
                    const material =
                        String(row.material || "").trim();
                    const hasNote =
                        String(row.colD || "").trim();
                    const noted152 =
                        /^152/.test(material) &&
                        Boolean(hasNote) && !parseWireColors(hasNote).isColorNote;
                    return material &&
                        !/^158/.test(material) &&
                        (
                            noted152 ||
                            !isWireMaterial(material)
                        );
                }
                return false;
            });
        const matchesSource =
            !sourceFilters.length ||
            sourceFilters.some(filter => {
                if (filter === 'audi') return row.sourceGid === NEW_AUDI_GID;
                if (filter === 'bmw') return row.sourceGid === SHARED_GID;
                if (filter === 'premontage') {
                    return SHARED_LAYOUT_GIDS.has(row.sourceGid) &&
                        Boolean(row.article) && isPremontageName(row.station);
                }
                return false;
            });
        return (
            matchesMaterial &&
            matchesSource
        );
    });
}
function premontageArticleMatches(
    row,
    article
) {
    if (!row || !article) {
        return false;
    }
    return expandArticleValue(
        row.article
    ).includes(
        String(article).trim()
    );
}
/* станція передмонтажу (для підпису на кнопці): ключ артикул|назва */
const pmStationCache = {};
function computePremontageCategoriesForArticle(
    article
) {
    const categories = new Set();
    getPremontageRows().forEach(row => {
        if (
            !premontageArticleMatches(
                row,
                article
            )
        ) return;
        const name =
            String(
                row.station || ""
            ).trim();
        if (name) {
            categories.add(name);
        }
    });
    /*
        Постанційно: номер на 158… у назві передмонтажу шукаємо в матеріалах
        рядків із номером станції цього ж артикулу; сортуємо за найменшою
        станцією. Без збігу — в кінці, за назвою.
    */
    const stationOf158 = {};
    searchData.forEach(row => {
        if (isPremontageName(row.station)) return;
        if (!premontageArticleMatches(row, article)) return;
        const st = String(row.station || "").trim();
        if (!st) return;
        const tokens =
            String(row.material || "").match(/158\d+/g);
        if (!tokens) return;
        tokens.forEach(t => {
            (stationOf158[t] = stationOf158[t] || []).push(st);
        });
    });
    const cmp = (x, y) =>
        String(x).localeCompare(
            String(y),
            'uk',
            { numeric: true, sensitivity: 'base' }
        );
    /*
        Станція передмонтажу: рядок, де в матеріалі стоїть сама буквено-цифрова
        назва (напр. "1  KS_28  779803801A" → станція 1). Назва має збігатись
        цілим словом. Якщо такого рядка нема — як і раніше, за номером на 158…
    */
    const stationRows = [];
    searchData.forEach(row => {
        if (isPremontageName(row.station)) return;
        if (!premontageArticleMatches(row, article)) return;
        const st = String(row.station || "").trim();
        if (st) stationRows.push({ st, mat: String(row.material || "").toLowerCase() });
    });
    const escRe = v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const firstStation = c => {
        const name = premontageShortName(c).toLowerCase().trim();
        const found = [];
        if (name) {
            const re = new RegExp(
                '(^|[^a-zа-яіїєґ0-9_*-])' + escRe(name) + '($|[^a-zа-яіїєґ0-9_*-])'
            );
            stationRows.forEach(r => {
                if (re.test(r.mat)) found.push(r.st);
            });
        }
        if (!found.length) {
            const t = String(c).match(/158\d+/);
            if (t && stationOf158[t[0]]) found.push(...stationOf158[t[0]]);
        }
        const res = found.length ? [...found].sort(cmp)[0] : null;
        pmStationCache[String(article).trim() + '|' + c] = res;
        return res;
    };
    [...categories].forEach(c => firstStation(c));
    return [...categories].sort((a, b) => {
        const sa = firstStation(a);
        const sb = firstStation(b);
        if (sa !== null && sb !== null) {
            const byStation = cmp(sa, sb);
            if (byStation !== 0) return byStation;
        } else if (sa !== null) {
            return -1;
        } else if (sb !== null) {
            return 1;
        }
        return cmp(a, b);
    });
}
function computeWiresForCategory(
    article,
    category
) {
    const wantedCategory =
        String(
            category || ""
        ).trim()
        .toLowerCase();
    return mergeTwisted157Rows(getPremontageRows()
        .filter(row =>
            premontageArticleMatches(
                row,
                article
            ) &&
            String(
                row.station || ""
            ).trim().toLowerCase()
            === wantedCategory
        ), article)
        .sort((a, b) =>
            String(a.material || "")
                .localeCompare(
                    String(b.material || ""),
                    'uk',
                    {
                        numeric: true,
                        sensitivity: 'base'
                    }
                )
        );
}
/* ==================== ACTION RESULTS ==================== */
/* Адреса зони "А 5" (А / A, потім 5 або 05): "A 05 05 06" */
function isIsotapeAddress(address) {
    return /^[AА]\s*0?5(?:\s|$)/i.test(
        String(address || "").trim()
    );
}
/* У примітці є слово "стр" (на початку слова): СТР, стр 3, ... */
function hasStrNote(note) {
    return /(^|[^\p{L}])стр/iu.test(
        String(note || "")
    );
}
/*
    Ізострічка: матеріал вважається ізострічкою, якщо на будь-якому
    артикулі він на адресі "А 5" або має примітку "стр". Тоді він
    показується на ВСІХ артикулах, де використовується (там його
    могли просто не позначити).
*/
function getIsotapeMaterials() {
    if (!_isotapeSet) {
        _isotapeSet = new Set();
        searchData.forEach(x => {
            if (
                isIsotapeAddress(x.address) ||
                hasStrNote(x.colD)
            ) {
                const m =
                    String(x.material || "").trim();
                if (m) {
                    _isotapeSet.add(m);
                }
            }
        });
    }
    return _isotapeSet;
}
function computeArticleActionResults(
    article,
    key
) {
    const v =
        String(key || "")
            .toLowerCase();
    if (v === 'ізострічка') {
        return getAllMaterialsForArticle(article).filter(x =>
            getIsotapeMaterials().has(
                String(x.material || "").trim()
            )
        );
    }
    return mergeTwisted157Rows(searchData.filter(x => {
        if (
            !expandArticleValue(
                x.article
            ).includes(article)
        ) {
            return false;
        }
        return x.colD
            .toLowerCase()
            .startsWith(v);
    }), article);
}
/* ==================== ПРОВОДИ ==================== */
function isWireMaterial(material) {
    return /^15[237]/.test(
        String(material || "").trim()
    );
}
function getWireRowsForArticle(article) {
    return mergeTwisted157Rows(searchData.filter(row => {
        if (
            !expandArticleValue(
                row.article
            ).includes(
                String(article).trim()
            )
        ) {
            return false;
        }
        if (
            isPremontageName(
                row.station
            )
        ) {
            return false;
        }
        const note = String(row.colD || "").trim();
        if (note && !parseWireColors(note).isColorNote) return false;
        return isWireMaterial(
            row.material
        );
    }), article);
}
function computeWireStationsForArticle(
    article
) {
    const stations = new Set();
    getWireRowsForArticle(article)
        .forEach(row => {
            const st =
                String(
                    row.station || ""
                ).trim();
            if (st) {
                stations.add(st);
            }
        });
    return [...stations].sort(
        (a, b) =>
            a.localeCompare(
                b,
                'uk',
                {
                    numeric: true,
                    sensitivity: 'base'
                }
            )
    );
}
function computeWiresForStation(
    article,
    station
) {
    const wanted =
        String(
            station || ""
        ).trim()
        .toLowerCase();
    return getWireRowsForArticle(article)
        .filter(row =>
            String(
                row.station || ""
            ).trim().toLowerCase()
            === wanted
        )
        .sort((a, b) =>
            String(a.material || "")
                .localeCompare(
                    String(b.material || ""),
                    'uk',
                    {
                        numeric: true,
                        sensitivity: 'base'
                    }
                )
        );
}
/* ==================== ВСІ МАТЕРІАЛИ ==================== */
function getAllMaterialsForArticle(article) {
    return mergeTwisted157Rows(searchData.filter(row =>
        expandArticleValue(
            row.article
        ).includes(
            String(article).trim()
        )
    ), article);
}
/* ==================== СПІЛЬНІ МАТЕРІАЛИ ==================== */
function buildMaterialArticleMap() {
    const map = {};
    searchData.forEach(row => {
        const mat =
            String(row.material || "").trim();
        if (!mat) return;
        if (!map[mat]) {
            map[mat] = new Set();
        }
        expandArticleValue(row.article)
            .forEach(a => map[mat].add(a));
    });
    return map;
}
function getOtherArticles(
    map,
    material,
    article
) {
    const set =
        map[String(material || "").trim()];
    if (!set) return [];
    const current =
        String(article || "").trim();
    return [...set]
        .filter(a => a !== current)
        .sort((a, b) =>
            a.localeCompare(
                b,
                'uk',
                {
                    numeric: true,
                    sensitivity: 'base'
                }
            )
        );
}
/* ==================== СПИСОК АРТИКУЛУ (проводи + SP + TS + передмонтажі, постанційно) ==================== */
function buildPmStationResolver(article) {
    const cmp = (x, y) =>
        String(x).localeCompare(
            String(y),
            'uk',
            { numeric: true, sensitivity: 'base' }
        );
    const stationOf158 = {};
    const stationRows = [];
    searchData.forEach(row => {
        if (isPremontageName(row.station)) return;
        if (!premontageArticleMatches(row, article)) return;
        const st = String(row.station || "").trim();
        if (!st) return;
        const mat = String(row.material || "");
        stationRows.push({ st, mat: mat.toLowerCase() });
        (mat.match(/158\d+/g) || []).forEach(t => {
            (stationOf158[t] = stationOf158[t] || []).push(st);
        });
    });
    const escRe = v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return c => {
        const name = premontageShortName(c).toLowerCase().trim();
        const found = [];
        if (name) {
            const re = new RegExp(
                '(^|[^a-zа-яіїєґ0-9_*-])' + escRe(name) + '($|[^a-zа-яіїєґ0-9_*-])'
            );
            stationRows.forEach(r => {
                if (re.test(r.mat)) found.push(r.st);
            });
        }
        if (!found.length) {
            const t = String(c).match(/158\d+/);
            if (t && stationOf158[t[0]]) found.push(...stationOf158[t[0]]);
        }
        return found.length ? [...found].sort(cmp)[0] : '';
    };
}
function loadListStOpen() {
    try {
        return localStorage.getItem('listStOpen') !== '0';
    } catch (e) {
        return true;
    }
}
function saveListStOpen(v) {
    try {
        localStorage.setItem('listStOpen', v ? '1' : '0');
    } catch (e) {}
}
function loadListPmOpen() {
    try {
        return localStorage.getItem('listPmOpen') !== '0';
    } catch (e) {
        return true;
    }
}
function loadListPmClosed() {
    try {
        const v = JSON.parse(
            localStorage.getItem('listPmClosed') || '[]'
        );
        return Array.isArray(v) ? v : [];
    } catch (e) {
        return [];
    }
}
function toggleListPmClosed(key) {
    const list = loadListPmClosed();
    const i = list.indexOf(key);
    if (i >= 0) list.splice(i, 1); else list.push(key);
    try {
        localStorage.setItem('listPmClosed', JSON.stringify(list));
    } catch (e) {}
}
function saveListPmOpen(v) {
    try {
        localStorage.setItem('listPmOpen', v ? '1' : '0');
    } catch (e) {}
}
function computeArticleList(article) {
    const items = [];
    const seen = new Set();
    const LIST_PREFIXES = ['152', '153', '157', '158'];
    const okPrefix = m =>
        LIST_PREFIXES.some(pf => String(m).startsWith(pf));
    const add = o => {
        if (!okPrefix(o.material)) return;
        const k = [o.kind, o.station, o.material, o.address, o.key].join('|');
        if (seen.has(k)) return;
        seen.add(k);
        items.push(o);
    };
    /* Проводи */
    getWireRowsForArticle(article).forEach(r => {
        const st = String(r.station || "").trim();
        const m = String(r.material || "").trim();
        const a = String(r.address || "").trim();
        add({
            order: 0,
            kind: 'Проводи',
            station: st,
            material: m,
            address: a,
            key: ['spts', article, 'wires', st, m, a].join('|')
        });
    });
    /* SP і TS (номери 158…) */
    [['sp', 'SP', 1], ['ts', 'TS', 2]].forEach(([action, kind, order]) => {
        computeArticleActionResults(article, action).forEach(r => {
            const mm = String(r.material || "").match(/(?:152|153|157|158)\d+/);
            if (!mm) return;
            const st = String(r.station || "").trim() || '—';
            const a = String(r.address || "").trim();
            add({
                order,
                kind,
                station: st,
                material: mm[0],
                address: a,
                key: ['spts', article, action, st, mm[0]].join('|')
            });
        });
    });
    /* Передмонтажі: кожен провід окремо */
    const resolve = buildPmStationResolver(article);
    computePremontageCategoriesForArticle(article).forEach(c => {
        const st = resolve(c);
        computeWiresForCategory(article, c).forEach(w => {
            const m = String(w.material || "").trim();
            const a = String(w.address || "").trim();
            add({
                order: 3,
                group: c,
                kind: premontageShortName(c),
                station: st,
                material: m,
                address: a,
                key: ['spts', article, 'pm:' + c, '-', m, a].join('|')
            });
        });
    });
    const cmp = (x, y) =>
        String(x).localeCompare(
            String(y),
            'uk',
            { numeric: true, sensitivity: 'base' }
        );
    const noSt = s => (!s || s === '—') ? 1 : 0;
    items.sort((a, b) =>
        (noSt(a.station) - noSt(b.station)) ||
        cmp(a.station, b.station) ||
        (a.order - b.order) ||
        cmp(a.material, b.material)
    );
    return items;
}
/* ==================== ДІЇ ==================== */
function articleHasAction(
    article,
    action
) {
    if (action === 'розміщення') {
        return getAllMaterialsForArticle(
            article
        ).length > 0;
    }
    if (action === 'передмонтаж') {
        return computePremontageCategoriesForArticle(
            article
        ).length > 0;
    }
    if (action === 'проводи') {
        return computeWireStationsForArticle(
            article
        ).length > 0;
    }
    if (action === 'список') {
        return computeArticleList(
            article
        ).length > 0;
    }
    return computeArticleActionResults(
        article,
        action
    ).length > 0;
}
/*
    Кнопки з приміток: перше слово примітки (до цифр) → кнопка в меню артикулу.
    Слова, для яких кнопки вже є, і службові ("Роз'єм") пропускаємо.
*/
const NOTE_WORD_SKIP = new Set([
    'sp', 'ts', 'стр', 'мм', 'передмонтаж', 'розміщення', 'проводи',
    'список', 'ізострічка', "роз'єм", 'роз’єм', 'розєм', 'разъем'
]);
function getNoteWordsForArticle(article) {
    const art = String(article).trim();
    const words = new Set();
    searchData.forEach(row => {
        const note = String(row.colD || "").trim().toLowerCase();
        if (!note) return;
        if (!expandArticleValue(row.article).includes(art)) return;
        const m = note.match(/^[\p{L}'’ʼ`]+/u);
        if (!m) return;
        const w = m[0];
        if (w.length < 3 || NOTE_WORD_SKIP.has(w) || parseWireColors(note).isColorNote) return;
        if (/^(стр|передмонтаж)/.test(w)) return;
        words.add(w);
    });
    return [...words].sort((a, b) => a.localeCompare(b, 'uk'));
}
function getAvailableActionsForArticle(
    article
) {
    const cacheKey = String(article);
    if (_actionsCache[cacheKey]) {
        return _actionsCache[cacheKey];
    }
    const result =
        ARTICLE_ACTION_KEYS.filter(
            k => articleHasAction(
                article,
                k
            )
        ).concat(getNoteWordsForArticle(article));
    _actionsCache[cacheKey] = result;
    return result;
}
/* ==================== НАЗАД ==================== */
function popArticlesPageLevel(toLength) {
    const target = Math.max(1, toLength || (articlesPageStack.length - 1));
    if (articlesPageStack.length <= target) return;
    exitPmQtyMode(false);
    while (articlesPageStack.length > target) articlesPageStack.pop();
    articlesLazyFull = true;
    renderArticlesPage();
}
/* Після повернення на великий список спершу малюємо верх (швидко), повний список — коли браузер вільний */
let articlesLazyFull = false;
let articlesLazyTimer = 0;
function scheduleFullArticlesList(idx, html) {
    clearTimeout(articlesLazyTimer);
    const attempt = () => {
        if (articlesPageStack.length - 1 !== idx) return;
        const busy = (typeof articlesPagerTouching !== 'undefined' && articlesPagerTouching) ||
            (pagesViewport && Math.abs(pagesViewport.scrollLeft - currentPage * pagesViewport.clientWidth) > 2);
        if (busy) { articlesLazyTimer = setTimeout(attempt, 250); return; }
        const container = document.getElementById('articles-page-content');
        if (!container) return;
        container.innerHTML = html;
        fitRowQty(container);
        if (pmQtyMode) pmApplyTarget(false);
    };
    articlesLazyTimer = setTimeout(attempt, 450);
}
/* ==================== ПОБУДОВА СТОРІНКИ ==================== */
function buildArticlesLevelHtml(
    stateIndex,
    limit
) {
    const state =
        articlesPageStack[stateIndex];
    if (!state) return '';
    let html = '';
    /* ---------- АРТИКУЛИ ---------- */
    if (state.level === 'articles') {
        html +=
            '<div class="premontage-title"></div>';
        let articles =
            sortArticlesWithFavorites(
                articleGroups.map(
                    g => g.article
                ),
                true
            );
        /* Скорочена версія (для перетягування назад): лише верх списку */
        if (limit && articles.length > limit) {
            articles = articles.slice(0, limit);
        }
        const favSet = new Set(loadArticleFavorites());
        if (!articles.length) {
            html +=
                '<div style="text-align:center; padding:40px; color:#aaa;">Немає даних</div>';
        } else {
            html +=
                '<div class="premontage-btn-grid">';
            articles.forEach(a => {
                const favorite =
                    favSet.has(String(a));
                html += `
                    <button
                        class="premontage-item-btn${favorite ? ' favorite' : ''}"
                        data-anav="article"
                        data-article="${escapeHtml(a)}">
                        ${renderArticleNumber(
                            a,
                            "",
                            false,
                            true
                        )}
                    </button>
                `;
            });
            html +=
                '</div>';
        }
    /* ---------- ДІЇ ---------- */
    } else if (state.level === 'actions') {
        html += buildLevelHeadHtml(
            state.article,
            ''
        );
        const available =
            getAvailableActionsForArticle(
                state.article
            );
        if (!available.length) {
            html +=
                '<div style="text-align:center; padding:40px; color:#aaa;">Немає даних для цього артикулу</div>';
        } else {
            html +=
                '<div class="premontage-btn-grid">';
            available.forEach(k => {
                html += `
                    <button
                        class="premontage-item-btn"
                        data-anav="action"
                        data-action="${escapeHtml(k)}">
                        ${actionLabel(k)}
                    </button>
                `;
            });
            html +=
                '</div>';
        }
    /* ---------- РЕЗУЛЬТАТИ ---------- */
    } else if (state.level === 'results') {
        const rows =
            state.action === 'розміщення'
                ? getAllMaterialsForArticle(
                    state.article
                )
                : computeArticleActionResults(
                    state.article,
                    state.action
                );
        html +=
            '<div class="premontage-title"></div>';
        if (!rows.length) {
            html +=
                '<div style="text-align:center; padding:40px; color:#aaa;">Не знайдено</div>';
        } else if (
            state.action === 'розміщення'
        ) {
            /*
                Спільні матеріали (152 / 153 / 157): в яких ще
                артикулах вони використовуються.
            */
            const matArticleMap =
                buildMaterialArticleMap();
            /*
                Кількість = у скількох станціях матеріал
                зустрічається на цьому артикулі.
            */
            const stationMats = new Set();
            rows.forEach(r => {
                if (!isPremontageName(r.station)) {
                    stationMats.add(String(r.material || "").trim());
                }
            });
            const plcClean = r =>
                !isIsotapeAddress(r.address) &&
                !(isPremontageName(r.station) &&
                  !stationMats.has(String(r.material || "").trim()));
            const qtySets = {};
            (state.sortQty || state.sharedAll ? rows.filter(plcClean) : rows).forEach(r => {
                const m =
                    String(r.material || "").trim();
                if (!qtySets[m]) {
                    qtySets[m] = new Set();
                }
                qtySets[m].add(
                    String(r.station || "").trim()
                );
            });
            const qtyOf = (r) => {
                const set =
                    qtySets[
                        String(r.material || "").trim()
                    ];
                return set ? set.size : 0;
            };
            let placementRows = [...rows];
            /*
                «Кількість» / «Спільні матеріали» / «Спільні з…»: без матеріалів
                на А5 і без тих, що йдуть на передмонтаж, але не стоять на станції.
            */
            if (state.sortQty || state.sharedAll) {
                placementRows = placementRows.filter(plcClean);
            }
            const shMode = state.shMode || '';
            const sharedOn = !!(state.shared || state.sharedAll);
            if (sharedOn) {
                placementRows =
                    placementRows.filter(r =>
                        (state.sharedAll ? (!isWireMaterial(r.material) && !isPremontageName(r.station)) : isWireMaterial(r.material)) &&
                        getOtherArticles(
                            matArticleMap,
                            r.material,
                            state.article
                        ).length > 0
                    );
            }
            const sorted =
                placementRows.sort((a, b) => {
                    if (state.sortQty) {
                        /*
                            Спочатку рядки з номером станції,
                            потім ті, де в 1-му стовпчику
                            назва передмонтажу.
                        */
                        const aPre =
                            isPremontageName(a.station) ? 1 : 0;
                        const bPre =
                            isPremontageName(b.station) ? 1 : 0;
                        if (aPre !== bPre) {
                            return aPre - bPre;
                        }
                        const byQty =
                            qtyOf(b) - qtyOf(a);
                        if (byQty !== 0) {
                            return byQty;
                        }
                        const byMat =
                            String(a.material || "")
                                .localeCompare(
                                    String(b.material || ""),
                                    'uk',
                                    {
                                        numeric: true,
                                        sensitivity: 'base'
                                    }
                                );
                        if (byMat !== 0) {
                            return byMat;
                        }
                    }
                    const byStation =
                        String(a.station || "")
                            .localeCompare(
                                String(b.station || ""),
                                'uk',
                                {
                                    numeric: true,
                                    sensitivity: 'base'
                                }
                            );
                    if (byStation !== 0) {
                        return byStation;
                    }
                    return String(a.material || "")
                        .localeCompare(
                            String(b.material || ""),
                            'uk',
                            {
                                numeric: true,
                                sensitivity: 'base'
                            }
                        );
                });
            /*
                Режим "Кількість": однакові матеріали йдуть підряд,
                групи розрізняються відтінком фону (світліше / темніше).
            */
            const displayRows =
                sorted.map(r => ({
                    station: r.station,
                    material: r.material,
                    address: r.address,
                    colD: r.colD,
                    sourceGid: r.sourceGid,
                    shade: 0
                }));
            let shadeIdx = -1;
            let prevMat = null;
            displayRows.forEach(r => {
                const m =
                    String(r.material || "").trim();
                if (m !== prevMat) {
                    shadeIdx++;
                    prevMat = m;
                }
                r.shade = shadeIdx % 2;
            });
            html += `
                <div class="premontage-toolbar">
                    <button
                        class="premontage-nav-btn${state.shared ? ' active' : ''}"
                        data-anav="toggle-shared">
                        <span class="ico">🔗 </span>Спільні
                    </button>
                    <button
                        class="premontage-nav-btn${state.sharedAll ? ' active' : ''}"
                        data-anav="toggle-shared-all">
                        <span class="ico">🔗 </span>Спільні матеріали
                    </button>
                    <button
                        class="premontage-nav-btn${state.sortQty ? ' active' : ''}"
                        data-anav="toggle-qty">
                        <span class="ico">🔢 </span>Кількість
                    </button>
                    <button
                        class="premontage-nav-btn${shMode ? ' active' : ''}"
                        data-anav="plc-shared-with">
                        <span class="ico">🔗 </span>Спільні з…${shMode === 'view' ? ' ' + escapeHtml(state.shWith) : ''}
                    </button>
                    ${shMode
                        ? '<button class="premontage-nav-btn premontage-close-btn" data-anav="plc-shared-off">✕</button>'
                        : ''}
                </div>
            `;
            if (shMode === 'pick') {
                const arts =
                    sortArticlesWithFavorites(
                        articleGroups.map(g => g.article)
                    ).filter(a => String(a) !== String(state.article));
                html += '<div class="premontage-btn-grid">';
                arts.forEach(a => {
                    const fav = isArticleFavorite(a);
                    html += `
                        <button
                            class="premontage-item-btn${fav ? ' favorite' : ''}"
                            data-anav="plc-shared-pick"
                            data-article="${escapeHtml(a)}">
                            ${renderArticleNumber(a, "", false, true)}
                        </button>
                    `;
                });
                html += '</div>';
            } else if (shMode === 'view') {
                const cmpN = (x, y) =>
                    String(x).localeCompare(
                        String(y),
                        'uk',
                        { numeric: true, sensitivity: 'base' }
                    );
                const stationsMap = art => {
                    const map = new Map();
                    getAllMaterialsForArticle(art).forEach(r => {
                        if (isPremontageName(r.station)) return;
                        if (isIsotapeAddress(r.address)) return;
                        const m = String(r.material || '').trim();
                        if (!m) return;
                        if (!map.has(m)) map.set(m, new Set());
                        map.get(m).add(
                            String(r.station || '').trim() || '—'
                        );
                    });
                    return map;
                };
                const mapA = stationsMap(state.article);
                const mapB = stationsMap(state.shWith);
                const shared = [...mapA.keys()]
                    .filter(m => mapB.has(m))
                    .map(m => {
                        const la = [...mapA.get(m)].sort(cmpN);
                        const lb = [...mapB.get(m)].sort(cmpN);
                        return {
                            m,
                            la,
                            lb,
                            total: la.length + lb.length
                        };
                    })
                    .sort((x, y) =>
                        (y.total - x.total) || cmpN(x.m, y.m)
                    );
                if (!shared.length) {
                    html +=
                        '<div style="text-align:center; padding:40px; color:#aaa;">Спільних матеріалів не знайдено</div>';
                } else {
                    html +=
                        '<table><thead><tr><th>' +
                        escapeHtml(state.article) + '</th><th>' +
                        escapeHtml(state.shWith) +
                        '</th></tr></thead><tbody>';
                    shared.forEach(x => {
                        const n = Math.max(x.la.length, x.lb.length);
                        for (let i = 0; i < n; i++) {
                            const top = i === 0
                                ? ' style="border-top:2px solid #b6c0cf;"'
                                : '';
                            const left = i < x.la.length
                                ? `<b>${escapeHtml(x.la[i])}</b> ${wireColorField(escapeHtml(x.m),x.m,state.article,x.la[i])}${i === 0 ? `<span class="level-head-tail"> Σ${x.total}</span>` : ''}`
                                : '';
                            const right = i < x.lb.length
                                ? `<b>${escapeHtml(x.lb[i])}</b>`
                                : '';
                            html += `
                                <tr
                                    ${toSearchAttr(x.m)}
                                    style="cursor:pointer;">
                                    <td${top}>${left}</td>
                                    <td${top}>${right}</td>
                                </tr>
                            `;
                        }
                    });
                    html += '</tbody></table>';
                }
            } else if (!displayRows.length) {
                html +=
                    '<div style="text-align:center; padding:40px; color:#aaa;">Спільних матеріалів не знайдено</div>';
            } else {
                html +=
                    '<table><thead><tr><th>Станція</th><th>Матеріал</th><th>Адреса</th>' +
                    (sharedOn ? '<th>Також в артикулах</th>' : '') +
                    '</tr></thead><tbody>';
                displayRows.forEach(r => {
                    const others =
                        (
                            sharedOn &&
                            (state.sharedAll ? !isWireMaterial(r.material) : isWireMaterial(r.material))
                        )
                            ? getOtherArticles(
                                matArticleMap,
                                r.material,
                                state.article
                            )
                            : [];
                    const bg =
                        state.sortQty
                            ? (r.shade
                                ? ' background:#eceff4; border-color:#b6c0cf;'
                                : ' background:#ffffff; border-color:#b6c0cf;')
                            : '';
                    const tdStyle =
                        bg ? ` style="${bg.trim()}"` : '';
                    const addrStyle =
                        ` style="${bg.trim()} color:#059669; font-weight:600; font-size:14px;"`;
                    html += `
                        <tr
                            ${toSearchAttr(r.material)}
                            style="cursor:pointer;">
                            <td${tdStyle}>${escapeHtml(r.station)}</td>
                            <td${tdStyle}>${wireColorField(escapeHtml(r.material),r.material,state.article,r.station,r.address,[r])}</td>
                            <td${addrStyle}>${escapeHtml(r.address)}</td>
                            ${sharedOn
                                ? `<td style="white-space:normal; word-break:break-word; min-width:90px;${bg}">${escapeHtml(others.join(", "))}</td>`
                                : ''}
                        </tr>
                    `;
                });
                html +=
                    '</tbody></table>';
            }
        } else if (
            state.action === 'sp' ||
            state.action === 'ts'
        ) {
            /*
                SP і TS показуємо однаково: картка на кожну станцію,
                у ній рядки "номер матеріалу — адреса".
                SP: тільки номери 158…; TS: тільки цифри з назви.
            */
            const isSp = state.action === 'sp';
            const byStation = {};
            rows.forEach(x => {
                const mat =
                    String(
                        x.material || ""
                    ).trim();
                /* SP і TS: потрібна лише частина, що починається на 158 */
                const m =
                    mat.match(/158\d+/);
                if (!m) return;
                const shown = m[0];
                const st =
                    String(
                        x.station || ""
                    ).trim() || "—";
                const addr =
                    String(
                        x.address || ""
                    ).trim();
                if (!byStation[st]) {
                    byStation[st] = [];
                }
                const key =
                    shown + "|" + addr;
                if (
                    !byStation[st]
                        .some(
                            item =>
                                item.key === key
                        )
                ) {
                    byStation[st].push({
                        key,
                        shown,
                        search: shown,
                        addr
                    });
                }
            });
            const stationKeys =
                Object.keys(byStation)
                    .sort((a, b) =>
                        a.localeCompare(
                            b,
                            'uk',
                            {
                                numeric: true,
                                sensitivity: 'base'
                            }
                        )
                    );
            if (!stationKeys.length) {
                html +=
                    '<div style="text-align:center; padding:40px; color:#aaa;">Не знайдено</div>';
            }
            if (stationKeys.length) {
                /*
                    SP: плоский список у стилі проводів:
                    номер станції — матеріал — адреса складу.
                    Спочатку матеріали без адреси.
                */
                const flat = [];
                stationKeys.forEach(st => {
                    byStation[st].forEach(item => {
                        flat.push({
                            station: st,
                            shown: item.shown,
                            search: item.search,
                            addr: item.addr
                        });
                    });
                });
                flat.sort((a, b) => {
                    const aNo = a.addr ? 1 : 0;
                    const bNo = b.addr ? 1 : 0;
                    if (isSp && aNo !== bNo) {
                        return aNo - bNo;
                    }
                    const byStationCmp =
                        a.station.localeCompare(
                            b.station,
                            'uk',
                            {
                                numeric: true,
                                sensitivity: 'base'
                            }
                        );
                    if (byStationCmp !== 0) {
                        return byStationCmp;
                    }
                    return a.shown.localeCompare(
                        b.shown,
                        'uk',
                        {
                            numeric: true
                        }
                    );
                });
                html +=
                    '<div class="wire-list">';
                const wlSpts = loadWaitlist();
                flat.forEach(item => {
                    const sptsKey =
                        'spts|' + state.article + '|' + state.action +
                        '|' + item.station + '|' + item.shown;
                    const sptsSaved =
                        wlSpts.find(i => i.key === sptsKey);
                    html += `
                        <div
                            class="wire-row"
                            ${toSearchAttr(item.search)}
                            data-spts-key="${escapeHtml(sptsKey)}"
                            data-spts-kind="${isSp ? 'SP' : 'TS'}"
                            data-spts-station="${escapeHtml(item.station)}"
                            data-spts-material="${escapeHtml(item.shown)}"
                            data-spts-addr="${escapeHtml(item.addr)}"
                            style="cursor:pointer;">
                            <span class="wire-name" style="min-width:34px;">
                                ${escapeHtml(item.station)}
                            </span>
                            <span class="wire-code qty-slot" style="font-size:16px; font-weight:800; color:#111; text-align:left;">
                                ${escapeHtml(item.shown)}${
                                    sptsSaved && sptsSaved.qty
                                        ? `<span class="pm-qty-badge">${escapeHtml(sptsSaved.qty)}</span>`
                                        : ''
                                }
                            </span>
                            <span class="wire-location">
                                ${escapeHtml(item.addr)}
                            </span>
                        </div>
                    `;
                });
                html +=
                    '</div>';
            } else
            stationKeys.forEach(st => {
                const list = byStation[st];
                if (isSp) {
                    /* Спочатку матеріали без адреси */
                    list.sort((a, b) => {
                        const aNo = a.addr ? 1 : 0;
                        const bNo = b.addr ? 1 : 0;
                        if (aNo !== bNo) {
                            return aNo - bNo;
                        }
                        return a.shown.localeCompare(
                            b.shown,
                            'uk',
                            {
                                numeric: true
                            }
                        );
                    });
                }
                html += `
                    <div class="result-card">
                        <div class="result-top">
                            <span class="result-material-badge" style="font-size:15px;">
                                <span class="box-icon ico">📍</span>
                                Станція ${escapeHtml(st)}
                            </span>
                        </div>
                `;
                list.forEach((item, i) => {
                    const stKey =
                        'spts|' + state.article + '|' + state.action +
                        '|' + st + '|' + item.shown;
                    html += `
                        <div
                            class="article-row"
                            ${toSearchAttr(item.search)}
                            ${sptsAttrs(stKey, isSp ? 'SP' : 'TS', String(st), [String(st)], item.shown, item.addr)}
                            style="cursor:pointer;${i === 0 ? ' border-top:none; padding-top:0;' : ''}">
                            <span class="article-number qty-slot" style="font-size:20px; font-weight:800;">
                                ${escapeHtml(item.shown)}${sptsBadge(stKey)}
                            </span>
                            <span class="result-address-new">
                                ${escapeHtml(item.addr)}
                            </span>
                        </div>
                    `;
                });
                html +=
                    `</div>`;
            });
        } else if (state.action === 'ізострічка') {
            const grouped = {};
            rows.forEach(x => {
                const matKey =
                    x.material +
                    "|" +
                    x.address;
                if (!grouped[matKey]) {
                    grouped[matKey] =
                        new Set();
                }
                grouped[matKey]
                    .add(x.station);
            });
            for (
                let matKey in grouped
            ) {
                const [
                    matName,
                    matAddr
                ] =
                    matKey.split("|");
                const stationHtmlArr =
                    [...grouped[matKey]]
                        .sort((a, b) =>
                            String(a).localeCompare(
                                String(b),
                                'uk',
                                {
                                    numeric: true
                                }
                            )
                        )
                        .map(st =>
                            escapeHtml(st)
                        );
                const stationsHtml =
                    buildStationsHtml(
                        stationHtmlArr
                    );
                html += `
                    <div
                        class="result-card"
                        ${toSearchAttr(matName)}
                        ${sptsCardAttrs(state, matName, matAddr, [...grouped[matKey]])}
                        style="cursor:pointer;">
                        <div class="result-top">
                            <span class="result-material-badge qty-slot">
                                <span class="box-icon ico">📦</span>
                                ${wireColorField(escapeHtml(matName),matName,state.article,'',matAddr)}${sptsBadge(sptsCardKey(state, matName, matAddr))}
                            </span>
                            <span class="result-address-new">
                                ${escapeHtml(matAddr)}
                            </span>
                        </div>
                        <div
                            class="article-row"
                            style="border-top:none; padding-top:0; justify-content:flex-end;">
                            <span class="article-stations">
                                ${stationsHtml}
                            </span>
                        </div>
                    </div>
                `;
            }
        } else {
            const grouped = {};
            rows.forEach(x => {
                const matKey =
                    x.material +
                    "|" +
                    x.address;
                if (!grouped[matKey]) {
                    grouped[matKey] =
                        new Set();
                }
                grouped[matKey]
                    .add(x.station);
            });
            for (
                let matKey in grouped
            ) {
                const [
                    matName,
                    matAddr
                ] =
                    matKey.split("|");
                const stationHtmlArr =
                    [...grouped[matKey]]
                        .map(st =>
                            escapeHtml(st)
                        );
                const stationsHtml =
                    buildStationsHtml(
                        stationHtmlArr
                    );
                html += `
                    <div
                        class="result-card"
                        ${toSearchAttr(matName)}
                        ${sptsCardAttrs(state, matName, matAddr, [...grouped[matKey]])}
                        style="cursor:pointer;">
                        <div class="result-top">
                            <span class="result-material-badge qty-slot">
                                <span class="box-icon ico">📦</span>
                                ${wireColorField(escapeHtml(matName),matName,state.article,'',matAddr)}${sptsBadge(sptsCardKey(state, matName, matAddr))}
                            </span>
                            <span class="result-address-new">
                                ${escapeHtml(matAddr)}
                            </span>
                        </div>
                        <div
                            class="article-row"
                            style="border-top:none; padding-top:0; justify-content:flex-end;">
                            <span class="article-stations">
                                ${stationsHtml}
                            </span>
                        </div>
                    </div>
                `;
            }
        }
    /* ---------- КАТЕГОРІЇ ПЕРЕДМОНТАЖУ ---------- */
    } else if (
        state.level === 'premontage-categories'
    ) {
        const categories =
            computePremontageCategoriesForArticle(
                state.article
            );
        html +=
            '<div class="premontage-title"></div>';
        if (!categories.length) {
            html +=
                '<div style="text-align:center; padding:40px; color:#aaa;">Немає передмонтажів для цього артикулу</div>';
        } else {
            const shortCount = {};
            categories.forEach(c => {
                const k = premontageShortName(c);
                shortCount[k] =
                    (shortCount[k] || 0) + 1;
            });
            html +=
                '<div class="premontage-btn-grid">';
            const wlItems = loadWaitlist();
            categories.forEach(c => {
                const label =
                    shortCount[premontageShortName(c)] > 1
                        ? c
                        : premontageShortName(c);
                const wl = wlItems.find(
                    i => i.key === pmKey(state.article, c)
                );
                html += `
                    <button
                        class="premontage-item-btn${wl ? ' favorite' : ''}"
                        data-anav="category"
                        data-category="${escapeHtml(c)}"
                        data-label="${escapeHtml(label)}">${
                            pmStationCache[String(state.article).trim() + '|' + c] != null
                                ? '<span class="article-stations pm-btn-st">' + buildStationsHtml([escapeHtml(pmStationCache[String(state.article).trim() + '|' + c])]) + '</span>'
                                : ''
                        }${escapeHtml(label)}${
                            wl && wl.qty
                                ? `<span class="pm-qty-badge">${escapeHtml(wl.qty)}</span>`
                                : ''
                        }</button>
                `;
            });
            html +=
                '</div>';
        }
    /* ---------- ПРОВОДИ ПЕРЕДМОНТАЖУ ---------- */
    } else if (
        state.level === 'premontage-wires'
    ) {
        const wires =
            computeWiresForCategory(
                state.article,
                state.category
            );
        html +=
            '<div class="premontage-title"></div>';
        if (!wires.length) {
            html +=
                '<div style="text-align:center; padding:40px; color:#aaa;">Проводів не знайдено</div>';
        } else {
            html +=
                '<div class="wire-list">';
            /* Спочатку матеріали з примітками (за алфавітом приміток) */
            const noteOf = w =>
                isColorWireNumber(w.material) ? parseWireColors(w.colD, w.material).text : String(w.colD || "").trim();
            const sortedWires =
                [...wires].sort((a, b) => {
                    const an = noteOf(a);
                    const bn = noteOf(b);
                    if (!an !== !bn) {
                        return an ? -1 : 1;
                    }
                    if (an && bn) {
                        const byNote =
                            an.localeCompare(
                                bn,
                                'uk',
                                {
                                    numeric: true,
                                    sensitivity: 'base'
                                }
                            );
                        if (byNote !== 0) {
                            return byNote;
                        }
                    }
                    return String(a.material || "")
                        .localeCompare(
                            String(b.material || ""),
                            'uk',
                            {
                                numeric: true,
                                sensitivity: 'base'
                            }
                        );
                });
            let _grp = null;
            const _hasAnyNote = sortedWires.some(w => noteOf(w));
            const _hasNoNote = sortedWires.some(w => !noteOf(w));
            sortedWires.forEach(w => {
                const _has = !!noteOf(w);
                if (_hasAnyNote && _hasNoNote && _grp !== _has) {
                    _grp = _has;
                    if (!_has) { html += '<div style="margin-top:10px; border-top:2px solid #e5e7eb;"></div>'; }
                }
                const wireName =
                    String(
                        w.material || ""
                    ).trim();
                const address =
                    String(
                        w.address || ""
                    ).trim();
                /* Примітка (4-й стовпець): назва, примітка, адреса */
                const note = noteOf(w);
                const wireKey = [
                    'spts',
                    state.article,
                    'pm:' + state.category,
                    '-',
                    wireName,
                    address
                ].join('|');
                html += `
                    <div
                        class="wire-row"
                        ${toSearchAttr(wireName)}
                        ${sptsAttrs(wireKey, premontageShortName(state.category), '', [], wireName, address)}
                        style="cursor:pointer; display:grid; grid-template-columns:1fr auto 1fr; align-items:center;${note ? ' background:#eef2ff; border-left:4px solid #4338ca;' : ''}">
                        <span class="wire-name qty-slot" style="justify-self:start;">
                            ${wireColorField(escapeHtml(wireName),wireName,state.article,state.category,address,[w])}${sptsBadge(wireKey)}
                        </span>
                        <span class="wire-code level-head-tail" style="margin-left:0; font-size:11px; font-weight:700; color:#6b7280; text-align:center; flex:none;">
                            ${escapeHtml(note)}
                        </span>
                        <span class="wire-location" style="justify-self:end;">
                            ${escapeHtml(address)}
                        </span>
                    </div>
                `;
            });
            html +=
                '</div>';
        }
    /* ---------- СТАНЦІЇ ПРОВОДІВ ---------- */
    } else if (
        state.level === 'wire-stations'
    ) {
        const stations =
            computeWireStationsForArticle(
                state.article
            );
        html +=
            '<div class="premontage-title"></div>';
        if (!stations.length) {
            html +=
                '<div style="text-align:center; padding:40px; color:#aaa;">Немає станцій з проводами для цього артикулу</div>';
        } else {
            html +=
                '<div class="premontage-btn-grid">';
            stations.forEach(st => {
                html += `
                    <button
                        class="premontage-item-btn"
                        data-anav="wire-station"
                        data-station="${escapeHtml(st)}">
                        Станція ${escapeHtml(st)}
                    </button>
                `;
            });
            html +=
                '</div>';
        }
    /* ---------- РЕЗУЛЬТАТИ ПРОВОДІВ ---------- */
    } else if (
        state.level === 'wire-results'
    ) {
        const wires =
            computeWiresForStation(
                state.article,
                state.station
            );
        html +=
            '<div class="premontage-title"></div>';
        if (!wires.length) {
            html +=
                '<div style="text-align:center; padding:40px; color:#aaa;">Проводів не знайдено</div>';
        } else {
            const seen = new Set();
            html +=
                '<div class="wire-list">';
            wires.forEach(x => {
                const matName =
                    String(
                        x.material || ""
                    ).trim();
                const matAddr =
                    String(
                        x.address || ""
                    ).trim();
                const key =
                    matName +
                    "|" +
                    matAddr;
                if (seen.has(key)) {
                    return;
                }
                seen.add(key);
                html += `
                    <div
                        class="wire-row"
                        ${toSearchAttr(matName)}
                        ${sptsAttrs(
                            ['spts', state.article, 'wires', state.station, matName, matAddr].join('|'),
                            'Проводи',
                            String(state.station || ''),
                            [String(state.station || '')],
                            matName,
                            matAddr
                        )}
                        style="cursor:pointer;">
                        <span class="wire-name qty-slot">
                            ${wireColorField(escapeHtml(matName),matName,state.article,state.station,matAddr)}${sptsBadge(['spts', state.article, 'wires', state.station, matName, matAddr].join('|'))}
                        </span>
                        <span class="wire-location">
                            ${escapeHtml(matAddr)}
                        </span>
                    </div>
                `;
            });
            html +=
                '</div>';
        }
    /* ---------- СПИСОК (проводи + SP + TS + передмонтажі, постанційно) ---------- */
    } else if (
        state.level === 'list'
    ) {
        const fullList =
            computeArticleList(state.article);
        html +=
            '<div class="premontage-title"></div>';
        if (!fullList.length) {
            html +=
                '<div style="text-align:center; padding:40px; color:#aaa;">Немає матеріалів</div>';
        } else {
            const hasStn = v => !!v && v !== '—';
            const cmpU = (x, y) =>
                String(x).localeCompare(
                    String(y),
                    'uk',
                    { numeric: true, sensitivity: 'base' }
                );
            const rowHtml = it => `
                <div
                    class="wire-row"
                    ${toSearchAttr(it.material)}
                    ${sptsAttrs(
                        it.key,
                        it.kind,
                        hasStn(it.station) ? it.station : '',
                        hasStn(it.station) ? [it.station] : [],
                        it.material,
                        it.address
                    )}
                    style="cursor:pointer; display:grid; grid-template-columns:34px minmax(0,1fr) auto; align-items:center;">
                    <span class="wire-name">
                        ${hasStn(it.station) ? escapeHtml(it.station) : ''}
                    </span>
                    <span class="qty-slot wr-slot" style="font-size:16px; font-weight:800; color:#111;">
                        <span class="wr-name">${it.order===0||it.order===3 ? wireColorField(escapeHtml(it.material),it.material,state.article,it.order===3?it.group:it.station,it.address) : escapeHtml(it.material)}${it.kind === 'Проводи' ? '' : `<span class="level-head-tail"> ${escapeHtml(it.kind)}</span>`}</span>${sptsBadge(it.key)}
                    </span>
                    <span class="wire-location">
                        ${escapeHtml(it.address)}
                    </span>
                </div>
            `;
            const closedPm = loadListPmClosed();
            const groupsOf = arr => {
                const map = new Map();
                arr.forEach(it => {
                    if (!map.has(it.group)) map.set(it.group, []);
                    map.get(it.group).push(it);
                });
                return [...map.entries()]
                    .sort((x, y) => cmpU(x[0], y[0]))
                    .map(([group, items]) => ({
                        group,
                        items: items.sort((x, y) =>
                            cmpU(x.material, y.material)
                        )
                    }));
            };
            const groupHtml = g => {
                const gKey = state.article + '|' + g.group;
                const closed = closedPm.includes(gKey);
                const gWl = loadWaitlist().find(
                    i => i.key === pmKey(state.article, g.group)
                );
                const gBadge =
                    gWl && gWl.qty
                        ? `<span class="pm-qty-badge">${escapeHtml(gWl.qty)}</span>`
                        : '';
                let h = `
                    <div class="list-group-head lg-group">
                        <span
                            class="lg-name"
                            data-anav="list-pm-name"
                            data-category="${escapeHtml(g.group)}"
                            data-station="${escapeHtml(g.items[0] ? g.items[0].station : '')}">${escapeHtml(premontageShortName(g.group))}</span>${gBadge}
                        <span style="flex:1; height:1px; background:#c7d2fe;"></span>
                        <span
                            class="lg-arrow"
                            data-anav="list-pm-group"
                            data-key="${escapeHtml(gKey)}">${closed ? '▼' : '▲'}</span>
                    </div>
                `;
                if (!closed) {
                    g.items.forEach(it => {
                        h += rowHtml(it);
                    });
                }
                return h;
            };
            const regular =
                fullList.filter(it => it.order !== 3);
            const pm =
                fullList.filter(it => it.order === 3);
            const sectionHead = (label, nav, open) => `
                <div
                    class="list-group-head"
                    data-anav="${nav}"
                    style="cursor:pointer; border-top:none; margin-top:6px;">
                    <span style="font-size:15px; font-weight:800; color:#4338ca; white-space:nowrap;">${label}</span>
                    <span style="flex:1; height:1px; background:#c7d2fe;"></span>
                    <span style="font-size:13px; font-weight:800; color:#4338ca;">${open ? '▲' : '▼'}</span>
                </div>
            `;
            /* 1. Спочатку всі передмонтажі — випадаючим списком */
            if (pm.length) {
                const pmOpen = loadListPmOpen();
                html += sectionHead(
                    '<span class="ico">🧵 </span>Передмонтаж',
                    'list-pm-toggle',
                    pmOpen
                );
                if (pmOpen) {
                    const noStG = g =>
                        hasStn(g.items[0] && g.items[0].station) ? 0 : 1;
                    const pmGroups = groupsOf(pm).sort((x, y) =>
                        (noStG(x) - noStG(y)) ||
                        cmpU(
                            x.items[0] ? x.items[0].station : '',
                            y.items[0] ? y.items[0].station : ''
                        ) ||
                        cmpU(x.group, y.group)
                    );
                    html += '<div class="list-station-box">';
                    pmGroups.forEach(g => {
                        html += groupHtml(g);
                    });
                    html += '</div>';
                }
            }
            /* 2. Потім станції — теж випадаючим списком */
            const stSet = new Set();
            regular.forEach(it => {
                if (hasStn(it.station)) stSet.add(it.station);
            });
            const stations = [...stSet].sort(cmpU);
            const regNo =
                regular.filter(it => !hasStn(it.station));
            if (stations.length || regNo.length) {
                const stOpen = loadListStOpen();
                html += sectionHead(
                    '<span class="ico">📍 </span>Станції',
                    'list-st-toggle',
                    stOpen
                );
                if (stOpen) {
                    stations.forEach(st => {
                        html += '<div class="list-station-box">';
                        regular
                            .filter(it => it.station === st)
                            .forEach(it => {
                                html += rowHtml(it);
                            });
                        html += '</div>';
                    });
                    if (regNo.length) {
                        html += '<div class="list-station-box">';
                        regNo.forEach(it => {
                            html += rowHtml(it);
                        });
                        html += '</div>';
                    }
                }
            }
        }
    }
    /* ---------- ШАПКА: ліворуч артикул, праворуч назва кнопки ---------- */
    if (
        state.level !== 'articles' &&
        state.level !== 'actions'
    ) {
        let right = '';
        if (state.level === 'results') {
            right = plainActionName(state.action);
        } else if (
            state.level === 'premontage-categories'
        ) {
            right = plainActionName('передмонтаж');
        } else if (
            state.level === 'premontage-wires'
        ) {
            right = state.category || '';
        } else if (
            state.level === 'wire-stations'
        ) {
            right = plainActionName('проводи');
        } else if (
            state.level === 'wire-results'
        ) {
            right = state.station ? 'Станція ' + state.station : '';
        } else if (
            state.level === 'list'
        ) {
            right = plainActionName('список');
        }
        html =
            html.replace(
                '<div class="premontage-title"></div>',
                ''
            );
        html =
            buildLevelHeadHtml(
                state.article,
                right
            ) + html;
    }
    return html;
}
function buildLevelHeadHtml(article, right) {
    const fav = isArticleFavorite(article);
    return `
        <div class="premontage-title level-head">
            <span class="level-head-main">
                <button
                    class="select-btn${fav ? ' selected' : ''}"
                    data-anav="article-favorite"
                    data-article="${escapeHtml(article)}"
                    aria-label="${fav ? 'Прибрати з обраних' : 'Додати до обраних'}">
                    ${fav ? '★' : '☆'}
                </button>
                <span class="level-head-left">${articleHeadHtml(article)}</span>
            </span>
            <span class="level-head-right">${escapeHtml(right)}</span>
        </div>
    `;
}
function getArticleFullCode(base) {
    if (!_fullCodeMap) {
        _fullCodeMap = {};
        searchData.forEach(row => {
            String(row.article || "")
                .split("/")
                .map(normalizeArticlePart)
                .forEach(p => {
                    if (
                        /^\d{7}/.test(p) &&
                        p.length > 7
                    ) {
                        const b = p.slice(0, 7);
                        if (!_fullCodeMap[b]) {
                            _fullCodeMap[b] = p;
                        }
                    }
                });
        });
    }
    return _fullCodeMap[String(base)] || String(base);
}
function articleHeadHtml(article) {
    const full = getArticleFullCode(article);
    const base = String(article);
    if (
        full.length > base.length &&
        full.startsWith(base)
    ) {
        return escapeHtml(base) +
            '<span class="level-head-tail">' +
            escapeHtml(full.slice(base.length)) +
            '</span>';
    }
    return escapeHtml(full);
}
/* Передмонтаж: коротка назва (без номера на 158) і сам номер 158… */
function premontageShortName(full) {
    const f = String(full || "").trim();
    const short =
        f.replace(/\s*158\d+/g, "").trim();
    return short || f;
}
function premontage158(full) {
    const m =
        String(full || "").match(/158\d+/);
    return m ? m[0] : "";
}
/* Станція для показу: у назвах передмонтажу прибираємо число на 158 */
function displayStation(st) {
    const t = String(st || "");
    return isPremontageName(t)
        ? premontageShortName(t)
        : t;
}
function uniqueDisplayStations(list) {
    return [...new Set(
        [...list].map(displayStation)
    )];
}
function plainActionName(key) {
    const k = String(key || "");
    if (k === 'sp' || k === 'ts') {
        return k.toUpperCase();
    }
    if (k === 'стр' || k === 'мм') {
        return k.toUpperCase();
    }
    return k.charAt(0).toUpperCase() + k.slice(1);
}
/* ==================== РЕНДЕР АРТИКУЛІВ ==================== */
function renderArticlesPage(
    forceRebuild
) {
    const container =
        document.getElementById(
            'articles-page-content'
        );
    if (!container) return;
    container.style.transition = '';
    container.style.transform = '';
    container.style.opacity = '';
    const pageArticlesEl =
        document.getElementById(
            'page-articles'
        );
    if (pageArticlesEl) {
        pageArticlesEl.classList.remove(
            'articles-swiping'
        );
    }
    const idx =
        articlesPageStack.length - 1;
    const state =
        articlesPageStack[idx];
    let html;
    if (
        !forceRebuild &&
        state &&
        state.cachedHtml
    ) {
        html =
            state.cachedHtml;
    } else {
        html =
            buildArticlesLevelHtml(
                idx
            );
        if (state) {
            state.cachedHtml = html;
        }
    }
    clearTimeout(articlesLazyTimer);
    const lazy = articlesLazyFull;
    articlesLazyFull = false;
    if (lazy && state && state.level === 'articles' && !pmQtyMode && html.length > 60000) {
        container.innerHTML = buildArticlesLevelHtml(idx, 50);
        scheduleFullArticlesList(idx, html);
    } else {
        container.innerHTML = html;
    }
    fitRowQty(container);
    if (pmQtyMode) pmApplyTarget(false);
    renderArticlesPrevPane();
    syncNativeLock();
    /* Заздалегідь готуємо попередній рівень (для швидкого повернення), коли браузер вільний */
    if (idx > 0) {
        setTimeout(() => {
            const pi = articlesPageStack.length - 2;
            const ps = articlesPageStack[pi];
            if (ps && !ps.cachedHtml && pi >= 0) {
                try { ps.cachedHtml = buildArticlesLevelHtml(pi); } catch (e) {}
            }
        }, 300);
    }
}
/* Системне контекстне меню (копіювати) вимкнено скрізь, крім текстових полів */
document.addEventListener('contextmenu', e => {
    if (e.target.closest && e.target.closest('textarea, #pw-input, #norma-overlay input, #gs-edit-modal input, #gs-address-panel input')) {
        return;
    }
    e.preventDefault();
});
document.addEventListener('selectstart', e => {
    if (e.target && e.target.closest && e.target.closest('textarea, #pw-input, #norma-overlay input, #gs-edit-modal input, #gs-address-panel input')) {
        return;
    }
    e.preventDefault();
});
/* ==================== ПЕРЕДМОНТАЖ: ДОВГЕ НАТИСКАННЯ → КІЛЬКІСТЬ → ОБРАНЕ ==================== */
const PM_LONG_PRESS_MS = 300;
let pmPressTimer = null;
let pmPressBtn = null;
let pmPressX = 0;
let pmPressY = 0;
const pmPanelEl = document.getElementById('pm-qty-panel');
const pmDisplayEl = document.getElementById('pm-qty-display');
const pmTitleEl = document.getElementById('pm-qty-title');
const pmCommentEl = document.getElementById('pm-qty-comment');
const pmPresetsEl = document.getElementById('pm-presets');
const PM_PRESETS_DEFAULT = pmPresetsEl.innerHTML;
const PM_PRESETS_GROUP =
    '<button type="button" class="btn pm-preset" data-pmn="100">100</button>' +
    '<button type="button" class="btn pm-preset" data-pmn="200">200</button>' +
    '<button type="button" class="btn pm-preset" data-pmp="Передмонтаж">Передмонтаж</button>' +
    '<button type="button" class="btn pm-preset" data-pmp="Мало">Мало</button>' +
    '<button type="button" class="btn pm-preset" data-pmp="Відсутній">Відсутній</button>';
function pmSetPresets(group) {
    pmPresetsEl.innerHTML =
        group ? PM_PRESETS_GROUP : PM_PRESETS_DEFAULT;
}
function pmKey(article, category) {
    return 'pm|' + article + '|' + category;
}
function pmArea() {
    return document.querySelector('#page-articles .scroll-area');
}
function pmFindButton() {
    return [...articlesPageContent.querySelectorAll('[data-anav="category"]')]
        .find(b => b.dataset.category === pmQtyCategory) || null;
}
function pmWaitlistArea() {
    return document.querySelector('#page-waitlist .scroll-area');
}
function pmSyncSpace() {
    const articlesArea = pmArea();
    const waitArea = pmWaitlistArea();
    const searchArea =
        document.querySelector('#page0 .scroll-area');
    if (articlesArea) articlesArea.style.paddingBottom = '';
    if (waitArea) waitArea.style.paddingBottom = '';
    if (searchArea) searchArea.style.paddingBottom = '';
    if (!pmQtyMode) return;
    const active =
        pmQtySource === 'waitlist'
            ? waitArea
            : pmQtySource === 'search'
                ? searchArea
                : articlesArea;
    if (active) {
        active.style.paddingBottom =
            (pmPanelEl.offsetHeight + 16) + 'px';
    }
}
function pmApplyWaitlistTarget(scroll) {
    waitlistBox
        .querySelectorAll('.qty-target')
        .forEach(b => b.classList.remove('qty-target'));
    const row = [...waitlistBox.querySelectorAll('[data-pm-edit]')]
        .find(r =>
            waitlistCardKeys[parseInt(r.dataset.pmEdit, 10)] === pmQtyKey
        );
    if (!row) return;
    row.classList.add('qty-target');
    let q = row.querySelector('.waitlist-qty, .pm-qty-badge');
    if (row.dataset.orig === undefined) {
        row.dataset.orig = q ? q.textContent : '';
    }
    const shown =
        pmQtyHad
            ? pmQtyValue
            : (pmQtyValue !== "" ? pmQtyValue : row.dataset.orig);
    if (shown !== "") {
        if (!q) {
            q = document.createElement('span');
            q.className =
                row.classList.contains('wire-row')
                    ? 'pm-qty-badge'
                    : 'waitlist-qty';
            (
                row.querySelector('.qty-slot') ||
                row.querySelector('.pm-group-right') ||
                row.querySelector('.pm-group-line') ||
                row
            ).appendChild(q);
        }
        q.textContent = shown;
    } else if (q) {
        q.remove();
    }
    if (scroll) {
        const area = pmWaitlistArea();
        const r = row.getBoundingClientRect();
        const limit = pmPanelEl.getBoundingClientRect().top - 12;
        if (area && r.bottom > limit) {
            area.scrollTop += r.bottom - limit;
        }
    }
}
function pmSplitQty(v) {
    const m = String(v || "").match(/^(\d*)\s*(.*)$/);
    /* 9999 прирівняно до слова */
    if (m[1] === '9999' && !(m[2] || "").trim()) {
        return { num: "", word: '9999' };
    }
    return { num: m[1] || "", word: (m[2] || "").trim() };
}
function pmFitPresets() {
    pmPanelEl.querySelectorAll('.pm-preset').forEach(b => {
        if (!b.clientWidth) return;
        let fs = 12;
        b.style.fontSize = fs + 'px';
        while (
            fs > 8 &&
            (b.scrollHeight > b.clientHeight + 1 ||
             b.scrollWidth > b.clientWidth + 1)
        ) {
            fs -= 0.5;
            b.style.fontSize = fs + 'px';
        }
    });
}
const PM_SHORT = {
    'Відсутній': 'Відсут.',
    'Замовлено': 'Замовл.',
    'Доставляється': 'Доставл.'
};
function pmFitDisplay() {
    pmDisplayEl.textContent = pmQtyValue;
    if (!pmDisplayEl.clientWidth) return;
    fitQtyText(
        pmDisplayEl,
        pmQtyValue,
        () => pmDisplayEl.scrollWidth > pmDisplayEl.clientWidth
    );
}
function pmJoinQty(num, word) {
    return num + (num && word ? ' ' : '') + word;
}
function pmFinalQty() {
    const pt = pmSplitQty(pmQtyValue);
    if (!pt.word) return pt.num ? parseInt(pt.num, 10) : null;
    return pt.num
        ? parseInt(pt.num, 10) + ' ' + pt.word
        : pt.word;
}
function pmRefreshPanel() {
    pmTitleEl.textContent = pmQtyLabel;
    pmDisplayEl.textContent = pmQtyValue;
    pmPanelEl.querySelectorAll('[data-pmp]').forEach(b => {
        const pt = pmSplitQty(pmQtyValue);
        b.classList.toggle(
            'active',
            b.dataset.pmp === pt.word
        );
    });
    pmPanelEl.querySelectorAll('[data-pmn]').forEach(b => {
        b.classList.toggle(
            'active',
            b.dataset.pmn === pmQtyValue
        );
    });
    pmFitDisplay();
    pmFitPresets();
}
function pmSearchPick() {
    const idx = searchCardKeys.indexOf(pmQtyKey);
    return idx < 0
        ? null
        : resultBox.querySelector(
            `.mat-pick[data-idx="${idx}"]`
        );
}
function pmApplySearchTarget(scroll) {
    resultBox
        .querySelectorAll('.qty-target')
        .forEach(b => b.classList.remove('qty-target'));
    const pick = pmSearchPick();
    if (!pick) return;
    pick.classList.add('qty-target');
    let badge =
        pick.parentElement.querySelector('.pm-qty-badge');
    if (pmQtyValue) {
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'pm-qty-badge';
            pick.insertAdjacentElement('afterend', badge);
        }
        badge.textContent = pmQtyValue;
    } else if (badge) {
        badge.remove();
    }
    if (scroll) {
        const area =
            document.querySelector('#page0 .scroll-area');
        const r = pick.getBoundingClientRect();
        const limit = pmPanelEl.getBoundingClientRect().top - 12;
        if (area && r.bottom > limit) {
            area.scrollTop += r.bottom - limit;
        }
    }
}
/* Після виходу: зірочки і позначка кількості на картці — за реальним станом обраних */
function pmRefreshSearchCard(key) {
    const idx = searchCardKeys.indexOf(key);
    resultBox
        .querySelectorAll('.qty-target')
        .forEach(b => b.classList.remove('qty-target'));
    if (idx < 0) return;
    const wl = loadWaitlist().find(i => i.key === key);
    resultBox
        .querySelectorAll(`.select-btn[data-idx="${idx}"]`)
        .forEach(b => {
            b.classList.toggle('selected', !!wl);
            b.textContent = wl ? '★' : '☆';
        });
    const pick = resultBox.querySelector(
        `.mat-pick[data-idx="${idx}"]`
    );
    if (!pick) return;
    const old =
        pick.parentElement.querySelector('.pm-qty-badge');
    if (old) old.remove();
    if (wl && wl.qty) {
        const badge = document.createElement('span');
        badge.className = 'pm-qty-badge';
        badge.textContent = wl.qty;
        pick.insertAdjacentElement('afterend', badge);
    }
}
/* Те, що вже вводили для цього матеріалу будь-де (спершу за тим самим ключем) */
function pmFindPrev(key, material, article) {
    const list = loadWaitlist();
    const exact = list.find(i => i.key === key);
    if (exact && exact.qty) return exact;
    const mat = String(material || '').trim();
    if (mat) {
        const same = list.filter(i =>
            i.qty && String(i.material || '').trim() === mat
        );
        const m =
            same.find(i =>
                article && pmArticleOfItem(i) === String(article)
            ) || same[0];
        if (m) return m;
    }
    return exact || null;
}
function enterPmSearchMode(key, pickEl) {
    const data = searchResultLookup[key];
    if (!data) return;
    setFilterPanelOpen(false);
    pmQtyMode = true;
    pmQtySource = 'search';
    pmQtyKey = key;
    pmQtyArticle = "";
    pmQtyCategory = "";
    pmQtyLabel = data.material;
    const existing =
        loadWaitlist().find(i => i.key === key);
    pmQtyHad = !!(existing && existing.qty);
    const prevS = pmFindPrev(key, data.material, '');
    pmQtyValue =
        prevS && prevS.qty ? String(prevS.qty) : "";
    pmCommentEl.value =
        prevS && prevS.comment ? prevS.comment : "";
    pmCommentEl.classList.toggle('hidden', !pmCommentEl.value);
    pmKbWasHidden = kbWrapper.classList.contains('hidden');
    kbWrapper.classList.add('hidden');
    pmSetPresets(
        pmQtySource === 'group' ||
        (pmQtySource === 'waitlist' && String(pmQtyKey).startsWith('pm|'))
    );
    pmPanelEl.classList.remove('hidden');
    pmRefreshPanel();
    pmSyncSpace();
    pmApplyTarget(true);
}
function pmSptsRow() {
    return [...articlesPageContent.querySelectorAll('[data-spts-key]')]
        .find(r => r.dataset.sptsKey === pmQtyKey) || null;
}
function pmApplySptsTarget(scroll) {
    articlesPageContent
        .querySelectorAll('.qty-target')
        .forEach(b => b.classList.remove('qty-target'));
    const row = pmSptsRow();
    if (!row) return;
    row.classList.add('qty-target');
    const code =
        row.querySelector('.qty-slot') ||
        row.querySelector('.wire-code');
    let badge = code ? code.querySelector('.pm-qty-badge') : null;
    if (pmQtyValue) {
        if (code && !badge) {
            badge = document.createElement('span');
            badge.className = 'pm-qty-badge';
            code.appendChild(badge);
        }
        if (badge) badge.textContent = pmQtyValue;
    } else if (badge) {
        badge.remove();
    }
    if (scroll) {
        const area = pmArea();
        const r = row.getBoundingClientRect();
        const limit = pmPanelEl.getBoundingClientRect().top - 12;
        if (area && r.bottom > limit) {
            area.scrollTop += r.bottom - limit;
        }
    }
}
function enterPmSptsMode(article, rowEl) {
    const kind = rowEl.dataset.sptsKind || '';
    const station = rowEl.dataset.sptsStation || '';
    const material = rowEl.dataset.sptsMaterial || '';
    pmQtyMode = true;
    pmQtySource = 'spts';
    pmQtyKey = rowEl.dataset.sptsKey;
    pmQtyArticle = article;
    pmQtyCategory = "";
    const stationsRaw = rowEl.dataset.sptsStations || '';
    const stationsArr = stationsRaw
        ? stationsRaw.split(',')
        : (station ? [station] : []);
    pmSptsData = {
        material,
        address: rowEl.dataset.sptsAddr || '',
        kind,
        station,
        stations: stationsArr,
        articles: { [article]: stationsArr }
    };
    pmQtyLabel =
        kind + ' · ' + material +
        (station ? ' · ст. ' + station : '');
    const existing =
        loadWaitlist().find(i => i.key === pmQtyKey);
    pmQtyHad = !!(existing && existing.qty);
    const prevP = pmFindPrev(pmQtyKey, material, article);
    pmQtyValue =
        prevP && prevP.qty ? String(prevP.qty) : "";
    pmCommentEl.value =
        prevP && prevP.comment ? prevP.comment : "";
    pmCommentEl.classList.toggle('hidden', !pmCommentEl.value);
    pmSetPresets(
        pmQtySource === 'group' ||
        (pmQtySource === 'waitlist' && String(pmQtyKey).startsWith('pm|'))
    );
    pmPanelEl.classList.remove('hidden');
    pmRefreshPanel();
    pmSyncSpace();
    pmApplyTarget(true);
}
function pmApplyGroupTarget(scroll) {
    articlesPageContent
        .querySelectorAll('.qty-target')
        .forEach(b => b.classList.remove('qty-target'));
    const el = [...articlesPageContent.querySelectorAll('[data-anav="list-pm-name"]')]
        .find(b => pmKey(pmQtyArticle, b.dataset.category) === pmQtyKey);
    if (!el) return;
    el.classList.add('qty-target');
    let badge =
        el.nextElementSibling &&
        el.nextElementSibling.classList.contains('pm-qty-badge')
            ? el.nextElementSibling
            : null;
    if (pmQtyValue) {
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'pm-qty-badge';
            el.insertAdjacentElement('afterend', badge);
        }
        badge.textContent = pmQtyValue;
    } else if (badge) {
        badge.remove();
    }
    if (scroll) {
        const area = pmArea();
        const r = el.getBoundingClientRect();
        const limit = pmPanelEl.getBoundingClientRect().top - 12;
        if (area && r.bottom > limit) {
            area.scrollTop += r.bottom - limit;
        }
    }
}
function enterPmGroupMode(article, category, station) {
    const short = premontageShortName(category);
    pmQtyMode = true;
    pmQtySource = 'group';
    pmQtyKey = pmKey(article, category);
    pmQtyArticle = article;
    pmQtyCategory = category;
    pmQtyLabel = short;
    const st = station && station !== '—' ? station : '';
    pmSptsData = {
        material: short,
        address: '',
        kind: 'Передмонтаж',
        station: st,
        stations: st ? [st] : [],
        articles: { [article]: st ? [st] : [] }
    };
    const existing =
        loadWaitlist().find(i => i.key === pmQtyKey);
    pmQtyHad = !!(existing && existing.qty);
    pmQtyValue =
        existing && existing.qty ? String(existing.qty) : "";
    pmCommentEl.value =
        existing && existing.comment ? existing.comment : "";
    pmCommentEl.classList.toggle('hidden', !pmCommentEl.value);
    pmSetPresets(true);
    pmPanelEl.classList.remove('hidden');
    pmRefreshPanel();
    pmSyncSpace();
    pmApplyTarget(true);
}
function pmApplyTarget(scroll) {
    if (pmQtySource === 'group') {
        pmApplyGroupTarget(scroll);
        return;
    }
    if (pmQtySource === 'waitlist') {
        pmApplyWaitlistTarget(scroll);
        return;
    }
    if (pmQtySource === 'spts') {
        pmApplySptsTarget(scroll);
        return;
    }
    if (pmQtySource === 'search') {
        pmApplySearchTarget(scroll);
        return;
    }
    articlesPageContent
        .querySelectorAll('.qty-target')
        .forEach(b => b.classList.remove('qty-target'));
    const btn = pmFindButton();
    if (!btn) return;
    btn.classList.add('qty-target');
    let badge = btn.querySelector('.pm-qty-badge');
    if (pmQtyValue) {
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'pm-qty-badge';
            btn.appendChild(badge);
        }
        badge.textContent = pmQtyValue;
    } else if (badge) {
        badge.remove();
    }
    if (scroll) {
        const area = pmArea();
        const r = btn.getBoundingClientRect();
        const limit = pmPanelEl.getBoundingClientRect().top - 12;
        if (area && r.bottom > limit) {
            area.scrollTop += r.bottom - limit;
        }
    }
}
function enterPmQtyMode(article, category, label) {
    pmQtyMode = true;
    pmQtySource = 'articles';
    pmQtyKey = pmKey(article, category);
    pmQtyArticle = article;
    pmQtyCategory = category;
    pmQtyLabel = label;
    const existing = loadWaitlist()
        .find(i => i.key === pmKey(article, category));
    /* Якщо вже є збережена кількість — показуємо її в полі */
    pmQtyHad = !!existing;
    pmQtyValue =
        existing && existing.qty ? String(existing.qty) : "";
    pmCommentEl.value =
        existing && existing.comment ? existing.comment : "";
    pmCommentEl.classList.toggle('hidden', !pmCommentEl.value);
    pmSetPresets(
        pmQtySource === 'group' ||
        (pmQtySource === 'waitlist' && String(pmQtyKey).startsWith('pm|'))
    );
    pmPanelEl.classList.remove('hidden');
    pmRefreshPanel();
    pmSyncSpace();
    pmApplyTarget(true);
}
/* Редагування передмонтажу тапом по рядку на сторінці "Обрані" */
function enterPmWaitlistEdit(idx) {
    const key = waitlistCardKeys[idx];
    if (key === undefined) return;
    const item = loadWaitlist().find(i => i.key === key);
    if (!item) return;
    if (pmQtyMode) {
        /* Перемикання на інший рядок: відновлюємо показ попереднього */
        pmQtyMode = false;
        renderWaitlistPage();
    }
    pmQtyMode = true;
    pmQtySource = 'waitlist';
    pmQtyHad = !!item.qty;
    pmQtyKey = key;
    pmQtyArticle = "";
    pmQtyCategory = "";
    pmQtyLabel =
        (item.kind ? item.kind + ' · ' : '') +
        item.material +
        (item.station ? ' · ст. ' + item.station : '');
    pmQtyValue = item.qty ? String(item.qty) : "";
    pmCommentEl.value = item.comment ? item.comment : "";
    pmCommentEl.classList.toggle('hidden', !pmCommentEl.value);
    pmSetPresets(
        pmQtySource === 'group' ||
        (pmQtySource === 'waitlist' && String(pmQtyKey).startsWith('pm|'))
    );
    pmPanelEl.classList.remove('hidden');
    pmRefreshPanel();
    pmSyncSpace();
    pmApplyTarget(true);
}
function exitPmQtyMode(rerender) {
    if (!pmQtyMode) return;
    const pmSrc = pmQtySource;
    const pmSrcKey = pmQtyKey;
    pmQtyMode = false;
    pmQtySource = 'articles';
    pmQtyValue = "";
    pmCommentEl.blur();
    pmCommentEl.value = "";
    pmCommentEl.classList.add('hidden');
    pmPanelEl.classList.add('hidden');
    pmSyncSpace();
    if (pmSrc === 'search') {
        pmRefreshSearchCard(pmSrcKey);
        if (!pmKbWasHidden) {
            kbWrapper.classList.remove('hidden');
        }
        return;
    }
    if (rerender) {
        if (pmSrc === 'waitlist') {
            renderWaitlistPage();
        } else {
            renderArticlesPage(true);
        }
    }
}
/* Поле очищено у вже позначеного передмонтажу → прибираємо його з обраних */
function pmRemoveSavedCurrent() {
    const list = loadWaitlist().filter(i => i.key !== pmQtyKey);
    saveWaitlist(list);
    articlesPageStack.forEach(s => {
        delete s.cachedHtml;
    });
}
function confirmPmQty() {
    if (!pmQtyMode) return;
    if (
        pmQtyHad &&
        pmQtyValue === ""
    ) {
        pmRemoveSavedCurrent();
        exitPmQtyMode(true);
        return;
    }
    if (pmQtySource === 'waitlist') {
        /* Порожньо = лишаємо кількість, правимо лише коментар; 0 = прибрати з обраних */
        const list = loadWaitlist();
        const wi = list.findIndex(i => i.key === pmQtyKey);
        if (wi >= 0) {
            if (pmQtyValue !== "" && /^\d+$/.test(pmQtyValue) && parseInt(pmQtyValue, 10) === 0) {
                list.splice(wi, 1);
            } else {
                if (pmQtyValue !== "") {
                    const fq = pmFinalQty();
                    if (fq !== null) list[wi].qty = fq;
                }
                list[wi].comment = pmCommentEl.value.trim();
            }
            saveWaitlist(list);
        }
        exitPmQtyMode(true);
        return;
    }
    const qty = pmFinalQty();
    if (qty === null || qty === 0) {
        pmDisplayEl.style.borderColor = '#ef4444';
        setTimeout(() => {
            pmDisplayEl.style.borderColor = '';
        }, 600);
        return;
    }
    let pmData = {
        material: pmQtyLabel,
        address: String(pmQtyArticle)
    };
    if (pmQtySource === 'search') {
        const d = searchResultLookup[pmQtyKey];
        if (!d) {
            exitPmQtyMode(true);
            return;
        }
        pmData = d;
    } else if (
        (pmQtySource === 'spts' || pmQtySource === 'group') &&
        pmSptsData
    ) {
        pmData = pmSptsData;
    }
    addWaitlistWithQty(
        pmQtyKey,
        pmData,
        qty,
        pmCommentEl.value.trim()
    );
    articlesPageStack.forEach(s => {
        delete s.cachedHtml;
    });
    exitPmQtyMode(true);
}
pmPanelEl.addEventListener('click', e => {
    const numPreset = e.target.closest('[data-pmn]');
    if (numPreset) {
        pmQtyValue = numPreset.dataset.pmn;
        pmRefreshPanel();
        pmApplyTarget(false);
        return;
    }
    const preset = e.target.closest('[data-pmp]');
    if (preset) {
        const w = preset.dataset.pmp;
        const pt = pmSplitQty(pmQtyValue);
        pmQtyValue = pmJoinQty(pt.num, w);
        pmRefreshPanel();
        pmApplyTarget(false);
        return;
    }
    const digit = e.target.closest('[data-pmv]');
    if (digit) {
        const v = digit.dataset.pmv;
        const pt = pmSplitQty(pmQtyValue);
        let num = pt.num;
        if (num === "0") num = "";
        if (
            num === "" &&
            v === "0" &&
            pmQtySource !== 'waitlist'
        ) {
            return;
        }
        if (num.length < 4) {
            pmQtyValue = pmJoinQty(num + v, pt.word);
            pmRefreshPanel();
            pmApplyTarget(false);
        }
        return;
    }
    const act = e.target.closest('[data-pm]');
    if (!act) return;
    const a = act.dataset.pm;
    if (a === 'clear') {
        const ptc = pmSplitQty(pmQtyValue);
        pmQtyValue = ptc.word ? ptc.num : "";
        pmRefreshPanel();
        pmApplyTarget(false);
    } else if (a === 'comment') {
        pmCommentEl.classList.toggle('hidden');
        pmSyncSpace();
        if (!pmCommentEl.classList.contains('hidden')) {
            pmCommentEl.focus();
        }
    } else if (a === 'cancel') {
        if (
            pmQtyHad &&
            pmQtyValue === ""
        ) {
            pmRemoveSavedCurrent();
        }
        exitPmQtyMode(true);
    } else if (a === 'ok') {
        confirmPmQty();
    }
});
/* ---------- Довге натискання ---------- */
function pmCancelPress() {
    if (pmPressTimer) {
        clearTimeout(pmPressTimer);
        pmPressTimer = null;
    }
    pmPressBtn = null;
}
let pmSkipWaitClick = false;
document.addEventListener('touchstart', () => {
    pmSkipWaitClick = false;
}, { capture: true, passive: true });
document.addEventListener('mousedown', () => {
    pmSkipWaitClick = false;
}, true);
function pmStartPress(btn, x, y, kind) {
    pmCancelPress();
    pmPressBtn = btn;
    pmPressX = x;
    pmPressY = y;
    pmPressTimer = setTimeout(() => {
        pmPressTimer = null;
        const b = pmPressBtn;
        pmPressBtn = null;
        if (!b || !b.isConnected) return;
        let go = null;
        if (kind === 'waitlist') {
            if (pmQtyMode) return;
            const wi = parseInt(b.dataset.pmEdit, 10);
            const itW = loadWaitlist().find(
                i => i.key === waitlistCardKeys[wi]
            );
            if (!itW) return;
            pmSkipWaitClick = true;
            go = () => {
                input.value = String(itW.material || '');
                goToPage(SEARCH_PAGE_INDEX);
                search();
            };
        } else if (kind === 'search') {
            const cardIdx=parseInt(b.dataset.idx,10),matKey=searchCardKeys[cardIdx],item=searchResultLookup[matKey];
            if(!item||typeof window.openSheetMaterialEditor!=='function')return;
            pmSkipWaitClick=true;
            go=()=>window.openSheetMaterialEditor(item.material,searchData.filter(r=>String(r.material||'').trim()===String(item.material||'').trim()),searchData,item.address);
        } else if (kind === 'spts') {
            const cur =
                articlesPageStack[articlesPageStack.length - 1];
            if (!cur || pmQtyMode) return;
            const okLevel =
                cur.level === 'list' ||
                cur.level === 'premontage-wires' ||
                cur.level === 'wire-results' ||
                (cur.level === 'results' && cur.action !== 'розміщення');
            if (!okLevel) return;
            const matS = decodeURIComponent(b.dataset.material || "");
            pmSkipWaitClick = true;
            go = () => {
                input.value = matS;
                goToPage(SEARCH_PAGE_INDEX);
                search();
            };
        } else {
            const cur =
                articlesPageStack[articlesPageStack.length - 1];
            if (!cur || cur.level !== 'premontage-categories') return;
            const catQty = b.dataset.category;
            const labelQty =
                b.dataset.label || b.textContent.trim();
            pmSkipWaitClick = true;
            /* Довге натискання на назві передмонтажу = кількість */
            go = () => {
                enterPmQtyMode(
                    cur.article,
                    catQty,
                    labelQty
                );
            };
        }
        /* Гасимо жести свайпу / "потягнути вниз" для цього дотику */
        pageDragging = false;
        pageSwipeCandidate = false;
        pullActive = false;
        try {
            if (navigator.vibrate) navigator.vibrate(40);
        } catch (_) {}
        go();
    }, kind === 'search' ? 3000 : PM_LONG_PRESS_MS);
}
articlesPageContent.addEventListener('touchstart', e => {
    if (!e.touches || e.touches.length !== 1) {
        pmCancelPress();
        return;
    }
    const btn = e.target.closest('[data-anav="category"]');
    if (btn) {
        pmStartPress(btn, e.touches[0].clientX, e.touches[0].clientY);
        return;
    }
    const row = e.target.closest('[data-spts-key]');
    if (row) {
        pmStartPress(
            row,
            e.touches[0].clientX,
            e.touches[0].clientY,
            'spts'
        );
    }
}, { passive: true });
articlesPageContent.addEventListener('touchmove', e => {
    if (!pmPressTimer || !e.touches.length) return;
    const t = e.touches[0];
    if (
        Math.abs(t.clientX - pmPressX) > 10 ||
        Math.abs(t.clientY - pmPressY) > 10
    ) {
        pmCancelPress();
    }
}, { passive: true });
articlesPageContent.addEventListener('touchend', pmCancelPress, { passive: true });
articlesPageContent.addEventListener('touchcancel', pmCancelPress, { passive: true });
articlesPageContent.addEventListener('contextmenu', e => {
    if (e.target.closest('[data-anav="category"]')) {
        e.preventDefault();
    }
});
/* ПК: те саме мишею */
articlesPageContent.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    const btn = e.target.closest('[data-anav="category"]');
    if (btn) {
        pmStartPress(btn, e.clientX, e.clientY);
        return;
    }
    const row = e.target.closest('[data-spts-key]');
    if (row) pmStartPress(row, e.clientX, e.clientY, 'spts');
});
articlesPageContent.addEventListener('mousemove', e => {
    if (!pmPressTimer) return;
    if (
        Math.abs(e.clientX - pmPressX) > 10 ||
        Math.abs(e.clientY - pmPressY) > 10
    ) {
        pmCancelPress();
    }
});
articlesPageContent.addEventListener('mouseup', pmCancelPress);
articlesPageContent.addEventListener('mouseleave', pmCancelPress);
/* Довге натискання на матеріалі в «Обраних» — правка кількості */
waitlistBox.addEventListener('touchstart', e => {
    pmSkipWaitClick = false;
    if (!e.touches || e.touches.length !== 1) { pmCancelPress(); return; }
    if (e.target.closest('.wl-star-btn')) return;
    const row = e.target.closest('[data-pm-edit]');
    if (row) pmStartPress(row, e.touches[0].clientX, e.touches[0].clientY, 'waitlist');
}, { passive: true });
waitlistBox.addEventListener('touchmove', e => {
    if (!pmPressTimer || !e.touches.length) return;
    const t = e.touches[0];
    if (Math.abs(t.clientX - pmPressX) > 10 || Math.abs(t.clientY - pmPressY) > 10) pmCancelPress();
}, { passive: true });
waitlistBox.addEventListener('touchend', pmCancelPress, { passive: true });
waitlistBox.addEventListener('touchcancel', pmCancelPress, { passive: true });
waitlistBox.addEventListener('contextmenu', e => {
    if (e.target.closest('[data-pm-edit]')) e.preventDefault();
});
waitlistBox.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    pmSkipWaitClick = false;
    if (e.target.closest('.wl-star-btn')) return;
    const row = e.target.closest('[data-pm-edit]');
    if (row) pmStartPress(row, e.clientX, e.clientY, 'waitlist');
});
waitlistBox.addEventListener('mouseup', pmCancelPress);
waitlistBox.addEventListener('mouseleave', pmCancelPress);
/* Те саме довге натискання — на знайденому матеріалі на сторінці пошуку */
resultBox.addEventListener('touchstart', e => {
    if (!e.touches || e.touches.length !== 1) {
        pmCancelPress();
        return;
    }
    const pick = e.target.closest('.mat-pick');
    if (!pick) return;
    pmStartPress(
        pick,
        e.touches[0].clientX,
        e.touches[0].clientY,
        'search'
    );
}, { passive: true });
resultBox.addEventListener('touchmove', e => {
    if (!pmPressTimer || !e.touches.length) return;
    const t = e.touches[0];
    if (
        Math.abs(t.clientX - pmPressX) > 10 ||
        Math.abs(t.clientY - pmPressY) > 10
    ) {
        pmCancelPress();
    }
}, { passive: true });
resultBox.addEventListener('touchend', pmCancelPress, { passive: true });
resultBox.addEventListener('touchcancel', pmCancelPress, { passive: true });
resultBox.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    const pick = e.target.closest('.mat-pick');
    if (pick) pmStartPress(pick, e.clientX, e.clientY, 'search');
});
resultBox.addEventListener('mousemove', e => {
    if (!pmPressTimer) return;
    if (
        Math.abs(e.clientX - pmPressX) > 10 ||
        Math.abs(e.clientY - pmPressY) > 10
    ) {
        pmCancelPress();
    }
});
resultBox.addEventListener('mouseup', pmCancelPress);
resultBox.addEventListener('mouseleave', pmCancelPress);
/* ==================== КЛІКИ НА АРТИКУЛАХ ==================== */
articlesPageContent.addEventListener(
    'click',
    (e) => {
        const btn =
            e.target.closest(
                '[data-anav]'
            );
        if (!btn) return;
        /* Поки відкрита клавіатура кількості — звичайні тапи ігноруємо */
        if (pmQtyMode) return;
        const nav =
            btn.dataset.anav;
        const current =
            articlesPageStack[
                articlesPageStack.length - 1
            ];
        /* ---------- ПЕРЕМИКАЧІ РОЗМІЩЕННЯ ---------- */
        if (
            nav === 'toggle-shared' ||
            nav === 'toggle-shared-all' ||
            nav === 'toggle-qty'
        ) {
            if (
                current &&
                current.level === 'results'
            ) {
                if (nav === 'toggle-shared') {
                    current.shared =
                        !current.shared;
                    if (current.shared) current.sharedAll = false;
                } else if (nav === 'toggle-shared-all') {
                    current.sharedAll =
                        !current.sharedAll;
                    if (current.sharedAll) current.shared = false;
                } else {
                    current.sortQty =
                        !current.sortQty;
                }
                renderArticlesPage(true);
            }
            return;
        }
        /* ---------- ДО ПОШУКУ ---------- */
        if (nav === 'list-pm-name') {
            if (current && current.level === 'list') {
                enterPmGroupMode(
                    current.article,
                    btn.dataset.category,
                    btn.dataset.station || ''
                );
            }
            return;
        }
        if (nav === 'list-pm-group') {
            toggleListPmClosed(btn.dataset.key || '');
            articlesPageStack.forEach(st => {
                delete st.cachedHtml;
            });
            renderArticlesPage(true);
            return;
        }
        if (
            nav === 'plc-shared-with' ||
            nav === 'plc-shared-off' ||
            nav === 'plc-shared-pick'
        ) {
            if (
                current &&
                current.level === 'results' &&
                current.action === 'розміщення'
            ) {
                if (nav === 'plc-shared-off') {
                    current.shMode = '';
                    current.shWith = '';
                } else if (nav === 'plc-shared-pick') {
                    current.shWith = btn.dataset.article || '';
                    current.shMode = current.shWith ? 'view' : '';
                } else {
                    current.shMode =
                        current.shMode === 'pick' ? '' : 'pick';
                }
                renderArticlesPage(true);
            }
            return;
        }
        if (nav === 'list-st-toggle') {
            saveListStOpen(!loadListStOpen());
            articlesPageStack.forEach(st => {
                delete st.cachedHtml;
            });
            renderArticlesPage(true);
            return;
        }
        if (nav === 'list-pm-toggle') {
            saveListPmOpen(!loadListPmOpen());
            articlesPageStack.forEach(st => {
                delete st.cachedHtml;
            });
            renderArticlesPage(true);
            return;
        }
        if (nav === 'to-search' && btn.dataset.sptsKey !== undefined) {
            if (pmSkipWaitClick) return;
            const curS =
                articlesPageStack[articlesPageStack.length - 1];
            if (!curS) return;
            const okLevelS =
                curS.level === 'list' ||
                curS.level === 'premontage-wires' ||
                curS.level === 'wire-results' ||
                (curS.level === 'results' && curS.action !== 'розміщення');
            if (okLevelS) enterPmSptsMode(curS.article, btn);
            return;
        }
        if (nav === 'to-search') {
            const material =
                decodeURIComponent(
                    btn.dataset.material || ""
                );
            input.value =
                material;
            goToPage(
                SEARCH_PAGE_INDEX
            );
            search();
            return;
        }
        /* ---------- ОБРАНЕ ---------- */
        if (
            nav === 'article-favorite'
        ) {
            toggleArticleFavorite(
                btn.dataset.article
            );
            articlesPageStack.forEach(st => {
                delete st.cachedHtml;
            });
            renderArticlesPage(
                true
            );
            renderSearchFavoriteArticles();
            return;
        }
        /* ---------- АРТИКУЛ ---------- */
        if (nav === 'article') {
            articlesPageStack.push({
                level: 'actions',
                article: btn.dataset.article
            });
            renderArticlesPage();
            return;
        }
        /* ---------- ДІЯ ---------- */
        if (nav === 'action') {
            const action =
                btn.dataset.action;
            if (
                action === 'передмонтаж'
            ) {
                articlesPageStack.push({
                    level: 'premontage-categories',
                    article: current.article
                });
            } else if (
                action === 'проводи'
            ) {
                articlesPageStack.push({
                    level: 'wire-stations',
                    article: current.article
                });
            } else if (
                action === 'список'
            ) {
                articlesPageStack.push({
                    level: 'list',
                    article: current.article
                });
            } else {
                articlesPageStack.push({
                    level: 'results',
                    article: current.article,
                    action
                });
            }
            renderArticlesPage();
            return;
        }
        /* ---------- КАТЕГОРІЯ ---------- */
        if (nav === 'category') {
            /* Тап по назві передмонтажу = відкрити; довге натискання = кількість */
            if (pmSkipWaitClick) return;
            if (current.level === 'premontage-categories') {
                articlesPageStack.push({
                    level: 'premontage-wires',
                    article: current.article,
                    category: btn.dataset.category
                });
                renderArticlesPage();
            }
            return;
        }
        if (nav === 'category-open') {
            articlesPageStack.push({
                level: 'premontage-wires',
                article: current.article,
                category: btn.dataset.category
            });
            renderArticlesPage();
            return;
        }
        /* ---------- СТАНЦІЯ ПРОВОДУ ---------- */
        if (nav === 'wire-station') {
            articlesPageStack.push({
                level: 'wire-results',
                article: current.article,
                station: btn.dataset.station
            });
            renderArticlesPage();
            return;
        }
    }
);
/* ==================== ПОШУК (тільки по колонці B — матеріал) ==================== */
function search() {
    if (qtyMode) return;
    if (pmQtyMode && pmQtySource === 'search') return;
    const v =
        input.value.toLowerCase();
    const showKeyboard = () => {
        if (
            !qtyMode &&
            !pmQtyMode &&
            currentPage === SEARCH_PAGE_INDEX
        ) {
            kbWrapper.classList.remove('hidden');
        }
    };
    if (!v) {
        resultBox.innerHTML = "";
        showKeyboard();
        return;
    }
    const isNumOnly =
        /^\d+$/.test(v);
    const isSpecialSearch = false;
    const matchesQuery = x => {
        const material =
            String(x.material || "")
                .toLowerCase();
        if (isNumOnly) {
            /* Тільки збіг з кінця; пробіли наприкінці клітинки не рахуються */
            return (
                material.trimEnd().endsWith(v) ||
                material.replace(/\D/g, "") === v
            );
        }
        return material.startsWith(v);
    };
    let filtered =
        getSearchRowsForFilters().filter(matchesQuery);
    /*
        Якщо за активними фільтрами нічого не знайдено — показуємо шуканий
        матеріал з усіх даних (навіть якщо він вимкнений у фільтрі).
        Налаштування фільтра при цьому не змінюються.
    */
    if (!filtered.length && selectedSearchFilters.length) {
        filtered = searchData.filter(matchesQuery);
    }
    /*
        Запис з адресного аркуша (напр. 15812345) не показуємо окремою
        карткою, якщо знайдено матеріал з такими самими цифрами
        (напр. ts15812345), який уже отримав цю адресу.
    */
    const coveredByData = new Set();
    filtered.forEach(x => {
        if (x.sourceGid === ADDRESS_GID) return;
        const dk = digitKey(x.material);
        if (dk) {
            coveredByData.add(
                dk + "|" + String(x.address || "").trim()
            );
        }
    });
    if (coveredByData.size) {
        filtered = filtered.filter(x =>
            x.sourceGid !== ADDRESS_GID ||
            !coveredByData.has(
                digitKey(x.material) + "|" +
                String(x.address || "").trim()
            )
        );
    }
    if (!filtered.length) {
        resultBox.innerHTML =
            '<div style="text-align:center; padding:40px; color:#aaa;">Не знайдено</div>';
        showKeyboard();
        return;
    }
    let html = "";
    searchCardKeys = [];
    searchResultLookup = {};
    const grouped = {};
    /* Артикули зі спільної лінії (аркуш SHARED_GID) для кожного матеріалу */
    const sharedByMat = {};
    const wireRowsByMat = new Map();
    filtered.forEach(x => {
        const matKey =
            x.material +
            "|" +
            x.address;
        if (!wireRowsByMat.has(matKey)) wireRowsByMat.set(matKey, []);
        wireRowsByMat.get(matKey).push(x);
        if (!grouped[matKey]) {
            grouped[matKey] = {};
        }
        if (
            !grouped[matKey][x.article]
        ) {
            grouped[matKey][x.article] =
                new Set();
        }
        grouped[matKey][x.article]
            .add(x.station);
        if (x.shared && x.sharedGroup) {
            (sharedByMat[matKey] =
                sharedByMat[matKey] || {})[x.article] = x.sharedGroup;
        }
    });
    /* Матеріали без артикулу — в кінці списку */
    const hasArt = k =>
        Object.keys(grouped[k]).some(a => String(a).trim());
    const orderedKeys = Object.keys(grouped);
    const withArt = orderedKeys.filter(k => hasArt(k));
    const withoutArt = orderedKeys.filter(k => !hasArt(k));
    const favoriteArticles = new Set(loadArticleFavorites().map(String));
    const hasFavoriteArticle = key => Object.keys(grouped[key]).some(raw => {
        let expanded = [];
        try { expanded = expandArticleValue(raw); } catch (_) {}
        return (expanded.length ? expanded : [raw]).some(article => favoriteArticles.has(String(article)));
    });
    withArt.sort((a, b) => Number(hasFavoriteArticle(b)) - Number(hasFavoriteArticle(a)));
    withoutArt.sort((a, b) => Number(hasFavoriteArticle(b)) - Number(hasFavoriteArticle(a)));
    for (
        const matKey of [...withArt, ...withoutArt]
    ) {
        const [
            matName,
            matAddr
        ] =
            matKey.split("|");

        const matHtml =
            highlight(
                matName,
                v,
                isNumOnly
            );
        const addrHtml =
            escapeHtml(matAddr);
        const mergedArticles =
            mergeAbbreviatedArticles(
                grouped[matKey]
            );
        const articlesPlain = {};
        for (
            let art in mergedArticles
        ) {
            articlesPlain[art] =
                [...mergedArticles[art]];
        }
        searchResultLookup[matKey] = {
            material: matName,
            address: matAddr,
            articles: articlesPlain
        };
        const cardIdx =
            searchCardKeys.push(
                matKey
            ) - 1;
        const selected =
            isInWaitlist(
                matKey
            );
        const searchWireBand = wireBandHtml(matName,'','',matAddr,wireRowsByMat.get(matKey));
        html += `
            <div class="result-card">
                <div class="result-top">
                    <span class="result-material-badge">
                        <button
                            class="select-btn star-left${selected ? ' selected' : ''}"
                            data-idx="${cardIdx}">
                            ${selected ? '★' : '☆'}
                        </button>
                        <span class="box-icon ico">📦</span>
                        <button type="button" class="mat-pick${searchWireBand ? ' wire-color-field' : ''}" title="Затисни на 3 секунди для редагування" data-idx="${cardIdx}">${matHtml}${searchWireBand}</button>${
                        (() => {
                            const wlQ =
                                (loadWaitlist().find(
                                    i => i.key === matKey
                                ) || {}).qty;
                            return wlQ
                                ? `<span class="pm-qty-badge">${escapeHtml(wlQ)}</span>`
                                : '';
                        })()
                    }
                    </span>
                    <div
                        style="display:flex; align-items:center; gap:8px;">
                        <span class="result-address-new">
                            ${addrHtml}
                        </span>
                        <button
                            class="select-btn star-right${selected ? ' selected' : ''}"
                            data-idx="${cardIdx}">
                            ${selected ? '★' : '☆'}
                        </button>
                    </div>
                </div>
        `;
        /*
            Спільна лінія: якщо один матеріал є на кількох артикулах з аркуша
            SHARED_GID — усі вони збираються в ОДИН блок (артикули один під
            одним, станції спільні).
        */
        const sharedMap = sharedByMat[matKey] || {};
        const byLine = {};
        Object.keys(mergedArticles).forEach(a => {
            const g = sharedMap[a];
            if (g && String(a).trim()) {
                (byLine[g] = byLine[g] || []).push(a);
            }
        });
        const sharedSet = new Set();
        Object.keys(byLine).forEach(g => {
            const sharedList = byLine[g];
            if (sharedList.length < 2) return;
            sharedList.forEach(a => sharedSet.add(a));
            const stSet = new Set();
            sharedList.forEach(a =>
                mergedArticles[a].forEach(s => stSet.add(s))
            );
            const stackHtml =
                '<span class="art-r-stack">' +
                sharedList.map(a =>
                    '<span>' +
                    renderArticleNumber(a, v, isNumOnly, true, true) +
                    '</span>'
                ).join('') +
                '</span>';
            const sharedStationsHtml =
                buildStationsHtml(
                    uniqueDisplayStations(stSet)
                        .map(st => escapeHtml(st))
                );
            html += `
                <div class="article-row">
                    <span class="article-number">
                        ${stackHtml}
                    </span>
                    <span class="article-stations">
                        ${sharedStationsHtml}
                    </span>
                </div>
            `;
        });
        /*
            Решта артикулів — кожен окремим рядком зі своїми станціями.
            Разом групуються ЛИШЕ артикули однієї лінії "спільна" (вище).
        */
        const hasRealArt =
            Object.keys(mergedArticles).some(a => String(a).trim());
        for (
            let art in mergedArticles
        ) {
            if (sharedSet.has(art)) {
                continue;
            }
            if (!String(art).trim() && hasRealArt) {
                /* Той самий матеріал і адреса вже показані з артикулом */
                continue;
            }
            const artHtml =
                renderArticleNumber(
                    art,
                    v,
                    isNumOnly,
                    true,
                    true
                );
            const stationsHtml =
                buildStationsHtml(
                    uniqueDisplayStations(mergedArticles[art])
                        .map(st => escapeHtml(st))
                );
            html += `
                <div class="article-row">
                    <span class="article-number">
                        ${artHtml}
                    </span>
                    <span class="article-stations">
                        ${stationsHtml}
                    </span>
                </div>
            `;
        }
        html +=
            `</div>`;
    }
    resultBox.innerHTML =
        html;
}
/* ==================== ДАТА ==================== */
function formatDate(ts) {
    const d =
        new Date(
            parseInt(
                ts,
                10
            )
        );
    const pad =
        n =>
            String(n)
                .padStart(2, '0');
    return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
/* ==================== РІДНИЙ СВАЙП СТОРІНОК ==================== */
function nativeScrollToPage(n, smooth) {
    if (!pagesViewport) return;
    pagesViewport.scrollTo({
        left: n * pagesViewport.clientWidth,
        behavior: smooth ? 'smooth' : 'auto'
    });
}
function syncNativeLock() {
    /* Рівні артикулів тепер теж гортаються рідним скролом (пейджер), блокування не потрібне */
    if (pagesViewport) pagesViewport.classList.remove('native-lock');
}
/* ---------- Пейджер рівнів артикулів ---------- */
const articlesPager = document.getElementById('articles-pager');
const articlesPrevContent = document.getElementById('articles-prev-content');
/* Усі попередні рівні лежать у пейджері зліва від поточного — як сторінки в головному перемикачі:
   [рівень 1][рівень 2]…[поточний]. Свайп назад — це просто прокрутка до сусіднього рівня. */
function renderArticlesPrevPane() {
    if (!articlesPager) return;
    articlesPager.querySelectorAll('.articles-prev-pane').forEach(el => el.remove());
    const cur = articlesPager.querySelector('.scroll-area:not(.articles-prev-pane)');
    const depth = articlesPageStack.length;
    if (depth > 1 && cur) {
        for (let i = 0; i < depth - 1; i++) {
            const ps = articlesPageStack[i];
            let html = '';
            try {
                if (ps && ps.level === 'articles') {
                    html = buildArticlesLevelHtml(i, 50);
                } else if (ps) {
                    if (!ps.cachedHtml) ps.cachedHtml = buildArticlesLevelHtml(i);
                    html = ps.cachedHtml;
                }
            } catch (e) {}
            const pane = document.createElement('div');
            pane.className = 'scroll-area articles-prev-pane';
            pane.setAttribute('aria-hidden', 'true');
            pane.style.order = String(i - (depth - 1));
            pane.innerHTML = '<div>' + html + '</div>';
            articlesPager.appendChild(pane);
        }
        articlesPager.classList.add('has-prev');
        articlesPager.scrollTo({ left: (depth - 1) * articlesPager.clientWidth, behavior: 'instant' });
    } else {
        articlesPager.classList.remove('has-prev');
        articlesPager.scrollTo({ left: 0, behavior: 'instant' });
    }
}
let articlesPagerTimer = 0;
let articlesPagerTouching = false;
/* Рівень «закріплюється» лише коли прокрутка спинилась на сусідньому рівні: до цього жодних змін у DOM */
function articlesPagerCommit() {
    if (!articlesPager || !articlesPager.classList.contains('has-prev')) return;
    if (articlesPagerTouching) return;
    const depth = articlesPageStack.length;
    if (depth <= 1) return;
    const w = articlesPager.clientWidth || 1;
    const x = articlesPager.scrollLeft;
    const idx = Math.round(x / w);
    if (Math.abs(x - idx * w) > 2) return;
    if (idx >= depth - 1) return;
    const sc = articlesPager.querySelector('.scroll-area:not(.articles-prev-pane)');
    if (sc) sc.scrollTop = 0;
    popArticlesPageLevel(idx + 1);
}
if (articlesPager) {
    /* Тап, що почався на попередньому рівні під час доїзду: після закріплення рівня DOM замінюється,
       тому запам'ятовуємо, яка кнопка була під пальцем, і натискаємо її на touchend */
    let pagerTapRescue = null;
    articlesPager.addEventListener('touchstart', e => {
        clearTimeout(articlesPagerTimer);
        pagerTapRescue = null;
        /* Новий дотик, поки пейджер ще доїжджає до попереднього рівня: закріплюємо рівень одразу
           (з коротким плавним доїздом замість стрибка), щоб цей свайп пішов далі на головний перемикач */
        if (articlesPager.classList.contains('has-prev') && articlesPageStack.length > 1) {
            const w = articlesPager.clientWidth || 1;
            const x = articlesPager.scrollLeft;
            const idx = Math.round(x / w);
            const off = x - idx * w;
            if (idx < articlesPageStack.length - 1 && Math.abs(off) < w * 0.5) {
                try {
                    const t0 = e.touches && e.touches[0];
                    const depthNow = articlesPageStack.length;
                    if (t0) {
                        const pane = [...articlesPager.querySelectorAll('.articles-prev-pane')]
                            .find(pn => parseInt(pn.style.order, 10) === idx - (depthNow - 1));
                        if (pane) {
                            const btns = [...pane.querySelectorAll('button, [data-anav]')];
                            const n = btns.findIndex(b => {
                                const r = b.getBoundingClientRect();
                                return t0.clientX >= r.left && t0.clientX <= r.right &&
                                    t0.clientY >= r.top && t0.clientY <= r.bottom;
                            });
                            if (n >= 0) {
                                pagerTapRescue = { n, x: t0.clientX, y: t0.clientY, t: performance.now() };
                            }
                        }
                    }
                } catch (_) {}
                popArticlesPageLevel(idx + 1);
                /* Старий елемент під пальцем уже відʼєднано від сторінки — події його touchend не доходять до документа,
                   тому слухаємо кінець дотику прямо на ньому */
                if (e.target && e.target.addEventListener) {
                    ['touchend', 'touchcancel'].forEach(ev =>
                        e.target.addEventListener(ev, pagerTouchEnd, { once: true, passive: true }));
                }
                const sc = articlesPager.querySelector('.scroll-area:not(.articles-prev-pane)');
                if (sc) {
                    sc.scrollTop = 0;
                }
                if (sc && Math.abs(off) > 2) {
                    sc.style.transition = 'none';
                    sc.style.transform = 'translateX(' + (-off) + 'px)';
                    void sc.offsetWidth;
                    sc.style.transition = 'transform 110ms ease-out';
                    sc.style.transform = 'translateX(0)';
                    setTimeout(() => { sc.style.transition = ''; sc.style.transform = ''; }, 140);
                }
            }
        }
        articlesPagerTouching = true;
    }, { passive: true });
    const pagerTouchEnd = e => {
        articlesPagerTouching = false;
        if (pagerTapRescue) {
            const r = pagerTapRescue;
            pagerTapRescue = null;
            const ct = e && e.changedTouches && e.changedTouches[0];
            if (ct && e.type === 'touchend' &&
                Math.abs(ct.clientX - r.x) < 12 && Math.abs(ct.clientY - r.y) < 12 &&
                performance.now() - r.t < 600) {
                const container = document.getElementById('articles-page-content');
                const target = container && container.querySelectorAll('button, [data-anav]')[r.n];
                if (target) {
                    target.click();
                    suppressNextClick = true;
                    setTimeout(() => { suppressNextClick = false; }, 400);
                }
            }
        }
        clearTimeout(articlesPagerTimer);
        articlesPagerTimer = setTimeout(articlesPagerCommit, 120);
    };
    articlesPager.addEventListener('touchend', pagerTouchEnd, { passive: true });
    articlesPager.addEventListener('touchcancel', pagerTouchEnd, { passive: true });
    articlesPager.addEventListener('scroll', () => {
        clearTimeout(articlesPagerTimer);
        articlesPagerTimer = setTimeout(articlesPagerCommit, 90);
    }, { passive: true });
    if ('onscrollend' in window) {
        articlesPager.addEventListener('scrollend', () => {
            clearTimeout(articlesPagerTimer);
            articlesPagerCommit();
        }, { passive: true });
    }
    window.addEventListener('resize', () => {
        if (articlesPager.classList.contains('has-prev')) {
            articlesPager.scrollTo({ left: (articlesPageStack.length - 1) * articlesPager.clientWidth, behavior: 'instant' });
        }
    });
}
function applyNativeSwipe() {
    document.body.classList.add('native-swipe');
    syncNativeLock();
    nativeScrollToPage(currentPage, false);
}
/* Сторінка змінилась рідним скролом — виконуємо те саме, що після свайпу */
function nativePageSettled() {
    if (!pagesViewport) return;
    /* Якщо пейджер рівнів стоїть на попередньому рівні — закріплюємо його до будь-яких перерендерів */
    articlesPagerTouching = false;
    articlesPagerCommit();
    const w = pagesViewport.clientWidth || 1;
    let target = Math.round(pagesViewport.scrollLeft / w);
    target = Math.max(0, Math.min(TOTAL_PAGES - 1, target));
    if (target === currentPage) return;
    if (!adminMode && target !== SEARCH_PAGE_INDEX) {
        nativeScrollToPage(SEARCH_PAGE_INDEX, false);
        return;
    }
    if (target !== SEARCH_PAGE_INDEX) exitQtyMode();
    exitPmQtyMode(false);
    setWaitlistLogOpen(false);
    currentPage = target;
    if (target === SEARCH_PAGE_INDEX) {
        kbWrapper.classList.remove('hidden');
        if (input.value) search();
    } else {
        kbWrapper.classList.add('hidden');
        if (target === 0) {
            renderWaitlistPage();
        } else if (target === ARTICLES_PAGE_INDEX) {
            renderArticlesPage();
        }
    }
    syncNativeLock();
}
if (pagesViewport) {
    let nativeTimer = 0;
    pagesViewport.addEventListener('scroll', () => {
        clearTimeout(nativeTimer);
        nativeTimer = setTimeout(nativePageSettled, 90);
    }, { passive: true });
    if ('onscrollend' in window) {
        pagesViewport.addEventListener('scrollend', () => {
            clearTimeout(nativeTimer);
            nativePageSettled();
        }, { passive: true });
    }
    window.addEventListener('resize', () => {
        nativeScrollToPage(currentPage, false);
    });
}
/* ==================== ПЕРЕХІД МІЖ ГОЛОВНИМИ СТОРІНКАМИ ==================== */
function goToPage(n) {
    /* У публічному режимі доступна лише сторінка пошуку */
    if (!adminMode) n = SEARCH_PAGE_INDEX;
    exitPmQtyMode(false);
    setWaitlistLogOpen(false);
    n =
        Math.max(
            0,
            Math.min(
                TOTAL_PAGES - 1,
                n
            )
        );
    if (n !== SEARCH_PAGE_INDEX) {
        exitQtyMode();
    }
    currentPage = n;
    pagesEl.style.transform =
        `translateX(-${n * pageWidthPercent}%)`;
    nativeScrollToPage(n, true);
    syncNativeLock();
    if (
        n === SEARCH_PAGE_INDEX
    ) {
        kbWrapper.classList.remove(
            'hidden'
        );
        if (input.value) search();
    } else {
        kbWrapper.classList.add(
            'hidden'
        );
        if (n === 0) {
            renderWaitlistPage();
        } else if (
            n === ARTICLES_PAGE_INDEX
        ) {
            renderArticlesPage();
        }
    }
}
/* ==================== ГОРИЗОНТАЛЬНИЙ СВАЙП ==================== */
let pageDragStartX = 0;
let pageDragStartY = 0;
let pageDragBasePage = 0;
let pageDragging = false;
let pageMoved = false;
let pageDragPxWidth = 0;
let pageSwipeCandidate = false;
let suppressNextClick = false;
let innerDragRaf = 0;
let innerDragX = 0;
/*
    ЗБІЛЬШЕНО з 14 до 24: дрейф пальця при звичайному натисканні
    більше не сприймається як початок свайпу.
*/
const PAGE_SWIPE_START_PX = 24;
function finishPageDrag(dx) {
    if (innerDragRaf) {
        cancelAnimationFrame(innerDragRaf);
        innerDragRaf = 0;
    }
    const SWIPE_THRESHOLD =
        Math.max(
            55,
            pageDragPxWidth * 0.20
        );
    const moveDur = 0.35;
    const moveEase = 'cubic-bezier(0.4, 0, 0.2, 1)';
    const pageArticlesEl =
        document.getElementById(
            'page-articles'
        );
    /*
        ВНУТРІШНЯ НАВІГАЦІЯ АРТИКУЛІВ
    */
    if (
        pageDragBasePage === ARTICLES_PAGE_INDEX &&
        articlesPageStack.length > 1
    ) {
        const wrapper =
            document.getElementById(
                'articles-drag-wrapper'
            );
        if (!wrapper) {
            if (pageArticlesEl) {
                pageArticlesEl.classList.remove(
                    'articles-swiping'
                );
            }
            renderArticlesPage();
            return;
        }
        let settled = false;
        const settle = (goBack) => {
            if (settled) return;
            settled = true;
            if (pageArticlesEl) {
                pageArticlesEl.classList.remove(
                    'articles-swiping'
                );
            }
            if (goBack) {
                popArticlesPageLevel();
            } else {
                renderArticlesPage();
            }
        };
        wrapper.style.transition =
            `transform ${moveDur}s ${moveEase}`;
        const willGoBack =
            dx >= SWIPE_THRESHOLD;
        if (
            willGoBack
        ) {
            wrapper.style.transform =
                'translateX(0px)';
            const onDone = (ev) => {
                if (
                    ev &&
                    ev.target !== wrapper
                ) {
                    return;
                }
                wrapper.removeEventListener(
                    'transitionend',
                    onDone
                );
                settle(true);
            };
            wrapper.addEventListener(
                'transitionend',
                onDone
            );
            setTimeout(
                () => settle(true),
                400
            );
        } else {
            wrapper.style.transform =
                `translateX(-${pageDragPxWidth}px)`;
            const onCancel = (ev) => {
                if (
                    ev &&
                    ev.target !== wrapper
                ) {
                    return;
                }
                wrapper.removeEventListener(
                    'transitionend',
                    onCancel
                );
                settle(false);
            };
            wrapper.addEventListener(
                'transitionend',
                onCancel
            );
            setTimeout(
                () => settle(false),
                400
            );
        }
        return;
    }
    let target =
        pageDragBasePage;
    if (
        Math.abs(dx) >=
        SWIPE_THRESHOLD
    ) {
        const dir =
            dx > 0 ? -1 : 1;
        target =
            Math.max(
                0,
                Math.min(
                    TOTAL_PAGES - 1,
                    pageDragBasePage + dir
                )
            );
    }
    pagesEl.style.transition =
        `transform ${moveDur}s ${moveEase}`;
    if (target !== SEARCH_PAGE_INDEX) {
        exitQtyMode();
    }
    currentPage = target;
    pagesEl.style.transform =
        `translateX(-${target * pageWidthPercent}%)`;
    if (
        target === SEARCH_PAGE_INDEX
    ) {
        kbWrapper.classList.remove(
            'hidden'
        );
        if (input.value) search();
    } else {
        kbWrapper.classList.add(
            'hidden'
        );
        if (target === 0) {
            renderWaitlistPage();
        } else if (
            target === ARTICLES_PAGE_INDEX
        ) {
            renderArticlesPage();
        }
    }
}
/* ==================== TOUCH START ==================== */
document.addEventListener(
    'touchstart',
    e => {
        /* Поки відкрита клавіатура кількості передмонтажу — свайпи вимкнені */
        if (pmQtyMode) return;
        if (e.target.closest && e.target.closest('#wl-history')) return;
        if (
            !e.touches ||
            e.touches.length !== 1
        ) {
            return;
        }
        const touch =
            e.touches[0];
        pageDragStartX =
            touch.clientX;
        pageDragStartY =
            touch.clientY;
        pageDragBasePage =
            currentPage;
        pageDragPxWidth =
            (
                pagesEl.parentElement
                    ? pagesEl.parentElement.clientWidth
                    : window.innerWidth
            ) ||
            window.innerWidth;
        pageDragging = true;
        pageMoved = false;
        pageSwipeCandidate = true;
    },
    {
        passive: true
    }
);
/* ==================== TOUCH MOVE ==================== */
document.addEventListener(
    'touchmove',
    e => {
        if (
            !pageDragging ||
            !pageSwipeCandidate ||
            !e.touches ||
            e.touches.length !== 1
        ) {
            return;
        }
        /* Рідний режим: якщо браузер уже забрав жест — не втручаємось і не вважаємо тапом */
        if (
            !pageMoved && !e.cancelable &&
            true
        ) {
            pageDragging = false;
            pageSwipeCandidate = false;
            return;
        }
        const touch =
            e.touches[0];
        let dx =
            touch.clientX -
            pageDragStartX;
        const dy =
            touch.clientY -
            pageDragStartY;
        if (!pageMoved) {
            const absX =
                Math.abs(dx);
            const absY =
                Math.abs(dy);
            if (
                Math.max(
                    absX,
                    absY
                ) < PAGE_SWIPE_START_PX
            ) {
                return;
            }
            /* Публічний режим: свайпи між сторінками вимкнено */
            if (!adminMode) {
                pageDragging = false;
                pageSwipeCandidate = false;
                return;
            }
            if (
                absY > absX
            ) {
                pageDragging = false;
                pageSwipeCandidate =
                    false;
                return;
            }
            if (
                true
            ) {
                pageDragging = false;
                pageSwipeCandidate = false;
                return;
            }
            pageMoved = true;
            /*
                Плавний старт: рахуємо рух від точки, де жест розпізнано,
                щоб сторінка не "стрибала" на поріг розпізнавання (~24px).
            */
            pageDragStartX = touch.clientX;
            pageDragStartY = touch.clientY;
            dx = 0;
            try {
                e.preventDefault();
            } catch (_) {}
            if (
                pageDragBasePage !== ARTICLES_PAGE_INDEX ||
                articlesPageStack.length <= 1
            ) {
                pagesEl.style.transition =
                    'none';
            } else {
                const contentW =
                    articlesPageContent.clientWidth ||
                    pageDragPxWidth;
                pageDragPxWidth =
                    contentW;
                const prevState =
                    articlesPageStack[
                        articlesPageStack.length - 2
                    ];
                /*
                    Під час перетягування попередня панель потрібна лише для вигляду:
                    для довгого списку артикулів будуємо тільки його верх (легко),
                    повний список малюється вже після завершення переходу.
                */
                const prevHtml =
                    (prevState && prevState.level === 'articles')
                        ? buildArticlesLevelHtml(
                            articlesPageStack.length - 2,
                            40
                        )
                        : (
                            (prevState && prevState.cachedHtml)
                                ? prevState.cachedHtml
                                : buildArticlesLevelHtml(
                                    articlesPageStack.length - 2
                                )
                        );
                if (
                    prevState &&
                    prevState.level !== 'articles' &&
                    !prevState.cachedHtml
                ) {
                    prevState.cachedHtml =
                        prevHtml;
                }
                const wrapper =
                    document.createElement(
                        'div'
                    );
                wrapper.className =
                    'articles-drag-wrapper';
                wrapper.id =
                    'articles-drag-wrapper';
                const prevPane =
                    document.createElement(
                        'div'
                    );
                prevPane.className =
                    'articles-drag-pane';
                prevPane.innerHTML =
                    prevHtml;
                const currentPane =
                    document.createElement(
                        'div'
                    );
                currentPane.className =
                    'articles-drag-pane';
                while (
                    articlesPageContent.firstChild
                ) {
                    currentPane.appendChild(
                        articlesPageContent.firstChild
                    );
                }
                wrapper.appendChild(
                    prevPane
                );
                wrapper.appendChild(
                    currentPane
                );
                articlesPageContent.appendChild(
                    wrapper
                );
                const pageArticlesEl =
                    document.getElementById(
                        'page-articles'
                    );
                if (pageArticlesEl) {
                    pageArticlesEl.classList.add(
                        'articles-swiping'
                    );
                }
                wrapper.style.transition =
                    'none';
                wrapper.style.transform =
                    `translateX(-${pageDragPxWidth}px)`;
            }
        } else {
            try {
                e.preventDefault();
            } catch (_) {}
        }
        const maxDelta =
            pageDragPxWidth;
        const limitedDx =
            Math.max(
                -maxDelta,
                Math.min(
                    maxDelta,
                    dx
                )
            );
        if (
            pageDragBasePage === ARTICLES_PAGE_INDEX &&
            articlesPageStack.length > 1
        ) {
            const wrapper =
                document.getElementById(
                    'articles-drag-wrapper'
                );
            if (!wrapper) return;
            const visualDx =
                Math.max(
                    0,
                    Math.min(
                        pageDragPxWidth,
                        limitedDx
                    )
                );
            innerDragX = visualDx - pageDragPxWidth;
            if (!innerDragRaf) {
                innerDragRaf = requestAnimationFrame(() => {
                    innerDragRaf = 0;
                    const w = document.getElementById('articles-drag-wrapper');
                    if (w && pageDragging && pageMoved) {
                        w.style.transition = 'none';
                        w.style.transform = `translateX(${innerDragX}px)`;
                    }
                });
            }
            return;
        }
    },
    {
        passive: false
    }
);
/* ==================== TOUCH END ==================== */
document.addEventListener(
    'touchend',
    e => {
        if (!pageDragging) {
            return;
        }
        const wasSwipe =
            pageMoved;
        pageDragging = false;
        pageSwipeCandidate =
            false;
        if (!wasSwipe) {
            if (
                currentPage === SEARCH_PAGE_INDEX &&
                !qtyMode &&
                !pmQtyMode &&
                !kbWrapper.contains(
                    e.target
                ) &&
                !e.target.closest(
                    '.select-btn'
                ) &&
                !e.target.closest(
                    '.mat-pick'
                ) &&
                !e.target.closest(
                    '[data-anav]'
                )
            ) {
                if (noSearchResults()) {
                    /* Немає результатів — клавіатура завжди видима */
                    kbWrapper.classList.remove('hidden');
                } else {
                    kbWrapper.classList.toggle(
                        'hidden'
                    );
                }
            }
            /*
                Швидкий тап: виконуємо клік ОДРАЗУ на touchend,
                не чекаючи окремого синтетичного "click" від браузера
                (той приходить із помітною затримкою). Справжній
                наступний click від цього ж тапу гасимо нижче —
                інакше дія виконалась би двічі.
            */
            const tappable =
                e.target.closest(
                    'button, [data-anav]'
                );
            if (tappable) {
                tappable.click();
                suppressNextClick = true;
                setTimeout(
                    () => {
                        suppressNextClick = false;
                    },
                    400
                );
            }
            return;
        }
        const changedTouch =
            e.changedTouches &&
            e.changedTouches.length
                ? e.changedTouches[0]
                : null;
        const dx =
            changedTouch
                ? changedTouch.clientX -
                  pageDragStartX
                : 0;
        suppressNextClick = true;
        finishPageDrag(dx);
        setTimeout(
            () => {
                suppressNextClick = false;
            },
            400
        );
    },
    {
        passive: true
    }
);
/* ==================== TOUCH CANCEL ==================== */
/*
    Якщо браузер сам скасував жест (наприклад, перехопив скрол),
    скидаємо стан, щоб не лишалось "зависшого" свайпу.
*/
document.addEventListener(
    'touchcancel',
    () => {
        pageDragging = false;
        pageSwipeCandidate = false;
        if (pageMoved) {
            pageMoved = false;
            finishPageDrag(0);
        }
    },
    {
        passive: true
    }
);
/* ==================== КЕРУВАННЯ НА ПК ==================== */
document.addEventListener(
    'keydown',
    e => {
        if (
            e.key !== 'ArrowLeft' &&
            e.key !== 'ArrowRight'
        ) {
            return;
        }
        if (!adminMode) return;
        if (
            e.altKey ||
            e.ctrlKey ||
            e.metaKey ||
            e.shiftKey ||
            e.target.closest(
                'textarea, select, [contenteditable="true"], input:not([readonly])'
            )
        ) {
            return;
        }
        e.preventDefault();
        if (
            currentPage === ARTICLES_PAGE_INDEX &&
            articlesPageStack.length > 1
        ) {
            if (e.key === 'ArrowRight') {
                popArticlesPageLevel();
            }
            return;
        }
        goToPage(
            currentPage +
            (e.key === 'ArrowLeft' ? 1 : -1)
        );
    }
);
let mouseSwipeActive = false;
let mousePullActive = false;
let mousePullArea = null;
let mousePullDy = 0;
document.addEventListener(
    'mousedown',
    e => {
        if (
            e.button !== 0 ||
            e.target.closest(
                'button, input, textarea, select'
            )
        ) {
            return;
        }
        mouseSwipeActive = adminMode;
        mousePullActive = false;
        mousePullArea = null;
        mousePullDy = 0;
        const activeArea = getActiveScrollArea();
        const candidate =
            e.target.closest('.scroll-area');
        if (
            activeArea &&
            candidate === activeArea &&
            activeArea.scrollTop <= 0
        ) {
            mousePullArea = activeArea;
        }
        pageDragStartX = e.clientX;
        pageDragStartY = e.clientY;
        pageDragBasePage = currentPage;
        pageDragPxWidth =
            (
                pagesEl.parentElement
                    ? pagesEl.parentElement.clientWidth
                    : window.innerWidth
            ) ||
            window.innerWidth;
        pageMoved = false;
    }
);
document.addEventListener(
    'mousemove',
    e => {
        if (mousePullActive) {
            const dy = e.clientY - pageDragStartY;
            if (dy <= 0) {
                mousePullActive = false;
                pullActive = false;
                pullDy = 0;
                pullReset(true);
                return;
            }
            mousePullDy = dy;
            pullArea = mousePullArea;
            pullActive = true;
            pullDy = dy;
            pullApply(dy);
            e.preventDefault();
            return;
        }
        if (!mouseSwipeActive) return;
        const dx = e.clientX - pageDragStartX;
        const dy = e.clientY - pageDragStartY;
        if (!pageMoved) {
            const absX = Math.abs(dx);
            const absY = Math.abs(dy);
            if (
                Math.max(absX, absY) <
                PAGE_SWIPE_START_PX
            ) {
                return;
            }
            if (absY > absX) {
                mouseSwipeActive = false;
                if (dy > 0 && mousePullArea) {
                    mousePullActive = true;
                    mousePullDy = dy;
                    pullArea = mousePullArea;
                    pullActive = true;
                    pullDy = dy;
                    pullApply(dy);
                    e.preventDefault();
                }
                return;
            }
            pageMoved = true;
        }
        e.preventDefault();
        if (
            pageDragBasePage === ARTICLES_PAGE_INDEX &&
            articlesPageStack.length > 1
        ) {
            return;
        }
        const limitedDx = Math.max(
            -pageDragPxWidth,
            Math.min(pageDragPxWidth, dx)
        );
        const livePos = Math.max(
            0,
            Math.min(
                TOTAL_PAGES - 1,
                pageDragBasePage -
                    limitedDx / pageDragPxWidth
            )
        );
        pagesEl.style.transition = 'none';
        pagesEl.style.transform =
            `translateX(-${livePos * pageWidthPercent}%)`;
    },
    { passive: false }
);
document.addEventListener(
    'mouseup',
    e => {
        if (mousePullActive) {
            mousePullActive = false;
            mousePullDy = Math.max(
                0,
                e.clientY - pageDragStartY
            );
            pullArea = mousePullArea;
            pullActive = mousePullDy > 0;
            pullDy = mousePullDy;
            pullFinish();
            mousePullArea = null;
            mousePullDy = 0;
            return;
        }
        if (!mouseSwipeActive) return;
        mouseSwipeActive = false;
        if (!pageMoved) return;
        const dx = e.clientX - pageDragStartX;
        const threshold = Math.max(
            55,
            pageDragPxWidth * 0.20
        );
        if (
            pageDragBasePage === ARTICLES_PAGE_INDEX &&
            articlesPageStack.length > 1
        ) {
            if (dx >= threshold) {
                popArticlesPageLevel();
            } else {
                renderArticlesPage();
            }
        } else {
            finishPageDrag(dx);
        }
        suppressNextClick = true;
        setTimeout(() => {
            suppressNextClick = false;
        }, 400);
    }
);
/* ==================== ТАП ПІД ЧАС АНІМАЦІЇ ==================== */
/*
    Коли палець торкається екрана під час доїзду прокрутки/анімації, браузер вважає це «зупинкою прокрутки»
    і не видає click. Якщо це був короткий тап без руху, а click не прийшов — натискаємо кнопку самі.
*/
let tapFbLastClick = 0;
document.addEventListener('click', () => { tapFbLastClick = performance.now(); }, true);
let tapFb = null;
document.addEventListener('touchstart', e => {
    if ((document.getElementById('gs-edit-modal').open || document.getElementById('gs-favorites-panel').open)) { tapFb = null; return; }
    if (!e.touches || e.touches.length !== 1) { tapFb = null; return; }
    const t = e.touches[0];
    tapFb = { x: t.clientX, y: t.clientY, t: performance.now(), target: e.target, moved: false };
}, { capture: true, passive: true });
document.addEventListener('touchmove', e => {
    if (!tapFb || !e.touches || !e.touches[0]) return;
    const t = e.touches[0];
    if (Math.abs(t.clientX - tapFb.x) > 12 || Math.abs(t.clientY - tapFb.y) > 12) tapFb.moved = true;
}, { capture: true, passive: true });
document.addEventListener('touchend', e => {
    const f = tapFb;
    tapFb = null;
    if (!f || f.moved || performance.now() - f.t > 280) return;
    if (e.touches && e.touches.length) return;
    const t0 = performance.now();
    setTimeout(() => {
        if (tapFbLastClick >= t0 - 5) return;
        const el = f.target && f.target.closest && f.target.closest('button, [data-anav]');
        if (!el || !el.isConnected || el.disabled) return;
        el.click();
        suppressNextClick = true;
        setTimeout(() => { suppressNextClick = false; }, 400);
    }, 40);
}, { capture: true, passive: true });
/* ==================== БЛОКУВАННЯ CLICK ПІСЛЯ SWIPE ==================== */
document.addEventListener(
    'click',
    e => {
        /*
            Наш власний click() з touchend (isTrusted === false)
            ніколи не гасимо — тільки справжній клік від браузера.
        */
        if (!e.isTrusted || (document.getElementById('gs-edit-modal').open || document.getElementById('gs-favorites-panel').open)) {
            return;
        }
        if (!suppressNextClick) {
            return;
        }
        suppressNextClick = false;
        e.preventDefault();
        e.stopPropagation();
    },
    true
);
/* ==================== ХОВАННЯ КЛАВІАТУРИ ПРИ СКРОЛІ ==================== */
const scrollAreaEl =
    document.querySelector(
        '#page0 .scroll-area'
    );
let resultStartY = 0;
scrollAreaEl.addEventListener(
    'touchstart',
    (e) => {
        resultStartY =
            e.touches[0].clientY;
    },
    {
        passive: true
    }
);
/* Є лише порожній екран або "Не знайдено" — клавіатуру не ховаємо */
function noSearchResults() {
    return !resultBox.querySelector('.result-card');
}
scrollAreaEl.addEventListener(
    'touchmove',
    (e) => {
        if (
            kbWrapper.classList.contains(
                'hidden'
            )
        ) {
            return;
        }
        if (qtyMode || noSearchResults()) {
            return;
        }
        const dy =
            e.touches[0].clientY -
            resultStartY;
        if (dy < -8) {
            kbWrapper.classList.add(
                'hidden'
            );
        }
    },
    {
        passive: true
    }
);
scrollAreaEl.addEventListener(
    'scroll',
    () => {
        if (
            !qtyMode &&
            !noSearchResults() &&
            scrollAreaEl.scrollTop > 4 &&
            !kbWrapper.classList.contains(
                'hidden'
            )
        ) {
            kbWrapper.classList.add(
                'hidden'
            );
        }
    },
    {
        passive: true
    }
);
/* ==================== ЖЕСТ "ПОТЯГНУТИ ВНИЗ" → ПОВЕРНЕННЯ НА ПОШУК ==================== */
/*
    На будь-якій сторінці/рівні, крім пошуку, якщо контент прокручений
    до самого верху (scrollTop === 0) і користувач тягне вниз,
    контент слідує за жестом (з опором), зверху з'являється індикатор.
    Якщо потягнути достатньо далеко і відпустити — повертаємось на пошук.
    Якщо є куди скролити вгору — жест не спрацьовує (звичайний скрол).
*/
const PULL_DOWN_PX = 90;
let pullStartX = 0;
let pullStartY = 0;
let pullArea = null;
let pullActive = false;
let pullDy = 0;
const pullIndicator = document.createElement('div');
pullIndicator.id = 'pull-indicator';
pullIndicator.innerHTML = '<span class="pull-arrow">↓</span>';
document.body.appendChild(pullIndicator);
const pullArrowEl = pullIndicator.firstChild;
function getActiveScrollArea() {
    if (currentPage === SEARCH_PAGE_INDEX) {
        return document.querySelector('#page0 .scroll-area');
    }
    if (currentPage === ARTICLES_PAGE_INDEX) {
        return document.querySelector('#page-articles .scroll-area');
    }
    if (currentPage === 0) {
        return document.querySelector('#page-waitlist .scroll-area');
    }
    return null;
}
function pullApply(dy) {
    /* Опір: чим далі тягнеш, тим важче */
    const shift = Math.min(150, dy * 0.55);
    const p = Math.min(1, dy / PULL_DOWN_PX);
    if (pullArea) {
        pullArea.style.transition = 'none';
        pullArea.style.transform = `translateY(${shift}px)`;
    }
    pullIndicator.style.transition = 'none';
    pullIndicator.style.opacity = String(Math.min(1, p * 1.4));
    pullIndicator.style.transform =
        `translate(-50%, ${Math.min(shift, 70) - 6}px) scale(${0.6 + 0.4 * p})`;
    const ready = p >= 1;
    pullIndicator.classList.toggle('ready', ready);
    pullArrowEl.textContent = '↓';
    pullArrowEl.style.transform =
        `rotate(${p * 180}deg)`;
}
function pullReset(animated) {
    if (pullArea) {
        pullArea.style.transition = animated
            ? 'transform 0.28s cubic-bezier(0.2,0.8,0.2,1)'
            : 'none';
        pullArea.style.transform = '';
        const a = pullArea;
        setTimeout(() => { a.style.transition = ''; }, 320);
    }
    pullIndicator.style.transition =
        'opacity 0.2s ease, transform 0.28s ease';
    pullIndicator.style.opacity = '0';
    pullIndicator.style.transform =
        'translate(-50%, -30px) scale(0.6)';
    pullIndicator.classList.remove('ready');
}
document.addEventListener(
    'touchstart',
    e => {
        pullActive = false;
        pullDy = 0;
        if (pmQtyMode) return;
        if (e.target.closest && e.target.closest('#wl-history')) return;
        if (
            !e.touches ||
            e.touches.length !== 1
        ) {
            return;
        }
        const area = getActiveScrollArea();
        if (!area || area.scrollTop > 0) {
            return;
        }
        if (currentPage === SEARCH_PAGE_INDEX) {
            if (
                !area.contains(e.target) ||
                e.target.closest(
                    'button, input, textarea, select, [data-anav]'
                )
            ) {
                return;
            }
        } else if (
            e.target.closest &&
            e.target.closest('textarea')
        ) {
            return;
        }
        pullArea = area;
        pullStartX = e.touches[0].clientX;
        pullStartY = e.touches[0].clientY;
        pullActive = true;
    },
    { passive: true }
);
document.addEventListener(
    'touchmove',
    e => {
        if (
            !pullActive ||
            !e.touches ||
            e.touches.length !== 1
        ) {
            return;
        }
        /* Контент зрушив від верху — це вже звичайний скрол */
        if (!pullArea || pullArea.scrollTop > 0) {
            pullActive = false;
            pullReset(true);
            return;
        }
        const dx = e.touches[0].clientX - pullStartX;
        const dy = e.touches[0].clientY - pullStartY;
        /* Горизонтальний свайп між сторінками — не наш жест */
        if (pullDy === 0 && Math.abs(dx) > Math.abs(dy)) {
            if (Math.abs(dx) > 24) {
                pullActive = false;
            }
            return;
        }
        if (dy <= 0) {
            pullDy = 0;
            if (dy < -10) {
                pullActive = false;
            }
            pullReset(false);
            return;
        }
        /* Свайп уже перехоплено горизонтальною логікою — не заважаємо */
        if (pageMoved) {
            pullActive = false;
            pullReset(true);
            return;
        }
        pullDy = dy;
        /* Не даємо цьому жесту стати "кліком" чи вертикальним скролом */
        pageDragging = false;
        pageSwipeCandidate = false;
        if (e.cancelable) {
            try { e.preventDefault(); } catch (_) {}
        }
        pullApply(dy);
    },
    { passive: false }
);
function pullFinish() {
    if (!pullActive && pullDy === 0) {
        return;
    }
    const dy = pullDy;
    const ok = pullActive && dy >= PULL_DOWN_PX;
    pullActive = false;
    pullDy = 0;
    if (dy > 0) {
        suppressNextClick = true;
        setTimeout(() => {
            suppressNextClick = false;
        }, 400);
    }
    if (ok) {
        const a = pullArea;
        pullIndicator.style.transition =
            'opacity 0.25s ease';
        pullIndicator.style.opacity = '0';
        if (currentPage === SEARCH_PAGE_INDEX) {
            exitQtyMode();
            input.value = '';
            search();
        } else {
            /* Повертаємось до пошуку з кореневою панеллю артикулів. */
            articlesPageStack = [
                { level: 'articles' }
            ];
            renderArticlesPage(true);
            pagesEl.style.transition =
                'transform 0.35s cubic-bezier(0.4,0,0.2,1)';
            goToPage(SEARCH_PAGE_INDEX);
        }
        setTimeout(() => {
            if (a) {
                a.style.transition = 'none';
                a.style.transform = '';
            }
            pullIndicator.classList.remove('ready');
        }, 400);
    } else {
        pullReset(true);
    }
}
document.addEventListener(
    'touchend',
    pullFinish,
    { passive: true }
);
document.addEventListener(
    'touchcancel',
    () => {
        pullActive = false;
        pullDy = 0;
        pullReset(true);
    },
    { passive: true }
);
/* ==================== РЕЖИМИ: ПУБЛІЧНИЙ / АДМІНІСТРАТОР ==================== */
const accessToastEl = document.getElementById('access-toast');
const pwDialog = document.getElementById('pw-dialog');
const pwInput = document.getElementById('pw-input');
const pwError = document.getElementById('pw-error');
let accessToastTimer = null;
function showAccessToast(text) {
    if (!accessToastEl) return;
    accessToastEl.textContent = text;
    accessToastEl.classList.remove('hidden');
    clearTimeout(accessToastTimer);
    accessToastTimer = setTimeout(() => {
        accessToastEl.classList.add('hidden');
    }, 1800);
}
function applyAccessMode() {
    document.body.classList.toggle('mode-public', !adminMode);
    document.body.classList.toggle('mode-admin', adminMode);
    if (!adminMode) {
        /* Закриваємо все, що доступне лише адміністратору */
        exitPmQtyMode(false);
        exitQtyMode();
        setFilterPanelOpen(false);
        setWaitlistLogOpen(false);
        articlesPageStack = [{ level: 'articles' }];
        if (currentPage !== SEARCH_PAGE_INDEX) {
            goToPage(SEARCH_PAGE_INDEX);
        }
    }
}
function setAccessMode(admin) {
    adminMode = !!admin;
    try {
        if (adminMode) {
            localStorage.setItem(ACCESS_MODE_KEY, 'admin');
        } else {
            localStorage.removeItem(ACCESS_MODE_KEY);
        }
    } catch (e) {
        /* Режим діє в цій сесії, навіть якщо сховище недоступне */
    }
    applyAccessMode();
}
function openPasswordDialog() {
    pwInput.value = '';
    pwError.textContent = '';
    pwDialog.classList.remove('hidden');
    setTimeout(() => pwInput.focus(), 60);
}
function closePasswordDialog() {
    pwDialog.classList.add('hidden');
    pwInput.blur();
    pwInput.value = '';
    pwError.textContent = '';
}
function submitPassword() {
    if (pwInput.value === ADMIN_PASSWORD) {
        closePasswordDialog();
        setAccessMode(true);
        showAccessToast('Режим адміністратора');
    } else {
        pwError.textContent = 'Невірний пароль';
        pwInput.value = '';
        pwInput.focus();
    }
}
document.getElementById('pw-ok').addEventListener('click', submitPassword);
document.getElementById('pw-cancel').addEventListener('click', closePasswordDialog);
pwInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        e.preventDefault();
        submitPassword();
    } else if (e.key === 'Escape') {
        closePasswordDialog();
    }
});
pwDialog.addEventListener('click', e => {
    if (e.target === pwDialog) closePasswordDialog();
});
/* Дотики в діалозі не повинні запускати жести/клавіатуру додатка */
['touchstart', 'touchmove', 'touchend', 'touchcancel',
 'mousedown', 'mousemove', 'mouseup'].forEach(ev => {
    pwDialog.addEventListener(ev, e => e.stopPropagation(), { passive: true });
});
/* Довге натискання кнопки версії: публічний ⇄ адміністратор */
const VERSION_LONG_PRESS_MS = 2000;
let versionPressTimer = null;
let versionPressX = 0;
let versionPressY = 0;
let versionLongPressAt = 0;
function versionPressCancel() {
    if (versionPressTimer) {
        clearTimeout(versionPressTimer);
        versionPressTimer = null;
    }
}
function versionPressStart(x, y) {
    versionPressCancel();
    versionPressX = x;
    versionPressY = y;
    versionPressTimer = setTimeout(() => {
        versionPressTimer = null;
        versionLongPressAt = Date.now();
        try {
            if (navigator.vibrate) navigator.vibrate(40);
        } catch (_) {}
        if (adminMode) {
            /* Назад у публічний режим — без пароля */
            setAccessMode(false);
            showAccessToast('Публічний режим');
        } else {
            openPasswordDialog();
        }
    }, VERSION_LONG_PRESS_MS);
}
if (kbVersionEl) {
    kbVersionEl.addEventListener('touchstart', e => {
        if (!e.touches || e.touches.length !== 1) {
            versionPressCancel();
            return;
        }
        versionPressStart(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    kbVersionEl.addEventListener('touchmove', e => {
        if (!versionPressTimer || !e.touches.length) return;
        const t = e.touches[0];
        if (
            Math.abs(t.clientX - versionPressX) > 12 ||
            Math.abs(t.clientY - versionPressY) > 12
        ) {
            versionPressCancel();
        }
    }, { passive: true });
    kbVersionEl.addEventListener('touchend', versionPressCancel, { passive: true });
    kbVersionEl.addEventListener('touchcancel', versionPressCancel, { passive: true });
    kbVersionEl.addEventListener('mousedown', e => {
        if (e.button === 0) versionPressStart(e.clientX, e.clientY);
    });
    kbVersionEl.addEventListener('mouseup', versionPressCancel);
    kbVersionEl.addEventListener('mouseleave', versionPressCancel);
}
/* Початковий режим: відновлюємо збережений (інакше — публічний) */
applyAccessMode();
/* ==================== ПЕРВИННИЙ СТАН КРАПОЧОК ==================== */
applyNativeSwipe();
/* ==================== SERVICE WORKER (швидкий старт з кешу) ==================== */
if ('serviceWorker' in navigator) {
    /* Цей код виконується вже ПІСЛЯ події load — тому реєструємо одразу, а не чекаємо на неї */
    const registerSw = () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    };
    if (document.readyState === 'complete') registerSw();
    else window.addEventListener('load', registerSw);
    /* Свіжа версія знайдена у фоні: якщо запуск щойно відбувся і користувач
       ще нічого не вводив — тихо перезавантажуємось на неї */
    navigator.serviceWorker.addEventListener('message', ev => {
        if (!ev.data || ev.data.type !== 'app-updated') return;
        const fresh =
            performance.now() < 8000 &&
            !(input && input.value) &&
            currentPage === SEARCH_PAGE_INDEX;
        if (fresh) location.reload();
    });
    if (navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage('hello');
}
const instantStart = document.getElementById('instant-start');
if (instantStart) instantStart.remove();
} , 0));
</script>
<div id="tests-overlay" aria-hidden="true">
<div class="ts-bar">
<button id="tests-close" type="button">‹ Назад</button>
<button type="button" data-tmode="one">По одному</button>
<button type="button" data-tmode="list">Списком</button>
<button type="button" data-tmode="key">Відповіді</button>
<button type="button" id="tests-reset" title="Почати спочатку">↺</button>
</div>
<div id="tests-body"></div>
<div id="tests-footer"><div id="tests-status" hidden></div><div id="tests-stat"></div></div>
</div>
<div id="norma-overlay" aria-hidden="true">
<div class="nrm-bar"><button id="norma-close" type="button">‹ Назад</button></div>
<div id="norma">

  <details class="cfg" id="n-cfg">
    <summary id="n-cfg-sum">⚙ Зміна ▾</summary>
    <div class="grid">
      <div><label for="n-shift">Зміна, хв</label><input id="n-shift" type="text" inputmode="numeric" pattern="[0-9]*" placeholder="480"></div>
      <div><label for="n-start">Початок</label><input id="n-start" type="time" value="07:00"></div>
      <div><label for="n-lunch">Обід о</label><input id="n-lunch" type="time" value="11:00"></div>
    </div>
    <div class="sugg" id="n-presets" style="max-height:none"></div>
  </details>

  <div class="down">
    <label>Простої (непродуктивний час), хв</label>
    <div class="dgrid"><span id="n-down"></span></div>
  </div>

  <div class="card">
    <div class="rowhead"><span>Назва</span><span>Артикул</span><span>Норма</span><span>Шт</span><span></span></div>
    <table><tbody id="n-rows"></tbody></table>
    <div class="row-actions"><button id="n-add" type="button">+ Додати рядок</button><button id="n-saved" type="button">Збережені ▾</button></div>
    <div class="sugg" id="n-saved-list" hidden style="max-height:220px;margin-top:8px"></div>
  </div>

  <div class="sticky">
    <div class="stats">
      <div class="stat"><div class="l">За всю зміну</div><div class="v" id="r-pct">0%</div></div>
      <div class="stat"><div class="l">На зараз</div><div class="v" id="r-live">—</div></div>
      <div class="stat"><div class="l">Продукт., хв</div><div class="v" id="r-prod">0</div></div>
      <div class="stat"><div class="l">Непродукт., хв</div><div class="v" id="r-down">0</div></div>
    </div>
    <div class="row-actions"><button id="n-clear-qty" type="button">Очистити кількість</button><button id="n-reset" type="button">Очистити все</button></div>
  </div>
</div>
</div>
<script>

(function () {
  var KEY = 'norma-calc-v1';
  var $ = function (id) { return document.getElementById(id); };
  // число з будь-яким роздільником цілих і сотих: 534,9  534.9  534٫9  534-9  534/9  534 9 тощо.
  // Останній нецифровий символ між цифрами — десяткова крапка, усі попередні (тисячі) ігноруються.
  var num = function (v) {
    var t = String(v === undefined || v === null ? '' : v).trim();
    var m = t.match(/^(.*\d)\D+(\d+)$/), n;
    if (m) n = parseFloat(m[1].replace(/\D/g, '') + '.' + m[2]);
    else if (/^\D+\d+$/.test(t)) n = parseFloat('0.' + t.replace(/\D/g, ''));   // «,5» → 0,5
    else n = parseFloat(t.replace(/\D/g, ''));
    return isFinite(n) ? n : 0;
  };
  var state = load() || { shift: '', start: '06:30', lunchAt: '11:00',
    rows: [{ name: '', art: '', norm: '', qty: '' }], down: [{ name: '', min: '' }] };

  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  if (!state.lunchAt) state.lunchAt = '11:00';
  state.rows.forEach(function (r) { if (r.art === undefined) r.art = ''; r.qty = String(r.qty || '').replace(/\D/g, '').slice(0, 4); });
  var LIBKEY = 'norma-lib-v1';
  function loadLib() { try { return JSON.parse(localStorage.getItem(LIBKEY)) || {}; } catch (e) { return {}; } }
  var LIBMAX = 50;
  // підпис збереженого артикула: назва · артикул · норма
  function libLabel(k, it) { return [it.name, k, it.norm].filter(Boolean).join(' · '); }
  var lib = loadLib();
  function saveLib() { try { localStorage.setItem(LIBKEY, JSON.stringify(lib)); } catch (e) {} }
  function upsertLib(r) {
    if (!/^\d{7}$/.test(r.art)) return;
    if (!r.name && !r.norm) return;           // не затирати збережене порожніми полями
    lib[r.art] = { name: r.name, norm: r.norm, t: Date.now() };
    Object.keys(lib).sort(function (a, b) { return (lib[b].t || 0) - (lib[a].t || 0); })
      .slice(LIBMAX).forEach(function (k) { delete lib[k]; });   // лишаємо останні LIBMAX
    saveLib();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function fmt(n, d) { return n.toLocaleString('uk-UA', { maximumFractionDigits: d === undefined ? 1 : d }); }

  var LUNCH = 20, BREAK = 5;    // обід 20 хв, дві перерви по 5 хв
  function toMin(t, d) { var p = (t || d).split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
  // відпрацьовані хвилини від початку зміни: без обіду (о вибраній годині) і двох перерв
  // (через 2 год після початку та за 2 год до кінця; кінець = робочі хв + обід + перерви)
  function elapsedMinutes() {
    var startMin = toMin(state.start, '06:30');
    var now = new Date(), raw = now.getHours() * 60 + now.getMinutes() - startMin;
    if (raw < 0) raw += 1440;              // зміна через північ
    var shift = num(state.shift), total = shift + LUNCH + 2 * BREAK;
    var lo = toMin(state.lunchAt, '11:00') - startMin; if (lo < 0) lo += 1440;
    var worked = raw;
    [[120, BREAK], [total - 120, BREAK], [lo, LUNCH]].forEach(function (x) {
      worked -= Math.max(0, Math.min(raw, x[0] + x[1]) - x[0]);
    });
    return Math.max(0, Math.min(worked, shift));
  }

  function renderRows() {
    var tb = $('n-rows'); tb.innerHTML = '';
    state.rows.forEach(function (r, i) {
      var tr = document.createElement('tr'); tr.className = 'item';
      tr.innerHTML =
        '<td class="name"><input data-k="name" placeholder="Назва" autocomplete="off"></td>' +
        '<td class="art" data-lab="Артикул"><input data-k="art" inputmode="numeric" maxlength="7" pattern="[0-9]*" placeholder="Артикул" autocomplete="off"></td>' +
        '<td class="f1" data-lab="Норма, хв/100 шт"><input data-k="norm" inputmode="decimal" placeholder="Норма"></td>' +
        '<td class="f2" data-lab="Кількість, шт"><input data-k="qty" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="Шт"></td>' +
        '<td class="del"><button class="x" type="button" aria-label="Видалити рядок">✕</button></td>' +
        '<td class="sg"><div class="sugg"></div></td>' +
        '<td class="calc"><span class="calc-line"><span data-c="ph"></span></span></td>';
      var sugg = tr.querySelector('.sugg');
      function showSugg(src) {
        sugg.innerHTML = '';
        var keys = Object.keys(lib).filter(function (k) {
          if (src === 'name') { var q = String(r.name || '').toLowerCase().trim(); return !q || String(lib[k].name || '').trim().toLowerCase().startsWith(q); }
          return k.indexOf(r.art) === 0;
        }).sort(function (a, b) { return (lib[b].t || 0) - (lib[a].t || 0); }).slice(0, LIBMAX);
        if (!keys.length) return;
        var cap = document.createElement('div'); cap.className = 'cap'; cap.textContent = 'Додати зі збереженого:';
        sugg.appendChild(cap);
        keys.forEach(function (k) {
          var it = lib[k], chip = document.createElement('div'); chip.className = 'chip';
          var t = document.createElement('span'); t.className = 't';
          t.textContent = it.name || '';
          var a = document.createElement('span'); a.className = 'sa'; a.textContent = k;
          var n = document.createElement('span'); n.className = 'sn'; n.textContent = it.norm || '';
          var d = document.createElement('span'); d.className = 'd'; d.textContent = '✕'; d.title = 'Видалити зі збереженого';
          chip.appendChild(t); chip.appendChild(a); chip.appendChild(n); chip.appendChild(d); sugg.appendChild(chip);
          chip.addEventListener('pointerdown', function (e) {
            e.preventDefault();
            if (e.target === d) {
              if (confirm('Видалити ' + k + ' зі збереженого?')) { delete lib[k]; saveLib(); showSugg(src); }
              return;
            }
            r.art = k; r.name = it.name || ''; r.norm = it.norm || '';
            tr.querySelector('[data-k="art"]').value = r.art;
            tr.querySelector('[data-k="name"]').value = r.name;
            tr.querySelector('[data-k="norm"]').value = r.norm;
            sugg.innerHTML = ''; update();
            tr.querySelector('[data-k="qty"]').focus();   // далі вводимо кількість
          });
        });
      }
      ['name', 'art', 'norm', 'qty'].forEach(function (k) {
        var inp = tr.querySelector('[data-k="' + k + '"]');
        inp.value = r[k];
        var mark = function () { if (k === 'art') inp.classList.toggle('inv', inp.value.length > 0 && inp.value.length !== 7); };
        mark();
        inp.addEventListener('input', function () {
          if (k === 'art') inp.value = inp.value.replace(/\D/g, '').slice(0, 7);   // артикул — рівно 7 цифр
          if (k === 'qty') inp.value = inp.value.replace(/\D/g, '').slice(0, 4);   // кількість — не більше 4 цифр
          mark();
          r[k] = inp.value;
          if (k === 'art' && inp.value.length === 7 && lib[inp.value]) {   // повний артикул з архіву — заповнити порожні поля рядка
            var it = lib[inp.value];
            if (!r.name) { r.name = it.name || ''; tr.querySelector('[data-k="name"]').value = r.name; }
            if (!r.norm) { r.norm = it.norm || ''; tr.querySelector('[data-k="norm"]').value = r.norm; }
          }
          upsertLib(r); update();
          if (k === 'art' || k === 'name') showSugg(k);
        });
      });
      var hideT = null;
      ['art', 'name'].forEach(function (k) {
        var el = tr.querySelector('[data-k="' + k + '"]');
        el.addEventListener('focus', function () { clearTimeout(hideT); showSugg(k); });
        el.addEventListener('blur', function () { hideT = setTimeout(function () { sugg.innerHTML = ''; }, 150); });
      });
      tr.querySelector('.x').addEventListener('click', function () {
        state.rows.splice(i, 1); if (!state.rows.length) state.rows.push({ name: '', art: '', norm: '', qty: '' });
        renderRows(); update();
      });
      tb.appendChild(tr);
    });
  }

  function renderDown() {
    while (state.down.length < 5) state.down.push({ name: '', min: '' });
    state.down.length = 5;
    var box = $('n-down'); box.innerHTML = '';
    state.down.forEach(function (d) {
      var inp = document.createElement('input');
      inp.setAttribute('inputmode', 'decimal'); inp.placeholder = 'хв'; inp.value = d.min;
      inp.addEventListener('input', function () { d.min = inp.value; update(); });
      box.appendChild(inp);
    });
  }

  function update() {
    var shift = num(state.shift), downtime = 0, normMin = 0;
    state.down.forEach(function (d) { downtime += num(d.min); });

    var trs = $('n-rows').children;
    state.rows.forEach(function (r, i) {
      var norm = num(r.norm), qty = num(r.qty);
      var nm = norm * qty / 100;                 // нормо-хвилини рядка
      normMin += nm;
      trs[i].querySelector('[data-c="ph"]').textContent = norm > 0 ? 'шт/год: ' + fmt(6000 / norm) + ' · 1 шт: ' + fmt(norm / 100, 3) + ' хв' : '';
    });

    var prod = Math.max(0, shift - downtime);
    var pct = prod > 0 ? normMin / prod * 100 : 0;
    var liveBase = Math.max(0, elapsedMinutes() - downtime);
    var live = liveBase > 0 ? normMin / liveBase * 100 : null;

    function paint(el, v) { el.textContent = v === null ? '—' : fmt(v) + '%'; el.className = 'v ' + (v === null ? '' : v >= 100 ? 'good' : 'bad'); }
    paint($('r-pct'), pct); paint($('r-live'), live);
    $('r-prod').textContent = fmt(prod, 0);
    $('r-down').textContent = fmt(downtime, 0);
    $('n-cfg-sum').textContent = (num(state.shift) > 0 ? 'Зміна: ' + state.shift + ' хв · ' + state.start + ' · обід ' + state.lunchAt : 'Налаштувати зміну') + (($('n-cfg').open) ? ' ▴' : ' ▾');
    save();
  }

  // дві останні зміни (весь ряд: тривалість, початок, обід). Перша в списку — активна: усі правки полів
  // змінюють саме її. Нова зміна створюється лише кнопкою «+ нова зміна».
  var SHKEY = 'norma-shifts-v1', presets = [], presetsOpen = false;
  try { presets = JSON.parse(localStorage.getItem(SHKEY)) || []; } catch (e) { presets = []; }
  var cur = function () { return { shift: state.shift, start: state.start, lunchAt: state.lunchAt }; };
  var valid = function (c) { return num(c.shift) > 0 && c.start && c.lunchAt; };
  function savePresets() {
    presets = presets.slice(0, 2);
    try { localStorage.setItem(SHKEY, JSON.stringify(presets)); } catch (e) {}
  }
  function applyPreset(pr) {
    state.shift = pr.shift; state.start = pr.start; state.lunchAt = pr.lunchAt;
    $('n-shift').value = pr.shift; $('n-start').value = pr.start; $('n-lunch').value = pr.lunchAt;
  }
  function renderPresets() {
    var box = $('n-presets'); box.innerHTML = '';
    if (!presetsOpen || !presets.length) return;
    var cap = document.createElement('div'); cap.className = 'cap'; cap.textContent = 'Зміни (редагується виділена):'; box.appendChild(cap);
    presets.forEach(function (pr, i) {
      var chip = document.createElement('div'); chip.className = 'chip' + (i === 0 ? ' on' : '');
      chip.innerHTML = '<span class="t"></span>';
      chip.firstChild.textContent = pr.shift + ' хв · ' + pr.start + ' · обід ' + pr.lunchAt;
      chip.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); });
      chip.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        presets = [pr].concat(presets.filter(function (q) { return q !== pr; }));
        applyPreset(pr); savePresets(); presetsOpen = false; $('n-shift').blur(); renderPresets(); update();
      });
      box.appendChild(chip);
    });
    if (presets.length) {
      var add = document.createElement('div'); add.className = 'chip'; add.innerHTML = '<span class="t">+ нова зміна</span>';
      add.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); });
      add.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        presets.unshift(cur()); savePresets(); renderPresets();   // копія поточної стає активною; далі правте її поля
      });
      box.appendChild(add);
    }
  }
  function onSettingsEdit() {
    if (!valid(cur())) return;
    if (!presets.length) presets.unshift(cur()); else presets[0] = cur();
    savePresets(); renderPresets();
  }
  if (!presets.length && valid(cur())) { presets = [cur()]; savePresets(); }

  [['n-shift', 'shift'], ['n-start', 'start'], ['n-lunch', 'lunchAt']].forEach(function (p) {
    var el = $(p[0]); el.value = state[p[1]];
    el.addEventListener('input', function () { state[p[1]] = el.value; update(); onSettingsEdit(); });
  });
  $('n-shift').addEventListener('focus', function () { presetsOpen = true; renderPresets(); });
  $('n-shift').addEventListener('blur', function () { setTimeout(function () { if (document.activeElement === $('n-shift')) return; if (!presetsOpen) return; presetsOpen = false; renderPresets(); }, 350); });
  $('n-presets').addEventListener('touchstart', function (e) { e.stopPropagation(); }, { passive: true });
  $('n-presets').addEventListener('touchend', function (e) { e.stopPropagation(); }, { passive: true });
  renderPresets();
  // випадний список збережених артикулів: натискання додає артикул у перший порожній рядок (або в новий)
  var savedBox = $('n-saved-list');
  function renderSaved() {
    savedBox.innerHTML = '';
    var keys = Object.keys(lib).sort(function (a, b) { return (lib[b].t || 0) - (lib[a].t || 0); });
    if (!keys.length) { var e = document.createElement('div'); e.className = 'cap'; e.textContent = 'Збережених артикулів поки немає'; savedBox.appendChild(e); return; }
    keys.forEach(function (k) {
      var it = lib[k], chip = document.createElement('div'); chip.className = 'chip';
      chip.innerHTML = '<span class="t"></span>';
      chip.firstChild.textContent = libLabel(k, it);
      chip.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        var row = null;
        state.rows.some(function (r) { if (!r.art && !r.name && !r.norm) { row = r; return true; } });
        if (!row) { row = { name: '', art: '', norm: '', qty: '' }; state.rows.push(row); }
        row.art = k; row.name = it.name || ''; row.norm = it.norm || '';
        lib[k].t = Date.now(); saveLib();
        renderRows(); update();
      });
      savedBox.appendChild(chip);
    });
  }
  $('n-saved').addEventListener('click', function () {
    var show = savedBox.hidden;
    savedBox.hidden = !show;
    $('n-saved').textContent = show ? 'Збережені ▴' : 'Збережені ▾';
    if (show) renderSaved();
  });
  $('n-add').addEventListener('click', function () { state.rows.push({ name: '', art: '', norm: '', qty: '' }); renderRows(); update(); });
  $('n-clear-qty').addEventListener('click', function () {
    state.rows.forEach(function (r) { r.qty = ''; });
    state.down.forEach(function (d) { d.min = ''; });
    renderRows(); renderDown(); update();
  });
  var resetBtn = $('n-reset'), resetTimer = null;
  resetBtn.addEventListener('click', function () {
    if (!resetTimer) {                         // перше натискання — підтвердження (без confirm, він може бути заблокований)
      resetBtn.textContent = 'Натисніть ще раз';
      resetTimer = setTimeout(function () { resetTimer = null; resetBtn.textContent = 'Очистити все'; }, 3000);
      return;
    }
    clearTimeout(resetTimer); resetTimer = null; resetBtn.textContent = 'Очистити все';
    state.rows = [{ name: '', art: '', norm: '', qty: '' }]; state.down = [];
    renderRows(); renderDown(); update();
  });

  renderRows(); renderDown(); update();
  $('n-cfg').open = !(num(state.shift) > 0);
  $('n-cfg').addEventListener('toggle', update);   // розгорнуто, лише поки тривалість не задана
  // тап поза блоком (навіть по порожньому місцю) закриває відкриті «Зміна» і «Збережені»
  document.addEventListener('pointerdown', function (e) {
    var cfg = $('n-cfg');
    if (cfg.open && !cfg.contains(e.target)) cfg.open = false;
    if (!savedBox.hidden && !savedBox.contains(e.target) && e.target !== $('n-saved')) {
      savedBox.hidden = true; $('n-saved').textContent = 'Збережені ▾';
    }
  });
  setInterval(update, 60000);
  window.normaRefresh = function () { $('n-cfg').open = !(num(state.shift) > 0); update(); };   // оновлювати «на зараз» щохвилини
})();

</script>

<dialog id="gs-edit-modal" aria-labelledby="gs-edit-title">
 <div class="gs-panel">
  <header class="gs-head">
   <div><div class="gs-title" id="gs-edit-title"></div><div id="gs-color-preview" aria-hidden="true"></div></div>
   <div class="gs-address-line">
    <button type="button" class="gs-address-badge" id="gs-edit-address" aria-haspopup="dialog">Додати адресу</button>
    <button type="button" id="gs-edit-close" aria-label="Закрити">×</button>
   </div>
  </header>
  <div class="gs-status" id="gs-edit-status" role="status"></div>
  <button type="button" id="gs-edit-connect">Увійти через Google</button>
  <button type="button" id="gs-edit-disconnect" hidden>Вийти з Google в додатку</button>
  <div id="gs-edit-rows"></div>
  <div class="gs-savebar">
   <button type="button" id="gs-edit-cancel">Закрити</button>
   <button type="button" class="gs-primary" id="gs-edit-save">Зберегти зміни</button>
  </div>
 </div>
</dialog>
<dialog id="gs-address-panel" aria-labelledby="gs-address-title">
 <div class="gs-address-card">
 <h3 id="gs-address-title">Адреса складу</h3>
 <div id="gs-address-letter" role="group" aria-label="Літера адреси">
  <button type="button" data-letter="A" aria-pressed="false">A</button>
  <button type="button" data-letter="B" aria-pressed="false">B</button>
  <button type="button" data-letter="C" aria-pressed="false">C</button>
 </div>
 <div class="gs-address-grid" role="group" aria-label="Три пари цифр">
  <button type="button" class="gs-address-slot" aria-label="Перша пара цифр">00</button>
  <button type="button" class="gs-address-slot" aria-label="Друга пара цифр">00</button>
  <button type="button" class="gs-address-slot" aria-label="Третя пара цифр">00</button>
 </div>
 <div id="gs-address-error" role="status"></div>
 <footer><button type="button" id="gs-address-cancel">Скасувати</button><button type="button" class="gs-primary" id="gs-address-done">Готово</button></footer>
 </div>
 <div id="gs-address-keyboard" class="kb-container" hidden>
  <div id="gs-address-keypad" class="kb-grid" aria-label="Цифрова клавіатура">
   <button type="button" class="btn" data-digit="1">1</button>
   <button type="button" class="btn" data-digit="2">2</button>
   <button type="button" class="btn" data-digit="3">3</button>
   <button type="button" class="btn" data-digit="4">4</button>
   <button type="button" class="btn" data-digit="5">5</button>
   <button type="button" class="btn" data-digit="6">6</button>
   <button type="button" class="btn" data-digit="7">7</button>
   <button type="button" class="btn" data-digit="8">8</button>
   <button type="button" class="btn" data-digit="9">9</button>
   <button type="button" class="btn btn-version" data-digit="clear" aria-label="Очистити всі цифри">AC</button>
   <button type="button" class="btn" data-digit="0">0</button>
   <button type="button" class="btn btn-special" data-digit="back" aria-label="Стерти цифру">⌫</button>
  </div>
 </div>
</dialog>
<dialog id="gs-favorites-panel" aria-labelledby="gs-favorites-title">
 <header><h2 id="gs-favorites-title">Спільні обрані</h2><button id="gs-favorites-close" type="button" aria-label="Закрити">×</button></header>
 <button id="gs-favorites-refresh" type="button">Оновити</button>
 <p id="gs-favorites-status" role="status"></p>
 <div id="gs-favorites-admin" hidden>
  <button id="gs-favorites-sync" type="button">Увійти в Google</button>
  <button id="gs-favorites-disconnect" type="button" hidden>Вийти з Google в додатку</button>
  <button id="gs-favorites-import" type="button">Перенести обране з цього пристрою</button>
  <p id="gs-favorites-progress" role="status"></p>
 </div>
 <ul id="gs-favorites-list"></ul>
</dialog>
<dialog id="gs-color-panel" aria-labelledby="gs-color-title">
 <h3 id="gs-color-title">Колір</h3>
 <div id="gs-color-options"></div>
 <footer>
  <button type="button" id="gs-color-cancel">Скасувати</button>
  <button type="button" id="gs-color-clear">Очистити</button>
  <button type="button" id="gs-color-done">Готово</button>
 </footer>
</dialog>

<script>
(() => {
    const clientId = '1073679721674-6sirmp22oai8r2h99tm13nn9dgte9h8q.apps.googleusercontent.com';
    const spreadsheetId = '1ii4oiQvbayKKN1tffS4X7WxH0NPZ0oiooaHPP6Ku6W8';
    const base = 'https://sheets.googleapis.com/v4/spreadsheets/' + spreadsheetId;
    const scope = 'https://www.googleapis.com/auth/spreadsheets';
    const addressGid = '994923423';
    const colors = {
        БІЛ:'#fff', ЧОР:'#171717', ЧЕР:'#dc2626', ЗЕЛ:'#258b43',
        СИН:'#2563eb', КОР:'#79502f', ЖОВ:'#facc15', СІР:'#92979f',
        ФІОЛ:'#8245c4', ПОМ:'#f08a24', РОЖ:'#e678b5', БЛАК:'#57b8ff'
    };
    const byId = id => document.getElementById(id);
    const modal = byId('gs-edit-modal'), title = byId('gs-edit-title');
    const status = byId('gs-edit-status'), box = byId('gs-edit-rows');
    const connect = byId('gs-edit-connect'), disconnect = byId('gs-edit-disconnect'), save = byId('gs-edit-save');
    const addressButton = byId('gs-edit-address'), addressPanel = byId('gs-address-panel');
    const addressError = byId('gs-address-error');
    const letters = [...byId('gs-address-letter').querySelectorAll('button')];
    let letter = '';
    function setLetter(value) {
        letter = value;
        letters.forEach(el => el.setAttribute('aria-pressed', String(el.dataset.letter === value)));
    }
    letters.forEach(el => el.addEventListener('click', () => setLetter(el.dataset.letter)));
    const digits = [...addressPanel.querySelectorAll('.gs-address-slot')];
    const keyboard = byId('gs-address-keyboard'), keypad = byId('gs-address-keypad');
    let numberParts = ['', '', ''], activeDigit = -1, typedDigits = 0, replacingNumber = false;
    const preview = byId('gs-color-preview');
    const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
        ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
    const clean = value => String(value ?? '').trim();
    let material = '', rows = [], addressRows = [], address = '', originalAddress = '';
    let token = '', expiry = 0, sheets = new Map(), busy = false, wire = false, twist = false;
    const sessionKey = 'poshuk:google-session:' + spreadsheetId;
    let preparingSession = false, sessionTimer = 0;
    const tokenValid = () => Boolean(token && Date.now() < expiry);
    const sessionReady = () => tokenValid() && sheets.size > 0;

    function updateSessionControls() {
        const ready = sessionReady();
        connect.hidden = ready;
        connect.disabled = preparingSession || busy;
        connect.textContent = preparingSession ? 'Підключення до Google…' :
            tokenValid() ? 'Відновити підключення Google' : 'Увійти через Google';
        disconnect.hidden = !ready;
        disconnect.disabled = busy;
        window.dispatchEvent(new Event('sheets-session-change'));
    }
    function clearSession() {
        token = '';
        expiry = 0;
        sheets = new Map();
        clearTimeout(sessionTimer);
        try { localStorage.removeItem(sessionKey); } catch (_) {}
        updateSessionControls();
    }
    function scheduleExpiry() {
        clearTimeout(sessionTimer);
        sessionTimer = setTimeout(clearSession, Math.max(0, expiry - Date.now()));
    }
    async function prepareSession() {
        if (!tokenValid() || preparingSession) return;
        const currentToken = token;
        preparingSession = true;
        updateSessionControls();
        try {
            const data = await api('?fields=sheets.properties(sheetId,title)');
            if (token === currentToken) {
                sheets = new Map(data.sheets.map(({properties}) => [String(properties.sheetId), properties.title]));
            }
        } finally {
            preparingSession = false;
            updateSessionControls();
        }
        if (sessionReady()) window.flushPublicFavorites?.();
    }
    function storeSession() {
        try { localStorage.setItem(sessionKey, JSON.stringify({token, expiry})); } catch (_) {}
        scheduleExpiry();
    }
    function restoreSession() {
        try {
            const saved = JSON.parse(localStorage.getItem(sessionKey) || 'null');
            if (typeof saved?.token === 'string' && saved.token &&
                Number.isFinite(saved.expiry) && saved.expiry > Date.now()) {
                token = saved.token;
                expiry = saved.expiry;
                scheduleExpiry();
                return prepareSession().catch(() => {});
            }
            if (saved) localStorage.removeItem(sessionKey);
        } catch (_) {}
    }

    function showStatus(message, error = false) {
        status.textContent = message;
        status.classList.toggle('error', error);
    }
    function setBusy(value) {
        busy = value;
        modal.querySelectorAll('button, input, select').forEach(el => { el.disabled = value || el.dataset.locked === 'true'; });
    }
    function showAddress() {
        addressButton.textContent = address || 'Додати адресу';
    }
    function parseAddress(value) {
        const normalized = value.toUpperCase().replace(/А/g, 'A').replace(/В/g, 'B').replace(/С/g, 'C');
        return normalized.match(/^([ABC])[\s.-]*(\d{2})[\s.-]*(\d{2})[\s.-]*(\d{2})$/);
    }
    function updateAddressDigits() {
        digits.forEach((el, i) => {
            el.textContent = numberParts[i] || '00';
            el.setAttribute('aria-pressed', String(i === activeDigit));
        });
    }
    addressButton.addEventListener('click', () => {
        const parts = parseAddress(address);
        setLetter(parts?.[1] || '');
        numberParts = digits.map((_, i) => parts?.[i + 2] || '');
        typedDigits = 0;
        activeDigit = -1;
        keyboard.hidden = true;
        addressError.textContent = address && !parts ? 'Поточна адреса має інший формат: ' + address : '';
        updateAddressDigits();
        addressPanel.showModal();
    });
    function activateKeypad() {
        if (!keyboard.hidden) { digits[activeDigit].focus(); return; }
        replacingNumber = true;
        activeDigit = 0;
        keyboard.hidden = false;
        updateAddressDigits();
        digits[0].focus();
    }
    digits.forEach(el => el.addEventListener('click', activateKeypad));
    function enterDigit(key) {
        if (replacingNumber) {
            replacingNumber = false;
            numberParts = ['', '', ''];
            typedDigits = 0;
        }
        let text = numberParts.join('');
        if (key === 'clear') text = '';
        else if (key === 'back') text = text.slice(0, -1);
        else if (typedDigits < 6) text += key;
        typedDigits = text.length;
        numberParts = digits.map((_, i) => text.slice(i * 2, i * 2 + 2));
        activeDigit = Math.min(2, Math.floor(typedDigits / 2));
        updateAddressDigits();
        digits[activeDigit].focus();
    }
    keypad.addEventListener('click', event => {
        const key = event.target.closest('[data-digit]')?.dataset.digit;
        if (key) enterDigit(key);
    });
    addressPanel.addEventListener('keydown', event => {
        if (keyboard.hidden || !/^(?:[0-9]|Backspace)$/.test(event.key)) return;
        event.preventDefault();
        enterDigit(event.key === 'Backspace' ? 'back' : event.key);
    });
    byId('gs-address-cancel').addEventListener('click', () => addressPanel.close());
    byId('gs-address-done').addEventListener('click', () => {
        if (!letter || numberParts.some(value => !/^\d{2}$/.test(value))) {
            addressError.textContent = 'Вибери A, B або C і введи по дві цифри в кожне поле.';
            return;
        }
        address = [letter, ...numberParts].join(' ');
        showAddress();
        addressPanel.close();
        addressButton.focus();
    });

    const colorNames = Object.keys(colors).join('|');
    const colorRun = '(?:' + colorNames + ')(?:\\s*/\\s*(?:' + colorNames + '))*';
    const colorStart = new RegExp('^(' + colorRun + ')(?=\\s|$)', 'iu');
    const markStart = new RegExp('^[МM]\\s*/\\s*(?:([AАBВ]{1,2})\\s*/\\s*)?(' + colorRun + ')(?=\\s|$)', 'iu');
    function parseNote(note) {
        const wires = [], tails = [], a = new Set(), b = new Set();
        for (const segment of note.split(';')) {
            let tail = segment.trim();
            const match = tail.match(colorStart);
            if (match) {
                wires.push(match[1].toUpperCase().split(/\s*\/\s*/));
                tail = tail.slice(match[0].length).trim();
                let mark;
                while ((mark = tail.match(markStart))) {
                    const side = (mark[1] || '').toUpperCase();
                    for (const value of mark[2].toUpperCase().split(/\s*\/\s*/)) {
                        if (!side || /[AА]/.test(side)) a.add(value);
                        if (!side || /[BВ]/.test(side)) b.add(value);
                    }
                    tail = tail.slice(mark[0].length).trim();
                }
            }
            if (tail) tails.push(tail);
        }
        return {wires, tails, a:[...a].join('/'), b:[...b].join('/')};
    }
    const colorPanel = byId('gs-color-panel'), colorOptions = byId('gs-color-options');
    const colorLabels = {
        БІЛ:'Білий', ЧОР:'Чорний', ЧЕР:'Червоний', ЗЕЛ:'Зелений', СИН:'Синій', КОР:'Коричневий',
        ЖОВ:'Жовтий', СІР:'Сірий', ФІОЛ:'Фіолетовий', ПОМ:'Помаранчевий', РОЖ:'Рожевий', БЛАК:'Блакитний'
    };
    let colorTarget = null, chosenColors = new Set();
    function colorField(label, value, name, description = label, markers = false) {
        return '<span><span>' + label + '</span><button type="button" data-color="' + name +
            '" data-value="' + esc(value || '') + '" data-multiple="' + markers + '" data-label="' + esc(description) +
            '" aria-label="' + esc(description + ': ' + (value || 'вибрати колір')) + '" aria-haspopup="dialog">' + esc(value || '—') + '</button></span>';
    }
    function commitColors() {
        const value = [...chosenColors].join('/');
        colorTarget.dataset.value = value;
        colorTarget.textContent = value || '—';
        colorTarget.setAttribute('aria-label', colorTarget.dataset.label + ': ' + (value || 'вибрати колір'));
        updatePreview(colorTarget.closest('.gs-entry'));
        colorPanel.close();
    }
    for (const [code, name] of Object.entries(colorLabels)) {
        const option = document.createElement('button');
        option.type = 'button';
        option.dataset.code = code;
        const chip = document.createElement('span');
        chip.className = 'gs-swatch';
        chip.style.background = colors[code];
        option.append(chip, name);
        colorOptions.append(option);
    }
    function updateColorChoices() {
        colorOptions.querySelectorAll('button').forEach(button =>
            button.setAttribute('aria-pressed', String(chosenColors.has(button.dataset.code))));
    }
    box.addEventListener('click', event => {
        const button = event.target.closest('[data-color]');
        if (!button) return;
        colorTarget = button;
        chosenColors = new Set(button.dataset.value.split('/').filter(Boolean));
        byId('gs-color-title').textContent = button.dataset.label;
        byId('gs-color-done').hidden = button.dataset.multiple !== 'true';
        updateColorChoices();
        colorPanel.showModal();
    });
    colorOptions.addEventListener('click', event => {
        const code = event.target.closest('[data-code]')?.dataset.code;
        if (!code) return;
        if (colorTarget.dataset.multiple !== 'true') {
            chosenColors = new Set([code]);
            commitColors();
            return;
        }
        if (chosenColors.has(code)) chosenColors.delete(code);
        else chosenColors.add(code);
        updateColorChoices();
    });
    byId('gs-color-cancel').addEventListener('click', () => colorPanel.close());
    byId('gs-color-done').addEventListener('click', commitColors);
    byId('gs-color-clear').addEventListener('click', () => { chosenColors.clear(); commitColors(); });
    function selectedFields(row, parsed) {
        const first = parsed.wires[0] || [], second = parsed.wires[1] || [];
        const fields = colorField(twist ? '1' : 'Осн.', first[0], 'main1', 'Основний колір першого проводу') +
            colorField(twist ? '1+' : 'Дод.', first[1], 'extra1', 'Другорядний колір першого проводу') +
            (twist ? colorField('2', second[0], 'main2', 'Основний колір другого проводу') +
                colorField('2+', second[1], 'extra2', 'Другорядний колір другого проводу') : '') +
            colorField('A', parsed.a, 'a', 'Маркування A', true) +
            colorField('B', parsed.b, 'b', 'Маркування B', true);
        row.innerHTML += '<div class="gs-fields' + (twist ? ' gs-twist' : '') + '">' + fields + '</div>';
    }
    function fieldValues(row) {
        return Object.fromEntries([...row.querySelectorAll('[data-color]')].map(el => [el.dataset.color, el.dataset.value]));
    }
    function updatePreview(row) {
        preview.replaceChildren();
        if (!row || !wire) return;
        const values = fieldValues(row);
        for (const i of twist ? [1, 2] : [1]) {
            const main = colors[values['main' + i]], extra = colors[values['extra' + i]];
            if (!main) continue;
            const strip = document.createElement('span');
            const ends = [];
            if (colors[values.a]) ends.push(colors[values.a] + ' 0 10%');
            ends.push(main + ' ' + (colors[values.a] ? '10%' : '0') + ' ' + (extra ? '70%' : colors[values.b] ? '90%' : '100%'));
            if (extra) ends.push(extra + ' 70% ' + (colors[values.b] ? '90%' : '100%'));
            if (colors[values.b]) ends.push(colors[values.b] + ' 90% 100%');
            strip.style.background = ends.length > 1 ? 'linear-gradient(to right,' + ends.join(',') + ')' : main;
            preview.append(strip);
        }
    }
    function renderRows() {
        box.replaceChildren();
        const cards = new Map();
        rows.forEach((entry, index) => {
            const group = entry.article || 'Адресний довідник';
            if (!cards.has(group)) {
                const card = document.createElement('section');
                card.className = 'gs-article-card';
                const heading = document.createElement('h3');
                heading.textContent = group;
                card.append(heading);
                box.append(card);
                cards.set(group, card);
            }
            const row = document.createElement('div');
            row.className = 'gs-entry';
            row.dataset.index = index;
            const canEditStation = entry.sourceRefs.length > 0 && entry.sourceRefs.every(ref => ref.stationCol);
            row.innerHTML = '<label class="gs-station">Станція<input class="gs-station-value" type="text" autocomplete="off" value="' +
                esc(entry.station || '') + '"' + (canEditStation ? '' : ' data-locked="true" disabled') + '></label>';
            const useColors = wire && entry.sourceGid !== addressGid;
            if (useColors) {
                selectedFields(row, parseNote(entry.colD));
                row.dataset.original = JSON.stringify(fieldValues(row));
            } else {
                row.innerHTML += '<input class="gs-note-value" aria-label="Примітка" value="' + esc(entry.colD) + '">';
            }
            cards.get(group).append(row);
            if (useColors) row.addEventListener('focusin', () => updatePreview(row));
        });
        updatePreview(box.querySelector('.gs-entry:has(.gs-fields)'));
    }

    async function api(path = '', options = {}) {
        if (!tokenValid()) {
            clearSession();
            throw new Error('Увійди через Google, щоб зберегти зміни.');
        }
        const currentToken = token;
        const response = await fetch(base + path, {
            ...options, headers: {Authorization: 'Bearer ' + token, 'Content-Type': 'application/json'}
        });
        const data = await response.json();
        if (response.status === 401 && token === currentToken) clearSession();
        if (!response.ok) throw new Error(data.error?.message || 'Помилка Google Sheets');
        return data;
    }
    function signIn(onResult) {
        if (preparingSession) return;
        if (tokenValid()) {
            prepareSession().then(() => onResult(''), error => onResult(error.message));
            return;
        }
        const oauth = window.google?.accounts?.oauth2;
        if (!oauth) { onResult('Вхід Google ще завантажується. Спробуй ще раз.'); return; }
        const client = oauth.initTokenClient({
            client_id: clientId, scope,
            callback: async result => {
                if (result.error) { onResult('Google: ' + result.error); return; }
                const lifetime = Number(result.expires_in);
                if (!result.access_token || !Number.isFinite(lifetime) || lifetime <= 15) {
                    onResult('Google не повернув чинний дозвіл. Спробуй увійти ще раз.');
                    return;
                }
                token = result.access_token;
                expiry = Date.now() + lifetime * 1000 - 15000;
                storeSession();
                prepareSession().then(() => onResult(''), error => onResult(error.message));
            },
            error_callback: () => onResult('Вікно входу Google закрилось. Спробуй ще раз.')
        });
        client.requestAccessToken({prompt: ''});
    }
    connect.addEventListener('click', () => signIn(message => showStatus(message, Boolean(message))));
    disconnect.addEventListener('click', () => {
        clearSession();
        showStatus('Вихід із Google у цьому додатку виконано.');
    });
    window.sheetFavoritesAccess = {
        spreadsheetId, api, signIn, signOut: clearSession,
        ready: sessionReady, restoring: () => preparingSession,
        sheetId: title => {
            for (const [id, name] of sheets) if (name === title) return Number(id);
            return null;
        }
    };
    function a1(ref, col) {
        let letters = '';
        while (col > 0) {
            letters = String.fromCharCode(65 + (col - 1) % 26) + letters;
            col = Math.floor((col - 1) / 26);
        }
        const name = sheets.get(ref.gid);
        if (!name || !letters) throw new Error('Не вдалося визначити клітинку таблиці.');
        return "'" + name.replace(/'/g, "''") + "'!" + letters + ref.row;
    }
    function applyColors(entry, values) {
        const parsed = parseNote(entry.colD);
        if (parsed.wires.length > (twist ? 2 : 1) || parsed.wires.some(parts => parts.length > 2)) {
            throw new Error('Цей запис має більше кольорів, ніж уміщує редактор. Відредагуй примітку в таблиці.');
        }
        const markings = ['a', 'b'].map(side => {
            const value = values[side].toUpperCase().replace(/\s/g, '');
            if (!value) return '';
            if (value.split('/').some(color => !Object.hasOwn(colors, color))) {
                throw new Error('Вибери колір маркування зі списку.');
            }
            return 'M/' + side.toUpperCase() + '/' + value;
        }).filter(Boolean);
        const pairs = (twist ? [1, 2] : [1]).map(i => {
            const main = values['main' + i], extra = values['extra' + i];
            if (extra && !main) throw new Error('Спочатку вибери основний колір.');
            return main ? [main, extra].filter(Boolean).join('/') : '';
        });
        if (markings.length && !pairs.some(Boolean)) throw new Error('Вибери основний колір для маркування.');
        const segments = pairs.map(pair => pair && [pair, ...markings].join(' '));
        const refs = entry.sourceRefs;
        if (twist && refs.length > 1) {
            if (refs.length !== 2 || refs[0].row === refs[1].row && refs[0].noteCol === refs[1].noteCol ||
                refs.some(ref => parseNote(ref.noteOriginal).wires.length > 1)) {
                throw new Error('Рядки цієї скрутки мають спільні або складені примітки. Зміни їх у таблиці.');
            }
            return refs.map((ref, i) => [segments[i], ...parseNote(ref.noteOriginal).tails].filter(Boolean).join('; '));
        }
        return [[...segments, ...parsed.tails].filter(Boolean).join('; ')];
    }
    async function saveAll() {
        if (busy) return;
        if (!sessionReady()) {
            updateSessionControls();
            showStatus(preparingSession ? 'Зачекай, підключаю Google…' : 'Підключи Google, щоб зберегти зміни.', true);
            return;
        }
        setBusy(true);
        showStatus('Зберігаю зміни…');
        try {
            const writes = new Map(), checks = new Map();
            function queue(ref, col, oldValue, value) {
                const range = a1(ref, col);
                const previous = writes.get(range);
                if (previous && previous.values[0][0] !== value) {
                    throw new Error('Два рядки посилаються на ту саму клітинку. Введи однакові значення.');
                }
                writes.set(range, {range, values:[[value]]});
                checks.set(range, clean(oldValue));
                checks.set(a1(ref, ref.materialCol), clean(ref.materialOriginal));
            }
            const changedNotes = [];
            for (const row of box.querySelectorAll('.gs-entry')) {
                const entry = rows[Number(row.dataset.index)];
                const station = row.querySelector('.gs-station-value');
                const location = clean(station.value);
                if (station.dataset.locked !== 'true' && location !== clean(entry.station)) {
                    if (!location) throw new Error('Введи номер станції або назву передмонтажу.');
                    for (const ref of entry.sourceRefs) queue(ref, ref.stationCol, ref.stationOriginal, location);
                }
                const note = row.querySelector('.gs-note-value');
                const fields = fieldValues(row);
                if (note ? note.value === entry.colD : JSON.stringify(fields) === row.dataset.original) continue;
                const values = note ? [note.value] : applyColors(entry, fields);
                entry.sourceRefs.forEach((ref, i) => queue(ref, ref.noteCol, ref.noteOriginal, values[i] ?? values[0]));
                changedNotes.push({entry, row, values, fields});
            }
            if (address !== originalAddress) {
                if (addressRows.length !== 1) {
                    throw new Error(addressRows.length ? 'У довіднику кілька рядків для цього номера. Уточни адресу в таблиці.' :
                        'Спочатку додай цей номер у довідник адрес Google Таблиць.');
                }
                const [entry] = addressRows;
                for (const ref of entry.sourceRefs) queue(ref, ref.addressCol, entry.address, address);
            }
            if (!writes.size) { showStatus('Змін немає.'); return; }
            const ranges = [...checks.keys()];
            for (let i = 0; i < ranges.length; i += 30) {
                const page = ranges.slice(i, i + 30);
                const params = new URLSearchParams({valueRenderOption:'FORMATTED_VALUE'});
                page.forEach(range => params.append('ranges', range));
                const result = await api('/values:batchGet?' + params);
                if (page.some((range, index) => clean(result.valueRanges[index]?.values?.[0]?.[0]) !== checks.get(range))) {
                    throw new Error('Таблиця змінилась. Онови сторінку й відкрий редактор знову.');
                }
            }
            await api('/values:batchUpdate', {
                method:'POST', body:JSON.stringify({valueInputOption:'RAW', data:[...writes.values()]})
            });
            for (const {entry, row, values, fields} of changedNotes) {
                entry.sourceRefs.forEach((ref, i) => { ref.noteOriginal = values[i] ?? values[0]; });
                entry.colD = values.join('; ');
                row.dataset.original = JSON.stringify(fields);
            }
            if (address !== originalAddress) addressRows[0].address = address;
            originalAddress = address;
            window.refreshSearchAfterSheetEdit?.();
            modal.close();
        } catch (error) { showStatus(error.message, true); }
        finally { setBusy(false); }
    }

    save.addEventListener('click', saveAll);
    const close = () => { if (!busy) modal.close(); };
    modal.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
    for (const dialog of [modal, addressPanel, colorPanel]) {
        for (const name of ['pointerdown','pointerup','touchstart','touchmove','touchend','touchcancel',
            'mousedown','mousemove','mouseup','click','keydown','keyup','wheel']) {
            dialog.addEventListener(name, event => event.stopPropagation());
        }
    }
    byId('gs-edit-close').addEventListener('click', close);
    byId('gs-edit-cancel').addEventListener('click', close);
    window.openSheetMaterialEditor = (name, found, all, preferredAddress) => {
        if (busy) return;
        material = clean(name);
        wire = /^15[237]\d{5}$/.test(material);
        twist = /^157\d{5}$/.test(material);
        const warehouse = all.filter(entry => entry.sourceGid === addressGid);
        addressRows = warehouse.filter(entry => entry.material === material);
        if (!addressRows.length) {
            const key = value => clean(value).match(/\d{5,}/g)?.sort((a, b) => b.length - a.length)[0];
            const number = key(material);
            if (number) addressRows = warehouse.filter(entry => key(entry.material) === number);
        }
        originalAddress = address = addressRows.length === 1 ? addressRows[0].address : clean(preferredAddress);
        const occurrences = found.filter(entry => entry.sourceGid !== addressGid);
        rows = (occurrences.length ? occurrences : wire ? [] : found).map(entry => ({
            ...entry, sourceRefs:entry.sourceRefs.map(ref => ({...ref})),
            colD:entry.sourceRefs.length === 1 ? entry.sourceRefs[0].noteOriginal : entry.colD
        }));
        title.textContent = material;
        showAddress();
        renderRows();
        updateSessionControls();
        showStatus(rows.length || addressRows.length ? '' : 'У таблиці немає рядків для редагування.');
        if (!modal.open) modal.showModal();
    };
    window.addEventListener('pageshow', () => {
        if (token && !tokenValid()) clearSession();
    });
    window.addEventListener('storage', event => {
        if (event.storageArea !== localStorage || event.key !== sessionKey || event.newValue !== null) return;
        token = '';
        expiry = 0;
        sheets = new Map();
        clearTimeout(sessionTimer);
        updateSessionControls();
    });
    restoreSession();
})();
</script>
<script>
/* Спільні обрані. В аркуші кожен запис містить матеріал і дію. */
(() => {
    const dialog = document.getElementById('gs-favorites-panel');
    const status = document.getElementById('gs-favorites-status');
    const progress = document.getElementById('gs-favorites-progress');
    const list = document.getElementById('gs-favorites-list');
    const adminBar = document.getElementById('gs-favorites-admin');
    const sync = document.getElementById('gs-favorites-sync');
    const disconnect = document.getElementById('gs-favorites-disconnect');
    const migrate = document.getElementById('gs-favorites-import');
    const refresh = document.getElementById('gs-favorites-refresh');
    const marker = 'POSHUK-FAVORITES-v1';
    const storageKey = 'publicFavoritesPendingV1';
    let pending = [];
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
        if (Array.isArray(saved)) pending = saved.filter(validEvent);
    } catch (_) {}
    let saving = false, loading = false;

    function validEvent(event) {
        return event && typeof event.id === 'string' && typeof event.key === 'string' &&
            (event.action === 'remove' || (event.action === 'set' &&
            event.item && typeof event.item.material === 'string'));
    }
    function remember() {
        try { localStorage.setItem(storageKey, JSON.stringify(pending)); }
        catch (_) { progress.textContent = 'Зміни очікують запису. Не закривай сторінку.'; }
    }
    function newEvent(action, key, item) {
        return {id: crypto.randomUUID(), action, key, item};
    }
    function eventFromCell(cell) {
        if (typeof cell !== 'string' || !cell.startsWith(marker + ' ')) return null;
        try {
            const event = JSON.parse(cell.slice(marker.length + 1));
            return validEvent(event) ? event : null;
        } catch (_) { return null; }
    }
    function collectItems(events) {
        const seen = new Set(), items = new Map();
        for (const event of events) {
            if (!event || seen.has(event.id)) continue;
            seen.add(event.id);
            if (event.action === 'remove') items.delete(event.key);
            else items.set(event.key, event.item);
        }
        return {seen, items};
    }
    function publicEvents() {
        return new Promise((resolve, reject) => {
            const client = window.sheetFavoritesAccess;
            const callback = 'poshukFavorites_' + crypto.randomUUID().replace(/-/g, '');
            const params = new URLSearchParams({
                sheet: 'паблік', range: 'I:I', headers: '0',
                tqx: 'out:json;responseHandler:' + callback, t: String(Date.now())
            });
            const script = document.createElement('script');
            const timeout = setTimeout(() => {
                cleanup();
                reject(new Error('Google Таблиці не відповіли. Спробуй оновити список.'));
            }, 12000);
            function cleanup() {
                clearTimeout(timeout);
                delete window[callback];
                script.remove();
            }
            window[callback] = response => {
                cleanup();
                if (response?.status === 'error') {
                    reject(new Error('Не вдалося прочитати аркуш «паблік». Перевір його назву й доступ для перегляду.'));
                    return;
                }
                resolve((response?.table?.rows || []).map(row => eventFromCell(row.c?.[0]?.v)).filter(Boolean));
            };
            script.onerror = () => {
                cleanup();
                reject(new Error('Спільний список недоступний. Перевір доступ до таблиці та спробуй ще раз.'));
            };
            script.src = 'https://docs.google.com/spreadsheets/d/' + client.spreadsheetId + '/gviz/tq?' + params;
            document.head.append(script);
        });
    }
    function render(items) {
        list.replaceChildren();
        for (const item of items.values()) {
            const entry = document.createElement('li');
            const card = document.createElement('div');
            card.className = 'result-card';

            const top = document.createElement('div');
            top.className = 'result-top';
            const badge = document.createElement('span');
            badge.className = 'result-material-badge';
            const icon = document.createElement('span');
            icon.className = 'box-icon ico';
            icon.textContent = '📦';
            badge.append(icon);
            const material = document.createElement('span');
            material.className = 'gs-shared-material';
            material.innerHTML = wireFieldForItem(escapeHtml(item.material || ''), item);
            badge.append(material);
            top.append(badge);

            const right = document.createElement('div');
            right.className = 'gs-shared-line';
            const articles = item.articles && typeof item.articles === 'object' ? item.articles : {};
            const hasArticles = Object.keys(articles).length > 0;
            if (item.qty && !hasArticles) {
                const quantity = document.createElement('span');
                quantity.className = 'gs-shared-qty';
                quantity.textContent = item.qty;
                right.append(quantity);
            }
            if (item.address && !hasArticles) {
                const address = document.createElement('span');
                address.className = 'gs-shared-address';
                address.textContent = item.address;
                right.append(address);
            }
            top.append(right);
            card.append(top);

            for (const article of Object.keys(articles)) {
                const row = document.createElement('div');
                row.className = 'gs-shared-row';
                const station = document.createElement('span');
                station.className = 'gs-shared-station';
                const stations = uniqueDisplayStations(Array.isArray(articles[article]) ? articles[article] : [articles[article]]);
                station.textContent = stations.join(', ') || item.station || '';
                row.append(station);
                const details = document.createElement('div');
                details.className = 'gs-shared-details';
                const art = document.createElement('span');
                art.className = 'article-number';
                art.innerHTML = renderArticleNumber(article, '', false, true, true);
                details.append(art);
                if (item.qty) {
                    const quantity = document.createElement('span');
                    quantity.className = 'gs-shared-qty';
                    quantity.textContent = item.qty;
                    details.append(quantity);
                }
                row.append(details);
                if (item.address) {
                    const address = document.createElement('span');
                    address.className = 'gs-shared-address';
                    address.textContent = item.address;
                    row.append(address);
                }
                card.append(row);
            }

            if (item.kind || item.station) {
                const meta = document.createElement('div');
                meta.className = 'gs-shared-meta';
                meta.textContent = [item.kind, item.station ? 'Станція ' + item.station : ''].filter(Boolean).join(' · ');
                card.append(meta);
            }
            if (item.comment) {
                const comment = document.createElement('div');
                comment.className = 'gs-shared-comment';
                comment.textContent = item.comment;
                card.append(comment);
            }
            entry.append(card);
            list.append(entry);
        }
        status.textContent = list.children.length ? '' : 'У спільному списку поки немає матеріалів.';
    }
    async function getEvents() {
        try { return await publicEvents(); }
        catch (error) {
            const access = window.sheetFavoritesAccess;
            if (!access.ready()) throw error;
            return await readSigned(access);
        }
    }
    async function refreshList() {
        if (loading || !dialog.open) return;
        loading = true;
        status.textContent = 'Завантажую спільний список…';
        try { render(collectItems(await getEvents()).items); }
        catch (error) { status.textContent = error.message; }
        finally { loading = false; }
    }
    function updateControls() {
        const local = window.isMaterialFavoritesAdmin?.() && window.getLocalMaterialFavorites;
        adminBar.hidden = !local;
        if (!local) return;
        const access = window.sheetFavoritesAccess;
        sync.textContent = access.restoring() ? 'Підключення до Google…' :
            access.ready() ? 'Синхронізувати' : 'Увійти в Google';
        sync.disabled = saving || access.restoring();
        disconnect.hidden = !access.ready();
        disconnect.disabled = saving;
        migrate.disabled = saving || !access.ready() || !local().length;
        progress.textContent = pending.length ? 'Очікують запису: ' + pending.length : '';
    }
    async function readSigned(access) {
        const range = encodeURIComponent("'паблік'!I:I");
        const result = await access.api('/values/' + range);
        return (result.values || []).map(row => eventFromCell(row[0])).filter(Boolean);
    }
    function sheetRow(event) {
        const item = event.item || {};
        const articles = Object.keys(item.articles || {}).join(', ');
        return {
            values: [marker, event.action === 'set' ? 'Обране' : 'Прибрано',
                item.material || '', item.station || '', item.address || '',
                item.qty ?? '', item.comment || '', articles, marker + ' ' + JSON.stringify(event)]
                .map(value => ({userEnteredValue: {stringValue: String(value)}}))
        };
    }
    async function sendPending() {
        const access = window.sheetFavoritesAccess;
        if (saving || !access.ready() || !pending.length) return;
        saving = true;
        updateControls();
        let errorMessage = '';
        try {
            const sheetId = access.sheetId('паблік');
            if (sheetId === null) throw new Error('Відсутній аркуш «паблік». Перевір його назву.');
            while (pending.length) {
                const batch = pending.slice(0, 100);
                const {seen} = collectItems(await readSigned(access));
                const unsent = batch.filter(event => !seen.has(event.id));
                if (unsent.length) {
                    await access.api(':batchUpdate', {
                        method: 'POST',
                        body: JSON.stringify({requests: [{appendCells: {
                            sheetId, rows: unsent.map(sheetRow), fields: 'userEnteredValue'
                        }}]})
                    });
                }
                const handled = new Set(batch.map(event => event.id));
                pending = pending.filter(event => !handled.has(event.id));
                remember();
            }
        } catch (error) { errorMessage = error.message; }
        finally {
            saving = false;
            updateControls();
            if (errorMessage) {
                progress.textContent = 'Не вдалося записати в «паблік». ' + errorMessage;
                window.favoriteSyncNotice?.('Зміни в обраному очікують синхронізації.');
            }
            if (!errorMessage) refreshList();
        }
    }
    window.flushPublicFavorites = sendPending;
    window.queuePublicFavorites = (previous, next) => {
        const before = new Map(previous.map(item => [item.key, item]));
        const after = new Map(next.map(item => [item.key, item]));
        const changes = [];
        for (const [key, item] of after) {
            if (JSON.stringify(before.get(key)) !== JSON.stringify(item)) changes.push(newEvent('set', key, item));
        }
        for (const [key, item] of before) {
            if (!after.has(key)) changes.push(newEvent('remove', key, item));
        }
        if (!changes.length) return;
        pending.push(...changes);
        remember();
        updateControls();
        if (window.sheetFavoritesAccess.ready()) sendPending();
        else window.favoriteSyncNotice?.('Для запису в «паблік» увійди в «Спільних обраних».');
    };
    window.addEventListener('sheets-session-change', updateControls);
    disconnect.addEventListener('click', () => {
        window.sheetFavoritesAccess.signOut();
        progress.textContent = 'Вихід із Google у цьому додатку виконано.';
    });
    sync.addEventListener('click', () => {
        const access = window.sheetFavoritesAccess;
        if (access.ready()) { sendPending(); refreshList(); }
        else access.signIn(message => {
            updateControls();
            progress.textContent = message;
            if (access.ready()) { sendPending(); refreshList(); }
        });
    });
    migrate.addEventListener('click', async () => {
        const access = window.sheetFavoritesAccess;
        if (!access.ready() || saving) return;
        saving = true;
        updateControls();
        try {
            const events = await readSigned(access);
            // Відновлення з цього браузера додає пропущені позиції без дублювання.
            const existing = new Set([...events, ...pending].map(event => event.key));
            for (const item of window.getLocalMaterialFavorites()) {
                if (!existing.has(item.key)) {
                    pending.push(newEvent('set', item.key, item));
                    existing.add(item.key);
                }
            }
            remember();
        } catch (error) {
            saving = false;
            updateControls();
            progress.textContent = error.message;
            return;
        }
        saving = false;
        updateControls();
        if (pending.length) sendPending();
        else progress.textContent = 'Немає нових позицій для перенесення.';
    });
    document.querySelectorAll('[data-gs-favorites-open]').forEach(button => button.addEventListener('click', () => {
        updateControls();
        if (!dialog.open) dialog.showModal();
        refreshList();
    }));
    refresh.addEventListener('click', refreshList);
    document.getElementById('gs-favorites-close').addEventListener('click', () => dialog.close());
    window.addEventListener('online', () => { sendPending(); refreshList(); });
    const time = setInterval(() => { if (dialog.open) refreshList(); }, 30000);
    window.addEventListener('pagehide', event => { if (!event.persisted) clearInterval(time); });
    for (const name of ['pointerdown','pointerup','touchstart','touchmove','touchend','touchcancel',
        'mousedown','mousemove','mouseup','click','keydown','keyup','wheel']) {
        dialog.addEventListener(name, event => event.stopPropagation());
    }
})();
</script>
</body>
</html>
