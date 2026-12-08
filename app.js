document.addEventListener("DOMContentLoaded", () => {
  // Site-level navigation (Homepage <-> Exhibits)
  const siteViews = {
    home: document.getElementById("site-home-view"),
    facebook: document.getElementById("site-facebook-view"),
    instagram: document.getElementById("site-instagram-view"),
    youtube: document.getElementById("site-youtube-view"),
    twitter: document.getElementById("site-twitter-view"),
    reddit: document.getElementById("site-reddit-view"),
    ok: document.getElementById("site-ok-view"),
    telegram: document.getElementById("site-telegram-view"),
    whatsapp: document.getElementById("site-whatsapp-view"),
    vk: document.getElementById("site-vk-view"),
    pinterest: document.getElementById("site-pinterest-view"),
    viber: document.getElementById("site-viber-view"),
    snapchat: document.getElementById("site-snapchat-view"),
    tiktok: document.getElementById("site-tiktok-view"),
    myspace: document.getElementById("site-myspace-view"),
    tumblr: document.getElementById("site-tumblr-view"),
    linkedin: document.getElementById("site-linkedin-view"),
    flickr: document.getElementById("site-flickr-view"),
    skype: document.getElementById("site-skype-view"),
    discord: document.getElementById("site-discord-view"),
    twitch: document.getElementById("site-twitch-view"),
    vine: document.getElementById("site-vine-view"),
    clubhouse: document.getElementById("site-clubhouse-view"),
    threads: document.getElementById("site-threads-view"),
    icq: document.getElementById("site-icq-view"),
    msn: document.getElementById("site-msn-view"),
    orkut: document.getElementById("site-orkut-view"),
    gplus: document.getElementById("site-gplus-view"),
    bereal: document.getElementById("site-bereal-view"),
    yahoo: document.getElementById("site-yahoo-view"),
    google: document.getElementById("site-google-view"),
    wikipedia: document.getElementById("site-wikipedia-view"),
    ebay: document.getElementById("site-ebay-view"),
    amazon: document.getElementById("site-amazon-view"),
    edge: document.getElementById("site-edge-view"),
    firefox: document.getElementById("site-firefox-view"),
    playmarket: document.getElementById("site-playmarket-view"),
    appstore: document.getElementById("site-appstore-view"),
    render: document.getElementById("site-render-view"),
    spotify: document.getElementById("site-spotify-view"),
  };

  const navHomeLink = document.getElementById("nav-home-link");
  const navUpcomingLink = document.getElementById("nav-upcoming-link");
  const brandHomeLink = document.getElementById("brand-home-link");

  function showSiteView(viewKey) {
    Object.keys(siteViews).forEach((key) => {
      if (siteViews[key]) {
        siteViews[key].classList.toggle("active", key === viewKey);
      }
    });
    if (navHomeLink) {
      navHomeLink.classList.toggle("active", viewKey === "home");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showSiteHome() {
    showSiteView("home");
  }

  const platformButtons = {
    "open-facebook-btn": "facebook",
    "open-instagram-btn": "instagram",
    "open-youtube-btn": "youtube",
    "open-twitter-btn": "twitter",
    "open-reddit-btn": "reddit",
    "open-ok-btn": "ok",
    "open-telegram-btn": "telegram",
    "open-whatsapp-btn": "whatsapp",
    "open-vk-btn": "vk",
    "open-pinterest-btn": "pinterest",
    "open-viber-btn": "viber",
    "open-snapchat-btn": "snapchat",
    "open-tiktok-btn": "tiktok",
    "open-myspace-btn": "myspace",
    "open-tumblr-btn": "tumblr",
    "open-linkedin-btn": "linkedin",
    "open-flickr-btn": "flickr",
    "open-skype-btn": "skype",
    "open-discord-btn": "discord",
    "open-twitch-btn": "twitch",
    "open-vine-btn": "vine",
    "open-clubhouse-btn": "clubhouse",
    "open-threads-btn": "threads",
    "open-icq-btn": "icq",
    "open-msn-btn": "msn",
    "open-orkut-btn": "orkut",
    "open-gplus-btn": "gplus",
    "open-bereal-btn": "bereal",
    "open-yahoo-btn": "yahoo",
    "open-google-btn": "google",
    "open-wikipedia-btn": "wikipedia",
    "open-ebay-btn": "ebay",
    "open-amazon-btn": "amazon",
    "open-edge-btn": "edge",
    "open-firefox-btn": "firefox",
    "open-playmarket-btn": "playmarket",
    "open-appstore-btn": "appstore",
    "open-render-btn": "render",
    "open-spotify-btn": "spotify",
  };

  Object.keys(platformButtons).forEach((btnId) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener("click", () => showSiteView(platformButtons[btnId]));
    }
  });

  ["back-to-home-btn", "back-to-home-ig-btn", "back-to-home-yt-btn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", showSiteHome);
  });

  document.querySelectorAll("[data-back-home]").forEach((btn) => {
    btn.addEventListener("click", showSiteHome);
  });
  if (brandHomeLink) {
    brandHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      showSiteHome();
    });
  }
  if (navHomeLink) {
    navHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      showSiteHome();
    });
  }
  if (navUpcomingLink) {
    navUpcomingLink.addEventListener("click", () => {
      if (siteHomeView && !siteHomeView.classList.contains("active")) {
        showSiteHome();
      }
    });
  }

  const urlDisplay = document.getElementById("fb-url");
  const viewButtons = document.querySelectorAll(".view-btn");
  const views = {
    profile: document.getElementById("view-profile"),
    home: document.getElementById("view-home"),
    search: document.getElementById("view-search"),
  };

  const viewUrls = {
    profile: "www.thefacebook.com/profile.php?id=4",
    home: "www.thefacebook.com/home.php",
    search: "www.thefacebook.com/search.php",
  };

  function switchView(viewName) {
    if (!views[viewName]) return;

    Object.keys(views).forEach((key) => {
      views[key].classList.toggle("active", key === viewName);
    });

    viewButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (urlDisplay && viewUrls[viewName]) {
      urlDisplay.textContent = viewUrls[viewName];
    }
  }

  // Browser chrome view switcher buttons
  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchView(btn.dataset.view);
    });
  });

  // In-page 2004 navigation links
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchView(el.dataset.nav);
    });
  });

  // Quick search form
  const quickSearchForm = document.getElementById("fb-quick-search-form");
  if (quickSearchForm) {
    quickSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      switchView("search");
    });
  }

  // Action links (Poke, Add to Friends, Send a Message)
  const feedbackBox = document.getElementById("fb-action-feedback");
  function showFeedback(message) {
    if (!feedbackBox) return;
    feedbackBox.textContent = message;
    feedbackBox.hidden = false;
  }

  const pokeBtn = document.getElementById("fb-poke-btn");
  if (pokeBtn) {
    pokeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showFeedback("You poked Mark Zuckerberg.");
    });
  }

  const friendBtn = document.getElementById("fb-friend-btn");
  if (friendBtn) {
    friendBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showFeedback("Friend request sent to Mark Zuckerberg.");
    });
  }

  const messageBtn = document.getElementById("fb-message-btn");
  if (messageBtn) {
    messageBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showFeedback("Message composer is disabled in archive mode.");
    });
  }

  const logoutLink = document.getElementById("fb-logout-link");
  if (logoutLink) {
    logoutLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchView("home");
    });
  }

  // Wall posting
  const wallForm = document.getElementById("fb-wall-form");
  const wallInput = document.getElementById("fb-wall-input");
  const wallPosts = document.getElementById("fb-wall-posts");

  if (wallForm && wallInput && wallPosts) {
    wallForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = wallInput.value.trim();
      if (!text) return;

      const post = document.createElement("div");
      post.className = "fb-wall-post";

      const author = document.createElement("div");
      author.className = "fb-wall-author";
      author.textContent = "Visitor ";

      const time = document.createElement("span");
      time.className = "fb-wall-time";
      time.textContent = "Just now";
      author.appendChild(time);

      const body = document.createElement("div");
      body.className = "fb-wall-text";
      body.textContent = text;

      post.appendChild(author);
      post.appendChild(body);
      wallPosts.prepend(post);

      wallInput.value = "";
    });
  }

  // Instagram 2010: Tab switching
  const igTabButtons = document.querySelectorAll(".ig-tab-btn");
  const igTabs = {
    feed: document.getElementById("ig-tab-feed"),
    popular: document.getElementById("ig-tab-popular"),
    profile: document.getElementById("ig-tab-profile"),
  };

  igTabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.igTab;
      if (!igTabs[target]) return;

      Object.keys(igTabs).forEach((key) => {
        if (igTabs[key]) igTabs[key].classList.toggle("active", key === target);
      });

      igTabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Instagram 2010: Like buttons
  document.querySelectorAll(".ig-like-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isLiked = btn.classList.toggle("liked");
      const baseLikes = parseInt(btn.dataset.likes, 10) || 0;
      const count = isLiked ? baseLikes + 1 : baseLikes;
      btn.textContent = isLiked ? "Liked" : "Like";
      const countEl = btn.nextElementSibling;
      if (countEl) {
        countEl.textContent = `${count} likes`;
      }
    });
  });

  // Instagram 2010: Comment forms
  document.querySelectorAll(".ig-comment-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const targetId = form.dataset.target;
      const list = document.getElementById(targetId);
      if (!input || !list) return;

      const text = input.value.trim();
      if (!text) return;

      const comment = document.createElement("div");
      comment.className = "ig-comment";
      const author = document.createElement("strong");
      author.textContent = "visitor ";
      comment.appendChild(author);
      comment.appendChild(document.createTextNode(text));
      list.appendChild(comment);

      input.value = "";
    });
  });

  // YouTube 2005: Play/Pause simulation
  const ytPlayBtn = document.getElementById("yt-play-btn");
  const ytPlayerStatus = document.getElementById("yt-player-status");
  const ytProgressFill = document.getElementById("yt-progress-fill");
  const ytTimeDisplay = document.getElementById("yt-time-display");
  let ytPlaying = false;

  if (ytPlayBtn && ytPlayerStatus && ytProgressFill && ytTimeDisplay) {
    ytPlayBtn.addEventListener("click", () => {
      ytPlaying = !ytPlaying;
      ytPlayBtn.textContent = ytPlaying ? "Pause" : "Play";
      ytPlayerStatus.textContent = ytPlaying ? "Playing — 0:08 / 0:19" : "Paused — 0:08 / 0:19";
      ytProgressFill.style.width = ytPlaying ? "42%" : "42%";
      ytTimeDisplay.textContent = "0:08 / 0:19";
    });
  }

  // YouTube 2005: Star rating
  const ytStarButtons = document.querySelectorAll(".yt-star-btn");
  const ytRatingText = document.getElementById("yt-rating-text");
  ytStarButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const rating = btn.dataset.star;
      ytStarButtons.forEach((b) => {
        b.classList.toggle("active", parseInt(b.dataset.star, 10) <= parseInt(rating, 10));
      });
      if (ytRatingText) {
        ytRatingText.textContent = `${rating}.0 / 5.0`;
      }
    });
  });

  // YouTube 2005: Related videos
  const ytVideoTitle = document.getElementById("yt-video-title");
  const ytVideoDesc = document.getElementById("yt-video-desc");
  document.querySelectorAll(".yt-related-item").forEach((item) => {
    item.addEventListener("click", () => {
      if (ytVideoTitle) ytVideoTitle.textContent = item.dataset.title;
      if (ytVideoDesc) ytVideoDesc.textContent = item.dataset.desc;
    });
  });

  // YouTube 2005: Comment form
  const ytCommentForm = document.getElementById("yt-comment-form");
  const ytCommentInput = document.getElementById("yt-comment-input");
  const ytCommentsList = document.getElementById("yt-comments-list");
  if (ytCommentForm && ytCommentInput && ytCommentsList) {
    ytCommentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = ytCommentInput.value.trim();
      if (!text) return;

      const comment = document.createElement("div");
      comment.className = "yt-comment";

      const meta = document.createElement("div");
      meta.className = "yt-comment-meta";
      const author = document.createElement("strong");
      author.textContent = "visitor";
      meta.appendChild(author);
      meta.appendChild(document.createTextNode(" (Just now)"));

      const body = document.createElement("div");
      body.className = "yt-comment-body";
      body.textContent = text;

      comment.appendChild(meta);
      comment.appendChild(body);
      ytCommentsList.prepend(comment);
      ytCommentInput.value = "";
    });
  }

  // Twitter 2006: 140-char counter & tweet posting
  const twForm = document.getElementById("tw-form");
  const twInput = document.getElementById("tw-input");
  const twCharCount = document.getElementById("tw-char-count");
  const twFeed = document.getElementById("tw-feed");
  if (twInput && twCharCount) {
    twInput.addEventListener("input", () => {
      twCharCount.textContent = String(140 - twInput.value.length);
    });
  }
  if (twForm && twInput && twFeed) {
    twForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = twInput.value.trim();
      if (!text) return;
      const tweet = document.createElement("div");
      tweet.className = "tw-tweet";
      const author = document.createElement("strong");
      author.textContent = "visitor ";
      tweet.appendChild(author);
      tweet.appendChild(document.createTextNode(text));
      const time = document.createElement("div");
      time.className = "tw-time";
      time.textContent = "less than a minute ago from web";
      tweet.appendChild(time);
      twFeed.prepend(tweet);
      twInput.value = "";
      if (twCharCount) twCharCount.textContent = "140";
    });
  }

  // Reddit 2005: Up/Down voting
  document.querySelectorAll(".rd-vote-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const scoreEl = btn.parentElement.querySelector(".rd-score");
      if (!scoreEl) return;
      const current = parseInt(scoreEl.textContent, 10) || 0;
      scoreEl.textContent = btn.dataset.dir === "up" ? current + 1 : current - 1;
    });
  });

  // Odnoklassniki 2006: Guestbook
  const okForm = document.getElementById("ok-guest-form");
  const okInput = document.getElementById("ok-guest-input");
  const okList = document.getElementById("ok-guest-list");
  if (okForm && okInput && okList) {
    okForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = okInput.value.trim();
      if (!text) return;
      const item = document.createElement("div");
      item.className = "ok-guest-item";
      const author = document.createElement("strong");
      author.textContent = "Visitor: ";
      item.appendChild(author);
      item.appendChild(document.createTextNode(text));
      okList.prepend(item);
      okInput.value = "";
    });
  }

  // Telegram 2013 & WhatsApp 2009: Chat messaging
  function setupChat(formId, inputId, listId, msgClass) {
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    const list = document.getElementById(listId);
    if (!form || !input || !list) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      const msg = document.createElement("div");
      msg.className = msgClass;
      const body = document.createElement("div");
      body.className = msgClass.includes("tg-") ? "tg-msg-text" : "wa-msg-text";
      body.textContent = text;
      const time = document.createElement("div");
      time.className = msgClass.includes("tg-") ? "tg-msg-time" : "wa-msg-time";
      time.textContent = "Just now";
      msg.appendChild(body);
      msg.appendChild(time);
      list.appendChild(msg);
      list.scrollTop = list.scrollHeight;
      input.value = "";
    });
  }

  setupChat("tg-form", "tg-input", "tg-messages", "tg-msg tg-msg-out");
  setupChat("wa-form", "wa-input", "wa-messages", "wa-msg wa-msg-out");
  setupChat("vb-form", "vb-input", "vb-messages", "vb-msg vb-msg-out");

  // VK 2006: Wall posting
  const vkForm = document.getElementById("vk-wall-form");
  const vkInput = document.getElementById("vk-wall-input");
  const vkList = document.getElementById("vk-wall-list");
  if (vkForm && vkInput && vkList) {
    vkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = vkInput.value.trim();
      if (!text) return;
      const post = document.createElement("div");
      post.className = "vk-wall-post";
      const author = document.createElement("strong");
      author.textContent = "Visitor: ";
      post.appendChild(author);
      post.appendChild(document.createTextNode(text));
      vkList.prepend(post);
      vkInput.value = "";
    });
  }

  // Pinterest 2010: Repin
  document.querySelectorAll(".pin-repin-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.textContent = "Repinned";
      btn.disabled = true;
    });
  });

  // Snapchat 2011: Take Snap
  const scSnapBtn = document.getElementById("sc-snap-btn");
  if (scSnapBtn) {
    scSnapBtn.addEventListener("click", () => {
      scSnapBtn.textContent = "Snap Sent (5s)";
      setTimeout(() => {
        scSnapBtn.textContent = "Take Snap";
      }, 1500);
    });
  }

  // TikTok 2016: Like button
  const ttLikeBtn = document.getElementById("tt-like-btn");
  if (ttLikeBtn) {
    let ttLiked = false;
    ttLikeBtn.addEventListener("click", () => {
      ttLiked = !ttLiked;
      ttLikeBtn.textContent = ttLiked ? "Liked (121)" : "Like (120)";
    });
  }
});
