
(function () {
  var D = window.FD;
  var state = { lang: "yi", tab: "tree", branch: "all", sibs: {}, town: "buczacz", gfilter: "all", lb: -1 };
  try { var sl = localStorage.getItem("fh-lang"); if (sl === "en" || sl === "yi") state.lang = sl; } catch (e) {}

  function yi() { return state.lang === "yi"; }
  function t(b) { return b ? (yi() ? b.yi : b.en) : ""; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }

  var SIDE_BRANCH = { shia: "hollender", yides: "eisdorfer", hollender: "hollender", zafir: "zafir", eisdorfer: "eisdorfer" };
  var COLORS = { hollender: "#8B3A3A", zafir: "#2F5D50", eisdorfer: "#9A6B16", breuer: "#3D5A73", shared: "#8A6A3B", gold: "#B8892B" };

  // Extra archival photos with captions documented in the family research notes.
  var EXTRA = [
    { id: "x0", kind: "portraits", src: "./photos/hershy-henny-yitty.jpg", title: { yi: "אליקים צבי, העני און יטי", en: "Elyakim Tzvi (Hershy), Henny & Yitty" }, caption: { yi: "ביי ניאגארא פאלס", en: "At Niagara Falls" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "x1", kind: "portraits", src: "./photos/moshe-avrum-chaim-group.jpg", title: { yi: "משה, אברהם יצחק און חיים זאנוויל", en: "Moshe, Avrum Yitzchok & Chaim Zanvil" }, caption: { yi: "משה (לינקס), אברהם יצחק (אינמיטן), חיים זאנוויל (רעכטס)", en: "Moshe (left), Avrum Yitzchok (center), Chaim Zanvil (right)" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "x2", kind: "portraits", src: "./photos/eisdorfer-brothers-group.jpg", title: { yi: "שמואל יואל, שמעון און יעקב יוסף אייזדארפער", en: "Shmuel Yoel, Shimon & Yaakov Yosef Eisdorfer" }, caption: { yi: "פון לינקס צו רעכטס: שמואל יואל, שמעון, יעקב יוסף", en: "Left to right: Shmuel Yoel, Shimon, Yaakov Yosef" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x3", kind: "portraits", src: "./photos/avraham-yitzchak-eisdorfer-child.jpg", title: { yi: "ר' אברהם יצחק אייזדארפער ז\"ל אלס קינד", en: "R' Avraham Yitzchak Eisdorfer z\"l as a child" }, caption: { yi: "אין דרויסן פון 32 Simonffy utca, דעברעצין", en: "Outside 32 Simonffy utca, Debrecen" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x4", kind: "portraits", src: "./photos/nitra-yeshiva-1.jpg", title: { yi: "לערנען אין ניטרא ישיבה", en: "Learning in Nitra Yeshiva" }, caption: { yi: "אינעווייניג", en: "Indoors" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x5", kind: "portraits", src: "./photos/nitra-yeshiva-2.jpg", title: { yi: "לערנען אין ניטרא ישיבה", en: "Learning in Nitra Yeshiva" }, caption: { yi: "אינדרויסן", en: "Outdoors" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x6", kind: "portraits", src: "./photos/satmar-rebbe-ship-r-berl.jpg", title: { yi: "באגלייטן דעם סאטמארער רבי'ן צום שיף", en: "Escorting the Satmar Rebbe to the ship" }, caption: { yi: "ר' בערל מיט דער סדרן-בענדל", en: "R' Berl wearing the sadran armband" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x7", kind: "documents", src: "./photos/debrecen-house-1998-return.jpg", title: { yi: "צוריק צו 32 Simonffy utca (תשנ\"ח)", en: "Return to 32 Simonffy utca (1998)" }, caption: { yi: "מיטן ברך משה זצ\"ל", en: "With the Berach Moshe zt\"l" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x8", kind: "documents", src: "./photos/debrecen-synagogue.jpg", title: { yi: "די ארטאדאקסישע שול אין דעברעצין", en: "Debrecen Orthodox Synagogue" }, caption: { yi: "דעברעצין, אונגארן", en: "Debrecen, Hungary" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x9", kind: "documents", src: "./photos/debrecen-road-sign.jpg", title: { yi: "וועג-שילד קיין דעברעצין", en: "Road sign to Debrecen" }, caption: { yi: "דעברעצין / Mikepércs / Nyíregyháza", en: "Debrecen / Mikepércs / Nyíregyháza" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x10", kind: "documents", src: "./photos/paroches-1-crown.jpg", title: { yi: "פרוכת לע\"נ ר' דוב אייזדארפער הי\"ד", en: "Sefer Torah mantle l'ilui nishmas R' Dov Eisdorfer הי\"ד" }, caption: { yi: "געשטיקט — קרוין און טייטלביימער", en: "Embroidered — crown & palms" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x11", kind: "documents", src: "./photos/paroches-2-pillars.jpg", title: { yi: "פרוכת לע\"נ ר' דוב אייזדארפער הי\"ד", en: "Sefer Torah mantle l'ilui nishmas R' Dov Eisdorfer הי\"ד" }, caption: { yi: "געשטיקט — זיילן", en: "Embroidered — pillars" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x12", kind: "documents", src: "./photos/aron-kodesh-1.jpg", title: { yi: "ארון קודש מיטן פרוכת לע\"נ ר' דוב הי\"ד", en: "Aron Kodesh with the memorial paroches" }, caption: { yi: "קרוין און טייטלביימער", en: "Crown & palms" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x13", kind: "documents", src: "./photos/aron-kodesh-2.jpg", title: { yi: "ארון קודש מיטן פרוכת לע\"נ ר' דוב הי\"ד", en: "Aron Kodesh with the memorial paroches" }, caption: { yi: "זיילן", en: "Pillars" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x14", kind: "matzeivos", src: "./photos/avraham-yitzchak-eisdorfer-matzeiva.jpg", title: { yi: "מצבה: ר' אברהם יצחק אייזדארפער ז\"ל", en: "Matzeiva: R' Avraham Yitzchak Eisdorfer z\"l" }, caption: { yi: "כ\"ב אדר א' תשע\"א", en: "22 Adar I 5771" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x15", kind: "matzeivos", src: "./photos/matzeiva-chaya-sarah-zafir-784.jpg", title: { yi: "מצבה: באבא חיה שרה זאפיר ע\"ה", en: "Matzeiva: Baba Chaya Sarah Zafir a\"h" }, caption: { yi: "קרית יואל (#784) — כ\"ח כסלו תשס\"ב", en: "Kiryas Yoel (#784) — 28 Kislev 5762" }, branch: { yi: "זאפיר", en: "Zafir" } },
    { id: "x16", kind: "matzeivos", src: "./photos/matzeiva-1893.jpg", title: { yi: "מצבה: ר' חיים יוסף ברייער (מאנטרעאל)", en: "Matzeiva: R' Chaim Yosef Breuer (Montreal)" }, caption: { yi: "קרית יואל (#1893) — כ\"ח אב תשנ\"ח", en: "Kiryas Yoel (#1893) — 28 Av 5758" }, branch: { yi: "ברייער", en: "Breuer" } },
    { id: "x17", kind: "matzeivos", src: "./photos/matzeiva-1468.jpg", title: { yi: "מצבה: ר' אברהם ברייער", en: "Matzeiva: R' Avraham Breuer" }, caption: { yi: "קרית יואל (#1468) — ט\"ו כסלו תשע\"ב", en: "Kiryas Yoel (#1468) — 15 Kislev 5772" }, branch: { yi: "ברייער", en: "Breuer" } },
    { id: "x18", kind: "matzeivos", src: "./photos/matzeiva-10099.jpg", title: { yi: "מצבה: ר' משה ברייער בן ר' חיים אריה", en: "Matzeiva: R' Moshe Breuer ben R' Chaim Aryeh" }, caption: { yi: "(#10099) — כ' אב תשל\"ג", en: "(#10099) — 20 Av 5733" }, branch: { yi: "ברייער", en: "Breuer" } }
  ];
  var GALLERY = D.GALLERY.concat(EXTRA);

  // ---------- lookups ----------
  var chainNodes = {};
  (function walkAll() {
    function walk(items) { items.forEach(function (it) { if (it.node) chainNodes[it.node.key] = it.node; if (it.pair) it.pair.forEach(function (p) { chainNodes[p.key] = p; }); if (it.tracks) it.tracks.forEach(walk); }); }
    D.COLUMNS.forEach(function (c) { walk(c.chain); });
  })();
  function person(id) { return D.PEOPLE.find(function (p) { return p.id === id; }); }
  function sibling(id) { return D.ALL_SIBLINGS.find(function (p) { return p.id === id; }); }
  var PHOTO_OVERRIDE = {
    "sib-elyakim": { src: "./photos/elyakim-tzvi-hollender.jpg", alt: { yi: "אליקים צבי האללענדער", en: "Elyakim Tzvi Hollender" }, caption: { yi: "אליקים צבי האללענדער", en: "Elyakim Tzvi Hollender" } }
  };
  var MODAL_EXTRA = {
    "sib-elyakim": { src: "./photos/hershy-henny-yitty.jpg", alt: { yi: "אליקים צבי, העני און יטי", en: "Elyakim Tzvi, Henny & Yitty" }, caption: { yi: "אליקים צבי, העני און יטי ביי ניאגארא פאלס", en: "Elyakim Tzvi, Henny & Yitty at Niagara Falls" } }
  };
  function imageFor(id) {
    if (PHOTO_OVERRIDE[id]) return PHOTO_OVERRIDE[id];
    var p = person(id); if (p && p.image) return p.image;
    var s = sibling(id); if (s && s.image) return s.image;
    var n = chainNodes[id];
    if (n) { if (n.person) { var pp = person(n.person); if (pp && pp.image && !n.detail) return pp.image; } }
    return null;
  }
  var SIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="4" fill="currentColor"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" fill="currentColor"/></svg>';
  function avatar(id, cls) {
    var img = imageFor(id);
    if (img) return '<span class="av ' + (cls || "") + '"><img src="' + esc(img.src) + '" alt="" loading="lazy" decoding="async"></span>';
    return '<span class="av ph ' + (cls || "") + '" title="' + (yi() ? "נאך קיין בילד" : "No photo yet") + '">' + SIL + "</span>";
  }

  // ---------- header ----------
  var TABS = [
    { key: "tree", yi: "שטאמבוים", en: "Family Tree" },
    { key: "map", yi: "מאפע", en: "Roots Map" },
    { key: "stories", yi: "נעמען און געשיכטעס", en: "Names & Stories" },
    { key: "photos", yi: "בילדער", en: "Photos" }
  ];
  function renderHeader() {
    document.documentElement.lang = yi() ? "yi" : "en";
    document.documentElement.dir = yi() ? "rtl" : "ltr";
    document.getElementById("title").textContent = yi() ? "אונזער משפחה-יוחס — אברהם יצחק און שלמה זאב" : "Our Family Lineage — Avrum Yitzchok & Shloma Zev";
    document.getElementById("langBtn").textContent = yi() ? "English" : "אידיש";
    document.getElementById("printBtn").textContent = yi() ? "דרוקן / PDF" : "Print / PDF";
    document.getElementById("tabs").innerHTML = TABS.map(function (tb) {
      return '<button class="tab" role="tab" data-tab="' + tb.key + '" aria-selected="' + (state.tab === tb.key) + '">' + esc(yi() ? tb.yi : tb.en) + "</button>";
    }).join("");
  }

  // ---------- tree ----------
  function arrow(h) { h = h || 24; return '<svg class="arrow" width="18" height="' + h + '" viewBox="0 0 18 ' + h + '" aria-hidden="true"><line x1="9" y1="0" x2="9" y2="' + (h - 7) + '" stroke="currentColor" stroke-width="2"/><path d="M4 ' + (h - 9) + " L9 " + (h - 2) + " L14 " + (h - 9) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function fork() {
    return '<div class="arrow" style="position:relative;height:40px;width:100%" aria-hidden="true"><svg viewBox="0 0 1000 40" preserveAspectRatio="none" style="display:block;width:100%;height:100%"><path d="M500 0 V16 H250 V38 M500 16 H750 V38" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>' +
      ["25%", "75%"].map(function (l) { return '<svg width="12" height="8" viewBox="0 0 12 8" style="position:absolute;bottom:0;left:' + l + ';transform:translateX(-50%)"><path d="M1 1 L6 7 L11 1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }).join("") + "</div>";
  }
  function siblingsOf(side) { return D.ALL_SIBLINGS.filter(function (x) { return x.side === side; }); }
  function sibToggle(side) {
    var open = !!state.sibs[side];
    return '<button class="sibt" data-sib="' + side + '" aria-expanded="' + open + '">' + (open ? "−" : "+") + (siblingsOf(side).length - 1) + " " + (yi() ? "געשוויסטער" : "siblings") + "</button>";
  }
  function sibList(side) {
    var info = D.SIDE_INFO[side];
    var open = !!state.sibs[side];
    return '<div class="sibs" style="--b:' + COLORS[SIDE_BRANCH[side]] + '"' + (open ? "" : " hidden") + '><div class="lbl">' + esc(t(info.strip)) + '</div><ol>' +
      siblingsOf(side).map(function (x, i) {
        return '<li><button class="sibrow' + (x.parent ? " parent" : "") + '" data-open="' + x.id + '"><span class="n">' + (i + 1) + "</span>" + avatar(x.id, "av-sm") + "<span>" + esc(t(x.name)) + "</span>" +
          (x.parent ? '<span class="hl">' + esc(t(info.highlight).replace(" · ", "")) + "</span>" : "") + "</button></li>";
      }).join("") + "</ol></div>";
  }
  function chainCard(n) {
    var clickable = !!(n.person || n.detail);
    var raw = t(n.name);
    var name = n.tzadik ? raw.replace(/^★\s*/, "") : raw;
    var id = n.detail ? n.key : (n.person || n.key);
    var avId = n.detail ? n.key : (n.person || n.key);
    var inner = (n.tzadik ? '<span class="seal">★</span>' : "") + avatar(avId, "av-lg") + '<div class="nm">' + esc(name) + "</div>" + (n.tag ? '<div class="tg">' + esc(t(n.tag)) + "</div>" : "");
    var btn = clickable ? '<button class="card' + (n.gold ? " gold" : "") + '" data-open="' + id + '">' + inner + "</button>" : '<div class="card' + (n.gold ? " gold" : "") + '">' + inner + "</div>";
    return '<div class="cc">' + btn + (n.sibs ? sibToggle(n.sibs) + sibList(n.sibs) : "") + "</div>";
  }
  function chainItems(items, single) {
    return items.map(function (it, i) {
      var split = !!(it.tracks && it.tracks.length > 1);
      var h = "";
      if (i > 0) h += (split && single) ? arrow() : arrow();
      if (it.node) h += chainCard(it.node);
      if (it.pair) h += '<div class="pair">' + it.pair.map(chainCard).join("") + "</div>";
      if (it.tracks) {
        var two = split && single;
        h += '<div class="tracks' + (two ? " two" : "") + '" ' + (two ? 'style="display:grid;grid-template-columns:1fr 1fr;align-items:start"' : "") + ">" + it.tracks.map(function (tr) {
          return '<div class="track' + (split ? " split" : "") + '">' + chainItems(tr, single) + "</div>";
        }).join("") + "</div>";
      }
      if (it.bridge) h += '<div class="bridge">' + (yi() ? "★ דא טרעפן זיך ביידע זייטן" : "★ Both sides meet here") + "</div>";
      return '<div class="item">' + h + "</div>";
    }).join("");
  }
  function column(k, single) {
    var col = D.COLUMNS.find(function (c) { return c.key === k; });
    return '<div class="col" style="--b:' + COLORS[k] + '">' + arrow(20) + '<div class="coltitle">' + esc(t(col.title)) + "</div>" + chainItems(col.chain, single) + "</div>";
  }
  function parentCol(side, name, surname) {
    return '<div class="pcol" style="--b:' + COLORS[SIDE_BRANCH[side]] + '"><button class="pcard" data-open="shia-yides">' + avatar(side === "shia" ? "sib-shia" : "sib-yides", "av-lg") + '<div class="nm">' + esc(name) + '</div><div class="sub">' + esc(surname) + "</div></button>" + sibToggle(side) + sibList(side) + "</div>";
  }
  function renderTree() {
    var pills = [{ key: "all", label: yi() ? "אלע" : "All" }].concat(D.COLUMNS.map(function (c) { return { key: c.key, label: t(c.title) }; }));
    var h = '<div class="pills noprint">' + pills.map(function (p) { return '<button class="pill" data-branch="' + p.key + '" aria-pressed="' + (state.branch === p.key) + '" style="--b:' + COLORS[p.key === "all" ? "shared" : p.key] + '">' + esc(p.label) + "</button>"; }).join("") + "</div>";
    h += '<div class="col" style="--b:' + COLORS.shared + '">';
    h += '<div class="children">' + ["avrum-yitzchok", "zev"].map(function (cid) {
      var tag = D.TAGS[cid];
      return '<button class="child" data-open="' + cid + '"><div class="row" style="gap:8px">' + avatar(cid, "av-lg ring") + '<div class="nm">' + (yi() ? (cid === "zev" ? "שלמה זאב" : "אברהם יצחק") : (cid === "zev" ? "Shloma Zev" : "Avrum Yitzchok")) + "</div></div>" + (tag ? '<div class="tag">' + esc(t(tag)) + "</div>" : "") + "</button>";
    }).join("") + "</div>";
    h += arrow(30);
    h += '<div class="parents">' + parentCol("shia", yi() ? "יושע" : "Shia", yi() ? "(האללענדער)" : "(Hollender)") +
      '<div class="marriage"><svg width="44" height="14" viewBox="0 0 44 14" aria-hidden="true"><line x1="0" y1="7" x2="44" y2="7" stroke="currentColor" stroke-width="2"/><circle cx="22" cy="7" r="5.5" fill="#FFFDF9" stroke="currentColor" stroke-width="1.5"/></svg></div>' +
      parentCol("yides", yi() ? "יודת" : "Yides", yi() ? "(אייזדארפער)" : "(Eisdorfer)") + "</div>";
    if (state.branch === "all") {
      h += fork();
      h += '<div class="sides">' + [["hollender", "zafir"], ["eisdorfer", "breuer"]].map(function (sd) {
        var col = D.COLUMNS.find(function (c) { return c.key === sd[0]; });
        return '<div class="side" style="--b:' + COLORS.shared + '">' + arrow() + '<div class="side-label">' + esc(t(col.side)) + "</div>" + fork() + '<div class="cols2">' + column(sd[0]) + column(sd[1]) + "</div></div>";
      }).join("") + "</div>";
    } else {
      h += '<div class="col" style="--b:' + COLORS[state.branch] + ";max-width:" + (state.branch === "eisdorfer" ? "680px" : "440px") + '">' + arrow(26) + column(state.branch, true) + "</div>";
    }
    h += "</div>";
    document.getElementById("tree").innerHTML = printTitle("tree") + h;
  }

  // ---------- map ----------
  var mapObj = null, markers = {};
  function catColor(tw) { var c = tw.category.en; return c === "Israel" ? "#2F5D50" : c === "North America" ? "#3D5A73" : "#8B3A3A"; }
  function renderMap() {
    var h = '<div class="mapwrap"><div id="map"></div><div class="townlist">' + D.TOWNS.map(function (tw) {
      return '<button class="townbtn' + (state.town === tw.id ? " active" : "") + '" data-town="' + tw.id + '"><div>' + esc(t(tw.name)) + '</div><div class="c">' + esc(t(tw.category)) + " · " + esc(t(tw.detail)) + "</div></button>";
    }).join("") + "</div></div><div class=\"towncard\" id=\"towncard\"></div>";
    document.getElementById("mapPanel").innerHTML = printTitle("map") + h;
    renderTownCard();
    if (!window.L) { document.getElementById("map").innerHTML = '<div style="padding:20px;color:#7A6F64">' + (yi() ? "די מאפע לאדט זיך נישט (קיין אינטערנעט)." : "Map could not load (offline).") + "</div>"; return; }
    if (mapObj) { mapObj.remove(); mapObj = null; }
    mapObj = L.map("map", { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(mapObj);
    markers = {};
    var bounds = [];
    D.TOWNS.forEach(function (tw) {
      var star = /★/.test(tw.name.yi);
      var icon = L.divIcon({ className: "", iconSize: [star ? 26 : 18, star ? 26 : 18], iconAnchor: [star ? 13 : 9, star ? 13 : 9],
        html: '<div style="width:100%;height:100%;border-radius:50%;background:' + (star ? "#B8892B" : catColor(tw)) + ';border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35);color:#fff;font-size:14px;line-height:' + (star ? 22 : 14) + 'px;text-align:center">' + (star ? "★" : "") + "</div>" });
      var m = L.marker([tw.lat, tw.lng], { icon: icon, title: t(tw.name) }).addTo(mapObj);
      m.bindTooltip(t(tw.name), { direction: "top", offset: [0, -8] });
      m.on("click", function () { selectTown(tw.id); });
      markers[tw.id] = m;
      bounds.push([tw.lat, tw.lng]);
    });
    mapObj.fitBounds(bounds, { padding: [30, 30] });
    setTimeout(function () { if (mapObj) mapObj.invalidateSize(); }, 200);
  }
  function renderTownCard() {
    var tw = D.TOWNS.find(function (x) { return x.id === state.town; }) || D.TOWNS[0];
    var c = document.getElementById("towncard"); if (!c) return;
    c.innerHTML = '<div class="badge">' + esc(t(tw.category)) + "</div><h3>" + esc(t(tw.name)) + '</h3><div class="m-line"><b>' + esc(t(tw.detail)) + '</b></div><div class="m-line">' + esc(t(tw.people)) + '</div><div class="m-line" style="color:var(--muted)">' + esc(t(tw.note)) + "</div>";
  }
  function selectTown(id) {
    state.town = id;
    document.querySelectorAll(".townbtn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-town") === id); });
    renderTownCard();
    var tw = D.TOWNS.find(function (x) { return x.id === id; });
    if (mapObj && tw) { mapObj.panTo([tw.lat, tw.lng]); if (markers[id]) markers[id].openTooltip(); }
  }

  // ---------- stories ----------
  var NS_IMG = ["avrum-yitzchok", "zev", "yaakov-zalman-hollender", "chana-faiga-hollender"];
  function renderStories() {
    var h = '<section class="nsec"><h2>' + (yi() ? "נעמען און נאך וועמען זיי הייסן" : "Namesakes") + '</h2><div class="nsgrid">' + D.NAMESAKES.map(function (n, i) {
      var br = n.branch === "shared" ? "shared" : n.branch;
      return '<div class="nscard" style="--b:' + COLORS[br] + '">' + avatar(NS_IMG[i], "") .replace('class="av', 'class="av') + '<div class="who">' + esc(t(n.child)) + '</div><div class="arrowtxt">↓</div><div class="after">' + esc(t(n.after)) + '</div><div class="note">' + esc(t(n.note)) + "</div></div>";
    }).join("") + "</div></section>";
    var shia = yi() ? ["יושע", "האללענדער", "פרידמאן", "גיטל (לאקס)", "★ המקובל ר' אברהם דוד לאקס הי\"ד", "ר' ישראל דוב לאקס"] : ["Shia", "Hollender", "Friedman", "Gittel (Laks)", "★ Mekubal R' Avraham David Laks הי\"ד", "R' Yisrael Dov Laks"];
    var yides = yi() ? ["יודת", "אייזדארפער", "באבע רחל (לעבאוויטש)", "לאה (לאקס)", "ר' משה לאקס", "ר' ישראל דוב לאקס"] : ["Yides", "Eisdorfer", "Bubby Rachel (Lebovits)", "Leah (Laks)", "R' Moshe Laks", "R' Yisrael Dov Laks"];
    function steps(a) { return a.map(function (s, i) { return "<div>" + esc(s) + "</div>" + (i < a.length - 1 ? '<div style="color:var(--muted)">↓</div>' : ""); }).join(""); }
    h += '<section class="nsec"><h2>' + (yi() ? "וואו ביידע זייטן טרעפן זיך" : "Where both sides meet") + '</h2><div class="conv">' +
      '<div class="sidebox" style="--b:' + COLORS.hollender + '"><b>' + (yi() ? "צד האב — יושע'ס צד" : "Father's side — Shia") + '</b><div class="steps">' + steps(shia) + "</div></div>" +
      '<div class="sidebox" style="--b:' + COLORS.eisdorfer + '"><b>' + (yi() ? "צד האם — יודת'ס צד" : "Mother's side — Yides") + '</b><div class="steps">' + steps(yides) + "</div></div>" +
      '<div class="root"><h3>' + (yi() ? "★ דער בוטשאטשער רב (ר' אברהם דוד וואהרמאן זי\"ע)" : "★ The Buczacz Rav (R' Avraham David Wahrmann)") + '</h3><div class="bridge" style="display:inline-block">' + (yi() ? "★ דא טרעפן זיך ביידע זייטן" : "★ Both sides meet here") + "</div></div></div></section>";
    h += '<section class="nsec"><h2>' + (yi() ? "געשיכטעס פון דער משפחה" : "Family stories") + '</h2><div class="timeline">' + D.STORIES.map(function (s) {
      return '<div class="tl" style="--b:' + COLORS[s.branch] + '"><div class="yr">' + esc(s.year) + "</div><h3>" + esc(t(s.title)) + "</h3><div>" + esc(t(s.body)) + "</div></div>";
    }).join("") + "</div></section>";
    document.getElementById("stories").innerHTML = printTitle("stories") + h;
  }

  // ---------- gallery ----------
  function visibleGallery() { return state.gfilter === "all" ? GALLERY : GALLERY.filter(function (g) { return g.kind === state.gfilter; }); }
  function renderGallery() {
    var f = [{ k: "all", yi: "אלע", en: "All" }, { k: "portraits", yi: "פארטרעטן", en: "Portraits" }, { k: "documents", yi: "דאקומענטן", en: "Documents" }, { k: "matzeivos", yi: "מצבות", en: "Matzeivos" }];
    var h = '<div class="pills noprint">' + f.map(function (x) { return '<button class="pill" data-gf="' + x.k + '" aria-pressed="' + (state.gfilter === x.k) + '" style="--b:var(--shared)">' + esc(yi() ? x.yi : x.en) + "</button>"; }).join("") + "</div>";
    h += '<div class="grid">' + visibleGallery().map(function (g, i) {
      var parts = String(g.ratio || "3/4").split("/"); var land = g.ratio && (+parts[0] > +parts[1]);
      var cls = "gitem" + (land ? " land" : "") + (g.kind === "documents" ? " doc" : "") + (g.kind === "matzeivos" ? " mat" : "");
      return '<button class="' + cls + '" data-lb="' + i + '"><div class="ph-box"><img src="' + esc(g.src) + '" alt="' + esc(t(g.title)) + '" loading="eager" decoding="async"></div><div class="gt">' + esc(t(g.title)) + '</div><div class="gc">' + esc(t(g.caption)) + "</div></button>";
    }).join("") + "</div>";
    document.getElementById("photos").innerHTML = printTitle("photos") + h;
  }
  function openLb(src, caption, list, idx) {
    state.lbList = list || [{ src: src, cap: caption }];
    state.lb = list ? idx : 0;
    showLb();
  }
  function showLb() {
    var it = state.lbList[state.lb];
    var lb = document.getElementById("lb");
    lb.hidden = false;
    lb.querySelector("img").src = it.src;
    lb.querySelector(".cap").textContent = it.cap || "";
    var multi = state.lbList.length > 1;
    lb.querySelector(".prev").style.display = multi ? "" : "none";
    lb.querySelector(".next").style.display = multi ? "" : "none";
  }
  function stepLb(d) { var n = state.lbList.length; state.lb = (state.lb + d + n) % n; showLb(); }


  var FAMILIES = {
    "sib-elyakim": { spouse: { yi: "העני (גרין)", en: "Henny Green" }, children: [{ yi: "יטי", en: "Yitty" }] },
    "sib-bracha-eidel": { spouse: { yi: "שמילי בראדי", en: "Shmily Brody" }, children: [
      { yi: "שמואל יואל", en: "Shmeal Yoel" }, { yi: "שרה", en: "Sura" }, { yi: "אברהם יצחק", en: "Avrum Yitzchok" },
      { yi: "מרים", en: "Miriam" }, { yi: "רחל", en: "Ruchel" }, { yi: "יודת", en: "Yides" } ] },
    "sib-shmuel-yoel": { spouse: { yi: "ביילא ווירצבערגער", en: "Beilu Wurtzberger" }, children: [
      { yi: "מרדכי", en: "Mordechai" }, { yi: "יטי", en: "Yitty" }, { yi: "שעיה", en: "Shaya" },
      { yi: "רחל", en: "Ruchel" }, { yi: "אייגי", en: "Aigy" } ] },
    "sib-shimon": { spouse: { yi: "גאלדי שפיצער", en: "Goldy Spitzer" }, children: [{ yi: "אלי", en: "Eli" }] }
  };
  function familyBlock(id) {
    var f = FAMILIES[id]; if (!f) return "";
    var h = '<div class="fam"><div class="fam-title">' + (yi() ? "משפחה" : "Family") + '</div>';
    h += '<div class="fam-row"><span class="fam-k">' + (yi() ? "בן/בת זוג" : "Spouse") + '</span><span class="fam-v">' + esc(t(f.spouse)) + "</span></div>";
    if (f.children && f.children.length) {
      h += '<div class="fam-row"><span class="fam-k">' + (yi() ? "קינדער" : "Children") + '</span><span class="fam-kids">' +
        f.children.map(function (c, i) { return '<span class="fam-kid">' + (f.children.length > 1 ? '<span class="n">' + (i + 1) + "</span>" : "") + esc(t(c)) + "</span>"; }).join("") + "</span></div>";
    }
    return h + "</div>";
  }

  // ---------- detail modal ----------
  function openDetail(id) {
    var p = person(id), s = sibling(id), n = chainNodes[id];
    var d = { branch: "shared" };
    if (p) {
      d = { id: p.id, branch: p.branch, name: t(p.name), role: t(p.role), dates: t(p.dates), yahrzeit: t(p.yahrzeit), towns: t(p.towns), namesake: t(p.namesake), story: t(p.story), image: p.image, badge: t(D.GEN_SHORT[p.gen]) };
    } else if (s) {
      var info = D.SIDE_INFO[s.side];
      d = { id: s.id, branch: SIDE_BRANCH[s.side], name: t(s.name) + (t(info.surname) ? " " + t(info.surname) : ""), role: t(info.label) + (s.parent ? t(info.highlight) : ""), story: t(info.parents), namesake: t(s.namesake), image: s.image, badge: t(info.strip) };
    } else if (n && n.detail) {
      d = { id: n.key, branch: "shared", name: t(n.name), role: t(n.detail.role), story: t(n.detail.story) };
      // find column branch
      D.COLUMNS.forEach(function (c) { var found = false; (function w(items) { items.forEach(function (it) { if (it.node && it.node.key === n.key) found = true; if (it.pair) it.pair.forEach(function (q) { if (q.key === n.key) found = true; }); if (it.tracks) it.tracks.forEach(w); }); })(c.chain); if (found) d.branch = c.key; });
    } else if (n && n.person) { return openDetail(n.person); }
    else return;
    var img = d.image || (d.id ? imageFor(d.id) : null);
    var av = img ? '<span class="av"><img src="' + esc(img.src) + '" alt=""></span>' : '<span class="av ph">' + SIL + "</span>";
    var h = '<div class="m-head">' + av + "<div>" + (d.badge ? '<div class="badge">' + esc(d.badge) + "</div>" : "") + '<div class="m-name">' + esc(d.name) + "</div>" + (d.role ? '<div class="m-role">' + esc(d.role) + "</div>" : "") + "</div></div>";
    if (d.dates) h += '<div class="m-line">' + esc(d.dates) + "</div>";
    if (d.yahrzeit) h += '<div class="m-line"><b>' + (yi() ? "יארצייט: " : "Yahrzeit: ") + "</b>" + esc(d.yahrzeit) + "</div>";
    if (d.towns) h += '<div class="m-line"><b>' + (yi() ? "ערטער: " : "Places: ") + "</b>" + esc(d.towns) + "</div>";
    if (d.namesake) h += '<div class="m-line"><b>' + (yi() ? "נאמען: " : "Namesake: ") + "</b>" + esc(d.namesake) + "</div>";
    if (d.story) h += '<div class="m-story">' + esc(d.story) + "</div>";
    if (s) h += familyBlock(s.id);
    if (img) h += '<div class="m-img"><img src="' + esc(img.src) + '" alt="' + esc(t(img.alt)) + '" data-zoom="' + esc(img.src) + '"><div class="m-cap">' + esc(t(img.caption)) + "</div></div>";
    var mx = s ? MODAL_EXTRA[s.id] : null;
    if (mx) h += '<div class="m-img"><img src="' + esc(mx.src) + '" alt="' + esc(t(mx.alt)) + '" data-zoom="' + esc(mx.src) + '"><div class="m-cap">' + esc(t(mx.caption)) + "</div></div>";
    if (!img) h += '<div class="m-cap" style="margin-top:10px">' + (yi() ? "נאך קיין בילד — מען קען צולייגן א בילד." : "No photo yet — a photo can be added.") + "</div>";
    var m = document.getElementById("modal");
    m.style.setProperty("--b", COLORS[d.branch] || COLORS.shared);
    m.querySelector(".m-body").innerHTML = h;
    document.getElementById("overlay").hidden = false;
  }
  function closeDetail() { document.getElementById("overlay").hidden = true; }

  function printTitle(k) {
    var tb = TABS.find(function (x) { return x.key === k; });
    return '<div class="print-title"><h2>' + esc(yi() ? tb.yi : tb.en) + "</h2></div>";
  }

  function renderAll() {
    renderHeader();
    TABS.forEach(function (tb) { document.getElementById("panel-" + tb.key).hidden = state.tab !== tb.key; });
    renderTree(); renderStories(); renderGallery(); if (state.tab === "map") renderMap();
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("button, img");
    if (!b) return;
    if (b.dataset.tab) { state.tab = b.dataset.tab; renderAll(); window.scrollTo({ top: 0 }); return; }
    if (b.dataset.branch) { state.branch = b.dataset.branch; renderTree(); return; }
    if (b.dataset.sib) { state.sibs[b.dataset.sib] = !state.sibs[b.dataset.sib]; renderTree(); return; }
    if (b.dataset.open) { openDetail(b.dataset.open); return; }
    if (b.dataset.town) { selectTown(b.dataset.town); return; }
    if (b.dataset.gf) { state.gfilter = b.dataset.gf; renderGallery(); return; }
    if (b.dataset.lb != null) {
      var list = visibleGallery().map(function (g) { return { src: g.src, cap: t(g.title) + " — " + t(g.caption) }; });
      openLb(null, null, list, +b.dataset.lb); return;
    }
    if (b.dataset.zoom) { openLb(b.dataset.zoom, b.alt); return; }
    if (b.id === "langBtn") { state.lang = yi() ? "en" : "yi"; try { localStorage.setItem("fh-lang", state.lang); } catch (e2) {} closeDetail(); renderAll(); return; }
    if (b.id === "printBtn") { window.print(); return; }
    if (b.classList.contains("close")) { closeDetail(); return; }
    if (b.classList.contains("x")) { document.getElementById("lb").hidden = true; return; }
    if (b.classList.contains("prev")) { stepLb(yi() ? 1 : -1); return; }
    if (b.classList.contains("next")) { stepLb(yi() ? -1 : 1); return; }
  });
  document.getElementById("overlay").addEventListener("click", function (e) { if (e.target.id === "overlay") closeDetail(); });
  document.getElementById("lb").addEventListener("click", function (e) { if (e.target.id === "lb") document.getElementById("lb").hidden = true; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeDetail(); document.getElementById("lb").hidden = true; }
    var lb = document.getElementById("lb");
    if (!lb.hidden && e.key === "ArrowLeft") stepLb(-1);
    if (!lb.hidden && e.key === "ArrowRight") stepLb(1);
  });
  window.addEventListener("beforeprint", function () { if (mapObj) mapObj.invalidateSize(); });
  renderAll();
})();
