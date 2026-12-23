
(function () {
  var D = window.FD;
  var state = { lang: "yi", tab: "tree", view: "tree", fanZoom: 1, fanX: 0, fanY: 0, branch: "all", sibs: {}, town: "buczacz", gfilter: "all", lb: -1 };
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
    { id: "x25", kind: "matzeivos", src: "./photos/matzeiva-getzil-hollender.jpg", ratio: "1206/2580", title: { yi: "מצבה: ר' אליקים צבי (געציל) האללענדער", en: "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender" }, caption: { yi: 'קרית יואל (#1732), כ"א כסלו תשנ"ז', en: "Kiryas Yoel (#1732), 21 Kislev 5757" }, branch: { yi: "האללענדער", en: "Hollender" } },
    {"id": "x26", "kind": "matzeivos", "src": "./photos/matzeiva-bracha-eidel-breuer-10464.jpg", "people": ["moshe-bracha-breuer", "b4b", "b5"], "title": {"yi": "מצבה: מרת ברכה איידל ברייער ע\"ה", "en": "Matzeiva: Bracha Eidel Breuer a\"h"}, "caption": {"yi": "קרית יואל (#10464), ט' ניסן תשמ\"ט, מיט איר יחוס צום ישמח משה און בני יששכר", "en": "Kiryas Yoel (#10464), 9 Nissan 5749, with her Yismach Moshe and Bnei Yissaschar lineage"}, "branch": {"yi": "ברייער", "en": "Breuer"}},
    {"id": "x27", "kind": "matzeivos", "src": "./photos/eimer-yehoshua-matzeiva.jpg", "people": ["yehoshua-esther-eimer", "z5a", "z6a"], "title": {"yi": "מצבה: ר' יהושע איימער ז\"ל", "en": "Matzeiva: R' Yehoshua Eimer z\"l"}, "caption": {"yi": "בני ברק, מיט זיין טאטע ר' צבי בן ר' נפתלי איימער", "en": "Bnei Brak, naming his father R' Tzvi ben R' Naftali Eimer"}, "branch": {"yi": "איימער", "en": "Eimer"}},
    {"id": "x28", "kind": "matzeivos", "src": "./photos/eimer-esther-yenta-matzeiva.jpg", "people": ["yehoshua-esther-eimer", "z5b", "z6b"], "title": {"yi": "מצבה: מרת אסתר יענטא איימער ע\"ה", "en": "Matzeiva: Esther Yenta Eimer a\"h"}, "caption": {"yi": "בני ברק, מיט אירע עלטערן ר' אברהם צבי און רבקה הי\"ד", "en": "Bnei Brak, naming her parents R' Avraham Tzvi & Rivkah הי\"ד"}, "branch": {"yi": "איימער", "en": "Eimer"}},
    {"id": "x29", "kind": "documents", "src": "./photos/yv-avraham-pinchas-eisdorfer-pot-1.jpg", "people": ["e_ap"], "title": {"yi": "יד ושם דף עד: ר' אברהם פנחס אייזדארפער הי\"ד", "en": "Yad Vashem Page of Testimony: R' Avraham Pinchas Eisdorfer הי\"ד"}, "caption": {"yi": "איינגעגעבן דורך שמואל בערנבלוט קהתי, 1999", "en": "Submitted by Shmuel Berenblut Kehati, 1999"}, "branch": {"yi": "אייזדארפער", "en": "Eisdorfer"}},
    {"id": "x30", "kind": "documents", "src": "./photos/yv-avraham-pinchas-eisdorfer-pot-2.jpg", "people": ["e_ap"], "title": {"yi": "יד ושם דף עד: פנחס אברהם אייזדארפער הי\"ד", "en": "Yad Vashem Page of Testimony: Pinkas Abraham Eisdorfer הי\"ד"}, "caption": {"yi": "געב' 1881 אילניצע, געוואוינט אין אוזשהאראד", "en": "b. 1881 Ilnice, lived in Uzhorod"}, "branch": {"yi": "אייזדארפער", "en": "Eisdorfer"}},
    {"id": "x31", "kind": "documents", "src": "./photos/yv-avraham-pinchas-eisdorfer-pot-3.jpg", "people": ["e_ap"], "title": {"yi": "יד ושם דף עד (זכרון קדושים): אברהם פנחס אייזדארפער הי\"ד", "en": "Yad Vashem Page of Testimony (Zichron Kedoshim): Avrohom Pinchus Eisdorfer הי\"ד"}, "caption": {"yi": "געוואוינט אין דעברעצין, איינגעגעבן 2016", "en": "Lived in Debrecen, submitted 2016"}, "branch": {"yi": "אייזדארפער", "en": "Eisdorfer"}},
    {"id": "x38", "kind": "portraits", "src": "./photos/ruchel-weber.jpg", "people": ["weber-yichus"], "title": {"yi": "רחל וועבער ע\"ה", "en": "Ruchel Weber a\"h"}, "caption": {"yi": "ווייב פון ר' אברהם יודא וועבער", "en": "Wife of R' Avraham Yuda Weber"}, "branch": {"yi": "וועבער", "en": "Weber"}}
  ];
  // Gallery (בילדער) is strictly historical photos, archival documents and matzeivos.
  var MODERN_GALLERY = ["avrum-yitzchok.jpg", "yisroel-yosef-hollender.jpg", "mordechai-hollender.jpg", "esther-yenta-hollender.jpg", "shmuel-yoel-eisdorfer.jpg", "shimon-eisdorfer.jpg", "yaakov-yosef-eisdorfer.jpg", "chaim-zanvil-hollender.jpg", "moshe-hollender.jpg", "elyakim-tzvi-hollender.jpg", "hershy-henny-yitty.jpg", "moshe-avrum-chaim-group.jpg", "eisdorfer-brothers-group.jpg"];
  var GALLERY = D.GALLERY.concat(EXTRA).filter(function (g) { return MODERN_GALLERY.indexOf(g.src.split("/").pop()) < 0; });

  // ---------- lookups ----------
  var chainNodes = {};
  (function walkAll() {
    function walk(items) { items.forEach(function (it) { if (it.node) chainNodes[it.node.key] = it.node; if (it.pair) it.pair.forEach(function (p) { chainNodes[p.key] = p; }); if (it.tracks) it.tracks.forEach(walk); }); }
    D.COLUMNS.forEach(function (c) { walk(c.chain); if (c.chain.hidden) c.chain.hidden.forEach(function (n) { chainNodes[n.key] = n; }); });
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
    "sib-chaim-zanvil": pic("av-moshe-hollender.jpg", "חיים זאנוויל האללענדער", "Chaim Hollender"),
    "sib-moshe": pic("av-chaim-zanvil-hollender.jpg", "משה האללענדער", "Moshe Hollender"),
    "sib-sarah": pic("sarah-hollender.jpg", "שרה האללענדער", "Suri Hollender"),
    "sib-shmuel-yoel": pic("shmuel-yoel-eisdorfer.jpg", "שמואל יואל אייזדארפער", "Yoely Eisdorfer"),
    "sib-bracha-eidel": pic("bracha-eidel-eisdorfer-solo.png", "ברכה איידל אייזדארפער", "Idy Eisdorfer"),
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
    "w1": pic("yachet-eisdorfer.jpg", "באבע יכט אייזדארפער", "Baba Yachet Eisdorfer"),
    "w2": pic("ruchel-weber.jpg", "רחל וועבער", "Ruchel Weber"),
    "e3a": pic("av-dov-eisdorfer.jpg", "ר' דוב אייזדארפער הי\"ד", "R' Dov Eisdorfer הי\"ד"),
    "dov-eisdorfer": pic("av-dov-eisdorfer.jpg", "ר' דוב אייזדארפער הי\"ד", "R' Dov Eisdorfer הי\"ד"),
    "h8e": pic("noda-biyehuda-portrait.jpg", "בעל נודע ביהודה (גראווירונג)", "The Noda BiYehuda (18th-c. engraving)")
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
        return '<li><button type="button" class="sibrow' + (x.parent ? " parent" : "") + '" data-open="' + x.id + '" data-pid="' + esc(x.id) + '"><span class="n">' + (i + 1) + "</span>" + ((side === "shia" || side === "yides") ? avatar(x.id, "av-sm") : "") + "<span>" + esc(enName(x.id) || t(x.name)) + "</span>" +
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
      if (i > 0) h += arrow();
      if (it.node) h += chainCard(it.node);
      if (it.pair) h += '<div class="pair">' + it.pair.map(chainCard).join("") + "</div>";
      if (it.tracks) {
        var two = split && (single || it.beside);
        h += '<div class="tracks' + (two ? " two" : "") + (it.beside ? " beside" : "") + '" ' + (two ? 'style="display:grid;grid-template-columns:1fr 1fr;align-items:start"' : "") + ">" + it.tracks.map(function (tr) {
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

  // ---------- radial circle (fan) view: one person per wedge ----------
  // Pedigree slots. Each node: parents [father, mother]; onlyF / onlyM: the one known parent.
  function P(id, br, yi, en, o) { var x = { id: id, br: br, yi: yi, en: en }; if (o) for (var k in o) x[k] = o[k]; return x; }
  var PED = {
    hollender: P("matisyahu-hollender", "hollender", "ר' מתתיהו דוב", "R' Matisyahu Dov", { parents: [
      P("yaakov-zalman-hollender", "hollender", "ר' יעקב זלמן", "R' Yaakov Zalman", { parents: [
        P("getzil-hollender", "hollender", "ר' געציל האללענדער", "R' Getzil Hollender", { parents: [
          P("yisrael-moshe-hollender", "hollender", "ר' ישראל משה", "R' Yisrael Moshe", { onlyF: P("h_yz0", "hollender", "ר' יעקב זלמן (ראחאוו)", "R' Yaakov Zalman (Rahov)") }),
          P("yisrael-moshe-hollender", "hollender", "אלטא גאלדא", "Alta Golda", { onlyF: P("h_yz0", "hollender", "ר' אברהם משה", "R' Avraham Moshe") })
        ] }),
        P("sarah-hollender", "hollender", "שרה (פרידמאן)", "Sarah (Friedman)", { parents: [
          P("h4", "hollender", "ר' מרדכי פרידמאן", "R' Mordechai Friedman"),
          P("h4", "hollender", "גיטל (לאקס)", "Gittel (Laks)", { onlyF: P("h5", "hollender", "★ ר' אברהם דוד לאקס", "★ R' Avraham David Laks", { tz: true, kids: [
            P("h5b", "hollender", "ר' מרדכי צבי לאקס", "R' Mordechai Tzvi Laks"),
            P("h6", "hollender", "ר' ישראל דוב לאקס", "R' Yisrael Dov Laks"),
            P("h6b", "hollender", "★ ר' אברהם דוד וואהרמאן", "★ R' Avraham David Wahrmann", { tz: true }),
            P("h6c", "hollender", "★ ר' ישראל ליב וואהרמאן", "★ R' Yisrael Leib Wahrmann", { tz: true }),
            P("h7", "hollender", "★ בוטשאטשער רב", "★ Buczacz Rav", { tz: true, gold: true })
          ] }) })
        ] })
      ] }),
      P("yaakov-zalman-hollender", "hollender", "פרומעט (ווייס)", "Frimet (Weiss)")
    ] }),
    zafir: P("chana-faiga-hollender", "zafir", "חנה פייגא", "Chana Faiga", { parents: [
      P("dovid-dov-zafir", "zafir", "ר' דוד דוב", "R' Dovid Dov", { parents: [
        P("chaim-zafir", "zafir", "ר' חיים זאפיר", "R' Chaim Zafir", { parents: [
          P("z4a", "zafir", "ר' אפרים צבי זאפיר", "R' Ephraim Tzvi Zafir"),
          P("z4a", "zafir", "העניא", "Henya")
        ] }),
        P("chaim-zafir", "zafir", "חיה שרה", "Chaya Sarah", { parents: [
          P("z4b", "zafir", "ר' אליעזר זאב", "R' Eliezer Zev"),
          P("z4b", "zafir", "חנה פייגא", "Chana Feiga")
        ] })
      ] }),
      P("dovid-dov-zafir", "zafir", "רבקה (איימער)", "Rivkah (Eimer)", { parents: [
        P("yehoshua-esther-eimer", "zafir", "ר' יהושע איימער", "R' Yehoshua Eimer", { parents: [
          P("z5a", "zafir", "ר' צבי איימער הי\"ד", "R' Tzvi Eimer", { onlyF: P("z6a", "zafir", "ר' נפתלי איימער", "R' Naftali Eimer") }),
          P("z5a", "zafir", "פייגא הי\"ד", "Feiga", { onlyF: P("z6a", "zafir", "ר' יצחק אייזיק", "R' Yitzchak Isaac") })
        ] }),
        P("yehoshua-esther-eimer", "zafir", "אסתר יענטא", "Esther Yenta", { parents: [
          P("z5b", "zafir", "ר' אברהם צבי הי\"ד", "R' Avraham Tzvi", { onlyF: P("z6b", "zafir", "ר' ישראל משה", "R' Yisrael Moshe") }),
          P("z5b", "zafir", "רבקה הי\"ד", "Rivkah", { onlyF: P("z6b", "zafir", "ר' זאב דוב", "R' Zev Dov") })
        ] })
      ] })
    ] }),
    eisdorfer: P("moshe-dov-eisdorfer", "eisdorfer", "ר' משה דוב", "R' Moshe Dov", { parents: [
      P("avraham-yitzchak-eisdorfer", "eisdorfer", "ר' אברהם יצחק", "R' Avraham Yitzchak", { parents: [
        P("dov-eisdorfer", "eisdorfer", "ר' דוב אייזדארפער הי\"ד", "R' Dov Eisdorfer", { onlyF: P("e_ap", "eisdorfer", "★ ר' אברהם פנחס", "★ R' Avraham Pinchas", { tz: true, onlyF:
          P("e_km", "eisdorfer", "ר' קלונימוס מאיר", "R' Kalonymus Meir", { kids: [
            P("e_km", "eisdorfer", "ר' אליהו צבי", "R' Eliyahu Tzvi"),
            P("e_km", "eisdorfer", "ר' נתן אברהם", "R' Nosson Avraham")
          ] }) }) }),
        P("rachel-eisdorfer", "eisdorfer", "רחל (לעבאוויטש)", "Rachel (Lebovits)", { parents: [
          P("e4", "eisdorfer", "ר' יצחק לעבאוויטש", "R' Yitzchak Lebovits"),
          P("e4", "eisdorfer", "לאה (לאקס)", "Leah (Laks)", { onlyF: P("e5", "eisdorfer", "ר' משה לאקס", "R' Moshe Laks", { onlyF:
            P("e6", "eisdorfer", "ר' ישראל דוב לאקס", "R' Yisrael Dov Laks", { kids: [
              P("e6b", "eisdorfer", "★ ר' אברהם דוד וואהרמאן", "★ R' Avraham David Wahrmann", { tz: true }),
              P("e7", "eisdorfer", "★ בוטשאטשער רב", "★ Buczacz Rav", { tz: true, gold: true })
            ] }) }) })
        ] })
      ] }),
      P("w1", "eisdorfer", "יכט (וועבער)", "Yachet (Weber)", { parents: [
        P("w2", "eisdorfer", "★ ר' אברהם יודא וועבער", "★ R' Avraham Yuda Weber", { tz: true, onlyF: P("w_ys", "eisdorfer", "ר' ישראל וועבער", "R' Yisrael Weber", { kids: [
          P("w_yos", "eisdorfer", "ר' יוסף וועבער", "R' Yosef Weber"),
          P("w_yos", "eisdorfer", "ר' שמואל וועבער", "R' Shmuel Weber"),
          P("w_yos", "eisdorfer", "ר' אפרים וועבער", "R' Ephraim Weber")
        ] }) }),
        P("w2", "eisdorfer", "רחל (טעללער)", "Ruchel (Teller)", { onlyF: P("w_ymt", "eisdorfer", "ר' יחזקאל טעללער", "R' Yechezkel Teller", { kids: [
          P("w_tel2", "eisdorfer", "ר' יודא דוב טעללער", "R' Yuda Dov Teller"),
          P("w_tel2", "eisdorfer", "ר' יצחק אהרן", "R' Yitzchak Aharon"),
          P("w_sc", "eisdorfer", "★ סמיכת חכמים", "★ Semichas Chachamim", { tz: true, gold: true }),
          P("w_mah", "eisdorfer", "★ מהר\"ל מפראג", "★ Maharal of Prague", { tz: true, gold: true })
        ] }) })
      ] })
    ] }),
    breuer: P("esther-perl-eisdorfer", "breuer", "אסתר פערל", "Esther Perl", { parents: [
      P("shlomo-zev-breuer", "breuer", "ר' שלמה זאב", "R' Shlomo Zev", { parents: [
        P("b3", "breuer", "ר' משה ברייער", "R' Moshe Breuer", { onlyF: P("b4a", "breuer", "ר' חיים אריה ברייער", "R' Chaim Aryeh Breuer") }),
        P("b3", "breuer", "ברכה איידל", "Bracha Eidel", { onlyF: P("b4b", "breuer", "ר' ראובן אליעזר ליפמאן", "R' Reuven E. Lipman", { kids: [
          P("b5", "breuer", "★ ישמח משה", "★ Yismach Moshe", { tz: true, gold: true }),
          P("b5", "breuer", "★ בני יששכר", "★ Bnei Yissaschar", { tz: true, gold: true })
        ] }) })
      ] }),
      P("shlomo-zev-breuer", "breuer", "פריידא (וואלדמאן)", "Freida (Waldman)")
    ] })
  };

  function polar(r, deg) {
    var rad = (deg - 90) * Math.PI / 180;
    return [r * Math.cos(rad), r * Math.sin(rad)];
  }
  function arcPath(r0, r1, a0, a1) {
    var p0 = polar(r1, a0), p1 = polar(r1, a1), p2 = polar(r0, a1), p3 = polar(r0, a0);
    var large = (a1 - a0) > 180 ? 1 : 0;
    return "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) +
      " A" + r1 + " " + r1 + " 0 " + large + " 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) +
      " L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1) +
      " A" + r0 + " " + r0 + " 0 " + large + " 0 " + p3[0].toFixed(1) + " " + p3[1].toFixed(1) + " Z";
  }
  // rings: [r0, r1]
  var FAN_RADII = [[66, 124], [126, 192], [194, 262], [264, 332], [334, 404], [406, 462], [464, 520], [522, 578], [580, 636], [638, 694], [696, 752]];
  function buildFanWedges() {
    var out = [];
    function add(node, ring, a0, a1) {
      out.push({ node: node, ring: ring, a0: a0, a1: a1 });
      var next = ring + 1;
      if (node.kids && node.kids.length) {
        // a straight line of earlier generations: one band per generation, full width of this line
        var groups = node.kids.map(function (k) { return [k]; });
        groups.forEach(function (g, gi) {
          var rr = next + gi, w = (a1 - a0) / g.length;
          g.forEach(function (k, j) { out.push({ node: k, ring: rr, a0: a0 + j * w, a1: a0 + (j + 1) * w }); });
        });
        return;
      }
      if (next >= FAN_RADII.length) return;
      var mid = (a0 + a1) / 2;
      if (node.parents) {
        add(node.parents[0], next, a0, mid);
        add(node.parents[1], next, mid, a1);
      } else if (node.onlyF) {
        add(node.onlyF, next, a0, mid);
        out.push({ empty: true, br: node.br, ring: next, a0: mid, a1: a1 });
      } else if (node.onlyM) {
        out.push({ empty: true, br: node.br, ring: next, a0: a0, a1: mid });
        add(node.onlyM, next, mid, a1);
      }
    }
    add(P("sib-shia", "hollender", "יושע", "Shia", { parents: [PED.hollender, PED.zafir] }), 0, -90, 90);
    add(P("sib-yides", "eisdorfer", "יודת", "Yides", { parents: [PED.eisdorfer, PED.breuer] }), 0, 90, 270);
    // ring 1 branches: Shia's wedge is hollender color? keep parents colored by their side
    return out;
  }
  function fanTextWidth(s, fs) {
    var w = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i), ch = s[i];
      if (/[\u0590-\u05FF]/.test(ch)) w += /[\u05B0-\u05C7]/.test(ch) ? 0 : (/[ויזןןגי]/.test(ch) ? 0.36 : 0.58);
      else if (ch === " ") w += 0.3;
      else if (/[iljtfrI.,'"!]/.test(ch)) w += 0.34;
      else if (/[mwMW]/.test(ch)) w += 0.85;
      else if (/[A-Z]/.test(ch)) w += 0.7;
      else if (/[★"()]/.test(ch)) w += 0.5;
      else w += 0.56;
    }
    return w * fs * 1.04;
  }
  function fanSplit(label) {
    var words = label.split(" "), best = null;
    for (var i = 1; i < words.length; i++) {
      var a = words.slice(0, i).join(" "), b = words.slice(i).join(" ");
      var m = Math.max(a.length, b.length);
      if (!best || m < best.m) best = { m: m, lines: [a, b] };
    }
    return best ? best.lines : [label];
  }
  function fanFitLabel(label, span, r0, r1) {
    var depth = r1 - r0, midR = (r0 + r1) / 2;
    var arcLen = span * Math.PI / 180 * midR;
    var innerArc = span * Math.PI / 180 * (r0 + 6);
    var cands = [];
    // tangential (curved along the ring)
    [false, true].forEach(function (two) {
      var lines = two ? fanSplit(label) : [label];
      if (two && lines.length < 2) return;
      var maxFs = two ? Math.min(13, (depth - 8) / 2.5) : Math.min(15, depth * 0.42);
      var fs = maxFs;
      while (fs > 6.2) {
        var ok = lines.every(function (l) { return fanTextWidth(l, fs) <= arcLen - 7; });
        if (two && lines.some(function (l) { return fanTextWidth(l, fs) > span * Math.PI / 180 * (r0 + 5) - 5; })) ok = false;
        if (ok) break;
        fs -= 0.25;
      }
      if (fs > 6.2) cands.push({ mode: "tan", lines: lines, fs: fs, score: fs + (two ? -0.3 : 0) });
    });
    // radial (along the radius)
    [false, true].forEach(function (two) {
      var lines = two ? fanSplit(label) : [label];
      if (two && lines.length < 2) return;
      var fs = Math.min(13, (innerArc - 4) / (two ? 2.35 : 1.2));
      fs = Math.min(fs, 13);
      while (fs > 6.2) {
        if (lines.every(function (l) { return fanTextWidth(l, fs) <= depth - 9; })) break;
        fs -= 0.25;
      }
      if (fs > 6.2) cands.push({ mode: "rad", lines: lines, fs: fs, score: fs - 0.4 });
    });
    if (!cands.length) {
      // last resort: smallest radial font, clipped by the wedge clipPath
      return { mode: "rad", lines: [label], fs: 6.2 };
    }
    cands.sort(function (a, b) { return b.score - a.score; });
    return cands[0];
  }
  // Measure real rendered text widths (canvas, with the page fonts) and fit each label inside its wedge.
  var fanMeasureCtx = null, fanWidthCache = {};
  function fanRealWidth(str, fs) {
    if (!fanMeasureCtx) fanMeasureCtx = document.createElement("canvas").getContext("2d");
    var key = str + "|" + fs.toFixed(2);
    if (fanWidthCache[key] != null) return fanWidthCache[key];
    var fam = getComputedStyle(document.body).getPropertyValue("--sans") || "Assistant, sans-serif";
    fanMeasureCtx.font = "600 " + fs.toFixed(2) + "px " + fam;
    var wpx = fanMeasureCtx.measureText(str).width;
    fanWidthCache[key] = wpx;
    return wpx;
  }
  function fanFit(label, span, r0, r1, ring) {
    var depth = r1 - r0, midR = (r0 + r1) / 2, rad = span * Math.PI / 180;
    var pad = 6, accent = ring >= 1 ? 4 : 0;
    var cands = [];
    function linesOf(two) { return two ? fanSplit(label) : [label]; }
    [false, true].forEach(function (two) {
      var lines = linesOf(two);
      if (two && lines.length < 2) return;
      // tangential: line i sits at its own radius; check against that arc's length
      var maxFs = two ? Math.min(14, (depth - accent - 6) / 2.45) : Math.min(16, (depth - accent) * 0.42);
      for (var fs = maxFs; fs > 5.5; fs -= 0.25) {
        var lh = fs * 1.14, ok = true;
        for (var li = 0; li < lines.length; li++) {
          var off = Math.abs(li - (lines.length - 1) / 2) * lh;
          var rr = midR - off - lh * 0.0;
          var avail = rad * (rr - fs * 0.55) - pad;
          if (fanRealWidth(lines[li], fs) > avail) { ok = false; break; }
        }
        if (ok && two && (lines.length * lh + accent) > depth - 4) ok = false;
        if (ok) { cands.push({ mode: "tan", lines: lines, fs: fs, score: fs + (two ? -0.2 : 0) }); break; }
      }
      // radial: text runs along the radius, lines stacked across the arc
      var innerArc = rad * (r0 + accent + 3);
      for (var fs2 = 14; fs2 > 5.5; fs2 -= 0.25) {
        var need = two ? fs2 * 2.3 : fs2 * 1.15;
        if (need > innerArc - 3) continue;
        if (lines.every(function (l) { return fanRealWidth(l, fs2) <= depth - accent - 9; })) { cands.push({ mode: "rad", lines: lines, fs: fs2, score: fs2 - 0.6 }); break; }
      }
    });
    if (!cands.length) return { mode: "rad", lines: [label], fs: 5.5 };
    cands.sort(function (a, b) { return b.score - a.score; });
    return cands[0];
  }
  var fanClipSeq = 0;
  // After drawing: measure each label for real and shrink it until it sits fully inside its wedge.
  function fanLabelInside(g, path) {
    var pm = path.getCTM();
    var svg = path.ownerSVGElement;
    var ok = true;
    g.querySelectorAll("text").forEach(function (tx) {
      if (!ok) return;
      var m = tx.getCTM();
      var fs = parseFloat(tx.getAttribute("font-size")) || 10;
      var pts = [];
      var tp = tx.querySelector("textPath");
      if (tp) {
        var pathEl = svg.querySelector("#" + (tp.getAttribute("href") || "").slice(1));
        if (!pathEl) return;
        var L = tp.getComputedTextLength(), total = pathEl.getTotalLength(), c = total / 2;
        var n = 10;
        for (var i = 0; i <= n; i++) {
          var p = pathEl.getPointAtLength(Math.max(0, Math.min(total, c - L / 2 + L * i / n)));
          var q1 = pathEl.getPointAtLength(Math.max(0, Math.min(total, c - L / 2 + L * i / n - 0.5)));
          var q2 = pathEl.getPointAtLength(Math.max(0, Math.min(total, c - L / 2 + L * i / n + 0.5)));
          var dx = q2.x - q1.x, dy = q2.y - q1.y, dl = Math.hypot(dx, dy) || 1;
          var nx = -dy / dl, ny = dx / dl;
          [-0.5, 0.42].forEach(function (o) { pts.push([p.x + nx * o * fs, p.y + ny * o * fs]); });
        }
        var tm = tp.getCTM();
        m = tm;
      } else {
        var bb = tx.getBBox();
        for (var k = 0; k <= 10; k++) {
          var fx = k / 10;
          [-0.02, 0.5, 1.02].forEach(function (fy) { pts.push([bb.x + fx * bb.width, bb.y + fy * bb.height]); });
        }
        pts.push([bb.x, bb.y - bb.height * 0.02], [bb.x + bb.width, bb.y + bb.height * 1.02]);
      }
      for (var j = 0; j < pts.length; j++) {
        var sp = svg.createSVGPoint(); sp.x = pts[j][0]; sp.y = pts[j][1];
        var lp = sp.matrixTransform(m).matrixTransform(pm.inverse());
        if (!path.isPointInFill(lp)) { ok = false; break; }
      }
    });
    return ok;
  }
  function fanFitPass() {
    var svg = document.getElementById("fanSvg");
    if (!svg) return;
    svg.querySelectorAll(".fan-wedge[data-fan-open]").forEach(function (g) {
      var path = g.querySelector("path");
      if (!path || !path.isPointInFill) return;
      var guard = 0;
      while (guard++ < 24 && !fanLabelInside(g, path)) {
        var texts = g.querySelectorAll("text");
        var fs = parseFloat(texts[0].getAttribute("font-size")) || 10;
        if (fs <= 4.5) break;
        var nf = fs - 0.4;
        texts.forEach(function (tx) { tx.setAttribute("font-size", nf.toFixed(2)); });
        // keep two radial/tangential lines spaced for the new size
        if (texts.length === 2 && !texts[0].querySelector("textPath")) {
          texts[0].setAttribute("y", (-nf * 0.56).toFixed(2));
          texts[1].setAttribute("y", (nf * 0.56).toFixed(2));
        }
      }
    });
  }
  function renderFan() {
    var wedges = buildFanWedges();
    var clips = "";
    var svg = '<g id="fanGroup" transform="translate(' + state.fanX.toFixed(1) + ' ' + state.fanY.toFixed(1) + ') scale(' + state.fanZoom.toFixed(2) + ')">';
    wedges.forEach(function (w) {
      var ring = FAN_RADII[w.ring], r0 = ring[0], r1 = ring[1];
      var gap = Math.min(0.5, (w.a1 - w.a0) * 0.04);
      var d = arcPath(r0, r1, w.a0 + gap, w.a1 - gap);
      var dim = "";
      if (w.empty) {
        svg += '<path class="fan-empty" d="' + d + '" fill="#FBF8F2" stroke="#E3D9C8" stroke-width="0.8" stroke-dasharray="3 3"/>';
        return;
      }
      var it = w.node;
      dim = state.branch !== "all" && state.branch !== it.br ? " fan-dim" : "";
      var fill = it.gold ? "#FBF3DE" : (w.ring % 2 === 0 ? "#FFFDF9" : "#F8F3E8");
      var stroke = it.gold ? "#C2962E" : COLORS[it.br];
      var cid = "fc" + (fanClipSeq++);
      clips += '<clipPath id="' + cid + '"><path d="' + arcPath(r0 + 0.6, r1 - 0.6, w.a0 + gap + 0.15, w.a1 - gap - 0.15) + '"/></clipPath>';
      var label = yi() ? it.yi : it.en;
      var span = w.a1 - w.a0;
      var fit = fanFit(label, span, r0, r1, w.ring);
      var midA = (w.a0 + w.a1) / 2;
      svg += '<g class="fan-wedge' + (it.gold ? " fan-gold" : "") + dim + '" data-fan-open="' + esc(it.id) + '" role="button" tabindex="0" aria-label="' + esc(label) + '">';
      svg += '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (it.gold ? "1.8" : "1.1") + '" stroke-opacity="' + (it.gold ? "0.85" : "0.42") + '"/>';
      if (!it.gold && w.ring >= 1) {
        svg += '<path d="' + arcPath(r0, r0 + 4, w.a0 + gap + 0.2, w.a1 - gap - 0.2) + '" fill="' + COLORS[it.br] + '" fill-opacity="0.72" pointer-events="none"/>';
      }
      svg += '<g clip-path="url(#' + cid + ')">';
      var n = fit.lines.length, lh = fit.fs * 1.12;
      if (fit.mode === "tan") {
        var nA = ((midA % 360) + 360) % 360;
        var flip = nA > 90 && nA < 270;
        for (var li = 0; li < n; li++) {
          var off = (li - (n - 1) / 2) * lh;
          var rr = flip ? (r0 + r1) / 2 - off + (w.ring >= 1 ? 1.5 : 0) : (r0 + r1) / 2 + off + (w.ring >= 1 ? 1.5 : 0);
          var s0 = polar(rr, w.a0), s1 = polar(rr, w.a1);
          var large = span > 180 ? 1 : 0;
          var pid = cid + "p" + li;
          var pd = flip
            ? "M" + s1[0].toFixed(2) + " " + s1[1].toFixed(2) + " A" + rr.toFixed(2) + " " + rr.toFixed(2) + " 0 " + large + " 0 " + s0[0].toFixed(2) + " " + s0[1].toFixed(2)
            : "M" + s0[0].toFixed(2) + " " + s0[1].toFixed(2) + " A" + rr.toFixed(2) + " " + rr.toFixed(2) + " 0 " + large + " 1 " + s1[0].toFixed(2) + " " + s1[1].toFixed(2);
          svg += '<defs><path id="' + pid + '" d="' + pd + '"/></defs>';
          svg += '<text class="fan-txt' + (it.gold ? " fan-txt-gold" : "") + '" font-size="' + fit.fs.toFixed(2) + '" text-anchor="middle" dominant-baseline="central"><textPath href="#' + pid + '" startOffset="50%">' + esc(fit.lines[li]) + '</textPath></text>';
        }
      } else {
        var pos = polar((r0 + r1) / 2 + (w.ring >= 1 ? 1.5 : 0), midA);
        var rot = midA - 90;
        rot = ((rot % 360) + 360) % 360;
        if (rot > 90 && rot < 270) rot -= 180;
        for (var lj = 0; lj < n; lj++) {
          var o2 = (lj - (n - 1) / 2) * lh;
          svg += '<text class="fan-txt' + (it.gold ? " fan-txt-gold" : "") + '" x="0" y="' + o2.toFixed(2) + '" font-size="' + fit.fs.toFixed(2) + '" text-anchor="middle" dominant-baseline="central" transform="translate(' + pos[0].toFixed(2) + ' ' + pos[1].toFixed(2) + ') rotate(' + rot.toFixed(2) + ')">' + esc(fit.lines[lj]) + '</text>';
        }
      }
      svg += '</g></g>';
    });
    // branch names outside the rings
    var qLabels = [
      { br: "hollender", a: -45, yi: "האללענדער", en: "Hollender" },
      { br: "zafir", a: 45, yi: "זאפיר", en: "Zafir" },
      { br: "eisdorfer", a: 135, yi: "אייזדארפער", en: "Eisdorfer" },
      { br: "breuer", a: 225, yi: "ברייער", en: "Breuer" }
    ];
    qLabels.forEach(function (q) {
      var pt = polar(778, q.a);
      var dim = state.branch !== "all" && state.branch !== q.br ? " fan-dim" : "";
      svg += '<text class="fan-qlabel' + dim + '" x="' + pt[0].toFixed(1) + '" y="' + pt[1].toFixed(1) + '" fill="' + COLORS[q.br] + '" text-anchor="middle" dominant-baseline="middle">' + esc(yi() ? q.yi : q.en) + '</text>';
    });
    // Center medallion: Avrum Yitzchok (left) & Shloma Zev (right)
    clips += '<clipPath id="fcCenterL"><path d="M0 -62 A62 62 0 0 0 0 62 Z"/></clipPath><clipPath id="fcCenterR"><path d="M0 -62 A62 62 0 0 1 0 62 Z"/></clipPath>';
    svg += '<g class="fan-center">';
    svg += '<g class="fan-wedge" data-fan-open="avrum-yitzchok" role="button" tabindex="0" aria-label="' + esc(yi() ? "אברהם יצחק" : "Avrum Yitzchok") + '"><path d="M0 -62 A62 62 0 0 0 0 62 Z" fill="#FFF8EB" stroke="#9A6B16" stroke-width="2"/><g clip-path="url(#fcCenterL)"><text class="fan-center-txt" x="-30" y="-4" text-anchor="middle">' + (yi() ? "אברהם" : "Avrum") + '</text><text class="fan-center-txt" x="-30" y="13" text-anchor="middle">' + (yi() ? "יצחק" : "Yitzchok") + '</text></g></g>';
    svg += '<g class="fan-wedge" data-fan-open="zev" role="button" tabindex="0" aria-label="' + esc(yi() ? "שלמה זאב" : "Shloma Zev") + '"><path d="M0 -62 A62 62 0 0 1 0 62 Z" fill="#FFF8EB" stroke="#9A6B16" stroke-width="2"/><g clip-path="url(#fcCenterR)"><text class="fan-center-txt" x="30" y="-4" text-anchor="middle">' + (yi() ? "שלמה" : "Shloma") + '</text><text class="fan-center-txt" x="30" y="13" text-anchor="middle">' + (yi() ? "זאב" : "Zev") + '</text></g></g>';
    svg += '</g></g>';
    fanClipSeq = 0;
    var resetLbl = yi() ? "צוריקשטעלן" : "Reset";
    return '<div class="fan-wrap">' +
      '<div class="fan-bar noprint">' +
        '<span class="fan-hint">' + (yi() ? "דריקט אויף יעדן נאמען צו עפענען · שלעפט צו רירן" : "Tap any name to open · Drag to move when zoomed") + '</span>' +
        '<div class="fan-ctrls" dir="ltr">' +
          '<button type="button" class="fbtn" data-fanzoom="out" aria-label="' + (yi() ? "פארקלענערן" : "Zoom out") + '">−</button>' +
          '<button type="button" class="fbtn fbtn-reset" data-fanzoom="reset" aria-label="' + resetLbl + '" title="' + resetLbl + '"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4.5v4.6h4.6"/></svg></button>' +
          '<button type="button" class="fbtn" data-fanzoom="in" aria-label="' + (yi() ? "פארגרעסערן" : "Zoom in") + '">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="fan-stage" id="fanStage"><svg id="fanSvg" class="fan-svg" viewBox="-800 -800 1600 1600" role="img" aria-label="' + esc(yi() ? "משפחה יוחס רינג" : "Family lineage circle") + '"><defs>' + clips + '</defs>' + svg + '</svg></div>' +
      '<div class="fan-legend">' +
        '<span class="fleg"><i style="background:' + COLORS.hollender + '"></i>' + (yi() ? "האללענדער" : "Hollender") + '</span>' +
        '<span class="fleg"><i style="background:' + COLORS.zafir + '"></i>' + (yi() ? "זאפיר" : "Zafir") + '</span>' +
        '<span class="fleg"><i style="background:' + COLORS.eisdorfer + '"></i>' + (yi() ? "אייזדארפער" : "Eisdorfer") + '</span>' +
        '<span class="fleg"><i style="background:' + COLORS.breuer + '"></i>' + (yi() ? "ברייער" : "Breuer") + '</span>' +
        '<span class="fleg"><i style="background:#C2962E"></i>' + (yi() ? "★ צדיקים" : "★ Tzadikim") + '</span>' +
      '</div></div>';
  }

  function updateFanTransform() {
    var g = document.getElementById("fanGroup");
    if (g) g.setAttribute("transform", "translate(" + state.fanX.toFixed(1) + " " + state.fanY.toFixed(1) + ") scale(" + state.fanZoom.toFixed(2) + ")");
  }
  var fanDragged = false;
  function initFanPan() {
    var stage = document.getElementById("fanStage");
    if (!stage) return;
    var down = false, sx = 0, sy = 0, ox = 0, oy = 0;
    function pt(e) { return e.touches ? e.touches[0] : e; }
    stage.addEventListener("pointerdown", function (e) {
      if (state.fanZoom <= 1.01) return;
      down = true; fanDragged = false; sx = e.clientX; sy = e.clientY; ox = state.fanX; oy = state.fanY;
      stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) fanDragged = true;
      var r = stage.getBoundingClientRect();
      var scale = 1050 / Math.max(200, r.width);
      var lim = 420 * (state.fanZoom - 1);
      state.fanX = Math.max(-lim, Math.min(lim, ox + dx * scale));
      state.fanY = Math.max(-lim, Math.min(lim, oy + dy * scale));
      updateFanTransform();
    });
    function up() { down = false; setTimeout(function () { fanDragged = false; }, 30); }
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
  }


  // ---------- ASS25: mobile Tree view = desktop 4-branch board inside a pan and zoom stage ----------
  function tpzMobile() { return state.view !== "fan" && window.innerWidth <= 767; }
  var tpz = { s: 1, x: 0, y: 0, fit: 1, key: null, bw: 1252, bh: 0, sw: 0, sh: 0 };
  var TPZ_BW = 1252;
  var tpzSuppressClick = false;
  function tpzBar() {
    var resetLbl = yi() ? "צוריקשטעלן" : "Reset";
    return '<div class="tpz-bar noprint">' +
      '<span class="tpz-hint">' + (yi() ? "שלעפט צו רוקן · צוויי פינגער צו פארגרעסערן" : "Drag to move · Pinch to zoom") + "</span>" +
      '<div class="fan-ctrls" dir="ltr">' +
        '<button type="button" class="fbtn" data-tpz="out" aria-label="' + (yi() ? "פארקלענערן" : "Zoom out") + '">−</button>' +
        '<button type="button" class="fbtn fbtn-reset" data-tpz="reset" aria-label="' + resetLbl + '" title="' + resetLbl + '"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4.5v4.6h4.6"/></svg></button>' +
        '<button type="button" class="fbtn" data-tpz="in" aria-label="' + (yi() ? "פארגרעסערן" : "Zoom in") + '">+</button>' +
      "</div></div>";
  }
  function tpzEls() { return { stage: document.getElementById("tpzStage"), board: document.querySelector("#tpzStage > .treebody") }; }
  function tpzMeasure() {
    var e = tpzEls(); if (!e.stage || !e.board) return false;
    tpz.sw = e.stage.clientWidth; tpz.sh = e.stage.clientHeight;
    tpz.bw = e.board.offsetWidth || TPZ_BW; tpz.bh = e.board.offsetHeight;
    return true;
  }
  // Horizontal span (in board px) that should fit the stage: whole board, or the selected single branch
  function tpzFocusSpan() {
    var e = tpzEls();
    if (state.branch === "all") return { x0: 0, x1: tpz.bw };
    var col = e.board.querySelector(":scope > .col > .col");
    if (!col) return { x0: 0, x1: tpz.bw };
    var br = e.board.getBoundingClientRect(), cr = col.getBoundingClientRect();
    var x0 = (cr.left - br.left) / tpz.s, x1 = x0 + cr.width / tpz.s;
    return { x0: x0, x1: x1 };
  }
  function tpzClamp() {
    var cw = tpz.bw * tpz.s, ch = tpz.bh * tpz.s, pad = 0;
    if (cw <= tpz.sw) tpz.x = (tpz.sw - cw) / 2;
    else tpz.x = Math.min(pad, Math.max(tpz.sw - cw - pad, tpz.x));
    if (ch <= tpz.sh) tpz.y = Math.max(0, Math.min(tpz.y, tpz.sh - ch));
    else tpz.y = Math.min(0, Math.max(tpz.sh - ch, tpz.y));
    if (ch <= tpz.sh) tpz.y = 0;
  }
  function tpzApply(animate) {
    var e = tpzEls(); if (!e.board) return;
    e.board.classList.toggle("tpz-anim", !!animate);
    e.board.style.transform = "translate(" + tpz.x.toFixed(1) + "px," + tpz.y.toFixed(1) + "px) scale(" + tpz.s.toFixed(4) + ")";
  }
  function tpzFit(animate) {
    if (!tpzMeasure()) return;
    var span = tpzFocusSpan();
    var w = Math.max(40, span.x1 - span.x0);
    var s = Math.min(1, (tpz.sw - 8) / w);
    tpz.fit = s; tpz.s = s;
    tpz.x = tpz.sw / 2 - ((span.x0 + span.x1) / 2) * s;
    tpz.y = 0;
    tpzClamp(); tpzApply(animate);
  }
  function tpzZoomBy(factor, cx, cy, animate) {
    if (!tpzMeasure()) return;
    var ns = Math.max(tpz.fit * 0.9, Math.min(2.2, tpz.s * factor));
    if (cx == null) { cx = tpz.sw / 2; cy = tpz.sh / 2; }
    var bx = (cx - tpz.x) / tpz.s, by = (cy - tpz.y) / tpz.s;
    tpz.s = ns; tpz.x = cx - bx * ns; tpz.y = cy - by * ns;
    tpzClamp(); tpzApply(animate);
  }
  function tpzReveal(card) {
    var e = tpzEls(); if (!e.stage || !e.board || !card) return;
    if (!tpzMeasure()) return;
    var br = e.board.getBoundingClientRect(), cr = card.getBoundingClientRect();
    var bx = (cr.left - br.left + cr.width / 2) / tpz.s, by = (cr.top - br.top + cr.height / 2) / tpz.s;
    var ns = Math.max(tpz.s, Math.min(1, Math.max(tpz.fit, 0.8)));
    tpz.s = ns;
    tpz.x = tpz.sw / 2 - bx * ns;
    tpz.y = tpz.sh / 2 - by * ns;
    tpzClamp(); tpzApply(true);
    try { e.stage.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (er) {}
  }
  function initTpz() {
    var e = tpzEls(); if (!e.stage || !e.board) return;
    var stage = e.stage;
    var key = state.branch + "|" + state.lang + "|" + Math.round(window.innerWidth);
    tpzMeasure();
    if (tpz.key !== key) { tpz.key = key; tpzFit(false); }
    else { tpz.s = Math.max(tpz.fit * 0.9, tpz.s); tpzClamp(); tpzApply(false); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () {
      if (!tpzMeasure()) return;
      var span = tpzFocusSpan(); var f = Math.min(1, (tpz.sw - 8) / Math.max(40, span.x1 - span.x0));
      if (Math.abs(f - tpz.fit) > 0.002) { var wasFit = Math.abs(tpz.s - tpz.fit) < 0.002; tpz.fit = f; if (wasFit) { tpzFit(false); return; } }
      tpzClamp(); tpzApply(false);
    });

    var pts = {}, moved = false, pinch = null, start = null, multi = false;
    function ids() { return Object.keys(pts); }
    function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
    stage.addEventListener("pointerdown", function (e2) {
      if (e2.pointerType === "mouse" && e2.button !== 0) return;
      pts[e2.pointerId] = { x: e2.clientX, y: e2.clientY };
      var k = ids();
      if (k.length === 1) {
        moved = false; multi = false; start = { x: e2.clientX, y: e2.clientY, ox: tpz.x, oy: tpz.y };
      } else if (k.length === 2) {
        multi = true; moved = true;
        var a = pts[k[0]], b = pts[k[1]];
        var r = stage.getBoundingClientRect();
        pinch = { d: dist(a, b), s: tpz.s, mx: (a.x + b.x) / 2 - r.left, my: (a.y + b.y) / 2 - r.top, x: tpz.x, y: tpz.y };
      }
    });
    stage.addEventListener("pointermove", function (e2) {
      if (!(e2.pointerId in pts)) return;
      pts[e2.pointerId] = { x: e2.clientX, y: e2.clientY };
      var k = ids();
      if (k.length >= 2 && pinch) {
        var a = pts[k[0]], b = pts[k[1]];
        var r = stage.getBoundingClientRect();
        var mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
        var ns = Math.max(tpz.fit * 0.9, Math.min(2.2, pinch.s * dist(a, b) / Math.max(1, pinch.d)));
        var bx = (pinch.mx - pinch.x) / pinch.s, by = (pinch.my - pinch.y) / pinch.s;
        tpz.s = ns; tpz.x = mx - bx * ns; tpz.y = my - by * ns;
        tpzClamp(); tpzApply(false);
        return;
      }
      if (k.length === 1 && start && !multi) {
        var dx = e2.clientX - start.x, dy = e2.clientY - start.y;
        if (!moved && Math.hypot(dx, dy) < 8) return;
        if (!moved) { moved = true; try { stage.setPointerCapture(e2.pointerId); } catch (er) {} }
        tpz.x = start.ox + dx; tpz.y = start.oy + dy;
        tpzClamp(); tpzApply(false);
      }
    });
    function end(e2) {
      if (e2 && e2.pointerId in pts) delete pts[e2.pointerId];
      var k = ids();
      if (k.length < 2) pinch = null;
      if (k.length === 1) { var p = pts[k[0]]; start = { x: p.x, y: p.y, ox: tpz.x, oy: tpz.y }; }
      if (k.length === 0) {
        if (moved) { tpzSuppressClick = true; setTimeout(function () { tpzSuppressClick = false; }, 350); }
        start = null; multi = false;
      }
    }
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
    stage.addEventListener("dragstart", function (e2) { e2.preventDefault(); });
    stage.addEventListener("wheel", function (e2) {
      if (!(e2.ctrlKey || e2.metaKey)) return;
      e2.preventDefault();
      var r = stage.getBoundingClientRect();
      tpzZoomBy(e2.deltaY < 0 ? 1.12 : 1 / 1.12, e2.clientX - r.left, e2.clientY - r.top, false);
    }, { passive: false });
  }
  // A drag or pinch must not turn into a tap on a card underneath
  document.addEventListener("click", function (e) {
    if (tpzSuppressClick && e.target.closest && e.target.closest("#tpzStage")) { e.stopPropagation(); e.preventDefault(); tpzSuppressClick = false; }
  }, true);
  var tpzWasMobile = tpzMobile(), tpzRz = null;
  window.addEventListener("resize", function () {
    clearTimeout(tpzRz);
    tpzRz = setTimeout(function () {
      if (state.tab !== "tree") { tpzWasMobile = tpzMobile(); return; }
      var m = tpzMobile();
      if (m !== tpzWasMobile) { tpzWasMobile = m; tpz.key = null; renderTree(); return; }
      if (m && tpzMeasure()) { tpz.key = null; tpz.key = state.branch + "|" + state.lang + "|" + Math.round(window.innerWidth); tpzFit(false); }
    }, 150);
  });

  function renderTree() {
    var h = treeTools();
    var tpzWrap = tpzMobile();
    if (tpzWrap) h += '<div class="tpz" id="tpz">' + tpzBar() + '<div class="tpz-stage" id="tpzStage">';
    if (state.view === "fan") {
      h += '<div class="treebody fan-mode" id="treebody">' + renderFan() + "</div>";
      document.getElementById("tree").innerHTML = printTitle("tree") + h;
      initFanPan();
      fanFitPass();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fanFitPass);
      return;
    }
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
      h += '<div class="col" style="--b:' + COLORS[state.branch] + ";max-width:" + ((state.branch === "eisdorfer" || state.branch === "hollender") ? "680px" : "440px") + '">' + arrow(26) + column(state.branch, true) + "</div>";
    }
    h += "</div></div>";
    if (tpzWrap) h += "</div></div>";
    document.getElementById("tree").innerHTML = printTitle("tree") + h;
    var tb = document.getElementById("treebody"); if (tb) tb.className = "treebody br-" + state.branch + (tpzMobile() ? " tpz-board" : "");
    if (tpzMobile()) initTpz();
  }

  // ---------- map ----------
  var mapObj = null, markers = {}, mapLines = [];
  var MAP_BRANCHES = {
    rahov: ["hollender"], chust: ["eisdorfer"], ungvar: ["eisdorfer"], debrecen: ["eisdorfer"],
    buczacz: ["hollender", "eisdorfer"], pupa: ["eisdorfer"], premishlan: ["hollender"], zlotchov: ["hollender"],
    "bnei-brak": ["zafir"], montreal: ["breuer"], williamsburg: ["eisdorfer"], "boro-park": ["breuer"],
    "kiryas-yoel": ["hollender", "zafir", "eisdorfer", "breuer"], suffern: ["hollender", "zafir", "eisdorfer", "breuer"]
  };
  var MAP_REGION = { rahov: "europe", chust: "europe", ungvar: "europe", debrecen: "europe", buczacz: "europe", pupa: "europe", premishlan: "europe", zlotchov: "europe",
    "bnei-brak": "israel", montreal: "america", williamsburg: "america", "boro-park": "america", "kiryas-yoel": "america", suffern: "america" };
  var MAP_JOURNEY = {
    hollender: ["rahov", "kiryas-yoel", "suffern"],
    zafir: ["bnei-brak", "kiryas-yoel", "suffern"],
    eisdorfer: ["ungvar", "debrecen", "williamsburg", "kiryas-yoel", "suffern"],
    breuer: ["montreal", "boro-park", "kiryas-yoel"]
  };
  var MAP_SHORT = {
    rahov: { yi: "ראחאוו", en: "Rahov" }, chust: { yi: "חוסט", en: "Chust" }, ungvar: { yi: "אונגוואר", en: "Ungvar" },
    debrecen: { yi: "דעברעצין", en: "Debrecen" }, buczacz: { yi: "★ בוטשאטש", en: "★ Buczacz" }, pupa: { yi: "פאפא", en: "Pupa" },
    premishlan: { yi: "★ פרעמישלאן", en: "★ Premishlan" }, zlotchov: { yi: "★ זלאטשאוו", en: "★ Zlotchov" },
    "bnei-brak": { yi: "בני ברק", en: "Bnei Brak" }, montreal: { yi: "מאנטרעאל", en: "Montreal" }, williamsburg: { yi: "וויליאמסבורג", en: "Williamsburg" },
    "boro-park": { yi: "בארא פארק", en: "Boro Park" }, "kiryas-yoel": { yi: "קרית יואל", en: "Kiryas Yoel" }, suffern: { yi: "סאפערן", en: "Suffern" }
  };
  var MAP_LINE = {
    rahov: { yi: "האללענדער היים שטעטל אין מאראמאראש", en: "Hollender hometown in Maramures" },
    chust: { yi: "פון דא קומט באבע רחל (לעבאוויטש)", en: "Home of Bubby Rachel's Lebovits family" },
    ungvar: { yi: "אייזדארפער ווארצלען, ר' אברהם פנחס און ר' דוב", en: "Eisdorfer roots, R' Avraham Pinchas and R' Dov" },
    debrecen: { yi: "דא איז געבוירן ר' אברהם יצחק אייזדארפער, 1946", en: "Birthplace of R' Avraham Yitzchak Eisdorfer, 1946" },
    buczacz: { yi: "דא טרעפן זיך יושע'ס און יודת'ס יוחס", en: "Where Shia's and Yides's lineage meet" },
    pupa: { yi: "וועבער משפחה, די פאפא גרינדער", en: "The Weber family, founders of Pupa" },
    premishlan: { yi: "חסידישער יחוס אויף דער לאקס קייט", en: "Chasidic lineage on the Laks chain" },
    zlotchov: { yi: "דער זלאטשאווער מגיד, אויף דער לאקס קייט", en: "The Zlotchover Maggid, on the Laks chain" },
    "bnei-brak": { yi: "זאפיר און איימער האבן דא איבערגעבויט נאך דער מלחמה", en: "Zafir and Eimer rebuilt here after the war" },
    montreal: { yi: "ערשטע סטאנציע פון די ברייער ברידער אין קאנאדע", en: "First stop of the Breuer brothers in Canada" },
    williamsburg: { yi: "ר' דוב און באבע רחל אייזדארפער", en: "R' Dov and Bubby Rachel Eisdorfer" },
    "boro-park": { yi: "היים פון ר' שלמה זאב ברייער נאך מאנטרעאל", en: "Home of R' Shlomo Zev Breuer after Montreal" },
    "kiryas-yoel": { yi: "דער בית עולם פון אלע 4 צווייגן", en: "Resting place across all 4 branches" },
    suffern: { yi: "היינטיגע היים פון יושע, יודת און די קינדער", en: "Home today of Shia, Yides and the children" }
  };
  var MAP_PEOPLE = {
    rahov: ["h_yz0", "yisrael-moshe-hollender", "getzil-hollender"],
    chust: ["e4", "rachel-eisdorfer"],
    ungvar: ["e_ap", "dov-eisdorfer"],
    debrecen: ["dov-eisdorfer", "rachel-eisdorfer", "avraham-yitzchak-eisdorfer"],
    buczacz: ["buczacz-rav"],
    pupa: ["weber-yichus"],
    premishlan: ["h8d"],
    zlotchov: ["h8c"],
    "bnei-brak": ["chaim-zafir", "yehoshua-esther-eimer"],
    montreal: ["shlomo-zev-breuer"],
    williamsburg: ["dov-eisdorfer", "rachel-eisdorfer"],
    "boro-park": ["shlomo-zev-breuer"],
    "kiryas-yoel": ["getzil-hollender", "sarah-hollender", "chaim-zafir", "rachel-eisdorfer", "shlomo-zev-breuer"],
    suffern: ["sib-shia", "sib-yides", "avrum-yitzchok", "zev"]
  };
  var MAP_CHIP = {
    "h_yz0": { yi: "ר' יעקב זלמן (ראחאוו)", en: "R' Yaakov Zalman (Rahov)" },
    "yisrael-moshe-hollender": { yi: "ר' ישראל משה", en: "R' Yisrael Moshe" },
    "getzil-hollender": { yi: "ר' געציל", en: "R' Getzil" },
    "e4": { yi: "ר' יצחק לעבאוויטש און לאה", en: "R' Yitzchak Lebovits & Leah" },
    "rachel-eisdorfer": { yi: "באבע רחל", en: "Bubby Rachel" },
    "e_ap": { yi: "ר' אברהם פנחס", en: "R' Avraham Pinchas" },
    "dov-eisdorfer": { yi: "ר' דוב", en: "R' Dov" },
    "avraham-yitzchak-eisdorfer": { yi: "ר' אברהם יצחק", en: "R' Avraham Yitzchak" },
    "buczacz-rav": { yi: "★ בוטשאטשער רב", en: "★ Buczacz Rav" },
    "weber-yichus": { yi: "ר' אברהם יודא וועבער", en: "R' Avraham Yuda Weber" },
    "h8d": { yi: "★ פרעמישלאן", en: "★ Premishlan" },
    "h8c": { yi: "★ זלאטשאווער מגיד", en: "★ Zlotchover Maggid" },
    "chaim-zafir": { yi: "ר' חיים און חיה שרה זאפיר", en: "R' Chaim & Chaya Sarah Zafir" },
    "yehoshua-esther-eimer": { yi: "ר' יהושע און אסתר יענטא איימער", en: "R' Yehoshua & Esther Yenta Eimer" },
    "shlomo-zev-breuer": { yi: "ר' שלמה זאב ברייער", en: "R' Shlomo Zev Breuer" },
    "sarah-hollender": { yi: "שרה (פרידמאן)", en: "Sarah (Friedman)" },
    "sib-shia": { yi: "יושע", en: "Shia" }, "sib-yides": { yi: "יודת", en: "Yides" },
    "avrum-yitzchok": { yi: "אברהם יצחק", en: "Avrum Yitzchok" }, "zev": { yi: "שלמה זאב", en: "Shloma Zev" }
  };
  function mapBranch() { return state.mapBranch || "all"; }
  function townBranches(id) { return MAP_BRANCHES[id] || []; }
  function townVisible(id) { var b = mapBranch(); return b === "all" || townBranches(id).indexOf(b) >= 0; }
  function branchShort(b) {
    var m = { hollender: { yi: "האללענדער", en: "Hollender" }, zafir: { yi: "זאפיר", en: "Zafir" }, eisdorfer: { yi: "אייזדארפער", en: "Eisdorfer" }, breuer: { yi: "ברייער", en: "Breuer" } };
    return t(m[b]);
  }
  function mapChips(id) {
    return '<div class="pc-chips">' + (MAP_PEOPLE[id] || []).map(function (pid) {
      return '<button type="button" class="plink pchip" data-open="' + esc(pid) + '">' + esc(t(MAP_CHIP[pid]).replace(/^★\s*/, "★ ")) + "</button>";
    }).join("") + "</div>";
  }
  function placeCard(tw) {
    var dots = townBranches(tw.id).map(function (b) { return '<i class="bdot" style="background:' + COLORS[b] + '" title="' + esc(branchShort(b)) + '"></i>'; }).join("");
    return '<article class="placecard' + (state.town === tw.id ? " active" : "") + '" data-place="' + tw.id + '" tabindex="0" role="button" aria-label="' + esc(t(MAP_SHORT[tw.id])) + '">' +
      '<div class="pc-head"><h3>' + esc(t(MAP_SHORT[tw.id])) + '</h3><span class="pc-dots" aria-hidden="true">' + dots + "</span></div>" +
      '<div class="pc-line">' + esc(t(MAP_LINE[tw.id])) + "</div>" + mapChips(tw.id) + "</article>";
  }
  function renderMap() {
    var mb = mapBranch();
    var pills = ["all", "hollender", "zafir", "eisdorfer", "breuer"].map(function (b) {
      var lbl = b === "all" ? (yi() ? "אלע" : "All") : branchShort(b);
      return '<button type="button" class="pill mpill" data-mapbranch="' + b + '" aria-pressed="' + (mb === b) + '" style="--b:' + COLORS[b === "all" ? "shared" : b] + '">' + (b !== "all" ? '<span class="pdot" aria-hidden="true"></span>' : "") + esc(lbl) + "</button>";
    }).join("");
    var towns = D.TOWNS.filter(function (tw) { return townVisible(tw.id); });
    var body = "";
    if (mb === "all") {
      var groups = [
        { k: "europe", yi: "אלטע היים, אייראפע", en: "Old Country, Europe" },
        { k: "israel", yi: "ארץ ישראל", en: "Israel" },
        { k: "america", yi: "ניו יארק און מאנטרעאל", en: "New York & Montreal" }
      ];
      body = groups.map(function (g) {
        var list = towns.filter(function (tw) { return MAP_REGION[tw.id] === g.k; });
        if (!list.length) return "";
        return '<section class="placegroup"><h2 class="pg-title">' + esc(yi() ? g.yi : g.en) + '</h2><div class="placegrid">' + list.map(placeCard).join("") + "</div></section>";
      }).join("");
    } else {
      var order = MAP_JOURNEY[mb].slice();
      towns.forEach(function (tw) { if (order.indexOf(tw.id) < 0) order.push(tw.id); });
      var cards = order.map(function (id) { return D.TOWNS.find(function (x) { return x.id === id; }); }).filter(function (tw) { return tw && townVisible(tw.id); });
      var journey = MAP_JOURNEY[mb].map(function (id) { return esc(t(MAP_SHORT[id])); }).join(' <span class="jarrow" aria-hidden="true">' + (yi() ? "←" : "→") + "</span> ");
      body = '<div class="journey-line"><span class="pdot" style="background:' + COLORS[mb] + '" aria-hidden="true"></span><b>' + esc(branchShort(mb)) + ':</b> <span>' + journey + "</span></div>" +
        '<div class="placegrid">' + cards.map(placeCard).join("") + "</div>";
    }
    var h = '<div class="mappage"><div class="pills map-pills" role="group" aria-label="' + esc(yi() ? "צווייגן" : "Branches") + '">' + pills + "</div>" +
      '<div class="mapbox"><div id="map"></div></div>' +
      '<p class="map-hint">' + (yi() ? "די ליניעס ווייזן ווי די משפחה האט זיך געצויגן. דריקט אויף א קארטל צו זען דעם ארט אויף דער מאפע." : "The lines show how the family moved. Tap a card to find the place on the map.") + "</p>" +
      body + "</div>";
    document.getElementById("mapPanel").innerHTML = printTitle("map") + h;
    drawLeaflet(towns);
  }
  function curvePoints(a, b) {
    var pts = [], lat1 = a[0], lng1 = a[1], lat2 = b[0], lng2 = b[1];
    var mx = (lat1 + lat2) / 2, my = (lng1 + lng2) / 2;
    var dx = lat2 - lat1, dy = lng2 - lng1;
    var clat = mx + dy * 0.12, clng = my - dx * 0.12;
    for (var i = 0; i <= 32; i++) {
      var s = i / 32, u = 1 - s;
      pts.push([u * u * lat1 + 2 * u * s * clat + s * s * lat2, u * u * lng1 + 2 * u * s * clng + s * s * lng2]);
    }
    return pts;
  }
  function drawLeaflet(towns) {
    if (!window.L) { document.getElementById("map").innerHTML = '<div style="padding:20px;color:#7A6F64">' + (yi() ? "די מאפע לאדט זיך נישט (קיין אינטערנעט)." : "Map could not load (offline).") + "</div>"; return; }
    if (mapObj) { mapObj.remove(); mapObj = null; }
    mapObj = L.map("map", { scrollWheelZoom: false, zoomControl: true, worldCopyJump: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, className: "map-tiles", attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(mapObj);
    markers = {}; mapLines = [];
    var mb = mapBranch();
    var branches = mb === "all" ? ["hollender", "zafir", "eisdorfer", "breuer"] : [mb];
    var byId = {};
    D.TOWNS.forEach(function (tw) { byId[tw.id] = tw; });
    branches.forEach(function (b) {
      var path = MAP_JOURNEY[b];
      for (var i = 0; i < path.length - 1; i++) {
        var A = byId[path[i]], B = byId[path[i + 1]];
        if (!A || !B) continue;
        var line = L.polyline(curvePoints([A.lat, A.lng], [B.lat, B.lng]), { color: COLORS[b], weight: mb === "all" ? 2 : 3, opacity: mb === "all" ? 0.55 : 0.8, dashArray: "6 7", lineCap: "round" }).addTo(mapObj);
        mapLines.push(line);
      }
    });
    var bounds = [];
    var mobile = window.innerWidth < 700;
    towns.forEach(function (tw) {
      var brs = townBranches(tw.id);
      var col = brs.length === 1 ? COLORS[brs[0]] : (mb !== "all" ? COLORS[mb] : "#8A6A3B");
      var star = /★/.test(tw.name.yi);
      var size = mobile ? 16 : 18;
      var icon = L.divIcon({ className: "mmap-ico", iconSize: [size, size], iconAnchor: [size / 2, size / 2],
        html: '<div class="mmap-dot' + (star ? " star" : "") + '" data-marker="' + tw.id + '" style="background:' + (star ? "#B8892B" : col) + '"></div>' });
      var m = L.marker([tw.lat, tw.lng], { icon: icon, title: t(MAP_SHORT[tw.id]), keyboard: true }).addTo(mapObj);
      m.on("click", function () { focusPlace(tw.id, false); });
      markers[tw.id] = m;
      bounds.push([tw.lat, tw.lng]);
    });
    if (bounds.length) mapObj.fitBounds(bounds, { padding: [36, 36] });
    addMapLabels(towns, mobile);
    mapObj.on("zoomend moveend", function () { addMapLabels(towns, window.innerWidth < 700); });
    setTimeout(function () { if (mapObj) { mapObj.invalidateSize(); addMapLabels(towns, window.innerWidth < 700); } }, 250);
  }
  function addMapLabels(towns, mobile) {
    if (!mapObj) return;
    document.querySelectorAll(".mmap-label").forEach(function (el) { el.remove(); });
    var placed = [];
    towns.forEach(function (tw) { var m0 = markers[tw.id]; if (!m0) return; var p0 = mapObj.latLngToContainerPoint([tw.lat, tw.lng]); placed.push({ x0: p0.x - 10, y0: p0.y - 10, x1: p0.x + 10, y1: p0.y + 10 }); });
    var size = mapObj.getSize();
    var order = towns.slice().sort(function (a, b) { return b.lat - a.lat; });
    order.forEach(function (tw) {
      var m = markers[tw.id]; if (!m) return;
      var pt = mapObj.latLngToContainerPoint([tw.lat, tw.lng]);
      var label = t(MAP_SHORT[tw.id]);
      var wEst = label.length * (mobile ? 6.2 : 7.2) + 12, hEst = mobile ? 18 : 20;
      var cands = [
        { dx: 12, dy: -hEst / 2, anchor: "left" },
        { dx: -12 - wEst, dy: -hEst / 2, anchor: "right" },
        { dx: -wEst / 2, dy: -14 - hEst, anchor: "top" },
        { dx: -wEst / 2, dy: 14, anchor: "bottom" },
        { dx: 10, dy: 10, anchor: "left" },
        { dx: -10 - wEst, dy: 10, anchor: "right" },
        { dx: 10, dy: -14 - hEst, anchor: "left" },
        { dx: -10 - wEst, dy: -14 - hEst, anchor: "right" },
        { dx: 12, dy: -30 - hEst, anchor: "left" },
        { dx: -12 - wEst, dy: -30 - hEst, anchor: "right" },
        { dx: 12, dy: 30, anchor: "left" },
        { dx: -12 - wEst, dy: 30, anchor: "right" },
        { dx: -wEst / 2, dy: -32 - hEst, anchor: "top" },
        { dx: -wEst / 2, dy: 32, anchor: "bottom" }
      ];
      var chosen = null;
      for (var i = 0; i < cands.length && !chosen; i++) {
        var c = cands[i];
        var box = { x0: pt.x + c.dx, y0: pt.y + c.dy, x1: pt.x + c.dx + wEst, y1: pt.y + c.dy + hEst };
        var hit = placed.some(function (p) { return !(box.x1 < p.x0 - 2 || box.x0 > p.x1 + 2 || box.y1 < p.y0 - 2 || box.y0 > p.y1 + 2); });
        if (box.x0 < 4 || box.y0 < 4 || box.x1 > size.x - 4 || box.y1 > size.y - 4) hit = true;
        if (!hit) chosen = { c: c, box: box };
      }
      if (!chosen) return; // no free spot: the cards below carry the name
      placed.push(chosen.box);
      var el = document.createElement("div");
      el.className = "mmap-label" + (state.town === tw.id ? " active" : "");
      el.setAttribute("data-mlabel", tw.id);
      el.textContent = label;
      el.style.left = chosen.box.x0 + "px";
      el.style.top = chosen.box.y0 + "px";
      el.addEventListener("click", function () { focusPlace(tw.id, false); });
      mapObj.getContainer().appendChild(el);
    });
  }
  function focusPlace(id, fromCard) {
    state.town = id;
    document.querySelectorAll(".placecard").forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-place") === id); });
    document.querySelectorAll(".mmap-label").forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-mlabel") === id); });
    document.querySelectorAll(".mmap-dot").forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-marker") === id); });
    var tw = D.TOWNS.find(function (x) { return x.id === id; });
    if (mapObj && tw) {
      mapObj.panTo([tw.lat, tw.lng]);
      if (fromCard) {
        var box = document.getElementById("map");
        if (box && window.innerWidth < 700) box.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    if (!fromCard) {
      var card = document.querySelector('.placecard[data-place="' + id + '"]');
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  // ---------- stories ----------
  function renderStories() {
    var h = "";
    var shia = yi() ? ["יושע", "האללענדער", "פרידמאן", "גיטל (לאקס)", "★ המקובל ר' אברהם דוד לאקס הי\"ד", "ר' ישראל דוב לאקס"] : ["Shia", "Hollender", "Friedman", "Gittel (Laks)", "★ Mekubal R' Avraham David Laks הי\"ד", "R' Yisrael Dov Laks"];
    var yides = yi() ? ["יודת", "אייזדארפער", "באבע רחל (לעבאוויטש)", "לאה (לאקס)", "ר' משה לאקס", "ר' ישראל דוב לאקס"] : ["Yides", "Eisdorfer", "Bubby Rachel (Lebovits)", "Leah (Laks)", "R' Moshe Laks", "R' Yisrael Dov Laks"];
    function steps(a) { return a.map(function (s, i) { return "<div>" + personLinks(s) + "</div>" + (i < a.length - 1 ? '<div style="color:var(--muted)">↓</div>' : ""); }).join(""); }
    h += '<section class="nsec"><h2>' + (yi() ? "וואו ביידע זייטן טרעפן זיך" : "Where both sides meet") + '</h2><div class="conv">' +
      '<div class="sidebox" style="--b:' + COLORS.hollender + '"><b>' + (yi() ? "יושע'ס זייט" : "Shia's Side") + '</b><div class="steps">' + steps(shia) + "</div></div>" +
      '<div class="sidebox" style="--b:' + COLORS.eisdorfer + '"><b>' + (yi() ? "יודת'ס זייט" : "Yides's Side") + '</b><div class="steps">' + steps(yides) + "</div></div>" +
      '<div class="root"><h3>' + personLinks(yi() ? "★ דער בוטשאטשער רב (ר' אברהם דוד וואהרמאן זי\"ע)" : "★ The Buczacz Rav (R' Avraham David Wahrmann)") + '</h3><div class="bridge" style="display:inline-block">' + (yi() ? "★ דא טרעפן זיך ביידע זייטן" : "★ Both sides meet here") + "</div></div></div></section>";
    h += '<section class="nsec"><h2>' + (yi() ? "געשיכטעס פון דער משפחה" : "Family stories") + '</h2><div class="timeline">' + D.STORIES.map(function (s) {
      return '<div class="tl" style="--b:' + COLORS[s.branch] + '"><div class="yr">' + esc(s.year) + "</div><h3>" + personLinks(t(s.title)) + "</h3><div>" + personLinks(t(s.body)) + "</div></div>";
    }).join("") + "</div></section>";
    var ARCH = [
      { id: "dov-eisdorfer", yi: "אייזדארפער, ר׳ דוב (בערנארד) אייזדארפער הי״ד, 1962", en: "Eisdorfer, R’ Dov (Bernard) Eisdorfer הי״ד, 1962" },
      { id: "chaim-zafir", yi: "זאפיר", en: "Zafir" }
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

  var POPUP_PHOTOS = { /* ASS21 */
    "sib-yides": [
      { src: "./photos/yides-at-dov-eisdorfer-matzeiva.jpg", title: { yi: "יודת ביי די מצבה פון ר' דוב אייזדארפער הי\"ד", en: "Yides at the matzeiva of R' Dov Eisdorfer Hy\"d" } },
      { src: "./photos/yides-at-avraham-yitzchak-eisdorfer-matzeiva.jpg", title: { yi: "יודת ביי די מצבה פון ר' אברהם יצחק אייזדארפער ז\"ל", en: "Yides at the matzeiva of R' Avraham Yitzchak Eisdorfer z\"l" } },
    ],
    "zev": [
      { src: "./photos/yachet-holding-shloma-zev-with-ay.jpg", title: { yi: "באבע יכט האלט שלמה זאב, מיט אברהם יצחק", en: "Baba Yachet holding Shloma Zev, with Avrum Yitzchok" } }
    ],
    "w1": [
      { src: "./photos/yachet-holding-shloma-zev-with-ay.jpg", title: { yi: "באבע יכט האלט שלמה זאב, מיט אברהם יצחק", en: "Baba Yachet holding Shloma Zev, with Avrum Yitzchok" } }
    ],
    "weber-yichus": [
      { src: "./photos/ruchel-weber.jpg", title: { yi: "רחל וועבער", en: "Ruchel Weber" } },
    ],
    "getzil-hollender": [
      { src: "./photos/matzeiva-getzil-hollender.jpg", title: { yi: "מצבה: ר' אליקים צבי (געציל) האללענדער", en: "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender" }, sub: { yi: "קרית יואל (#1732), כ\"א כסלו תשנ\"ז", en: "Kiryas Yoel (#1732), 21 Kislev 5757" } }
    ],
    "shlomo-zev-breuer": [
      { src: "./photos/shlomo-zev-breuer-with-ay.jpg", title: { yi: "ר' שלמה זאב ברייער ז\"ל מיט אברהם יצחק", en: "R' Shloma Zev Breuer z\"l with Avrum Yitzchok" } },
      {"src": "./photos/matzeiva-1893.jpg", "title": {"yi": "מצבה: ר' חיים יוסף ברייער (מאנטרעאל)", "en": "Matzeiva: R' Chaim Yosef Breuer (Montreal)"}, "sub": {"yi": "קרית יואל (#1893), כ\"ח אב תשנ\"ח", "en": "Kiryas Yoel (#1893), 28 Av 5758"}}
    ],
    "avrum-yitzchok": [
      { src: "./photos/yachet-holding-shloma-zev-with-ay.jpg", title: { yi: "באבע יכט האלט שלמה זאב, מיט אברהם יצחק", en: "Baba Yachet holding Shloma Zev, with Avrum Yitzchok" } },
      { src: "./photos/shlomo-zev-breuer-with-ay.jpg", title: { yi: "ר' שלמה זאב ברייער ז\"ל מיט אברהם יצחק", en: "R' Shloma Zev Breuer z\"l with Avrum Yitzchok" } },
      { src: "./photos/yachet-eisdorfer-with-ay.jpg", title: { yi: "באבע יכט אייזדארפער מיט אברהם יצחק", en: "Baba Yachet Eisdorfer with Avrum Yitzchok" } }
    ],
    "avraham-yitzchak-eisdorfer": [
      { src: "./photos/yides-at-avraham-yitzchak-eisdorfer-matzeiva.jpg", title: { yi: "יודת ביי די מצבה פון ר' אברהם יצחק אייזדארפער ז\"ל", en: "Yides at the matzeiva of R' Avraham Yitzchak Eisdorfer z\"l" } },
      { src: "./photos/yachet-eisdorfer-with-ay.jpg", title: { yi: "באבע יכט אייזדארפער מיט אברהם יצחק", en: "Baba Yachet Eisdorfer with Avrum Yitzchok" } },
      { src: "./photos/yachet-holding-shloma-zev-with-ay.jpg", title: { yi: "באבע יכט האלט שלמה זאב, מיט אברהם יצחק", en: "Baba Yachet holding Shloma Zev, with Avrum Yitzchok" } },
      {"src": "./photos/avraham-yitzchak-eisdorfer-portrait.jpg", "title": {"yi": "ר' אברהם יצחק אייזדארפער ז\"ל", "en": "R' Avraham Yitzchak Eisdorfer z\"l"}, "sub": {"yi": "נאך וועמען אברהם יצחק הייסט", "en": "Avrum Yitzchok's namesake"}},
      {"src": "./photos/avraham-yitzchak-eisdorfer-child.jpg", "title": {"yi": "ר' אברהם יצחק אייזדארפער ז\"ל אלס קינד", "en": "R' Avraham Yitzchak Eisdorfer z\"l as a child"}},
      {"src": "./photos/nitra-yeshiva-1.jpg", "title": {"yi": "ר' אברהם יצחק אייזדארפער ז\"ל לערנען אין ניטרא ישיבה", "en": "R' Avraham Yitzchak Eisdorfer z\"l learning in Nitra Yeshiva"}, "sub": {"yi": "אינעווייניג", "en": "Indoors"}},
      {"src": "./photos/nitra-yeshiva-2.jpg", "title": {"yi": "ר' אברהם יצחק אייזדארפער ז\"ל לערנען אין ניטרא ישיבה", "en": "R' Avraham Yitzchak Eisdorfer z\"l learning in Nitra Yeshiva"}, "sub": {"yi": "אינדרויסן", "en": "Outdoors"}},
      {"src": "./photos/learning-with-r-dov.jpg", "title": {"yi": "לערנען מיט ר' דוב אייזדארפער", "en": "Learning with R' Dov Eisdorfer"}, "sub": {"yi": "ר' דוב לערנט מיט זיין זון אברהם יצחק", "en": "R' Dov learning with his son Avraham Yitzchak"}},
      {"src": "./photos/1946-debrecen-birth-cert.jpg", "title": {"yi": "געבורט שיין, דעברעצין 1946", "en": "1946 Debrecen Birth Certificate"}, "sub": {"yi": "22 אפריל 1946, אברהם יצחק (טיבאר) אייזדארפער", "en": "Apr 22, 1946, Avraham Yitzchak (Tibor) Eisdorfer"}},
      {"src": "./photos/debrecen-32-simonffy-house.jpg", "title": {"yi": "32א שימאנפי גאס, דעברעצין", "en": "32a Simonffy utca, Debrecen"}, "sub": {"yi": "די משפחה הויז אין דעברעצין, אונגארן", "en": "The family house in Debrecen, Hungary"}},
      {"src": "./photos/debrecen-house-1998-return.jpg", "title": {"yi": "צוריק ביים הויז אין דעברעצין, 1998", "en": "Back at the Debrecen house, 1998"}},
      {"src": "./photos/debrecen-synagogue.jpg", "title": {"yi": "די שול אין דעברעצין", "en": "The Debrecen synagogue"}},
      {"src": "./photos/debrecen-road-sign.jpg", "title": {"yi": "דעברעצין שילד", "en": "Debrecen road sign"}},
      {"src": "./photos/avraham-yitzchak-eisdorfer-matzeiva.jpg", "title": {"yi": "מצבה: ר' אברהם יצחק אייזדארפער ז\"ל", "en": "Matzeiva: R' Avraham Yitzchak Eisdorfer z\"l"}, "sub": {"yi": "כ\"ב אדר א' תשע\"א", "en": "22 Adar I 5771"}}
    ],
    "dov-eisdorfer": [
      { src: "./photos/yides-at-dov-eisdorfer-matzeiva.jpg", title: { yi: "יודת ביי די מצבה פון ר' דוב אייזדארפער הי\"ד", en: "Yides at the matzeiva of R' Dov Eisdorfer Hy\"d" } },
      { src: "./photos/crop_keywest-citizen_1962-10-19_p1_rabbi-slain.jpg", title: { yi: "צייטונג 1962, \"In Vicious Street Attack\" (Key West Citizen)", en: "1962 newspaper, \"In Vicious Street Attack\" (Key West Citizen)" }, sub: { yi: "קי וועסט סיטיזען, 19 אקטאבער 1962, זייט 1, ר׳ בערנארד (דוב) אייזדארפער, 55 יאר אלט", en: "Key West Citizen, Oct 19, 1962, p. 1, Rabbi Bernard (Dov) Eisdorfer, 55" }, url: "https://www.loc.gov/resource/sn83016244/1962-10-19/ed-1/?sp=1" },
      { src: "./photos/crop_keywest-citizen_1962-10-19_p10_funeral.jpg", title: { yi: "צייטונג 1962, די לוויה פון ר׳ דוב אייזדארפער הי\"ד (Key West Citizen)", en: "1962 newspaper, Funeral of R’ Dov Eisdorfer הי\"ד (Key West Citizen)" }, sub: { yi: "קי וועסט סיטיזען, 19 אקטאבער 1962, זייט 10, ארום 10,000 מלווים ביי ישיבה יטב לב דסאטמאר", en: "Key West Citizen, Oct 19, 1962, p. 10, about 10,000 mourners at Yeshiva Yetev Lev D’Satmar" }, url: "https://www.loc.gov/resource/sn83016244/1962-10-19/ed-1/?sp=10" },
      { src: "./photos/crop_evening-star_1962-10-19_p28_funeral.jpg", title: { yi: "צייטונג 1962, באריכט פון דער לוויה (Evening Star)", en: "1962 newspaper, Funeral report (Evening Star)" }, sub: { yi: "וואשינגטאן עוונינג סטאר, 19 אקטאבער 1962, זייט 28, געקומען פון טשעכאסלאוואקיי מיט זיין ווייב און פינף קינדער", en: "Washington Evening Star, Oct 19, 1962, p. 28, came from Czechoslovakia with his wife and five children" }, url: "https://www.loc.gov/resource/sn83045462/1962-10-19/ed-1/?sp=28" },
      { src: "./photos/crop_phoenix-jewish-news_1962-11-09_p1_jta.jpg", title: { yi: "צייטונג 1962, JTA באריכט (Phoenix Jewish News)", en: "1962 newspaper, JTA follow-up (Phoenix Jewish News)" }, sub: { yi: "פעניקס דזשואיש ניוס, 9 נאוועמבער 1962, זייט 1, בארויבט פון $2,000 ישיבה-נדבות פאר שמחת תורה", en: "Phoenix Jewish News, Nov 9, 1962, p. 1, robbed of $2,000 in yeshiva donations for Simchas Torah" }, url: "https://www.loc.gov/resource/sn78001213/1962-11-09/ed-1/?sp=1" },,
      {"src": "./photos/1962-wagner-telegram.jpg", "title": {"yi": "1962 טעלעגראם פון ניו יארק מעיאר וואגנער", "en": "1962 NYC Mayor Wagner Telegram"}, "sub": {"yi": "טרייסט טעלעגראם נאך ר' דוב אייזדארפער הי\"ד", "en": "Condolence telegram after R' Dov Eisdorfer הי\"ד"}},
      {"src": "./photos/matzeiva-r-dov-eisdorfer-10713.jpg", "title": {"yi": "מצבה: ר' דוב אייזדארפער הי\"ד", "en": "Matzeiva: R' Dov Eisdorfer הי\"ד"}, "sub": {"yi": "כ' תשרי תשכ\"ג (#10713)", "en": "20 Tishrei 5723 (#10713)"}},
      {"src": "./photos/satmar-rebbe-ship-r-berl.jpg", "title": {"yi": "דער סאטמארער רב אויפן שיף מיט ר' בערל", "en": "The Satmar Rebbe on the ship with R' Berl"}},
      {"src": "./photos/learning-with-r-dov.jpg", "title": {"yi": "לערנען מיט ר' דוב אייזדארפער", "en": "Learning with R' Dov Eisdorfer"}, "sub": {"yi": "ר' דוב לערנט מיט זיין זון אברהם יצחק", "en": "R' Dov learning with his son Avraham Yitzchak"}},
      {"src": "./photos/paroches-1-crown.jpg", "title": {"yi": "פרוכת לזכר ר' דוב אייזדארפער הי\"ד (קרוין)", "en": "Paroches in memory of R' Dov Eisdorfer הי\"ד (crown)"}},
      {"src": "./photos/paroches-2-pillars.jpg", "title": {"yi": "פרוכת לזכר ר' דוב אייזדארפער הי\"ד (זיילן)", "en": "Paroches in memory of R' Dov Eisdorfer הי\"ד (pillars)"}},
      {"src": "./photos/aron-kodesh-1.jpg", "title": {"yi": "ארון קודש לזכר ר' דוב אייזדארפער הי\"ד", "en": "Aron Kodesh in memory of R' Dov Eisdorfer הי\"ד"}}
    ],
    "yaakov-zalman-hollender": [
      { src: "./photos/hollender-vintage-wedding.jpg", title: { yi: "חתונה בילד, ר' יעקב זלמן און פרומעט האללענדער", en: "Wedding photo, R' Yaakov Zalman & Frimet Hollender" } },
      { src: "./photos/hollender-vintage-family.jpg", title: { yi: "אלטע משפחה בילד, ר' יעקב זלמן און פרומעט האללענדער מיט קינדער", en: "Vintage family photo, R' Yaakov Zalman & Frimet Hollender with children" } }
    ],
    "buczacz-rav": [
      { src: "./photos/buczacz-great-synagogue.jpg", title: { yi: "די גרויסע שול אין בוטשאטש (פאר דער מלחמה)", en: "The Great Synagogue of Buczacz (pre-war)" }, sub: { yi: "וויקימעדיא, רשות הרבים", en: "Wikimedia Commons, Public Domain" } },
      { src: "./photos/eshel-avraham-1906-title.jpg", title: { yi: "שער-בלאט: ספר אשל אברהם (בוטשאטש, תרס\"ו / 1906)", en: "Title page: Eshel Avraham (Buczacz, 1906)" }, sub: { yi: "HebrewBooks #14125", en: "HebrewBooks #14125" } },
      { src: "./photos/daas-kedoshim-1871-title.jpg", title: { yi: "שער-בלאט: ספר דעת קדושים (לעמבערג, תרל\"א / 1871)", en: "Title page: Da'as Kedoshim (Lemberg, 1871)" }, sub: { yi: "HebrewBooks #37192", en: "HebrewBooks #37192" } }
    ],
    "h8a": [
      { src: "./photos/yosher-divrei-emes-1905-title.jpg", title: { yi: "שער-בלאט: יושר דברי אמת און נזירת שמשון (מונקאטש, 1905)", en: "Title page: Yosher Divrei Emes & Neziros Shimshon (Munkacs, 1905)" }, sub: { yi: "HebrewBooks #46809", en: "HebrewBooks #46809" } }
    ],
    "h8b": [
      { src: "./photos/tosafos-yom-tov-1615-title.png", title: { yi: "ערשטע דרוק: תוספות יום טוב (פראג, שע\"ה / 1615)", en: "First edition: Tosafos Yom Tov (Prague, 1615)" }, sub: { yi: "וויקימעדיא, רשות הרבים", en: "Wikimedia Commons, Public Domain" } }
    ],
    "h8e": [
      { src: "./photos/noda-biyehuda-portrait.jpg", title: { yi: "הגה\"ק בעל נודע ביהודה (ר' יחזקאל לנדא זצ\"ל)", en: "The Noda BiYehuda (R' Yechezkel Landau zt\"l)" }, sub: { yi: "היסטארישע גראווירונג פון 18טן יארהונדערט, וויקימעדיא", en: "Authentic 18th-century engraving, Wikimedia Commons" } }
    ],
    "w_mah": [
      { src: "./photos/maharal-altneuschul-prague.jpg", title: { yi: "די אלטניישול אין פראג (שול פונעם מהר\"ל)", en: "The Altneuschul (Old New Synagogue) in Prague" }, sub: { yi: "וויקימעדיא, CC BY-SA", en: "Wikimedia Commons, CC BY-SA" } }
    ],
    "w_rema": [
      { src: "./photos/rema-synagogue-krakow.jpg", title: { yi: "די רמ\"א שול אין קראקא (געבויט 1553)", en: "The Rema Synagogue in Krakow (built 1553)" }, sub: { yi: "וויקימעדיא, CC BY-SA", en: "Wikimedia Commons, CC BY-SA" } }
    ],
    "b4a": [
      {"src": "./photos/matzeiva-10099.jpg", "title": {"yi": "מצבה: ר' משה ברייער בן ר' חיים אריה", "en": "Matzeiva: R' Moshe Breuer ben R' Chaim Aryeh"}, "sub": {"yi": "קרית יואל (#10099), כ' אב תשל\"ג", "en": "Kiryas Yoel (#10099), 20 Av 5733"}}
    ],
    "b4b": [
      {"src": "./photos/matzeiva-bracha-eidel-breuer-10464.jpg", "title": {"yi": "מצבה: מרת ברכה איידל ברייער ע\"ה", "en": "Matzeiva: Bracha Eidel Breuer a\"h"}, "sub": {"yi": "קרית יואל (#10464), ט' ניסן תשמ\"ט", "en": "Kiryas Yoel (#10464), 9 Nissan 5749"}}
    ],
    "b5": [
      {"src": "./photos/matzeiva-bracha-eidel-breuer-10464.jpg", "title": {"yi": "מצבה: מרת ברכה איידל ברייער ע\"ה", "en": "Matzeiva: Bracha Eidel Breuer a\"h"}, "sub": {"yi": "קרית יואל (#10464), ט' ניסן תשמ\"ט", "en": "Kiryas Yoel (#10464), 9 Nissan 5749"}}
    ],
    "moshe-bracha-breuer": [
      {"src": "./photos/matzeiva-10099.jpg", "title": {"yi": "מצבה: ר' משה ברייער בן ר' חיים אריה", "en": "Matzeiva: R' Moshe Breuer ben R' Chaim Aryeh"}, "sub": {"yi": "קרית יואל (#10099), כ' אב תשל\"ג", "en": "Kiryas Yoel (#10099), 20 Av 5733"}},
      {"src": "./photos/matzeiva-bracha-eidel-breuer-10464.jpg", "title": {"yi": "מצבה: מרת ברכה איידל ברייער ע\"ה", "en": "Matzeiva: Bracha Eidel Breuer a\"h"}, "sub": {"yi": "קרית יואל (#10464), ט' ניסן תשמ\"ט", "en": "Kiryas Yoel (#10464), 9 Nissan 5749"}},
      {"src": "./photos/matzeiva-1468.jpg", "title": {"yi": "מצבה: ר' אברהם ברייער", "en": "Matzeiva: R' Avraham Breuer"}, "sub": {"yi": "קרית יואל (#1468), ט\"ו כסלו תשע\"ב", "en": "Kiryas Yoel (#1468), 15 Kislev 5772"}}
    ],
    "yisrael-moshe-hollender": [
      {"src": "./photos/matzeiva-getzil-hollender.jpg", "title": {"yi": "מצבה: ר' אליקים צבי (געציל) האללענדער", "en": "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender"}, "sub": {"yi": "קרית יואל (#1732), כ\"א כסלו תשנ\"ז, מיט די הזכרה פאר די עלטערן און זיידעס אונטן", "en": "Kiryas Yoel (#1732), 21 Kislev 5757, with the memorial for his parents and grandparents at the bottom"}}
    ],
    "h_yz0": [
      {"src": "./photos/matzeiva-getzil-hollender.jpg", "title": {"yi": "מצבה: ר' אליקים צבי (געציל) האללענדער", "en": "Matzeiva: R' Elyakim Tzvi (Getzil) Hollender"}, "sub": {"yi": "קרית יואל (#1732), כ\"א כסלו תשנ\"ז, מיט די הזכרה פאר די עלטערן און זיידעס אונטן", "en": "Kiryas Yoel (#1732), 21 Kislev 5757, with the memorial for his parents and grandparents at the bottom"}}
    ],
    "z4a": [
      {"src": "./photos/matzeiva-chaim-zafir-184.jpg", "title": {"yi": "מצבה: ר' חיים זאפיר ז\"ל", "en": "Matzeiva: R' Chaim Zafir z\"l"}, "sub": {"yi": "קרית יואל (#184), כ\"א סיון תשס\"ד", "en": "Kiryas Yoel (#184), 21 Sivan 5764"}}
    ],
    "z4b": [
      {"src": "./photos/matzeiva-chaya-sarah-zafir-784.jpg", "title": {"yi": "מצבה: באבא חיה שרה זאפיר ע\"ה", "en": "Matzeiva: Baba Chaya Sarah Zafir a\"h"}, "sub": {"yi": "קרית יואל (#784), כ\"ח כסלו תשס\"ב", "en": "Kiryas Yoel (#784), 28 Kislev 5762"}}
    ],
    "z5a": [
      {"src": "./photos/eimer-yehoshua-matzeiva.jpg", "title": {"yi": "מצבה: ר' יהושע איימער ז\"ל", "en": "Matzeiva: R' Yehoshua Eimer z\"l"}, "sub": {"yi": "בני ברק", "en": "Bnei Brak"}},
      {"src": "./photos/eimer-esther-yenta-matzeiva.jpg", "title": {"yi": "מצבה: מרת אסתר יענטא איימער ע\"ה", "en": "Matzeiva: Esther Yenta Eimer a\"h"}, "sub": {"yi": "בני ברק", "en": "Bnei Brak"}},
    ],
    "z5b": [
      {"src": "./photos/eimer-esther-yenta-matzeiva.jpg", "title": {"yi": "מצבה: מרת אסתר יענטא איימער ע\"ה", "en": "Matzeiva: Esther Yenta Eimer a\"h"}, "sub": {"yi": "בני ברק", "en": "Bnei Brak"}}
    ],
    "z6a": [
      {"src": "./photos/eimer-yehoshua-matzeiva.jpg", "title": {"yi": "מצבה: ר' יהושע איימער ז\"ל", "en": "Matzeiva: R' Yehoshua Eimer z\"l"}, "sub": {"yi": "בני ברק", "en": "Bnei Brak"}},
      {"src": "./photos/eimer-esther-yenta-matzeiva.jpg", "title": {"yi": "מצבה: מרת אסתר יענטא איימער ע\"ה", "en": "Matzeiva: Esther Yenta Eimer a\"h"}, "sub": {"yi": "בני ברק", "en": "Bnei Brak"}}
    ],
    "z6b": [
      {"src": "./photos/eimer-esther-yenta-matzeiva.jpg", "title": {"yi": "מצבה: מרת אסתר יענטא איימער ע\"ה", "en": "Matzeiva: Esther Yenta Eimer a\"h"}, "sub": {"yi": "בני ברק", "en": "Bnei Brak"}}
    ],
    "yehoshua-esther-eimer": [
      {"src": "./photos/eimer-yehoshua-matzeiva.jpg", "title": {"yi": "מצבה: ר' יהושע איימער ז\"ל", "en": "Matzeiva: R' Yehoshua Eimer z\"l"}, "sub": {"yi": "בני ברק", "en": "Bnei Brak"}},
      {"src": "./photos/eimer-esther-yenta-matzeiva.jpg", "title": {"yi": "מצבה: מרת אסתר יענטא איימער ע\"ה", "en": "Matzeiva: Esther Yenta Eimer a\"h"}, "sub": {"yi": "בני ברק", "en": "Bnei Brak"}},
      {"src": "./photos/esther-yenta-eimer-wedding.jpg", "title": {"yi": "חתונה בילד מיט אסתר יענטא איימער", "en": "Vintage wedding photo with Esther Yenta Eimer"}, "sub": {"yi": "אין צענטער מיט דער גאלדענער קייט, רעכטס פון דער כלה", "en": "Center with gold chain, right of the kallah"}},
    ],
    "chaim-zafir": [
      {"src": "./photos/matzeiva-chaim-zafir-184.jpg", "title": {"yi": "מצבה: ר' חיים זאפיר ז\"ל", "en": "Matzeiva: R' Chaim Zafir z\"l"}, "sub": {"yi": "קרית יואל (#184), כ\"א סיון תשס\"ד", "en": "Kiryas Yoel (#184), 21 Sivan 5764"}},
      {"src": "./photos/matzeiva-chaya-sarah-zafir-784.jpg", "title": {"yi": "מצבה: באבא חיה שרה זאפיר ע\"ה", "en": "Matzeiva: Baba Chaya Sarah Zafir a\"h"}, "sub": {"yi": "קרית יואל (#784), כ\"ח כסלו תשס\"ב", "en": "Kiryas Yoel (#784), 28 Kislev 5762"}}
    ],
    "e_ap": [
      {"src": "./photos/yv-avraham-pinchas-eisdorfer-pot-1.jpg", "title": {"yi": "יד ושם דף עד: ר' אברהם פנחס אייזדארפער הי\"ד", "en": "Yad Vashem Page of Testimony: R' Avraham Pinchas Eisdorfer הי\"ד"}, "sub": {"yi": "איינגעגעבן דורך שמואל בערנבלוט קהתי, 1999 (נומער 1051442)", "en": "Submitted by Shmuel Berenblut Kehati, 1999 (Item 1051442)"}},
      {"src": "./photos/yv-avraham-pinchas-eisdorfer-pot-2.jpg", "title": {"yi": "יד ושם דף עד: פנחס אברהם אייזדארפער הי\"ד", "en": "Yad Vashem Page of Testimony: Pinkas Abraham Eisdorfer הי\"ד"}, "sub": {"yi": "געב' 1881 אילניצע, געוואוינט אין אוזשהאראד, איינגעגעבן דורך אברהם פנחס אייזדארפער (נומער 1287666)", "en": "b. 1881 Ilnice, lived in Uzhorod, submitted by Avraham Pinchas Eisdorfer (Item 1287666)"}},
      {"src": "./photos/yv-avraham-pinchas-eisdorfer-pot-3.jpg", "title": {"yi": "יד ושם דף עד (זכרון קדושים): אברהם פנחס אייזדארפער הי\"ד", "en": "Yad Vashem Page of Testimony (Zichron Kedoshim): Avrohom Pinchus Eisdorfer הי\"ד"}, "sub": {"yi": "געוואוינט אין דעברעצין, איינגעגעבן דורך מלכה לענסער, 2016 (נומער 13258466)", "en": "Lived in Debrecen, submitted by Malky Lencz, 2016 (Item 13258466)"}}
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
    "matzeiva-chaya-sarah-zafir-784.jpg": ["chaim-zafir", "z4b"],
    "matzeiva-1893.jpg": ["shlomo-zev-breuer"],
    "matzeiva-1468.jpg": ["moshe-bracha-breuer"],
    "matzeiva-10099.jpg": ["moshe-bracha-breuer", "b4a"],
    "matzeiva-getzil-hollender.jpg": ["getzil-hollender", "yisrael-moshe-hollender", "h_yz0"],
    "matzeiva-r-dov-eisdorfer-10713.jpg": ["dov-eisdorfer"],
    "matzeiva-chaim-zafir-184.jpg": ["chaim-zafir", "z4a"],
    "matzeiva-sarah-hollender-1211.jpg": ["sarah-hollender"],
    "matzeiva-laks-1793.jpg": ["avraham-david-laks"],
    "matzeiva-rachel-eisdorfer-1103.jpg": ["rachel-eisdorfer"],
    "1946-debrecen-birth-cert.jpg": ["avraham-yitzchak-eisdorfer"],
    "1962-wagner-telegram.jpg": ["dov-eisdorfer"],
    "debrecen-32-simonffy-house.jpg": ["avraham-yitzchak-eisdorfer"],
    "hollender-vintage-wedding.jpg": ["yaakov-zalman-hollender"],
    "hollender-vintage-family.jpg": ["yaakov-zalman-hollender"],
    "nitra-yeshiva-1.jpg": ["avraham-yitzchak-eisdorfer"],
    "nitra-yeshiva-2.jpg": ["avraham-yitzchak-eisdorfer"]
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
    "nitra-yeshiva-1.jpg": 1,
    "nitra-yeshiva-2.jpg": 1,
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
    "matzeiva-1893.jpg": { id: "shlomo-zev-breuer", yi: "ר' חיים יוסף ברייער ז\"ל", en: "R' Chaim Yosef Breuer z\"l" },
    "matzeiva-1468.jpg": { id: "moshe-bracha-breuer", yi: "ר' אברהם ברייער ז\"ל", en: "R' Avraham Breuer z\"l" },
    "matzeiva-10099.jpg": { id: "moshe-bracha-breuer", yi: "ר' משה ברייער ז\"ל", en: "R' Moshe Breuer z\"l" },
    "matzeiva-chaya-sarah-zafir-784.jpg": { id: "chaim-zafir", yi: "באבא חיה שרה זאפיר ע\"ה", en: "Baba Chaya Sarah Zafir a\"h" },
    "matzeiva-laks-1793.jpg": { id: "avraham-david-laks", yi: "המקובל ר' אברהם דוד לאקס הי\"ד", en: "Mekubal R' Avraham David Laks הי\"ד" }
  };
  function galleryLinkLabel(g, id) {
    var f = g.src.split("/").pop();
    if (GALLERY_LABEL_OVERRIDE[f] && GALLERY_LABEL_OVERRIDE[f].id === id) return t(GALLERY_LABEL_OVERRIDE[f]);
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
    D.COLUMNS.forEach(function (c) { w(c.chain, c.key, null); if (c.chain.hidden) c.chain.hidden.forEach(function (n) { NODE_COL[n.key] = c.key; }); });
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
    var treeLbl = yi() ? "בוים" : "Tree", circLbl = yi() ? "רינג" : "Circle";
    var vt = '<div class="view-toggle" role="group" aria-label="' + esc(yi() ? "אויסזען" : "View") + '">' +
      '<button type="button" class="vbtn vbtn-ico" data-view="tree" aria-pressed="' + (state.view === "tree") + '" aria-label="' + treeLbl + '" title="' + treeLbl + '"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="5" rx="1.4"/><rect x="2.5" y="16.5" width="6" height="5" rx="1.4"/><rect x="15.5" y="16.5" width="6" height="5" rx="1.4"/><path d="M12 7.5v4.5M5.5 16.5V12h13v4.5"/></svg></button>' +
      '<button type="button" class="vbtn vbtn-ico" data-view="fan" aria-pressed="' + (state.view === "fan") + '" aria-label="' + circLbl + '" title="' + circLbl + '"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.6"/><circle cx="12" cy="12" r="6.1"/><circle cx="12" cy="12" r="9.5"/><path d="M12 2.5v19M2.5 12h19" stroke-opacity=".55"/></svg></button></div>';
    return '<div class="tree-tools noprint">' +
      '<div class="tools-top">' +
      '<div class="psearch-wrap"><span class="psearch-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>' +
      '<input id="psearch" class="psearch" type="search" autocomplete="off" enterkeyhint="search" role="combobox" aria-expanded="false" aria-controls="sugg" aria-autocomplete="list" placeholder="' + esc(ph) + '" aria-label="' + esc(yi() ? "זוכן א מענטש" : "Search for a person") + '">' +
      '<button type="button" class="psearch-clear" id="psearchClear" hidden aria-label="' + esc(yi() ? "אויסמעקן" : "Clear") + '">×</button>' +
      '<div class="sugg" id="sugg" role="listbox" hidden></div></div>' + vt + '</div>' +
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
    if (tpzMobile() && card.closest && card.closest("#tpzStage")) { tpzReveal(card); return; }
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
    "yisrael-moshe-hollender": { parents: ["h_yz0"], children: ["getzil-hollender"] },
    "h_yz0": { children: ["yisrael-moshe-hollender"] },
    "sarah-hollender": { parents: ["h4"], spouse: ["getzil-hollender"], children: ["yaakov-zalman-hollender"] },
    "h4": { parents: ["avraham-david-laks"], children: ["sarah-hollender"] },
    "avraham-david-laks": { parents: ["h5b"], children: ["h4"] },
    "h5b": { parents: ["yisrael-dov-laks"], children: ["avraham-david-laks"] },
    "yisrael-dov-laks": { parents: ["h6b"], children: ["h5b", "e5"] },
    "h6b": { parents: ["h6c", "h8d"], children: ["yisrael-dov-laks"] },
    "h6c": { parents: ["buczacz-rav", "h8a", "h8c"], children: ["h6b"] },
    "buczacz-rav": { parents: ["h7b", "h8e"], children: ["h6c"] },
    "h7b": { children: ["buczacz-rav"] },
    "h8a": { parents: ["h8b"], children: ["h6c"] },
    "h8b": { children: ["h8a"] },
    "h8c": { children: ["h6c"] },
    "h8d": { children: ["h6b"] },
    "h8e": { children: ["buczacz-rav"] },
    "chaim-zafir": { parents: ["z4a", "z4b"], children: ["dovid-dov-zafir"] },
    "yehoshua-esther-eimer": { parents: ["z5a", "z5b"], children: ["dovid-dov-zafir"] },
    "z4a": { children: ["chaim-zafir"] }, "z4b": { children: ["chaim-zafir"] },
    "z5a": { parents: ["z6a"], children: ["yehoshua-esther-eimer"] },
    "z5b": { parents: ["z6b"], children: ["yehoshua-esther-eimer"] },
    "z6a": { children: ["z5a"] }, "z6b": { children: ["z5b"] },
    "dov-eisdorfer": { parents: ["e_ap"], spouse: ["rachel-eisdorfer"], children: ["avraham-yitzchak-eisdorfer"] },
    "e_ap": { parents: ["e_km"], children: ["dov-eisdorfer"] },
    "e_km": { children: ["e_ap"] },
    "rachel-eisdorfer": { parents: ["e4"], spouse: ["dov-eisdorfer"], children: ["avraham-yitzchak-eisdorfer"] },
    "e4": { parents: ["e5"], children: ["rachel-eisdorfer"] },
    "e5": { parents: ["yisrael-dov-laks"], children: ["e4"] },
    "e6b": { parents: ["buczacz-rav"], children: ["yisrael-dov-laks"] },
    "e7b": { children: ["buczacz-rav"] },
    "w1": { parents: ["weber-yichus"], spouse: ["avraham-yitzchak-eisdorfer"], children: ["moshe-dov-eisdorfer"] },
    "weber-yichus": { parents: ["w_ys", "w_ymt"], children: ["w1"] },
    "w_ys": { parents: ["w_yos"], children: ["weber-yichus"] },
    "w_yos": { parents: ["w_rema"], children: ["w_ys"] },
    "w_ymt": { parents: ["w_tel2"], children: ["weber-yichus"] },
    "w_tel2": { parents: ["w_rap"], children: ["w_ymt"] },
    "w_rap": { parents: ["w_yk"], children: ["w_tel2"] },
    "w_yk": { parents: ["w_sc"], children: ["w_rap"] },
    "w_sc": { parents: ["w_ys2"], children: ["w_yk"] },
    "w_ys2": { parents: ["w_mah", "w_rema"], children: ["w_sc"] },
    "w_mah": { parents: ["w_rashi"], children: ["w_ys2"] },
    "w_rema": { parents: ["w_rashi"], children: ["w_yos", "w_ys2"] },
    "w_rashi": { children: ["w_mah", "w_rema"] },
    "moshe-bracha-breuer": { parents: ["b4a", "b4b"], children: ["shlomo-zev-breuer"] },
    "b4a": { children: ["moshe-bracha-breuer"] },
    "b4b": { parents: ["b5"], children: ["moshe-bracha-breuer"] },
    "b5": { children: ["b4b"] }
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
  function noStars(x) { return String(x || "").replace(/★\s*/g, "").replace(/\s{2,}/g, " ").trim(); }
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
      '<div class="m-name">' + esc(noStars(d.name)) + "</div>" + (d.role ? '<div class="m-role">' + esc(d.role) + "</div>" : "") + "</div>";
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
    m.querySelector(".sheet-title").textContent = noStars(d.name);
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
    var fw = e.target.closest("[data-fan-open]");
    if (fw && !fanDragged) { navStack = []; openDetail(fw.getAttribute("data-fan-open")); return; }
    var pc = e.target.closest("[data-place]");
    if (pc && !e.target.closest("[data-open]")) { focusPlace(pc.getAttribute("data-place"), true); return; }
    var b = e.target.closest("button, img, [data-zoom]");
    // A photo inside a clickable card or row (no zoom of its own) should open that card, not swallow the tap
    if (b && b.tagName === "IMG" && b.dataset.zoom == null && !b.dataset.open) {
      var host = b.closest("button[data-open], [data-open], [data-zoom]");
      if (host) b = host;
    }
    if (!b) return;
    if (b.dataset.tab) { state.tab = b.dataset.tab; renderAll(); window.scrollTo({ top: 0 }); if (state.tab === "map" && mapObj) setTimeout(function () { mapObj.invalidateSize(); }, 100); return; }
    if (b.dataset.view) { state.view = b.dataset.view; state.fanZoom = 1; state.fanX = 0; state.fanY = 0; renderTree(); return; }
    if (b.dataset.tpz) {
      if (b.dataset.tpz === "in") tpzZoomBy(1.4, null, null, true);
      else if (b.dataset.tpz === "out") tpzZoomBy(1 / 1.4, null, null, true);
      else tpzFit(true);
      return;
    }
    if (b.dataset.fanzoom) {
      if (b.dataset.fanzoom === "in") state.fanZoom = Math.min(2.8, +(state.fanZoom + 0.4).toFixed(2));
      else if (b.dataset.fanzoom === "out") { state.fanZoom = Math.max(1, +(state.fanZoom - 0.4).toFixed(2)); if (state.fanZoom === 1) { state.fanX = 0; state.fanY = 0; } }
      else { state.fanZoom = 1; state.fanX = 0; state.fanY = 0; }
      updateFanTransform(); return;
    }
    if (b.dataset.branch) { state.branch = b.dataset.branch; tpz.key = null; renderTree(); return; }
    if (b.dataset.mapbranch) { state.mapBranch = b.dataset.mapbranch; state.town = null; renderMap(); return; }
    if (b.dataset.sib) { state.sibs[b.dataset.sib] = !state.sibs[b.dataset.sib]; renderTree(); return; }
    if (b.dataset.open) { if (e.sibRowHandled) return; navStack = []; openDetail(b.dataset.open); return; }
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
  // Sibling rows: open directly on the row's own click/tap (works on the first touch on iPhone)
  document.addEventListener("click", function (e) {
    var r = e.target && e.target.closest && e.target.closest(".sibrow[data-open]");
    if (r) { e.sibRowHandled = true; navStack = []; openDetail(r.dataset.open); }
  }, true);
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
  window.addEventListener("beforeprint", function () { if (mapObj) mapObj.invalidateSize(); if (state.view === "fan") { state.fanZoom = 1; state.fanX = 0; state.fanY = 0; updateFanTransform(); } });
  renderAll();
})();
