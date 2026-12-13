/* ゆっくりゲーム — 画面の仕組み
   ページは1枚で、URL の # のあとで画面を切りかえます(ファイルを直接開いても動きます)。 */
(function () {
  "use strict";

  const GAMES = window.GAMES || [];

  /* Steam の番号(steam: 1234567)があれば、画像とストアへのリンクを自動で付ける */
  GAMES.forEach((g) => {
    if (!g.steam) return;
    const id = String(g.steam).replace(/\D/g, "");
    if (!g.image) g.image = `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${id}/header.jpg`;
    g.links = g.links || [];
    if (!g.links.some((l) => /store\.steampowered\.com/.test(l.url || ""))) {
      g.links.unshift({ label: "Steam", url: `https://store.steampowered.com/app/${id}/` });
    }
    g.platforms = g.platforms || ["PC"];
  });
  /* ジャンル = Steam のタグ。入っているゲームから自動で一覧を作る */
  const tagColor = (t) => { let h = 0; for (const c of String(t)) h = (h * 31 + c.codePointAt(0)) % 360; return `hsl(${h} 55% 42%)`; };
  const GENRES = (() => {
    const count = new Map();
    GAMES.forEach((g) => (g.genres || []).forEach((t) => count.set(t, (count.get(t) || 0) + 1)));
    return [...count].map(([t, n]) => ({ id: t, name: t, icon: "", color: tagColor(t), count: n }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ja"));
  })();
  const TAGS = window.TAGS || [];
  const TIME_BANDS = window.TIME_BANDS || [];
  const app = document.getElementById("app");
  const FAV_KEY = "toredaka-favorites";
  try { const old = localStorage.getItem("ippon-favorites"); if (old && !localStorage.getItem(FAV_KEY)) localStorage.setItem(FAV_KEY, old); } catch { /* 保存できない環境 */ }

  /* ---------- 小さな道具 ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const genreById = (id) => GENRES.find((g) => g.id === id) || { id, name: id || "", icon: "", color: tagColor(id), count: 0 };
  const genreHref = (id, page) => `#/${page || "search"}?genre=${encodeURIComponent(id)}`;
  const gameById = (id) => GAMES.find((g) => g.id === id);
  const bandOf = (min) => TIME_BANDS.find((b) => min <= b.max) || TIME_BANDS[TIME_BANDS.length - 1];
  const bandById = (id) => TIME_BANDS.find((b) => b.id === id);
  const minBefore = (band) => { const i = TIME_BANDS.indexOf(band); return i > 0 ? TIME_BANDS[i - 1].max : 0; };
  const inBand = (g, band) => g.minutes > minBefore(band) && g.minutes <= band.max;

  function timeText(min) {
    if (min == null) return "?";
    if (min < 60) return `約${min}分`;
    const h = Math.floor(min / 60), m = min % 60;
    return m ? `約${h}時間${m}分` : `約${h}時間`;
  }
  const priceText = (p) => (p == null ? "未定" : p === 0 ? "無料" : `${Number(p).toLocaleString()}円`);
  const stars = (n) => {
    n = Math.max(0, Math.min(5, Number(n) || 0));
    return `<span class="stars" aria-label="5点中${n}点">${"★".repeat(n)}<span class="off">${"★".repeat(5 - n)}</span></span>`;
  };
  const demoUrl = (g) => (g.demo ? `https://store.steampowered.com/app/${String(g.demo).replace(/\D/g, "")}/` : "");
  const demoChip = (g) => g.demo ? '<span class="chip chip-green">🎮 体験版あり</span>'
    : g.price === 0 ? '<span class="chip chip-green">🆓 無料で全部遊べる</span>' : "";
  const jaText = (j) => (j === "音声" ? "日本語音声あり" : j ? "日本語字幕あり" : "日本語なし");
  const isUpcoming = (g) => !!g.released && g.released > new Date().toISOString().slice(0, 10);
  /* ネタバレを伏せる。押すと見える(もう一度押すと隠れる) */
  const spoiler = (text) =>
    `<span class="spoiler" role="button" tabindex="0" aria-expanded="false" data-spoiler><span class="spoiler-cover">⚠ ネタバレ・押すと見える</span><span class="spoiler-text">${esc(text)}</span></span>`;
  const byNew = (a, b) => String(b.added || "").localeCompare(String(a.added || ""));

  /* ---------- お気に入り ---------- */
  function getFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } }
  function setFavs(list) { try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch { /* 保存できない環境 */ } updateFavCount(); }
  function toggleFav(id) { const f = getFavs(); const i = f.indexOf(id); i >= 0 ? f.splice(i, 1) : f.push(id); setFavs(f); return i < 0; }
  function updateFavCount() {
    const n = getFavs().filter(gameById).length;
    document.querySelectorAll(".fav-count").forEach((el) => { el.textContent = n; el.hidden = n === 0; });
  }

  /* ---------- カード ---------- */
  function coverHtml(g, showTime) {
    const gen = genreById((g.genres || [])[0]);
    const inner = g.image
      ? `<img src="${esc(g.image)}" alt="" loading="lazy">`
      : `<div class="cover-fallback" style="background:linear-gradient(135deg, ${gen.color}, #12131a)">🎮</div>`;
    return `<div class="cover">${inner}${showTime ? `<span class="cover-time">⏱ ${timeText(g.minutes)}</span>` : ""}${g.sample ? '<span class="cover-sample">見本</span>' : ""}</div>`;
  }

  function cardHtml(g) {
    const fav = getFavs().includes(g.id);
    const genres = (g.genres || []).slice(0, 3).map((id) => `<span class="chip">${esc(id)}</span>`).join("");
    return `
      <article class="game-card">
        <button class="fav-btn ${fav ? "on" : ""}" data-fav="${esc(g.id)}" aria-pressed="${fav}" aria-label="お気に入り">${fav ? "♥" : "♡"}</button>
        <a href="#/game/${encodeURIComponent(g.id)}">
          ${coverHtml(g, true)}
          <div class="card-body">
            <h3 class="card-title">${esc(g.title)}</h3>
            <p class="card-catch">${esc(g.catch)}</p>
            <div class="card-meta">${genres}<span class="chip chip-gold">${priceText(g.price)}</span>${demoChip(g)}${g.videoLength ? `<span class="chip chip-red">🎬 動画 ${esc(g.videoLength)}</span>` : ""}</div>
            <div class="card-score">単発おすすめ度 ${stars(g.recommend)}</div>
          </div>
        </a>
      </article>`;
  }

  const gridHtml = (list, emptyMsg) => list.length
    ? `<div class="card-grid">${list.map(cardHtml).join("")}</div>`
    : `<div class="empty"><strong>まだゲームがありません</strong>${emptyMsg || "data/games.js にゲームを足すと、ここに並びます。"}</div>`;

  /* ---------- おすすめ順 ---------- */
  const recSort = (a, b) => (b.recommend || 0) - (a.recommend || 0) || (b.yukkuri || 0) - (a.yukkuri || 0) || a.minutes - b.minutes;
  const byRecommend = (list) => [...(list || GAMES)].sort(recSort);

  function rankList(list) {
    if (!list.length) return gridHtml(list);
    return `<ol class="rank-list">${list.map((g, i) => `
      <li class="rank-item">
        <span class="rank-no rank-${i + 1}">${i + 1}</span>
        <a class="rank-body" href="#/game/${encodeURIComponent(g.id)}">
          ${coverHtml(g, true)}
          <div class="rank-text">
            <h3 class="card-title">${esc(g.title)}${g.sample ? ' <span class="chip chip-gold">見本</span>' : ""}</h3>
            <p class="card-catch">${esc(g.catch)}</p>
            ${g.highlight ? `<p class="rank-highlight">🎬 見せ場:${spoiler(g.highlight)}</p>` : ""}
            <div class="card-meta">
              <span class="chip">⏱ ${timeText(g.minutes)}</span>
              ${g.videoLength ? `<span class="chip chip-red">動画 ${esc(g.videoLength)}</span>` : ""}
              <span class="chip chip-gold">${priceText(g.price)}</span>
              ${demoChip(g)}
            </div>
          </div>
          <div class="rank-score">おすすめ度<br>${stars(g.recommend)}</div>
        </a>
      </li>`).join("")}</ol>`;
  }

  /* ---------- 画面: おすすめランキング ---------- */
  function viewRanking(p) {
    const gn = p.genre || "";
    const list = byRecommend(GAMES.filter((g) => !gn || (g.genres || []).includes(gn)));
    return `
      <h1 class="page-title">単発動画おすすめランキング</h1>
      <p class="page-lead">1本で完結して、見せ場がはっきりしていて、編集しやすい順に並べています。</p>
      <div class="rank-filter">
        <a class="chip ${gn ? "" : "chip-active"}" href="#/ranking">すべて</a>
        ${GENRES.filter((g) => g.count > 1 || g.id === gn).map((g) => `<a class="chip ${gn === g.id ? "chip-active" : ""}" href="${genreHref(g.id, "ranking")}">${esc(g.name)} <small>${g.count}</small></a>`).join("")}
      </div>
      ${rankList(list)}`;
  }

  /* ---------- 画面: ホーム ---------- */
  function viewHome() {
    const latest = [...GAMES].sort(byNew).slice(0, 6);
    const picks = GAMES.filter((g) => g.pickup).slice(0, 3);
    const real = GAMES.filter((g) => !g.sample).length;
    return `
      <section class="hero">
        <div>
          <span class="rec-badge"><i></i>REC</span>
          <h1><span class="nw">撮れ高のある</span><span class="nw">ゲームだけ、</span><br><em>1本で。</em></h1>
          <p>ゆっくり実況の「単発動画」にぴったりなゲームを紹介するサイトです。1本で完結して、見せ場があって、編集しやすい。そんなゲームを遊ぶ時間・Steam のタグ・体験版の有無からさがせます。</p>
          <form class="search-box" data-search-form>
            <input type="search" name="q" placeholder="ゲーム名・タグでさがす" aria-label="ゲームをさがす">
            <button class="btn btn-primary" type="submit">さがす</button>
          </form>
          <div class="quick-times">
            ${TIME_BANDS.slice(0, 4).map((b) => `<a href="#/search?time=${b.id}">${b.icon} ${esc(b.label)}</a>`).join("")}
          </div>
          <div class="stats">
            <span class="stat"><b>${real}</b>本 のゲーム</span>
            <span class="stat"><b>${GENRES.length}</b>タグ</span>
          </div>
        </div>
        <div class="hero-art"><img src="img/site-logo.svg" alt="ゆっくりゲームのロゴ"></div>
      </section>

      <section class="section">
        <div class="section-head"><h2>単発動画におすすめ TOP5</h2><a class="more-link" href="#/ranking">ランキングを見る →</a></div>
        ${rankList(byRecommend().slice(0, 5))}
      </section>

      ${picks.length ? `
      <section class="section">
        <div class="section-head"><h2>今月のイチオシ</h2></div>
        ${gridHtml(picks)}
      </section>` : ""}

      <section class="section">
        <div class="section-head"><h2>新しく入ったゲーム</h2><a class="more-link" href="#/search?sort=new">もっと見る →</a></div>
        ${gridHtml(latest)}
      </section>

      <section class="section">
        <div class="section-head"><h2>Steam のタグからさがす</h2><a class="more-link" href="#/genres">ぜんぶ見る →</a></div>
        ${genreTiles(24)}
      </section>

      <section class="section">
        <div class="section-head"><h2>迷ったら…</h2></div>
        <div class="empty" style="border-style:solid">
          <strong>🎲 おみくじで今日の1本を決める</strong>
          <p style="margin:4px 0 14px">遊ぶ時間を決めて引くだけ。ネタに困った日に。</p>
          <a class="btn btn-gold" href="#/random">おみくじを引く</a>
        </div>
      </section>`;
  }

  function genreTiles(limit) {
    const list = limit ? GENRES.slice(0, limit) : GENRES;
    return `<div class="tag-cloud">${list.map((g) =>
      `<a class="tag-pill" href="${genreHref(g.id)}" style="--tag:${g.color}"><span>${esc(g.name)}</span><b>${g.count}</b></a>`).join("")}</div>`;
  }

  /* ---------- 画面: さがす ---------- */
  const PRICE_OPTIONS = [
    { id: "", label: "こだわらない" },
    { id: "free", label: "無料だけ", test: (p) => p === 0 },
    { id: "500", label: "500円まで", test: (p) => p <= 500 },
    { id: "1000", label: "1,000円まで", test: (p) => p <= 1000 },
    { id: "2000", label: "2,000円まで", test: (p) => p <= 2000 }
  ];
  const SORTS = [
    { id: "recommend", label: "おすすめ順", fn: (a, b) => recSort(a, b) },
    { id: "new", label: "新しく入った順", fn: byNew },
    { id: "short", label: "短い順", fn: (a, b) => a.minutes - b.minutes },
    { id: "long", label: "長い順", fn: (a, b) => b.minutes - a.minutes },
    { id: "yukkuri", label: "ゆっくり相性が高い順", fn: (a, b) => (b.yukkuri || 0) - (a.yukkuri || 0) },
    { id: "cheap", label: "安い順", fn: (a, b) => (a.price || 0) - (b.price || 0) },
    { id: "title", label: "名前順", fn: (a, b) => a.title.localeCompare(b.title, "ja") }
  ];
  const allPlatforms = () => [...new Set(GAMES.flatMap((g) => g.platforms || []))];
  const multi = (v) => (v ? v.split(",").filter(Boolean) : []);

  function filterGames(p) {
    const q = (p.q || "").trim().toLowerCase();
    const genres = multi(p.genre), times = multi(p.time), plats = multi(p.platform), tags = multi(p.tag);
    const price = PRICE_OPTIONS.find((o) => o.id === (p.price || ""));
    let list = GAMES.filter((g) => {
      if (q) {
        const hay = [g.title, g.catch, g.developer, ...(g.tags || []), ...(g.genres || []), ...(g.points || [])].join(" ").toLowerCase();
        if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      if (genres.length && !genres.some((id) => (g.genres || []).includes(id))) return false;
      if (times.length && !times.some((id) => { const b = bandById(id); return b && inBand(g, b); })) return false;
      if (plats.length && !plats.some((x) => (g.platforms || []).includes(x))) return false;
      if (tags.length && !tags.every((t) => (g.tags || []).includes(t))) return false;
      if (price && price.test && (g.price == null || !price.test(g.price))) return false;
      if (p.guide === "1" && g.guideline !== "あり") return false;
      const ex = multi(p.extra);
      if (ex.includes("demo") && !(g.demo || g.price === 0)) return false;
      if (ex.includes("ja") && !g.japanese) return false;
      if (ex.includes("coop") && !g.coop) return false;
      if (ex.includes("release") && (g.earlyAccess || isUpcoming(g))) return false;
      return true;
    });
    const sort = SORTS.find((s) => s.id === p.sort) || SORTS[0];
    return list.sort(sort.fn);
  }

  function checks(name, items, selected) {
    return `<div class="check-list">${items.map((it) =>
      `<label><input type="checkbox" name="${name}" value="${esc(it.id)}" ${selected.includes(it.id) ? "checked" : ""}>${esc(it.label)}</label>`).join("")}</div>`;
  }

  function viewSearch(p) {
    return `
      <h1 class="page-title">ゲームをさがす</h1>
      <p class="page-lead">条件を選ぶと、すぐに結果が変わります。</p>
      <div class="search-layout">
        <button type="button" class="filter-toggle" data-filter-toggle aria-expanded="false">
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
          絞り込み<b data-filter-n hidden></b>
        </button>
        <form class="filters" data-filters>
          <div class="filter-group">
            <label class="filter-label" for="f-q">キーワード</label>
            <input id="f-q" type="search" name="q" value="${esc(p.q || "")}" placeholder="ゲーム名・タグなど">
          </div>
          <fieldset class="filter-group"><legend>遊ぶ時間</legend>
            ${checks("time", TIME_BANDS.map((b) => ({ id: b.id, label: b.label })), multi(p.time))}</fieldset>
          <fieldset class="filter-group"><legend>ジャンル(Steam のタグ)</legend>
            ${checks("genre", GENRES.filter((g) => g.count > 1 || multi(p.genre).includes(g.id)).map((g) => ({ id: g.id, label: `${g.name} (${g.count})` })), multi(p.genre))}
            <details class="more-tags"><summary>ほかのタグ</summary>
              ${checks("genre", GENRES.filter((g) => g.count === 1 && !multi(p.genre).includes(g.id)).map((g) => ({ id: g.id, label: g.name })), [])}
            </details></fieldset>
          <fieldset class="filter-group"><legend>実況向けのタグ(ぜんぶ当てはまる)</legend>
            ${checks("tag", TAGS.map((t) => ({ id: t, label: t })), multi(p.tag))}</fieldset>
          <fieldset class="filter-group"><legend>機種</legend>
            ${checks("platform", allPlatforms().map((x) => ({ id: x, label: x })), multi(p.platform))}</fieldset>
          <div class="filter-group">
            <label class="filter-label" for="f-price">値段</label>
            <select id="f-price" name="price">${PRICE_OPTIONS.map((o) => `<option value="${o.id}" ${o.id === (p.price || "") ? "selected" : ""}>${o.label}</option>`).join("")}</select>
          </div>
          <fieldset class="filter-group"><legend>そのほか</legend>
            ${checks("extra", [{ id: "demo", label: "🎮 体験版あり・無料" }, { id: "ja", label: "日本語で遊べる" }, { id: "coop", label: "協力プレイできる" }, { id: "release", label: "完成版だけ(早期アクセス・発売前を除く)" }], multi(p.extra))}</fieldset>
          <fieldset class="filter-group"><legend>実況・配信</legend>
            ${checks("guide", [{ id: "1", label: "ガイドラインがあるものだけ" }], p.guide === "1" ? ["1"] : [])}</fieldset>
          <div class="filter-foot">
            <button type="button" class="reset-btn" data-reset>条件をぜんぶ外す</button>
            <button type="button" class="btn btn-gold filter-done" data-filter-done>結果を見る</button>
          </div>
        </form>
        <div>
          <div class="result-bar">
            <strong data-count></strong>
            <label>並び順
              <select data-sort>${SORTS.map((s) => `<option value="${s.id}" ${s.id === (p.sort || "recommend") ? "selected" : ""}>${s.label}</option>`).join("")}</select>
            </label>
          </div>
          <div data-results></div>
        </div>
      </div>`;
  }

  function readFilters(form, sortSel) {
    const fd = new FormData(form), p = {};
    const q = (fd.get("q") || "").trim(); if (q) p.q = q;
    ["time", "genre", "tag", "platform", "extra"].forEach((k) => { const v = fd.getAll(k); if (v.length) p[k] = v.join(","); });
    if (fd.get("price")) p.price = fd.get("price");
    if (fd.get("guide")) p.guide = "1";
    if (sortSel.value !== "recommend") p.sort = sortSel.value;
    return p;
  }

  function bindSearch(p) {
    const form = app.querySelector("[data-filters]");
    const sortSel = app.querySelector("[data-sort]");
    const out = app.querySelector("[data-results]");
    const count = app.querySelector("[data-count]");
    const toggle = app.querySelector("[data-filter-toggle]");
    const nBadge = app.querySelector("[data-filter-n]");
    const setOpen = (open) => {
      form.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open);
      if (!open) toggle.scrollIntoView({ block: "nearest" });
    };
    toggle.addEventListener("click", () => setOpen(!form.classList.contains("open")));
    app.querySelector("[data-filter-done]").addEventListener("click", () => setOpen(false));
    const run = (pp) => {
      const list = filterGames(pp);
      const n = Object.keys(pp).filter((k) => k !== "sort").reduce((sum, k) => sum + (["time", "genre", "tag", "platform", "extra"].includes(k) ? multi(pp[k]).length : 1), 0);
      nBadge.textContent = n; nBadge.hidden = n === 0;
      count.textContent = `${list.length}本 見つかりました`;
      out.innerHTML = gridHtml(list, "条件を少しゆるめてみてください。");
    };
    const update = () => {
      const pp = readFilters(form, sortSel);
      const qs = new URLSearchParams(pp).toString();
      history.replaceState(null, "", `#/search${qs ? "?" + qs : ""}`);
      run(pp);
    };
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("submit", (e) => e.preventDefault());
    sortSel.addEventListener("change", update);
    app.querySelector("[data-reset]").addEventListener("click", () => {
      form.reset();
      form.querySelectorAll("input[type=checkbox]").forEach((c) => (c.checked = false));
      form.querySelector("[name=q]").value = "";
      form.querySelector("[name=price]").value = "";
      update();
    });
    run(p);
  }

  /* ---------- 画面: ジャンル ---------- */
  function viewGenres() {
    return `
      <h1 class="page-title">ジャンルからさがす</h1>
      <p class="page-lead">Steam のストアについているタグをそのまま使っています。数字はゲームの本数です。</p>
      ${genreTiles()}
      ${GENRES.filter((g) => g.count > 1).slice(0, 8).map((g) => {
        const list = byRecommend(GAMES.filter((x) => (x.genres || []).includes(g.id)));
        if (!list.length) return "";
        return `<section class="section">
          <div class="section-head"><h2>${esc(g.name)}</h2><a class="more-link" href="${genreHref(g.id)}">${list.length}本ぜんぶ →</a></div>
          ${gridHtml(list.slice(0, 4))}</section>`;
      }).join("")}`;
  }

  /* ---------- 画面: 遊ぶ時間 ---------- */
  function viewTime() {
    return `
      <h1 class="page-title">遊ぶ時間からさがす</h1>
      <p class="page-lead">クリアまでのおおよその時間です。短いほど、1本の動画にまとめやすくなります。</p>
      ${TIME_BANDS.map((b) => {
        const list = byRecommend(GAMES.filter((g) => inBand(g, b)));
        return `<section class="time-band">
          <div class="time-band-head"><span class="big">${b.icon}</span>
            <div><h2>${esc(b.label)}(${list.length}本)</h2><p>${esc(b.note)}</p></div></div>
          ${list.length ? gridHtml(list) : '<p class="page-lead">まだありません。</p>'}</section>`;
      }).join("")}`;
  }

  /* ---------- 画面: おみくじ ---------- */
  function viewRandom() {
    return `
      <div class="omikuji">
        <h1 class="page-title">今日の1本おみくじ</h1>
        <p class="page-lead">次の単発動画、何を撮るか迷ったらここで引いてみよう。</p>
        <div class="omikuji-box">
          <img src="img/site-logo.svg" alt="" width="110" height="110" data-omikuji-logo>
          <div class="omikuji-controls">
            <select data-omikuji-time aria-label="遊ぶ時間">
              <option value="">時間はなんでも</option>
              ${TIME_BANDS.map((b) => `<option value="${b.id}">${esc(b.label)}</option>`).join("")}
            </select>
            <select data-omikuji-genre aria-label="ジャンル">
              <option value="">ジャンルはなんでも</option>
              ${GENRES.filter((g) => g.count > 1).map((g) => `<option value="${esc(g.id)}">${esc(g.name)}(${g.count})</option>`).join("")}
            </select>
            <button class="btn btn-primary" data-omikuji-go>🎲 引く</button>
          </div>
          <div class="omikuji-result" data-omikuji-result></div>
        </div>
      </div>`;
  }

  function bindRandom() {
    const btn = app.querySelector("[data-omikuji-go]");
    const logo = app.querySelector("[data-omikuji-logo]");
    const out = app.querySelector("[data-omikuji-result]");
    let last = null;
    btn.addEventListener("click", () => {
      const t = app.querySelector("[data-omikuji-time]").value;
      const gn = app.querySelector("[data-omikuji-genre]").value;
      let list = GAMES.filter((g) => (!t || inBand(g, bandById(t))) && (!gn || (g.genres || []).includes(gn)));
      if (list.length > 1) list = list.filter((g) => g.id !== last);
      logo.classList.remove("shake"); void logo.offsetWidth; logo.classList.add("shake");
      out.innerHTML = "";
      setTimeout(() => {
        if (!list.length) { out.innerHTML = '<div class="empty"><strong>見つからなかった…</strong>条件を変えてみてください。</div>'; return; }
        const g = list[Math.floor(Math.random() * list.length)];
        last = g.id;
        out.innerHTML = cardHtml(g);
      }, 500);
    });
  }

  /* ---------- 画面: お気に入り ---------- */
  function viewFavorites() {
    const list = getFavs().map(gameById).filter(Boolean);
    return `
      <h1 class="page-title">お気に入り</h1>
      <p class="page-lead">♡ を押したゲームが並びます(このブラウザーだけに保存されます)。</p>
      ${list.length ? gridHtml(list) : '<div class="empty"><strong>まだありません</strong>気になるゲームの ♡ を押してみてください。</div>'}`;
  }

  /* ---------- 画面: ゲームの詳しいページ ---------- */
  function meter(label, n) {
    n = Math.max(0, Math.min(5, Number(n) || 0));
    return `<div class="meter"><div class="meter-label"><span>${label}</span><span>${n} / 5</span></div>
      <div class="meter-bar"><span style="width:${n * 20}%"></span></div></div>`;
  }

  function viewGame(id) {
    const g = gameById(id);
    if (!g) return viewNotFound();
    document.title = `${g.title} ｜ ゆっくりゲーム`;
    const fav = getFavs().includes(g.id);
    const s = g.scores || {};
    const guideChip = g.guideline === "あり" ? '<span class="chip chip-green">✔ ガイドラインあり</span>'
      : g.guideline === "なし" ? '<span class="chip chip-red">ガイドラインなし</span>'
      : '<span class="chip chip-gold">ガイドライン要確認</span>';
    const links = (g.links || []).filter((l) => l.url);
    const shared = (x) => (x.genres || []).filter((t) => (g.genres || []).includes(t)).length;
    const related = GAMES.filter((x) => x.id !== g.id && shared(x) > 0).sort((a, b) => shared(b) - shared(a)).slice(0, 4);
    return `
      <nav class="breadcrumb"><a href="#/">ホーム</a> › <a href="${genreHref((g.genres || [])[0] || "")}">${esc((g.genres || [])[0] || "")}</a> › ${esc(g.title)}</nav>
      <section class="detail-hero">
        ${coverHtml(g, false)}
        <div>
          <h1 class="detail-title">${esc(g.title)}</h1>
          <p class="detail-catch">${esc(g.catch)}</p>
          <table class="info-table">
            <tr><th>遊ぶ時間</th><td><b>${timeText(g.minutes)}</b>${g.timeNote ? `<br><small class="time-note">${esc(g.timeNote)}</small>` : ""}</td></tr>
            ${g.videoLength ? `<tr><th>動画の長さ</th><td>1本にすると <b>${esc(g.videoLength)}</b> くらい</td></tr>` : ""}
            <tr><th>タグ</th><td class="tag-cell">${(g.genres || []).slice(0, 10).map((x) => `<a class="chip" href="${genreHref(x)}">${esc(x)}</a>`).join(" ")}${(g.genres || []).length > 10 ? `<details class="more-tags"><summary>ほか${g.genres.length - 10}個</summary>${g.genres.slice(10).map((x) => `<a class="chip" href="${genreHref(x)}">${esc(x)}</a>`).join(" ")}</details>` : ""}</td></tr>
            <tr><th>値段</th><td>${priceText(g.price)}</td></tr>
            <tr><th>体験版</th><td>${g.demo ? `<b class="ok">あり(無料)</b> <a href="${demoUrl(g)}" target="_blank" rel="noopener">体験版のページ ↗</a>` : g.price === 0 ? "本編が無料" : "なし"}</td></tr>
            ${g.japanese !== undefined ? `<tr><th>日本語</th><td>${g.japanese ? `<b class="ok">${jaText(g.japanese)}</b>` : `<b class="ng">${jaText(g.japanese)}</b>`}</td></tr>` : ""}
            ${g.earlyAccess || isUpcoming(g) ? `<tr><th>状態</th><td>${isUpcoming(g) ? `<span class="chip chip-red">発売前</span> ` : ""}${g.earlyAccess ? `<span class="chip chip-gold">早期アクセス</span>(まだ作っている途中)` : ""}</td></tr>` : ""}
            ${g.coop ? `<tr><th>協力プレイ</th><td>${esc(g.coop)}</td></tr>` : ""}
            ${g.controller !== undefined ? `<tr><th>コントローラー</th><td>${g.controller ? "対応" : "キーボード・マウス"}</td></tr>` : ""}
            <tr><th>機種</th><td>${esc((g.platforms || []).join(" / ") || "?")}</td></tr>
            ${g.developer ? `<tr><th>作った人</th><td>${esc(g.developer)}</td></tr>` : ""}
            ${g.released ? `<tr><th>発売日</th><td>${esc(g.released)}${isUpcoming(g) ? "(予定)" : ""}</td></tr>` : ""}
            <tr><th>実況・配信</th><td>${guideChip}</td></tr>
          </table>
          <div class="detail-actions">
            <button class="btn ${fav ? "btn-primary" : ""}" data-fav="${esc(g.id)}" aria-pressed="${fav}">${fav ? "♥ お気に入り済み" : "♡ お気に入り"}</button>
            ${g.demo ? `<a class="btn btn-gold" href="${demoUrl(g)}" target="_blank" rel="noopener">🎮 体験版をさがす ↗</a>` : ""}
            ${links.map((l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}
            ${g.guidelineUrl ? `<a class="btn btn-gold" href="${esc(g.guidelineUrl)}" target="_blank" rel="noopener">ガイドラインを読む ↗</a>` : ""}
          </div>
        </div>
      </section>

      <div class="detail-grid">
        <div>
          ${g.highlight ? `<section class="panel one-video"><h2>🎬 単発動画にするなら</h2>
            <p class="one-video-hl"><b>見せ場</b>${spoiler(g.highlight)}</p>
            <p class="one-video-meta">プレイ ${timeText(g.minutes)}${g.videoLength ? ` → 動画 ${esc(g.videoLength)}` : ""}</p></section>` : ""}
          ${(g.points || []).length ? `<section class="panel"><h2>🎙️ おすすめの理由</h2><ul>${g.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
          ${(g.talk || []).length ? `<section class="panel"><h2>💬 こんな掛け合いができそう</h2><div class="talk">${g.talk.map(([who, text]) =>
            `<div class="talk-row ${who === "b" ? "right" : ""}"><span class="talk-face ${who === "b" ? "b" : "a"}">${who === "b" ? "ま" : "れ"}</span><div class="talk-bubble">${esc(text)}</div></div>`).join("")}</div></section>` : ""}
          ${(g.cautions || []).length ? `<section class="panel warn"><h2>⚠️ 撮る前に気をつけること</h2><ul>${g.cautions.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
        </div>
        <aside>
          <section class="panel">
            <h2>📊 実況向け度</h2>
            <div class="meter"><div class="meter-label"><span>単発おすすめ度</span></div>${stars(g.recommend)}</div>
            <div class="meter"><div class="meter-label"><span>ゆっくり相性</span></div>${stars(g.yukkuri)}</div>
            ${meter("ツッコミどころ", s.tsukkomi)}
            ${meter("こわさ", s.scare)}
            ${meter("お話の濃さ", s.story)}
            ${meter("操作のかんたんさ", s.ease)}
          </section>
          ${(g.tags || []).length ? `<section class="panel"><h2>🏷️ タグ</h2><div class="card-meta">${g.tags.map((t) => `<a class="chip" href="#/search?tag=${encodeURIComponent(t)}">${esc(t)}</a>`).join("")}</div></section>` : ""}
        </aside>
      </div>

      ${related.length ? `<section class="section"><div class="section-head"><h2>似たジャンルのゲーム</h2></div>${gridHtml(related)}</section>` : ""}`;
  }

  /* ---------- 画面: このサイトについて ---------- */
  function viewAbout() {
    return `
      <div class="prose">
        <h1 class="page-title">このサイトについて</h1>
        <p><b>ゆっくりゲーム</b>は、ゆっくり実況の<b>単発動画</b>(1本で完結する動画)におすすめのゲームを紹介するサイトです。
        シリーズの合間の1本や、はじめての投稿、ネタに困った日の1本さがしに使ってください。</p>
        <h2>🎬 名前の由来</h2>
        <p>ゆっくり実況で撮る単発動画にぴったりなゲームを集めたサイトなので、そのまま「ゆっくりゲーム」にしました。覚えやすく、さがしやすい名前です。</p>
        <h2>📏 紹介しているゲームの目安</h2>
        <ul>
          <li>動画1本にまとめられる長さ(だいたい2時間以内にクリアできる)</li>
          <li>はっきりした見せ場(撮れ高)がある</li>
          <li>ゆっくりの掛け合いで盛り上げやすい</li>
        </ul>
        <h2>📊 「実況向け度」の見かた</h2>
        <ul>
          <li><b>単発おすすめ度</b>…1本で完結するか・見せ場があるか・まとめやすいかをまとめた点数(ランキングの順番)</li>
          <li><b>ゆっくり相性</b>…掛け合い・ツッコミのしやすさ</li>
          <li><b>ツッコミどころ</b>…理不尽さや笑える場面の多さ</li>
          <li><b>こわさ</b>…ホラー要素の強さ</li>
          <li><b>お話の濃さ</b>…ストーリーの量・考察のしがい</li>
          <li><b>操作のかんたんさ</b>…詰まりにくさ</li>
        </ul>
        <h2>⚠️ 実況・配信の前に</h2>
        <p>ゲームごとに実況・配信・収益化の決まりがちがいます。のせている情報は目安なので、撮る前にかならず公式のガイドラインを確かめてください。</p>
      </div>`;
  }

  function viewNotFound() {
    return `<div class="empty"><strong>ページが見つかりません</strong><a class="btn" href="#/" style="margin-top:12px">ホームへ戻る</a></div>`;
  }

  /* ---------- 画面の切りかえ ---------- */
  const navMap = { "": "home", ranking: "ranking", search: "search", genres: "genres", time: "time", random: "random", favorites: "favorites", about: "about", game: "search" };

  function route() {
    const hash = location.hash.replace(/^#\/?/, "");
    const [pathPart, query] = hash.split("?");
    const parts = pathPart.split("/").map(decodeURIComponent);
    const params = Object.fromEntries(new URLSearchParams(query || ""));
    document.title = "ゆっくりゲーム ｜ 単発動画で撮れ高が出るゲーム";

    let html;
    switch (parts[0]) {
      case "": html = viewHome(); break;
      case "ranking": html = viewRanking(params); break;
      case "search": html = viewSearch(params); break;
      case "genres": html = viewGenres(); break;
      case "time": html = viewTime(); break;
      case "random": html = viewRandom(); break;
      case "favorites": html = viewFavorites(); break;
      case "about": html = viewAbout(); break;
      case "game": html = viewGame(parts[1]); break;
      default: html = viewNotFound();
    }
    app.innerHTML = html;
    if (parts[0] === "search") bindSearch(params);
    if (parts[0] === "random") bindRandom();

    const current = navMap[parts[0]] || "";
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === current && parts[0] !== "game"));
    document.querySelector(".site-nav").classList.remove("open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }

  /* ---------- まとめてつなぐ ---------- */
  function toggleSpoiler(el) {
    const open = el.classList.toggle("open");
    el.setAttribute("aria-expanded", open);
  }
  document.addEventListener("keydown", (e) => {
    const sp = e.target.closest && e.target.closest("[data-spoiler]");
    if (sp && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.stopPropagation(); toggleSpoiler(sp); }
  }, true);
  document.addEventListener("click", (e) => {
    const sp = e.target.closest("[data-spoiler]");
    if (sp) { e.preventDefault(); toggleSpoiler(sp); return; }
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      e.preventDefault();
      const on = toggleFav(fav.dataset.fav);
      fav.classList.toggle("on", on);
      fav.setAttribute("aria-pressed", on);
      if (fav.classList.contains("fav-btn")) fav.textContent = on ? "♥" : "♡";
      else { fav.textContent = on ? "♥ お気に入り済み" : "♡ お気に入り"; fav.classList.toggle("btn-primary", on); }
      if (location.hash.startsWith("#/favorites")) route();
    }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-search-form]");
    if (!f) return;
    e.preventDefault();
    const q = new FormData(f).get("q").trim();
    location.hash = q ? `#/search?q=${encodeURIComponent(q)}` : "#/search";
  });
  document.querySelector(".menu-toggle").addEventListener("click", (e) => {
    const nav = document.querySelector(".site-nav");
    const open = nav.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });

  window.addEventListener("hashchange", route);
  updateFavCount();
  route();
})();
