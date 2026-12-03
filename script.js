(() => {
  'use strict';

  // ============================================================
  // 1. INTERNATIONALIZATION (UZ / EN / RU)
  // ============================================================
  const I18N = {
    uz: {
      brandSub: 'Liquid Glass Audio',
      navHome: 'Bosh sahifa',
      navExplore: 'Kashf etish',
      navLibrary: 'Kutubxona',
      navPlaylists: 'Playlistlar',
      addMusic: 'Musiqa qo‘shish',
      yourPlaylists: 'Playlistlaringiz',
      engineReady: 'HTML5 + IndexedDB',
      catalogNotice: '34+ mualliflik huquqidan xoli + shaxsiy MP3',
      searchPlaceholder: 'Qo‘shiq, ijrochi yoki janr qidirish... ( / )',
      heroTitle: 'Har bir ohangda Liquid Glass nafisligi',
      heroSubtitle: '34+ litsenziyasiz original treklar va shaxsiy MP3 kutubxonangiz — jonli vizualizator, ekvalayzer va aqlli navbat bilan.',
      playFeatured: 'Trendni boshlash',
      shuffleAll: 'Aralash tinglash',
      uploadTrack: 'MP3 yuklash',
      featuredNow: 'Tanlangan trek',
      trendingSection: 'Trend musiqalar',
      demoMetricsNote: 'Demo reyting ko‘rsatkichlari + sizning real tinglashlaringiz',
      tabPopular: 'Popular',
      tabTrending: 'Trending',
      tabNew: 'New',
      tabMostPlayed: 'Most Played',
      recentlyPlayed: 'Yaqinda tinglanganlar',
      seeAll: 'Barchasi',
      recommendedMusic: 'Sizga tavsiya etiladi',
      refresh: 'Yangilash',
      popularArtists: 'Mashhur ijrochilar',
      exploreArtists: 'Kashf etish',
      newReleases: 'Yangi relizlar',
      exploreTitle: 'Kashf etish va Janrlar',
      exploreSub: '15 ta yo‘nalish bo‘yicha qidirish, saralash va filtr',
      sortFeatured: 'Saralash: Tavsiya',
      sortMostPlayed: 'Eng ko‘p tinglangan',
      sortNewest: 'Eng yangi',
      sortTitle: 'Nomi (A-Z)',
      sortArtist: 'Ijrochi (A-Z)',
      sortDuration: 'Davomiyligi',
      artistTracksLabel: 'ijrochisining musiqalari',
      clearFilter: 'Tozalash',
      trendingSpotlight: 'Trendlar vitrinasi',
      catalogResults: 'Musiqa katalogi',
      playAll: 'Hammasini ijro etish',
      libraryTitle: 'Mening kutubxonam',
      librarySub: 'Sevimlilar, yuklangan MP3lar, yaqinda tinglanganlar va playlistlar',
      libAllSongs: 'Barcha qo‘shiqlar',
      libFavorites: 'Sevimlilar',
      libRecent: 'Yaqinda tinglangan',
      libUploaded: 'Yuklanganlar',
      playlistsTitle: 'Playlistlar',
      playlistsSub: 'O‘z kolleksiyalaringizni yarating, tahrirlang va boshqaring',
      newPlaylist: 'Yangi playlist',
      nowPlaying: 'Hozir ijro etilmoqda',
      upNext: 'Navbatdagi qo‘shiqlar',
      clearQueue: 'Tozalash',
      queueTitle: 'Ijro navbati',
      uploadModalTitle: 'Yangi musiqa qo‘shish',
      chooseCover: 'Muqova rasmi',
      audioFileLabel: 'Audio fayl (MP3, WAV, OGG, M4A) *',
      indexedDbNote: 'Fayl brauzeringizdagi IndexedDB xotirasida xavfsiz saqlanadi.',
      songTitleLabel: 'Qo‘shiq nomi *',
      artistNameLabel: 'Ijrochi nomi *',
      genreLabel: 'Janr *',
      addToPlaylistOptional: 'Playlistga qo‘shish (ixtiyoriy)',
      cancel: 'Bekor qilish',
      saveTrack: 'Saqlash va qo‘shish',
      playlistNameLabel: 'Playlist nomi *',
      playlistDescLabel: 'Tavsif (ixtiyoriy)',
      save: 'Saqlash',
      equalizerTitle: '5-Band Audio Ekvalayzer',
      eqNote: 'Real Web Audio API BiquadFilterNode orqali jonli ovozni sozlaydi.',
      shortcutsTitle: 'Klaviatura yorliqlari',
      scPlayPause: 'Ijro / Pauza',
      scNext: 'Keyingi qo‘shiq',
      scPrev: 'Oldingi qo‘shiq',
      scSeek: 'Oldinga / Orqaga 5s',
      scVolume: 'Ovoz balandligi',
      scMute: 'Ovozni o‘chirish',
      scShuffle: 'Aralash (Shuffle)',
      scRepeat: 'Takrorlash (Repeat)',
      scLike: 'Sevimlilarga qo‘shish',
      scFullscreen: 'To‘liq ekran pleyer',
      scSearch: 'Qidiruvga o‘tish',
      greetingMorning: 'Xayrli tong',
      greetingDay: 'Xayrli kun',
      greetingEvening: 'Xayrli kech',
      songsCount: 'ta qo‘shiq',
      emptyRecent: 'Hali qo‘shiq tinglanmagan. Istalgan trekni bosing!',
      emptyFavorites: 'Sevimli qo‘shiqlar ro‘yxati bo‘sh. Yurakcha tugmasini bosing.',
      emptyUploaded: 'Hali shaxsiy MP3 yuklanmagan. "Musiqa qo‘shish" orqali yuklang.',
      emptySearch: 'So‘rov bo‘yicha qo‘shiq topilmadi.',
      emptyQueue: 'Navbat bo‘sh. Qo‘shiqlarni "+ Navbatga" tugmasi bilan qo‘shing.',
      addSongsToPl: 'Qo‘shiqlar qo‘shish',
      renamePl: 'Nomini o‘zgartirish',
      deletePl: 'O‘chirish',
      backToPlaylists: 'Barcha playlistlar',
      toastAudioError: 'Audio faylni yuklab yoki ijro etib bo‘lmadi. Manba mavjudligini tekshiring.',
      toastAddedQueue: 'Navbatga qo‘shildi',
      toastFavAdd: 'Sevimlilarga qo‘shildi',
      toastFavRemove: 'Sevimlilardan olib tashlandi',
      toastTrackSaved: 'Yangi musiqa IndexedDB ga saqlandi!',
      toastTrackDeleted: 'Yuklangan musiqa o‘chirildi',
      toastPlCreated: 'Playlist yaratildi',
      toastPlRenamed: 'Playlist nomi yangilandi',
      toastPlDeleted: 'Playlist o‘chirildi',
      toastAddedToPl: 'Playlistga qo‘shildi',
      toastRemovedFromPl: 'Playlistdan olib tashlandi',
      toastShuffleOn: 'Aralash ijro yoqildi',
      toastShuffleOff: 'Aralash ijro o‘chirildi',
      toastRepeatOff: 'Takrorlash o‘chirildi',
      toastRepeatAll: 'Barchasini takrorlash yoqildi',
      toastRepeatOne: 'Bitta qo‘shiqni takrorlash yoqildi',
      confirmDeletePl: 'Haqiqatan ham bu playlistni o‘chirmoqchimisiz?',
      allGenres: 'Barchasi',
      pickPlaylistTitle: 'Playlist tanlang',
      createPlaylistTitle: 'Yangi playlist',
      editPlaylistTitle: 'Playlistni tahrirlash',
      playsLabel: 'tinglash',
      demoTag: 'Demo'
    },
    en: {
      brandSub: 'Liquid Glass Audio',
      navHome: 'Home',
      navExplore: 'Explore',
      navLibrary: 'Library',
      navPlaylists: 'Playlists',
      addMusic: 'Add Music',
      yourPlaylists: 'Your Playlists',
      engineReady: 'HTML5 + IndexedDB',
      catalogNotice: '34+ royalty-free tracks + your MP3s',
      searchPlaceholder: 'Search songs, artists, or genres... ( / )',
      heroTitle: 'Liquid Glass Precision in Every Beat',
      heroSubtitle: '34+ original royalty-free tracks and your personal MP3 library — with live visualizer, equalizer, and smart queue.',
      playFeatured: 'Play Trending',
      shuffleAll: 'Shuffle Mix',
      uploadTrack: 'Upload MP3',
      featuredNow: 'Featured Track',
      trendingSection: 'Trending Music',
      demoMetricsNote: 'Demo catalog metrics + your real playback counts',
      tabPopular: 'Popular',
      tabTrending: 'Trending',
      tabNew: 'New',
      tabMostPlayed: 'Most Played',
      recentlyPlayed: 'Recently Played',
      seeAll: 'See All',
      recommendedMusic: 'Recommended For You',
      refresh: 'Refresh',
      popularArtists: 'Popular Artists',
      exploreArtists: 'Explore',
      newReleases: 'New Releases',
      exploreTitle: 'Explore & Genres',
      exploreSub: 'Search, filter, and sort across 15 music styles',
      sortFeatured: 'Sort: Featured',
      sortMostPlayed: 'Most Played',
      sortNewest: 'Newest',
      sortTitle: 'Title (A-Z)',
      sortArtist: 'Artist (A-Z)',
      sortDuration: 'Duration',
      artistTracksLabel: 'tracks by artist',
      clearFilter: 'Clear',
      trendingSpotlight: 'Trending Spotlight',
      catalogResults: 'Music Catalog',
      playAll: 'Play All',
      libraryTitle: 'My Library',
      librarySub: 'Favorites, uploaded MP3s, recently played, and playlists',
      libAllSongs: 'All Songs',
      libFavorites: 'Favorites',
      libRecent: 'Recently Played',
      libUploaded: 'Uploaded',
      playlistsTitle: 'Playlists',
      playlistsSub: 'Create, rename, and organize your music collections',
      newPlaylist: 'New Playlist',
      nowPlaying: 'Now Playing',
      upNext: 'Up Next',
      clearQueue: 'Clear',
      queueTitle: 'Music Queue',
      uploadModalTitle: 'Add New Music',
      chooseCover: 'Choose Cover',
      audioFileLabel: 'Audio file (MP3, WAV, OGG, M4A) *',
      indexedDbNote: 'Saved persistently in your browser IndexedDB storage.',
      songTitleLabel: 'Song Title *',
      artistNameLabel: 'Artist Name *',
      genreLabel: 'Genre *',
      addToPlaylistOptional: 'Add to Playlist (optional)',
      cancel: 'Cancel',
      saveTrack: 'Save & Add',
      playlistNameLabel: 'Playlist Name *',
      playlistDescLabel: 'Description (optional)',
      save: 'Save',
      equalizerTitle: '5-Band Audio Equalizer',
      eqNote: 'Real-time Web Audio API BiquadFilterNode shaping.',
      shortcutsTitle: 'Keyboard Shortcuts',
      scPlayPause: 'Play / Pause',
      scNext: 'Next Song',
      scPrev: 'Previous Song',
      scSeek: 'Seek ±5s',
      scVolume: 'Volume Up / Down',
      scMute: 'Mute / Unmute',
      scShuffle: 'Toggle Shuffle',
      scRepeat: 'Cycle Repeat',
      scLike: 'Toggle Favorite',
      scFullscreen: 'Fullscreen Player',
      scSearch: 'Focus Search',
      greetingMorning: 'Good Morning',
      greetingDay: 'Good Afternoon',
      greetingEvening: 'Good Evening',
      songsCount: 'songs',
      emptyRecent: 'No recently played songs yet. Hit play on any track!',
      emptyFavorites: 'No favorite tracks yet. Click the heart icon on any song.',
      emptyUploaded: 'No uploaded tracks yet. Click "Add Music" to upload MP3 files.',
      emptySearch: 'No tracks matched your search or filter.',
      emptyQueue: 'Queue is empty. Add songs using the "+ Queue" button.',
      addSongsToPl: 'Add Songs',
      renamePl: 'Rename',
      deletePl: 'Delete',
      backToPlaylists: 'All Playlists',
      toastAudioError: 'Unable to load or play this audio source. Please verify the file.',
      toastAddedQueue: 'Added to queue',
      toastFavAdd: 'Added to Favorites',
      toastFavRemove: 'Removed from Favorites',
      toastTrackSaved: 'Track saved to IndexedDB!',
      toastTrackDeleted: 'Uploaded track deleted',
      toastPlCreated: 'Playlist created',
      toastPlRenamed: 'Playlist renamed',
      toastPlDeleted: 'Playlist deleted',
      toastAddedToPl: 'Added to playlist',
      toastRemovedFromPl: 'Removed from playlist',
      toastShuffleOn: 'Shuffle enabled',
      toastShuffleOff: 'Shuffle disabled',
      toastRepeatOff: 'Repeat off',
      toastRepeatAll: 'Repeat all enabled',
      toastRepeatOne: 'Repeat one enabled',
      confirmDeletePl: 'Are you sure you want to delete this playlist?',
      allGenres: 'All',
      pickPlaylistTitle: 'Choose Playlist',
      createPlaylistTitle: 'New Playlist',
      editPlaylistTitle: 'Rename Playlist',
      playsLabel: 'plays',
      demoTag: 'Demo'
    },
    ru: {
      brandSub: 'Liquid Glass Audio',
      navHome: 'Главная',
      navExplore: 'Обзор',
      navLibrary: 'Медиатека',
      navPlaylists: 'Плейлисты',
      addMusic: 'Добавить трек',
      yourPlaylists: 'Ваши плейлисты',
      engineReady: 'HTML5 + IndexedDB',
      catalogNotice: '34+ трека без лицензии + ваши MP3',
      searchPlaceholder: 'Поиск трека, артиста или жанра... ( / )',
      heroTitle: 'Эстетика Liquid Glass в каждом бите',
      heroSubtitle: '34+ оригинальных трека без авторских ограничений и ваша личная MP3-коллекция с визуализатором и эквалайзером.',
      playFeatured: 'Запустить тренд',
      shuffleAll: 'Случайный микс',
      uploadTrack: 'Загрузить MP3',
      featuredNow: 'Выбор редакции',
      trendingSection: 'Тренды музыки',
      demoMetricsNote: 'Демо-метрики каталога + ваши реальные прослушивания',
      tabPopular: 'Popular',
      tabTrending: 'Trending',
      tabNew: 'New',
      tabMostPlayed: 'Most Played',
      recentlyPlayed: 'Недавно прослушанные',
      seeAll: 'Все',
      recommendedMusic: 'Рекомендуем вам',
      refresh: 'Обновить',
      popularArtists: 'Популярные артисты',
      exploreArtists: 'Обзор',
      newReleases: 'Новые релизы',
      exploreTitle: 'Обзор и Жанры',
      exploreSub: 'Поиск, фильтрация и сортировка по 15 направлениям',
      sortFeatured: 'Сортировка: По умолчанию',
      sortMostPlayed: 'Популярные',
      sortNewest: 'Сначала новые',
      sortTitle: 'Название (A-Z)',
      sortArtist: 'Артист (A-Z)',
      sortDuration: 'Длительность',
      artistTracksLabel: 'треки артиста',
      clearFilter: 'Сбросить',
      trendingSpotlight: 'Витрина трендов',
      catalogResults: 'Каталог музыки',
      playAll: 'Играть всё',
      libraryTitle: 'Моя медиатека',
      librarySub: 'Избранное, загруженные MP3, недавние и плейлисты',
      libAllSongs: 'Все треки',
      libFavorites: 'Избранное',
      libRecent: 'Недавние',
      libUploaded: 'Загруженные',
      playlistsTitle: 'Плейлисты',
      playlistsSub: 'Создавайте, переименовывайте и управляйте подборками',
      newPlaylist: 'Новый плейлист',
      nowPlaying: 'Сейчас играет',
      upNext: 'Далее в очереди',
      clearQueue: 'Очистить',
      queueTitle: 'Очередь воспроизведения',
      uploadModalTitle: 'Добавить новую музыку',
      chooseCover: 'Обложка',
      audioFileLabel: 'Аудиофайл (MP3, WAV, OGG, M4A) *',
      indexedDbNote: 'Надёжно сохраняется в IndexedDB вашего браузера.',
      songTitleLabel: 'Название трека *',
      artistNameLabel: 'Исполнитель *',
      genreLabel: 'Жанр *',
      addToPlaylistOptional: 'Добавить в плейлист (необязательно)',
      cancel: 'Отмена',
      saveTrack: 'Сохранить и добавить',
      playlistNameLabel: 'Название плейлиста *',
      playlistDescLabel: 'Описание (необязательно)',
      save: 'Сохранить',
      equalizerTitle: '5-полосный эквалайзер',
      eqNote: 'Реальная обработка звука через Web Audio API BiquadFilterNode.',
      shortcutsTitle: 'Горячие клавиши',
      scPlayPause: 'Пауза / Воспроизведение',
      scNext: 'Следующий трек',
      scPrev: 'Предыдущий трек',
      scSeek: 'Перемотка ±5с',
      scVolume: 'Громкость',
      scMute: 'Отключить звук',
      scShuffle: 'Перемешать',
      scRepeat: 'Повтор',
      scLike: 'В избранное',
      scFullscreen: 'Полноэкранный плеер',
      scSearch: 'Фокус на поиск',
      greetingMorning: 'Доброе утро',
      greetingDay: 'Добрый день',
      greetingEvening: 'Добрый вечер',
      songsCount: 'треков',
      emptyRecent: 'Вы ещё не слушали треки. Нажмите Play на любом!',
      emptyFavorites: 'В избранном пока пусто. Нажмите на сердце.',
      emptyUploaded: 'Нет загруженных треков. Нажмите «Добавить трек».',
      emptySearch: 'По вашему запросу ничего не найдено.',
      emptyQueue: 'Очередь пуста. Добавьте треки кнопкой «+ В очередь».',
      addSongsToPl: 'Добавить треки',
      renamePl: 'Переименовать',
      deletePl: 'Удалить',
      backToPlaylists: 'Все плейлисты',
      toastAudioError: 'Не удалось загрузить или воспроизвести аудиофайл.',
      toastAddedQueue: 'Добавлено в очередь',
      toastFavAdd: 'Добавлено в избранное',
      toastFavRemove: 'Удалено из избранного',
      toastTrackSaved: 'Трек сохранён в IndexedDB!',
      toastTrackDeleted: 'Загруженный трек удалён',
      toastPlCreated: 'Плейлист создан',
      toastPlRenamed: 'Плейлист переименован',
      toastPlDeleted: 'Плейлист удалён',
      toastAddedToPl: 'Добавлено в плейлист',
      toastRemovedFromPl: 'Удалено из плейлиста',
      toastShuffleOn: 'Перемешивание включено',
      toastShuffleOff: 'Перемешивание выключено',
      toastRepeatOff: 'Повтор выключен',
      toastRepeatAll: 'Повтор всех включён',
      toastRepeatOne: 'Повтор одного трека включён',
      confirmDeletePl: 'Вы уверены, что хотите удалить этот плейлист?',
      allGenres: 'Все',
      pickPlaylistTitle: 'Выберите плейлист',
      createPlaylistTitle: 'Новый плейлист',
      editPlaylistTitle: 'Изменить плейлист',
      playsLabel: 'прослушиваний',
      demoTag: 'Демо'
    }
  };

  const GENRES = [
    'All',
    'Trending',
    'English Hits',
    'Uzbek Hits',
    'Russian Hits',
    'Turkish Hits',
    'Pop',
    'Hip-Hop',
    'Rap',
    'R&B',
    'Electronic',
    'Phonk',
    'Lo-Fi',
    'Romantic',
    'Relax',
    'Workout'
  ];

  const EQ_BANDS = [
    { freq: 60, label: '60Hz', type: 'lowshelf' },
    { freq: 230, label: '230Hz', type: 'peaking' },
    { freq: 910, label: '910Hz', type: 'peaking' },
    { freq: 3600, label: '3.6kHz', type: 'peaking' },
    { freq: 14000, label: '14kHz', type: 'highshelf' }
  ];

  const EQ_PRESETS = {
    flat: [0, 0, 0, 0, 0],
    bass: [6, 4, 0, -1, 1],
    electronic: [5, 2, -2, 3, 5],
    vocal: [-2, 0, 4, 4, 1],
    lofi: [3, 2, -1, -4, -5]
  };

  const STORAGE_KEY = 'ultra_music_state_v1';
  const IDB_NAME = 'UltraMusicDB';
  const IDB_STORE = 'uploadedTracks';

  // ============================================================
  // 2. APPLICATION STATE
  // ============================================================
  const state = {
    tracks: Array.isArray(window.ULTRA_CATALOG) ? [...window.ULTRA_CATALOG] : [],
    currentTrackId: null,
    isPlaying: false,
    isSeeking: false,
    activeContextIds: [],
    queue: [],
    history: [],
    favorites: [],
    playlists: [],
    recentlyPlayed: [],
    playCounts: {},
    view: 'home',
    homeTrendTab: 'popular',
    exploreTrendTab: 'trending',
    libraryTab: 'all',
    exploreGenre: 'All',
    exploreSort: 'featured',
    exploreViewMode: 'grid',
    searchQuery: '',
    artistFilter: null,
    activePlaylistId: null,
    recommendSeed: 1,
    shuffle: false,
    repeat: 'off', // 'off' | 'all' | 'one'
    volume: 0.8,
    muted: false,
    theme: 'dark',
    lang: 'uz',
    eqGains: [0, 0, 0, 0, 0],
    eqPreset: 'flat',
    objectUrls: []
  };

  // Web Audio API references
  let audioCtx = null;
  let audioSource = null;
  let analyser = null;
  let eqFilters = [];
  let freqData = null;

  // ============================================================
  // 3. DOM REFERENCES
  // ============================================================
  const audio = document.getElementById('audioElement');
  const els = {
    html: document.documentElement,
    mainContent: document.getElementById('mainContent'),
    globalSearch: document.getElementById('globalSearchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    langBadge: document.getElementById('currentLangBadge'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIcon: document.getElementById('themeIcon'),
    sidebarPlaylistList: document.getElementById('sidebarPlaylistList'),
    heroGreeting: document.getElementById('heroGreeting'),
    heroFeaturedCover: document.getElementById('heroFeaturedCover'),
    heroFeaturedTitle: document.getElementById('heroFeaturedTitle'),
    heroFeaturedArtist: document.getElementById('heroFeaturedArtist'),
    heroFeaturedMeta: document.getElementById('heroFeaturedMeta'),
    heroFeaturedPlayBtn: document.getElementById('heroFeaturedPlayBtn'),
    heroWaveCanvas: document.getElementById('heroWaveCanvas'),
    homeTrendingGrid: document.getElementById('homeTrendingGrid'),
    homeRecentGrid: document.getElementById('homeRecentGrid'),
    homeRecommendedGrid: document.getElementById('homeRecommendedGrid'),
    homeArtistsGrid: document.getElementById('homeArtistsGrid'),
    homeNewReleasesGrid: document.getElementById('homeNewReleasesGrid'),
    genreChipsContainer: document.getElementById('genreChipsContainer'),
    exploreSortSelect: document.getElementById('exploreSortSelect'),
    exploreTrendingRow: document.getElementById('exploreTrendingRow'),
    exploreArtistsGrid: document.getElementById('exploreArtistsGrid'),
    exploreResultsContainer: document.getElementById('exploreResultsContainer'),
    exploreCountBadge: document.getElementById('exploreCountBadge'),
    artistFilterBanner: document.getElementById('artistFilterBanner'),
    artistFilterName: document.getElementById('artistFilterName'),
    libraryContent: document.getElementById('libraryContent'),
    playlistsGridContainer: document.getElementById('playlistsGridContainer'),
    playlistDetailContainer: document.getElementById('playlistDetailContainer'),
    playerCover: document.getElementById('playerCover'),
    playerEqBadge: document.getElementById('playerEqBadge'),
    playerTitle: document.getElementById('playerTitle'),
    playerArtist: document.getElementById('playerArtist'),
    playerLikeBtn: document.getElementById('playerLikeBtn'),
    playPauseBtn: document.getElementById('playPauseBtn'),
    playPauseIcon: document.getElementById('playPauseIcon'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    repeatBtn: document.getElementById('repeatBtn'),
    repeatOneBadge: document.getElementById('repeatOneBadge'),
    seekBar: document.getElementById('seekBar'),
    currentTime: document.getElementById('currentTime'),
    totalTime: document.getElementById('totalTime'),
    mobileProgressFill: document.getElementById('mobileProgressFill'),
    muteBtn: document.getElementById('muteBtn'),
    volumeIcon: document.getElementById('volumeIcon'),
    volumeBar: document.getElementById('volumeBar'),
    miniVisualizer: document.getElementById('miniVisualizer'),
    queueDrawer: document.getElementById('queueDrawer'),
    queueCountBadge: document.getElementById('queueCountBadge'),
    queueNowPlaying: document.getElementById('queueNowPlaying'),
    queueList: document.getElementById('queueList'),
    fullscreenPlayer: document.getElementById('fullscreenPlayer'),
    fsCover: document.getElementById('fsCover'),
    fsTitle: document.getElementById('fsTitle'),
    fsArtist: document.getElementById('fsArtist'),
    fsTags: document.getElementById('fsTags'),
    fsContextLabel: document.getElementById('fsContextLabel'),
    fsVisualizerCanvas: document.getElementById('fsVisualizerCanvas'),
    fsQueueList: document.getElementById('fsQueueList'),
    fsSeekBar: document.getElementById('fsSeekBar'),
    fsCurrentTime: document.getElementById('fsCurrentTime'),
    fsTotalTime: document.getElementById('fsTotalTime'),
    fsPlayPauseIcon: document.getElementById('fsPlayPauseIcon'),
    fsLikeBtn: document.getElementById('fsLikeBtn'),
    fsShuffleBtn: document.getElementById('fsShuffleBtn'),
    fsRepeatBtn: document.getElementById('fsRepeatBtn'),
    fsRepeatOneBadge: document.getElementById('fsRepeatOneBadge'),
    fsVolumeBar: document.getElementById('fsVolumeBar'),
    fsVolumeIcon: document.getElementById('fsVolumeIcon'),
    uploadGenreSelect: document.getElementById('uploadGenreSelect'),
    uploadPlaylistSelect: document.getElementById('uploadPlaylistSelect'),
    uploadCoverPreview: document.getElementById('uploadCoverPreview'),
    eqSlidersContainer: document.getElementById('eqSlidersContainer'),
    toastContainer: document.getElementById('toastContainer')
  };

  // Bootstrap Modals
  let uploadModal, playlistModal, playlistPickerModal, eqModal, shortcutsModal;

  // ============================================================
  // 4. HELPERS & STORAGE
  // ============================================================
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function formatPlays(num) {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return String(num);
  }

  function getTrackPlays(track) {
    return (track.demoPlays || 0) + (state.playCounts[track.id] || 0);
  }

  function getTrackById(id) {
    return state.tracks.find(tr => tr.id === id) || null;
  }

  function showToast(message, type = 'info') {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const iconMap = {
      info: 'bi-info-circle-fill text-info',
      success: 'bi-check-circle-fill text-success',
      warning: 'bi-exclamation-triangle-fill text-warning',
      danger: 'bi-x-octagon-fill text-danger'
    };
    const div = document.createElement('div');
    div.id = id;
    div.className = 'toast glass-toast show mb-2';
    div.setAttribute('role', 'alert');
    div.innerHTML = `
      <div class="toast-body d-flex align-items-center justify-content-between gap-2">
        <div class="d-flex align-items-center gap-2">
          <i class="bi ${iconMap[type] || iconMap.info}"></i>
          <span class="small fw-medium">${escapeHtml(message)}</span>
        </div>
        <button type="button" class="btn-close btn-close-white btn-sm" aria-label="Close"></button>
      </div>
    `;
    div.querySelector('.btn-close').addEventListener('click', () => div.remove());
    els.toastContainer.appendChild(div);
    setTimeout(() => {
      if (div.parentNode) div.remove();
    }, 3600);
  }

  function setRangeProgress(input, pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    input.style.setProperty('--range-pct', `${clamped}%`);
  }

  function saveState() {
    try {
      const payload = {
        favorites: state.favorites,
        playlists: state.playlists,
        recentlyPlayed: state.recentlyPlayed,
        playCounts: state.playCounts,
        theme: state.theme,
        lang: state.lang,
        volume: state.volume,
        muted: state.muted,
        shuffle: state.shuffle,
        repeat: state.repeat,
        lastTrackId: state.currentTrackId,
        eqGains: state.eqGains,
        eqPreset: state.eqPreset
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn('LocalStorage save failed:', err);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        // Starter curated playlist so Playlists tab is immediately rich
        state.playlists = [
          {
            id: 'pl-starter-1',
            name: 'Silk Road & Night Drive',
            description: 'Uzbek, Phonk & Electronic favorites',
            trackIds: ['trk-01', 'trk-05', 'trk-13', 'trk-17', 'trk-29'],
            createdAt: Date.now()
          }
        ];
        return;
      }
      const data = JSON.parse(raw);
      if (Array.isArray(data.favorites)) state.favorites = data.favorites;
      if (Array.isArray(data.playlists)) state.playlists = data.playlists;
      if (Array.isArray(data.recentlyPlayed)) state.recentlyPlayed = data.recentlyPlayed;
      if (data.playCounts && typeof data.playCounts === 'object') state.playCounts = data.playCounts;
      if (data.theme === 'light' || data.theme === 'dark') state.theme = data.theme;
      if (I18N[data.lang]) state.lang = data.lang;
      if (typeof data.volume === 'number') state.volume = Math.max(0, Math.min(1, data.volume));
      if (typeof data.muted === 'boolean') state.muted = data.muted;
      if (typeof data.shuffle === 'boolean') state.shuffle = data.shuffle;
      if (['off', 'all', 'one'].includes(data.repeat)) state.repeat = data.repeat;
      if (typeof data.lastTrackId === 'string') state.currentTrackId = data.lastTrackId;
      if (Array.isArray(data.eqGains) && data.eqGains.length === 5) state.eqGains = data.eqGains;
      if (typeof data.eqPreset === 'string') state.eqPreset = data.eqPreset;
    } catch (err) {
      console.warn('LocalStorage load failed:', err);
    }
  }

  // ============================================================
  // 5. INDEXEDDB FOR USER-UPLOADED TRACKS
  // ============================================================
  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB not supported'));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveUploadedTrackToDB(record) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function deleteUploadedTrackFromDB(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function loadUploadedTracksFromDB() {
    try {
      const db = await openDB();
      const records = await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });

      const uploaded = records.map(rec => {
        const audioUrl = URL.createObjectURL(rec.audioBlob);
        state.objectUrls.push(audioUrl);
        let coverUrl = 'assets/covers/cover-05.svg';
        if (rec.coverBlob) {
          coverUrl = URL.createObjectURL(rec.coverBlob);
          state.objectUrls.push(coverUrl);
        }
        return {
          id: rec.id,
          title: rec.title,
          artist: rec.artist,
          album: 'User Upload',
          genre: rec.genre,
          tags: [rec.genre, 'Uploaded'],
          bpm: 120,
          duration: rec.duration || 0,
          src: audioUrl,
          cover: coverUrl,
          accent: '#4facfe',
          accentSecondary: '#a855f7',
          isTrending: false,
          isPopular: false,
          isNew: true,
          demoPlays: 0,
          releaseDate: new Date(rec.createdAt || Date.now()).toISOString().slice(0, 10),
          sourceType: 'uploaded'
        };
      });

      if (uploaded.length) {
        state.tracks = [...uploaded, ...state.tracks];
      }
    } catch (err) {
      console.warn('IndexedDB unavailable or empty:', err);
    }
  }

  // ============================================================
  // 6. WEB AUDIO API (EQUALIZER + VISUALIZER)
  // ============================================================
  function ensureAudioGraph() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      audioCtx = new AudioContextClass();
      audioSource = audioCtx.createMediaElementSource(audio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.82;
      freqData = new Uint8Array(analyser.frequencyBinCount);

      eqFilters = EQ_BANDS.map((band, idx) => {
        const filter = audioCtx.createBiquadFilter();
        filter.type = band.type;
        filter.frequency.value = band.freq;
        filter.Q.value = 1.0;
        filter.gain.value = state.eqGains[idx] || 0;
        return filter;
      });

      let node = audioSource;
      eqFilters.forEach(f => {
        node.connect(f);
        node = f;
      });
      node.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch (err) {
      console.warn('Web Audio API init skipped:', err);
    }
  }

  function applyEqGains() {
    eqFilters.forEach((f, idx) => {
      f.gain.value = state.eqGains[idx] || 0;
    });
  }

  // Visualizer Render Loop
  let idlePhase = 0;
  function renderVisualizers() {
    idlePhase += 0.04;
    let bins = null;
    if (analyser && freqData && state.isPlaying) {
      analyser.getByteFrequencyData(freqData);
      bins = freqData;
    }

    const accent1 = getComputedStyle(document.documentElement).getPropertyValue('--accent-1').trim() || '#4facfe';
    const accent2 = getComputedStyle(document.documentElement).getPropertyValue('--accent-2').trim() || '#a855f7';

    // 1) Mini player visualizer
    if (els.miniVisualizer) {
      const ctx = els.miniVisualizer.getContext('2d');
      const w = els.miniVisualizer.width;
      const h = els.miniVisualizer.height;
      ctx.clearRect(0, 0, w, h);
      const count = 12;
      const barW = 3;
      const gap = (w - count * barW) / (count - 1);
      for (let i = 0; i < count; i++) {
        const val = bins
          ? bins[i * 2] / 255
          : (state.isPlaying ? 0.35 + 0.35 * Math.abs(Math.sin(idlePhase + i * 0.5)) : 0.14);
        const bh = Math.max(3, val * (h - 2));
        ctx.fillStyle = i % 2 === 0 ? accent1 : accent2;
        ctx.beginPath();
        ctx.roundRect(i * (barW + gap), h - bh, barW, bh, 2);
        ctx.fill();
      }
    }

    // 2) Hero wave canvas
    if (els.heroWaveCanvas && state.view === 'home') {
      const canvas = els.heroWaveCanvas;
      const w = canvas.clientWidth || 300;
      if (canvas.width !== w) canvas.width = w;
      const h = canvas.height;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, w, h);
      const bars = Math.max(24, Math.floor(w / 9));
      const step = w / bars;
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, accent1);
      grad.addColorStop(1, accent2);
      ctx.fillStyle = grad;
      for (let i = 0; i < bars; i++) {
        const val = bins
          ? bins[i % bins.length] / 255
          : 0.25 + 0.22 * Math.sin(idlePhase * 0.9 + i * 0.35);
        const bh = Math.max(4, val * (h - 10));
        ctx.beginPath();
        ctx.roundRect(i * step + 2, (h - bh) / 2, Math.max(3, step - 4), bh, 3);
        ctx.fill();
      }
    }

    // 3) Fullscreen visualizer
    if (els.fullscreenPlayer.classList.contains('open') && els.fsVisualizerCanvas) {
      const canvas = els.fsVisualizerCanvas;
      const w = canvas.width;
      const h = canvas.height;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, w, h);
      const bars = 40;
      const step = w / bars;
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, accent1);
      grad.addColorStop(1, accent2);
      ctx.fillStyle = grad;
      for (let i = 0; i < bars; i++) {
        const val = bins
          ? bins[i % bins.length] / 255
          : (state.isPlaying ? 0.3 + 0.3 * Math.sin(idlePhase + i * 0.3) : 0.12 + 0.06 * Math.sin(idlePhase * 0.5 + i));
        const bh = Math.max(5, val * (h - 14));
        ctx.beginPath();
        ctx.roundRect(i * step + 2, h - bh - 6, Math.max(4, step - 5), bh, 4);
        ctx.fill();
      }
    }

    requestAnimationFrame(renderVisualizers);
  }

  // ============================================================
  // 7. AUDIO PLAYBACK ENGINE
  // ============================================================
  function applyDynamicBackground(track) {
    if (!track) return;
    document.documentElement.style.setProperty('--accent-1', track.accent || '#4facfe');
    document.documentElement.style.setProperty('--accent-2', track.accentSecondary || '#a855f7');
  }

  function updateMediaSession(track) {
    if ('mediaSession' in navigator && track) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: track.album || track.genre
      });
    }
  }

  function recordPlayback(trackId) {
    state.recentlyPlayed = [trackId, ...state.recentlyPlayed.filter(id => id !== trackId)].slice(0, 30);
    state.playCounts[trackId] = (state.playCounts[trackId] || 0) + 1;
    saveState();
  }

  function loadTrack(trackId, autoPlay = false, contextIds = null, pushHistory = true) {
    const track = getTrackById(trackId);
    if (!track) {
      showToast(t('toastAudioError'), 'danger');
      return;
    }

    if (contextIds && Array.isArray(contextIds) && contextIds.length) {
      state.activeContextIds = [...contextIds];
    } else if (!state.activeContextIds.length) {
      state.activeContextIds = state.tracks.map(tr => tr.id);
    }

    if (pushHistory && state.currentTrackId && state.currentTrackId !== trackId) {
      state.history.push(state.currentTrackId);
      if (state.history.length > 50) state.history.shift();
    }

    state.currentTrackId = trackId;
    audio.src = track.src;
    audio.volume = state.muted ? 0 : state.volume;
    applyDynamicBackground(track);
    updateMediaSession(track);
    updatePlayerUI();
    saveState();

    if (autoPlay) {
      playCurrent();
    }
  }

  async function playCurrent() {
    if (!state.currentTrackId) {
      const fallback = state.tracks[0];
      if (!fallback) return;
      loadTrack(fallback.id, true, state.tracks.map(tr => tr.id), false);
      return;
    }

    ensureAudioGraph();
    try {
      await audio.play();
      state.isPlaying = true;
      recordPlayback(state.currentTrackId);
      updatePlayerUI();
      renderHomeRecent();
      if (state.view === 'library' && state.libraryTab === 'recent') {
        renderLibrary();
      }
    } catch (err) {
      if (err && err.name !== 'AbortError') {
        console.warn('Playback error:', err);
        state.isPlaying = false;
        updatePlayerUI();
        showToast(t('toastAudioError'), 'danger');
      }
    }
  }

  function pauseCurrent() {
    audio.pause();
    state.isPlaying = false;
    updatePlayerUI();
  }

  function togglePlayPause() {
    if (state.isPlaying) {
      pauseCurrent();
    } else {
      playCurrent();
    }
  }

  function getActiveListIds() {
    if (state.activeContextIds.length) {
      return state.activeContextIds.filter(id => Boolean(getTrackById(id)));
    }
    return state.tracks.map(tr => tr.id);
  }

  function nextTrack(fromEnded = false) {
    // Repeat one when ended naturally
    if (fromEnded && state.repeat === 'one' && state.currentTrackId) {
      audio.currentTime = 0;
      playCurrent();
      return;
    }

    // Check explicit Queue first
    if (state.queue.length > 0) {
      const nextId = state.queue.shift();
      renderQueue();
      loadTrack(nextId, true, null, true);
      return;
    }

    const list = getActiveListIds();
    if (!list.length) return;

    if (state.shuffle) {
      const candidates = list.length > 1 ? list.filter(id => id !== state.currentTrackId) : list;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      loadTrack(pick, true, list, true);
      return;
    }

    const idx = list.indexOf(state.currentTrackId);
    if (idx === -1) {
      loadTrack(list[0], true, list, true);
      return;
    }
    if (idx + 1 < list.length) {
      loadTrack(list[idx + 1], true, list, true);
    } else if (state.repeat === 'all' || !fromEnded) {
      loadTrack(list[0], true, list, true);
    } else {
      state.isPlaying = false;
      updatePlayerUI();
    }
  }

  function prevTrack() {
    if (state.history.length > 0) {
      const prevId = state.history.pop();
      if (getTrackById(prevId)) {
        loadTrack(prevId, true, null, false);
        return;
      }
    }
    const list = getActiveListIds();
    if (!list.length) return;
    const idx = list.indexOf(state.currentTrackId);
    const prevIdx = idx <= 0 ? list.length - 1 : idx - 1;
    loadTrack(list[prevIdx], true, list, false);
  }

  function setVolume(val) {
    const v = Math.max(0, Math.min(1, Number(val)));
    state.volume = v;
    if (v > 0 && state.muted) state.muted = false;
    audio.volume = state.muted ? 0 : state.volume;
    updateVolumeUI();
    saveState();
  }

  function toggleMute() {
    state.muted = !state.muted;
    audio.volume = state.muted ? 0 : state.volume;
    updateVolumeUI();
    saveState();
  }

  function toggleShuffle() {
    state.shuffle = !state.shuffle;
    updatePlayerUI();
    saveState();
    showToast(state.shuffle ? t('toastShuffleOn') : t('toastShuffleOff'));
  }

  function cycleRepeat() {
    const order = ['off', 'all', 'one'];
    state.repeat = order[(order.indexOf(state.repeat) + 1) % order.length];
    updatePlayerUI();
    saveState();
    const msg = state.repeat === 'one'
      ? t('toastRepeatOne')
      : state.repeat === 'all'
        ? t('toastRepeatAll')
        : t('toastRepeatOff');
    showToast(msg);
  }

  function seekToPercent(pct) {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const target = (Math.max(0, Math.min(100, pct)) / 100) * audio.duration;
    audio.currentTime = target;
    updateTimeUI();
  }

  // ============================================================
  // 8. FAVORITES, QUEUE & PLAYLIST ACTIONS
  // ============================================================
  function isFavorite(trackId) {
    return state.favorites.includes(trackId);
  }

  function toggleFavorite(trackId) {
    if (!trackId) return;
    if (isFavorite(trackId)) {
      state.favorites = state.favorites.filter(id => id !== trackId);
      showToast(t('toastFavRemove'));
    } else {
      state.favorites.unshift(trackId);
      showToast(t('toastFavAdd'), 'success');
    }
    saveState();
    updatePlayerUI();
    refreshActiveView();
  }

  function addToQueue(trackId) {
    if (!getTrackById(trackId)) return;
    state.queue.push(trackId);
    renderQueue();
    showToast(t('toastAddedQueue'), 'success');
  }

  function removeFromQueue(index) {
    state.queue.splice(index, 1);
    renderQueue();
  }

  function clearQueue() {
    state.queue = [];
    renderQueue();
  }

  function openPlaylistModal(editId = null) {
    const titleEl = document.getElementById('playlistModalTitle');
    const idInput = document.getElementById('playlistEditId');
    const nameInput = document.getElementById('playlistNameInput');
    const descInput = document.getElementById('playlistDescInput');

    if (editId) {
      const pl = state.playlists.find(p => p.id === editId);
      if (!pl) return;
      titleEl.textContent = t('editPlaylistTitle');
      idInput.value = pl.id;
      nameInput.value = pl.name;
      descInput.value = pl.description || '';
    } else {
      titleEl.textContent = t('createPlaylistTitle');
      idInput.value = '';
      nameInput.value = '';
      descInput.value = '';
    }
    playlistModal.show();
    setTimeout(() => nameInput.focus(), 200);
  }

  function deletePlaylist(playlistId) {
    if (!window.confirm(t('confirmDeletePl'))) return;
    state.playlists = state.playlists.filter(p => p.id !== playlistId);
    if (state.activePlaylistId === playlistId) {
      state.activePlaylistId = null;
    }
    saveState();
    renderSidebarPlaylists();
    renderPlaylistsView();
    if (state.view === 'library' && state.libraryTab === 'playlists') renderLibrary();
    showToast(t('toastPlDeleted'));
  }

  function addTrackToPlaylist(playlistId, trackId) {
    const pl = state.playlists.find(p => p.id === playlistId);
    if (!pl) return;
    if (!pl.trackIds.includes(trackId)) {
      pl.trackIds.push(trackId);
      saveState();
      renderSidebarPlaylists();
      if (state.view === 'playlists') renderPlaylistsView();
      showToast(`${t('toastAddedToPl')}: ${pl.name}`, 'success');
    }
  }

  function removeTrackFromPlaylist(playlistId, trackId) {
    const pl = state.playlists.find(p => p.id === playlistId);
    if (!pl) return;
    pl.trackIds = pl.trackIds.filter(id => id !== trackId);
    saveState();
    renderSidebarPlaylists();
    renderPlaylistsView();
    showToast(t('toastRemovedFromPl'));
  }

  function openPickPlaylistForTrack(trackId) {
    const track = getTrackById(trackId);
    if (!track) return;
    const titleEl = document.getElementById('playlistPickerTitle');
    const bodyEl = document.getElementById('playlistPickerBody');
    titleEl.textContent = `${t('pickPlaylistTitle')} — ${track.title}`;

    if (!state.playlists.length) {
      bodyEl.innerHTML = `
        <p class="muted-text small mb-3">${escapeHtml(t('playlistsSub'))}</p>
        <button class="btn-glass-accent w-100" id="pickerCreatePlBtn">
          <i class="bi bi-plus-lg me-1"></i>${escapeHtml(t('newPlaylist'))}
        </button>
      `;
      bodyEl.querySelector('#pickerCreatePlBtn').addEventListener('click', () => {
        playlistPickerModal.hide();
        openPlaylistModal();
      });
    } else {
      bodyEl.innerHTML = `
        <div class="d-flex flex-column gap-2">
          ${state.playlists.map(pl => {
            const exists = pl.trackIds.includes(trackId);
            return `
              <button class="track-row justify-content-between text-start border-0 w-100" data-pick-pl="${escapeHtml(pl.id)}">
                <div>
                  <div class="fw-bold small">${escapeHtml(pl.name)}</div>
                  <div class="xsmall muted-text">${pl.trackIds.length} ${escapeHtml(t('songsCount'))}</div>
                </div>
                <span class="badge-glass">${exists ? '<i class="bi bi-check2 text-success"></i>' : '<i class="bi bi-plus-lg"></i>'}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
      bodyEl.querySelectorAll('[data-pick-pl]').forEach(btn => {
        btn.addEventListener('click', () => {
          const plId = btn.dataset.pickPl;
          const pl = state.playlists.find(p => p.id === plId);
          if (pl && pl.trackIds.includes(trackId)) {
            removeTrackFromPlaylist(plId, trackId);
          } else {
            addTrackToPlaylist(plId, trackId);
          }
          openPickPlaylistForTrack(trackId);
        });
      });
    }
    playlistPickerModal.show();
  }

  function openPickSongsForPlaylist(playlistId) {
    const pl = state.playlists.find(p => p.id === playlistId);
    if (!pl) return;
    const titleEl = document.getElementById('playlistPickerTitle');
    const bodyEl = document.getElementById('playlistPickerBody');
    titleEl.textContent = `${t('addSongsToPl')} — ${pl.name}`;

    bodyEl.innerHTML = `
      <input type="search" id="pickerSongSearch" class="form-control glass-input mb-3" placeholder="${escapeHtml(t('searchPlaceholder'))}" />
      <div id="pickerSongsList" class="d-flex flex-column gap-2"></div>
    `;

    const renderPickerRows = (q = '') => {
      const listEl = bodyEl.querySelector('#pickerSongsList');
      const norm = q.trim().toLowerCase();
      const filtered = state.tracks.filter(tr =>
        !norm || tr.title.toLowerCase().includes(norm) || tr.artist.toLowerCase().includes(norm) || tr.genre.toLowerCase().includes(norm)
      );
      listEl.innerHTML = filtered.map(tr => {
        const added = pl.trackIds.includes(tr.id);
        return `
          <div class="track-row justify-content-between" data-picker-song="${escapeHtml(tr.id)}">
            <div class="d-flex align-items-center gap-2 min-w-0">
              <img src="${escapeHtml(tr.cover)}" alt="" class="track-row-cover" />
              <div class="min-w-0">
                <div class="fw-bold small text-truncate">${escapeHtml(tr.title)}</div>
                <div class="xsmall muted-text text-truncate">${escapeHtml(tr.artist)} • ${escapeHtml(tr.genre)}</div>
              </div>
            </div>
            <button class="btn-glass-secondary btn-sm flex-shrink-0" data-toggle-pl-song="${escapeHtml(tr.id)}">
              ${added ? '<i class="bi bi-check2 text-success"></i>' : '<i class="bi bi-plus-lg"></i>'}
            </button>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('[data-toggle-pl-song]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const tid = btn.dataset.togglePlSong;
          if (pl.trackIds.includes(tid)) {
            removeTrackFromPlaylist(pl.id, tid);
          } else {
            addTrackToPlaylist(pl.id, tid);
          }
          renderPickerRows(bodyEl.querySelector('#pickerSongSearch').value);
        });
      });
    };

    renderPickerRows();
    bodyEl.querySelector('#pickerSongSearch').addEventListener('input', (e) => renderPickerRows(e.target.value));
    playlistPickerModal.show();
  }

  // ============================================================
  // 9. UI RENDERING HELPERS
  // ============================================================
  function buildTrackCardHTML(track, contextIds) {
    const isPlayingThis = state.currentTrackId === track.id && state.isPlaying;
    const isCurrent = state.currentTrackId === track.id;
    const fav = isFavorite(track.id);
    const badgeText = track.sourceType === 'uploaded'
      ? 'MP3'
      : track.isTrending
        ? 'TREND'
        : track.isNew
          ? 'NEW'
          : track.genre;

    return `
      <div class="track-card ${isCurrent ? 'is-playing' : ''}" data-track-id="${escapeHtml(track.id)}" data-context="${escapeHtml(contextIds.join(','))}">
        <div class="track-cover-box">
          <img src="${escapeHtml(track.cover)}" alt="${escapeHtml(track.title)}" class="track-cover-img" loading="lazy" />
          <span class="track-badge-top">${escapeHtml(badgeText)}</span>
          <button class="track-play-fab" data-action="play-card" aria-label="Play ${escapeHtml(track.title)}">
            <i class="bi ${isPlayingThis ? 'bi-pause-fill' : 'bi-play-fill'}"></i>
          </button>
        </div>
        <div class="track-card-title text-truncate">${escapeHtml(track.title)}</div>
        <div class="track-card-artist text-truncate" data-filter-artist="${escapeHtml(track.artist)}">${escapeHtml(track.artist)}</div>
        <div class="track-card-actions">
          <span class="xsmall muted-text">${formatTime(track.duration)}</span>
          <div class="d-flex align-items-center gap-1">
            <button class="icon-btn-sm ${fav ? 'liked' : ''}" data-action="like" title="Favorite">
              <i class="bi ${fav ? 'bi-heart-fill text-danger' : 'bi-heart'}"></i>
            </button>
            <button class="icon-btn-sm" data-action="queue" title="${escapeHtml(t('queueTitle'))}">
              <i class="bi bi-text-indent-left"></i>
            </button>
            <button class="icon-btn-sm" data-action="add-pl" title="${escapeHtml(t('pickPlaylistTitle'))}">
              <i class="bi bi-plus-lg"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function buildTrackRowHTML(track, index, contextIds, options = {}) {
    const isCurrent = state.currentTrackId === track.id;
    const isPlayingThis = isCurrent && state.isPlaying;
    const fav = isFavorite(track.id);

    return `
      <div class="track-row ${isCurrent ? 'is-playing' : ''}" data-track-id="${escapeHtml(track.id)}" data-context="${escapeHtml(contextIds.join(','))}">
        <div class="track-row-num">
          ${isPlayingThis
            ? '<span class="eq-bars"><span></span><span></span><span></span></span>'
            : index + 1}
        </div>
        <img src="${escapeHtml(track.cover)}" alt="${escapeHtml(track.title)}" class="track-row-cover" loading="lazy" />
        <div class="min-w-0 flex-grow-1">
          <div class="fw-bold small text-truncate">${escapeHtml(track.title)}</div>
          <div class="xsmall muted-text text-truncate">
            <span class="artist-inline-link" data-filter-artist="${escapeHtml(track.artist)}">${escapeHtml(track.artist)}</span>
            • ${escapeHtml(track.genre)}
            ${options.showPlays ? ` • ${formatPlays(getTrackPlays(track))} ${escapeHtml(t('playsLabel'))}` : ''}
          </div>
        </div>
        <div class="d-none d-sm-block xsmall muted-text me-2">${formatTime(track.duration)}</div>
        <div class="d-flex align-items-center gap-1 flex-shrink-0">
          <button class="icon-btn-sm ${fav ? 'liked' : ''}" data-action="like" title="Favorite">
            <i class="bi ${fav ? 'bi-heart-fill text-danger' : 'bi-heart'}"></i>
          </button>
          <button class="icon-btn-sm" data-action="queue" title="Add to Queue">
            <i class="bi bi-text-indent-left"></i>
          </button>
          <button class="icon-btn-sm" data-action="add-pl" title="Add to Playlist">
            <i class="bi bi-plus-square"></i>
          </button>
          ${options.removeFromPlaylistId ? `
            <button class="icon-btn-sm text-danger" data-action="remove-pl" data-pl-id="${escapeHtml(options.removeFromPlaylistId)}" title="Remove">
              <i class="bi bi-trash3"></i>
            </button>
          ` : ''}
          ${options.allowDeleteUpload && track.sourceType === 'uploaded' ? `
            <button class="icon-btn-sm text-danger" data-action="delete-upload" title="Delete upload">
              <i class="bi bi-trash3"></i>
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  function bindTrackInteractions(container) {
    if (!container) return;

    container.querySelectorAll('[data-track-id]').forEach(el => {
      el.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('[data-action]');
        const artistLink = e.target.closest('[data-filter-artist]');
        const trackId = el.dataset.trackId;
        const ctxStr = el.dataset.context || '';
        const ctxIds = ctxStr ? ctxStr.split(',').filter(Boolean) : state.tracks.map(tr => tr.id);

        if (actionBtn) {
          e.stopPropagation();
          const action = actionBtn.dataset.action;
          if (action === 'play-card') {
            if (state.currentTrackId === trackId) togglePlayPause();
            else loadTrack(trackId, true, ctxIds);
          } else if (action === 'like') {
            toggleFavorite(trackId);
          } else if (action === 'queue') {
            addToQueue(trackId);
          } else if (action === 'add-pl') {
            openPickPlaylistForTrack(trackId);
          } else if (action === 'remove-pl') {
            removeTrackFromPlaylist(actionBtn.dataset.plId, trackId);
          } else if (action === 'delete-upload') {
            deleteUploadedTrack(trackId);
          }
          return;
        }

        if (artistLink && artistLink.dataset.filterArtist) {
          e.stopPropagation();
          filterByArtist(artistLink.dataset.filterArtist);
          return;
        }

        if (state.currentTrackId === trackId) {
          togglePlayPause();
        } else {
          loadTrack(trackId, true, ctxIds);
        }
      });
    });
  }

  async function deleteUploadedTrack(trackId) {
    await deleteUploadedTrackFromDB(trackId).catch(() => {});
    state.tracks = state.tracks.filter(tr => tr.id !== trackId);
    state.favorites = state.favorites.filter(id => id !== trackId);
    state.recentlyPlayed = state.recentlyPlayed.filter(id => id !== trackId);
    state.playlists.forEach(pl => {
      pl.trackIds = pl.trackIds.filter(id => id !== trackId);
    });
    saveState();
    if (state.currentTrackId === trackId) {
      pauseCurrent();
      state.currentTrackId = state.tracks[0] ? state.tracks[0].id : null;
      if (state.currentTrackId) loadTrack(state.currentTrackId, false);
    }
    refreshActiveView();
    showToast(t('toastTrackDeleted'));
  }

  function filterByArtist(artistName) {
    state.artistFilter = artistName;
    state.exploreGenre = 'All';
    navigateTo('explore');
  }

  // ============================================================
  // 10. VIEW RENDERERS (HOME, EXPLORE, LIBRARY, PLAYLISTS)
  // ============================================================
  function getTrendingTracks(mode, limit = 8) {
    const copy = [...state.tracks];
    if (mode === 'trending') {
      return copy.filter(tr => tr.isTrending).concat(copy.filter(tr => !tr.isTrending)).slice(0, limit);
    }
    if (mode === 'new') {
      return copy.sort((a, b) => String(b.releaseDate).localeCompare(String(a.releaseDate))).slice(0, limit);
    }
    if (mode === 'mostPlayed') {
      return copy.sort((a, b) => getTrackPlays(b) - getTrackPlays(a)).slice(0, limit);
    }
    // popular
    return copy.filter(tr => tr.isPopular).sort((a, b) => getTrackPlays(b) - getTrackPlays(a)).slice(0, limit);
  }

  function getPopularArtists(limit = 10) {
    const map = new Map();
    state.tracks.forEach(tr => {
      const existing = map.get(tr.artist);
      const plays = getTrackPlays(tr);
      if (!existing) {
        map.set(tr.artist, { name: tr.artist, cover: tr.cover, count: 1, plays, genre: tr.genre });
      } else {
        existing.count += 1;
        existing.plays += plays;
      }
    });
    return Array.from(map.values()).sort((a, b) => b.plays - a.plays).slice(0, limit);
  }

  function renderArtistsGrid(container, artists) {
    if (!container) return;
    container.innerHTML = artists.map(a => `
      <div class="artist-card" data-artist-card="${escapeHtml(a.name)}">
        <img src="${escapeHtml(a.cover)}" alt="${escapeHtml(a.name)}" class="artist-avatar" loading="lazy" />
        <div class="fw-bold small text-truncate">${escapeHtml(a.name)}</div>
        <div class="xsmall muted-text">${a.count} ${escapeHtml(t('songsCount'))} • ${escapeHtml(a.genre)}</div>
      </div>
    `).join('');

    container.querySelectorAll('[data-artist-card]').forEach(card => {
      card.addEventListener('click', () => filterByArtist(card.dataset.artistCard));
    });
  }

  function renderHomeRecent() {
    const recentTracks = state.recentlyPlayed.map(id => getTrackById(id)).filter(Boolean).slice(0, 6);
    if (!recentTracks.length) {
      els.homeRecentGrid.innerHTML = `<div class="glass-banner small muted-text">${escapeHtml(t('emptyRecent'))}</div>`;
      return;
    }
    const ctxIds = recentTracks.map(tr => tr.id);
    els.homeRecentGrid.innerHTML = recentTracks.map(tr => buildTrackCardHTML(tr, ctxIds)).join('');
    bindTrackInteractions(els.homeRecentGrid);
  }

  function renderHome() {
    // Greeting
    const hr = new Date().getHours();
    const greetKey = hr < 12 ? 'greetingMorning' : hr < 18 ? 'greetingDay' : 'greetingEvening';
    els.heroGreeting.textContent = t(greetKey);

    // Featured track in hero
    const feat = getTrackById(state.currentTrackId) || state.tracks[0];
    if (feat) {
      els.heroFeaturedCover.src = feat.cover;
      els.heroFeaturedTitle.textContent = feat.title;
      els.heroFeaturedArtist.textContent = feat.artist;
      els.heroFeaturedMeta.textContent = `${feat.genre} • ${feat.bpm} BPM`;
      els.heroFeaturedPlayBtn.innerHTML = `<i class="bi ${state.currentTrackId === feat.id && state.isPlaying ? 'bi-pause-fill' : 'bi-play-fill'}"></i>`;
    }

    // Trending tabs
    const trendList = getTrendingTracks(state.homeTrendTab, 8);
    const trendIds = trendList.map(tr => tr.id);
    els.homeTrendingGrid.innerHTML = trendList.map(tr => buildTrackCardHTML(tr, trendIds)).join('');
    bindTrackInteractions(els.homeTrendingGrid);

    // Recently played
    renderHomeRecent();

    // Recommended (affinity + seed)
    const preferredGenres = new Set(
      state.recentlyPlayed.slice(0, 5).map(id => getTrackById(id)?.genre).filter(Boolean)
    );
    const pool = [...state.tracks].sort((a, b) => {
      const scoreA = (preferredGenres.has(a.genre) ? 10 : 0) + ((a.title.length * state.recommendSeed) % 7);
      const scoreB = (preferredGenres.has(b.genre) ? 10 : 0) + ((b.title.length * state.recommendSeed) % 7);
      return scoreB - scoreA;
    }).slice(0, 6);
    const recIds = pool.map(tr => tr.id);
    els.homeRecommendedGrid.innerHTML = pool.map(tr => buildTrackCardHTML(tr, recIds)).join('');
    bindTrackInteractions(els.homeRecommendedGrid);

    // Artists
    renderArtistsGrid(els.homeArtistsGrid, getPopularArtists(8));

    // New Releases
    const newRel = getTrendingTracks('new', 6);
    const newIds = newRel.map(tr => tr.id);
    els.homeNewReleasesGrid.innerHTML = newRel.map(tr => buildTrackCardHTML(tr, newIds)).join('');
    bindTrackInteractions(els.homeNewReleasesGrid);
  }

  function getExploreFilteredTracks() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = state.tracks.filter(tr => {
      if (state.artistFilter && tr.artist !== state.artistFilter) return false;
      if (state.exploreGenre !== 'All') {
        const matchesGenre = tr.genre === state.exploreGenre || (Array.isArray(tr.tags) && tr.tags.includes(state.exploreGenre));
        if (!matchesGenre) return false;
      }
      if (q) {
        const hay = `${tr.title} ${tr.artist} ${tr.album} ${tr.genre} ${(tr.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.exploreSort === 'mostPlayed') {
      list.sort((a, b) => getTrackPlays(b) - getTrackPlays(a));
    } else if (state.exploreSort === 'newest') {
      list.sort((a, b) => String(b.releaseDate).localeCompare(String(a.releaseDate)));
    } else if (state.exploreSort === 'titleAsc') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (state.exploreSort === 'artistAsc') {
      list.sort((a, b) => a.artist.localeCompare(b.artist));
    } else if (state.exploreSort === 'durationDesc') {
      list.sort((a, b) => (b.duration || 0) - (a.duration || 0));
    }
    return list;
  }

  function renderExplore() {
    // Artist banner
    if (state.artistFilter) {
      els.artistFilterBanner.classList.remove('d-none');
      els.artistFilterName.textContent = state.artistFilter;
    } else {
      els.artistFilterBanner.classList.add('d-none');
    }

    // Genre chips
    els.genreChipsContainer.innerHTML = GENRES.map(g => `
      <button class="genre-chip ${state.exploreGenre === g ? 'active' : ''}" data-genre="${escapeHtml(g)}">
        ${escapeHtml(g === 'All' ? t('allGenres') : g)}
      </button>
    `).join('');
    els.genreChipsContainer.querySelectorAll('[data-genre]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.exploreGenre = btn.dataset.genre;
        renderExplore();
      });
    });

    // Trending spotlight
    const spotList = getTrendingTracks(state.exploreTrendTab, 4);
    const spotIds = spotList.map(tr => tr.id);
    els.exploreTrendingRow.innerHTML = spotList.map(tr => buildTrackCardHTML(tr, spotIds)).join('');
    bindTrackInteractions(els.exploreTrendingRow);

    // Artists strip
    renderArtistsGrid(els.exploreArtistsGrid, getPopularArtists(8));

    // Filtered catalog
    const filtered = getExploreFilteredTracks();
    const ctxIds = filtered.map(tr => tr.id);
    els.exploreCountBadge.textContent = filtered.length;

    if (!filtered.length) {
      els.exploreResultsContainer.innerHTML = `<div class="glass-banner small muted-text">${escapeHtml(t('emptySearch'))}</div>`;
      return;
    }

    if (state.exploreViewMode === 'list') {
      els.exploreResultsContainer.innerHTML = `<div class="track-list">${filtered.map((tr, i) => buildTrackRowHTML(tr, i, ctxIds, { showPlays: true })).join('')}</div>`;
    } else {
      els.exploreResultsContainer.innerHTML = `<div class="cards-grid">${filtered.map(tr => buildTrackCardHTML(tr, ctxIds)).join('')}</div>`;
    }
    bindTrackInteractions(els.exploreResultsContainer);
  }

  function getLibraryTabTracks() {
    if (state.libraryTab === 'favorites') {
      return state.favorites.map(id => getTrackById(id)).filter(Boolean);
    }
    if (state.libraryTab === 'recent') {
      return state.recentlyPlayed.map(id => getTrackById(id)).filter(Boolean);
    }
    if (state.libraryTab === 'mostPlayed') {
      return [...state.tracks].sort((a, b) => getTrackPlays(b) - getTrackPlays(a));
    }
    if (state.libraryTab === 'uploaded') {
      return state.tracks.filter(tr => tr.sourceType === 'uploaded');
    }
    return [...state.tracks];
  }

  function renderLibrary() {
    if (state.libraryTab === 'playlists') {
      renderPlaylistsGridInto(els.libraryContent);
      return;
    }
    const list = getLibraryTabTracks();
    if (!list.length) {
      const emptyKey = state.libraryTab === 'favorites'
        ? 'emptyFavorites'
        : state.libraryTab === 'recent'
          ? 'emptyRecent'
          : state.libraryTab === 'uploaded'
            ? 'emptyUploaded'
            : 'emptySearch';
      els.libraryContent.innerHTML = `<div class="glass-banner small muted-text">${escapeHtml(t(emptyKey))}</div>`;
      return;
    }

    const ctxIds = list.map(tr => tr.id);
    els.libraryContent.innerHTML = `
      <div class="track-list">
        ${list.map((tr, idx) => buildTrackRowHTML(tr, idx, ctxIds, {
          showPlays: state.libraryTab === 'mostPlayed',
          allowDeleteUpload: state.libraryTab === 'uploaded'
        })).join('')}
      </div>
    `;
    bindTrackInteractions(els.libraryContent);
  }

  function renderPlaylistsGridInto(container) {
    if (!state.playlists.length) {
      container.innerHTML = `<div class="glass-banner small muted-text">${escapeHtml(t('playlistsSub'))}</div>`;
      return;
    }
    container.innerHTML = `
      <div class="playlists-grid">
        ${state.playlists.map(pl => {
          const tracks = pl.trackIds.map(id => getTrackById(id)).filter(Boolean);
          const covers = tracks.slice(0, 4).map(tr => tr.cover);
          const mosaic = covers.length
            ? `<div class="playlist-mosaic">${[0, 1, 2, 3].map(i => `<img src="${escapeHtml(covers[i % covers.length])}" alt="" />`).join('')}</div>`
            : `<div class="playlist-mosaic-empty"><i class="bi bi-music-note-beamed"></i></div>`;

          return `
            <div class="playlist-card" data-open-pl="${escapeHtml(pl.id)}">
              ${mosaic}
              <div class="fw-bold text-truncate">${escapeHtml(pl.name)}</div>
              <div class="xsmall muted-text text-truncate">${tracks.length} ${escapeHtml(t('songsCount'))}${pl.description ? ` • ${escapeHtml(pl.description)}` : ''}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    container.querySelectorAll('[data-open-pl]').forEach(card => {
      card.addEventListener('click', () => {
        state.activePlaylistId = card.dataset.openPl;
        navigateTo('playlists');
      });
    });
  }

  function renderPlaylistsView() {
    if (state.activePlaylistId) {
      const pl = state.playlists.find(p => p.id === state.activePlaylistId);
      if (!pl) {
        state.activePlaylistId = null;
      } else {
        els.playlistsGridContainer.classList.add('d-none');
        els.playlistDetailContainer.classList.remove('d-none');
        const tracks = pl.trackIds.map(id => getTrackById(id)).filter(Boolean);
        const totalSec = tracks.reduce((sum, tr) => sum + (tr.duration || 0), 0);
        const ctxIds = tracks.map(tr => tr.id);

        els.playlistDetailContainer.innerHTML = `
          <div class="glass-panel">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
              <div>
                <button class="btn-link-glass ps-0 mb-2 small" id="backToPlaylistsBtn">
                  <i class="bi bi-arrow-left me-1"></i>${escapeHtml(t('backToPlaylists'))}
                </button>
                <h3 class="fw-bold mb-1">${escapeHtml(pl.name)}</h3>
                <p class="small muted-text mb-0">${tracks.length} ${escapeHtml(t('songsCount'))} • ${formatTime(totalSec)}${pl.description ? ` • ${escapeHtml(pl.description)}` : ''}</p>
              </div>
              <div class="d-flex flex-wrap gap-2">
                <button class="btn-glass-accent btn-sm" id="plPlayAllBtn" ${tracks.length ? '' : 'disabled'}>
                  <i class="bi bi-play-fill me-1"></i>${escapeHtml(t('playAll'))}
                </button>
                <button class="btn-glass-secondary btn-sm" id="plAddSongsBtn">
                  <i class="bi bi-plus-lg me-1"></i>${escapeHtml(t('addSongsToPl'))}
                </button>
                <button class="btn-glass-secondary btn-sm" id="plRenameBtn">
                  <i class="bi bi-pencil me-1"></i>${escapeHtml(t('renamePl'))}
                </button>
                <button class="btn-glass-secondary btn-sm text-danger" id="plDeleteBtn">
                  <i class="bi bi-trash3 me-1"></i>${escapeHtml(t('deletePl'))}
                </button>
              </div>
            </div>
            ${tracks.length
              ? `<div class="track-list">${tracks.map((tr, i) => buildTrackRowHTML(tr, i, ctxIds, { removeFromPlaylistId: pl.id })).join('')}</div>`
              : `<div class="glass-banner small muted-text">${escapeHtml(t('emptySearch'))}</div>`}
          </div>
        `;

        els.playlistDetailContainer.querySelector('#backToPlaylistsBtn').addEventListener('click', () => {
          state.activePlaylistId = null;
          renderPlaylistsView();
        });
        els.playlistDetailContainer.querySelector('#plPlayAllBtn').addEventListener('click', () => {
          if (ctxIds.length) loadTrack(ctxIds[0], true, ctxIds);
        });
        els.playlistDetailContainer.querySelector('#plAddSongsBtn').addEventListener('click', () => openPickSongsForPlaylist(pl.id));
        els.playlistDetailContainer.querySelector('#plRenameBtn').addEventListener('click', () => openPlaylistModal(pl.id));
        els.playlistDetailContainer.querySelector('#plDeleteBtn').addEventListener('click', () => deletePlaylist(pl.id));
        bindTrackInteractions(els.playlistDetailContainer);
        return;
      }
    }

    els.playlistsGridContainer.classList.remove('d-none');
    els.playlistDetailContainer.classList.add('d-none');
    renderPlaylistsGridInto(els.playlistsGridContainer);
  }

  function renderSidebarPlaylists() {
    els.sidebarPlaylistList.innerHTML = state.playlists.map(pl => `
      <button class="sidebar-pl-item" data-sidebar-pl="${escapeHtml(pl.id)}">
        <span class="text-truncate"><i class="bi bi-music-note-beamed me-2"></i>${escapeHtml(pl.name)}</span>
        <span class="xsmall muted-text">${pl.trackIds.length}</span>
      </button>
    `).join('');

    els.sidebarPlaylistList.querySelectorAll('[data-sidebar-pl]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activePlaylistId = btn.dataset.sidebarPl;
        navigateTo('playlists');
      });
    });
  }

  function renderQueue() {
    const count = state.queue.length;
    if (count > 0) {
      els.queueCountBadge.textContent = count;
      els.queueCountBadge.classList.remove('d-none');
    } else {
      els.queueCountBadge.classList.add('d-none');
    }

    const current = getTrackById(state.currentTrackId);
    if (els.queueNowPlaying) {
      els.queueNowPlaying.innerHTML = current
        ? `
          <div class="track-row is-playing">
            <img src="${escapeHtml(current.cover)}" alt="" class="track-row-cover" />
            <div class="min-w-0 flex-grow-1">
              <div class="fw-bold small text-truncate">${escapeHtml(current.title)}</div>
              <div class="xsmall muted-text text-truncate">${escapeHtml(current.artist)}</div>
            </div>
          </div>
        `
        : '';
    }

    const renderListInto = (target) => {
      if (!target) return;
      if (!state.queue.length) {
        target.innerHTML = `<div class="glass-banner xsmall muted-text">${escapeHtml(t('emptyQueue'))}</div>`;
        return;
      }
      target.innerHTML = state.queue.map((id, idx) => {
        const tr = getTrackById(id);
        if (!tr) return '';
        return `
          <div class="track-row justify-content-between" data-q-play="${idx}">
            <div class="d-flex align-items-center gap-2 min-w-0">
              <img src="${escapeHtml(tr.cover)}" alt="" class="track-row-cover" />
              <div class="min-w-0">
                <div class="fw-bold small text-truncate">${escapeHtml(tr.title)}</div>
                <div class="xsmall muted-text text-truncate">${escapeHtml(tr.artist)}</div>
              </div>
            </div>
            <button class="icon-btn-sm" data-q-remove="${idx}" aria-label="Remove from queue">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
        `;
      }).join('');

      target.querySelectorAll('[data-q-play]').forEach(row => {
        row.addEventListener('click', (e) => {
          const rm = e.target.closest('[data-q-remove]');
          if (rm) {
            e.stopPropagation();
            removeFromQueue(Number(rm.dataset.qRemove));
            return;
          }
          const idx = Number(row.dataset.qPlay);
          const id = state.queue.splice(idx, 1)[0];
          renderQueue();
          if (id) loadTrack(id, true);
        });
      });
    };

    renderListInto(els.queueList);
    renderListInto(els.fsQueueList);
  }

  function updateVolumeUI() {
    const effective = state.muted ? 0 : state.volume;
    els.volumeBar.value = effective;
    els.fsVolumeBar.value = effective;
    setRangeProgress(els.volumeBar, effective * 100);
    setRangeProgress(els.fsVolumeBar, effective * 100);

    const iconClass = effective === 0
      ? 'bi-volume-mute-fill'
      : effective < 0.5
        ? 'bi-volume-down-fill'
        : 'bi-volume-up-fill';
    els.volumeIcon.className = `bi ${iconClass}`;
    els.fsVolumeIcon.className = `bi ${iconClass} fs-5`;
  }

  function updateTimeUI() {
    const cur = audio.currentTime || 0;
    const dur = Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : (getTrackById(state.currentTrackId)?.duration || 0);

    const pct = dur > 0 ? (cur / dur) * 100 : 0;
    if (!state.isSeeking) {
      els.seekBar.value = pct;
      els.fsSeekBar.value = pct;
    }
    setRangeProgress(els.seekBar, pct);
    setRangeProgress(els.fsSeekBar, pct);
    els.mobileProgressFill.style.width = `${pct}%`;

    els.currentTime.textContent = formatTime(cur);
    els.totalTime.textContent = formatTime(dur);
    els.fsCurrentTime.textContent = formatTime(cur);
    els.fsTotalTime.textContent = formatTime(dur);
  }

  function updatePlayerUI() {
    const track = getTrackById(state.currentTrackId) || state.tracks[0];
    if (track) {
      els.playerCover.src = track.cover;
      els.playerTitle.textContent = track.title;
      els.playerArtist.textContent = track.artist;

      els.fsCover.src = track.cover;
      els.fsTitle.textContent = track.title;
      els.fsArtist.textContent = track.artist;
      els.fsContextLabel.textContent = `${track.album || track.genre} • ${track.bpm || 120} BPM`;
      els.fsTags.innerHTML = (track.tags || [track.genre]).map(tag => `<span class="badge-glass">${escapeHtml(tag)}</span>`).join('');

      const fav = isFavorite(track.id);
      els.playerLikeBtn.classList.toggle('liked', fav);
      els.playerLikeBtn.innerHTML = `<i class="bi ${fav ? 'bi-heart-fill text-danger' : 'bi-heart'}"></i>`;
      els.fsLikeBtn.innerHTML = `<i class="bi ${fav ? 'bi-heart-fill text-danger' : 'bi-heart'}"></i>`;
    }

    const playIcon = state.isPlaying ? 'bi-pause-fill' : 'bi-play-fill';
    els.playPauseIcon.className = `bi ${playIcon} fs-4`;
    els.fsPlayPauseIcon.className = `bi ${playIcon} fs-2`;
    els.playerEqBadge.classList.toggle('active', state.isPlaying);

    els.shuffleBtn.classList.toggle('active', state.shuffle);
    els.fsShuffleBtn.classList.toggle('active', state.shuffle);

    const repeatActive = state.repeat !== 'off';
    els.repeatBtn.classList.toggle('active', repeatActive);
    els.fsRepeatBtn.classList.toggle('active', repeatActive);
    els.repeatOneBadge.classList.toggle('d-none', state.repeat !== 'one');
    els.fsRepeatOneBadge.classList.toggle('d-none', state.repeat !== 'one');

    updateTimeUI();
    updateVolumeUI();
    renderQueue();
    refreshPlayingIndicators();
  }

  function refreshPlayingIndicators() {
    document.querySelectorAll('[data-track-id]').forEach(el => {
      const id = el.dataset.trackId;
      const isCurrent = id === state.currentTrackId;
      el.classList.toggle('is-playing', isCurrent);
      const fabIcon = el.querySelector('.track-play-fab i');
      if (fabIcon) {
        fabIcon.className = `bi ${isCurrent && state.isPlaying ? 'bi-pause-fill' : 'bi-play-fill'}`;
      }
    });

    const feat = getTrackById(state.currentTrackId) || state.tracks[0];
    if (feat && els.heroFeaturedPlayBtn) {
      els.heroFeaturedPlayBtn.innerHTML = `<i class="bi ${state.currentTrackId === feat.id && state.isPlaying ? 'bi-pause-fill' : 'bi-play-fill'}"></i>`;
    }
  }

  // ============================================================
  // 11. NAVIGATION, THEME, LANGUAGE & MODALS
  // ============================================================
  function navigateTo(viewName) {
    state.view = viewName;
    document.querySelectorAll('.app-view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    });

    refreshActiveView();
    els.mainContent.scrollTop = 0;
  }

  function refreshActiveView() {
    if (state.view === 'home') renderHome();
    else if (state.view === 'explore') renderExplore();
    else if (state.view === 'library') renderLibrary();
    else if (state.view === 'playlists') renderPlaylistsView();
  }

  function applyTheme(theme) {
    state.theme = theme;
    els.html.setAttribute('data-theme', theme);
    els.themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    saveState();
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    els.html.setAttribute('lang', lang);
    els.langBadge.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (I18N[lang][key]) el.placeholder = I18N[lang][key];
    });

    saveState();
    renderSidebarPlaylists();
    refreshActiveView();
    renderQueue();
  }

  function renderEqSliders() {
    els.eqSlidersContainer.innerHTML = EQ_BANDS.map((band, idx) => `
      <div class="eq-band-col">
        <span class="xsmall fw-bold" id="eqVal-${idx}">${state.eqGains[idx] > 0 ? '+' : ''}${state.eqGains[idx]} dB</span>
        <input type="range" class="eq-range" min="-12" max="12" step="1" value="${state.eqGains[idx]}" data-eq-band="${idx}" aria-label="${band.label}" />
        <span class="xsmall muted-text">${band.label}</span>
      </div>
    `).join('');

    els.eqSlidersContainer.querySelectorAll('[data-eq-band]').forEach(slider => {
      slider.addEventListener('input', () => {
        const idx = Number(slider.dataset.eqBand);
        const val = Number(slider.value);
        state.eqGains[idx] = val;
        state.eqPreset = 'custom';
        document.getElementById(`eqVal-${idx}`).textContent = `${val > 0 ? '+' : ''}${val} dB`;
        document.querySelectorAll('[data-eq-preset]').forEach(b => b.classList.remove('active'));
        applyEqGains();
        saveState();
      });
    });

    document.querySelectorAll('[data-eq-preset]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.eqPreset === state.eqPreset);
    });
  }

  function populateUploadFormSelects() {
    els.uploadGenreSelect.innerHTML = GENRES.filter(g => g !== 'All' && g !== 'Trending')
      .map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');

    els.uploadPlaylistSelect.innerHTML = `<option value="">—</option>` +
      state.playlists.map(pl => `<option value="${escapeHtml(pl.id)}">${escapeHtml(pl.name)}</option>`).join('');
  }

  function toggleFullscreen(force = null) {
    const open = force !== null ? force : !els.fullscreenPlayer.classList.contains('open');
    els.fullscreenPlayer.classList.toggle('open', open);
    els.fullscreenPlayer.setAttribute('aria-hidden', String(!open));
  }

  function toggleQueueDrawer(force = null) {
    const open = force !== null ? force : !els.queueDrawer.classList.contains('open');
    els.queueDrawer.classList.toggle('open', open);
    els.queueDrawer.setAttribute('aria-hidden', String(!open));
  }

  // ============================================================
  // 12. EVENT LISTENERS & KEYBOARD SHORTCUTS
  // ============================================================
  function bindEvents() {
    // Navigation buttons
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
    });

    // Global Search
    els.globalSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      els.clearSearchBtn.classList.toggle('d-none', !state.searchQuery);
      if (state.view !== 'explore') {
        navigateTo('explore');
      } else {
        renderExplore();
      }
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      els.globalSearch.value = '';
      els.clearSearchBtn.classList.add('d-none');
      refreshActiveView();
    });

    // Language & Theme
    document.querySelectorAll('.lang-option').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });
    els.themeToggleBtn.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Home Hero & Sections
    document.getElementById('heroPlayMixBtn').addEventListener('click', () => {
      const trending = getTrendingTracks('trending', 15).map(tr => tr.id);
      if (trending.length) loadTrack(trending[0], true, trending);
    });
    document.getElementById('heroShuffleAllBtn').addEventListener('click', () => {
      state.shuffle = true;
      const allIds = state.tracks.map(tr => tr.id);
      const pick = allIds[Math.floor(Math.random() * allIds.length)];
      if (pick) loadTrack(pick, true, allIds);
    });
    els.heroFeaturedPlayBtn.addEventListener('click', () => {
      const feat = getTrackById(state.currentTrackId) || state.tracks[0];
      if (!feat) return;
      if (state.currentTrackId === feat.id) togglePlayPause();
      else loadTrack(feat.id, true);
    });
    document.getElementById('refreshRecommendBtn').addEventListener('click', () => {
      state.recommendSeed += 1;
      renderHome();
    });
    document.getElementById('viewAllRecentBtn').addEventListener('click', () => {
      state.libraryTab = 'recent';
      document.querySelectorAll('#libraryTabs [data-lib-tab]').forEach(b => b.classList.toggle('active', b.dataset.libTab === 'recent'));
      navigateTo('library');
    });
    document.getElementById('viewAllNewBtn').addEventListener('click', () => {
      state.exploreSort = 'newest';
      els.exploreSortSelect.value = 'newest';
      navigateTo('explore');
    });

    // Home Trending Tabs
    document.querySelectorAll('#homeTrendingTabs [data-trend-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#homeTrendingTabs [data-trend-tab]').forEach(tBtn => tBtn.classList.remove('active'));
        tab.classList.add('active');
        state.homeTrendTab = tab.dataset.trendTab;
        renderHome();
      });
    });

    // Explore Trending Tabs & Sort & Mode
    document.querySelectorAll('#exploreTrendingTabs [data-trend-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#exploreTrendingTabs [data-trend-tab]').forEach(tBtn => tBtn.classList.remove('active'));
        tab.classList.add('active');
        state.exploreTrendTab = tab.dataset.trendTab;
        renderExplore();
      });
    });
    els.exploreSortSelect.addEventListener('change', (e) => {
      state.exploreSort = e.target.value;
      renderExplore();
    });
    document.getElementById('exploreModeGrid').addEventListener('click', (e) => {
      state.exploreViewMode = 'grid';
      e.currentTarget.classList.add('active');
      document.getElementById('exploreModeList').classList.remove('active');
      renderExplore();
    });
    document.getElementById('exploreModeList').addEventListener('click', (e) => {
      state.exploreViewMode = 'list';
      e.currentTarget.classList.add('active');
      document.getElementById('exploreModeGrid').classList.remove('active');
      renderExplore();
    });
    document.getElementById('clearArtistFilterBtn').addEventListener('click', () => {
      state.artistFilter = null;
      renderExplore();
    });
    document.getElementById('playFilteredBtn').addEventListener('click', () => {
      const list = getExploreFilteredTracks().map(tr => tr.id);
      if (list.length) loadTrack(list[0], true, list);
    });

    // Library Tabs
    document.querySelectorAll('#libraryTabs [data-lib-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#libraryTabs [data-lib-tab]').forEach(b => b.classList.remove('active'));
        tab.classList.add('active');
        state.libraryTab = tab.dataset.libTab;
        renderLibrary();
      });
    });
    document.getElementById('libraryPlayAllBtn').addEventListener('click', () => {
      const list = getLibraryTabTracks().map(tr => tr.id);
      if (list.length) loadTrack(list[0], true, list);
    });

    // Player Controls (Bottom + Fullscreen)
    els.playPauseBtn.addEventListener('click', togglePlayPause);
    document.getElementById('fsPlayPauseBtn').addEventListener('click', togglePlayPause);
    els.prevBtn.addEventListener('click', prevTrack);
    document.getElementById('fsPrevBtn').addEventListener('click', prevTrack);
    els.nextBtn.addEventListener('click', () => nextTrack(false));
    document.getElementById('fsNextBtn').addEventListener('click', () => nextTrack(false));
    els.shuffleBtn.addEventListener('click', toggleShuffle);
    els.fsShuffleBtn.addEventListener('click', toggleShuffle);
    els.repeatBtn.addEventListener('click', cycleRepeat);
    els.fsRepeatBtn.addEventListener('click', cycleRepeat);
    els.playerLikeBtn.addEventListener('click', () => toggleFavorite(state.currentTrackId));
    els.fsLikeBtn.addEventListener('click', () => toggleFavorite(state.currentTrackId));
    document.getElementById('playerAddPlaylistBtn').addEventListener('click', () => openPickPlaylistForTrack(state.currentTrackId));
    document.getElementById('fsAddPlaylistBtn').addEventListener('click', () => openPickPlaylistForTrack(state.currentTrackId));
    els.muteBtn.addEventListener('click', toggleMute);
    document.getElementById('fsMuteBtn').addEventListener('click', toggleMute);

    // Seek Bars
    [els.seekBar, els.fsSeekBar].forEach(bar => {
      bar.addEventListener('input', () => {
        state.isSeeking = true;
        setRangeProgress(bar, Number(bar.value));
      });
      bar.addEventListener('change', () => {
        seekToPercent(Number(bar.value));
        state.isSeeking = false;
      });
    });

    // Volume Bars
    [els.volumeBar, els.fsVolumeBar].forEach(bar => {
      bar.addEventListener('input', () => setVolume(bar.value));
    });

    // Fullscreen & Queue Toggles
    document.getElementById('fullscreenBtn').addEventListener('click', () => toggleFullscreen(true));
    document.getElementById('mobileExpandBtn').addEventListener('click', () => toggleFullscreen(true));
    document.getElementById('playerCoverTrigger').addEventListener('click', () => toggleFullscreen(true));
    document.getElementById('playerInfoTrigger').addEventListener('click', () => {
      if (window.innerWidth < 768) toggleFullscreen(true);
    });
    document.getElementById('fsCloseBtn').addEventListener('click', () => toggleFullscreen(false));

    document.getElementById('queueOpenBtnTop').addEventListener('click', () => toggleQueueDrawer());
    document.getElementById('queueToggleBtn').addEventListener('click', () => toggleQueueDrawer());
    document.getElementById('closeQueueBtn').addEventListener('click', () => toggleQueueDrawer(false));
    document.getElementById('clearQueueBtn').addEventListener('click', clearQueue);
    document.getElementById('fsClearQueueBtn').addEventListener('click', clearQueue);

    // EQ & Shortcuts Modals
    [document.getElementById('eqOpenBtnTop'), document.getElementById('eqToggleBtn'), document.getElementById('fsEqBtn')].forEach(btn => {
      btn.addEventListener('click', () => {
        renderEqSliders();
        eqModal.show();
      });
    });
    document.querySelectorAll('[data-eq-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.eqPreset;
        state.eqPreset = key;
        state.eqGains = [...(EQ_PRESETS[key] || EQ_PRESETS.flat)];
        applyEqGains();
        renderEqSliders();
        saveState();
      });
    });
    document.getElementById('shortcutsOpenBtn').addEventListener('click', () => shortcutsModal.show());

    // Upload Modal triggers
    ['openUploadBtnSidebar', 'openUploadBtnTop', 'heroUploadBtn', 'libraryUploadBtn'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          populateUploadFormSelects();
          uploadModal.show();
        });
      }
    });

    // Cover preview on file choose
    document.getElementById('uploadCoverInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        els.uploadCoverPreview.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    // Auto-fill title from filename if blank
    document.getElementById('uploadAudioInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      const titleInput = document.getElementById('uploadTitleInput');
      if (file && !titleInput.value.trim()) {
        titleInput.value = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
      }
    });

    // Save Uploaded Track Form
    document.getElementById('uploadTrackForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const audioFile = document.getElementById('uploadAudioInput').files[0];
      const coverFile = document.getElementById('uploadCoverInput').files[0] || null;
      const title = document.getElementById('uploadTitleInput').value.trim();
      const artist = document.getElementById('uploadArtistInput').value.trim();
      const genre = els.uploadGenreSelect.value || 'Pop';
      const targetPlaylistId = els.uploadPlaylistSelect.value;

      if (!audioFile || !title || !artist) return;

      // Measure real audio duration cleanly
      const tempUrl = URL.createObjectURL(audioFile);
      const measuredDuration = await new Promise((resolve) => {
        const probe = new Audio();
        probe.preload = 'metadata';
        probe.src = tempUrl;
        probe.onloadedmetadata = () => resolve(Number.isFinite(probe.duration) ? probe.duration : 0);
        probe.onerror = () => resolve(0);
      });

      const id = `upl-${Date.now()}`;
      const record = {
        id,
        title,
        artist,
        genre,
        duration: measuredDuration,
        audioBlob: audioFile,
        coverBlob: coverFile,
        createdAt: Date.now()
      };

      try {
        await saveUploadedTrackToDB(record);
      } catch (err) {
        console.warn('IndexedDB save failed, keeping in memory for this session:', err);
      }

      const coverUrl = coverFile ? URL.createObjectURL(coverFile) : 'assets/covers/cover-05.svg';
      state.objectUrls.push(tempUrl);
      if (coverFile) state.objectUrls.push(coverUrl);

      const newTrack = {
        id,
        title,
        artist,
        album: 'User Upload',
        genre,
        tags: [genre, 'Uploaded'],
        bpm: 120,
        duration: measuredDuration,
        src: tempUrl,
        cover: coverUrl,
        accent: '#4facfe',
        accentSecondary: '#a855f7',
        isTrending: false,
        isPopular: false,
        isNew: true,
        demoPlays: 0,
        releaseDate: new Date().toISOString().slice(0, 10),
        sourceType: 'uploaded'
      };

      state.tracks.unshift(newTrack);
      if (targetPlaylistId) addTrackToPlaylist(targetPlaylistId, id);

      e.target.reset();
      els.uploadCoverPreview.src = 'assets/covers/cover-05.svg';
      uploadModal.hide();
      showToast(t('toastTrackSaved'), 'success');
      refreshActiveView();
      loadTrack(id, true, state.tracks.map(tr => tr.id));
    });

    // Playlist Create/Rename Form
    document.getElementById('createPlaylistBtn').addEventListener('click', () => openPlaylistModal());
    document.getElementById('quickCreatePlaylistBtn').addEventListener('click', () => openPlaylistModal());
    document.getElementById('playlistForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('playlistEditId').value;
      const name = document.getElementById('playlistNameInput').value.trim();
      const description = document.getElementById('playlistDescInput').value.trim();
      if (!name) return;

      if (editId) {
        const pl = state.playlists.find(p => p.id === editId);
        if (pl) {
          pl.name = name;
          pl.description = description;
          showToast(t('toastPlRenamed'), 'success');
        }
      } else {
        const newPl = {
          id: `pl-${Date.now()}`,
          name,
          description,
          trackIds: [],
          createdAt: Date.now()
        };
        state.playlists.unshift(newPl);
        state.activePlaylistId = newPl.id;
        showToast(t('toastPlCreated'), 'success');
      }

      saveState();
      playlistModal.hide();
      renderSidebarPlaylists();
      if (state.view === 'playlists') renderPlaylistsView();
      if (state.view === 'library' && state.libraryTab === 'playlists') renderLibrary();
    });

    // HTML5 Audio Events
    audio.addEventListener('timeupdate', updateTimeUI);
    audio.addEventListener('loadedmetadata', () => {
      const tr = getTrackById(state.currentTrackId);
      if (tr && Number.isFinite(audio.duration) && audio.duration > 0) {
        tr.duration = audio.duration;
      }
      updateTimeUI();
    });
    audio.addEventListener('ended', () => nextTrack(true));
    audio.addEventListener('error', () => {
      state.isPlaying = false;
      updatePlayerUI();
      showToast(t('toastAudioError'), 'danger');
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
        if (e.key === 'Escape') e.target.blur();
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === '/') {
        e.preventDefault();
        els.globalSearch.focus();
      } else if (e.key === '?') {
        shortcutsModal.show();
      } else if (e.key === 'Escape') {
        toggleFullscreen(false);
        toggleQueueDrawer(false);
      } else if (e.key.toLowerCase() === 'n' || (e.shiftKey && e.key === 'ArrowRight')) {
        e.preventDefault();
        nextTrack(false);
      } else if (e.key.toLowerCase() === 'p' || (e.shiftKey && e.key === 'ArrowLeft')) {
        e.preventDefault();
        prevTrack();
      } else if (e.key === 'ArrowRight') {
        if (Number.isFinite(audio.duration)) {
          audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
          updateTimeUI();
        }
      } else if (e.key === 'ArrowLeft') {
        audio.currentTime = Math.max(0, audio.currentTime - 5);
        updateTimeUI();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setVolume(state.volume + 0.08);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setVolume(state.volume - 0.08);
      } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key.toLowerCase() === 's') {
        toggleShuffle();
      } else if (e.key.toLowerCase() === 'r') {
        cycleRepeat();
      } else if (e.key.toLowerCase() === 'l') {
        toggleFavorite(state.currentTrackId);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    });
  }

  // ============================================================
  // 13. INITIALIZATION
  // ============================================================
  async function init() {
    uploadModal = new bootstrap.Modal(document.getElementById('uploadModal'));
    playlistModal = new bootstrap.Modal(document.getElementById('playlistModal'));
    playlistPickerModal = new bootstrap.Modal(document.getElementById('playlistPickerModal'));
    eqModal = new bootstrap.Modal(document.getElementById('eqModal'));
    shortcutsModal = new bootstrap.Modal(document.getElementById('shortcutsModal'));

    loadState();
    await loadUploadedTracksFromDB();

    applyTheme(state.theme);
    applyLanguage(state.lang);

    const initialTrack = getTrackById(state.currentTrackId) || state.tracks[0];
    if (initialTrack) {
      loadTrack(initialTrack.id, false, state.tracks.map(tr => tr.id), false);
    }

    bindEvents();
    renderSidebarPlaylists();
    renderHome();
    renderEqSliders();
    requestAnimationFrame(renderVisualizers);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
