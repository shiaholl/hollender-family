
(function () {
  var D = window.FD;
  var state = { lang: "yi", tab: "tree", branch: "all", sibs: {}, town: "buczacz", gfilter: "all", lb: -1 };
  try { var sl = localStorage.getItem("fh-lang"); if (sl === "en" || sl === "yi") state.lang = sl; } catch (e) {}

  function yi() { return state.lang === "yi"; }
  function t(b) { return b ? (yi() ? b.yi : b.en) : ""; }
  // Everyday English names (English mode only; Yiddish keeps the formal names).
  var EN_EVERYDAY = { "chana-faiga-hollender": "Chani Hollender", "gp-z-3": "Chani", "sib-chanani": "Lippy", "gp-z-6": "Esty", "matisyahu-hollender": "Matis Hollender", "gp-h-4": "Matis" };
  function enName(id) { return (!yi() && id && EN_EVERYDAY[id]) ? EN_EVERYDAY[id] : null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }

  var SIDE_BRANCH = { shia: "hollender", yides: "eisdorfer", hollender: "hollender", zafir: "zafir", eisdorfer: "eisdorfer" };
  var COLORS = { hollender: "#8B3A3A", zafir: "#2F5D50", eisdorfer: "#9A6B16", breuer: "#3D5A73", shared: "#8A6A3B", gold: "#B8892B" };

  // Extra archival photos with captions documented in the family research notes.
  var EXTRA = [
    { id: "x3", kind: "portraits", src: "./photos/avraham-yitzchak-eisdorfer-child.jpg", title: { yi: "ר' אברהם יצחק אייזדארפער ז\"ל אלס קינד", en: "R' Avraham Yitzchak Eisdorfer z\"l as a child" }, caption: { yi: "אין דרויסן פון 32 Simonffy utca, דעברעצין", en: "Outside 32 Simonffy utca, Debrecen" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x4", kind: "portraits", src: "./photos/nitra-yeshiva-1.jpg", title: { yi: "לערנען אין ניטרא ישיבה", en: "Learning in Nitra Yeshiva" }, caption: { yi: "אינעווייניג", en: "Indoors" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x5", kind: "portraits", src: "./photos/nitra-yeshiva-2.jpg", title: { yi: "לערנען אין ניטרא ישיבה", en: "Learning in Nitra Yeshiva" }, caption: { yi: "אינדרויסן", en: "Outdoors" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x6", kind: "portraits", src: "./photos/satmar-rebbe-ship-r-berl.jpg", title: { yi: "באגלייטן דעם סאטמארער רבי'ן צום שיף", en: "Escorting the Satmar Rebbe to the ship" }, caption: { yi: "ר' בערל מיט דער סדרן-בענדל", en: "R' Berl wearing the sadran armband" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x7", kind: "documents", src: "./photos/debrecen-house-1998-return.jpg", title: { yi: "צוריק צו 32 Simonffy utca (תשנ\"ח)", en: "Return to 32 Simonffy utca (1998)" }, caption: { yi: "מיטן ברך משה זצ\"ל", en: "With the Berach Moshe zt\"l" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x8", kind: "documents", src: "./photos/debrecen-synagogue.jpg", title: { yi: "די ארטאדאקסישע שול אין דעברעצין", en: "Debrecen Orthodox Synagogue" }, caption: { yi: "דעברעצין, אונגארן", en: "Debrecen, Hungary" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x9", kind: "documents", src: "./photos/debrecen-road-sign.jpg", title: { yi: "וועג-שילד קיין דעברעצין", en: "Road sign to Debrecen" }, caption: { yi: "דעברעצין / Mikepércs / Nyíregyháza", en: "Debrecen / Mikepércs / Nyíregyháza" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x10", kind: "documents", src: "./photos/paroches-1-crown.jpg", title: { yi: "פרוכת לע\"נ ר' דוב אייזדארפער הי\"ד", en: "Sefer Torah mantle l'ilui nishmas R' Dov Eisdorfer הי\"ד" }, caption: { yi: "געשטיקט, קרוין און טייטלביימער", en: "Embroidered, crown & palms" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x11", kind: "documents", src: "./photos/paroches-2-pillars.jpg", title: { yi: "פרוכת לע\"נ ר' דוב אייזדארפער הי\"ד", en: "Sefer Torah mantle l'ilui nishmas R' Dov Eisdorfer הי\"ד" }, caption: { yi: "געשטיקט, זיילן", en: "Embroidered, pillars" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x12", kind: "documents", src: "./photos/aron-kodesh-1.jpg", title: { yi: "ארון קודש מיטן פרוכת לע\"נ ר' דוב הי\"ד", en: "Aron Kodesh with the memorial paroches" }, caption: { yi: "קרוין און טייטלביימער", en: "Crown & palms" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x14", kind: "matzeivos", src: "./photos/avraham-yitzchak-eisdorfer-matzeiva.jpg", title: { yi: "מצבה: ר' אברהם יצחק אייזדארפער ז\"ל", en: "Matzeiva: R' Avraham Yitzchak Eisdorfer z\"l" }, caption: { yi: "כ\"ב אדר א' תשע\"א", en: "22 Adar I 5771" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "x15", kind: "matzeivos", src: "./photos/matzeiva-chaya-sarah-zafir-784.jpg", title: { yi: "מצבה: באבא חיה שרה זאפיר ע\"ה", en: "Matzeiva: Baba Chaya Sarah Zafir a\"h" }, caption: { yi: "קרית יואל (#784), כ\"ח כסלו תשס\"ב", en: "Kiryas Yoel (#784), 28 Kislev 5762" }, branch: { yi: "זאפיר", en: "Zafir" } },
    { id: "x16", kind: "matzeivos", src: "./photos/matzeiva-1893.jpg", title: { yi: "מצבה: ר' חיים יוסף ברייער (מאנטרעאל)", en: "Matzeiva: R' Chaim Yosef Breuer (Montreal)" }, caption: { yi: "קרית יואל (#1893), כ\"ח אב תשנ\"ח", en: "Kiryas Yoel (#1893), 28 Av 5758" }, branch: { yi: "ברייער", en: "Breuer" } },
    { id: "x17", kind: "matzeivos", src: "./photos/matzeiva-1468.jpg", title: { yi: "מצבה: ר' אברהם ברייער", en: "Matzeiva: R' Avraham Breuer" }, caption: { yi: "קרית יואל (#1468), ט\"ו כסלו תשע\"ב", en: "Kiryas Yoel (#1468), 15 Kislev 5772" }, branch: { yi: "ברייער", en: "Breuer" } },
    { id: "x21", kind: "documents", src: "./photos/crop_keywest-citizen_1962-10-19_p1_rabbi-slain.jpg", ratio: "858/1993", title: { yi: "צייטונג 1962, \"In Vicious Street Attack\" (Key West Citizen)", en: "1962 newspaper, \"In Vicious Street Attack\" (Key West Citizen)" }, caption: { yi: "קי וועסט סיטיזען, 19 אקטאבער 1962, זייט 1, ר׳ בערנארד (דוב) אייזדארפער, 55 יאר אלט", en: "Key West Citizen, Oct 19, 1962, p. 1, Rabbi Bernard (Dov) Eisdorfer, 55" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" }, people: ["dov-eisdorfer"], url: "https://www.loc.gov/resource/sn83016244/1962-10-19/ed-1/?sp=1" },
    { id: "x22", kind: "documents", src: "./photos/crop_keywest-citizen_1962-10-19_p10_funeral.jpg", ratio: "1373/2554", title: { yi: "צייטונג 1962, די לוויה פון ר׳ דוב אייזדארפער הי\"ד (Key West Citizen)", en: "1962 newspaper, Funeral of R’ Dov Eisdorfer הי\"ד (Key West Citizen)" }, caption: { yi: "קי וועסט סיטיזען, 19 אקטאבער 1962, זייט 10, ארום 10,000 מלווים ביי ישיבה יטב לב דסאטמאר", en: "Key West Citizen, Oct 19, 1962, p. 10, about 10,000 mourners at Yeshiva Yetev Lev D’Satmar" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" }, people: ["dov-eisdorfer"], url: "https://www.loc.gov/resource/sn83016244/1962-10-19/ed-1/?sp=10" },
    { id: "x23", kind: "documents", src: "./photos/crop_evening-star_1962-10-19_p28_funeral.jpg", ratio: "1251/1699", title: { yi: "צייטונג 1962, באריכט פון דער לוויה (Evening Star)", en: "1962 newspaper, Funeral report (Evening Star)" }, caption: { yi: "וואשינגטאן עוונינג סטאר, 19 אקטאבער 1962, זייט 28, געקומען פון טשעכאסלאוואקיי מיט זיין ווייב און פינף קינדער", en: "Washington Evening Star, Oct 19, 1962, p. 28, came from Czechoslovakia with his wife and five children" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" }, people: ["dov-eisdorfer"], url: "https://www.loc.gov/resource/sn83045462/1962-10-19/ed-1/?sp=28" },
    { id: "x24", kind: "documents", src: "./photos/crop_phoenix-jewish-news_1962-11-09_p1_jta.jpg", ratio: "878/1346", title: { yi: "צייטונג 1962, JTA באריכט (Phoenix Jewish News)", en: "1962 newspaper, JTA follow-up (Phoenix Jewish News)" }, caption: { yi: "פעניקס דזשואיש ניוס, 9 נאוועמבער 1962, זייט 1, בארויבט פון $2,000 ישיבה-נדבות פאר שמחת תורה", en: "Phoenix Jewish News, Nov 9, 1962, p. 1, robbed of $2,000 in yeshiva donations for Simchas Torah" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" }, people: ["dov-eisdorfer"], url: "https://www.loc.gov/resource/sn78001213/1962-11-09/ed-1/?sp=1" },
    { id: "x19", kind: "portraits", src: "./photos/hollender-vintage-wedding.jpg", ratio: "900/1122", title: { yi: "חתונה בילד, ר' יעקב זלמן און פרומעט האללענדער", en: "Wedding photo, R' Yaakov Zalman & Frimet Hollender" }, caption: { yi: "ר' יעקב זלמן און פרומעט (ווייס) האללענדער", en: "R' Yaakov Zalman & Frimet (Weiss) Hollender" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "x20", kind: "portraits", src: "./photos/hollender-vintage-family.jpg", ratio: "880/1444", title: { yi: "אלטע משפחה בילד, ר' יעקב זלמן און פרומעט האללענדער מיט קינדער", en: "Vintage family photo, R' Yaakov Zalman & Frimet Hollender with children" }, caption: { yi: "ר' יעקב זלמן און פרומעט מיט זייערע קינדער", en: "R' Yaakov Zalman & Frimet with their children" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "x18", kind: "matzeivos", src: "./photos/matzeiva-10099.jpg", title: { yi: "מצבה: ר' משה ברייער בן ר' חיים אריה", en: "Matzeiva: R' Moshe Breuer ben R' Chaim Aryeh" }, caption: { yi: "(#10099), כ' אב תשל\"ג", en: "(#10099), 20 Av 5733" }, branch: { yi: "ברייער", en: "Breuer" } },
    { id: "x25", kind: "matzeivos", src: "./photos/matzeiva-getzil-hollender.jpg", ratio: "1206/2580", title: { yi: "מצבה: ר' אליקים צבי (געציל) האללענדער", en: "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender" }, caption: { yi: 'קרית יואל (#1732), כ"א כסלו תשנ"ז', en: "Kiryas Yoel (#1732), 21 Kislev 5757" }, branch: { yi: "האללענדער", en: "Hollender" } }
  ];
  // Gallery (בילדער) is strictly historical photos, archival documents and matzeivos.
  var MODERN_GALLERY = ["avrum-yitzchok.jpg", "yisroel-yosef-hollender.jpg", "mordechai-hollender.jpg", "esther-yenta-hollender.jpg", "shmuel-yoel-eisdorfer.jpg", "shimon-eisdorfer.jpg", "yaakov-yosef-eisdorfer.jpg", "chaim-zanvil-hollender.jpg", "moshe-hollender.jpg", "elyakim-tzvi-hollender.jpg", "hershy-henny-yitty.jpg", "moshe-avrum-chaim-group.jpg", "eisdorfer-brothers-group.jpg"];
  var GALLERY = D.GALLERY.concat(EXTRA).filter(function (g) { return MODERN_GALLERY.indexOf(g.src.split("/").pop()) < 0; });

  // ---------- lookups ----------
  var chainNodes = {};
  (function walkAll() {
    function walk(items) { items.forEach(function (it) { if (it.node) chainNodes[it.node.key] = it.node; if (it.pair) it.pair.forEach(function (p) { chainNodes[p.key] = p; }); if (it.tracks) it.tracks.forEach(walk); }); }
    D.COLUMNS.forEach(function (c) { walk(c.chain); });
  })();
  function person(id) { return D.PEOPLE.find(function (p) { return p.id === id; }); }
  function sibling(id) { return D.ALL_SIBLINGS.find(function (p) { return p.id === id; }); }
  // Face-centered square portrait crops used for the circular avatars.
  // Only real portrait photos appear here, never matzeivos.
  function pic(src, yiName, enName) { return { src: "./photos/" + src, alt: { yi: yiName, en: enName }, caption: { yi: yiName, en: enName } }; }
  var AVATARS = {
    "avrum-yitzchok": pic("av-avrum-yitzchok.jpg", "אברהם יצחק האללענדער", "Avrum Yitzchok Hollender"),
    "sib-shia": pic("shia-hollender.jpg", "יושע האללענדער", "Shia Hollender"),
    "sib-yides": pic("yides-hollender.jpg", "יודת האללענדער", "Yides Hollender"),
    "zev": pic("shloma-zev-hollender.jpg", "שלמה זאב האללענדער", "Shloma Zev Hollender"),
    "matisyahu-hollender": pic("matisyahu-dov-hollender.jpg", "ר' מתתיהו דוב האללענדער", "R' Matisyahu Dov Hollender"),
    "gp-h-4": pic("matisyahu-dov-hollender.jpg", "ר' מתתיהו דוב האללענדער", "R' Matisyahu Dov Hollender"),
    "chana-faiga-hollender": pic("chana-faiga-hollender.jpg", "חנה פיגא האללענדער", "Chana Faiga Hollender"),
    "gp-z-3": pic("chana-faiga-hollender.jpg", "חנה פיגא האללענדער", "Chana Faiga Hollender"),
    "sib-elyakim": pic("elyakim-tzvi-hollender.jpg", "אליקים צבי האללענדער", "Hershy Hollender"),
    "sib-mordechai": pic("av-mordechai-hollender.jpg", "מרדכי האללענדער", "Motty Hollender"),
    "sib-yisrael-yosef": pic("av-yisroel-yosef-hollender.jpg", "ישראל יוסף האללענדער", "Yossi Hollender"),
    "sib-esther-yenta": pic("av-esther-yenta-hollender.jpg", "אסתר יענטא האללענדער", "Esty Hollender"),
    "sib-chaim-zanvil": pic("av-chaim-zanvil-hollender.jpg", "חיים זאנוויל האללענדער", "Chaim Hollender"),
    "sib-moshe": pic("av-moshe-hollender.jpg", "משה האללענדער", "Moshe Hollender"),
    "sib-sarah": pic("sarah-hollender.jpg", "שרה האללענדער", "Suri Hollender"),
    "sib-shmuel-yoel": pic("shmuel-yoel-eisdorfer.jpg", "שמואל יואל אייזדארפער", "Yoely Eisdorfer"),
    "sib-bracha-eidel": pic("bracha-eidel-eisdorfer.jpg", "ברכה איידל אייזדארפער", "Idy Eisdorfer"),
    "sib-chanani": pic("chanani-lipa-eisdorfer.jpg", "חנני יום טוב ליפא אייזדארפער", "Lippy Eisdorfer"),
    "sib-yaakov-yosef": pic("yaakov-yosef-eisdorfer.jpg", "יעקב יוסף אייזדארפער", "Yanky Eisdorfer"),
    "sib-shimon": pic("av-shimon-eisdorfer.jpg", "שמעון אייזדארפער", "Shimmy Eisdorfer"),
    "moshe-dov-eisdorfer": pic("moshe-dov-eisdorfer.jpg", "ר' משה דוב אייזדארפער", "R' Moshe Dov Eisdorfer"),
    "esther-perl-eisdorfer": pic("esther-perl-eisdorfer.jpg", "אסתר פערל אייזדארפער", "Esther Perl Eisdorfer"),
    "shlomo-zev-breuer": pic("shlomo-zev-breuer.jpg", "ר' שלמה זאב ברייער ז\"ל", "R' Shloma Zev Breuer z\"l"),
    "fraida-breuer": pic("fraida-breuer.jpg", "באבע פריידא ברייער", "Baba Fraida Breuer"),
    "avraham-yitzchak-eisdorfer": pic("av-avraham-yitzchak-eisdorfer.jpg", "ר' אברהם יצחק אייזדארפער ז\"ל", "R' Avraham Yitzchak Eisdorfer z\"l"),
    "yachet-eisdorfer": pic("yachet-eisdorfer.jpg", "באבע יכט אייזדארפער", "Baba Yachet Eisdorfer"),
    "chaim-zafir": pic("av-chaim-zafir.jpg", "ר' חיים זאפיר", "R' Chaim Zafir"),
    "yehoshua-esther-eimer": pic("av-esther-yenta-eimer.jpg", "מרת אסתר יענטא איימער ע\"ה", "Esther Yenta Eimer a\"h"),
    "dovid-dov-zafir": pic("dovid-dov-zafir.jpg", "ר' דוד דוב זאפיר", "R' Dovid Dov Zafir"),
    "rivkah-zafir": pic("rivkah-zafir.jpg", "רבקה זאפיר", "Rivkah Zafir"),
    "chaya-sarah-zafir": pic("av-chaya-sarah-zafir.jpg", "באבע חיה שרה זאפיר ע\"ה", "Baba Chaya Sarah Zafir a\"h"),
    "yaakov-zalman-hollender": pic("yaakov-zalman-hollender.jpg", "זיידע ר' יעקב זלמן האללענדער", "Zeide R' Yaakov Zalman Hollender"),
    "frimet-hollender": pic("frimet-hollender.jpg", "באבע פרומעט האללענדער", "Baba Frimet Hollender"),
    "w2": pic("ruchel-weber.jpg", "רחל וועבער", "Ruchel Weber"),
    "dov-eisdorfer": pic("av-dov-eisdorfer.jpg", "ר' דוב אייזדארפער הי\"ד", "R' Dov Eisdorfer הי\"ד")
  };
  // Portrait captions in the profile sheet: everyday name in English, formal name in Yiddish.
  var AVATAR_OWNER = {};
  Object.keys(AVATARS).forEach(function (k) { var src = AVATARS[k].src; if (!AVATAR_OWNER[src] || EN_EVERYDAY[k]) AVATAR_OWNER[src] = k; });
  function avCap(a, fallback) { var k = a && AVATAR_OWNER[a.src]; var en = k ? enName(k) : null; if (en && k === 'gp-h-4') en = 'Matis Hollender'; if (en && k === 'gp-z-3') en = 'Chani Hollender'; return en || fallback; }
  var MODERN_SRC = ["shia-hollender.jpg", "yides-hollender.jpg", "dovid-dov-zafir.jpg", "rivkah-zafir.jpg", "matisyahu-dov-hollender.jpg", "chana-faiga-hollender.jpg", "shloma-zev-hollender.jpg", "shlomo-zev-breuer.jpg", "fraida-breuer.jpg", "av-avraham-yitzchak-eisdorfer.jpg", "yachet-eisdorfer.jpg"].map(function (f) { return "./photos/" + f; });
  // Modern portrait headshots that are also shown (cropped) in the detail pop-up.
  var MODERN_PORTRAIT = ["sib-shia", "sib-yides", "sib-elyakim", "sib-mordechai", "sib-yisrael-yosef", "sib-esther-yenta", "sib-chaim-zanvil", "sib-moshe", "sib-sarah", "sib-shmuel-yoel", "sib-yaakov-yosef", "sib-chanani", "sib-shimon", "sib-bracha-eidel", "moshe-dov-eisdorfer", "esther-perl-eisdorfer", "shlomo-zev-breuer", "avrum-yitzchok", "zev", "matisyahu-hollender", "chana-faiga-hollender", "gp-h-4", "gp-z-3"];
  function isMatzeiva(img) { return !!(img && /matzeiva/i.test(img.src)); }
  function imageFor(id) {
    var p = person(id); if (p && p.image) return p.image;
    var s = sibling(id); if (s && s.image) return s.image;
    var n = chainNodes[id];
    if (n) { if (n.person) { var pp = person(n.person); if (pp && pp.image && !n.detail) return pp.image; } }
    return null;
  }
  function avatarSrc(id) {
    if (AVATARS[id]) return AVATARS[id].src;
    var n = chainNodes[id];
    if (n && n.person && !n.detail && AVATARS[n.person]) return AVATARS[n.person].src;
    return null;
  }
  function avatarObj(id) {
    if (AVATARS[id]) return AVATARS[id];
    var n = chainNodes[id];
    if (n && n.person && !n.detail && AVATARS[n.person]) return AVATARS[n.person];
    return null;
  }
  // Combined couple cards: portrait of each spouse (only those who have a real portrait).
  var COUPLES = {
    "shia-yides": ["sib-shia", "sib-yides"],
    "matisyahu-hollender": ["matisyahu-hollender", "chana-faiga-hollender"],
    "chana-faiga-hollender": ["matisyahu-hollender", "chana-faiga-hollender"],
    "gp-h-4": ["matisyahu-hollender", "chana-faiga-hollender"],
    "gp-z-3": ["matisyahu-hollender", "chana-faiga-hollender"],
    "dovid-dov-zafir": ["dovid-dov-zafir", "rivkah-zafir"],
    "chaim-zafir": ["chaim-zafir", "chaya-sarah-zafir"],
    "shlomo-zev-breuer": ["shlomo-zev-breuer", "fraida-breuer"],
    "avraham-yitzchak-eisdorfer": ["avraham-yitzchak-eisdorfer", "yachet-eisdorfer"],
    "yaakov-zalman-hollender": ["yaakov-zalman-hollender", "frimet-hollender"]
  };
  function coupleKey(id) {
    if (COUPLES[id]) return id;
    var n = chainNodes[id];
    if (n && n.person && !n.detail && COUPLES[n.person]) return n.person;
    return null;
  }
  function couplePortraits(id) {
    var k = coupleKey(id);
    if (!k) return null;
    return COUPLES[k].map(function (m) { return AVATARS[m]; }).filter(Boolean);
  }
  function avatarGroup(id, cls) {
    var list = couplePortraits(id);
    if (list && list.length > 1) {
      return '<span class="avpair">' + list.map(function (a) { return '<span class="av ' + (cls || "") + '"><img src="' + esc(a.src) + '" alt="" loading="lazy" decoding="async"></span>'; }).join("") + "</span>";
    }
    if (list && list.length === 1) return '<span class="av ' + (cls || "") + '"><img src="' + esc(list[0].src) + '" alt="" loading="lazy" decoding="async"></span>';
    return avatar(id, cls);
  }
  // Circular avatar only when there is a real portrait photo; otherwise nothing.
  function avatar(id, cls) {
    var src = avatarSrc(id);
    if (!src) return "";
    return '<span class="av ' + (cls || "") + '"><img src="' + esc(src) + '" alt="" loading="lazy" decoding="async"></span>';
  }

  // ---------- header ----------
  var TABS = [
    { key: "tree", yi: "יוחס", en: "Family Tree" },
    { key: "map", yi: "מאפע", en: "Roots Map" },
    { key: "stories", yi: "מעשיות", en: "Stories" },
    { key: "photos", yi: "בילדער", en: "Photos" }
  ];
  function renderHeader() {
    document.documentElement.lang = yi() ? "yi" : "en";
    document.documentElement.dir = yi() ? "rtl" : "ltr";
    document.getElementById("title").textContent = yi() ? "אונזער משפחה-יוחס, אברהם יצחק און שלמה זאב" : "Our Family Lineage, Avrum Yitzchok & Shloma Zev";
    document.getElementById("langBtn").textContent = yi() ? "English" : "אידיש";
    var pb = document.getElementById("printBtn");
    var pl = yi() ? "דרוקן / PDF" : "Print / PDF";
    pb.title = pl; pb.setAttribute("aria-label", pl);
    pb.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/><circle cx="17.5" cy="11" r=".6" fill="currentColor"/></svg>';
    document.getElementById("tabs").innerHTML = TABS.map(function (tb) {
      return '<button class="tab" role="tab" data-tab="' + tb.key + '" aria-selected="' + (state.tab === tb.key) + '">' + esc(yi() ? tb.yi : tb.en) + "</button>";
    }).join("");
  }

  // ---------- tree ----------
  function arrow(h) { h = h || 24; return '<svg class="arrow" width="18" height="' + h + '" viewBox="0 0 18 ' + h + '" aria-hidden="true"><line x1="9" y1="0" x2="9" y2="' + (h - 7) + '" stroke="currentColor" stroke-width="2"/><path d="M4 ' + (h - 9) + " L9 " + (h - 2) + " L14 " + (h - 9) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function fork() {
    return '<div class="arrow fork" style="position:relative;height:40px;width:100%" aria-hidden="true"><span class="fork-fb">' + arrow(34) + '</span><svg viewBox="0 0 1000 40" preserveAspectRatio="none" style="display:block;width:100%;height:100%"><path d="M500 0 V16 H250 V38 M500 16 H750 V38" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>' +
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
        return '<li><button class="sibrow' + (x.parent ? " parent" : "") + '" data-open="' + x.id + '" data-pid="' + esc(x.id) + '"><span class="n">' + (i + 1) + "</span>" + ((side === "shia" || side === "yides") ? avatar(x.id, "av-sm") : "") + "<span>" + esc(enName(x.id) || t(x.name)) + "</span>" +
          (x.parent ? '<span class="hl">' + esc(t(info.highlight).replace(" · ", "")) + "</span>" : "") + "</button></li>";
      }).join("") + "</ol></div>";
  }
  function chainCard(n) {
    var clickable = !!(n.person || n.detail);
    var raw = t(n.name);
    var name = n.tzadik ? raw.replace(/^★\s*/, "") : raw;
    if (!yi()) { var en1 = enName(n.key) || ((!n.detail && n.person) ? enName(n.person) : null); if (en1) name = en1; }
    var id = n.detail ? n.key : (n.person || n.key);
    var avId = (n.detail || AVATARS[n.key] || COUPLES[n.key]) ? n.key : (n.person || n.key);
    var inner = (n.tzadik ? '<span class="seal">★</span>' : "") + avatarGroup(avId, "av-lg") + '<div class="nm">' + esc(name) + "</div>" + (n.tag ? '<div class="tg">' + esc(t(n.tag)) + "</div>" : "");
    var btn = clickable ? '<button class="card' + (n.gold ? " gold" : "") + '" data-open="' + id + '" data-pid="' + esc(id) + '">' + inner + "</button>" : '<div class="card' + (n.gold ? " gold" : "") + '" data-pid="' + esc(id) + '">' + inner + "</div>";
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
    return '<div class="pcol" style="--b:' + COLORS[SIDE_BRANCH[side]] + '"><button class="pcard" data-open="shia-yides" data-pid="' + (side === "shia" ? "sib-shia" : "sib-yides") + '">' + avatar(side === "shia" ? "sib-shia" : "sib-yides", "av-lg") + '<div class="nm">' + esc(name) + '</div><div class="sub">' + esc(surname) + "</div></button>" + sibToggle(side) + sibList(side) + "</div>";
  }
  function renderTree() {
    var h = treeTools();
    h += '<div class="treebody" id="treebody"><div class="col" style="--b:' + COLORS.shared + '">';
    h += '<div class="children">' + ["avrum-yitzchok", "zev"].map(function (cid) {
      var tag = D.TAGS[cid];
      return '<button class="child" data-open="' + cid + '" data-pid="' + cid + '"><div class="row" style="gap:8px">' + avatar(cid, "av-lg ring") + '<div class="nm">' + (yi() ? (cid === "zev" ? "שלמה זאב" : "אברהם יצחק") : (cid === "zev" ? "Shloma Zev" : "Avrum Yitzchok")) + "</div></div>" + "</button>";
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
    h += "</div></div>";
    document.getElementById("tree").innerHTML = printTitle("tree") + h;
    var tb = document.getElementById("treebody"); if (tb) tb.className = "treebody br-" + state.branch;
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
      m.bindPopup('<div class="mpop"><b>' + esc(t(tw.name)) + '</b><div>' + personLinks(t(tw.people)) + "</div></div>");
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
    c.innerHTML = '<div class="badge">' + esc(t(tw.category)) + "</div><h3>" + esc(t(tw.name)) + '</h3><div class="m-line"><b>' + esc(t(tw.detail)) + '</b></div><div class="m-line">' + personLinks(t(tw.people)) + '</div><div class="m-line" style="color:var(--muted)">' + personLinks(t(tw.note)) + "</div>";
  }
  function selectTown(id) {
    state.town = id;
    document.querySelectorAll(".townbtn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-town") === id); });
    renderTownCard();
    var tw = D.TOWNS.find(function (x) { return x.id === id; });
    if (mapObj && tw) { mapObj.panTo([tw.lat, tw.lng]); if (markers[id]) markers[id].openTooltip(); }
  }

  // ---------- stories ----------
  function renderStories() {
    var h = "";
    var shia = yi() ? ["יושע", "האללענדער", "פרידמאן", "גיטל (לאקס)", "★ המקובל ר' אברהם דוד לאקס הי\"ד", "ר' ישראל דוב לאקס"] : ["Shia", "Hollender", "Friedman", "Gittel (Laks)", "★ Mekubal R' Avraham David Laks הי\"ד", "R' Yisrael Dov Laks"];
    var yides = yi() ? ["יודת", "אייזדארפער", "באבע רחל (לעבאוויטש)", "לאה (לאקס)", "ר' משה לאקס", "ר' ישראל דוב לאקס"] : ["Yides", "Eisdorfer", "Bubby Rachel (Lebovits)", "Leah (Laks)", "R' Moshe Laks", "R' Yisrael Dov Laks"];
    function steps(a) { return a.map(function (s, i) { return "<div>" + personLinks(s) + "</div>" + (i < a.length - 1 ? '<div style="color:var(--muted)">↓</div>' : ""); }).join(""); }
    h += '<section class="nsec"><h2>' + (yi() ? "וואו ביידע זייטן טרעפן זיך" : "Where both sides meet") + '</h2><div class="conv">' +
      '<div class="sidebox" style="--b:' + COLORS.hollender + '"><b>' + (yi() ? "יושע'ס זייט" : "Father's side, Shia") + '</b><div class="steps">' + steps(shia) + "</div></div>" +
      '<div class="sidebox" style="--b:' + COLORS.eisdorfer + '"><b>' + (yi() ? "יודת'ס זייט" : "Mother's side, Yides") + '</b><div class="steps">' + steps(yides) + "</div></div>" +
      '<div class="root"><h3>' + personLinks(yi() ? "★ דער בוטשאטשער רב (ר' אברהם דוד וואהרמאן זי\"ע)" : "★ The Buczacz Rav (R' Avraham David Wahrmann)") + '</h3><div class="bridge" style="display:inline-block">' + (yi() ? "★ דא טרעפן זיך ביידע זייטן" : "★ Both sides meet here") + "</div></div></div></section>";
    h += '<section class="nsec"><h2>' + (yi() ? "געשיכטעס פון דער משפחה" : "Family stories") + '</h2><div class="timeline">' + D.STORIES.map(function (s) {
      return '<div class="tl" style="--b:' + COLORS[s.branch] + '"><div class="yr">' + esc(s.year) + "</div><h3>" + personLinks(t(s.title)) + "</h3><div>" + personLinks(t(s.body)) + "</div></div>";
    }).join("") + "</div></section>";
    var ARCH = [
      { id: "dov-eisdorfer", yi: "אייזדארפער, ר׳ דוב (בערנארד) אייזדארפער הי״ד, 1962", en: "Eisdorfer, R’ Dov (Bernard) Eisdorfer הי״ד, 1962" },
      { id: "chaim-zafir", yi: "זאפיר", en: "Zafir" },
      { id: "yehoshua-esther-eimer", yi: "איימער", en: "Eimer" }
    ];
    h += '<section class="nsec archives"><h2>' + (yi() ? "ארכיוו מקורות" : "Archival sources") + '</h2><div class="arch-note">' + (yi() ? "צייטונגען פון Library of Congress און דפי-עד פון יד ושם, דרוקט צו עפענען דעם מקור." : "Library of Congress newspapers and Yad Vashem Pages of Testimony, click to open the original source.") + '</div>' + ARCH.map(function (g) {
      return '<div class="arch-group" style="--b:' + COLORS[person(g.id).branch] + '"><h3>' + personLinks(yi() ? g.yi : g.en) + '</h3><ul>' + POPUP_SOURCES[g.id].map(function (x) { return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(t(x)) + " ↗</a></li>"; }).join("") + "</ul></div>";
    }).join("") + "</section>";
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
      return '<div class="gcell">' + '<button class="' + cls + '" data-lb="' + i + '"><div class="ph-box"><img src="' + esc(g.src) + '" alt="' + esc(t(g.title)) + '" loading="eager" decoding="async"></div><div class="gt">' + esc(t(g.title)) + '</div><div class="gc">' + esc(t(g.caption)) + "</div></button>" + galleryPeopleHtml(g) + "</div>";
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
    lb.querySelector(".cap").innerHTML = esc(it.cap || "") + ((it.people && it.people.length) ? '<div class=\"lb-people\">' + it.people.map(function (id) { return '<button type=\"button\" class=\"plink pchip\" data-open=\"' + esc(id) + '\">' + esc(it.g ? galleryLinkLabel(it.g, id) : personLabel(id)) + '</button>'; }).join("") + '</div>' : "");
    var multi = state.lbList.length > 1;
    lb.querySelector(".prev").style.display = multi ? "" : "none";
    lb.querySelector(".next").style.display = multi ? "" : "none";
  }
  function stepLb(d) { var n = state.lbList.length; state.lb = (state.lb + d + n) % n; showLb(); }


  var FAMILIES = {
    "sib-elyakim": { spouse: { yi: "העני (גרין)", en: "Henny Green", img: "./photos/henny-hollender.jpg" }, children: [{ yi: "יטי", en: "Yitty", img: "./photos/yitty-hershy-hollender.jpg" }] },
    "sib-bracha-eidel": { spouse: { yi: "שמילי בראדי", en: "Shmily Brody", img: "./photos/shmily-brody.jpg" }, children: [
      { yi: "חיים יואל", en: "Chaim Yoel" }, { yi: "שרה", en: "Sura" }, { yi: "אברהם יצחק", en: "Avrum Yitzchok" },
      { yi: "מרים", en: "Miriam" }, { yi: "רחל", en: "Ruchel" }, { yi: "יודת", en: "Yides" } ] },
    "sib-yaakov-yosef": { single: true, children: [{ yi: "אברהם יצחק", en: "Avrum Yitzchok" }] },
    "sib-shmuel-yoel": { spouse: { yi: "ביילא ווירצבערגער", en: "Beilu Wurtzberger", img: "./photos/beilu-eisdorfer.jpg" }, children: [
      { yi: "מרדכי", en: "Mordechai" }, { yi: "יטי", en: "Yitty", img: "./photos/yitty-yoely-eisdorfer.jpg" }, { yi: "שעיה", en: "Shaya" },
      { yi: "רחל", en: "Ruchel" }, { yi: "אייגי", en: "Aigy" } ] },
    "sib-shimon": { spouse: { yi: "גאלדי שפיצער", en: "Goldy Spitzer", img: "./photos/goldy-eisdorfer.jpg" }, children: [{ yi: "אלי", en: "Eli", img: "./photos/eli-eisdorfer.jpg" }] }
  };
  function familyBlock(id) {
    var f = FAMILIES[id]; if (!f) return "";
    function thumb(o) { return o && o.img ? '<img class="fam-thumb" src="' + esc(o.img) + '" alt="" loading="lazy" decoding="async">' : ""; }
    function zl(o) { return (yi() ? "פארגרעסערן בילד פון " : "Enlarge photo of ") + t(o); }
    function openTag(o, cls) { return o.img ? '<button type="button" class="' + cls + ' fam-zoom" data-zoom="' + esc(o.img) + '" data-cap="' + esc(t(o)) + '" aria-label="' + esc(zl(o)) + '">' : '<span class="' + cls + '">'; }
    function closeTag(o) { return o.img ? "</button>" : "</span>"; }
    var h = '<div class="fam"><div class="fam-title">' + (yi() ? "משפחה" : "Family") + '</div>';
    if (f.spouse) {
      h += '<div class="fam-row"><span class="fam-k">' + (yi() ? "מאן אדער ווייב" : "Spouse") + '</span>' + openTag(f.spouse, "fam-v fam-person") + thumb(f.spouse) + esc(t(f.spouse)) + closeTag(f.spouse) + "</div>";
    }
    if (f.children && f.children.length) {
      h += '<div class="fam-row"><span class="fam-k">' + ((f.children.length === 1) ? (yi() ? "קינד" : "Child") : (yi() ? "קינדער" : "Children")) + '</span><span class="fam-kids">' +
        f.children.map(function (c, i) { return openTag(c, "fam-kid" + (c.img ? " with-pic" : "")) + (f.children.length > 1 ? '<span class="n">' + (i + 1) + "</span>" : "") + thumb(c) + esc(t(c)) + closeTag(c); }).join("") + "</span></div>";
    }
    return h + "</div>";
  }

  var POPUP_PHOTOS = {
    "weber-yichus": [
      { src: "./photos/ruchel-weber.jpg", title: { yi: "רחל וועבער", en: "Ruchel Weber" } },
    ],
    "getzil-hollender": [
      { src: "./photos/matzeiva-getzil-hollender.jpg", title: { yi: "מצבה: ר' אליקים צבי (געציל) האללענדער", en: "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender" }, sub: { yi: "קרית יואל (#1732), כ\"א כסלו תשנ\"ז", en: "Kiryas Yoel (#1732), 21 Kislev 5757" } }
    ],
    "shlomo-zev-breuer": [
      { src: "./photos/shlomo-zev-breuer-with-ay.jpg", title: { yi: "ר' שלמה זאב ברייער ז\"ל מיט אברהם יצחק", en: "R' Shloma Zev Breuer z\"l with Avrum Yitzchok" } }
    ],
    "avrum-yitzchok": [
      { src: "./photos/shlomo-zev-breuer-with-ay.jpg", title: { yi: "ר' שלמה זאב ברייער ז\"ל מיט אברהם יצחק", en: "R' Shloma Zev Breuer z\"l with Avrum Yitzchok" } },
      { src: "./photos/yachet-eisdorfer-with-ay.jpg", title: { yi: "באבע יכט אייזדארפער מיט אברהם יצחק", en: "Baba Yachet Eisdorfer with Avrum Yitzchok" } }
    ],
    "avraham-yitzchak-eisdorfer": [
      { src: "./photos/yachet-eisdorfer-with-ay.jpg", title: { yi: "באבע יכט אייזדארפער מיט אברהם יצחק", en: "Baba Yachet Eisdorfer with Avrum Yitzchok" } }
    ],
    "dov-eisdorfer": [
      { src: "./photos/crop_keywest-citizen_1962-10-19_p1_rabbi-slain.jpg", title: { yi: "צייטונג 1962, \"In Vicious Street Attack\" (Key West Citizen)", en: "1962 newspaper, \"In Vicious Street Attack\" (Key West Citizen)" }, sub: { yi: "קי וועסט סיטיזען, 19 אקטאבער 1962, זייט 1, ר׳ בערנארד (דוב) אייזדארפער, 55 יאר אלט", en: "Key West Citizen, Oct 19, 1962, p. 1, Rabbi Bernard (Dov) Eisdorfer, 55" }, url: "https://www.loc.gov/resource/sn83016244/1962-10-19/ed-1/?sp=1" },
      { src: "./photos/crop_keywest-citizen_1962-10-19_p10_funeral.jpg", title: { yi: "צייטונג 1962, די לוויה פון ר׳ דוב אייזדארפער הי\"ד (Key West Citizen)", en: "1962 newspaper, Funeral of R’ Dov Eisdorfer הי\"ד (Key West Citizen)" }, sub: { yi: "קי וועסט סיטיזען, 19 אקטאבער 1962, זייט 10, ארום 10,000 מלווים ביי ישיבה יטב לב דסאטמאר", en: "Key West Citizen, Oct 19, 1962, p. 10, about 10,000 mourners at Yeshiva Yetev Lev D’Satmar" }, url: "https://www.loc.gov/resource/sn83016244/1962-10-19/ed-1/?sp=10" },
      { src: "./photos/crop_evening-star_1962-10-19_p28_funeral.jpg", title: { yi: "צייטונג 1962, באריכט פון דער לוויה (Evening Star)", en: "1962 newspaper, Funeral report (Evening Star)" }, sub: { yi: "וואשינגטאן עוונינג סטאר, 19 אקטאבער 1962, זייט 28, געקומען פון טשעכאסלאוואקיי מיט זיין ווייב און פינף קינדער", en: "Washington Evening Star, Oct 19, 1962, p. 28, came from Czechoslovakia with his wife and five children" }, url: "https://www.loc.gov/resource/sn83045462/1962-10-19/ed-1/?sp=28" },
      { src: "./photos/crop_phoenix-jewish-news_1962-11-09_p1_jta.jpg", title: { yi: "צייטונג 1962, JTA באריכט (Phoenix Jewish News)", en: "1962 newspaper, JTA follow-up (Phoenix Jewish News)" }, sub: { yi: "פעניקס דזשואיש ניוס, 9 נאוועמבער 1962, זייט 1, בארויבט פון $2,000 ישיבה-נדבות פאר שמחת תורה", en: "Phoenix Jewish News, Nov 9, 1962, p. 1, robbed of $2,000 in yeshiva donations for Simchas Torah" }, url: "https://www.loc.gov/resource/sn78001213/1962-11-09/ed-1/?sp=1" },
    ],
    "yaakov-zalman-hollender": [
      { src: "./photos/hollender-vintage-wedding.jpg", title: { yi: "חתונה בילד, ר' יעקב זלמן און פרומעט האללענדער", en: "Wedding photo, R' Yaakov Zalman & Frimet Hollender" } },
      { src: "./photos/hollender-vintage-family.jpg", title: { yi: "אלטע משפחה בילד, ר' יעקב זלמן און פרומעט האללענדער מיט קינדער", en: "Vintage family photo, R' Yaakov Zalman & Frimet Hollender with children" } }
    ]
  };

  // ---------- clickable person names (Stories, Photos, Map) ----------
  var NAME_LINKS = [
    ["avrum-yitzchok", ["אברהם יצחק האללענדער", "אונזער אברהם יצחק", "Avrum Yitzchok Hollender", "Avrum Yitzchok", "Our Avrum Yitzchok"]],
    ["zev", ["שלמה זאב האללענדער", "אונזער שלמה זאב", "Shloma Zev Hollender", "Shloma Zev", "Our Shloma Zev"]],
    ["sib-shia", ["טאטע יושע", "יושע", "Shia"]],
    ["sib-yides", ["מאמע יודת", "יודת'ס", "יודת", "Yides's", "Yides"]],
    ["yaakov-zalman-hollender", ["זיידע ר' יעקב זלמן האללענדער", "ר' יעקב זלמן האללענדער", "ר' יעקב זלמן און פרומעט", "ר' יעקב זלמן", "פרומעט האללענדער", "Zeide R' Yaakov Zalman Hollender", "R' Yaakov Zalman Hollender", "R' Yaakov Zalman & Frimet", "R' Yaakov Zalman", "Frimet Hollender", "Frimet"]],
    ["chana-faiga-hollender", ["באבע חנה פייגא האללענדער", "חנה פייגא האללענדער", "חנה פייגא", "חנה פיגא", "Bubby Chana Faiga Hollender", "Chana Faiga Hollender", "Chana Faiga", "Chana Feiga"]],
    ["matisyahu-hollender", ["ר' מתתיהו דוב האללענדער", "מתתיהו דוב", "R' Matisyahu Dov Hollender", "Matisyahu Dov"]],
    ["getzil-hollender", ["ר' אליקים צבי (געציל)", "ר' געציל האללענדער", "ר' געציל", "געציל", "R' Elyakim Tzvi (Getzil)", "R' Getzil Hollender", "R' Getzil", "Getzil"]],
    ["sarah-hollender", ["שרה האללענדער", "שרה (פרידמאן)", "Sarah Hollender", "Sarah (Friedman)"]],
    ["yisrael-moshe-hollender", ["ר' ישראל משה און אלטא גאלדא האללענדער", "ר' ישראל משה ואלטא גאלדא האללענדער", "ר' ישראל משה האללענדער", "ר' ישראל משה", "R' Yisrael Moshe & Alta Golda Hollender", "R' Yisrael Moshe Hollender", "R' Yisrael Moshe", "Alta Golda"]],
    ["h4", ["ר' מרדכי פרידמאן", "גיטל (לאקס)", "גיטל לאקס", "R' Mordechai Friedman", "Gittel (Laks)", "Gittel Laks"]],
    ["avraham-david-laks", ["המקובל ר' אברהם דוד לאקס", "ר' אברהם דוד לאקס", "Mekubal R' Avraham David Laks", "R' Avraham David Laks"]],
    ["yisrael-dov-laks", ["ר' ישראל דוב לאקס", "R' Yisrael Dov Laks"]],
    ["buczacz-rav", ["דעם בוטשאטשער רב", "דער בוטשאטשער רב", "בוטשאטשער רב", "the Buczacz Rav", "The Buczacz Rav", "Buczacz Rav"]],
    ["dovid-dov-zafir", ["ר' דוד דוב זאפיר", "ר' דוד דוב", "R' Dovid Dov Zafir", "R' Dovid Dov"]],
    ["chaim-zafir", ["ר' חיים זאפיר", "ר' חיים און חיה שרה זאפיר", "ר' חיים & חיה שרה זאפיר", "R' Chaim Zafir", "R' Chaim & Baba Chaya Sarah Zafir", "R' Chaim & Chaya Sarah Zafir"]],
    ["chaya-sarah-zafir", ["באבע חיה שרה זאפיר", "באבע חיה שרה", "חיה שרה זאפיר", "Baba Chaya Sarah Zafir", "Baba Chaya Sarah", "Chaya Sarah Zafir"]],
    ["yehoshua-esther-eimer", ["ר' יהושע און אסתר יענטא איימער", "אסתר יענטא איימער", "ר' יהושע איימער", "R' Yehoshua & Esther Yenta Eimer", "Esther Yenta Eimer", "R' Yehoshua Eimer"]],
    ["moshe-dov-eisdorfer", ["ר' משה דוב אייזדארפער", "משה דוב", "R' Moshe Dov Eisdorfer", "Moshe Dov"]],
    ["esther-perl-eisdorfer", ["אסתר פערל אייזדארפער", "אסתר פערל", "Esther Perl Eisdorfer", "Esther Perl"]],
    ["avraham-yitzchak-eisdorfer", ["ר' אברהם יצחק אייזדארפער", "ר' אברהם יצחק ז\"ל", "ר' אברהם יצחק", "R' Avraham Yitzchak Eisdorfer", "R' Avraham Yitzchak z\"l", "R' Avraham Yitzchak", "Avraham Yitzchak (Tibor)"]],
    ["yachet-eisdorfer", ["יכט (וועבער)", "יכט", "Yachet (Weber)", "Yachet"]],
    ["dov-eisdorfer", ["ר' דוב אייזדארפער'ס", "ר' דוב אייזדארפער", "ר' דוב (בערל)", "ר' דוב", "R' Dov Eisdorfer's", "R' Dov Eisdorfer", "R' Dov (Berl/Bernard) Eisdorfer", "R' Dov"]],
    ["rachel-eisdorfer", ["באבע רחל'ס", "באבע רחל", "רחל אייזדארפער", "Bubby Rachel's", "Bubby Rachel", "Rachel Eisdorfer"]],
    ["e4", ["ר' יצחק הלוי לעבאוויטש", "R' Yitzchak HaLevi Lebovits"]],
    ["e5", ["ר' משה לאקס", "R' Moshe Laks"]],
    ["shlomo-zev-breuer", ["ר' שלמה זאב ברייער", "ר' שלמה זאב און חסיא פריידא תרצה", "ר' שלמה זאב", "Reb Shlomo Zev Breuer", "R' Shlomo Zev Breuer", "Reb Shlomo Zev", "R' Shlomo Zev"]],
    ["moshe-bracha-breuer", ["ר' משה און ברכה איידל ברייער", "ר' משה & ברכה איידל ברייער", "ברכה איידל ברייער", "R' Moshe & Bracha Eidel Breuer", "R' Moshe ben R' Chaim Aryeh & Bracha Eidel Breuer", "Bracha Eidel Breuer"]],
    ["w2", ["ר' אברהם יודא וועבער", "R' Avraham Yuda Weber"]],
    ["sib-bracha-eidel", ["ברכה איידל אייזדארפער", "Bracha Eidel Eisdorfer"]]
  ];
  var NAME_INDEX = null;
  function nameIndex() {
    if (NAME_INDEX) return NAME_INDEX;
    var arr = [];
    NAME_LINKS.forEach(function (e) { e[1].forEach(function (ph) { arr.push({ id: e[0], ph: ph }); }); });
    arr.sort(function (a, b) { return b.ph.length - a.ph.length; });
    NAME_INDEX = arr;
    return arr;
  }
  function isWordChar(c) { return !!c && /[A-Za-z0-9֐-׿]/.test(c); }
  function linkable(id) { return !!(person(id) || sibling(id) || chainNodes[id] || AVATARS[id]); }
  function personLinks(text) {
    text = String(text == null ? "" : text);
    var idx = nameIndex(), out = "", i = 0;
    while (i < text.length) {
      var hit = null;
      if (i === 0 || !isWordChar(text[i - 1])) {
        for (var k = 0; k < idx.length; k++) {
          var ph = idx[k].ph;
          if (text.substr(i, ph.length) !== ph) continue;
          var after = text[i + ph.length];
          if (isWordChar(after) && after !== "'" && after !== "’") continue;
          if (!linkable(idx[k].id)) continue;
          hit = idx[k]; break;
        }
      }
      if (hit) {
        out += '<button type="button" class="plink" data-open="' + esc(hit.id) + '">' + esc(hit.ph) + "</button>";
        i += hit.ph.length;
      } else {
        out += esc(text[i]); i++;
      }
    }
    return out;
  }
  var GALLERY_PEOPLE = {
    "chaim-zafir.jpg": ["chaim-zafir"],
    "esther-yenta-eimer-portrait.jpg": ["yehoshua-esther-eimer"],
    "esther-yenta-eimer-wedding.jpg": ["yehoshua-esther-eimer"],
    "havdalah-with-r-dov.jpg": ["dov-eisdorfer"],
    "learning-with-r-dov.jpg": ["dov-eisdorfer", "avraham-yitzchak-eisdorfer"],
    "avraham-yitzchak-eisdorfer-portrait.jpg": ["avraham-yitzchak-eisdorfer"],
    "avraham-yitzchak-eisdorfer-child.jpg": ["avraham-yitzchak-eisdorfer"],
    "satmar-rebbe-ship-r-berl.jpg": ["dov-eisdorfer"],
    "debrecen-house-1998-return.jpg": ["avraham-yitzchak-eisdorfer"],
    "debrecen-synagogue.jpg": ["avraham-yitzchak-eisdorfer"],
    "debrecen-road-sign.jpg": ["avraham-yitzchak-eisdorfer"],
    "paroches-1-crown.jpg": ["dov-eisdorfer"],
    "paroches-2-pillars.jpg": ["dov-eisdorfer"],
    "aron-kodesh-1.jpg": ["dov-eisdorfer"],
    "avraham-yitzchak-eisdorfer-matzeiva.jpg": ["avraham-yitzchak-eisdorfer"],
    "matzeiva-chaya-sarah-zafir-784.jpg": ["chaya-sarah-zafir"],
    "matzeiva-1893.jpg": ["shlomo-zev-breuer"],
    "matzeiva-1468.jpg": ["moshe-bracha-breuer"],
    "matzeiva-10099.jpg": ["moshe-bracha-breuer"],
    "matzeiva-getzil-hollender.jpg": ["getzil-hollender"],
    "matzeiva-r-dov-eisdorfer-10713.jpg": ["dov-eisdorfer"],
    "matzeiva-chaim-zafir-184.jpg": ["chaim-zafir"],
    "matzeiva-sarah-hollender-1211.jpg": ["sarah-hollender"],
    "matzeiva-laks-1793.jpg": ["avraham-david-laks"],
    "matzeiva-rachel-eisdorfer-1103.jpg": ["rachel-eisdorfer"],
    "1946-debrecen-birth-cert.jpg": ["avraham-yitzchak-eisdorfer"],
    "1962-wagner-telegram.jpg": ["dov-eisdorfer"],
    "debrecen-32-simonffy-house.jpg": ["avraham-yitzchak-eisdorfer"],
    "hollender-vintage-wedding.jpg": ["yaakov-zalman-hollender"],
    "hollender-vintage-family.jpg": ["yaakov-zalman-hollender"]
  };
  function personLabel(id) {
    var en = enName(id);
    if (en) {
      if (id === "chana-faiga-hollender") return "Chani Hollender";
      if (id === "matisyahu-hollender") return "Matis Hollender";
      var sx = sibling(id);
      if (sx && (sx.side === "shia" || sx.side === "yides")) { var s2 = t(D.SIDE_INFO[sx.side].surname); return en + (s2 ? " " + s2 : ""); }
      return en;
    }
    var p = person(id) || sibling(id);
    if (p) return t(p.name);
    var n = chainNodes[id];
    if (n) return t(n.name).replace(/^★\s*/, "");
    if (AVATARS[id]) return t(AVATARS[id].alt);
    return id;
  }
  function galleryPeople(g) {
    var ids = g.people || GALLERY_PEOPLE[g.src.split("/").pop()];
    if (!ids) return [];
    return ids.filter(linkable);
  }
  var GALLERY_SOLO_LABEL = {
    "avraham-yitzchak-eisdorfer": { yi: "ר' אברהם יצחק אייזדארפער ז\"ל", en: "R' Avraham Yitzchak Eisdorfer z\"l" },
    "chaim-zafir": { yi: "ר' חיים זאפיר ז\"ל", en: "R' Chaim Zafir z\"l" },
    "yehoshua-esther-eimer": { yi: "מרת אסתר יענטא איימער ע\"ה", en: "Esther Yenta Eimer a\"h" }
  };
  var GALLERY_SOLO = {
    "esther-yenta-eimer-portrait.jpg": 1,
    "esther-yenta-eimer-wedding.jpg": 1,
    "learning-with-r-dov.jpg": 1,
    "avraham-yitzchak-eisdorfer-portrait.jpg": 1,
    "avraham-yitzchak-eisdorfer-child.jpg": 1,
    "1946-debrecen-birth-cert.jpg": 1,
    "debrecen-32-simonffy-house.jpg": 1,
    "debrecen-house-1998-return.jpg": 1,
    "debrecen-synagogue.jpg": 1,
    "debrecen-road-sign.jpg": 1,
    "avraham-yitzchak-eisdorfer-matzeiva.jpg": 1,
    "matzeiva-chaim-zafir-184.jpg": 1,
    "matzeiva-1893.jpg": 1,
    "matzeiva-1468.jpg": 1,
    "matzeiva-10099.jpg": 1,
    "matzeiva-laks-1793.jpg": 1
  };
  var GALLERY_LABEL_OVERRIDE = {
    "matzeiva-1893.jpg": { yi: "ר' חיים יוסף ברייער ז\"ל", en: "R' Chaim Yosef Breuer z\"l" },
    "matzeiva-1468.jpg": { yi: "ר' אברהם ברייער ז\"ל", en: "R' Avraham Breuer z\"l" },
    "matzeiva-10099.jpg": { yi: "ר' משה ברייער ז\"ל", en: "R' Moshe Breuer z\"l" },
    "matzeiva-laks-1793.jpg": { yi: "המקובל ר' אברהם דוד לאקס הי\"ד", en: "Mekubal R' Avraham David Laks הי\"ד" }
  };
  function galleryLinkLabel(g, id) {
    var f = g.src.split("/").pop();
    if (GALLERY_LABEL_OVERRIDE[f]) return t(GALLERY_LABEL_OVERRIDE[f]);
    if (GALLERY_SOLO[f] && GALLERY_SOLO_LABEL[id]) return t(GALLERY_SOLO_LABEL[id]);
    return personLabel(id);
  }
  function galleryPeopleHtml(g) {
    var ids = galleryPeople(g);
    if (!ids.length) return "";
    return '<div class="gpeople">' + ids.map(function (id) { return '<button type="button" class="plink pchip" data-open="' + esc(id) + '">' + esc(galleryLinkLabel(g, id)) + "</button>"; }).join("") + "</div>";
  }
  var YV = "https://collections.yadvashem.org/en/names/";
  var POPUP_SOURCES = {
    "dov-eisdorfer": [
      { yi: "Key West Citizen, 19 אקט׳ 1962, ז׳ 1, ר׳ בערנארד אייזדארפער, 55", en: "Key West Citizen, Oct 19, 1962, p. 1, Rabbi Bernard Eisdorfer, 55", url: "https://www.loc.gov/resource/sn83016244/1962-10-19/ed-1/?sp=1" },
      { yi: "Key West Citizen, 19 אקט׳ 1962, ז׳ 10, לוויה, ארום 10,000 מלווים", en: "Key West Citizen, Oct 19, 1962, p. 10, funeral, about 10,000 mourners", url: "https://www.loc.gov/resource/sn83016244/1962-10-19/ed-1/?sp=10" },
      { yi: "Washington Evening Star, 19 אקט׳ 1962, ז׳ 28, לוויה באריכט", en: "Washington Evening Star, Oct 19, 1962, p. 28, funeral report", url: "https://www.loc.gov/resource/sn83045462/1962-10-19/ed-1/?sp=28" },
      { yi: "Washington Evening Star, 20 אקט׳ 1962, ז׳ 4, בריוו צום רעדאקטאר", en: "Washington Evening Star, Oct 20, 1962, p. 4, letter to the editor", url: "https://www.loc.gov/resource/sn83045462/1962-10-20/ed-1/?sp=4" },
      { yi: "Phoenix Jewish News, 9 נאוו׳ 1962, ז׳ 1, JTA באריכט", en: "Phoenix Jewish News, Nov 9, 1962, p. 1, JTA follow-up", url: "https://www.loc.gov/resource/sn78001213/1962-11-09/ed-1/?sp=1" },
      { yi: "יד ושם: בערנאט (Bernát) אייזדארפער, געב׳ 1900 אונגוואר, געוואוינט אין דעברעצין", en: "Yad Vashem: Bernát Eisdorfer, b. 1900 Ungvár, lived in Debrecen", url: YV + "11167212" },
      { yi: "יד ושם: אברהם פנחס אייזדארפער, געב׳ 1881 אילאנטשא, געוואוינט אין אוזשהאראד", en: "Yad Vashem: Avraham Pinchas Eisdorfer, b. 1881 Ilonca, lived in Uzhorod", url: YV + "15320974" }
    ],
    "chaim-zafir": [
      { yi: "יד ושם: אפרים צבי זאפיר (קארעי, רומעניע), טאטע: דוד דוב, ווייב: העניא; איבערגעגעבן דורך אליעזר זאב זאפיר", en: "Yad Vashem: Efraim Tzvi Zafir (Carei, Romania), father David Dov, wife Henia; submitted by Eliezer Zeev Zafir", url: YV + "13231448" }
    ],
    "yehoshua-esther-eimer": [
      { yi: "יד ושם: נפתלי (נאנדאר) איימער, געב׳ 1920 מאטעסאלקא, זון פון צבי און פייגא, אומגעקומען אין בערגען-בעלזען 1944", en: "Yad Vashem: Naftali (Nandor) Eimer, b. 1920 Mátészalka, son of Tzvi & Feiga, perished at Bergen-Belsen 1944", url: YV + "13540774" },
      { yi: "יד ושם: אלבערט איימער, געב׳ 1942 מאטעסאלקא", en: "Yad Vashem: Albert Eimer, b. 1942 Mátészalka", url: YV + "1857262" },
      { yi: "יד ושם: פייגא איימער, 19 יאר, מאטעסאלקא", en: "Yad Vashem: Feiga Eimer, age 19, Mátészalka", url: YV + "1217506" }
    ]
  };
  POPUP_SOURCES["dovid-dov-zafir"] = POPUP_SOURCES["chaim-zafir"];
  function sourcesBlock(id) {
    var list = POPUP_SOURCES[id]; if (!list) return "";
    return '<div class="m-sources"><h4>' + (yi() ? "ארכיוו מקורות" : "Archival sources") + '</h4><ul>' + list.map(function (x) { return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(t(x)) + " ↗</a></li>"; }).join("") + "</ul></div>";
  };
  // ---------- tree toolbar: jump-to-person search + branch filter ----------
  var NODE_COL = {}, NODE_TRACK = {};
  (function () {
    function w(items, col, tr) { items.forEach(function (it) { if (it.node) { NODE_COL[it.node.key] = col; NODE_TRACK[it.node.key] = tr; } if (it.pair) it.pair.forEach(function (q) { NODE_COL[q.key] = col; NODE_TRACK[q.key] = tr; }); if (it.tracks) it.tracks.forEach(function (x, i) { w(x, col, i); }); }); }
    D.COLUMNS.forEach(function (c) { w(c.chain, c.key, null); });
  })();
  var PERSON_COL = { "avrum-yitzchok": "shared", "zev": "shared", "shia-yides": "shared", "sib-shia": "shared", "sib-yides": "shared" };
  Object.keys(NODE_COL).forEach(function (k) { var n = chainNodes[k]; if (n.person && !n.detail && !PERSON_COL[n.person]) PERSON_COL[n.person] = NODE_COL[k]; });
  D.ALL_SIBLINGS.forEach(function (x) { if (!PERSON_COL[x.id]) PERSON_COL[x.id] = SIDE_BRANCH[x.side] || "shared"; });
  function branchName(b) {
    if (b === "shared") return yi() ? "משפחה" : "Family";
    var c = D.COLUMNS.find(function (x) { return x.key === b; });
    return c ? t(c.title) : b;
  }
  function treeTools() {
    var pills = [{ key: "all", label: yi() ? "אלע 4 צווייגן" : "All 4 Branches" }].concat(D.COLUMNS.map(function (c) { return { key: c.key, label: t(c.title) }; }));
    var ph = yi() ? "זוכט א נאמען, משפחה אדער שטאט…" : "Find a name, family or town…";
    return '<div class="tree-tools noprint">' +
      '<div class="psearch-wrap"><span class="psearch-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>' +
      '<input id="psearch" class="psearch" type="search" autocomplete="off" enterkeyhint="search" role="combobox" aria-expanded="false" aria-controls="sugg" aria-autocomplete="list" placeholder="' + esc(ph) + '" aria-label="' + esc(yi() ? "זוכן א מענטש" : "Search for a person") + '">' +
      '<button type="button" class="psearch-clear" id="psearchClear" hidden aria-label="' + esc(yi() ? "אויסמעקן" : "Clear") + '">×</button>' +
      '<div class="sugg" id="sugg" role="listbox" hidden></div></div>' +
      '<div class="pills branch-pills" role="group" aria-label="' + esc(yi() ? "צווייגן" : "Branches") + '">' + pills.map(function (p) { return '<button class="pill" data-branch="' + p.key + '" aria-pressed="' + (state.branch === p.key) + '" style="--b:' + COLORS[p.key === "all" ? "shared" : p.key] + '">' + (p.key !== "all" ? '<span class="pdot" aria-hidden="true"></span>' : "") + esc(p.label) + "</button>"; }).join("") + "</div></div>";
  }
  var SEARCH_INDEX = null;
  function norm(s) { return String(s || "").toLowerCase().replace(/[֑-ׇ]/g, "").replace(/["'’‘”“()★.,]/g, " ").replace(/\s+/g, " ").trim(); }
  function searchIndex() {
    if (SEARCH_INDEX) return SEARCH_INDEX;
    var items = [], seen = {};
    function add(id, label, extra, sub) {
      var key = canon(id);
      if (seen[key]) { seen[key].hay += " " + norm(extra + " " + label.en); return; }
      var it = { id: key, label: label, sub: sub || "", hay: norm(label.yi + " " + label.en + " " + extra) };
      seen[key] = it; items.push(it);
    }
    D.PEOPLE.forEach(function (p) { add(p.id, EN_EVERYDAY[p.id] ? { yi: p.name.yi, en: EN_EVERYDAY[p.id] } : p.name, [t2(p.role), t2(p.towns), t2(p.dates), t2(D.TAGS[p.id])].join(" "), p.role); });
    D.ALL_SIBLINGS.forEach(function (x) { var info = D.SIDE_INFO[x.side]; add(x.id, { yi: x.name.yi + (info.surname.yi ? " " + info.surname.yi : ""), en: EN_EVERYDAY[x.id] ? (EN_EVERYDAY[x.id] + ((x.side === "shia" || x.side === "yides") && info.surname.en ? " " + info.surname.en : "")) : x.name.en + (info.surname.en ? " " + info.surname.en : "") }, t2(info.strip) + " " + x.name.en, info.strip); });
    Object.keys(chainNodes).forEach(function (k) { var n = chainNodes[k]; if (n.detail) add(k, { yi: n.name.yi.replace(/^★\s*/, ""), en: n.name.en.replace(/^★\s*/, "") }, t2(n.tag) + " " + t2(n.detail.role), n.detail.role || n.tag); });
    NAME_LINKS.forEach(function (e) { var it = seen[canon(e[0])]; if (it) it.hay += " " + e[1].map(norm).join(" "); });
    SEARCH_INDEX = items;
    return items;
  }
  function t2(b) { return b ? (b.yi || "") + " " + (b.en || "") : ""; }
  function canon(id) {
    if (person(id) || sibling(id)) return id;
    var n = chainNodes[id];
    if (n && n.person && !n.detail) return n.person;
    return id;
  }
  function searchPeople(q) {
    q = norm(q); if (!q) return [];
    var words = q.split(" ");
    return searchIndex().map(function (it) {
      if (!words.every(function (wd) { return (" " + it.hay).indexOf(" " + wd) >= 0; })) return null;
      var lab = norm(it.label.yi + " " + it.label.en);
      var score = lab.indexOf(q) === 0 ? 0 : lab.indexOf(q) >= 0 ? 1 : 2;
      return { it: it, score: score };
    }).filter(Boolean).sort(function (a, b) { return a.score - b.score; }).slice(0, 8).map(function (x) { return x.it; });
  }
  var suggActive = -1;
  function renderSugg() {
    var inp = document.getElementById("psearch"), box = document.getElementById("sugg"), clr = document.getElementById("psearchClear");
    if (!inp || !box) return;
    var q = inp.value;
    if (clr) clr.hidden = !q;
    if (!norm(q)) { box.hidden = true; inp.setAttribute("aria-expanded", "false"); suggActive = -1; return; }
    var res = searchPeople(q);
    suggActive = res.length ? 0 : -1;
    box.innerHTML = res.length ? res.map(function (it, i) {
      var br = PERSON_COL[it.id] || "shared";
      return '<button type="button" class="sugg-item' + (i === 0 ? " active" : "") + '" role="option" data-pick="' + esc(it.id) + '" style="--b:' + COLORS[br] + '">' + (avatarGroup(it.id, "av-sm") || '<span class="sugg-dot" aria-hidden="true"></span>') + '<span class="sugg-txt"><span class="sugg-nm">' + esc(t(it.label)) + '</span>' + (it.sub ? '<span class="sugg-sub">' + esc(t(it.sub)) + '</span>' : "") + '</span><span class="sugg-br">' + esc(branchName(br)) + "</span></button>";
    }).join("") : '<div class="sugg-empty">' + (yi() ? "גארנישט געפונען" : "No matches") + "</div>";
    box.hidden = false; inp.setAttribute("aria-expanded", "true");
  }
  function hideSugg() { var box = document.getElementById("sugg"), inp = document.getElementById("psearch"); if (box) box.hidden = true; if (inp) inp.setAttribute("aria-expanded", "false"); }
  function clearSearch() { var inp = document.getElementById("psearch"), clr = document.getElementById("psearchClear"); if (inp) inp.value = ""; if (clr) clr.hidden = true; hideSugg(); }
  function pickPerson(id) {
    clearSearch();
    var inp = document.getElementById("psearch"); if (inp) inp.blur();
    revealCard(id);
    navStack = [];
    openDetail(id);
  }
  function revealCard(id) {
    id = canon(id);
    var s = sibling(id);
    if (s && !state.sibs[s.side]) state.sibs[s.side] = true;
    var col = PERSON_COL[id];
    if (state.branch !== "all" && col && col !== "shared" && col !== state.branch) state.branch = "all";
    if (state.tab !== "tree") { state.tab = "tree"; }
    renderAll();
    var nodes = Array.prototype.slice.call(document.querySelectorAll('#tree [data-pid="' + id + '"]'));
    if (!nodes.length && id === "sib-shia") nodes = Array.prototype.slice.call(document.querySelectorAll('#tree .pcard[data-pid="sib-shia"]'));
    var target = nodes.filter(function (n) { return n.offsetParent !== null; })[0] || nodes[0];
    if (!target && (id === "shia-yides")) target = document.querySelector("#tree .pcard");
    if (!target) return;
    var card = target.classList.contains("sibrow") ? target : target;
    card.classList.add("hl-card");
    setTimeout(function () { card.classList.remove("hl-card"); }, 3200);
    try { card.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { card.scrollIntoView(); }
  }

  // ---------- lineage relationships (walkable profile chips) ----------
  var REL = {
    "avrum-yitzchok": { parents: ["sib-shia", "sib-yides"], siblings: ["zev"] },
    "zev": { parents: ["sib-shia", "sib-yides"], siblings: ["avrum-yitzchok"] },
    "shia-yides": { parents: ["matisyahu-hollender", "chana-faiga-hollender", "moshe-dov-eisdorfer", "esther-perl-eisdorfer"], children: ["avrum-yitzchok", "zev"] },
    "sib-shia": { parents: ["matisyahu-hollender", "chana-faiga-hollender"], spouse: ["sib-yides"], children: ["avrum-yitzchok", "zev"] },
    "sib-yides": { parents: ["moshe-dov-eisdorfer", "esther-perl-eisdorfer"], spouse: ["sib-shia"], children: ["avrum-yitzchok", "zev"] },
    "matisyahu-hollender": { parents: ["yaakov-zalman-hollender"], spouse: ["chana-faiga-hollender"], children: ["sib-shia"] },
    "chana-faiga-hollender": { parents: ["dovid-dov-zafir"], spouse: ["matisyahu-hollender"], children: ["sib-shia"] },
    "moshe-dov-eisdorfer": { parents: ["avraham-yitzchak-eisdorfer"], spouse: ["esther-perl-eisdorfer"], children: ["sib-yides"] },
    "esther-perl-eisdorfer": { parents: ["shlomo-zev-breuer"], spouse: ["moshe-dov-eisdorfer"], children: ["sib-yides"] },
    "yaakov-zalman-hollender": { parents: ["getzil-hollender", "sarah-hollender"] },
    "dovid-dov-zafir": { parents: ["chaim-zafir", "yehoshua-esther-eimer"] },
    "avraham-yitzchak-eisdorfer": { parents: ["dov-eisdorfer", "rachel-eisdorfer"] },
    "shlomo-zev-breuer": { parents: ["moshe-bracha-breuer"], children: ["esther-perl-eisdorfer"] },
    "getzil-hollender": { parents: ["yisrael-moshe-hollender"], spouse: ["sarah-hollender"], children: ["yaakov-zalman-hollender"] },
    "sarah-hollender": { parents: ["h4"], spouse: ["getzil-hollender"], children: ["yaakov-zalman-hollender"] },
    "h4": { parents: ["avraham-david-laks"], children: ["sarah-hollender"] },
    "avraham-david-laks": { parents: ["yisrael-dov-laks"], children: ["h4"] },
    "yisrael-moshe-hollender": { children: ["getzil-hollender"] },
    "yisrael-dov-laks": { parents: ["buczacz-rav"], children: ["avraham-david-laks", "e5"] },
    "buczacz-rav": { parents: ["h8"], children: ["yisrael-dov-laks"] },
    "h8": { children: ["buczacz-rav"] },
    "chaim-zafir": { parents: ["z4a", "z4b"], children: ["dovid-dov-zafir"] },
    "yehoshua-esther-eimer": { parents: ["z5a", "z5b"], children: ["dovid-dov-zafir"] },
    "z4a": { children: ["chaim-zafir"] }, "z4b": { children: ["chaim-zafir"] },
    "z5a": { children: ["yehoshua-esther-eimer"] }, "z5b": { children: ["yehoshua-esther-eimer"] },
    "dov-eisdorfer": { spouse: ["rachel-eisdorfer"], children: ["avraham-yitzchak-eisdorfer"] },
    "rachel-eisdorfer": { parents: ["e4"], spouse: ["dov-eisdorfer"], children: ["avraham-yitzchak-eisdorfer"] },
    "e4": { parents: ["e5"], children: ["rachel-eisdorfer"] },
    "e5": { parents: ["yisrael-dov-laks"], children: ["e4"] },
    "w1": { parents: ["weber-yichus"], spouse: ["avraham-yitzchak-eisdorfer"], children: ["moshe-dov-eisdorfer"] },
    "weber-yichus": { children: ["w1"] },
    "moshe-bracha-breuer": { children: ["shlomo-zev-breuer"] }
  };
  // Grandparents' children lists: the parent couple + all their children
  var GP_PARENTS = { hollender: ["yaakov-zalman-hollender"], zafir: ["dovid-dov-zafir"], eisdorfer: ["avraham-yitzchak-eisdorfer"] };
  var GP_CHILD = { hollender: "matisyahu-hollender", zafir: "chana-faiga-hollender", eisdorfer: "moshe-dov-eisdorfer" };
  function relOf(id) {
    id = canon(id);
    var r = { parents: [], spouse: [], children: [], siblings: [] };
    var base = REL[id] || {};
    ["parents", "spouse", "children", "siblings"].forEach(function (k) { r[k] = (base[k] || []).slice(); });
    var s = sibling(id);
    if (s) {
      var grp = siblingsOf(s.side).map(function (x) { return x.id; });
      r.siblings = grp.filter(function (x) { return x !== id; });
      if (s.side === "shia" || s.side === "yides") {
        if (!r.parents.length) r.parents = s.side === "shia" ? ["matisyahu-hollender", "chana-faiga-hollender"] : ["moshe-dov-eisdorfer", "esther-perl-eisdorfer"];
      } else if (GP_PARENTS[s.side]) {
        r.parents = GP_PARENTS[s.side].slice();
        // the highlighted grandparent is the same person as their own card
        if (s.parent && GP_CHILD[s.side]) {
          var g = REL[GP_CHILD[s.side]] || {};
          r.spouse = (g.spouse || []).slice();
          r.children = (GP_CHILD[s.side] === "matisyahu-hollender" ? siblingsOf("shia") : GP_CHILD[s.side] === "moshe-dov-eisdorfer" ? siblingsOf("yides") : []).map(function (x) { return x.id; });
          if (GP_CHILD[s.side] === "chana-faiga-hollender") r.children = siblingsOf("shia").map(function (x) { return x.id; });
        }
      }
    }
    var GP_MAIN = { hollender: ["yaakov-zalman-hollender"], zafir: ["dovid-dov-zafir"], eisdorfer: ["avraham-yitzchak-eisdorfer"] };
    Object.keys(GP_MAIN).forEach(function (side) {
      if (GP_MAIN[side].indexOf(id) < 0) return;
      siblingsOf(side).forEach(function (x) { var cid = x.parent ? GP_CHILD[side] : x.id; if (r.children.indexOf(cid) < 0) r.children.push(cid); });
    });
    // couple card of the parents
    if (id === "matisyahu-hollender" || id === "chana-faiga-hollender") siblingsOf("shia").forEach(function (x) { if (x.id !== "sib-shia" && r.children.indexOf(x.id) < 0) r.children.push(x.id); });
    if (id === "moshe-dov-eisdorfer" || id === "esther-perl-eisdorfer") siblingsOf("yides").forEach(function (x) { if (x.id !== "sib-yides" && r.children.indexOf(x.id) < 0) r.children.push(x.id); });
    ["parents", "spouse", "children", "siblings"].forEach(function (k) {
      var out = [];
      r[k].forEach(function (x) { x = canon(x); if (x !== id && out.indexOf(x) < 0 && linkable(x)) out.push(x); });
      r[k] = out;
    });
    return r;
  }
  function chipLabel(id) {
    if (id === "w1") return yi() ? "יכט (וועבער)" : "Yachet (Weber)";
    var s0 = personLabel(id).replace(/^★\s*/, "");
    return s0;
  }
  function relChips(id) {
    var r = relOf(id);
    var groups = [
      ["parents", { yi: "עלטערן", en: "Parents" }, "↑"],
      ["spouse", { yi: "מאן אדער ווייב", en: "Spouse" }, "⚭"],
      ["children", { yi: "קינדער", en: "Children" }, "↓"],
      ["siblings", { yi: "געשוויסטער", en: "Siblings" }, "↔"]
    ];
    var rows = groups.filter(function (g) { return r[g[0]].length; }).map(function (g) {
      var ids = r[g[0]];
      var lbl = t(g[1]);
      if (g[0] === "children" && ids.length === 1) lbl = yi() ? "קינד" : "Child";
      if (g[0] === "parents" && ids.length === 1) lbl = yi() ? "עלטערן" : "Parents";
      return '<div class="rel-row"><div class="rel-k"><span class="rel-ico" aria-hidden="true">' + g[2] + "</span>" + esc(lbl) + '</div><div class="rel-v">' + ids.map(function (x) {
        var av = avatarGroup(x, "av-xs");
        var br = PERSON_COL[x] || "shared";
        return '<button type="button" class="rel-chip" data-walk="' + esc(x) + '" style="--b:' + COLORS[br] + '">' + av + '<span>' + esc(chipLabel(x)) + "</span></button>";
      }).join("") + "</div></div>";
    });
    if (!rows.length) return "";
    return '<div class="rels"><div class="rels-title">' + (yi() ? "משפחה" : "Family") + '<span class="rels-hint">' + (yi() ? "דרוקט אויף א נאמען צו זען זיין פראפיל" : "Tap a name to open their profile") + "</span></div>" + rows.join("") + "</div>";
  }
  // ---------- detail modal ----------
  var navStack = [], currentDetail = null;
  function openDetail(id, keepStack) {
    if (!keepStack) navStack = [];
    var p = person(id), s = sibling(id), n = chainNodes[id];
    var d = { branch: "shared" };
    if (p) {
      d = { id: p.id, branch: p.branch, name: enName(p.id) || t(p.name), role: t(p.role), dates: t(p.dates), yahrzeit: t(p.yahrzeit), towns: t(p.towns), namesake: t(p.namesake), story: t(p.story), image: p.image, badge: t(D.GEN_SHORT[p.gen]) };
    } else if (s) {
      var info = D.SIDE_INFO[s.side];
      d = { id: s.id, branch: SIDE_BRANCH[s.side], name: enName(s.id) || (t(s.name) + (t(info.surname) ? " " + t(info.surname) : "")), role: t(info.label) + (s.parent ? t(info.highlight) : ""), story: t(info.parents), namesake: t(s.namesake), image: s.image, badge: t(info.strip) };
    } else if (n && n.detail) {
      d = { id: n.key, branch: "shared", name: t(n.name), role: t(n.detail.role), story: t(n.detail.story) };
      // find column branch
      D.COLUMNS.forEach(function (c) { var found = false; (function w(items) { items.forEach(function (it) { if (it.node && it.node.key === n.key) found = true; if (it.pair) it.pair.forEach(function (q) { if (q.key === n.key) found = true; }); if (it.tracks) it.tracks.forEach(w); }); })(c.chain); if (found) d.branch = c.key; });
    } else if (n && n.person) { return openDetail(n.person, true); }
    else return;
    var img = d.image || (d.id ? imageFor(d.id) : null);
    var cp = d.id ? couplePortraits(d.id) : null;
    var pav = d.id ? avatarObj(d.id) : null;
    if (pav && (MODERN_PORTRAIT.indexOf(d.id) >= 0 || !img)) img = pav;
    function hav(a, cap) { return '<span class="av av-zoom" data-zoom="' + esc(a.src) + '" data-cap="' + esc(cap || "") + '" role="button" tabindex="0" title="' + esc(cap || "") + '"><img src="' + esc(a.src) + '" alt="' + esc(cap || "") + '"></span>'; }
    var av = pav ? hav(pav, avCap(pav, t(pav.alt) || d.name)) : "";
    if (cp && cp.length > 1) av = '<span class="avpair">' + cp.map(function (a) { return hav(a, avCap(a, t(a.caption) || t(a.alt))); }).join("") + "</span>";
    else if (cp && cp.length === 1) av = hav(cp[0], t(cp[0].caption) || t(cp[0].alt) || d.name);
    var tz = /★/.test(d.name) || /★/.test(d.role || "") || (d.id && chainIsTzadik(d.id));
    var h = '<div class="m-hero' + (av ? "" : " no-av") + '">' + (av ? '<div class="m-portrait">' + av + "</div>" : "") +
      '<div class="m-badges"><span class="bbadge"><span class="pdot" aria-hidden="true"></span>' + esc(branchName(d.branch)) + "</span>" + (d.badge ? '<span class="badge">' + esc(d.badge) + "</span>" : "") + (tz ? '<span class="tzbadge" title="' + esc(yi() ? "צדיק" : "Tzadik") + '">★</span>' : "") + "</div>" +
      '<div class="m-name">' + esc(d.name.replace(/^★\s*/, "")) + "</div>" + (d.role ? '<div class="m-role">' + esc(d.role) + "</div>" : "") + "</div>";
    var facts = "";
    if (d.dates) facts += '<div class="m-line m-dates">' + esc(d.dates) + "</div>";
    if (d.yahrzeit) facts += '<div class="m-line"><b>' + (yi() ? "יארצייט: " : "Yahrzeit: ") + "</b>" + esc(d.yahrzeit) + "</div>";
    if (d.towns) facts += '<div class="m-line"><b>' + (yi() ? "ערטער: " : "Places: ") + "</b>" + esc(d.towns) + "</div>";
    if (d.namesake) facts += '<div class="m-line"><b>' + (yi() ? "נאמען: " : "Namesake: ") + "</b>" + esc(d.namesake) + "</div>";
    if (facts) h += '<div class="m-facts">' + facts + "</div>";
    h += relChips(d.id);
    if (d.story) h += '<div class="m-story">' + esc(d.story) + "</div>";
    if (s) h += familyBlock(s.id);
    var px = POPUP_PHOTOS[d.id];
    if (px) h += '<div class="m-strip-title">' + (yi() ? "בילדער" : "Photos") + '</div><div class="m-photos m-strip">' + px.map(function (a) { return '<figure><img src="' + esc(a.src) + '" alt="' + esc(t(a.title)) + '" data-zoom="' + esc(a.src) + '" data-cap="' + esc(t(a.title)) + (a.sub ? ", " + esc(t(a.sub)) : "") + '"><figcaption>' + esc(t(a.title)) + (a.sub ? '<div class="arch-note">' + esc(t(a.sub)) + '</div>' : "") + (a.url ? '<a class="srclink" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + (yi() ? "מקור: Library of Congress ↗" : "Source: Library of Congress ↗") + '</a>' : "") + '</figcaption></figure>'; }).join("") + "</div>";
    if (cp && cp.length > 1 && (!img || cp.some(function (a) { return MODERN_SRC.indexOf(a.src) >= 0; }))) {
      h += '<div class="m-couple">' + cp.map(function (a) { return '<figure><img src="' + esc(a.src) + '" alt="' + esc(t(a.alt)) + '" data-zoom="' + esc(a.src) + '"><figcaption>' + esc(avCap(a, t(a.caption))) + "</figcaption></figure>"; }).join("") + "</div>";
    } else if (img) {
      h += '<div class="m-img"><img src="' + esc(img.src) + '" alt="' + esc(t(img.alt)) + '" data-zoom="' + esc(img.src) + '"><div class="m-cap">' + esc(avCap(img, t(img.caption))) + "</div></div>";
      if (cp && cp.length > 1) cp.slice(1).forEach(function (a) { h += '<div class="m-img"><img src="' + esc(a.src) + '" alt="' + esc(t(a.alt)) + '" data-zoom="' + esc(a.src) + '"><div class="m-cap">' + esc(avCap(a, t(a.caption))) + "</div></div>"; });
    }
    h += sourcesBlock(d.id);
    var m = document.getElementById("modal");
    m.style.setProperty("--b", COLORS[d.branch] || COLORS.shared);
    m.querySelector(".m-body").innerHTML = h;
    currentDetail = d.id;
    var back = m.querySelector(".sheet-back");
    back.hidden = !navStack.length;
    back.innerHTML = '<span aria-hidden="true">' + (yi() ? "→" : "←") + '</span><span class="sbtn-lbl">' + esc(yi() ? "צוריק" : "Back") + "</span>";
    back.setAttribute("aria-label", yi() ? "צוריק" : "Back");
    m.querySelector(".close").setAttribute("aria-label", yi() ? "פארמאכן" : "Close");
    m.querySelector(".sheet-title").textContent = d.name.replace(/^★\s*/, "");
    m.setAttribute("aria-label", d.name);
    m.querySelector(".m-scroll").scrollTop = 0;
    document.getElementById("overlay").hidden = false;
    document.body.classList.add("sheet-open");
  }
  function chainIsTzadik(id) {
    if (chainNodes[id] && chainNodes[id].tzadik) return true;
    return Object.keys(chainNodes).some(function (k) { var n = chainNodes[k]; return n.person === id && !n.detail && n.tzadik; });
  }
  function walkTo(id) {
    id = canon(id);
    if (currentDetail && currentDetail !== id) navStack.push(currentDetail);
    openDetail(id, true);
  }
  function sheetBack() {
    var prev = navStack.pop();
    if (prev) openDetail(prev, true);
  }
  function closeDetail() { document.getElementById("overlay").hidden = true; document.body.classList.remove("sheet-open"); navStack = []; currentDetail = null; }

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
    if (e.target.closest("#psearchClear")) { clearSearch(); var pi = document.getElementById("psearch"); if (pi) pi.focus(); return; }
    var pk = e.target.closest("[data-pick]");
    if (pk) { pickPerson(pk.getAttribute("data-pick")); return; }
    if (!e.target.closest(".psearch-wrap")) hideSugg();
    var wk = e.target.closest("[data-walk]");
    if (wk) { walkTo(wk.getAttribute("data-walk")); return; }
    if (e.target.closest(".sheet-back")) { sheetBack(); return; }
    var pl = e.target.closest("[data-open]");
    if (pl && pl.classList.contains("plink")) {
      document.getElementById("lb").hidden = true;
      var ov0 = document.getElementById("overlay");
      if (!ov0.hidden && currentDetail) walkTo(pl.dataset.open); else openDetail(pl.dataset.open);
      return;
    }
    var b = e.target.closest("button, img, [data-zoom]");
    if (!b) return;
    if (b.dataset.tab) { state.tab = b.dataset.tab; renderAll(); window.scrollTo({ top: 0 }); if (state.tab === "map" && mapObj) setTimeout(function () { mapObj.invalidateSize(); }, 100); return; }
    if (b.dataset.branch) { state.branch = b.dataset.branch; renderTree(); return; }
    if (b.dataset.sib) { state.sibs[b.dataset.sib] = !state.sibs[b.dataset.sib]; renderTree(); return; }
    if (b.dataset.open) { navStack = []; openDetail(b.dataset.open); return; }
    if (b.dataset.town) { selectTown(b.dataset.town); return; }
    if (b.dataset.gf) { state.gfilter = b.dataset.gf; renderGallery(); return; }
    if (b.dataset.lb != null) {
      var list = visibleGallery().map(function (g) { return { src: g.src, cap: t(g.title) + ", " + t(g.caption) }; });
      var ppl = visibleGallery().map(galleryPeople);
      list.forEach(function (x, j) { x.people = ppl[j]; x.g = visibleGallery()[j]; });
      openLb(null, null, list, +b.dataset.lb); return;
    }
    if (b.dataset.zoom) { openLb(b.dataset.zoom, b.dataset.cap || b.alt); return; }
    if (b.id === "langBtn") { state.lang = yi() ? "en" : "yi"; try { localStorage.setItem("fh-lang", state.lang); } catch (e2) {} closeDetail(); renderAll(); return; }
    if (b.id === "printBtn") { window.print(); return; }
    if (b.classList.contains("close")) { closeDetail(); return; }
    if (b.classList.contains("x")) { document.getElementById("lb").hidden = true; return; }
    if (b.classList.contains("prev")) { stepLb(yi() ? 1 : -1); return; }
    if (b.classList.contains("next")) { stepLb(yi() ? -1 : 1); return; }
  });
  document.getElementById("overlay").addEventListener("click", function (e) { if (e.target.id === "overlay") closeDetail(); });
  document.getElementById("lb").addEventListener("click", function (e) { if (e.target.id === "lb") document.getElementById("lb").hidden = true; });
  document.addEventListener("input", function (e) { if (e.target && e.target.id === "psearch") renderSugg(); });
  document.addEventListener("focusin", function (e) { if (e.target && e.target.id === "psearch" && e.target.value) renderSugg(); });
  document.addEventListener("keydown", function (e) {
    if (e.target && e.target.id === "psearch") {
      var box = document.getElementById("sugg");
      var items = box && !box.hidden ? Array.prototype.slice.call(box.querySelectorAll(".sugg-item")) : [];
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (items.length) { e.preventDefault(); suggActive = (suggActive + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items.forEach(function (x, i) { x.classList.toggle("active", i === suggActive); }); items[suggActive].scrollIntoView({ block: "nearest" }); }
        return;
      }
      if (e.key === "Enter") { e.preventDefault(); if (items.length) pickPerson(items[Math.max(0, suggActive)].getAttribute("data-pick")); return; }
      if (e.key === "Escape") { if (box && !box.hidden) { hideSugg(); } else { e.target.value = ""; renderSugg(); } return; }
    }
    if (e.key === "Escape") { if (!document.getElementById("lb").hidden) document.getElementById("lb").hidden = true; else closeDetail(); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches('[role="button"][data-zoom]')) { e.preventDefault(); openLb(e.target.dataset.zoom, e.target.dataset.cap || ""); }
    var lb = document.getElementById("lb");
    if (!lb.hidden && e.key === "ArrowLeft") stepLb(-1);
    if (!lb.hidden && e.key === "ArrowRight") stepLb(1);
  });
  window.addEventListener("beforeprint", function () { if (mapObj) mapObj.invalidateSize(); });
  renderAll();
})();
