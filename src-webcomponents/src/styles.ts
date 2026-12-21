/**
 * The look of the Spotify app: black with dark grey panels, white text, one green. The element is dark in every theme of
 * the host, except the background is transparent: then its text has the color of the host.
 *
 * Spotify asks to show its covers uncropped, with small round corners and nothing on top of them. That is why the play
 * button of a card stands beside the name and not on the picture.
 */
export const STYLES = `
:host { display: block; }
.mount { width: 100%; height: 100%; }
* { box-sizing: border-box; }
button, input { font: inherit; color: inherit; }
button { background: none; border: 0; padding: 0; cursor: pointer; }
button:disabled { cursor: default; }
h1, h2, h3 { margin: 0; line-height: 1.2; }

.spotify {
    --text: #fff;
    --text-2: #b3b3b3;
    --rail: rgba(255, 255, 255, 0.28);
    --hover: rgba(255, 255, 255, 0.1);
    --play-bg: #fff;
    --play-fg: #000;
    --accent-text: var(--accent);
    --radius: 8px;
    --pad: 12px;
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    container: app / size;
    border-radius: var(--iob-border-radius, 8px);
    background: #121212;
    color: var(--text);
    font-family: "Helvetica Neue", Helvetica, Arial, "Noto Sans", sans-serif;
    font-size: 14px;
    line-height: 1.4;
    text-align: left;
    -webkit-font-smoothing: antialiased;
    user-select: none;
    -webkit-user-select: none;
}
.spotify.on-cover {
    background: linear-gradient(160deg, var(--cover-color), color-mix(in srgb, var(--cover-color) 45%, #121212));
}
.spotify.on-cover.phone { background: #121212; }
.spotify.on-transparent {
    --text: var(--iob-text, #fff);
    --text-2: var(--iob-text-secondary, #b3b3b3);
    --rail: color-mix(in srgb, var(--text) 28%, transparent);
    --hover: color-mix(in srgb, var(--text) 9%, transparent);
    --play-bg: var(--text);
    --play-fg: var(--iob-paper, #000);
    background: none;
    border-radius: 0;
}
.mount[data-theme="light"] .on-transparent { --accent-text: color-mix(in srgb, var(--accent) 62%, #000); }
.spotify.app { padding: 0; }
.spotify.edit { pointer-events: none; }

.icon { display: block; width: 1em; height: 1em; flex: none; }
.link, .tap { cursor: pointer; }
.tap .progress { cursor: default; }
.link:hover { text-decoration: underline; }
:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
input:focus-visible { outline-offset: 4px; }

/* ---- buttons ---- */
.icon-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    min-width: 32px;
    height: 32px;
    padding: 0 6px;
    font-size: 20px;
    color: var(--text-2);
    border-radius: 16px;
    transition: color 0.15s, transform 0.1s;
}
.icon-button:hover:not(:disabled) { color: var(--text); }
.icon-button:active:not(:disabled) { transform: scale(0.94); }
.icon-button:disabled { opacity: 0.35; }
.icon-button.active { color: var(--accent-text); }
.icon-button.active:hover { filter: brightness(1.15); color: var(--accent-text); }
.icon-button.dot::after {
    content: "";
    position: absolute;
    bottom: 1px;
    left: 50%;
    width: 4px;
    height: 4px;
    margin-left: -2px;
    border-radius: 50%;
    background: currentColor;
}
.icon-button.big { font-size: 28px; height: 40px; min-width: 40px; }
.icon-button.like { font-size: 19px; }
.icon-button.like.big { font-size: 28px; }
.device-button { max-width: 100%; min-width: 0; gap: 6px; flex: 0 1 auto; }
.device-button span { font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.play-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: var(--play, 34px);
    height: var(--play, 34px);
    font-size: calc(var(--play, 34px) * 0.56);
    border-radius: 50%;
    background: var(--play-bg);
    color: var(--play-fg);
    transition: transform 0.1s;
}
.play-button:hover { transform: scale(1.05); }
.play-button:active { transform: scale(0.96); }
.play-button.accent { background: var(--accent); color: #000; }

.pill {
    padding: 6px 16px;
    border-radius: 500px;
    background: var(--text);
    color: #000;
    font-weight: 700;
    font-size: 13px;
}
.pill.outlined { background: none; color: var(--text); border: 1px solid #7c7c7c; }
.pill.outlined:hover { border-color: var(--text); }
.text-button { color: var(--text-2); font-weight: 700; font-size: 13px; }
.text-button:hover { color: var(--text); text-decoration: underline; }

/* ---- sliders ---- */
input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    flex: 1 1 auto;
    min-width: 0;
    width: 100%;
    height: 16px;
    margin: 0;
    background: none;
    cursor: pointer;
    --color: var(--text);
}
input[type="range"]:disabled { cursor: default; opacity: 0.45; }
input[type="range"]:hover:not(:disabled), input[type="range"]:active:not(:disabled) { --color: var(--accent); }
input[type="range"]::-webkit-slider-runnable-track {
    height: 4px;
    border-radius: 2px;
    background: linear-gradient(to right, var(--color) var(--fill), var(--rail) var(--fill));
}
input[type="range"]::-moz-range-track { height: 4px; border-radius: 2px; background: var(--rail); }
input[type="range"]::-moz-range-progress { height: 4px; border-radius: 2px; background: var(--color); }
input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 12px;
    height: 12px;
    margin-top: -4px;
    border-radius: 50%;
    background: var(--text);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
    opacity: 0;
}
input[type="range"]::-moz-range-thumb { width: 12px; height: 12px; border: 0; border-radius: 50%; background: var(--text); opacity: 0; }
input[type="range"]:hover:not(:disabled)::-webkit-slider-thumb,
input[type="range"]:focus-visible::-webkit-slider-thumb { opacity: 1; }
input[type="range"]:hover:not(:disabled)::-moz-range-thumb,
input[type="range"]:focus-visible::-moz-range-thumb { opacity: 1; }
@media (hover: none) {
    input[type="range"]:not(:disabled)::-webkit-slider-thumb { opacity: 1; }
    input[type="range"]:not(:disabled)::-moz-range-thumb { opacity: 1; }
}

.progress { display: flex; align-items: center; gap: 8px; width: 100%; }
.time { flex: none; min-width: 34px; font-size: 11px; color: var(--text-2); font-variant-numeric: tabular-nums; }
.time:first-child { text-align: right; }
.progress-line { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--rail); }
.progress-line div { height: 100%; background: var(--text); }
.volume { display: flex; align-items: center; gap: 4px; min-width: 0; }

/* ---- cover, texts ---- */
.cover {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    overflow: hidden;
    aspect-ratio: 1;
    border-radius: 4px;
    background: #282828;
    color: #7f7f7f;
    container-type: inline-size;
}
.cover.link:hover { text-decoration: none; }
.cover img { display: block; width: 100%; height: 100%; object-fit: contain; }
.cover .icon { width: 45cqw; height: 45cqw; }
.cover.round { border-radius: 50%; }
.cover.round img { object-fit: cover; }
.cover.liked { background: linear-gradient(135deg, #450af5, #c4efd9); color: #fff; }

.marquee { min-width: 0; overflow: hidden; white-space: nowrap; }
.marquee span { display: inline-block; }
.marquee.moving { mask-image: linear-gradient(to right, transparent, #000 6px, #000 calc(100% - 14px), transparent); }
.marquee.moving span { animation: marquee var(--time) ease-in-out infinite alternate; padding: 0 6px; }
.edit .marquee.moving span { animation: none; }
@keyframes marquee {
    0%, 20% { transform: translateX(0); }
    80%, 100% { transform: translateX(var(--shift)); }
}

.track-info { min-width: 0; flex: 1 1 auto; }
.track-title { font-weight: 700; }
.track-artist { font-size: 12px; color: var(--text-2); }
.on-cover .player .track-artist, .on-cover .player .time { color: rgba(255, 255, 255, 0.72); }
.on-cover .player:not(.bar) .icon-button:not(.active), .on-cover.bar .player .icon-button:not(.active) {
    color: rgba(255, 255, 255, 0.78);
}
.on-cover .player .icon-button:not(.active):hover, .on-cover .player .transport .icon-button.skip { color: #fff; }
.title-row { display: flex; align-items: center; gap: 8px; width: 100%; min-width: 0; }

.equalizer { display: inline-flex; align-items: flex-end; gap: 2px; width: 14px; height: 12px; flex: none; }
.equalizer i { flex: 1; height: 30%; background: var(--accent-text); }
.equalizer.playing i { animation: equalizer 0.9s ease-in-out infinite alternate; }
.equalizer i:nth-child(2) { animation-delay: -0.6s; height: 70%; }
.equalizer i:nth-child(3) { animation-delay: -0.3s; height: 45%; }
.equalizer i:nth-child(4) { animation-delay: -0.8s; height: 85%; }
@keyframes equalizer { from { height: 15%; } to { height: 100%; } }

.transport { display: flex; align-items: center; justify-content: center; gap: 8px; }
.transport .skip { font-size: 24px; color: var(--text); }

/* ---- bar ---- */
.player.bar {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    height: 100%;
    padding: 0 12px;
    container: bar / size;
}
.bar .left { display: flex; align-items: center; gap: 12px; flex: 1 1 0; min-width: 0; }
.bar .left .cover { height: min(56px, 100cqh - 16px); }
.bar .left .track-info { flex: 0 1 auto; }
.bar .middle { display: flex; flex-direction: column; align-items: center; flex: 0 1 560px; min-width: 0; gap: 2px; }
.bar .right { display: flex; align-items: center; justify-content: flex-end; flex: 1 1 0; min-width: 0; gap: 2px; }
.bar .volume { flex: 0 1 140px; }
.bar .device-button { flex: none; }
.bar .progress-line { display: none; }
@container bar (max-width: 899px) {
    .bar .middle { flex: 0 1 38cqw; }
    .bar .volume input { width: 70px; }
}
@container bar (max-width: 679px) {
    .bar .middle { flex: none; }
    .bar .progress, .bar .transport .mode { display: none; }
    .bar .progress-line { display: block; }
    .bar .volume input { display: none; }
    .bar .right { flex: none; }
}
@container bar (max-width: 519px) {
    .bar .volume, .bar .queue-button { display: none; }
}
@container bar (max-width: 419px) {
    .bar .transport .skip:first-child, .bar .right .device-button, .bar .left .like { display: none; }
    .bar .middle { margin-left: -8px; }
}
@container bar (max-width: 299px) {
    .bar .right { display: none; }
    .bar .left .cover { display: none; }
}
@container bar (max-height: 63px) {
    .bar .progress { display: none; }
    .bar .progress-line { display: block; }
}

/* ---- card and tile ---- */
.player.card { display: flex; align-items: center; gap: 16px; height: 100%; padding: var(--pad); }
.card .cover { width: min(100cqh - 24px, 42cqw); border-radius: 8px; }
.card .side { display: flex; flex-direction: column; justify-content: center; flex: 1 1 0; min-width: 0; gap: 8px; }
.extra { display: flex; align-items: center; justify-content: space-between; gap: 4px; width: 100%; min-width: 0; }
.extra .device-button { margin-left: -6px; margin-right: auto; }
.extra .volume { flex: 0 1 130px; }
.card, .tile { --play: 40px; }
@container app (min-height: 230px) {
    .card .track-title { font-size: 18px; }
    .card .track-artist { font-size: 14px; }
    .card .side { gap: 12px; }
    .card { --play: 48px; }
}
@container app (min-height: 330px) and (min-width: 560px) {
    .player.card { --pad: 24px; gap: 28px; }
    .card .cover { width: min(100cqh - 48px, 42cqw); }
    .card .track-title { font-size: 26px; }
    .card .track-artist { font-size: 16px; }
    .card .side { gap: 20px; }
    .card { --play: 56px; }
    .card .transport { gap: 16px; }
    .card .transport .icon-button { font-size: 28px; min-width: 44px; height: 44px; }
}
@container app (max-width: 479px) { .card .extra .device-button span { display: none; } }
@container app (max-height: 189px) { .card .extra { display: none; } }
@container app (max-height: 159px) { .card .side { gap: 4px; } }
@container app (max-width: 359px) {
    .card .transport { gap: 0; }
    .card .extra .volume input { display: none; }
    .card .extra .volume { flex: none; }
}
@container app (max-width: 299px) { .card .transport .mode { display: none; } }

.player.tile { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; height: 100%; padding: var(--pad); }
.tile .cover { width: min(100cqw - 24px, 100cqh - 204px); border-radius: 8px; }
.tile .side { display: flex; flex-direction: column; width: 100%; gap: 8px; }
.tile .extra .volume { flex: 0 1 90px; }
@container app (max-height: 329px) {
    .tile .cover { width: min(100cqw - 24px, 100cqh - 164px); }
    .tile .extra { display: none; }
}
@container app (max-height: 259px) {
    .tile .cover { width: min(100cqw - 24px, 100cqh - 138px); }
    .tile .progress { display: none; }
}
@container app (max-height: 189px) {
    .tile .art { display: none; }
}
@container app (max-width: 239px) {
    .tile .transport .mode, .tile .extra .volume input, .tile .extra .device-button span { display: none; }
    .tile .extra .volume { flex: none; }
}

/* ---- the player over the whole height ---- */
.spotify.phone { display: flex; flex-direction: column; }
.top-row { display: flex; align-items: center; flex: none; gap: 4px; height: 48px; padding: 0 8px; }
.top-row .icon-button { font-size: 28px; min-width: 40px; height: 40px; color: var(--text); }
.page-title { font-weight: 700; font-size: 16px; }
.player.now-playing {
    display: flex;
    flex-direction: column;
    flex: 1 1 0;
    min-height: 0;
    gap: clamp(6px, 2.2cqh, 20px);
    padding: 8px 24px clamp(8px, 3cqh, 24px);
    --play: clamp(48px, 9cqh, 64px);
}
.on-cover .now-playing {
    background: linear-gradient(to bottom, var(--cover-color), color-mix(in srgb, var(--cover-color) 35%, #121212) 75%, #121212);
}
.now-playing .top-row { margin: 0 -16px; padding: 0; }
.now-playing .spacer { width: 40px; flex: none; }
.from { flex: 1; min-width: 0; text-align: center; font-size: 11px; line-height: 1.35; }
.from > span { text-transform: uppercase; letter-spacing: 0.06em; opacity: 0.8; }
.from .marquee { font-weight: 700; font-size: 13px; }
.now-playing .art { display: flex; align-items: center; justify-content: center; flex: 1 1 0; min-height: 0; }
.now-playing .cover { width: min(100cqw - 48px, 100cqh - 330px); border-radius: 8px; box-shadow: 0 8px 28px rgba(0, 0, 0, 0.4); }
.now-playing .track-title { font-size: 22px; line-height: 1.25; }
.now-playing .track-artist { font-size: 15px; }
.now-playing .progress { flex-wrap: wrap; justify-content: space-between; row-gap: 0; }
.now-playing .progress input { order: -1; flex: 0 0 100%; }
.now-playing .time:first-child { text-align: left; }
.now-playing .time:last-child { text-align: right; }
.now-playing .transport { justify-content: space-between; gap: 0; }
.now-playing .transport .icon-button { font-size: 26px; height: 44px; min-width: 44px; margin: 0 -8px; }
.now-playing .transport .skip { font-size: 38px; margin: 0; }
@container app (max-height: 539px) {
    .now-playing .cover { width: min(100cqw - 48px, 100cqh - 290px); }
    .now-playing .track-title { font-size: 18px; }
}
@container app (max-width: 279px) {
    .now-playing .extra .volume input { display: none; }
    .now-playing .extra .volume { flex: none; }
    .player.now-playing { padding-left: 16px; padding-right: 16px; }
}

/* ---- phone ---- */
.phone main { flex: 1 1 0; min-height: 0; overflow: hidden auto; container: page / inline-size; }
.search-row { flex: none; padding: 12px 16px 8px; }
.player.mini {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    flex: none;
    height: 56px;
    margin: 0 8px;
    padding: 0 10px 0 8px;
    border-radius: 6px;
    overflow: hidden;
    cursor: pointer;
    background: #333;
    --play-bg: transparent;
    --play-fg: var(--text);
}
.on-cover .player.mini { background: var(--cover-color); }
.on-transparent .player.mini { background: var(--hover); }
.mini .cover { height: 40px; }
.mini .track-title { font-size: 13px; }
.mini .play-button { font-size: 28px; }
.track-device { display: block; font-size: 12px; color: var(--accent-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.on-cover .track-device { color: rgba(255, 255, 255, 0.75); }
.mini .progress-line { left: 8px; right: 8px; }
nav { display: flex; flex: none; height: 56px; }
nav button {
    display: flex;
    flex: 1 1 0;
    min-width: 0;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    font-size: 11px;
    color: var(--text-2);
}
nav button span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
nav .icon { width: 24px; height: 24px; }
nav .selected { color: var(--text); font-weight: 700; }

/* ---- desktop app ---- */
.spotify.app { display: grid; grid-template: 56px minmax(0, 1fr) 76px / minmax(0, 1fr); background: #000; border-radius: var(--iob-border-radius, 8px); }
.spotify.app.on-transparent {
    --text: #fff;
    --text-2: #b3b3b3;
    --rail: rgba(255, 255, 255, 0.28);
    --hover: rgba(255, 255, 255, 0.1);
    --play-bg: #fff;
    --play-fg: #000;
    --accent-text: var(--accent);
}
.top-bar { display: flex; align-items: center; gap: 8px; padding: 0 12px; }
.top-bar .logo { width: 32px; height: 32px; margin-right: 8px; }
.top-bar .icon-button { font-size: 28px; min-width: 32px; padding: 0; }
.top-bar .home-button { width: 44px; height: 44px; border-radius: 50%; background: #1f1f1f; color: var(--text-2); font-size: 24px; }
.top-bar .home-button.active { color: var(--text); }
.stretch { flex: 1 1 0; }
.search-field {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 44px;
    padding: 0 6px 0 14px;
    border-radius: 500px;
    background: #1f1f1f;
    color: var(--text-2);
    border: 2px solid transparent;
    cursor: text;
}
.top-bar .search-field { flex: 0 1 440px; min-width: 0; }
.phone .search-field { border-radius: 6px; background: #fff; color: #121212; }
.phone .search-field input::placeholder { color: #535353; }
.phone .search-field .icon-button { color: #121212; }
.search-field:hover { background-color: #2a2a2a; }
.phone .search-field:hover { background: #fff; }
.search-field:focus-within { border-color: var(--text); }
.search-field > .icon { font-size: 24px; }
input[type="text"] { flex: 1 1 auto; min-width: 0; width: 100%; background: none; border: 0; outline: 0; user-select: text; -webkit-user-select: text; }
input[type="text"]::placeholder { color: var(--text-2); opacity: 1; }
.search-field input { font-size: 15px; }
.spotify.app .search-field input { color: var(--text); }

.columns { display: flex; gap: 8px; min-height: 0; padding: 0 8px; }
.panel { min-width: 0; border-radius: var(--radius); background: #121212; overflow: hidden auto; }
.columns main { flex: 1 1 0; container: page / inline-size; }
.library-column { flex: 0 0 290px; display: flex; flex-direction: column; overflow: hidden; }
.library-column.narrow { flex-basis: 72px; }
.library-column.narrow .panel-title { justify-content: center; }
.library-column.narrow .panel-title span, .library-column.narrow .texts, .library-column.narrow .row > .equalizer { display: none; }
.library-column.narrow .row { justify-content: center; }
.library-column.narrow .note span { display: none; }
.side-column { flex: 0 0 300px; container: page / inline-size; }
.panel-title { display: flex; align-items: center; gap: 10px; flex: none; min-height: 52px; padding: 8px 16px; font-weight: 700; font-size: 16px; }
.panel-title .icon { font-size: 24px; }
.side-column .panel-title { justify-content: space-between; position: sticky; top: 0; z-index: 1; background: #121212; }
.library-column .library { display: flex; flex-direction: column; min-height: 0; flex: 1 1 0; }
.library-column .list { flex: 1 1 0; min-height: 0; overflow: hidden auto; }
.side-column .page { padding: 0 8px 16px; }
.side-column .page h3:first-child { margin-top: 4px; }
.now-panel { display: flex; flex-direction: column; gap: 16px; padding: 0 16px 16px; }
.now-panel > .cover { width: 100%; border-radius: 8px; }
.now-panel .track-title { font-size: 22px; line-height: 1.3; }
.now-panel .track-artist { font-size: 15px; }
.artist-box { border-radius: 8px; overflow: hidden; background: #1f1f1f; }
.artist-box .cover { width: 100%; border-radius: 8px 8px 0 0; }
.artist-box .cover img { object-fit: cover; }
.artist-box .below { display: flex; flex-direction: column; padding: 12px 16px 16px; }
.artist-box .name { font-weight: 700; font-size: 16px; }

.panel, .phone main, .list, .cards { scrollbar-width: thin; scrollbar-color: rgba(255, 255, 255, 0.3) transparent; }

/* ---- pages ---- */
.page { padding: 16px; }
.phone .page { padding-bottom: 24px; }
.page h1 { font-size: 26px; margin-bottom: 14px; }
.page h2 { font-size: 20px; margin: 22px 0 10px; }
.page h3 { font-size: 15px; margin: 16px 8px 6px; }
.home h1 { font-size: 26px; }
.spotify.app .home { background: linear-gradient(to bottom, color-mix(in srgb, var(--cover-color) 60%, #121212), #121212 260px); min-height: 100%; }
.heading { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }

.shortcuts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
@container page (min-width: 720px) { .shortcuts { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.shortcut {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 52px;
    padding-right: 10px;
    border-radius: 4px;
    overflow: hidden;
    background: var(--hover);
    cursor: pointer;
}
.shortcut:hover { background: color-mix(in srgb, var(--text) 20%, transparent); }
.shortcut .cover { height: 100%; border-radius: 4px 0 0 4px; }
.shortcut .name { flex: 1 1 0; min-width: 0; font-weight: 700; font-size: 13px; line-height: 1.25; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.shortcut.current .name { color: var(--accent-text); }
.shortcut .play-button { display: none; --play: 32px; }
@media (hover: hover) { .shortcut:hover .play-button, .shortcut .play-button:focus-visible { display: inline-flex; } }
.now { width: 8px; height: 8px; border-radius: 50%; background: var(--accent-text); flex: none; }

.cards { display: flex; gap: 4px; margin: 0 -8px; overflow: auto hidden; }
.cards .item-card { flex: 0 0 156px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 4px; margin: 0 -8px; }
.item-card { min-width: 0; padding: 8px; border-radius: 6px; cursor: pointer; }
.item-card:hover { background: var(--hover); }
.item-card .cover { width: 100%; border-radius: 6px; }
.item-card .cover.round { border-radius: 50%; }
.item-card .below { display: flex; align-items: center; gap: 6px; margin-top: 8px; min-height: 40px; }
.item-card .play-button { --play: 34px; display: none; }
.item-card.current .play-button { display: inline-flex; }
@media (hover: hover) { .item-card:hover .play-button, .item-card .play-button:focus-visible { display: inline-flex; } }

.texts { display: flex; flex-direction: column; flex: 1 1 0; min-width: 0; }
.name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.second { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; color: var(--text-2); }
.second .equalizer { margin-right: 6px; }
.current .name { color: var(--accent-text); }
.explicit {
    display: inline-block;
    min-width: 15px;
    margin-right: 5px;
    padding: 0 3px;
    font-size: 10px;
    line-height: 15px;
    text-align: center;
    border-radius: 2px;
    background: var(--text-2);
    color: #121212;
}

.row {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 56px;
    padding: 4px 8px;
    border-radius: 6px;
    text-align: left;
    cursor: pointer;
}
.row:hover { background: var(--hover); }
.row .cover { width: 40px; }
.library .row .cover { width: 48px; }
.library .row { min-height: 60px; }
.row.head { min-height: 32px; margin: 8px 0; font-size: 13px; color: var(--text-2); border-bottom: 1px solid var(--hover); border-radius: 0; cursor: default; }
.row.head:hover { background: none; }
.row.head .texts { display: block; }
.row.head .length { padding-right: 44px; min-width: 88px; }
.number { flex: 0 0 24px; display: flex; justify-content: center; color: var(--text-2); font-variant-numeric: tabular-nums; }
.number .icon { display: none; font-size: 18px; color: var(--text); }
@media (hover: hover) {
    .row.track:hover .number .icon { display: block; }
    .row.track:hover .number > span { display: none; }
}
.current .digits { color: var(--accent-text); }
.row .album { flex: 0 0 32%; min-width: 0; font-size: 13px; color: var(--text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.row .length { flex: none; min-width: 40px; text-align: right; font-size: 13px; color: var(--text-2); font-variant-numeric: tabular-nums; }
.row .menu-button { margin-left: -8px; }
@container page (max-width: 639px) { .row .album { display: none; } }
@container page (max-width: 439px) {
    .row .length, .row.head { display: none; }
    .row .like:not(.active) { display: none; }
}
@media (hover: hover) {
    .row.track .like:not(.active):not(:focus-visible), .row.track .menu-button:not(:focus-visible) { opacity: 0; }
    .row.track:hover .like, .row.track:hover .menu-button { opacity: 1; }
}

.chips { display: flex; gap: 8px; overflow: auto hidden; scrollbar-width: none; padding: 2px 0 8px; }
.chips::-webkit-scrollbar { display: none; }
.chips.wrap { flex-wrap: wrap; }
.chips button { flex: none; height: 32px; padding: 0 12px; border-radius: 16px; background: var(--hover); font-size: 13px; }
.chips button:hover { background: color-mix(in srgb, var(--text) 18%, transparent); }
.chips .selected, .chips .selected:hover { background: var(--text); color: #000; }
.on-transparent:not(.app) .chips .selected { color: var(--iob-paper, #000); }
.library { padding: 0 8px 8px; }
main > .library { padding-top: 12px; }
.library .chips { padding: 2px 8px 8px; }
.filter { display: flex; align-items: center; gap: 8px; height: 32px; margin: 0 8px 8px; padding: 0 10px; border-radius: 4px; background: var(--hover); color: var(--text-2); font-size: 13px; }
.filter input { color: var(--text); }
.filter .icon { font-size: 18px; }

.top { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 16px; }
@container page (min-width: 640px) { .top { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); } }
.top-result .item-card { padding: 16px; background: #181818; }
.on-transparent:not(.app) .top-result .item-card { background: var(--hover); }
.top-result .item-card:hover { background: #282828; }
.top-result .cover { width: 96px; }
.top-result .name { font-size: 24px; font-weight: 700; }
.top-result .play-button { display: inline-flex; --play: 44px; }

.content { padding-top: 0; }
.content header {
    display: flex;
    align-items: flex-end;
    gap: 20px;
    margin: 0 -16px;
    padding: 24px 16px 20px;
    background: linear-gradient(to bottom, color-mix(in srgb, var(--page-color) 88%, transparent), color-mix(in srgb, var(--page-color) 42%, transparent));
}
.content header .cover { width: clamp(96px, 24cqw, 192px); box-shadow: 0 4px 40px rgba(0, 0, 0, 0.45); border-radius: 6px; }
.content header .cover.round { border-radius: 50%; }
.about { min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.about h1 { margin: 0; font-size: clamp(22px, 6.4cqw, 56px); font-weight: 900; line-height: 1.08; letter-spacing: -0.02em; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; padding-bottom: 0.08em; }
.kind { font-size: 13px; }
.meta { font-size: 13px; color: rgba(255, 255, 255, 0.8); }
.on-transparent:not(.app) .meta { color: var(--text-2); }
.actions {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 -16px;
    padding: 16px;
    --play: 52px;
    background: linear-gradient(to bottom, color-mix(in srgb, var(--page-color) 40%, transparent), transparent);
}
@container page (max-width: 439px) {
    .content header { flex-direction: column; align-items: center; text-align: center; padding-top: 12px; }
    .content header .cover { width: min(52cqw, 220px); }
    .about { align-items: center; max-width: 100%; }
    .number { display: none; }
}

.row.device { font-size: 14px; }
.row.device > .icon { font-size: 24px; margin: 0 4px; }
.row.device.current > .icon { color: var(--accent-text); }
.row.device:disabled { opacity: 0.55; }
.devices .pill { margin: 12px 8px; }
.devices .volume { padding: 0 8px; }

.empty { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 64px 16px; color: var(--text-2); font-size: 16px; text-align: center; }
.empty .icon { font-size: 48px; }
.note { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 12px 8px; color: var(--text-2); }
.load-more { min-height: 40px; }
.spinner { display: flex; justify-content: center; gap: 6px; padding: 16px; }
.row .spinner { padding: 0 8px; }
.spinner i { width: 8px; height: 8px; border-radius: 50%; background: var(--text-2); animation: spinner 1s ease-in-out infinite; }
.spinner i:nth-child(2) { animation-delay: 0.15s; }
.spinner i:nth-child(3) { animation-delay: 0.3s; }
@keyframes spinner { 0%, 70%, 100% { opacity: 0.25; transform: scale(0.8); } 35% { opacity: 1; transform: scale(1); } }

/* ---- above everything ---- */
.menu-back { position: absolute; inset: 0; z-index: 5; }
.menu-back.sheet { display: flex; align-items: flex-end; background: rgba(0, 0, 0, 0.6); }
.menu {
    --text: #fff;
    --text-2: #b3b3b3;
    position: absolute;
    width: 260px;
    max-height: calc(100% - 8px);
    overflow: hidden auto;
    padding: 4px;
    border-radius: 6px;
    background: #282828;
    color: #fff;
    box-shadow: 0 16px 24px rgba(0, 0, 0, 0.4), 0 6px 8px rgba(0, 0, 0, 0.3);
}
.sheet .menu { position: static; width: 100%; padding: 8px 8px 12px; border-radius: 12px 12px 0 0; }
.menu-title { display: flex; flex-direction: column; padding: 8px 12px 10px; font-weight: 700; }
.menu-title .second { font-weight: 400; }
.menu button { display: flex; align-items: center; gap: 12px; width: 100%; height: 40px; padding: 0 12px; border-radius: 3px; text-align: left; }
.menu button:hover { background: rgba(255, 255, 255, 0.1); }
.menu button span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.menu .icon { font-size: 20px; color: #b3b3b3; }
.toast {
    position: absolute;
    left: 50%;
    bottom: min(88px, 20%);
    z-index: 6;
    max-width: calc(100% - 24px);
    padding: 10px 18px;
    transform: translateX(-50%);
    border-radius: 8px;
    background: #fff;
    color: #121212;
    font-size: 13px;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    pointer-events: none;
}
.toast, .menu { animation: appear 0.12s ease-out; }
@keyframes appear { from { opacity: 0; } }
.offline-hint {
    position: absolute;
    right: 8px;
    top: 4px;
    z-index: 4;
    padding: 1px 8px;
    border-radius: 10px;
    background: #e91429;
    color: #fff;
    font-size: 11px;
    pointer-events: none;
}
.offline .player { opacity: 0.6; }

@media (prefers-reduced-motion: reduce) {
    .marquee.moving span, .equalizer.playing i, .toast, .menu { animation: none; }
    .marquee.moving span { display: block; overflow: hidden; text-overflow: ellipsis; }
}
`;
