(() => {
  const config = window.NEON_CONFIG || {};
  const audio = document.getElementById("radio-audio");
  const playButton = document.getElementById("play-button");
  const status = document.getElementById("player-status");
  const title = document.getElementById("song-title");
  const artist = document.getElementById("song-artist");
  const historyList = document.getElementById("history-list");

  audio.src = config.streamUrl || "";
  document.getElementById("year").textContent = new Date().getFullYear();

  if (config.contactEmail) {
    const contact = document.getElementById("contact-link");
    contact.href = `mailto:${config.contactEmail}`;
    contact.textContent = "CONTACT THE STATION";
  } else {
    document.getElementById("contact-link").hidden = true;
  }

  playButton.addEventListener("click", async () => {
    if (!config.streamUrl || config.streamUrl.includes("YOUR-AZURACAST-HOST")) {
      status.textContent = "ADD YOUR AZURACAST STREAM URL IN config.js";
      return;
    }
    if (audio.paused) {
      try {
        await audio.play();
        playButton.textContent = "Ⅱ PAUSE";
        status.textContent = "ON AIR";
      } catch (error) {
        status.textContent = "UNABLE TO PLAY — CHECK STREAM URL";
      }
    } else {
      audio.pause();
      playButton.textContent = "▶ LISTEN LIVE";
      status.textContent = "PAUSED";
    }
  });

  audio.addEventListener("playing", () => {
    playButton.textContent = "Ⅱ PAUSE";
    status.textContent = "ON AIR";
  });
  audio.addEventListener("pause", () => {
    playButton.textContent = "▶ LISTEN LIVE";
    if (!audio.ended) status.textContent = "PAUSED";
  });
  audio.addEventListener("error", () => {
    status.textContent = "STREAM CONNECTION ERROR";
  });

  async function updateNowPlaying() {
    if (!config.nowPlayingUrl || config.nowPlayingUrl.includes("YOUR-AZURACAST-HOST")) {
      title.textContent = "NEON DRIVE FM";
      artist.textContent = "Add your AzuraCast API URL in config.js";
      return;
    }
    try {
      const response = await fetch(config.nowPlayingUrl, { cache: "no-store" });
      if (!response.ok) throw new Error("API unavailable");
      const data = await response.json();
      const song = data.now_playing?.song || {};
      title.textContent = song.title || "NEON DRIVE FM";
      artist.textContent = song.artist || "24/7 Synthwave Radio";

      const tracks = data.song_history || [];
      historyList.replaceChildren();
      if (!tracks.length) {
        historyList.innerHTML = "<li>Recently played tracks will appear here.</li>";
      } else {
        tracks.slice(0, 5).forEach(item => {
          const li = document.createElement("li");
          const s = item.song || {};
          li.textContent = [s.artist, s.title].filter(Boolean).join(" — ") || "Unknown track";
          historyList.appendChild(li);
        });
      }
    } catch (error) {
      artist.textContent = "Live radio is ready when the station feed is connected.";
    }
  }

  updateNowPlaying();
  window.setInterval(updateNowPlaying, 30000);
})();
