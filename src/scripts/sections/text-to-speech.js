document.addEventListener("DOMContentLoaded", function () {
  const playBtn = document.getElementById("play");
  const pauseBtn = document.getElementById("pause");
  const settingsBtn = document.getElementById("settings");
  const progressRange = document.getElementById("progressRange");
  const progressFill = document.getElementById("progressFill");

  if (!playBtn || !pauseBtn) {
    console.log("Кнопки управления спикером не найдены");
    return;
  }

  if (!("speechSynthesis" in window)) {
    console.warn("Ваш браузер не поддерживает Text-to-Speech");
    playBtn.disabled = true;
    pauseBtn.disabled = true;
    playBtn.title = "Ваш браузер не поддерживает озвучивание текста";
    return;
  }

  let isPlaying = false;
  let isPaused = false;
  let currentUtterance = null;
  let allText = "";
  let textLength = 0;
  let currentProgress = 0;
  let speechStartTime = 0;
  let speechTimer = null;
  let estimatedTotalTime = 0;
  let remainingText = "";

  function getAllText() {
    const textContainer = document.querySelector(".service__text");
    if (!textContainer) return "";

    const paragraphs = textContainer.querySelectorAll("p");
    const text = Array.from(paragraphs)
      .map((p) => p.textContent.trim())
      .filter((text) => text.length > 0)
      .join(" ");

    const words = text.length / 5;
    estimatedTotalTime = (words / 150) * 60;

    return text;
  }

  function initSpeech() {
    allText = getAllText();
    textLength = allText.length;

    if (allText.length === 0) {
      console.warn("Текст для озвучивания не найден");
      playBtn.disabled = true;
      return;
    }

    resetSpeech();
  }

  function resetSpeech() {
    isPlaying = false;
    isPaused = false;
    currentProgress = 0;
    updateProgressDisplay();
  }

  function updateProgressDisplay() {
    if (!progressRange || !progressFill) return;

    progressRange.value = currentProgress;
    progressFill.style.width = `${currentProgress}%`;

    const progressBar = document.querySelector(".service__screen-speaker-progress");
    if (progressBar) {
      progressBar.style.setProperty("--progress", `${currentProgress}%`);
    }
  }

  function startProgressTimer() {
    if (speechTimer) clearInterval(speechTimer);

    const startProgress = currentProgress;
    const progressIncrement = (100 - startProgress) / (estimatedTotalTime * 10);

    speechTimer = setInterval(() => {
      if (isPlaying && !isPaused) {
        currentProgress = Math.min(100, currentProgress + progressIncrement);
        updateProgressDisplay();

        if (currentProgress >= 100) {
          stopSpeech();
        }
      }
    }, 100);
  }

  function speakText() {
    if (allText.length === 0 || currentProgress >= 100) {
      resetSpeech();
      return;
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }

    const charsCompleted = Math.floor((currentProgress / 100) * textLength);
    remainingText = allText.substring(charsCompleted);

    if (remainingText.length === 0) {
      resetSpeech();
      return;
    }

    currentUtterance = new SpeechSynthesisUtterance(remainingText);

    currentUtterance.lang = "ru-RU";
    currentUtterance.rate = 1.0;
    currentUtterance.pitch = 1.0;
    currentUtterance.volume = 1.0;

    currentUtterance.onstart = function () {
      isPlaying = true;
      isPaused = false;
      speechStartTime = Date.now();
      startProgressTimer();
    };

    currentUtterance.onend = function () {
      isPlaying = false;
      isPaused = false;
      currentProgress = 100;
      updateProgressDisplay();
      clearInterval(speechTimer);
    };

    currentUtterance.onerror = function (event) {
      console.error("Ошибка озвучивания:", event.error);
      isPlaying = false;
      isPaused = false;
      clearInterval(speechTimer);
    };

    currentUtterance.onpause = function () {
      isPaused = true;
      clearInterval(speechTimer);
    };

    currentUtterance.onresume = function () {
      isPaused = false;
      startProgressTimer();
    };

    window.speechSynthesis.speak(currentUtterance);
  }

  function pauseSpeech() {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      isPaused = true;
      clearInterval(speechTimer);
    }
  }

  function resumeSpeech() {
    if (window.speechSynthesis.speaking && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      isPaused = false;
      startProgressTimer();
    }
  }

  function stopSpeech() {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }

    isPlaying = false;
    isPaused = false;
    clearInterval(speechTimer);
  }

  function handlePlay() {
    if (isPaused) {
      resumeSpeech();
    } else if (!isPlaying) {
      speakText();
    }
  }

  function handlePause() {
    if (isPlaying && !isPaused) {
      pauseSpeech();
    }
  }

  function seekToPosition(value) {
    const newProgress = parseInt(value);

    currentProgress = newProgress;
    updateProgressDisplay();

    if (isPlaying) {
      stopSpeech();

      setTimeout(() => {
        speakText();
      }, 50);
    }
  }

  function openSettings() {
    const voices = window.speechSynthesis.getVoices();
    const russianVoices = voices.filter((voice) => voice.lang.startsWith("ru"));

    if (russianVoices.length === 0) {
      alert("Русские голоса не найдены. Используется голос по умолчанию.");
      return;
    }

    const voiceNames = russianVoices.map((voice) => voice.name).join("\n");
    alert(
      `Доступные русские голоса:\n\n${voiceNames}\n\nДля смены голоса используйте настройки системы.`
    );
  }

  initSpeech();

  playBtn.addEventListener("click", handlePlay);
  pauseBtn.addEventListener("click", handlePause);
  settingsBtn.addEventListener("click", openSettings);

  if (progressRange) {
    let isDragging = false;
    let lastSeekValue = 0;

    progressRange.addEventListener("input", function () {
      isDragging = true;
      const value = this.value;
      lastSeekValue = value;

      if (progressFill) {
        progressFill.style.width = `${value}%`;
      }
    });

    progressRange.addEventListener("change", function () {
      if (isDragging) {
        isDragging = false;
        seekToPosition(this.value);
      }
    });

    progressRange.addEventListener("touchstart", function () {
      isDragging = true;
    });

    progressRange.addEventListener("touchend", function () {
      if (isDragging) {
        isDragging = false;
        seekToPosition(lastSeekValue);
      }
    });

    progressRange.addEventListener("click", function (e) {
      if (!isDragging) {
        const rect = this.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        const value = Math.round(percent * 100);

        this.value = value;
        seekToPosition(value);
      }
    });
  }

  window.speechSynthesis.onvoiceschanged = function () {
    initSpeech();
  };

  window.addEventListener("beforeunload", function () {
    stopSpeech();
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      pauseSpeech();
    }
  });

  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      stopSpeech();
      resetSpeech();
    }
  });
});
