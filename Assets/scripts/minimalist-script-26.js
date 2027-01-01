
  let player;
  let ready = false;
  let isPlaying = false;
  let videoVisible = false;
  let dropdownOpen = false;

  const sequence = [
    "qDC8NSTel7k",
    "ppbw3Yhbiso",
    "AoLxxGy8NCc",
    "7o9eC3Aas_M"
  ];

  let currentIndex = 0;

  function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
      height: '240',
      width: '360',
      videoId: sequence[0],
      events: {
        'onReady': () => {
          ready = true;
          updateMeta();
        },
        'onStateChange': onStateChange
      }
    });
  }

  function onStateChange(e) {
    updateMeta();
    if (e.data === YT.PlayerState.ENDED) {
      nextSong();
    }
  }

  function playSong() {
    if (!ready) return;
    player.loadVideoById(sequence[currentIndex]);
    player.playVideo();
    isPlaying = true;
    document.getElementById("playPauseBtn").textContent = "⏸";
    updateMeta();
  }

  function nextSong() {
    currentIndex = (currentIndex + 1) % sequence.length;
    playSong();
  }

  function prevSong() {
    currentIndex = (currentIndex - 1 + sequence.length) % sequence.length;
    playSong();
  }

  function updateMeta() {
    if (!ready) return;
    const data = player.getVideoData();
    document.getElementById("metaTitle").textContent = "🎵 " + (data.title || "");
    document.getElementById("metaChannel").textContent = "👤 " + (data.author || "");
  }

  document.getElementById("playPauseBtn").onclick = () => {
    if (!ready) return;
    if (!isPlaying) {
      playSong();
    } else {
      player.pauseVideo();
      isPlaying = false;
      document.getElementById("playPauseBtn").textContent = "▶";
    }
  };

  document.getElementById("nextBtn").onclick = nextSong;
  document.getElementById("prevBtn").onclick = prevSong;

  document.getElementById("dropdownToggle").onclick = () => {
    dropdownOpen = !dropdownOpen;
    document.getElementById("playlistLinks").style.display = dropdownOpen ? "block" : "none";
    document.getElementById("dropdownToggle").textContent = dropdownOpen ? "▲" : "▼";
  };

  document.getElementById("tvIcon").onclick = () => {
    videoVisible = !videoVisible;
    document.getElementById("videoWindow").style.display = videoVisible ? "block" : "none";
  };
