/* ==========================================
   NATAL 2026 - WILSON & CLEIDE
   BELÉM HISTÓRICA + FUTURISTA 3D
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. MENSAGENS DOS PLANOS DE DEUS
  // =====================================

  const plans = [
    {
      title: "Um futuro de esperança",
      verse: "Porque sou eu que conheço os planos que tenho para vocês, diz o Senhor, planos de fazê-los prosperar e não de lhes causar dano, planos de dar-lhes esperança e um futuro.",
      reference: "Jeremias 29:11",
      message: "Neste Natal, lembre-se de que Deus conhece cada detalhe da sua caminhada. Mesmo quando não conseguimos compreender o caminho, podemos confiar que Ele continua cuidando de nós. Que o novo ano seja repleto de esperança, fé e bênçãos para você e sua família."
    },
    {
      title: "Fé que fortalece",
      verse: "Tudo é possível ao que crê.",
      reference: "Marcos 9:23",
      message: "A fé nos ensina a olhar além das dificuldades. Quando entregamos nossos caminhos a Deus, encontramos coragem para continuar e esperança para vencer. Que neste Natal sua fé seja renovada e que nunca faltem motivos para acreditar nas promessas do Senhor."
    },
    {
      title: "Amor para sua família",
      verse: "Acima de tudo, porém, revistam-se do amor, que é o elo perfeito.",
      reference: "Colossenses 3:14",
      message: "O Natal nos lembra do amor de Deus, demonstrado por meio de Jesus Cristo. Que o amor, o respeito, o perdão e a união estejam presentes em sua casa. Que cada família seja fortalecida pela presença de Deus e que nunca falte carinho entre aqueles que caminham juntos."
    },
    {
      title: "Força para continuar",
      verse: "Tudo posso naquele que me fortalece.",
      reference: "Filipenses 4:13",
      message: "Existem momentos em que a caminhada parece difícil, mas Deus nos dá forças para seguir. Não desista dos seus sonhos e continue confiando no Senhor. Que neste Natal seu coração receba ânimo, coragem e determinação para viver tudo aquilo que Deus preparou."
    },
    {
      title: "Paz em seu lar",
      verse: "Deixo-lhes a paz; a minha paz lhes dou. Não a dou como o mundo a dá.",
      reference: "João 14:27",
      message: "Que a paz de Jesus esteja em cada cômodo da sua casa e em cada coração da sua família. Que as preocupações deem lugar à confiança, que as tristezas encontrem consolo e que a presença de Deus seja a maior alegria do seu lar."
    }
  ];

  // =====================================
  // 2. MENU PARA CELULAR
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );
    });

    navigation.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {
        navigation.classList.remove("open");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );
      });

    });
  }

  // =====================================
  // 3. ALTERNAR ENTRE OS DOIS CENÁRIOS
  // =====================================

  const sceneButtons = document.querySelectorAll(".scene-button");

  const historicalScene = document.getElementById("historicalScene");
  const futuristicScene = document.getElementById("futuristicScene");

  function selectScene(sceneName) {

    sceneButtons.forEach(button => {
      const selected = button.dataset.scene === sceneName;

      button.classList.toggle("active", selected);

      button.setAttribute(
        "aria-pressed",
        String(selected)
      );
    });

    if (historicalScene) {
      historicalScene.classList.toggle(
        "active",
        sceneName === "historical"
      );
    }

    if (futuristicScene) {
      futuristicScene.classList.toggle(
        "active",
        sceneName === "futuristic"
      );
    }

  }

  sceneButtons.forEach(button => {

    button.addEventListener("click", () => {
      selectScene(button.dataset.scene);
    });

  });

  // Começar mostrando a Belém histórica.
  selectScene("historical");

  // =====================================
  // 4. ABRIR E FECHAR AS MENSAGENS
  // =====================================

  const modal = document.getElementById("messageModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalVerse = document.getElementById("modalVerse");
  const modalReference = document.getElementById("modalReference");
  const modalMessage = document.getElementById("modalMessage");

  const modalClose = document.getElementById("modalClose");
  const modalOk = document.getElementById("modalOk");
  const modalBackdrop = document.getElementById("modalBackdrop");

  let lastFocusedElement = null;

  function openMessage(index) {

    const plan = plans[index];

    if (!plan || !modal) return;

    lastFocusedElement = document.activeElement;

    modalTitle.textContent = plan.title;
    modalVerse.textContent = `“${plan.verse}”`;
    modalReference.textContent = plan.reference;
    modalMessage.textContent = plan.message;

    modal.classList.add("active");

    modal.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.style.overflow = "hidden";

    if (modalClose) {
      modalClose.focus();
    }
  }

  function closeMessage() {

    if (!modal) return;

    modal.classList.remove("active");

    modal.setAttribute(
      "aria-hidden",
      "true"
    );

    document.body.style.overflow = "";

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".plan-card").forEach(card => {

    card.addEventListener("click", () => {

      const index = Number(card.dataset.plan);

      openMessage(index);

    });

  });

  modalClose?.addEventListener("click", closeMessage);
  modalOk?.addEventListener("click", closeMessage);
  modalBackdrop?.addEventListener("click", closeMessage);

  document.addEventListener("keydown", event => {

    if (
      event.key === "Escape" &&
      modal?.classList.contains("active")
    ) {
      closeMessage();
    }

  });

  // =====================================
  // 5. CONTAGEM REGRESSIVA PARA O NATAL
  // =====================================

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  function updateCountdown() {

    // Natal: 25 de dezembro de 2026.
    const christmas = new Date(
      2026, 11, 25, 0, 0, 0
    ).getTime();

    const now = Date.now();

    let difference = Math.max(
      0,
      christmas - now
    );

    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    if (daysElement) {
      daysElement.textContent = String(days).padStart(2, "0");
    }

    if (hoursElement) {
      hoursElement.textContent = String(hours).padStart(2, "0");
    }

    if (minutesElement) {
      minutesElement.textContent = String(minutes).padStart(2, "0");
    }

    if (secondsElement) {
      secondsElement.textContent = String(seconds).padStart(2, "0");
    }
  }

  updateCountdown();

  setInterval(updateCountdown, 1000);

  // =====================================
  // 6. MÚSICA DE FUNDO
  // =====================================

  const music = document.getElementById("backgroundMusic");
  const musicButton = document.getElementById("musicButton");
  const musicIcon = document.getElementById("musicIcon");
  const musicText = document.getElementById("musicText");

  let musicPlaying = false;

  function updateMusicButton() {

    if (!musicIcon || !musicText) return;

    if (musicPlaying) {

      musicIcon.textContent = "♫";
      musicText.textContent = "Pausar música";

      musicButton?.setAttribute(
        "aria-label",
        "Pausar música"
      );

    } else {

      musicIcon.textContent = "♫";
      musicText.textContent = "Ativar música";

      musicButton?.setAttribute(
        "aria-label",
        "Ativar música"
      );

    }
  }

  if (musicButton && music) {

    musicButton.addEventListener("click", async () => {

      if (!musicPlaying) {

        try {

          await music.play();

          musicPlaying = true;

        } catch (error) {

          console.warn(
            "Não foi possível reproduzir a música. Verifique o arquivo de áudio.",
            error
          );

          musicPlaying = false;

        }

      } else {

        music.pause();
        musicPlaying = false;

      }

      updateMusicButton();

    });

    music.addEventListener("ended", () => {
      musicPlaying = false;
      updateMusicButton();
    });

    music.addEventListener("error", () => {
      musicPlaying = false;
      updateMusicButton();
    });

  }

  // =====================================
  // 7. BOTÃO VOLTAR AO TOPO
  // =====================================

  const backToTop = document.getElementById("backToTop");

  function checkScroll() {

    if (!backToTop) return;

    if (window.scrollY > 450) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }

  }

  window.addEventListener(
    "scroll",
    checkScroll,
    { passive: true }
  );

  checkScroll();

  backToTop?.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

  // =====================================
  // 8. NEVE ANIMADA
  // =====================================

  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas?.getContext("2d");

  if (canvas && ctx) {

    let width = 0;
    let height = 0;
    let snowflakes = [];

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const snowCount = reduceMotion
      ? 0
      : Math.min(
          100,
          Math.floor(window.innerWidth / 10)
        );

    function createSnowflakes() {

      snowflakes = [];

      for (let i = 0; i < snowCount; i++) {

        snowflakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 2.5 + 0.5,
          speed: Math.random() * 0.8 + 0.3,
          wind: Math.random() * 0.7 - 0.35,
          opacity: Math.random() * 0.6 + 0.2
        });

      }

    }

    function resizeCanvas() {

      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
      );

      createSnowflakes();

    }

    function drawSnow() {

      ctx.clearRect(0, 0, width, height);

      snowflakes.forEach(flake => {

        ctx.beginPath();

        ctx.arc(
          flake.x,
          flake.y,
          flake.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(255,255,255,${flake.opacity})`;

        ctx.fill();

        flake.y += flake.speed;

        flake.x +=
          flake.wind +
          Math.sin(flake.y * 0.01) * 0.3;

        if (flake.y > height + 5) {

          flake.y = -5;
          flake.x = Math.random() * width;

        }

        if (flake.x > width + 5) {
          flake.x = -5;
        }

        if (flake.x < -5) {
          flake.x = width + 5;
        }

      });

      if (!reduceMotion) {
        requestAnimationFrame(drawSnow);
      }

    }

    resizeCanvas();

    if (!reduceMotion) {
      drawSnow();
    }

    window.addEventListener(
      "resize",
      resizeCanvas,
      { passive: true }
    );

  }

  // =====================================
  // 9. INFORMAÇÃO DO RODAPÉ
  // =====================================

  const footerYear = document.querySelector(".footer small");

  if (footerYear) {
    footerYear.setAttribute(
      "title",
      "Projeto especial de Natal 2026"
    );
  }

});