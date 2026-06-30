(function() {
  
  // SONG LIST (20 songs)
  const songs = [
    { id: 0, title: "Hum", artist: "Murtaza Qizilbash", src: "music/hum.mp3", cover: "images/hum.jpg" },
    { id: 1, title: "Tum", artist: "Murtaza Qizilbash", src: "music/tum.mp3", cover: "images/tum.jpg" },
    { id: 2, title: "Woh", artist: "Murtaza Qizilbash", src: "music/woh.mp3", cover: "images/woh.jpg" },
    { id: 3, title: "Khat", artist: "Navjot Ahuja", src: "music/khat.mp3", cover: "images/khat.jpg" },
    { id: 4, title: "Chalo door kahin", artist: "Samar Jafri", src: "music/chalo door kahin.mp3", cover: "images/chalo door kahin.jpg" },
    { id: 5, title: "Khasara", artist: "Abdul Hannan, Samar Jafri", src: "music/khasara.mp3", cover: "images/khasara.jpg" },
    { id: 6, title: "Khwaab", artist: "Ahmad Hassan", src: "music/khwaab.mp3", cover: "images/khwaab.jpg" },
    { id: 7, title: "Bairan", artist: "Banjaare", src: "music/bairan.mp3", cover: "images/bairan.jpg" },
    { id: 8, title: "Raabta", artist: "Pritam, Arijit Singh", src: "music/raabta.mp3", cover: "images/raabta.jpg" },
    { id: 9, title: "Darkhaast", artist: "Mithoon, Arijit Singh, Sunidhi Chauhan, Sayeed Quadri", src: "music/darkhaast.mp3", cover: "images/darkhaast.jpg" },
    { id: 10, title: "Sahiba", artist: "Jasleen Royal, Stebin Ben", src: "music/sahiba.mp3", cover: "images/sahiba.jpg" },
    { id: 11, title: "Tu jaane na", artist: "Pritam, Atif Aslam", src: "music/tu jaane na.mp3", cover: "images/tu jaane na.jpg" },
    { id: 12, title: "Toota Jo kabhi tara", artist: "Sumedha Karmahe, Atif Aslam", src: "music/toota jo kabhi tara.mp3", cover: "images/toota jo kabhi tara.jpg" },
    { id: 13, title: "Har bar", artist: "Murtaza Qizilbash, Samar Jafri", src: "music/har bar.mp3", cover: "images/har bar.jpg" },
    { id: 14, title: "Mat aazma re", artist: "Pritam, KK, Sayeed Quadri", src: "music/mat aazma re.mp3", cover: "images/mat aazma re.jpg" },
    { id: 15, title: "Heer", artist: "Ali & Shjr, Haider Ali, Ali Raza", src: "music/heer.mp3", cover: "images/heer.jpg" },
    { id: 16, title: "Humraah", artist: "Sachet Tandon", src: "music/humraah.mp3", cover: "images/humraah.jpg" },
    { id: 17, title: "Sun Saiyan", artist: "Masroor Fateh Ali Khan", src: "music/sun saiyan.mp3", cover: "images/sun saiyan.jpg" },
    { id: 18, title: "Hai sham tu tareef mai", artist: "Arko, Jubin Nautiyal", src: "music/hai sham tu tareef mai.mp3", cover: "images/hai sham tu tareef mai.jpg" },
    { id: 19, title: "Teri jhuki nazar", artist: "Pritam, Shafqat Amanat Ali, Sayeed Quadri", src: "music/teri jhuki nazar.mp3", cover: "images/teri jhuki nazar.jpg" }
  ];
  
  // DOM REFS
  const audio = document.getElementById('audio');
  const cover = document.getElementById('cover');
  const title = document.getElementById('title');
  const artist = document.getElementById('artist');
  const playBtn = document.getElementById('play');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const progress = document.getElementById('progress');
  const currentTimeSpan = document.getElementById('currentTime');
  const durationSpan = document.getElementById('duration');
  const volumeSlider = document.getElementById('volume');
  const playlistEl = document.getElementById('playlist');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const likeBtn = document.getElementById('likeCurrentSong');
  const likedContainer = document.getElementById('likedSongs');
  const loopBtn = document.getElementById('loopBtn');

  const homeBtn = document.getElementById('homeBtn');
  const libraryBtn = document.getElementById('libraryBtn');
  const likedBtn = document.getElementById('likedBtn');
  const homePage = document.getElementById('homePage');
  const libraryPage = document.getElementById('libraryPage');
  const likedPage = document.getElementById('likedPage');
  const menuItems = document.querySelectorAll('.menu li');


  // VARIABLES
  let currentSong = 0;
  let isPlaying = false;
  let likedSongs = [];
  let currentSearchQuery = "";
  let loopMode = 0; // 0 = off, 1 = loop all, 2 = loop one

  // LOOP FUNCTIONALITY
  function updateLoopButton() {
    loopBtn.classList.remove('active', 'active-one');
    if (loopMode === 0) {
      loopBtn.innerHTML = '<i class="fa-solid fa-repeat"></i>';
      loopBtn.title = 'Loop: Off';
    } else if (loopMode === 1) {
      loopBtn.classList.add('active');
      loopBtn.innerHTML = '<i class="fa-solid fa-repeat"></i>';
      loopBtn.title = 'Loop: All';
    } else if (loopMode === 2) {
      loopBtn.classList.add('active-one');
      loopBtn.innerHTML = '<i class="fa-solid fa-repeat"></i>';
      loopBtn.title = 'Loop: One';
    }
  }

  loopBtn.addEventListener('click', () => {
    loopMode = (loopMode + 1) % 3;
    updateLoopButton();
  });


  // CORE FUNCTIONS
  function loadSong(index) {
    const s = songs[index];
    title.textContent = s.title;
    artist.textContent = s.artist;
    cover.src = s.cover;
    audio.src = s.src;
    audio.load();
    updatePlaylistActive();
    updateLikeButton();
  }

  function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    cover.classList.add('rotate');
    const container = document.querySelector('.cover-container');
    if (container) container.classList.remove('paused');
  }

  function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    cover.classList.remove('rotate');
    const container = document.querySelector('.cover-container');
    if (container) container.classList.add('paused');
  }

  function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    playSong();
    updatePlaylistActive();
    updateLikeButton();
  }

  function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    playSong();
    updatePlaylistActive();
    updateLikeButton();
  }

  // EVENT LISTENERS
  playBtn.addEventListener('click', () => {
    if (isPlaying) pauseSong();
    else playSong();
  });

  nextBtn.addEventListener('click', nextSong);
  prevBtn.addEventListener('click', prevSong);

  audio.addEventListener('ended', () => {
    if (loopMode === 2) {
      playSong();
    } else {
      nextSong();
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    durationSpan.textContent = formatTime(audio.duration);
    progress.max = Math.floor(audio.duration);
  });

  audio.addEventListener('timeupdate', () => {
    progress.value = Math.floor(audio.currentTime);
    currentTimeSpan.textContent = formatTime(audio.currentTime);
  });

  progress.addEventListener('input', () => {
    audio.currentTime = progress.value;
  });

  volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
  });


  function formatTime(sec) {
    if (isNaN(sec) || !isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' + s : s}`;
  }

  // PLAYLIST
  function renderPlaylist() {
    playlistEl.innerHTML = '';
    songs.forEach((song, index) => {
      const li = document.createElement('li');
      li.className = 'song' + (index === currentSong ? ' active-song' : '');
      li.dataset.index = index;
      const time = (index % 5 === 0) ? '3:45' : (index % 3 === 0) ? '4:10' : '3:55';
      li.innerHTML = `
        <img src="${song.cover}" class="song-img" alt="${song.title}">
        <div class="song-details">
          <span class="song-title">${song.title}</span>
          <small>${song.artist}</small>
        </div>
        <span class="song-time">${time}</span>
        <button class="song-like" data-index="${index}"><i class="fa-regular fa-heart"></i></button>
      `;
      playlistEl.appendChild(li);

      li.addEventListener('click', (e) => {
        if (e.target.closest('.song-like')) return;
        currentSong = index;
        loadSong(currentSong);
        playSong();
        updatePlaylistActive();
        updateLikeButton();
      });

      const likeBtnEl = li.querySelector('.song-like');
      likeBtnEl.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleLike(songs[index].id);
      });
    });
    updatePlaylistActive();
    updateLikeButton();
  }

  function updatePlaylistActive() {
    document.querySelectorAll('.song').forEach((el, i) => {
      el.classList.toggle('active-song', i === currentSong);
    });
  }


  // LIKE SYSTEM
  function toggleLike(songId) {
    const idx = likedSongs.indexOf(songId);
    if (idx === -1) likedSongs.push(songId);
    else likedSongs.splice(idx, 1);
    updateLikeButton();
    updateLikedSongs();
  }

  function isLiked(songId) { return likedSongs.includes(songId); }

  function updateLikeButton() {
    const id = songs[currentSong].id;
    const liked = isLiked(id);
    const icon = likeBtn.querySelector('i');
    if (liked) {
      icon.className = 'fa-solid fa-heart';
      likeBtn.classList.add('liked');
    } else {
      icon.className = 'fa-regular fa-heart';
      likeBtn.classList.remove('liked');
    }

    document.querySelectorAll('.song-like').forEach((btn, idx) => {
      const heart = btn.querySelector('i');
      const sid = songs[idx].id;
      if (isLiked(sid)) {
        heart.className = 'fa-solid fa-heart';
        btn.classList.add('liked');
      } else {
        heart.className = 'fa-regular fa-heart';
        btn.classList.remove('liked');
      }
    });
  }

  function updateLikedSongs() {
    if (!likedContainer) return;
    if (likedSongs.length === 0) {
      likedContainer.innerHTML = `<div style="text-align:center;padding:40px 20px;color:#a8a8b6;"><i class="fa-regular fa-heart" style="font-size:44px;margin-bottom:16px;display:block;"></i><h3>No liked songs yet</h3><p>❤️ Start liking your favourites</p></div>`;
      return;
    }
    let html = '<ul>';
    likedSongs.forEach(id => {
      const s = songs.find(ss => ss.id === id);
      if (s) {
        html += `<li style="display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
          <img src="${s.cover}" style="width:48px;height:48px;border-radius:10px;object-fit:cover;">
          <div style="flex:1;"><strong>${s.title}</strong><br><small style="color:#a8a8b6;">${s.artist}</small></div>
          <button onclick="window.removeLikedSong(${s.id})" style="background:none;border:none;color:#ff4d6d;font-size:20px;cursor:pointer;"><i class="fa-solid fa-heart"></i></button>
        </li>`;
      }
    });
    html += '</ul>';
    likedContainer.innerHTML = html;
  }

  window.removeLikedSong = function(songId) {
    const idx = likedSongs.indexOf(songId);
    if (idx !== -1) {
      likedSongs.splice(idx, 1);
      updateLikeButton();
      updateLikedSongs();
    }
  };

  likeBtn.addEventListener('click', () => {
    toggleLike(songs[currentSong].id);
  });

  // LIBRARY
  function renderLibrary() {
    const ul = document.getElementById('libraryList');
    if (!ul) return;
    ul.innerHTML = songs.map(s => `<li>🎵 ${s.title} — ${s.artist}</li>`).join('');
    document.getElementById('totalSongs').textContent = songs.length;
  }

  // SEARCH 
  function performSearch(query) {
    const val = query.toLowerCase().trim();
    currentSearchQuery = val;
    searchResults.innerHTML = '';
    if (val === '') {
      searchResults.style.display = 'none';
      document.querySelectorAll('.song').forEach(el => el.style.display = 'flex');
      return;
    }

    const matched = songs.filter(s => s.title.toLowerCase().includes(val) || s.artist.toLowerCase().includes(val));

    document.querySelectorAll('.song').forEach(el => {
      const t = el.querySelector('.song-title')?.textContent?.toLowerCase() || '';
      const a = el.querySelector('small')?.textContent?.toLowerCase() || '';
      el.style.display = (t.includes(val) || a.includes(val)) ? 'flex' : 'none';
    });

    if (matched.length) {
      searchResults.style.display = 'block';
      matched.forEach(s => {
        const card = document.createElement('div');
        card.className = 'search-card';
        card.innerHTML = `<img src="${s.cover}"><div><h3>${s.title}</h3><p>${s.artist}</p></div>`;
        card.addEventListener('click', () => {
          const idx = songs.indexOf(s);
          if (idx > -1) { currentSong = idx; loadSong(currentSong); playSong(); updatePlaylistActive(); updateLikeButton(); }
          searchResults.style.display = 'none';
          searchInput.value = '';
          document.querySelectorAll('.song').forEach(el => el.style.display = 'flex');
          currentSearchQuery = '';
        });
        searchResults.appendChild(card);
      });
    } else {
      searchResults.style.display = 'block';
      searchResults.innerHTML = `<div style="text-align:center;padding:30px;color:#a8a8b6;"><i class="fa-solid fa-music" style="font-size:36px;display:block;margin-bottom:12px;"></i><h3>No results</h3><p>Try a different keyword</p></div>`;
    }
  }

  searchInput.addEventListener('input', function() { performSearch(this.value); });

  // NAVIGATION
  function showPage(page) {
    [homePage, libraryPage, likedPage].forEach(p => p.classList.remove('active-page'));
    page.classList.add('active-page');
    if (page !== homePage) searchResults.style.display = 'none';
    else if (currentSearchQuery) performSearch(currentSearchQuery);
  }

  homeBtn.addEventListener('click', () => { showPage(homePage); menuItems.forEach(m => m.classList.remove('active')); homeBtn.classList.add('active'); });
  libraryBtn.addEventListener('click', () => { showPage(libraryPage); menuItems.forEach(m => m.classList.remove('active')); libraryBtn.classList.add('active'); renderLibrary(); });
  likedBtn.addEventListener('click', () => { showPage(likedPage); menuItems.forEach(m => m.classList.remove('active')); likedBtn.classList.add('active'); updateLikedSongs(); });

  // THEME
  const themeBtn = document.getElementById('themeBtn');
  let darkMode = true;
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    darkMode = !darkMode;
    themeBtn.innerHTML = darkMode ? '<i class="fa-solid fa-moon"></i><span>Dark Mode</span>' : '<i class="fa-solid fa-sun"></i><span>Light Mode</span>';
  });

  // SIDEBAR 

  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  function isMobile() { return window.innerWidth <= 992; }

  function closeSidebarLocal() {
    if (isMobile()) {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function toggleSidebarLocal() {
    if (isMobile()) {
      if (sidebar.classList.contains('active')) {
        closeSidebarLocal();
      } else {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    } else {
      sidebar.style.display = (sidebar.style.display === 'none') ? 'flex' : 'none';
    }
  }

  overlay.addEventListener('click', closeSidebarLocal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sidebar.classList.contains('active')) closeSidebarLocal(); });

  document.querySelectorAll('.menu li').forEach(item => {
    item.addEventListener('click', () => { if (isMobile() && sidebar.classList.contains('active')) closeSidebarLocal(); });
  });

  window.addEventListener('resize', () => {
    if (!isMobile() && sidebar.classList.contains('active')) {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      sidebar.style.display = 'flex';
    }
  });

  // KEYBOARD SHORTCUTS

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') { e.preventDefault(); isPlaying ? pauseSong() : playSong(); }
    if (e.code === 'ArrowRight') nextSong();
    if (e.code === 'ArrowLeft') prevSong();
  });


  // INIT

  renderPlaylist();
  renderLibrary();
  loadSong(0);
  updateLikedSongs();
  updateLoopButton();

  window.addEventListener('load', () => {
    if (!isMobile()) sidebar.style.display = 'flex';
    updateLikedSongs();
  });

})();

// SIDEBAR 

window.closeSidebarNow = function() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (window.innerWidth <= 992) {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
};

window.toggleSidebarNow = function() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (window.innerWidth <= 992) {
    if (sidebar.classList.contains('active')) {
      window.closeSidebarNow();
    } else {
      sidebar.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  } else {
    sidebar.style.display = (sidebar.style.display === 'none') ? 'flex' : 'none';
  }
};