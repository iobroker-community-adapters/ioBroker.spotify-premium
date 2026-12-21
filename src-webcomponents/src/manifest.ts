/**
 * The manifest of `<iob-spotify-player>`. Read by the build only (`vite.config.ts`), which writes it as
 * `spotify-player.json` next to the module - a host reads that file for its palette and its settings without loading
 * the module.
 */
import type { WebComponentManifest } from '@iobroker/web-components';

// with the extension: `vite.config.ts` imports this file, and Vite may load its config natively
import { MODULE_FILE, TAG } from './constants.ts';

export { MANIFEST_FILE, MODULE_FILE, MODULE_PATH } from './constants.ts';

const LANGUAGES = ['en', 'de', 'ru', 'pt', 'nl', 'fr', 'it', 'es', 'pl', 'uk', 'zh-cn'] as const;

/** One text in all languages, in the order of `LANGUAGES` */
function t(...texts: string[]): ioBroker.StringOrTranslated {
    if (texts.length !== LANGUAGES.length) {
        throw new Error(`"${texts[0]}" has ${texts.length} languages instead of ${LANGUAGES.length}`);
    }
    return Object.fromEntries(LANGUAGES.map((lang, i) => [lang, texts[i]])) as ioBroker.StringOrTranslated;
}

// prettier-ignore
export const playerManifest: WebComponentManifest = {
    $schema: 'https://raw.githubusercontent.com/ioBroker/web-components/main/schemas/manifest.json',
    manifestVersion: 1,
    tag: TAG,
    name: t('Spotify player', 'Spotify-Player', 'Плеер Spotify', 'Leitor Spotify', 'Spotify-speler', 'Lecteur Spotify', 'Lettore Spotify', 'Reproductor de Spotify', 'Odtwarzacz Spotify', 'Плеєр Spotify', 'Spotify 播放器'),
    description: t(
        'Player, library, search, queue and devices in the look of the Spotify app',
        'Player, Bibliothek, Suche, Warteschlange und Geräte im Aussehen der Spotify-App',
        'Плеер, медиатека, поиск, очередь и устройства в стиле приложения Spotify',
        'Leitor, biblioteca, pesquisa, fila e dispositivos com o aspeto da aplicação Spotify',
        'Speler, bibliotheek, zoeken, wachtrij en apparaten in de stijl van de Spotify-app',
        "Lecteur, bibliothèque, recherche, file d'attente et appareils dans le style de l'application Spotify",
        "Lettore, libreria, ricerca, coda e dispositivi nello stile dell'app Spotify",
        'Reproductor, biblioteca, búsqueda, cola y dispositivos con el aspecto de la aplicación de Spotify',
        'Odtwarzacz, biblioteka, wyszukiwanie, kolejka i urządzenia w stylu aplikacji Spotify',
        'Плеєр, медіатека, пошук, черга та пристрої у стилі застосунку Spotify',
        'Spotify 应用风格的播放器、音乐库、搜索、队列和设备',
    ),
    icon: '../spotify-premium.png',
    module: MODULE_FILE,
    size: { width: 400, height: 190 },
    settings: {
        type: 'panel',
        items: {
            instance: {
                type: 'instance',
                adapter: 'spotify-premium',
                default: 'spotify-premium.0',
                label: t('Instance', 'Instanz', 'Экземпляр', 'Instância', 'Instantie', 'Instance', 'Istanza', 'Instancia', 'Instancja', 'Екземпляр', '实例'),
            },
            layout: {
                type: 'select',
                default: 'auto',
                label: t('Layout', 'Aufbau', 'Вид', 'Disposição', 'Indeling', 'Disposition', 'Disposizione', 'Disposición', 'Układ', 'Вигляд', '布局'),
                help: t(
                    'Automatic: the element chooses by its size',
                    'Automatisch: das Element wählt nach seiner Größe',
                    'Автоматически: элемент выбирает по своему размеру',
                    'Automático: o elemento escolhe consoante o seu tamanho',
                    'Automatisch: het element kiest op basis van de grootte',
                    "Automatique : l'élément choisit selon sa taille",
                    "Automatico: l'elemento sceglie in base alle dimensioni",
                    'Automático: el elemento elige según su tamaño',
                    'Automatycznie: element wybiera według rozmiaru',
                    'Автоматично: елемент обирає за своїм розміром',
                    '自动：元素根据其大小选择',
                ),
                options: [
                    { value: 'auto', label: t('Automatic', 'Automatisch', 'Автоматически', 'Automático', 'Automatisch', 'Automatique', 'Automatico', 'Automático', 'Automatycznie', 'Автоматично', '自动') },
                    { value: 'bar', label: t('Bar', 'Leiste', 'Панель', 'Barra', 'Balk', 'Barre', 'Barra', 'Barra', 'Pasek', 'Панель', '条形') },
                    { value: 'card', label: t('Card, cover on the left', 'Karte, Cover links', 'Карточка, обложка слева', 'Cartão, capa à esquerda', 'Kaart, hoes links', 'Carte, pochette à gauche', 'Scheda, copertina a sinistra', 'Tarjeta, portada a la izquierda', 'Karta, okładka po lewej', 'Картка, обкладинка зліва', '卡片，封面在左') },
                    { value: 'tile', label: t('Tile, cover on top', 'Kachel, Cover oben', 'Плитка, обложка сверху', 'Mosaico, capa em cima', 'Tegel, hoes boven', 'Tuile, pochette en haut', 'Riquadro, copertina in alto', 'Mosaico, portada arriba', 'Kafelek, okładka u góry', 'Плитка, обкладинка зверху', '磁贴，封面在上') },
                    { value: 'phone', label: t('Phone app', 'Handy-App', 'Приложение для телефона', 'Aplicação de telemóvel', 'Telefoon-app', 'Application mobile', 'App per telefono', 'Aplicación de móvil', 'Aplikacja na telefon', 'Застосунок для телефону', '手机应用') },
                    { value: 'app', label: t('Desktop app', 'Desktop-App', 'Приложение для компьютера', 'Aplicação de computador', 'Desktop-app', 'Application de bureau', 'App desktop', 'Aplicación de escritorio', 'Aplikacja na komputer', "Застосунок для комп'ютера", '桌面应用') },
                ],
            },
            background: {
                type: 'select',
                default: 'cover',
                label: t('Background', 'Hintergrund', 'Фон', 'Fundo', 'Achtergrond', 'Arrière-plan', 'Sfondo', 'Fondo', 'Tło', 'Тло', '背景'),
                options: [
                    { value: 'cover', label: t('Color of the cover', 'Farbe des Covers', 'Цвет обложки', 'Cor da capa', 'Kleur van de hoes', 'Couleur de la pochette', 'Colore della copertina', 'Color de la portada', 'Kolor okładki', 'Колір обкладинки', '封面颜色') },
                    { value: 'dark', label: t('Dark', 'Dunkel', 'Тёмный', 'Escuro', 'Donker', 'Sombre', 'Scuro', 'Oscuro', 'Ciemne', 'Темне', '深色') },
                    { value: 'transparent', label: t('Transparent', 'Transparent', 'Прозрачный', 'Transparente', 'Transparant', 'Transparent', 'Trasparente', 'Transparente', 'Przezroczyste', 'Прозоре', '透明') },
                ],
            },
            accent: {
                type: 'color',
                label: t('Accent color', 'Akzentfarbe', 'Акцентный цвет', 'Cor de destaque', 'Accentkleur', "Couleur d'accent", 'Colore di accento', 'Color de acento', 'Kolor akcentu', 'Акцентний колір', '强调色'),
                help: t(
                    'Of the active buttons; empty: the green of Spotify',
                    'Der aktiven Tasten; leer: das Grün von Spotify',
                    'Активных кнопок; пусто: зелёный цвет Spotify',
                    'Dos botões ativos; vazio: o verde do Spotify',
                    'Van de actieve knoppen; leeg: het groen van Spotify',
                    'Des boutons actifs ; vide : le vert de Spotify',
                    'Dei pulsanti attivi; vuoto: il verde di Spotify',
                    'De los botones activos; vacío: el verde de Spotify',
                    'Aktywnych przycisków; puste: zieleń Spotify',
                    'Активних кнопок; порожньо: зелений колір Spotify',
                    '活动按钮的颜色；留空：Spotify 绿色',
                ),
            },
            browse: {
                type: 'checkbox',
                default: true,
                label: t('Library, search and queue', 'Bibliothek, Suche und Warteschlange', 'Медиатека, поиск и очередь', 'Biblioteca, pesquisa e fila', 'Bibliotheek, zoeken en wachtrij', "Bibliothèque, recherche et file d'attente", 'Libreria, ricerca e coda', 'Biblioteca, búsqueda y cola', 'Biblioteka, wyszukiwanie i kolejka', 'Медіатека, пошук і черга', '音乐库、搜索和队列'),
                help: t(
                    'Without it only the player is shown. Small layouts open them in a dialog',
                    'Ohne wird nur der Player gezeigt. Kleine Aufbauten öffnen sie in einem Dialog',
                    'Без этого виден только плеер. Маленькие виды открывают их в диалоге',
                    'Sem isto, só é mostrado o leitor. As disposições pequenas abrem-nos numa janela',
                    'Zonder dit wordt alleen de speler getoond. Kleine indelingen openen ze in een dialoog',
                    'Sans cela, seul le lecteur est affiché. Les petites dispositions les ouvrent dans une fenêtre',
                    'Senza, viene mostrato solo il lettore. Le disposizioni piccole li aprono in una finestra',
                    'Sin esto, solo se muestra el reproductor. Las disposiciones pequeñas los abren en un diálogo',
                    'Bez tego widać tylko odtwarzacz. Małe układy otwierają je w oknie dialogowym',
                    'Без цього видно лише плеєр. Малі вигляди відкривають їх у діалозі',
                    '不勾选则只显示播放器。小布局会在对话框中打开它们',
                ),
            },
            startPage: {
                type: 'select',
                default: 'now',
                hidden: 'data.browse === false',
                label: t('First page', 'Erste Seite', 'Первая страница', 'Primeira página', 'Eerste pagina', 'Première page', 'Prima pagina', 'Primera página', 'Pierwsza strona', 'Перша сторінка', '首页'),
                help: t(
                    'Of the phone and the desktop app',
                    'Der Handy- und der Desktop-App',
                    'Приложения для телефона и компьютера',
                    'Da aplicação de telemóvel e de computador',
                    'Van de telefoon- en de desktop-app',
                    "De l'application mobile et de bureau",
                    "Dell'app per telefono e desktop",
                    'De la aplicación de móvil y de escritorio',
                    'Aplikacji na telefon i na komputer',
                    "Застосунку для телефону та комп'ютера",
                    '手机应用和桌面应用的首页',
                ),
                options: [
                    { value: 'now', label: t('Player', 'Player', 'Плеер', 'Leitor', 'Speler', 'Lecteur', 'Lettore', 'Reproductor', 'Odtwarzacz', 'Плеєр', '播放器') },
                    { value: 'home', label: t('Home', 'Start', 'Главная', 'Início', 'Home', 'Accueil', 'Home', 'Inicio', 'Start', 'Головна', '主页') },
                    { value: 'search', label: t('Search', 'Suche', 'Поиск', 'Pesquisa', 'Zoeken', 'Recherche', 'Ricerca', 'Búsqueda', 'Wyszukiwanie', 'Пошук', '搜索') },
                    { value: 'library', label: t('Library', 'Bibliothek', 'Медиатека', 'Biblioteca', 'Bibliotheek', 'Bibliothèque', 'Libreria', 'Biblioteca', 'Biblioteka', 'Медіатека', '音乐库') },
                    { value: 'liked', label: t('Liked Songs', 'Lieblingssongs', 'Любимые треки', 'Músicas Curtidas', 'Gelikete nummers', 'Titres likés', 'Brani che ti piacciono', 'Canciones que te gustan', 'Polubione utwory', 'Вподобані треки', '已点赞的歌曲') },
                    { value: 'queue', label: t('Queue', 'Warteschlange', 'Очередь', 'Fila', 'Wachtrij', "File d'attente", 'Coda', 'Cola', 'Kolejka', 'Черга', '播放队列') },
                ],
            },
            showModes: {
                type: 'checkbox',
                default: true,
                label: t('Shuffle and repeat', 'Zufall und Wiederholen', 'Перемешивание и повтор', 'Aleatório e repetir', 'Shuffle en herhalen', 'Aléatoire et répétition', 'Casuale e ripeti', 'Aleatorio y repetir', 'Losowo i powtarzanie', 'Перемішування та повтор', '随机和循环'),
            },
            showVolume: {
                type: 'checkbox',
                default: true,
                label: t('Volume', 'Lautstärke', 'Громкость', 'Volume', 'Volume', 'Volume', 'Volume', 'Volumen', 'Głośność', 'Гучність', '音量'),
            },
            showLike: {
                type: 'checkbox',
                default: true,
                label: t('Like and save', 'Liken und Speichern', 'Лайки и сохранение', 'Gostar e guardar', 'Liken en opslaan', 'Aimer et enregistrer', 'Mi piace e salva', 'Me gusta y guardar', 'Polubienia i zapisywanie', 'Вподобання та збереження', '点赞和保存'),
            },
            showDevice: {
                type: 'checkbox',
                default: true,
                label: t('Device selection', 'Geräteauswahl', 'Выбор устройства', 'Seleção de dispositivo', 'Apparaatkeuze', "Choix de l'appareil", 'Scelta del dispositivo', 'Selección de dispositivo', 'Wybór urządzenia', 'Вибір пристрою', '设备选择'),
            },
            device: {
                type: 'text',
                label: t('Preferred device', 'Bevorzugtes Gerät', 'Предпочитаемое устройство', 'Dispositivo preferido', 'Voorkeursapparaat', 'Appareil préféré', 'Dispositivo preferito', 'Dispositivo preferido', 'Preferowane urządzenie', 'Бажаний пристрій', '首选设备'),
                help: t(
                    'Name or ID of the device that plays if none is active; empty: the player asks',
                    'Name oder ID des Geräts, das spielt, wenn keines aktiv ist; leer: der Player fragt',
                    'Имя или ID устройства, которое играет, если нет активного; пусто: плеер спросит',
                    'Nome ou ID do dispositivo que toca se nenhum estiver ativo; vazio: o leitor pergunta',
                    'Naam of ID van het apparaat dat speelt als er geen actief is; leeg: de speler vraagt het',
                    "Nom ou ID de l'appareil qui joue si aucun n'est actif ; vide : le lecteur demande",
                    'Nome o ID del dispositivo che suona se nessuno è attivo; vuoto: il lettore lo chiede',
                    'Nombre o ID del dispositivo que suena si no hay ninguno activo; vacío: el reproductor pregunta',
                    'Nazwa lub ID urządzenia, które gra, gdy żadne nie jest aktywne; puste: odtwarzacz zapyta',
                    "Ім'я або ID пристрою, який грає, якщо немає активного; порожньо: плеєр запитає",
                    '没有活动设备时播放的设备名称或 ID；留空：播放器会询问',
                ),
            },
        },
    },
};
