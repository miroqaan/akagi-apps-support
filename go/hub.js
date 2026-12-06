(function () {
  var PROVIDER_TOKEN = "129418151";

  var SOURCE_TO_CT = {
    yt: "yt_hub",
    youtube: "yt_hub",
    x: "x_jp",
    twitter: "x_jp",
    ig: "ig_bio",
    instagram: "ig_bio",
    tt: "tt_bio",
    tiktok: "tt_bio"
  };

  var COPY = {
    all: {
      ja: {
        title: "iPhoneアプリ一覧",
        lead: "気になるアプリをタップするとApp Storeが開きます。",
        cta: "入手",
        support: "サポートページ"
      },
      en: {
        title: "iPhone Apps",
        lead: "Tap any app below to open it on the App Store.",
        cta: "Get",
        support: "Support"
      },
      ko: {
        title: "iPhone 앱 모음",
        lead: "원하는 앱을 누르면 App Store로 바로 이동합니다.",
        cta: "받기",
        support: "지원 페이지"
      }
    },
    cute: {
      en: {
        title: "Cute iPhone Widgets & Apps",
        lead: "Tap any app to open it directly on the App Store.",
        cta: "Get",
        support: "Support"
      },
      ja: {
        title: "かわいいiPhoneウィジェット＆アプリ",
        lead: "アプリをタップするとApp Storeがすぐ開きます。",
        cta: "入手",
        support: "サポート"
      },
      ko: {
        title: "귀여운 iPhone 위젯과 앱",
        lead: "앱을 누르면 App Store로 바로 이동합니다.",
        cta: "받기",
        support: "지원"
      }
    }
  };

  var APPS = {
    mochiday: {
      id: "6839511684",
      jpOnly: false,
      ja: { name: "MochiDay", desc: "ホーム画面ウィジェットと友達共有のパステルカレンダー" },
      en: { name: "MochiDay", desc: "Pastel shared calendar with cute home screen widgets" },
      ko: { name: "MochiDay", desc: "홈 화면 위젯과 친구 공유 파스텔 달력" }
    },
    dotty: {
      id: "6839510665",
      jpOnly: false,
      ja: { name: "Dotty", desc: "ホーム画面に貼れる2000年代ウィンドウ風ドットメモ帳" },
      en: { name: "Dotty", desc: "Y2K retro pixel sticky-note widgets and pastel memos" },
      ko: { name: "Dotty", desc: "홈 화면에 붙이는 2000년대 감성 도트 메모장" }
    },
    popo: {
      id: "6810663634",
      jpOnly: false,
      ja: { name: "ポポ大冒険", desc: "おへや模様替えとフレンド協力のかわいい放置育成ゲーム" },
      en: { name: "Popo's Big Adventure", desc: "Cozy idle pet adventure with room decorating" },
      ko: { name: "포포 대모험", desc: "방 꾸미기와 친구 방 놀이가 있는 귀여운 방치형 육성" }
    },
    kidoku: {
      id: "6837408165",
      jpOnly: true,
      ja: { name: "既読つけて。", desc: "3人の彼と14日間を過ごすメッセージ恋愛トークゲーム" },
      en: { name: "Read Me Back (既読つけて。)", desc: "14-day interactive messenger romance game", region: "Japan App Store" },
      ko: { name: "既読つけて。", desc: "3명의 캐릭터와 14일간 주고받는 일본어 연애 톡 게임", region: "일본 App Store 전용" }
    },
    subsc: {
      id: "6837619757",
      jpOnly: false,
      ja: { name: "サブスク彼女", desc: "愛かビジネスかを見極める100日間のチャット恋愛ゲーム" },
      en: { name: "Subscription Girlfriend", desc: "Chat romance mystery where money blurs love and business" },
      ko: { name: "サブスク彼女", desc: "사랑인지 비즈니스인지 가려내는 100일 채팅 연애 게임", region: "일본 및 해외 App Store" }
    }
  };

  function getParams() {
    return new URLSearchParams(window.location.search);
  }

  function resolveCampaign(params, mode) {
    var rawS = (params.get("s") || params.get("src") || "").toLowerCase();
    if (SOURCE_TO_CT[rawS]) return SOURCE_TO_CT[rawS];
    var rawCt = params.get("ct") || "";
    if (/^[a-zA-Z0-9_-]{1,30}$/.test(rawCt)) return rawCt;
    return mode === "cute" ? "ig_bio" : "web_hub";
  }

  function detectLang(params, mode) {
    var forced = (params.get("lang") || "").toLowerCase();
    if (forced === "ja" || forced === "en" || forced === "ko") return forced;
    var rawS = (params.get("s") || params.get("src") || "").toLowerCase();
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("ja") === 0) return "ja";
    if (nav.indexOf("ko") === 0) return "ko";
    if (mode !== "cute" && (rawS === "yt" || rawS === "x")) return "ja";
    return "en";
  }

  function buildAppStoreUrl(appDef, ct) {
    var base = appDef.jpOnly
      ? "https://apps.apple.com/jp/app/apple-store/id" + appDef.id
      : "https://apps.apple.com/app/apple-store/id" + appDef.id;
    return base + "?pt=" + PROVIDER_TOKEN + "&ct=" + encodeURIComponent(ct) + "&mt=8";
  }

  function applyAll() {
    var mode = document.body.getAttribute("data-mode") === "cute" ? "cute" : "all";
    var params = getParams();
    var ct = resolveCampaign(params, mode);
    var spotlight = (params.get("app") || "").toLowerCase();
    var currentLang = detectLang(params, mode);

    var stack = document.getElementById("app-stack");
    if (spotlight && stack) {
      var target = stack.querySelector('[data-app="' + spotlight + '"]');
      if (target) {
        target.classList.add("is-featured");
        stack.insertBefore(target, stack.firstChild);
      }
    }

    function renderLang(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;
      var text = COPY[mode][lang] || COPY[mode].en;
      var titleEl = document.getElementById("hub-title");
      var leadEl = document.getElementById("hub-lead");
      var supportEl = document.getElementById("hub-support");
      if (titleEl) titleEl.textContent = text.title;
      if (leadEl) leadEl.textContent = text.lead;
      if (supportEl) supportEl.textContent = text.support;

      var cards = document.querySelectorAll(".app-card[data-app]");
      cards.forEach(function (card) {
        var key = card.getAttribute("data-app");
        var appDef = APPS[key];
        if (!appDef) return;
        var loc = appDef[lang] || appDef.en;
        card.setAttribute("href", buildAppStoreUrl(appDef, ct));
        var nameEl = card.querySelector(".app-title");
        var descEl = card.querySelector(".app-desc");
        var ctaEl = card.querySelector(".app-cta");
        var regionEl = card.querySelector(".app-region");
        if (nameEl) nameEl.textContent = loc.name;
        if (descEl) descEl.textContent = loc.desc;
        if (ctaEl) ctaEl.textContent = text.cta;
        if (regionEl) {
          if (loc.region) {
            regionEl.textContent = loc.region;
            regionEl.hidden = false;
          } else {
            regionEl.hidden = true;
          }
        }
      });

      document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
      });
    }

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderLang(btn.getAttribute("data-lang"));
      });
    });

    renderLang(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyAll);
  } else {
    applyAll();
  }
})();
