// Background music control
document.addEventListener("DOMContentLoaded", function () {
  const audio = document.getElementById("birthdaySong");
  const musicToggle = document.getElementById("musicToggle");
  const PLAY_LABEL = '🔊 Play "Kids"';
  const PAUSE_LABEL = '🔇 Pause "Kids"';
  let isPlaying = false;

  if (audio) {
    audio.volume = 0.25;
    audio.addEventListener("volumechange", () => {
      if (audio.volume > 0.35) {
        audio.volume = 0.35;
      }
    });
  }

  if (audio && musicToggle) {
    // Attempt to play music (requires user interaction)
    musicToggle.addEventListener("click", function () {
      if (!audio) {
        return;
      }

      if (isPlaying) {
        audio.pause();
        musicToggle.textContent = PLAY_LABEL;
        musicToggle.setAttribute("aria-pressed", "false");
        isPlaying = false;
      } else {
        audio
          .play()
          .then(() => {
            audio.volume = Math.min(audio.volume, 0.35);
            musicToggle.textContent = PAUSE_LABEL;
            musicToggle.setAttribute("aria-pressed", "true");
            isPlaying = true;
          })
          .catch((error) => {
            console.log("Audio play failed:", error);
            alert("Please tap the button again to let the music begin.");
          });
      }
    });

    audio.addEventListener("pause", () => {
      if (isPlaying) {
        isPlaying = false;
        musicToggle.textContent = PLAY_LABEL;
        musicToggle.setAttribute("aria-pressed", "false");
      }
    });

    audio.addEventListener("play", () => {
      if (!isPlaying) {
        isPlaying = true;
        musicToggle.textContent = PAUSE_LABEL;
        musicToggle.setAttribute("aria-pressed", "true");
      }
    });
  }

  const translations = {
    en: {
      mainTitle: "Happy Birthday, Mom!",
      messageGreeting: "Dearest Mom,",
      messageParagraph1:
        "On your special day, I want you to know how much you mean to me. You are the gentle breeze that soothes my soul, the warm sunshine that brightens my days, and the steady anchor that keeps me grounded.",
      messageParagraph2: `Your endless love, unwavering support, and countless sacrifices have shaped me into who I am today. Every lesson you've taught me, every hug you've given me, and every prayer you've whispered for me has been a gift beyond measure.`,
      messageParagraph3:
        "You are not just my mother, but my best friend, my mentor, my hero. Your strength inspires me, your wisdom guides me, and your love surrounds me always.",
      messageParagraph4:
        "Thank you for being my safe harbor in life's storms, my greatest cheerleader in moments of triumph, and my constant source of comfort.",
      messageSignature: "With all my love,<br />Htet",
      galleryTitle: "Our Precious Moments",
      captionLove: "Moments of Love",
      captionHero: "Forever My Hero",
      captionMemories: "Timeless Memories",
      captionBond: "Unbreakable Bond",
      videoCaption: "For Mom",
      videoFallbackMessage:
        "If the video takes a moment to appear, you can open it directly:",
      videoFallbackLink: 'Watch "Kids" on YouTube',
      finalMessage:
        "Happy Birthday, Mom — You are my sunshine, my strength, and my forever home.",
    },
    my: {
      mainTitle: "မွေးနေ့မှာပျော်ရွှင်ပါစေ မေမေ။",
      messageGreeting: "အချစ်ဆုံး မေမေ၊",
      messageParagraph1:
        "မေမေ့ရဲ့ မွေးနေ့လေးမှာ မီးမီးအတွက် မေမေကဘယ်လောက်အရေးကြီးလဲဆိုတာ သိစေချင်ပါတယ်။ မေမေက မီးမီးစိတ်ကို သာယာအေးချမ်းစေတဲ့ လေပြေအေးပါပဲ၊ နေရောင်တောက်ပနေသလို မီးမီးရဲ့နေ့စဉ်ကို လင်းလက်စေတယ်၊ အမြဲတမ်း အတည်တကျ ထောက်ပံ့ပေးနေတဲ့ ရပ်တည်မှုပါပဲ။",
      messageParagraph2:
        "မေမေ့ရဲ့ အဆုံးမရှိသော ချစ်ခြင်းမေတ္တာ၊ မရပ်မနား ထောက်ပံ့ပေးမှုတွေအားလုံးကြောင့်ပဲ မီးမီး ဒီနေ့လို ဖြစ်လာခဲ့တာပါ။ မေမေ ပြောပြခဲ့တဲ့ သင်ခန်းစာတိုင်း၊ ပေးခဲ့တဲ့ နွေးထွေးမှုတိုင်းက တန်ဖိုးမဖြတ်နိုင်တဲ့ လက်ဆောင်တွေပါပဲ။",
      messageParagraph3:
        "မေမေက မီးမီးအတွက် မိခင်တစ်ယောက်သာမက၊ ရင်ဖွင့်နိုင်တဲ့ သူငယ်ချင်း၊ လမ်းညွှန်ပေးတဲ့ နတ်ဘုရား၊ ရဲရင့်တဲ့ သူရဲကောင်းပါပဲ။ မေမေ့ရဲ့ အားပေးမှုက မီးမီးကို အားဖြည့်တယ်၊ မေမေ့ရဲ့ ဉာဏ်ပညာက လမ်းညွှန်တယ်၊ မေမေ့ရဲ့ ချစ်ခြင်းက အမြဲတမ်း အိမ်တံခါးလို ပတ်ဝန်းကျင်တစ်ဝိုက်မှာ အကာအကွယ်အနေနဲ့ ရှိနေတယ်။",
      messageParagraph4:
        "ဘဝရဲ့ လှုပ်ရှားထိခိုက်မှုတွေအတွင်းမှာ မေမေက မီးမီးအတွက် တည်ငြိမ်သော ဆိပ်ကမ်းဖြစ်ပြီး၊ အောင်မြင်မှုတိုင်းမှာ လက်ခုပ်သံပေးနေတဲ့ အကောင်းဆုံးသူ၊ အခက်အခဲတိုင်းမှာ အမြဲတမ်း အားကိုးစရာ ဖြစ်ပေးပြီး အေးချမ်းမှု ပေးနေသူပါပဲ။",
      messageSignature: "ချစ်ခင်စွာဖြင့်<br />ထက်",
      galleryTitle: "မီးမီးတို့ရဲ့ အမှတ်တရများ",
      captionLove: "ချစ်ခြင်းမေတ္တာ၏ အမှတ်တရ",
      captionHero: "ထာဝရ စိတ်ကူးယဉ်ရသော သူရဲကောင်း",
      captionMemories: "မမေ့နိုင်သော အမှတ်တရများ",
      captionBond: "မပျောက်ပျက်သော ချစ်ခြင်း",
      videoCaption: "မေမေ အတွက်",
      videoFallbackMessage:
        "ဗီဒီယို ပေါ်လာရန် အချိန်ယူနေပါက အောက်ပါလင့်ကိုနှိပ်ပြီး မျက်နှာချင်းဆိုင်ဖွင့်နိုင်ပါတယ်။",
      videoFallbackLink: 'YouTube မှာ "Kids" ကိုကြည့်ရှုနိုင်ပါတယ်',
      finalMessage:
        "မွေးနေ့မှာပျော်ရွှင်ပါစေ မေမေရေ — မေမေက မီးမီးရဲ့ နေရောင်၊ အားကိုးနိုင်တဲ့ အင်အား၊ အမြဲတမ်း ပြန်ရောက်နိုင်တဲ့ အိမ်လေးပါပဲ။",
    },
  };

  const altTranslations = {
    en: {
      imgJoyfulMoment: "Mom sharing a joyful moment",
      imgSmilingWarmly: "Mom smiling warmly",
      imgTimeTogether: "Mom and child enjoying time together",
      imgLovingHug: "Mom sharing a loving hug",
    },
    my: {
      imgJoyfulMoment: "ဝမ်းသာပျော်ရွှင်မှုကို မေမေ ကမျှဝေပေးတယ်",
      imgSmilingWarmly: "ပျော်ရွှင်စွာ ပြုံးနေသော မေမေ",
      imgTimeTogether: "မေမေနှင့် အအတူတူ အချိန်ဖြုန်းနေခြင်း",
      imgLovingHug: "ချစ်ခင်နူးညံ့စွာနေသော မေမေ",
    },
  };

  const languageButtons = document.querySelectorAll(".language-btn");
  const translatableElements = document.querySelectorAll("[data-i18n]");
  const altElements = document.querySelectorAll("[data-i18n-alt]");
  const content = document.querySelector(".content");
  let currentLanguage = "en";
  let isTransitioningLanguage = false;

  function applyLanguage(lang) {
    translatableElements.forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (!key) {
        return;
      }

      const value = translations[lang]?.[key] ?? translations.en[key];
      if (typeof value !== "undefined") {
        element.innerHTML = value;
      }
    });

    altElements.forEach((element) => {
      const key = element.getAttribute("data-i18n-alt");
      if (!key) {
        return;
      }

      const altValue = altTranslations[lang]?.[key] ?? altTranslations.en[key];
      if (typeof altValue !== "undefined") {
        element.setAttribute("alt", altValue);
      }
    });

    currentLanguage = lang;
    document.documentElement.setAttribute("lang", lang === "my" ? "my" : "en");
  }

  function updateToggleState(lang) {
    languageButtons.forEach((button) => {
      const isActive = button.dataset.lang === lang;
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function setLanguage(lang) {
    if (
      !translations[lang] ||
      lang === currentLanguage ||
      isTransitioningLanguage
    ) {
      updateToggleState(lang);
      return;
    }

    isTransitioningLanguage = true;
    updateToggleState(lang);

    if (content) {
      content.classList.add("is-fading");
    }

    setTimeout(() => {
      applyLanguage(lang);

      if (content) {
        const fallbackTimer = setTimeout(() => {
          isTransitioningLanguage = false;
        }, 600);

        content.addEventListener(
          "transitionend",
          () => {
            clearTimeout(fallbackTimer);
            isTransitioningLanguage = false;
          },
          { once: true }
        );

        requestAnimationFrame(() => {
          content.classList.remove("is-fading");
        });
      } else {
        isTransitioningLanguage = false;
      }
    }, 150);
  }

  updateToggleState(currentLanguage);
  document.documentElement.setAttribute("lang", currentLanguage);

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.dataset.lang;
      if (lang) {
        setLanguage(lang);
      }
    });
  });

  // Gallery hover effects
  const galleryItems = document.querySelectorAll(".gallery-item");

  galleryItems.forEach((item, index) => {
    // Add staggered entrance animation
    item.style.opacity = "0";
    item.style.transform = "translateY(20px)";

    setTimeout(() => {
      item.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }, 300 + index * 200);

    // Add floating effect on hover
    item.addEventListener("mouseenter", function () {
      this.style.animation = "float 3s ease-in-out infinite";
    });

    item.addEventListener("mouseleave", function () {
      this.style.animation = "none";
    });
  });

  // Add floating animation to CSS dynamically
  const style = document.createElement("style");
  style.textContent = `
        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
        }
    `;
  document.head.appendChild(style);

  // Add celebration effect when page loads
  setTimeout(createHearts, 1000);
  setInterval(createHearts, 5000);
});

// Create floating hearts effect
function createHearts() {
  const container = document.querySelector(".container");
  const heartCount = 15;

  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤";
    heart.className = "floating-heart";

    // Random position
    const startLeft = Math.random() * 100;
    const delay = Math.random() * 5;
    const duration = 5 + Math.random() * 10;

    heart.style.left = `${startLeft}%`;
    heart.style.animationDelay = `${delay}s`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.fontSize = `${10 + Math.random() * 20}px`;
    heart.style.color = getRandomPastelColor();

    container.appendChild(heart);

    // Remove heart after animation completes
    setTimeout(() => {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
      }
    }, duration * 1000);
  }
}

// Generate random pastel colors
function getRandomPastelColor() {
  const colors = [
    "#ffb6c1", // Light pink
    "#ffc0cb", // Pink
    "#dda0dd", // Plum
    "#e6e6fa", // Lavender
    "#ffe4e1", // Misty rose
    "#fafad2", // Light goldenrod
    "#e0ffff", // Light cyan
    "#f0fff0", // Honeydew
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Add CSS for floating hearts
const heartStyle = document.createElement("style");
heartStyle.textContent = `
    .floating-heart {
        position: absolute;
        top: 100%;
        font-size: 20px;
        opacity: 0.7;
        z-index: 1000;
        pointer-events: none;
        animation: floatUp linear forwards;
    }
    
    @keyframes floatUp {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(heartStyle);
