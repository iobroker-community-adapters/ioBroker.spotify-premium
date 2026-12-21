/** The words the element shows, in the languages of ioBroker */
const LANGUAGES = ['en', 'de', 'ru', 'pt', 'nl', 'fr', 'it', 'es', 'pl', 'uk', 'zh-cn'];

// prettier-ignore
const WORDS = {
    play: ['Play', 'Abspielen', 'Воспроизвести', 'Reproduzir', 'Afspelen', 'Lire', 'Riproduci', 'Reproducir', 'Odtwórz', 'Відтворити', '播放'],
    pause: ['Pause', 'Pause', 'Пауза', 'Pausar', 'Pauzeren', 'Pause', 'Pausa', 'Pausar', 'Pauza', 'Пауза', '暂停'],
    next: ['Next', 'Weiter', 'Далее', 'Seguinte', 'Volgende', 'Suivant', 'Avanti', 'Siguiente', 'Następny', 'Далі', '下一首'],
    previous: ['Previous', 'Zurück', 'Назад', 'Anterior', 'Vorige', 'Précédent', 'Indietro', 'Anterior', 'Poprzedni', 'Назад', '上一首'],
    shuffle: ['Shuffle', 'Zufallswiedergabe', 'Перемешать', 'Aleatório', 'Shuffle', 'Aléatoire', 'Casuale', 'Aleatorio', 'Losowo', 'Перемішати', '随机播放'],
    repeatOff: ['Repeat: off', 'Wiederholen: aus', 'Повтор: выкл.', 'Repetir: desligado', 'Herhalen: uit', 'Répéter : non', 'Ripeti: no', 'Repetir: no', 'Powtarzanie: wył.', 'Повтор: вимк.', '循环：关'],
    repeatAll: ['Repeat: all', 'Wiederholen: alle', 'Повтор: все', 'Repetir: tudo', 'Herhalen: alles', 'Répéter : tout', 'Ripeti: tutto', 'Repetir: todo', 'Powtarzanie: wszystko', 'Повтор: усе', '循环：全部'],
    repeatOne: ['Repeat: one', 'Wiederholen: Titel', 'Повтор: трек', 'Repetir: faixa', 'Herhalen: nummer', 'Répéter : titre', 'Ripeti: brano', 'Repetir: canción', 'Powtarzanie: utwór', 'Повтор: трек', '循环：单曲'],
    volume: ['Volume', 'Lautstärke', 'Громкость', 'Volume', 'Volume', 'Volume', 'Volume', 'Volumen', 'Głośność', 'Гучність', '音量'],
    mute: ['Mute', 'Stumm', 'Без звука', 'Silenciar', 'Dempen', 'Muet', 'Muto', 'Silenciar', 'Wycisz', 'Без звуку', '静音'],
    unmute: ['Unmute', 'Ton an', 'Включить звук', 'Ativar som', 'Geluid aan', 'Activer le son', 'Attiva audio', 'Activar sonido', 'Włącz dźwięk', 'Увімкнути звук', '取消静音'],
    position: ['Position', 'Position', 'Позиция', 'Posição', 'Positie', 'Position', 'Posizione', 'Posición', 'Pozycja', 'Позиція', '进度'],
    like: ['Add to Liked Songs', 'Zu Lieblingssongs hinzufügen', 'Добавить в любимые треки', 'Adicionar às Músicas Curtidas', 'Toevoegen aan Gelikete nummers', 'Ajouter aux Titres likés', 'Aggiungi ai Brani che ti piacciono', 'Añadir a Canciones que te gustan', 'Dodaj do Polubionych utworów', 'Додати до вподобаних треків', '添加到已点赞的歌曲'],
    unlike: ['Remove from Liked Songs', 'Aus Lieblingssongs entfernen', 'Удалить из любимых треков', 'Remover das Músicas Curtidas', 'Verwijderen uit Gelikete nummers', 'Retirer des Titres likés', 'Rimuovi dai Brani che ti piacciono', 'Quitar de Canciones que te gustan', 'Usuń z Polubionych utworów', 'Видалити з вподобаних треків', '从已点赞的歌曲中移除'],
    save: ['Save to library', 'In Bibliothek speichern', 'Сохранить в медиатеке', 'Guardar na biblioteca', 'Opslaan in bibliotheek', 'Ajouter à la bibliothèque', 'Salva nella libreria', 'Guardar en la biblioteca', 'Zapisz w bibliotece', 'Зберегти в медіатеці', '保存到音乐库'],
    unsave: ['Remove from library', 'Aus Bibliothek entfernen', 'Удалить из медиатеки', 'Remover da biblioteca', 'Verwijderen uit bibliotheek', 'Retirer de la bibliothèque', 'Rimuovi dalla libreria', 'Quitar de la biblioteca', 'Usuń z biblioteki', 'Видалити з медіатеки', '从音乐库中移除'],
    follow: ['Follow', 'Folgen', 'Подписаться', 'Seguir', 'Volgen', 'Suivre', 'Segui', 'Seguir', 'Obserwuj', 'Стежити', '关注'],
    following: ['Following', 'Gefolgt', 'Вы подписаны', 'A seguir', 'Volgend', 'Suivi', 'Segui già', 'Siguiendo', 'Obserwujesz', 'Ви стежите', '已关注'],
    saved: ['Saved', 'Gespeichert', 'Сохранено', 'Guardado', 'Opgeslagen', 'Enregistré', 'Salvato', 'Guardado', 'Zapisano', 'Збережено', '已保存'],
    removed: ['Removed', 'Entfernt', 'Удалено', 'Removido', 'Verwijderd', 'Retiré', 'Rimosso', 'Eliminado', 'Usunięto', 'Видалено', '已移除'],
    playingFrom: ['Playing from', 'Wiedergabe aus', 'Играет из', 'A tocar de', 'Speelt uit', 'Lecture depuis', 'In riproduzione da', 'Reproduciendo desde', 'Odtwarzanie z', 'Грає з', '正在播放自'],
    home: ['Home', 'Start', 'Главная', 'Início', 'Home', 'Accueil', 'Home', 'Inicio', 'Start', 'Головна', '主页'],
    search: ['Search', 'Suchen', 'Поиск', 'Buscar', 'Zoeken', 'Rechercher', 'Cerca', 'Buscar', 'Szukaj', 'Пошук', '搜索'],
    library: ['Your Library', 'Bibliothek', 'Моя медиатека', 'A sua biblioteca', 'Je bibliotheek', 'Bibliothèque', 'La tua libreria', 'Tu biblioteca', 'Twoja biblioteka', 'Моя медіатека', '音乐库'],
    queue: ['Queue', 'Warteschlange', 'Очередь', 'Fila', 'Wachtrij', "File d'attente", 'Coda', 'Cola', 'Kolejka', 'Черга', '播放队列'],
    devices: ['Connect to a device', 'Mit einem Gerät verbinden', 'Подключиться к устройству', 'Ligar a um dispositivo', 'Verbinden met een apparaat', 'Se connecter à un appareil', 'Connetti a un dispositivo', 'Conectar a un dispositivo', 'Połącz z urządzeniem', 'Підключитися до пристрою', '连接设备'],
    searchHint: ['What do you want to play?', 'Was möchtest du hören?', 'Что хочешь включить?', 'O que quer ouvir?', 'Wat wil je afspelen?', 'Que souhaitez-vous écouter ?', 'Cosa vuoi ascoltare?', '¿Qué quieres reproducir?', 'Co chcesz odtworzyć?', 'Що хочеш увімкнути?', '想播放什么？'],
    searchLibrary: ['Search in library', 'Bibliothek durchsuchen', 'Искать в медиатеке', 'Procurar na biblioteca', 'Zoeken in bibliotheek', 'Rechercher dans la bibliothèque', 'Cerca nella libreria', 'Buscar en la biblioteca', 'Szukaj w bibliotece', 'Шукати в медіатеці', '在音乐库中搜索'],
    recentSearches: ['Recent searches', 'Letzte Suchanfragen', 'Недавние запросы', 'Pesquisas recentes', 'Recente zoekopdrachten', 'Recherches récentes', 'Ricerche recenti', 'Búsquedas recientes', 'Ostatnie wyszukiwania', 'Недавні запити', '最近搜索'],
    clear: ['Clear', 'Löschen', 'Очистить', 'Limpar', 'Wissen', 'Effacer', 'Cancella', 'Borrar', 'Wyczyść', 'Очистити', '清除'],
    likedSongs: ['Liked Songs', 'Lieblingssongs', 'Любимые треки', 'Músicas Curtidas', 'Gelikete nummers', 'Titres likés', 'Brani che ti piacciono', 'Canciones que te gustan', 'Polubione utwory', 'Вподобані треки', '已点赞的歌曲'],
    goodMorning: ['Good morning', 'Guten Morgen', 'Доброе утро', 'Bom dia', 'Goedemorgen', 'Bonjour', 'Buongiorno', 'Buenos días', 'Dzień dobry', 'Доброго ранку', '早上好'],
    goodAfternoon: ['Good afternoon', 'Guten Tag', 'Добрый день', 'Boa tarde', 'Goedemiddag', 'Bon après-midi', 'Buon pomeriggio', 'Buenas tardes', 'Dzień dobry', 'Добрий день', '下午好'],
    goodEvening: ['Good evening', 'Guten Abend', 'Добрый вечер', 'Boa noite', 'Goedenavond', 'Bonsoir', 'Buonasera', 'Buenas noches', 'Dobry wieczór', 'Добрий вечір', '晚上好'],
    recent: ['Recently played', 'Kürzlich gehört', 'Недавно прослушано', 'Tocado recentemente', 'Recent afgespeeld', 'Écoutés récemment', 'Ascoltati di recente', 'Escuchado recientemente', 'Ostatnio odtwarzane', 'Нещодавно прослухане', '最近播放'],
    topArtists: ['Your top artists', 'Deine Top-Künstler', 'Твои любимые исполнители', 'Os seus artistas favoritos', 'Je topartiesten', 'Vos artistes préférés', 'I tuoi artisti preferiti', 'Tus artistas favoritos', 'Twoi ulubieni wykonawcy', 'Твої улюблені виконавці', '你最常听的艺人'],
    topTracks: ['Your top songs', 'Deine Top-Songs', 'Твои любимые треки', 'As suas músicas favoritas', 'Je topnummers', 'Vos titres préférés', 'I tuoi brani preferiti', 'Tus canciones favoritas', 'Twoje ulubione utwory', 'Твої улюблені треки', '你最常听的歌曲'],
    yourAlbums: ['Your albums', 'Deine Alben', 'Твои альбомы', 'Os seus álbuns', 'Je albums', 'Vos albums', 'I tuoi album', 'Tus álbumes', 'Twoje albumy', 'Твої альбоми', '你的专辑'],
    yourPlaylists: ['Your playlists', 'Deine Playlists', 'Твои плейлисты', 'As suas playlists', 'Je afspeellijsten', 'Vos playlists', 'Le tue playlist', 'Tus playlists', 'Twoje playlisty', 'Твої плейлисти', '你的歌单'],
    yourShows: ['Your podcasts', 'Deine Podcasts', 'Твои подкасты', 'Os seus podcasts', 'Je podcasts', 'Vos podcasts', 'I tuoi podcast', 'Tus pódcasts', 'Twoje podcasty', 'Твої подкасти', '你的播客'],
    all: ['All', 'Alle', 'Все', 'Tudo', 'Alles', 'Tout', 'Tutto', 'Todo', 'Wszystko', 'Усе', '全部'],
    songs: ['Songs', 'Songs', 'Треки', 'Músicas', 'Nummers', 'Titres', 'Brani', 'Canciones', 'Utwory', 'Треки', '歌曲'],
    artists: ['Artists', 'Künstler', 'Исполнители', 'Artistas', 'Artiesten', 'Artistes', 'Artisti', 'Artistas', 'Wykonawcy', 'Виконавці', '艺人'],
    albums: ['Albums', 'Alben', 'Альбомы', 'Álbuns', 'Albums', 'Albums', 'Album', 'Álbumes', 'Albumy', 'Альбоми', '专辑'],
    playlists: ['Playlists', 'Playlists', 'Плейлисты', 'Playlists', 'Afspeellijsten', 'Playlists', 'Playlist', 'Playlists', 'Playlisty', 'Плейлисти', '歌单'],
    podcasts: ['Podcasts', 'Podcasts', 'Подкасты', 'Podcasts', 'Podcasts', 'Podcasts', 'Podcast', 'Pódcasts', 'Podcasty', 'Подкасти', '播客'],
    episodes: ['Episodes', 'Folgen', 'Выпуски', 'Episódios', 'Afleveringen', 'Épisodes', 'Episodi', 'Episodios', 'Odcinki', 'Випуски', '单集'],
    topResult: ['Top result', 'Top-Ergebnis', 'Лучший результат', 'Melhor resultado', 'Beste resultaat', 'Meilleur résultat', 'Miglior risultato', 'Mejor resultado', 'Najlepszy wynik', 'Найкращий результат', '最佳结果'],
    popular: ['Popular', 'Beliebt', 'Популярное', 'Populares', 'Populair', 'Populaires', 'Popolari', 'Populares', 'Popularne', 'Популярне', '热门'],
    discography: ['Discography', 'Diskografie', 'Дискография', 'Discografia', 'Discografie', 'Discographie', 'Discografia', 'Discografía', 'Dyskografia', 'Дискографія', '作品'],
    nowPlaying: ['Now playing', 'Aktueller Titel', 'Сейчас играет', 'A tocar agora', 'Speelt nu', 'En cours', 'In riproduzione', 'Sonando ahora', 'Teraz odtwarzane', 'Зараз грає', '正在播放'],
    nextUp: ['Next up', 'Als Nächstes', 'Далее', 'A seguir', 'Volgende', 'À suivre', 'Prossimi', 'A continuación', 'Następne', 'Далі', '接下来播放'],
    queueEmpty: ['Nothing in the queue', 'Nichts in der Warteschlange', 'Очередь пуста', 'Nada na fila', 'Niets in de wachtrij', "Rien dans la file d'attente", 'Niente in coda', 'No hay nada en la cola', 'Kolejka jest pusta', 'Черга порожня', '队列为空'],
    addToQueue: ['Add to queue', 'Zur Warteschlange hinzufügen', 'Добавить в очередь', 'Adicionar à fila', 'Toevoegen aan wachtrij', "Ajouter à la file d'attente", 'Aggiungi alla coda', 'Añadir a la cola', 'Dodaj do kolejki', 'Додати в чергу', '添加到队列'],
    addedToQueue: ['Added to queue', 'Zur Warteschlange hinzugefügt', 'Добавлено в очередь', 'Adicionado à fila', 'Toegevoegd aan wachtrij', "Ajouté à la file d'attente", 'Aggiunto alla coda', 'Añadido a la cola', 'Dodano do kolejki', 'Додано в чергу', '已添加到队列'],
    goToArtist: ['Go to artist', 'Zum Künstler', 'К исполнителю', 'Ir para o artista', 'Naar artiest', "Voir l'artiste", "Vai all'artista", 'Ir al artista', 'Przejdź do wykonawcy', 'До виконавця', '前往艺人'],
    goToAlbum: ['Go to album', 'Zum Album', 'К альбому', 'Ir para o álbum', 'Naar album', "Voir l'album", "Vai all'album", 'Ir al álbum', 'Przejdź do albumu', 'До альбому', '前往专辑'],
    goToShow: ['Go to podcast', 'Zum Podcast', 'К подкасту', 'Ir para o podcast', 'Naar podcast', 'Voir le podcast', 'Vai al podcast', 'Ir al pódcast', 'Przejdź do podcastu', 'До подкасту', '前往播客'],
    openSpotify: ['Open Spotify', 'Spotify öffnen', 'Открыть Spotify', 'Abrir o Spotify', 'Spotify openen', 'Ouvrir Spotify', 'Apri Spotify', 'Abrir Spotify', 'Otwórz Spotify', 'Відкрити Spotify', '打开 Spotify'],
    more: ['More', 'Mehr', 'Ещё', 'Mais', 'Meer', 'Plus', 'Altro', 'Más', 'Więcej', 'Ще', '更多'],
    back: ['Back', 'Zurück', 'Назад', 'Voltar', 'Terug', 'Retour', 'Indietro', 'Atrás', 'Wstecz', 'Назад', '返回'],
    forward: ['Forward', 'Vorwärts', 'Вперёд', 'Avançar', 'Vooruit', 'Avancer', 'Avanti', 'Adelante', 'Dalej', 'Уперед', '前进'],
    close: ['Close', 'Schließen', 'Закрыть', 'Fechar', 'Sluiten', 'Fermer', 'Chiudi', 'Cerrar', 'Zamknij', 'Закрити', '关闭'],
    refresh: ['Refresh', 'Aktualisieren', 'Обновить', 'Atualizar', 'Vernieuwen', 'Actualiser', 'Aggiorna', 'Actualizar', 'Odśwież', 'Оновити', '刷新'],
    retry: ['Try again', 'Erneut versuchen', 'Повторить', 'Tentar novamente', 'Opnieuw proberen', 'Réessayer', 'Riprova', 'Reintentar', 'Spróbuj ponownie', 'Спробувати ще раз', '重试'],
    nothingPlaying: ['Nothing playing', 'Keine Wiedergabe', 'Ничего не играет', 'Nada a tocar', 'Er speelt niets', 'Aucune lecture', 'Nessuna riproduzione', 'No suena nada', 'Nic nie gra', 'Нічого не грає', '未在播放'],
    nothingFound: ['Nothing found', 'Nichts gefunden', 'Ничего не найдено', 'Nada encontrado', 'Niets gevonden', 'Aucun résultat', 'Nessun risultato', 'Sin resultados', 'Nic nie znaleziono', 'Нічого не знайдено', '未找到内容'],
    noDevices: ['No device found. Open Spotify on a phone, a computer or a speaker.', 'Kein Gerät gefunden. Öffne Spotify auf einem Handy, Computer oder Lautsprecher.', 'Устройства не найдены. Открой Spotify на телефоне, компьютере или колонке.', 'Nenhum dispositivo encontrado. Abra o Spotify num telemóvel, computador ou coluna.', 'Geen apparaat gevonden. Open Spotify op een telefoon, computer of speaker.', 'Aucun appareil trouvé. Ouvrez Spotify sur un téléphone, un ordinateur ou une enceinte.', 'Nessun dispositivo trovato. Apri Spotify su un telefono, un computer o un altoparlante.', 'No se encontró ningún dispositivo. Abre Spotify en un teléfono, un ordenador o un altavoz.', 'Nie znaleziono urządzenia. Otwórz Spotify na telefonie, komputerze lub głośniku.', 'Пристроїв не знайдено. Відкрий Spotify на телефоні, комп’ютері або колонці.', '未找到设备。请在手机、电脑或音箱上打开 Spotify。'],
    chooseDevice: ['Choose a device to play on', 'Wähle ein Gerät für die Wiedergabe', 'Выбери устройство для воспроизведения', 'Escolha um dispositivo para reproduzir', 'Kies een apparaat om op af te spelen', 'Choisissez un appareil de lecture', 'Scegli un dispositivo di riproduzione', 'Elige un dispositivo para reproducir', 'Wybierz urządzenie do odtwarzania', 'Обери пристрій для відтворення', '选择播放设备'],
    notControllable: ['Cannot be controlled', 'Nicht steuerbar', 'Нельзя управлять', 'Não pode ser controlado', 'Niet te bedienen', 'Non contrôlable', 'Non controllabile', 'No se puede controlar', 'Nie można sterować', 'Не можна керувати', '无法控制'],
    notConnected: ['Not connected to Spotify', 'Nicht mit Spotify verbunden', 'Нет связи со Spotify', 'Sem ligação ao Spotify', 'Niet verbonden met Spotify', 'Non connecté à Spotify', 'Non connesso a Spotify', 'Sin conexión con Spotify', 'Brak połączenia ze Spotify', 'Немає зв’язку зі Spotify', '未连接到 Spotify'],
    needsAccess: ['For the library and likes, authorize the adapter again in its instance settings.', 'Für Bibliothek und Likes den Adapter in den Instanz-Einstellungen neu autorisieren.', 'Для медиатеки и лайков заново авторизуй адаптер в настройках экземпляра.', 'Para a biblioteca e os likes, autorize novamente o adaptador nas definições da instância.', 'Autoriseer de adapter opnieuw in de instantie-instellingen voor bibliotheek en likes.', "Pour la bibliothèque et les likes, autorisez à nouveau l'adaptateur dans les paramètres de l'instance.", "Per la libreria e i like, autorizza di nuovo l'adattatore nelle impostazioni dell'istanza.", 'Para la biblioteca y los me gusta, vuelve a autorizar el adaptador en los ajustes de la instancia.', 'Aby używać biblioteki i polubień, autoryzuj adapter ponownie w ustawieniach instancji.', 'Для медіатеки та вподобань повторно авторизуй адаптер у налаштуваннях екземпляра.', '要使用音乐库和点赞，请在实例设置中重新授权适配器。'],
    rateLimited: ['Too many requests to Spotify. Try again later.', 'Zu viele Anfragen an Spotify. Versuche es später noch einmal.', 'Слишком много запросов к Spotify. Попробуй позже.', 'Demasiados pedidos ao Spotify. Tente mais tarde.', 'Te veel verzoeken aan Spotify. Probeer het later opnieuw.', 'Trop de requêtes vers Spotify. Réessayez plus tard.', 'Troppe richieste a Spotify. Riprova più tardi.', 'Demasiadas solicitudes a Spotify. Inténtalo más tarde.', 'Zbyt wiele żądań do Spotify. Spróbuj później.', 'Забагато запитів до Spotify. Спробуй пізніше.', '对 Spotify 的请求过多，请稍后再试。'],
    failed: ['That did not work', 'Das hat nicht geklappt', 'Не получилось', 'Não funcionou', 'Dat is niet gelukt', "Cela n'a pas fonctionné", 'Non ha funzionato', 'No ha funcionado', 'Nie udało się', 'Не вдалося', '操作失败'],
    noAnswer: ['The adapter does not answer', 'Der Adapter antwortet nicht', 'Адаптер не отвечает', 'O adaptador não responde', 'De adapter antwoordt niet', "L'adaptateur ne répond pas", "L'adattatore non risponde", 'El adaptador no responde', 'Adapter nie odpowiada', 'Адаптер не відповідає', '适配器没有响应'],
    restrictedPlaylist: ['Spotify does not show the songs of this playlist, but you can play it.', 'Spotify zeigt die Songs dieser Playlist nicht, aber du kannst sie abspielen.', 'Spotify не показывает треки этого плейлиста, но его можно включить.', 'O Spotify não mostra as músicas desta playlist, mas pode reproduzi-la.', 'Spotify toont de nummers van deze afspeellijst niet, maar je kunt hem afspelen.', "Spotify n'affiche pas les titres de cette playlist, mais vous pouvez la lire.", 'Spotify non mostra i brani di questa playlist, ma puoi riprodurla.', 'Spotify no muestra las canciones de esta playlist, pero puedes reproducirla.', 'Spotify nie pokazuje utworów tej playlisty, ale możesz ją odtworzyć.', 'Spotify не показує треки цього плейлиста, але його можна увімкнути.', 'Spotify 不显示此歌单的歌曲，但你可以播放它。'],
    title: ['Title', 'Titel', 'Название', 'Título', 'Titel', 'Titre', 'Titolo', 'Título', 'Tytuł', 'Назва', '标题'],
    duration: ['Duration', 'Dauer', 'Длительность', 'Duração', 'Duur', 'Durée', 'Durata', 'Duración', 'Czas', 'Тривалість', '时长'],
    count_songs: ['{n} songs', '{n} Songs', 'Треков: {n}', '{n} músicas', '{n} nummers', '{n} titres', '{n} brani', '{n} canciones', 'Utwory: {n}', 'Треків: {n}', '{n} 首歌曲'],
    count_episodes: ['{n} episodes', '{n} Folgen', 'Выпусков: {n}', '{n} episódios', '{n} afleveringen', '{n} épisodes', '{n} episodi', '{n} episodios', 'Odcinki: {n}', 'Випусків: {n}', '{n} 集'],
    one_song: ['{n} song', '{n} Song', 'Треков: {n}', '{n} música', '{n} nummer', '{n} titre', '{n} brano', '{n} canción', 'Utwory: {n}', 'Треків: {n}', '{n} 首歌曲'],
    one_episode: ['{n} episode', '{n} Folge', 'Выпусков: {n}', '{n} episódio', '{n} aflevering', '{n} épisode', '{n} episodio', '{n} episodio', 'Odcinki: {n}', 'Випусків: {n}', '{n} 集'],
    type_track: ['Song', 'Song', 'Трек', 'Música', 'Nummer', 'Titre', 'Brano', 'Canción', 'Utwór', 'Трек', '歌曲'],
    type_album: ['Album', 'Album', 'Альбом', 'Álbum', 'Album', 'Album', 'Album', 'Álbum', 'Album', 'Альбом', '专辑'],
    type_artist: ['Artist', 'Künstler', 'Исполнитель', 'Artista', 'Artiest', 'Artiste', 'Artista', 'Artista', 'Wykonawca', 'Виконавець', '艺人'],
    type_playlist: ['Playlist', 'Playlist', 'Плейлист', 'Playlist', 'Afspeellijst', 'Playlist', 'Playlist', 'Playlist', 'Playlista', 'Плейлист', '歌单'],
    type_show: ['Podcast', 'Podcast', 'Подкаст', 'Podcast', 'Podcast', 'Podcast', 'Podcast', 'Pódcast', 'Podcast', 'Подкаст', '播客'],
    type_episode: ['Episode', 'Folge', 'Выпуск', 'Episódio', 'Aflevering', 'Épisode', 'Episodio', 'Episodio', 'Odcinek', 'Випуск', '单集'],
    type_audiobook: ['Audiobook', 'Hörbuch', 'Аудиокнига', 'Audiolivro', 'Audioboek', 'Livre audio', 'Audiolibro', 'Audiolibro', 'Audiobook', 'Аудіокнига', '有声书'],
} satisfies Record<string, string[]>;

export type WordKey = keyof typeof WORDS;

/** The word for exactly one of them */
const ONE: Partial<Record<WordKey, WordKey>> = { count_songs: 'one_song', count_episodes: 'one_episode' };

/**
 * A word in the language of the system
 *
 * @param lang language of ioBroker
 * @param key the word
 * @param n number for `{n}`
 */
export function getWord(lang: string, key: WordKey, n?: number): string {
    const words: string[] = WORDS[(n === 1 && ONE[key]) || key];
    const text = words[LANGUAGES.indexOf(lang)] || words[0];
    return n === undefined ? text : text.replace('{n}', n.toLocaleString(lang));
}
