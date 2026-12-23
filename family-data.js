(() => {
  // family-data.ts
  var BRANCH_COLORS = {
    hollender: "#8B3A3A",
    zafir: "#2F5D50",
    eisdorfer: "#9A6B16",
    breuer: "#3D5A73",
    shared: "#8A6A3B"
  };
  var BRANCH_LABELS = {
    hollender: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 \xB7 \u05e4\u05e8\u05d9\u05e2\u05d3\u05de\u05d0\u05df \xB7 \u05DC\u05D0\u05E7\u05E1 \xB7 \u05D5\u05D5\u05D9\u05D9\u05E1", en: "Hollender \xB7 Friedman \xB7 Laks \xB7 Weiss" },
    zafir: { yi: "\u05D6\u05D0\u05E4\u05D9\u05E8 \xB7 \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8", en: "Zafir \xB7 Eimer" },
    eisdorfer: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \xB7 \u05D5\u05D5\u05E2\u05D1\u05E2\u05E8", en: "Eisdorfer \xB7 Weber" },
    breuer: { yi: "\u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \xB7 \u05D5\u05D5\u05D0\u05DC\u05D3\u05DE\u05D0\u05DF", en: "Breier \xB7 Waldman" },
    shared: { yi: "\u05D2\u05E2\u05DE\u05D9\u05D9\u05E0\u05D6\u05D0\u05DE\u05E2\u05E8 \u05D5\u05D5\u05D0\u05E8\u05E6\u05DC", en: "Shared root" }
  };
  // === 1. SHORT CARD TAGS (shown under names on Tree cards) ===
  var TAGS = {
    "avrum-yitzchok": { yi: `\u05D2\u05E2\u05D1' \u05D9' \u05D0\u05DC\u05D5\u05DC \u05EA\u05E9\u05E2"\u05D7`, en: "b. Aug 21, 2018" },
    zev: { yi: `\u05D2\u05E2\u05D1' \u05D8"\u05D5 \u05DB\u05E1\u05DC\u05D5 \u05EA\u05E9\u05E4"\u05D6`, en: "Born 15 Kislev 5787" },
    "shia-yides": { yi: "\u05DE\u05D0\u05E0\u05E1\u05D9", en: "Monsey" },
    "matisyahu-hollender": { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Hollender" },
    "chana-faiga-hollender": { yi: "\u05D6\u05D0\u05E4\u05D9\u05E8", en: "Zafir" },
    "moshe-dov-eisdorfer": { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" },
    "esther-perl-eisdorfer": { yi: "\u05D1\u05E8\u05D9\u05D9\u05E2\u05E8", en: "Breier" },
    "yaakov-zalman-hollender": { yi: "וויליאמסבורג", en: "Williamsburg" },
    "frimet-hollender": { yi: "ווייס · וויליאמסבורג", en: "Weiss · Williamsburg" },
    "dovid-dov-zafir": { yi: "זאפיר · וויליאמסבורג", en: "Zafir · Williamsburg" },
    "rivkah-zafir": { yi: "איימער · בני ברק", en: "Eimer · Bnei Brak" },
    "avraham-yitzchak-eisdorfer": { yi: "דעברעצין 1946", en: "Debrecen 1946" },
    "yachet-eisdorfer": { yi: "וועבער · פאפא", en: "Weber · Pupa" },
    "shlomo-zev-breuer": { yi: "מאנטרעאל · בארא פארק", en: "Montreal · Boro Park" },
    "fraida-breuer": { yi: "וואלדמאן", en: "Waldman" },
    "chaim-waldman": { yi: "מיהאפאלווא · סיגעט", en: "Mihafolvo · Sighet" },
    "zalmen-leib-waldman": { yi: "תרמ\"ח-תש\"ד · הי\"ד", en: "1888-1944 · הי\"ד" },
    "getzil-sarah-hollender": { yi: "ראחאוו · פריעדמאן", en: "Rahov · Friedman" },
    "getzil-hollender": { yi: "\u05E8\u05D0\u05D7\u05D0\u05D5\u05D5 \xB7 \u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC", en: "Rahov \xB7 Kiryas Yoel" },
    "sarah-hollender": { yi: "\u05e4\u05e8\u05d9\u05e2\u05d3\u05de\u05d0\u05df \xB7 \u05DC\u05D0\u05E7\u05E1", en: "Friedman \xB7 Laks" },
    "chaim-zafir": { yi: "\u05D1\u05D3\u05D7\u05DF \xB7 \u05D1\u05E0\u05D9 \u05D1\u05E8\u05E7", en: "Badchan \xB7 Bnei Brak" },
    "yehoshua-esther-eimer": { yi: "\u05D1\u05E0\u05D9 \u05D1\u05E8\u05E7", en: "Bnei Brak" },
    "dov-eisdorfer": { yi: '\u05D5\u05D5\u05D9\u05DC\u05D9\u05D0\u05DE\u05E1\u05D1\u05D5\u05E8\u05D2 \u05EA\u05E9\u05DB\"\u05D2', en: "Williamsburg 1962" },
    "rachel-eisdorfer": { yi: "\u05D7\u05D5\u05E1\u05D8 \xB7 \u05DC\u05E2\u05D1\u05D0\u05D5\u05D5\u05D9\u05D8\u05E9", en: "Chust \xB7 Lebovits" },
    "moshe-bracha-breuer": { yi: "\u05D1\u05E8\u05D9\u05D9\u05E2\u05E8", en: "Breier" },
    "yisrael-moshe-hollender": { yi: '\u05E8\u05D0\u05D7\u05D0\u05D5\u05D5 \xB7 \u05EA\u05E9"\u05D4', en: "Rahov \xB7 1944" },
    "avraham-david-laks": { yi: '\u05DE\u05E7\u05D5\u05D1\u05DC \xB7 \u05EA\u05E9"\u05D3', en: "Mekubal \xB7 1944" },
    "yisrael-dov-laks": { yi: "\u05D1\u05D9\u05D9\u05D3\u05E2 \u05E6\u05D3\u05D3\u05D9\u05DD", en: "Both sides" },
    "buczacz-rav": { yi: "\u05D1\u05D5\u05D8\u05E9\u05D0\u05D8\u05E9", en: "Buczacz" },
    "weber-yichus": { yi: "\u05E4\u05D0\u05E4\u05D0 \xB7 \u05D5\u05D5\u05E2\u05D1\u05E2\u05E8", en: "Pupa \xB7 Weber" }
  };
  // === 2. SIBLINGS (Shia & Yides + Grandparents' children) ===
  var SIBLINGS = [
    { id: "sib-shia", side: "shia", name: { yi: "\u05D9\u05D5\u05E9\u05E2", en: "Shia" }, parent: true },
    { id: "sib-elyakim", side: "shia", name: { yi: "\u05D0\u05DC\u05D9\u05E7\u05D9\u05DD \u05E6\u05D1\u05D9 (\u05D4\u05E2\u05E8\u05E9\u05D9)", en: "Elyakim Tzvi (Hershy)" }, namesake: {"yi": "הייסט נאך זיין עלטער-זיידן ר' אליקים צבי (געציל) האללענדער ז\"ל", "en": "Named after his great-grandfather R' Elyakim Tzvi (Getzil) Hollender z\"l"} },
    { id: "sib-mordechai", side: "shia", name: { yi: "\u05DE\u05E8\u05D3\u05DB\u05D9", en: "Mordechai" }, namesake: {"yi": "הייסט נאך ר' מרדכי פריעדמאן, דער שוחט, דער טאטע פון באבע שרה האללענדער", "en": "Named after R' Mordechai Friedman, the shochet, father of Bubby Sarah Hollender"}, image: { src: "./photos/mordechai-hollender.jpg", ratio: "1600/2400", alt: { yi: "\u05DE\u05E8\u05D3\u05DB\u05D9 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Mordechai Hollender" }, caption: { yi: "\u05DE\u05E8\u05D3\u05DB\u05D9 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8, \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Mordechai Hollender, Shia's brother" } } },
    { id: "sib-yisrael-yosef", side: "shia", name: { yi: "\u05D9\u05E9\u05E8\u05D0\u05DC \u05D9\u05D5\u05E1\u05E3", en: "Yisrael Yosef" }, image: { src: "./photos/yisroel-yosef-hollender.jpg", ratio: "1600/2400", alt: { yi: "\u05D9\u05E9\u05E8\u05D0\u05DC \u05D9\u05D5\u05E1\u05E3 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Yisroel Yosef Hollender" }, caption: { yi: "\u05D9\u05E9\u05E8\u05D0\u05DC \u05D9\u05D5\u05E1\u05E3 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8, \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Yisroel Yosef Hollender, Shia's brother" } } },
    { id: "sib-esther-yenta", side: "shia", name: { yi: "\u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0", en: "Esther Yenta" }, namesake: {"yi": "הייסט נאך איר עלטער-באבע אסתר יענטא איימער ע\"ה", "en": "Named after her great-grandmother Esther Yenta Eimer a\"h"}, image: { src: "./photos/esther-yenta-hollender.jpg", ratio: "1600/2400", alt: { yi: "\u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Esther Yenta Hollender" }, caption: { yi: "\u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8, \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05E9\u05D5\u05D5\u05E2\u05E1\u05D8\u05E2\u05E8", en: "Esther Yenta Hollender, Shia's sister" } } },
    {
      id: "sib-chaim-zanvil",
      side: "shia",
      name: { yi: "\u05D7\u05D9\u05D9\u05DD \u05D6\u05D0\u05E0\u05D5\u05D5\u05D9\u05DC", en: "Chaim Zanvil" },
      namesake: { yi: '\u05E0\u05D0\u05DA \u05E8\u05D9\u05D1\u05E0\u05D9\u05E5, \u05D3\u05E2\u05E8 \u05E8\u05D9\u05D1\u05E0\u05D9\u05E6\u05E2\u05E8 \u05E8\u05D1\u05D9 \u05D6\u05E6"\u05DC', en: 'Named after the Ribnitzer Rebbe zt"l' },
      image: { src: "./photos/chaim-zanvil-hollender.jpg", ratio: "459/1100", alt: { yi: "\u05D7\u05D9\u05D9\u05DD \u05D6\u05D0\u05E0\u05D5\u05D5\u05D9\u05DC \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Chaim Zanvil Hollender" }, caption: { yi: "\u05D7\u05D9\u05D9\u05DD \u05D6\u05D0\u05E0\u05D5\u05D5\u05D9\u05DC \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8, \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Chaim Zanvil Hollender, Shia's brother" } }
    },
    {
      id: "sib-moshe",
      side: "shia",
      name: { yi: "\u05DE\u05E9\u05D4", en: "Moshe" },
      namesake: { yi: '\u05E0\u05D0\u05DA \u05D1\u05E8\u05DA \u05DE\u05E9\u05D4, \u05D3\u05E2\u05E8 \u05E1\u05D0\u05D8\u05DE\u05D0\u05E8\u05E2\u05E8 \u05E8\u05D1\u05D9, \u05D3\u05E2\u05E8 \u05D1\u05E8\u05DA \u05DE\u05E9\u05D4 \u05D6\u05E6"\u05DC', en: 'Named after the Satmar Rebbe, the Beirach Moshe zt"l' },
      image: { src: "./photos/moshe-hollender.jpg", ratio: "488/1100", alt: { yi: "\u05DE\u05E9\u05D4 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Moshe Hollender" }, caption: { yi: "\u05DE\u05E9\u05D4 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8, \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Moshe Hollender, Shia's brother" } }
    },
    { id: "sib-sarah", side: "shia", name: { yi: "\u05E9\u05E8\u05D4", en: "Sarah" }, namesake: {"yi": "הייסט נאך איר עלטער-באבע שרה האללענדער ע\"ה", "en": "Named after her great-grandmother Sarah Hollender a\"h"} },
    {
      id: "sib-bracha-eidel",
      side: "yides",
      name: { yi: "\u05D1\u05E8\u05DB\u05D4 \u05D0\u05D9\u05D9\u05D3\u05DC (\u05D0\u05D9\u05D9\u05D3\u05D9)", en: "Bracha Eidel (Idy)" },
      namesake: { yi: "\u05D0 \u05E0\u05D0\u05DE\u05E2\u05DF \u05E4\u05D5\u05DF \u05D3\u05E2\u05E8 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05DE\u05E9\u05E4\u05D7\u05D4", en: "A name carried from the Breier family" }
    },
    { id: "sib-shmuel-yoel", side: "yides", name: { yi: "\u05E9\u05DE\u05D5\u05D0\u05DC \u05D9\u05D5\u05D0\u05DC", en: "Shmuel Yoel" }, image: { src: "./photos/shmuel-yoel-eisdorfer.jpg", ratio: "667/1000", alt: { yi: "\u05E9\u05DE\u05D5\u05D0\u05DC \u05D9\u05D5\u05D0\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Shmuel Yoel Eisdorfer" }, caption: { yi: "\u05E9\u05DE\u05D5\u05D0\u05DC \u05D9\u05D5\u05D0\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8, \u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Shmuel Yoel Eisdorfer, Yides's brother" } } },
    { id: "sib-yaakov-yosef", side: "yides", name: { yi: "\u05D9\u05E2\u05E7\u05D1 \u05D9\u05D5\u05E1\u05E3", en: "Yaakov Yosef" }, image: { src: "./photos/yaakov-yosef-eisdorfer.jpg", ratio: "1/1", alt: { yi: "\u05D9\u05E2\u05E7\u05D1 \u05D9\u05D5\u05E1\u05E3 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Yaakov Yosef Eisdorfer" }, caption: { yi: "\u05D9\u05E2\u05E7\u05D1 \u05D9\u05D5\u05E1\u05E3 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8, \u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Yaakov Yosef Eisdorfer, Yides's brother" } } },
    { id: "sib-chanani", side: "yides", name: { yi: "\u05D7\u05E0\u05E0\u05D9 \u05D9\u05D5\u05DD \u05D8\u05D5\u05D1 \u05DC\u05D9\u05E4\u05D0", en: "Chananya Yom Tov Lipa" } },
    { id: "sib-yides", side: "yides", name: { yi: "\u05D9\u05D5\u05D3\u05EA", en: "Yides" }, parent: true, namesake: { yi: "הייסט נאך איר עלטער-באבע יודת וואלדמאן ע\"ה (1912-1991)", en: "Named after her maternal great-grandmother Yides Waldman (1912-1991)" } },
    { id: "sib-shimon", side: "yides", name: { yi: "\u05E9\u05DE\u05E2\u05D5\u05DF", en: "Shimon" }, image: { src: "./photos/shimon-eisdorfer.jpg", ratio: "667/1000", alt: { yi: "\u05E9\u05DE\u05E2\u05D5\u05DF \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Shimon Eisdorfer" }, caption: { yi: "\u05E9\u05DE\u05E2\u05D5\u05DF \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8, \u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Shimon Eisdorfer, Yides's brother" } } }
  ];
  var GRAND_SIBLINGS = [
    { id: "gp-h-1", side: "hollender", name: { yi: "\u05D9\u05D5\u05E1\u05E3 \u05D7\u05D9\u05D9\u05DD \u05DE\u05E9\u05D4", en: "Yosef Chaim Moshe" } },
    { id: "gp-h-2", side: "hollender", name: { yi: "\u05DE\u05E8\u05D9\u05DD \u05D2\u05D9\u05D8\u05DC (\u05DC\u05D9\u05DB\u05D8\u05E2\u05E0\u05E9\u05D8\u05D9\u05D9\u05DF)", en: "Miriam Gittel (Lichtenstein)" } },
    { id: "gp-h-3", side: "hollender", name: { yi: "\u05E4\u05D9\u05D9\u05D2\u05D0 \u05E4\u05E8\u05D0\u05D3\u05E2\u05DC (\u05D0\u05D9\u05E0\u05D3\u05D9\u05D2)", en: "Feiga Fradel (Indig)" } },
    { id: "gp-h-4", side: "hollender", name: { yi: "\u05DE\u05EA\u05EA\u05D9\u05D4\u05D5 \u05D3\u05D5\u05D1", en: "Matisyahu Dov" }, parent: true },
    { id: "gp-h-5", side: "hollender", name: { yi: "\u05E9\u05D9\u05D9\u05E0\u05D3\u05E2\u05DC (\u05E8\u05D5\u05D1\u05D9\u05E0\u05E4\u05E2\u05DC\u05D3)", en: "Sheindel (Rubinfeld)" } },
    { id: "gp-h-6", side: "hollender", name: { yi: "\u05D9\u05E9\u05E8\u05D0\u05DC \u05D0\u05E8\u05D9\u05D4", en: "Yisrael Aryeh" } },
    { id: "gp-h-7", side: "hollender", name: { yi: "\u05D9\u05D5\u05D0\u05DC", en: "Yoel" } },
    { id: "gp-h-8", side: "hollender", name: { yi: "\u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7", en: "Avraham Yitzchak" } },
    { id: "gp-h-9", side: "hollender", name: { yi: "\u05D0\u05D4\u05E8\u05DF", en: "Aharon" } },
    { id: "gp-z-1", side: "zafir", name: { yi: "\u05D0\u05E4\u05E8\u05D9\u05DD \u05E6\u05D1\u05D9 (\u05D4\u05E2\u05E8\u05E9\u05D9)", en: "Efraim Tzvi (Hershy)" } },
    { id: "gp-z-2", side: "zafir", name: { yi: "\u05E0\u05E4\u05EA\u05DC\u05D9", en: "Naftali" } },
    { id: "gp-z-3", side: "zafir", name: { yi: "\u05D7\u05E0\u05D4 \u05E4\u05D9\u05D9\u05D2\u05D0 (\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8)", en: "Chana Faiga (Hollender)" }, parent: true },
    { id: "gp-z-4", side: "zafir", name: { yi: "\u05DE\u05E9\u05D4", en: "Moshe" } },
    { id: "gp-z-5", side: "zafir", name: { yi: "\u05D9\u05D5\u05D0\u05DC", en: "Yoel" } },
    { id: "gp-z-6", side: "zafir", name: { yi: "אסתר יענטא (גליק)", en: "Esther Yenta (Glick)" } },
    { id: "gp-z-7", side: "zafir", name: { yi: "יצחק אייזיק (ייצי)", en: "Yitzchak Isaac (Itzy)" } },
    { id: "gp-z-8", side: "zafir", name: { yi: "\u05DE\u05E8\u05D3\u05DB\u05D9 \u05DE\u05E2\u05E0\u05D3\u05DC", en: "Mordechai Mendel" } },
    { id: "gp-z-9", side: "zafir", name: { yi: "\u05D9\u05D5\u05E9\u05E2", en: "Shia" } },
    { id: "gp-e-1", side: "eisdorfer", name: { yi: "\u05DE\u05E9\u05D4 \u05D3\u05D5\u05D1", en: "Moshe Dov" }, parent: true },
    { id: "gp-e-3", side: "eisdorfer", name: { yi: "\u05D9\u05E9\u05E8\u05D0\u05DC", en: "Yisrael" } },
    { id: "gp-e-2", side: "eisdorfer", name: { yi: "\u05E7\u05DC\u05DE\u05DF", en: "Kalman" } },
    { id: "gp-e-4", side: "eisdorfer", name: { yi: "\u05D2\u05E2\u05E0\u05E2\u05E0\u05D3\u05D9\u05DC (\u05E4\u05D9\u05E9\u05D1\u05D9\u05D9\u05DF)", en: "Genendel (Fishbein)" } },
    { id: "gp-e-5", side: "eisdorfer", name: { yi: "\u05D7\u05D6\u05E7\u05D9", en: "Chesky" } },
    { id: "gp-e-6", side: "eisdorfer", name: { yi: '\u05E9\u05D1\u05D4 \u05E8\u05D1\u05E7\u05D4 \u05D7\u05D9\u05D4 \u05E2"\u05D4', en: 'Sheva Rivkah Chaya a"h' } },
    { id: "gp-e-7", side: "eisdorfer", name: { yi: "\u05D9\u05D5\u05D0\u05DC", en: "Yoel" } },
    { id: "gp-b-1", side: "breier", name: { yi: "לייבי", en: "Leiby" } },
    { id: "gp-b-2", side: "breier", name: { yi: "לייזער", en: "Lazer" } },
    { id: "gp-b-3", side: "breier", name: { yi: "הערשי", en: "Hershy" } },
    { id: "gp-b-4", side: "breier", name: { yi: "אסתר פערל (אייזדארפער)", en: "Esther Perl (Eisdorfer)" }, parent: true },
    { id: "gp-b-5", side: "breier", name: { yi: "מינדי (הערשקא)", en: "Mindy (Hersko)" } },
    { id: "gp-b-6", side: "breier", name: { yi: "גאלדי (פריעדמאן)", en: "Goldy (Friedman)" } },
    { id: "gp-b-7", side: "breier", name: { yi: "רחל לאה (שווארץ)", en: "Ruchel Leah (Schwartz)" } },
    { id: "gp-b-8", side: "breier", name: { yi: "שרה מלכי (בערקאוויטש)", en: "Sura Malky (Berkowitz)" } },
    { id: "gp-b-9", side: "breier", name: { yi: "דיני (לעווי)", en: "Dini (Lowy)" } }
  ];
  var ALL_SIBLINGS = [...SIBLINGS, ...GRAND_SIBLINGS];
  var SIDE_INFO = {
    shia: {
      accent: "#8B3A3A",
      strip: { yi: "\u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8", en: "Shia's siblings" },
      label: { yi: "\u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8 \u05E4\u05D5\u05DF \u05D9\u05D5\u05E9\u05E2", en: "Sibling of Shia" },
      parents: { yi: "\u05E7\u05D9\u05E0\u05D3 \u05E4\u05D5\u05DF \u05E8' \u05DE\u05EA\u05EA\u05D9\u05D4\u05D5 \u05D3\u05D5\u05D1 \u05D0\u05D5\u05DF \u05D7\u05E0\u05D4 \u05E4\u05D9\u05D9\u05D2\u05D0 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Child of R' Matisyahu Dov & Chana Faiga Hollender" },
      surname: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Hollender" },
      highlight: { yi: " \xB7 \u05D8\u05D0\u05D8\u05E2 \u05E4\u05D5\u05DF \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D5\u05DF \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1", en: " \xB7 Father of Avrum Yitzchok & Shloma Zev" }
    },
    yides: {
      accent: "#9A6B16",
      strip: { yi: "\u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8", en: "Yides's siblings" },
      label: { yi: "\u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8 \u05E4\u05D5\u05DF \u05D9\u05D5\u05D3\u05EA", en: "Sibling of Yides" },
      parents: { yi: "\u05E7\u05D9\u05E0\u05D3 \u05E4\u05D5\u05DF \u05E8' \u05DE\u05E9\u05D4 \u05D3\u05D5\u05D1 \u05D0\u05D5\u05DF \u05D0\u05E1\u05EA\u05E8 \u05E4\u05E2\u05E8\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Child of R' Moshe Dov & Esther Perl Eisdorfer" },
      surname: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" },
      highlight: { yi: " \xB7 \u05DE\u05D0\u05DE\u05E2 \u05E4\u05D5\u05DF \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D5\u05DF \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1", en: " \xB7 Mother of Avrum Yitzchok & Shloma Zev" }
    },
    hollender: {
      accent: "#8B3A3A",
      strip: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8, \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D8\u05D0\u05D8\u05E2'\u05E1 \u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8", en: "Hollender, Shia's father's siblings" },
      label: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 \u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8", en: "Hollender siblings" },
      parents: { yi: "\u05E7\u05D9\u05E0\u05D3 \u05E4\u05D5\u05DF \u05E8' \u05D9\u05E2\u05E7\u05D1 \u05D6\u05DC\u05DE\u05DF \u05D0\u05D5\u05DF \u05E4\u05E8\u05D5\u05DE\u05E2\u05D8 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Child of R' Yaakov Zalman & Frimet Hollender" },
      surname: { yi: "", en: "" },
      highlight: { yi: " \xB7 \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D8\u05D0\u05D8\u05E2", en: " \xB7 Shia's father" }
    },
    zafir: {
      accent: "#2F5D50",
      strip: { yi: "\u05D6\u05D0\u05E4\u05D9\u05E8, \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05DE\u05D0\u05DE\u05E2'\u05E1 \u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8", en: "Zafir, Shia's mother's siblings" },
      label: { yi: "\u05D6\u05D0\u05E4\u05D9\u05E8 \u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8", en: "Zafir siblings" },
      parents: { yi: "\u05E7\u05D9\u05E0\u05D3 \u05E4\u05D5\u05DF \u05E8' \u05D3\u05D5\u05D3 \u05D3\u05D5\u05D1 \u05D0\u05D5\u05DF \u05E8\u05D1\u05E7\u05D4 \u05D6\u05D0\u05E4\u05D9\u05E8", en: "Child of R' Dovid Dov & Rivkah Zafir" },
      surname: { yi: "", en: "" },
      highlight: { yi: " \xB7 \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05DE\u05D0\u05DE\u05E2", en: " \xB7 Shia's mother" }
    },
    eisdorfer: {
      accent: "#9A6B16",
      strip: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8, \u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D8\u05D0\u05D8\u05E2'\u05E1 \u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8", en: "Eisdorfer, Yides's father's siblings" },
      label: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D2\u05E2\u05E9\u05D5\u05D5\u05D9\u05E1\u05D8\u05E2\u05E8", en: "Eisdorfer siblings" },
      parents: { yi: `\u05E7\u05D9\u05E0\u05D3 \u05E4\u05D5\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D6"\u05DC \u05D0\u05D5\u05DF \u05D9\u05DB\u05D8 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8`, en: `Child of R' Avraham Yitzchak z"l & Yachet Eisdorfer` },
      surname: { yi: "", en: "" },
      highlight: { yi: " \xB7 \u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D8\u05D0\u05D8\u05E2", en: " \xB7 Yides's father" }
    },
    breier: {
      accent: "#3D5A73",
      strip: { yi: "ברייער, יודת'ס מאמע'ס געשוויסטער", en: "Breier, Yides's mother's siblings" },
      label: { yi: "ברייער געשוויסטער", en: "Breier siblings" },
      parents: { yi: 'קינד פון ר\' שלמה זאב ז"ל און חסיה פריידא תרצה ברייער', en: 'Child of R\' Shlomo Zev z"l & Chasya Freida Tirtza Breier' },
      surname: { yi: "", en: "" },
      highlight: { yi: " · יודת'ס מאמע", en: " · Yides's mother" }
    }
  };
  var GEN_SHORT = {
    6: { yi: "\u2605 \u05E6\u05D3\u05D9\u05E7\u05D9\u05DD \u05D0\u05D5\u05DF \u05D3\u05E2\u05E8 \u05D2\u05E2\u05DE\u05D9\u05D9\u05E0\u05D6\u05D0\u05DE\u05E2\u05E8 \u05D5\u05D5\u05D0\u05E8\u05E6\u05DC", en: "\u2605 Tzadikim & the shared root" },
    5: { yi: "\u05D0\u05D5\u05E8-\u05E2\u05DC\u05D8\u05E2\u05E8-\u05D6\u05D9\u05D9\u05D3\u05E2\u05E1", en: "3x great-grandparents" },
    4: { yi: "\u05E2\u05DC\u05D8\u05E2\u05E8-\u05E2\u05DC\u05D8\u05E2\u05E8-\u05D6\u05D9\u05D9\u05D3\u05E2\u05E1", en: "2x great-grandparents" },
    3: { yi: "\u05E2\u05DC\u05D8\u05E2\u05E8-\u05D6\u05D9\u05D9\u05D3\u05E2\u05E1 \u05D0\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2\u05E1", en: "Great-grandparents" },
    2: { yi: "\u05D6\u05D9\u05D9\u05D3\u05E2\u05E1 \u05D0\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2\u05E1", en: "Grandparents" },
    1: { yi: "\u05D8\u05D0\u05D8\u05E2 \u05D0\u05D5\u05DF \u05DE\u05D0\u05DE\u05E2", en: "Parents" },
    0: { yi: "\u05D0\u05D5\u05E0\u05D6\u05E2\u05E8\u05E2 \u05E7\u05D9\u05E0\u05D3\u05E2\u05E8", en: "Our children" }
  };
  // === 3. PEOPLE PROFILES (pop-up bios, portraits, and optional siblings[]) ===
  var PEOPLE = [
    // Generation 0: The Children
    {
      id: "avrum-yitzchok",
      branch: "shared",
      gen: 0,
      name: { yi: "\u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Avrum Yitzchok Hollender" },
      role: { yi: "\u05D0\u05D5\u05E0\u05D6\u05E2\u05E8 \u05D1\u05DB\u05D5\u05E8", en: "Eldest son" },
      dates: { yi: `\u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D9' \u05D0\u05DC\u05D5\u05DC \u05EA\u05E9\u05E2"\u05D7 / 21 \u05D0\u05D5\u05D9\u05D2\u05D5\u05E1\u05D8 2018`, en: "Born 10 Elul 5778 / August 21, 2018" },
      towns: { yi: "\u05DE\u05D0\u05E0\u05E1\u05D9, \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7", en: "Monsey, NY" },
      namesake: {
        yi: `\u05D4\u05D9\u05D9\u05E1\u05D8 \u05E0\u05D0\u05DA \u05D0\u05D5\u05E0\u05D6\u05E2\u05E8 \u05D6\u05D9\u05D9\u05D3\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D6"\u05DC`,
        en: `Named after our grandfather R' Avraham Yitzchak Eisdorfer z"l`
      },
      story: {
        yi: `\u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D8\u05E8\u05D0\u05D2\u05D8 \u05D3\u05E2\u05DD \u05E0\u05D0\u05DE\u05E2\u05DF \u05E4\u05D5\u05DF \u05D6\u05D9\u05D9\u05DF \u05E2\u05DC\u05D8\u05E2\u05E8-\u05D6\u05D9\u05D9\u05D3\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D6"\u05DC, \u05D5\u05D5\u05E2\u05DC\u05DB\u05E2\u05E8 \u05D0\u05D9\u05D6 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D0\u05D9\u05DF \u05D3\u05E2\u05D1\u05E8\u05E2\u05E6\u05D9\u05DF \u05E0\u05D0\u05DA \u05D3\u05E2\u05E8 \u05DE\u05DC\u05D7\u05DE\u05D4 \u05D0\u05D5\u05DF \u05D0\u05D5\u05D9\u05E4\u05D2\u05E2\u05D5\u05D5\u05D0\u05E7\u05E1\u05DF \u05E6\u05D5 \u05D6\u05D9\u05D9\u05DF \u05D0 \u05E9\u05D8\u05D0\u05DC\u05E6\u05E2\u05E8 \u05D0\u05D9\u05D3.`,
        en: `Avrum Yitzchok carries the name of his great-grandfather R' Avraham Yitzchak Eisdorfer z"l, born in postwar Debrecen in 1946.`
      },
      image: {
        src: "./photos/avrum-yitzchok.jpg",
        ratio: "1600/2400",
        alt: { yi: "\u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Avrum Yitzchok Hollender" },
        caption: { yi: "\u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Avrum Yitzchok Hollender" }
      }
    },
    {
      id: "zev",
      branch: "shared",
      gen: 0,
      name: { yi: "\u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Shloma Zev Hollender" },
      role: { yi: "\u05D0\u05D5\u05E0\u05D6\u05E2\u05E8 \u05E6\u05D5\u05D5\u05D9\u05D9\u05D8\u05E2\u05E8", en: "Our second" },
      dates: { yi: '\u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D8"\u05D5 \u05DB\u05E1\u05DC\u05D5 \u05EA\u05E9\u05E4"\u05D6 / 24 \u05E0\u05D0\u05D5\u05D5\u05E2\u05DE\u05D1\u05E2\u05E8 2026', en: "Born 15 Kislev 5787 / November 24, 2026" },
      towns: { yi: "\u05DE\u05D0\u05E0\u05E1\u05D9, \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7", en: "Monsey, NY" },
      namesake: {
        yi: `\u05D4\u05D9\u05D9\u05E1\u05D8 \u05E0\u05D0\u05DA \u05D6\u05D9\u05D9\u05DF \u05E2\u05DC\u05D8\u05E2\u05E8-\u05D6\u05D9\u05D9\u05D3\u05DF \u05E8' \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05D6"\u05DC`,
        en: 'Named after his great-grandfather Reb Shlomo Zev Breier z"l'
      },
      story: {
        yi: `\u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D4\u05D9\u05D9\u05E1\u05D8 \u05E0\u05D0\u05DA \u05D6\u05D9\u05D9\u05DF \u05E2\u05DC\u05D8\u05E2\u05E8-\u05D6\u05D9\u05D9\u05D3\u05DF \u05E8' \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05D6"\u05DC \u05E4\u05D5\u05DF \u05D0\u05D5\u05E0\u05D2\u05D0\u05E8\u05DF, \u05DE\u05D0\u05E0\u05D8\u05E8\u05E2\u05D0\u05DC \u05D0\u05D5\u05DF \u05D1\u05D0\u05E8\u05D0 \u05E4\u05D0\u05E8\u05E7.`,
        en: 'Shloma Zev is named after his great-grandfather Reb Shlomo Zev Breier z"l, of Hungary, Montreal, and Boro Park.'
      }
    },
    // Generation 1: Parents
    {
      id: "shia-yides",
      branch: "shared",
      gen: 1,
      name: { yi: "\u05D9\u05D5\u05E9\u05E2 \u05D0\u05D5\u05DF \u05D9\u05D5\u05D3\u05EA \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Shia & Yides Hollender" },
      role: { yi: "\u05D8\u05D0\u05D8\u05E2 \u05D0\u05D5\u05DF \u05DE\u05D0\u05DE\u05E2", en: "Parents (Hollender & Eisdorfer)" },
      towns: { yi: "\u05DE\u05D0\u05E0\u05E1\u05D9, \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7", en: "Monsey, NY" },
      story: {
        yi: "דא קומען צוזאמען אלע פיר גאלדענע צווייגן: האללענדער-פריעדמאן-לאקס, זאפיר-איימער, אייזדארפער-וועבער, און ברייער-וואלדמאן. און וואס איז אזוי וואונדערליך: יושע און יודת טרעפן זיך צוריק ביים בוטשאטשער רב! יודת הייסט נאך איר עלטער-באבע יודת וואלדמאן ע\"ה (1912-1991).",
        en: "Here all four branches come together. And amazingly, both Shia's and Yides's trees meet back at R' Yisrael Dov Laks and the Buczacz Rav! Yides is named after her maternal great-grandmother Yides Waldman (1912-1991)."
      }
    },
    // Generation 2: Grandparents
    {
      id: "matisyahu-hollender",
      branch: "hollender",
      gen: 2,
      name: { yi: "\u05E8' \u05DE\u05EA\u05EA\u05D9\u05D4\u05D5 \u05D3\u05D5\u05D1 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "R' Matisyahu Dov Hollender" },
      role: { yi: "\u05D6\u05D9\u05D9\u05D3\u05E2 (\u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D8\u05D0\u05D8\u05E2)", en: "Grandfather (Shia's father)" },
      towns: { yi: "\u05D5\u05D5\u05D9\u05DC\u05D9\u05D0\u05DE\u05E1\u05D1\u05D5\u05E8\u05D2, \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7", en: "Williamsburg, NY" },
      namesake: {
        yi: "גערופן נאך זיין באבע שרה האללענדער'ס ברודער הי\"ד וואס איז אומגעקומען אינעם קריג",
        en: "Named after his paternal grandmother Sarah Hollender's brother, who was killed in the Holocaust הי\"ד"
      },
      story: {
        yi: "\u05D6\u05D5\u05DF \u05E4\u05D5\u05DF \u05E8' \u05D9\u05E2\u05E7\u05D1 \u05D6\u05DC\u05DE\u05DF \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 \u05D0\u05D5\u05DF \u05E4\u05E8\u05D5\u05DE\u05E2\u05D8 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D5\u05D5\u05D9\u05D9\u05E1. \u05E4\u05D9\u05E8\u05D8 \u05D5\u05D5\u05D9\u05D9\u05D8\u05E2\u05E8 \u05D3\u05D9 \u05DE\u05e1\u05d5\u05e8\u05d4 \u05E4\u05D5\u05DF \u05E8\u05D0\u05D7\u05D0\u05D5\u05D5, \u05e4\u05e8\u05d9\u05e2\u05d3\u05de\u05d0\u05df \u05D0\u05D5\u05DF \u05DC\u05D0\u05E7\u05E1.",
        en: "Son of R' Yaakov Zalman Hollender & Frimet (Weiss), and carries on the Rahov Hollender, Friedman, and Laks family."
      }
    },
    {
      id: "chana-faiga-hollender",
      branch: "zafir",
      gen: 2,
      name: { yi: "\u05D7\u05E0\u05D4 \u05E4\u05D9\u05D9\u05D2\u05D0 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 (\u05D6\u05D0\u05E4\u05D9\u05E8)", en: "Chana Faiga Hollender (Zafir)" },
      role: { yi: "\u05D1\u05D0\u05D1\u05E2 (\u05D9\u05D5\u05E9\u05E2'\u05E1 \u05DE\u05D0\u05DE\u05E2)", en: "Grandmother (Shia's mother)" },
      towns: { yi: "\u05D5\u05D5\u05D9\u05DC\u05D9\u05D0\u05DE\u05E1\u05D1\u05D5\u05E8\u05D2, \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7", en: "Williamsburg, NY" },
      namesake: {
        yi: "\u05D4\u05D9\u05D9\u05E1\u05D8 \u05E0\u05D0\u05DA \u05D0\u05D9\u05E8 \u05E2\u05DC\u05D8\u05E2\u05E8-\u05D1\u05D0\u05D1\u05E2 \u05D7\u05E0\u05D4 \u05E4\u05D9\u05D9\u05D2\u05D0 (\u05DE\u05D0\u05DE\u05E2 \u05E4\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2 \u05D7\u05D9\u05D4 \u05E9\u05E8\u05D4 \u05D6\u05D0\u05E4\u05D9\u05E8)",
        en: "Named after her great-grandmother Chana Feiga (mother of Baba Chaya Sarah Zafir)"
      },
      story: {
        yi: "\u05D8\u05D0\u05DB\u05D8\u05E2\u05E8 \u05E4\u05D5\u05DF \u05E8' \u05D3\u05D5\u05D3 \u05D3\u05D5\u05D1 \u05D6\u05D0\u05E4\u05D9\u05E8 \u05D0\u05D5\u05DF \u05E8\u05D1\u05E7\u05D4 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8.",
        en: "Daughter of R' Dovid Dov Zafir & Rivkah (Eimer)."
      }
    },
    {
      id: "moshe-dov-eisdorfer",
      branch: "eisdorfer",
      gen: 2,
      name: { yi: "\u05E8' \u05DE\u05E9\u05D4 \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "R' Moshe Dov Eisdorfer" },
      role: { yi: "\u05D6\u05D9\u05D9\u05D3\u05E2 (\u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D8\u05D0\u05D8\u05E2)", en: "Grandfather (Yides's father)" },
      towns: { yi: "\u05DE\u05D0\u05E0\u05E1\u05D9, \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7", en: "Monsey, NY" },
      namesake: {
        yi: "הייסט דוב נאך זיין זיידן ר' דוב אייזדארפער הי\"ד, און דעם צוגעלייגטן נאמען משה נאכן ישמח משה",
        en: "Named Dov after his grandfather R' Dov Eisdorfer הי\"ד, with the added name Moshe after the Yismach Moshe"
      },
      story: {
        yi: `\u05D6\u05D5\u05DF \u05E4\u05D5\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D6"\u05DC \u05D0\u05D5\u05DF \u05D9\u05DB\u05D8 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D5\u05D5\u05E2\u05D1\u05E2\u05E8, \u05DE\u05D9\u05D8 \u05D0 \u05D9\u05D5\u05D7\u05E1 \u05E4\u05D5\u05DF \u05E4\u05D0\u05E4\u05D0, \u05D0\u05D5\u05E0\u05D2\u05D5\u05D5\u05D0\u05E8, \u05D7\u05D5\u05E1\u05D8, \u05D0\u05D5\u05DF \u05D3\u05E2\u05DD \u05E8\u05DE"\u05D0, \u05DE\u05D4\u05E8"\u05DC, \u05E9"\u05DA \u05D0\u05D5\u05DF \u05E8\u05E9"\u05D9.`,
        en: `Son of R' Avraham Yitzchak Eisdorfer z"l & Yachet (Weber), from Debrecen, Ungv\xE1r, Chust, and Pupa.`
      }
    },
    {
      id: "esther-perl-eisdorfer",
      branch: "breuer",
      gen: 2,
      name: { yi: "\u05D0\u05E1\u05EA\u05E8 \u05E4\u05E2\u05E8\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 (\u05D1\u05E8\u05D9\u05D9\u05E2\u05E8)", en: "Esther Perl Eisdorfer (Breier)" },
      role: { yi: "\u05D1\u05D0\u05D1\u05E2 (\u05D9\u05D5\u05D3\u05EA'\u05E1 \u05DE\u05D0\u05DE\u05E2)", en: "Grandmother (Yides's mother)" },
      towns: { yi: "\u05DE\u05D0\u05E0\u05E1\u05D9, \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7", en: "Monsey, NY" },
      story: {
        yi: `\u05D8\u05D0\u05DB\u05D8\u05E2\u05E8 \u05E4\u05D5\u05DF \u05E8' \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05D6"\u05DC \u05D0\u05D5\u05DF \u05D7\u05E1\u05D9\u05D0 \u05E4\u05E8\u05D9\u05D9\u05D3\u05D0 \u05EA\u05E8\u05E6\u05D4 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D5\u05D5\u05D0\u05DC\u05D3\u05DE\u05D0\u05DF.`,
        en: 'Daughter of Reb Shlomo Zev Breier z"l & Chasya Freida Tirtza (Waldman).'
      }
    },
    // Generation 3: Great-Grandparents (8 individual profiles; add more siblings anytime)
    {
      "id": "yaakov-zalman-hollender",
      "branch": "hollender",
      "gen": 3,
      "name": {
        "yi": "ר' יעקב זלמן האללענדער",
        "en": "R' Yaakov Zalman Hollender"
      },
      "role": {
        "yi": "עלטער-זיידע (האללענדער)",
        "en": "Great-grandfather (Hollender)"
      },
      "towns": {
        "yi": "וויליאמסבורג, ניו יארק",
        "en": "Williamsburg, NY"
      },
      "namesake": {
        "yi": "זיידע ר' יעקב זלמן הייסט נאך זיין אייגענעם זיידן ר' יעקב זלמן האללענדער פון ראחאוו!",
        "en": "Zeide R' Yaakov Zalman is named after his own grandfather R' Yaakov Zalman Hollender of Rahov!"
      },
      "siblings": [
        {
          "yi": "ישראל משה ע\"ה",
          "en": "Yisroel Moshe z\"l"
        },
        {
          "yi": "דוד",
          "en": "Dovid"
        },
        {
          "yi": "יודל",
          "en": "Yidel"
        }
      ],
      "story": {
        "yi": "זון פון ר' אליקים צבי (געציל) און שרה האללענדער. האט חתונה געהאט מיט פרומעט (ווייס) און אויפגעשטעלט א שיינע משפחה אין וויליאמסבורג.",
        "en": "Son of R' Elyakim Tzvi (Getzil) & Sarah Hollender. Married Frimet (Weiss) and raised a warm family in Williamsburg."
      }
    },
    {
      "id": "frimet-hollender",
      "branch": "hollender",
      "gen": 3,
      "name": {
        "yi": "פרומעט האללענדער (ווייס)",
        "en": "Frimet Hollender (Weiss)"
      },
      "role": {
        "yi": "עלטער-באבע (געבוירן ווייס)",
        "en": "Great-grandmother (Weiss)"
      },
      "towns": {
        "yi": "וויליאמסבורג, ניו יארק",
        "en": "Williamsburg, NY"
      },
      "siblings": [
        {
          "yi": "יצחק ווייס",
          "en": "Yitzchok Weiss"
        },
        {
          "yi": "יוסף חיים ווייס",
          "en": "Yosef Chaim Weiss"
        },
        {
          "yi": "זישא ווייס",
          "en": "Zisha Weiss"
        },
        {
          "yi": "פייגי בערגער",
          "en": "Faigy Berger"
        }
      ],
      "namesake": {
        "yi": "הייסט נאך איר באבע פרומעט גוטמאן, די מאמע פון איר מאמע בריינדל לאה",
        "en": "Named after her maternal grandmother Frimet Guttman, her mother Breindel Leah's mother"
      },
      "story": {
        "yi": "טאכטער פון ר' מרדכי צבי (הערש) הכהן ווייס (זון פון ר' יוסף חיים הכהן ווייס) און בריינדל לאה ווייס (גוטמאן) (טאכטער פון ר' יצחק גוטמאן און פרומעט גוטמאן). געבוירן ווייס, ווייב פון ר' יעקב זלמן האללענדער אין וויליאמסבורג. באבע פרומעט הייסט נאך איר באבע פרומעט גוטמאן, די מאמע פון איר מאמע בריינדל לאה.",
        "en": "Daughter of R' Mordechai Tzvi (Hersh) HaKohen Weiss (son of R' Yosef Chaim HaKohen Weiss) & Breindel (Brandel) Leah Weiss (Guttman) (daughter of R' Yitzchok & Frimet Guttman). Born Weiss, wife of R' Yaakov Zalman Hollender in Williamsburg. Baba Frimet is named after her maternal grandmother Frimet Guttman, her mother Breindel Leah's mother."
      }
    },
    {
      "id": "mordechai-hersh-weiss",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "ר' מרדכי צבי (הערש) הכהן ווייס און בריינדל לאה ווייס (גוטמאן)",
        "en": "R' Mordechai Tzvi (Hersh) HaKohen Weiss & Breindel (Brandel) Leah Weiss (Guttman)"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע (ווייס)",
        "en": "2x Great-grandparents (Weiss)"
      },
      "dates": {
        "yi": "ר' מרדכי צבי: נפטר י\"א תשרי תשנ\"ו (5 אקטאבער 1995) · בריינדל לאה (גוטמאן): געבוירן ארום תרע\"ז (1916-1917), נפטר י\"א סיון תשנ\"ח (5 יוני 1998), 81 יאר אלט",
        "en": "R' Mordechai Tzvi: niftar 11 Tishrei 5756 (Oct 5, 1995) · Breindel Leah (Guttman): born ~1916-1917, niftar 11 Sivan 5758 (June 5, 1998), age 81"
      },
      "yahrzeit": {
        "yi": "ר' מרדכי צבי: י\"א תשרי · בריינדל לאה: י\"א סיון",
        "en": "R' Mordechai Tzvi: 11 Tishrei · Breindel Leah: 11 Sivan"
      },
      "towns": {
        "yi": "סאטמאר → קרית יואל (ר' מרדכי צבי: ב 12 - 41 · בריינדל לאה: א 30 - 40)",
        "en": "Satmar → Kiryas Yoel (R' Mordechai Tzvi: ב 12 - 41 · Breindel Leah: א 30 - 40)"
      },
      "story": {
        "yi": "עלטערן פון פרומעט האללענדער (ווייס). ר' מרדכי צבי (הערש) הכהן ווייס איז געווען א כהן, פון סאטמאר, א זון פון ר' יוסף חיים הכהן ווייס. ער איז נפטר געווארן י\"א תשרי תשנ\"ו (5 אקטאבער 1995) און ליגט אין קרית יואל. אונטן אויף זיין מצבה איז דא א הזכרה פאר משפחה וואס איז אומגעקומען הי\"ד. בריינדל (ברענדל) לאה ווייס (גוטמאן) איז געווען א טאכטער פון ר' יצחק גוטמאן און פרומעט גוטמאן. זי איז געבוירן געווארן ארום 1916-1917, נפטר געווארן י\"א סיון תשנ\"ח (5 יוני 1998) צו 81 יאר, און ליגט אין קרית יואל. זייער טאכטער פרומעט הייסט נאך איר באבע פרומעט גוטמאן.",
        "en": "Parents of Frimet Hollender (Weiss). R' Mordechai Tzvi (Hersh) HaKohen Weiss was a Kohen from Satmar, a son of R' Yosef Chaim HaKohen Weiss. He was niftar 11 Tishrei 5756 (Oct 5, 1995) and is buried in Kiryas Yoel (section ב, row 12, grave 41). The base of his matzeiva carries a memorial for family members who were killed הי\"ד. Breindel (Brandel) Leah Weiss (Guttman) was a daughter of R' Yitzchok Guttman and Frimet Guttman. She was born around 1916-1917, was niftar 11 Sivan 5758 (June 5, 1998) at age 81, and is buried in Kiryas Yoel (section א, row 30, grave 40). Their daughter Frimet is named after her grandmother Frimet Guttman."
      }
    },
    {
      "id": "dovid-dov-zafir",
      "branch": "zafir",
      "gen": 3,
      "name": {
        "yi": "ר' דוד דוב זאפיר",
        "en": "R' Dovid Dov Zafir"
      },
      "role": {
        "yi": "עלטער-זיידע (זאפיר)",
        "en": "Great-grandfather (Zafir)"
      },
      "towns": {
        "yi": "וויליאמסבורג, ניו יארק",
        "en": "Williamsburg, NY"
      },
      "siblings": [
        {
          "yi": "יענקל",
          "en": "Yankel"
        }
      ],
      "story": {
        "yi": "זון פון ר' חיים און באבע חיה שרה זאפיר. האט חתונה געהאט מיט רבקה (איימער) פון בני ברק.",
        "en": "Son of R' Chaim & Baba Chaya Sarah Zafir. Married Rivkah (Eimer) of Bnei Brak."
      }
    },
    {
      "id": "rivkah-zafir",
      "branch": "zafir",
      "gen": 3,
      "name": {
        "yi": "רבקה זאפיר (איימער)",
        "en": "Rivkah Zafir (Eimer)"
      },
      "role": {
        "yi": "עלטער-באבע (געבוירן איימער)",
        "en": "Great-grandmother (Eimer)"
      },
      "towns": {
        "yi": "בני ברק → וויליאמסבורג, ניו יארק",
        "en": "Bnei Brak → Williamsburg, NY"
      },
      "siblings": [
        {
          "yi": "פייגי (מיללער)",
          "en": "Faigy (Miller)"
        }
      ],
      "story": {
        "yi": "טאכטער פון ר' יהושע און אסתר יענטא איימער פון בני ברק, ווייב פון ר' דוד דוב זאפיר.",
        "en": "Daughter of R' Shia & Esther Yenta Eimer of Bnei Brak, wife of R' Dovid Dov Zafir."
      }
    },
    {
      "id": "avraham-yitzchak-eisdorfer",
      "branch": "eisdorfer",
      "gen": 3,
      "name": {
        "yi": "ר' אברהם יצחק אייזדארפער ז\"ל",
        "en": "R' Avraham Yitzchak Eisdorfer z\"l"
      },
      "role": {
        "yi": "עלטער-זיידע (אייזדארפער)",
        "en": "Great-grandfather (Eisdorfer)"
      },
      "dates": {
        "yi": "געבוירן כ\"א ניסן תש\"ו / 22 אפריל 1946 דעברעצין, נפ' כ\"ב אדר א' תשע\"א (26 פעברואר 2011)",
        "en": "Born Apr 22, 1946 Debrecen, d. 22 Adar I 5771 (Feb 26, 2011)"
      },
      yahrzeit: { yi: "כ\"ב אדר א'", en: "22 Adar I" },
      "towns": {
        "yi": "דעברעצין (32a Simonffy utca) → ניו יארק",
        "en": "Debrecen (32a Simonffy utca) → New York"
      },
      "namesake": {
        "yi": "אונזער אברהם יצחק הייסט נאך אים!",
        "en": "Our Avrum Yitzchok is named after him!"
      },
      "story": {
        "yi": "געבוירן אין דעברעצין, אונגארן (ציווילער נאמען: טיבאר) גלייך נאך דער מלחמה, זון פון ר' דוב הי\"ד און באבע רחל (לעבאוויטש). האט חתונה געהאט מיט יכט (וועבער).",
        "en": "Born in Debrecen, Hungary right after WWII (civil name Tibor), son of R' Dov Hy\"d and Bubby Rachel (Lebovits). Married Yachet (Weber)."
      }
    },
    {
      "id": "yachet-eisdorfer",
      "branch": "eisdorfer",
      "gen": 3,
      "name": {
        "yi": "יכט אייזדארפער (וועבער)",
        "en": "Yachet Eisdorfer (Weber)"
      },
      "role": {
        "yi": "עלטער-באבע (געבוירן וועבער)",
        "en": "Great-grandmother (Weber)"
      },
      "towns": {
        "yi": "ניו יארק",
        "en": "New York"
      },
      "story": {
        "yi": "טאכטער פון ר' אברהם יודא און רחל (טעללער) וועבער (מבוני קהילת פאפא, יחוס צום רמ\"א, מהר\"ל, ש\"ך און רש\"י), ווייב פון ר' אברהם יצחק אייזדארפער ז\"ל.",
        "en": "Daughter of R' Avraham Yuda & Ruchel (Teller) Weber (early builders of Pupa, with lineage to the Rema, Maharal, Shach, and Rashi), wife of R' Avraham Yitzchak Eisdorfer z\"l."
      }
    },
    {
      "id": "shlomo-zev-breuer",
      "branch": "breuer",
      "gen": 3,
      "name": {
        "yi": "ר' שלמה זאב ברייער ז\"ל",
        "en": "R' Shlomo Zev Breier z\"l"
      },
      "role": {
        "yi": "עלטער-זיידע (ברייער)",
        "en": "Great-grandfather (Breier)"
      },
      "dates": {
        "yi": "ארום תרפ\"ח (1928) אונגארן, נפ' אקטאבער 2021 (תשפ\"ב), באערדיגט קרית יואל",
        "en": "~1928 Hungary, d. Oct 2021 (buried Kiryas Yoel)"
      },
      "towns": {
        "yi": "אונגארן → מאנטרעאל → בארא פארק → קרית יואל",
        "en": "Hungary → Montreal → Boro Park → Kiryas Yoel"
      },
      "namesake": {
        "yi": "אונזער שלמה זאב טראגט זיין נאמען!",
        "en": "Our Shloma Zev carries his name!"
      },
      "story": {
        "yi": "געבוירן אין אונגארן. אלס בחור איז ער ארויס פון אונגארן אויף דער לעצטער שיף פאר די מלחמה, מיט די ברכה פונעם סאטמארן רבי'ן. דאס רוב פון זיין לעבן האט ער געוואוינט אין מאנטרעאל (וואו זיין ברודער ר' חיים יוסף האט אויך געוואוינט), וואו ער איז געווען באקאנט אלס א גרויסער מתמיד און א איד מיט יראת שמים און חסידות. ארום 15 יאר פאר זיין פטירה האט ער זיך אריבערגעצויגן קיין בארא פארק, וואו ער האט פארברענגט זיינע טעג אין לערנען, געזאגט שיעורים אינעם סאטמארן בית המדרש און געדאווענט אינעם וואלקאנער בית המדרש אויף 57סטע גאס. נפטר געווארן אקטאבער 2021, 93 יאר אלט, און באערדיגט אין קרית יואל.",
        "en": "Born in Hungary. As a bachur he left Hungary on the last boat before the war, with the Satmar Rebbe's bracha. He lived most of his life in Montreal (alongside his brother R' Chaim Yosef), where he was known for his hasmada in learning and for his yiras Shamayim and chassidus. About 15 years before his petirah he moved to Boro Park, where he spent his days learning, gave shiurim in the Satmar Beis Medrash, and davened at the Volkoner Beis Medrash on 57th Street. He was niftar in October 2021 at 93, and is buried in Kiryas Yoel."
      }
    },
    {
      "id": "fraida-breuer",
      "branch": "breuer",
      "gen": 3,
      "name": {
        "yi": "חסיה פריידא תרצה ברייער (וואלדמאן)",
        "en": "Chasya Freida Tirtza Breier (Waldman)"
      },
      "role": {
        "yi": "עלטער-באבע (געבוירן וואלדמאן)",
        "en": "Great-grandmother (Waldman)"
      },
      "towns": {
        "yi": "מאנטרעאל → בארא פארק",
        "en": "Montreal → Boro Park"
      },
      "siblings": [
        {
          "yi": "ר' שמחה וואלדמאן ז\"ל",
          "en": "R' Simcha Waldman z\"l"
        }
      ],
      "story": {
        "yi": "טאכטער פון ר' חיים און יהודית וואלדמאן, ווייב פון ר' שלמה זאב ברייער ז\"ל. איר ברודער ר' שמחה וואלדמאן ז\"ל איז נפטר געווארן ט' ניסן תשע\"ו (אפריל 2016) און ליגט אין קרית יואל.",
        "en": "Daughter of R' Chaim & Yides Waldman, wife of R' Shlomo Zev Breier z\"l. Her brother R' Simcha Waldman z\"l was niftar 9 Nissan 5776 (April 2016) and is buried in Kiryas Yoel."
      }
    },
    {
      "id": "chaim-waldman",
      "branch": "breuer",
      "gen": 4,
      "name": {
        "yi": "ר' חיים און יהודית (דייטש) וואלדמאן",
        "en": "R' Chaim & Yides (Deutsch) Waldman"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע (וואלדמאן)",
        "en": "2x Great-grandparents (Waldman)"
      },
      "dates": {
        "yi": "ר' חיים: געב' ב' טבת תרע\"ד (31 דעצעמבער 1913) · יהודית (דייטש): געב' ב' ניסן תרע\"ב (20 מערץ 1912), נפ' כ\"ט אב תשנ\"א (9 אויגוסט 1991) · חתונה: ארום 1938",
        "en": "R' Chaim: b. Dec 31, 1913 · Yides (Deutsch): b. Mar 20, 1912, d. Aug 9, 1991 · married circa 1938"
      },
      "yahrzeit": {
        "yi": "יהודית (דייטש): כ\"ט אב",
        "en": "Yides (Deutsch): 29 Av"
      },
      "towns": {
        "yi": "מיהאפאלווא, רומעניע (ר' חיים, געבורט) · סיגעט, רומעניע (יהודית, געבורט; חתונה) · מאנטרעאל, קאנאדע (יהודית, פטירה) · סעינט סאפי, קוויבעק (יהודית, קבורה)",
        "en": "Mihafolvo, Romania (R' Chaim, birth) · Sighet, Romania (Yides, birth; marriage) · Montreal, Quebec (Yides, passing) · Sainte-Sophie, Quebec (Yides, burial)"
      },
      "siblings": [
        {
          "yi": "מרדכי וואלדמאן (געב' 1910)",
          "en": "Mordche Waldman (b. 1910)"
        }
      ],
      "story": {
        "yi": "עלטערן פון חסיה פריידא תרצה (וואלדמאן) ברייער און פון ר' שמחה וואלדמאן ז\"ל. ר' חיים וואלדמאן איז געבוירן געווארן דעם 31סטן דעצעמבער 1913 אין מיהאפאלווא, רומעניע. ער האט חתונה געהאט מיט יהודית (דייטש) ארום 1938 אין סיגעט, רומעניע. זיינע עלטערן זענען געווען ר' זלמן לייב און חיה פערל (גרינבוים) וואלדמאן הי\"ד. זייער אור-אייניקל יודת האללענדער הייסט נאך יהודית וואלדמאן. יהודית (דייטש) וואלדמאן איז געבוירן געווארן ב' ניסן תרע\"ב (20 מערץ 1912) אין סיגעט, רומעניע. זי איז נפטר געווארן כ\"ט אב תשנ\"א (9 אויגוסט 1991) אין מאנטרעאל, קוויבעק, און ליגט אין סעינט סאפי, קוויבעק. אירע עלטערן: יעקב (יאקאב) דייטש איז געבוירן געווארן י\"ז אב תרמ\"ה (29 יולי 1885) אין סיגעט, און איז געווען א בעל מלאכה. ער האט חתונה געהאט מיט מינדל (באש) דעם 16טן יוני 1910 אין סיגעט, און איז נפטר געווארן כ\"ז אייר תש\"ד (20 מאי 1944) אין סיגעט. מינדל (באש) איז געבוירן געווארן י\"ז אייר תרנ\"א (25 מאי 1891) אין סיגעט, און איז נפטר געווארן אין סיגעט.",
        "en": "Parents of Chasya Freida Tirtza (Waldman) Breier and of R' Simcha Waldman z\"l. R' Chaim Waldman was born December 31, 1913 in Mihafolvo, Romania. He married Yides (Deutsch) around 1938 in Sighet, Romania. His parents were R' Zalmen Leib & Chaya Perel (Greenbaum) Waldman הי\"ד. Their great-granddaughter Yides Hollender is named after Yides Waldman. Yides (Deutsch) Waldman was born March 20, 1912 in Sighet, Romania. She passed away August 9, 1991 in Montreal, Quebec, and is buried in Sainte-Sophie, Quebec. Her parents: Yakov (Jakob) Deutsch was born July 29, 1885 in Sighet, and was a tradesman. He married Mindel (Basch) on June 16, 1910 in Sighet, and passed away May 20, 1944 in Sighet. Mindel (Basch) was born May 25, 1891 in Sighet, and passed away in Sighet."
      }
    },
    {
      "id": "zalmen-leib-waldman",
      "branch": "breuer",
      "gen": 5,
      "name": {
        "yi": "ר' זלמן לייב און חיה פערל (גרינבוים) וואלדמאן הי\"ד",
        "en": "R' Zalmen Leib & Chaya Perel (Greenbaum) Waldman הי\"ד"
      },
      "role": {
        "yi": "אור-עלטער-עלטער-זיידע און באבע (וואלדמאן)",
        "en": "3x Great-grandparents (Waldman)"
      },
      "dates": {
        "yi": "ר' זלמן לייב: תרמ\"ח-תש\"ד (1888-1944) · חיה פערל (גרינבוים): געב' כ\"ה תשרי תרמ\"ג (8 אקטאבער 1882), נפ' תש\"ד (1944)",
        "en": "R' Zalmen Leib: 1888-1944 · Chaya Perel (Greenbaum): 1882-1944"
      },
      "towns": {
        "yi": "ר' זלמן לייב: ביסטריץ, רומעניע (געבורט) · חיה פערל: האדנאנאש, אונגארן (געבורט)",
        "en": "R' Zalmen Leib: Bistritz (Bistrița), Romania (birth) · Chaya Perel: Hajdúnánás, Hungary (birth)"
      },
      "story": {
        "yi": "עלטערן פון ר' חיים וואלדמאן (געבוירן 1913 אין מיהאפאלווא, רומעניע) און פון זיין ברודער מרדכי וואלדמאן (געבוירן 1910). ר' זלמן לייב וואלדמאן איז געבוירן געווארן אין 1888 אין ביסטריץ, רומעניע, און איז געווען א סוחר. חיה פערל (גרינבוים) איז געבוירן געווארן דעם 8טן אקטאבער 1882 אין האדנאנאש, אונגארן, א טאכטער פון ר' יוסף און ראזא פרומעט רחל (בראון) גרינבוים. ביידע זענען אומגעקומען על קידוש השם אין אוישוויץ אין 1944. ר' זלמן לייב איז איבערגעגעבן געווארן צו יד ושם דורך זיין שוואגער ברוך גרינבוים.",
        "en": "Parents of R' Chaim Waldman (born 1913 in Mihafolvo, Romania) and of his brother Mordche Waldman (born 1910). R' Zalmen Leib Waldman was born in 1888 in Bistritz (Bistrița), Romania, and was a merchant. Chaya Perel (Greenbaum) was born October 8, 1882 in Hajdúnánás, Hungary, a daughter of R' Yosef & Roza Frimet Rachel (Braun) Greenbaum. Both were murdered in Auschwitz in 1944. R' Zalmen Leib was reported to Yad Vashem by his brother-in-law Baruch Grinbaum."
      }
    },
    {
      "id": "yosef-greenbaum",
      "branch": "breuer",
      "name": {
        "yi": "ר' יוסף און ראזא פרומעט רחל (בראון) גרינבוים",
        "en": "R' Yosef & Roza Frimet Rachel (Braun) Greenbaum"
      },
      "role": {
        "yi": "עלטערן פון חיה פערל (גרינבוים) וואלדמאן הי\"ד",
        "en": "Parents of Chaya Perel (Greenbaum) Waldman הי\"ד"
      },
      "dates": {
        "yi": "ר' יוסף: געב' י\"א תשרי תרט\"ו (3 אקטאבער 1854), נפ' כ\"ה תמוז תרע\"ה (7 יולי 1915) · ראזא פרומעט רחל (בראון): געב' י\"ח אייר תרי\"ג (26 מאי 1853)",
        "en": "R' Yosef: b. Oct 3, 1854, d. Jul 7, 1915 · Roza Frimet Rachel (Braun): b. May 26, 1853"
      },
      "yahrzeit": {
        "yi": "ר' יוסף: כ\"ה תמוז",
        "en": "R' Yosef: 25 Tamuz"
      },
      "towns": {
        "yi": "ר' יוסף: האדנאנאש, אונגארן (געבורט און קבורה) · ראזא פרומעט רחל (בראון): נירמיהאלדי, אונגארן (געבורט)",
        "en": "R' Yosef: Hajdúnánás, Hungary (birth and burial) · Roza Frimet Rachel (Braun): Nyírmihálydi, Hungary (birth)"
      },
      "story": {
        "yi": "עלטערן פון חיה פערל (גרינבוים) וואלדמאן הי\"ד, וואס איז געבוירן געווארן דעם 8טן אקטאבער 1882 אין האדנאנאש, אונגארן. ר' יוסף (יאזשעף) גרינבוים איז געבוירן געווארן י\"א תשרי תרט\"ו (3 אקטאבער 1854) אין האדנאנאש, געווען א רב אין האדנאנאש, און האט מחבר געווען דעם ספר הכרמל. ער איז נפטר געווארן און געקומען צו קבורה כ\"ה תמוז תרע\"ה (7 יולי 1915). זיין ווייב ראזא פרומעט רחל (בראון) איז געבוירן געווארן י\"ח אייר תרי\"ג (26 מאי 1853) אין נירמיהאלדי, אונגארן. ר' יוסף'ס עלטערן זענען געווען מרדכי (מארצעל) און פערל (פרידלענדער) גרינבוים.",
        "en": "Parents of Chaya Perel (Greenbaum) Waldman הי\"ד, who was born October 8, 1882 in Hajdúnánás, Hungary. R' Yosef (József) Greenbaum was born October 3, 1854 in Hajdúnánás, was a rabbi in Hajdúnánás, and wrote the sefer HaCarmel (הכרמל). He passed away and was buried on July 7, 1915. His wife Roza Frimet Rachel (Braun) was born May 26, 1853 in Nyírmihálydi, Hungary. R' Yosef's parents were Mordechai (Marczell) & Perel (Friedlander) Grünbaum."
      }
    },
    {
      "id": "mordechai-grunbaum",
      "branch": "breuer",
      "name": {
        "yi": "מרדכי (מארצעל) און פערל (פרידלענדער) גרינבוים",
        "en": "Mordechai (Marczell) & Perel (Friedlander) Grünbaum"
      },
      "role": {
        "yi": "עלטערן פון ר' יוסף גרינבוים",
        "en": "Parents of R' Yosef Greenbaum"
      },
      "dates": {
        "yi": "מרדכי: געב' תקפ\"ד (1824), נפ' ט\"ז תשרי תר\"ע (1 אקטאבער 1909) · פערל (פרידלענדער): געב' תקצ\"ו (1836)",
        "en": "Mordechai: b. 1824, d. Oct 1, 1909 · Perel (Friedlander): b. 1836"
      },
      "yahrzeit": {
        "yi": "מרדכי: ט\"ז תשרי",
        "en": "Mordechai: 16 Tishrei"
      },
      "towns": {
        "yi": "מרדכי: טעגלאש, אונגארן (געבורט) · האדנאנאש, אונגארן (קבורה) · פערל: האדנאנאש, אונגארן (געבורט)",
        "en": "Mordechai: Téglás, Hungary (birth) · Hajdúnánás, Hungary (burial) · Perel: Hajdúnánás, Hungary (birth)"
      },
      "story": {
        "yi": "עלטערן פון ר' יוסף גרינבוים, דער רב פון האדנאנאש און מחבר פון ספר הכרמל. מרדכי (מארצעל) גרינבוים איז געבוירן געווארן אין 1824 אין טעגלאש, אונגארן, און איז נפטר געווארן ט\"ז תשרי תר\"ע (1 אקטאבער 1909). ער ליגט אין האדנאנאש. זיין ווייב פערל (דזשארדזשי) גרינבוים (פארקאש-פרידלענדער) איז געבוירן געווארן אין 1836 אין האדנאנאש, אונגארן.",
        "en": "Parents of R' Yosef Greenbaum, the rabbi of Hajdúnánás and author of the sefer HaCarmel. Mordechai (Marczell) Grünbaum was born in 1824 in Téglás, Hungary, and passed away October 1, 1909. He is buried in Hajdúnánás. His wife Perel (Györgyi) Grünbaum (Farkas-Friedlander) was born in 1836 in Hajdúnánás, Hungary."
      }
    },
    // Generation 4: 2x Great-Grandparents
    {
      "id": "getzil-sarah-hollender",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "ר' אליקים צבי (געציל) און שרה (פריעדמאן) האללענדער",
        "en": "R' Elyakim Tzvi (Getzil) & Sarah (Friedman) Hollender"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און עלטער-עלטער-באבע",
        "en": "2x Great-grandparents (Hollender / Friedman)"
      },
      "dates": {
        "yi": "ר' געציל: ארום תרפ\"ח (~1928), נפ' כ\"א כסלו תשנ\"ז (1997) · שרה: געב' י\"ד שבט תרפ\"ט (25 יאנואר 1929), נפ' כ\"ו ניסן תשע\"ה (15 אפריל 2015)",
        "en": "R' Getzil: ~1928, d. 21 Kislev 5757 (1997) · Sarah: b. Jan 25, 1929, d. 26 Nissan 5775 (Apr 15, 2015)"
      },
      "yahrzeit": {
        "yi": "ר' געציל: כ\"א כסלו · שרה: כ\"ו ניסן",
        "en": "R' Getzil: 21 Kislev · Sarah: 26 Nissan"
      },
      "towns": {
        "yi": "ראחאוו (מאראמאראש) → קרית יואל (#1732, #1211)",
        "en": "Rahov (Maramures) → Kiryas Yoel (#1732, #1211)"
      },
      "story": {
        "yi": "ר' אליקים צבי (געציל) האללענדער פון ראחאוו (זון פון ר' ישראל משה און אלטא גאלדא הי\"ד) און שרה געבוירן פריעדמאן (טאכטער פון ר' מרדכי פריעדמאן און גיטל לאקס). זיין מצבה אין קרית יואל (#1732) האט אנטפלעקט אונזער האללענדער-שטעטל ראחאוו, און דורך באבע שרה (#1211) קומט די האללענדער-משפחה צו ר' אברהם דוד לאקס הי\"ד און דעם בוטשאטשער רב! זייער אייניקל ר' מתתיהו דוב האללענדער הייסט נאך באבע שרה'ס ברודער הי\"ד וואס איז אומגעקומען אינעם קריג. זייער אור-אייניקל שרה האללענדער, טאכטער פון ר' מתתיהו דוב, הייסט נאך באבע שרה.",
        "en": "R' Elyakim Tzvi (Getzil) Hollender of Rahov (son of R' Yisrael Moshe & Alta Golda Hy\"d) and Sarah (Friedman) (daughter of R' Mordechai Friedman & Gittel Laks). His Kiryas Yoel matzeiva (#1732) revealed the Hollender hometown of Rahov, and through Bubby Sarah (#1211) the Hollender family traces back to R' Avraham David Laks Hy\"d and the Buczacz Rav! Their grandson R' Matisyahu Dov Hollender is named after Bubby Sarah's brother, who was killed in the Holocaust הי\"ד. Their great-granddaughter Sarah Hollender, daughter of R' Matisyahu Dov, is named after Bubby Sarah."
      }
    },
    {
      "id": "getzil-hollender",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "ר' אליקים צבי (געציל) האללענדער",
        "en": "R' Elyakim Tzvi (Getzil) Hollender"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע (ראחאוו)",
        "en": "2x Great-grandfather (from Rahov)"
      },
      "dates": {
        "yi": "געב' ארום תרפ\"ח (~1928), נפ' כ\"א כסלו תשנ\"ז (1997)",
        "en": "b. ~1928, d. 21 Kislev 5757 (1997)"
      },
      "yahrzeit": {
        "yi": "כ\"א כסלו",
        "en": "21 Kislev"
      },
      "towns": {
        "yi": "ראחאוו (מאראמאראש) → קרית יואל (#1732)",
        "en": "Rahov (Maramureș) → Kiryas Yoel (#1732)"
      },
      "namesake": {
        "yi": "זיין אור-אייניקל אליקים צבי (הערשי) האללענדער הייסט נאך אים",
        "en": "His great-grandson Elyakim Tzvi (Hershy) Hollender is named after him"
      },
      "story": {
        "yi": "די מצבה אין קרית יואל (#1732) האט אנטפלעקט אונזער האללענדער-שטעטל ראחאוו און צוויי פריערדיגע דורות ביז ר' יעקב זלמן האללענדער!",
        "en": "His Kiryas Yoel matzeiva (#1732) showed us the Hollender hometown of Rahov and two earlier generations back to R' Yaakov Zalman Hollender!"
      }
    },
    {
      "id": "sarah-hollender",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "שרה האללענדער (פריעדמאן)",
        "en": "Sarah Hollender (Friedman)"
      },
      "role": {
        "yi": "עלטער-עלטער-באבע",
        "en": "2x Great-grandmother"
      },
      "dates": {
        "yi": "געב' י\"ד שבט תרפ\"ט (25 יאנואר 1929), נפ' כ\"ו ניסן תשע\"ה (15 אפריל 2015)",
        "en": "b. Jan 25, 1929, d. 26 Nissan 5775 (Apr 15, 2015)"
      },
      "yahrzeit": {
        "yi": "כ\"ו ניסן",
        "en": "26 Nissan"
      },
      "towns": {
        "yi": "קרית יואל (#1211)",
        "en": "Kiryas Yoel (#1211)"
      },
      "namesake": {
        "yi": "איר אור-אייניקל שרה האללענדער, טאכטער פון ר' מתתיהו דוב, הייסט נאך איר",
        "en": "Her great-granddaughter Sarah Hollender, daughter of R' Matisyahu Dov, is named after her"
      },
      "story": {
        "yi": "טאכטער פון ר' מרדכי פריעדמאן (שוחט) און גיטל געבוירן לאקס. דורך איר קומט די האללענדער-משפחה צו ר' אברהם דוד לאקס הי\"ד און דעם בוטשאטשער רב! איר אייניקל ר' מתתיהו דוב האללענדער הייסט נאך איר ברודער הי\"ד וואס איז אומגעקומען אינעם קריג.",
        "en": "Daughter of R' Mordechai Friedman (shochet) & Gittel (Laks). Through her, the Hollender family goes back to R' Avraham David Laks הי\"ד and the Buczacz Rav! Her grandson R' Matisyahu Dov Hollender is named after her brother, who was killed in the Holocaust הי\"ד."
      },
      "image": {
        "src": "./photos/matzeiva-sarah-hollender-1211.jpg",
        "ratio": "551/1100",
        "alt": {
          "yi": "מצבה פון שרה האללענדער ע\"ה",
          "en": "Matzeiva of Sarah Hollender a\"h"
        },
        "caption": {
          "yi": "מצבה אין קרית יואל (#1211), מרת שרה בת ר' מרדכי פריעדמאן",
          "en": "Kiryas Yoel matzeiva (#1211), Sarah bas R' Mordechai Friedman"
        }
      }
    },
    {
      "id": "chaim-zafir",
      "branch": "zafir",
      "gen": 4,
      "name": {
        "yi": "ר' חיים און באבע חיה שרה זאפיר",
        "en": "R' Chaim & Baba Chaya Sarah Zafir"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע",
        "en": "2x Great-grandparents (Zafir)"
      },
      "dates": {
        "yi": "ר' חיים: געב' ט\"ו אלול תרע\"ד (6 סעפטעמבער 1914), נפ' כ\"א סיון תשס\"ד (10 יוני 2004, 90) · חיה שרה: געב' כ\"ו אב תרפ\"ב (20 אויגוסט 1922), נפ' כ\"ח כסלו תשס\"ב (13 דעצעמבער 2001, 80)",
        "en": "R' Chaim: b. Sep 6, 1914, d. 21 Sivan 5764 (Jun 10, 2004, age 90) · Chaya Sarah: b. Aug 20, 1922, d. 28 Kislev 5762 (Dec 13, 2001, age 80)"
      },
      "yahrzeit": {
        "yi": "ר' חיים: כ\"א סיון · חיה שרה: כ\"ח כסלו",
        "en": "R' Chaim: 21 Sivan · Chaya Sarah: 28 Kislev"
      },
      "towns": {
        "yi": "רומעניע (געבורט) ← בני ברק ← ברוקלין ← סאטמאר בית החיים, קרית יואל (#184, #784)",
        "en": "Romania (birth) → Bnei Brak → Brooklyn → Satmar Cemetery, Kiryas Yoel (#184, #784)"
      },
      "story": {
        "yi": "ר' חיים (בן ר' אפרים צבי און העניא) האט פארלוירן זיין ערשטע משפחה אין חורבן אייראפע און מיט גבורה איבערגעבויט מיט באבע חיה שרה (בת ר' אליעזר זאב און חנה פייגא). א באליבטער בדחן און זינגער, דערמאנט אין 'שערים' (1958) אין בני ברק!",
        "en": "R' Chaim (son of R' Ephraim Tzvi & Henya) lost his first family in the Holocaust and courageously rebuilt with survivor Baba Chaya Sarah (daughter of R' Eliezer Zev & Chana Feiga). A beloved badchan & wedding singer cited in the 1958 She'arim newspaper in Bnei Brak!"
      },
      "image": {
        "src": "./photos/chaim-zafir.jpg",
        "ratio": "1100/825",
        "alt": {
          "yi": "ר' חיים און באבע חיה שרה זאפיר",
          "en": "R' Chaim & Baba Chaya Sarah Zafir"
        },
        "caption": {
          "yi": "ר' חיים און באבע חיה שרה זאפיר (רעסטארירט בילד)",
          "en": "R' Chaim & Baba Chaya Sarah Zafir (restored portrait)"
        }
      }
    },
    {
      id: "yehoshua-esther-eimer",
      branch: "zafir",
      gen: 4,
      name: { yi: "\u05E8' \u05D9\u05D4\u05D5\u05E9\u05E2 \u05D0\u05D5\u05DF \u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8", en: "R' Shia & Esther Yenta Eimer" },
      role: { yi: "\u05E2\u05DC\u05D8\u05E2\u05E8-\u05E2\u05DC\u05D8\u05E2\u05E8-\u05D6\u05D9\u05D9\u05D3\u05E2 \u05D0\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2", en: "2x Great-grandparents (Eimer)" },
      dates: { yi: `ר' יהושע: געב' 15 אויגוסט 1912 (אונגארן), נפ' י"ז טבת תשנ"ב (24 דעצעמבער 1991) · אסתר יענטא: געב' נירבאטאר, אונגארן, נפ' י' ניסן תשמ"א (14 אפריל 1981) · ביידע באערדיגט אין בני ברק`, en: "R' Shia: b. Aug 15, 1912 (Hungary), d. Dec 24, 1991 (17 Tevet 5752), buried Bnei Brak · Esther Yenta: born in Nyírbátor, Hungary, d. Apr 14, 1981 (10 Nissan 5741), buried Bnei Brak" },
      yahrzeit: { yi: "ר' יהושע: י\"ז טבת · אסתר יענטא: י' ניסן", en: "R' Shia: 17 Tevet · Esther Yenta: 10 Nissan" },
      towns: { yi: "\u05D0\u05D5\u05E0\u05D2\u05D0\u05E8\u05DF (\u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D0\u05D9\u05DF \u05E0\u05D9\u05E8\u05D1\u05D0\u05D8\u05D0\u05E8) \u2190 \u05D1\u05E0\u05D9 \u05D1\u05E8\u05E7", en: "Hungary (Esther Yenta born in Nyírbátor) \u2192 Bnei Brak" },
      namesake: {
        "yi": "אסתר יענטא האללענדער, טאכטער פון חנה פייגא, הייסט נאך אסתר יענטא איימער ע\"ה",
        "en": "Esther Yenta Hollender, daughter of Chana Faiga, is named after Esther Yenta Eimer a\"h"
      },
      story: {
        yi: `\u05E8' \u05D9\u05D4\u05D5\u05E9\u05E2'\u05E1 \u05E2\u05DC\u05D8\u05E2\u05E8\u05DF \u05E8' \u05E6\u05D1\u05D9 \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8 \u05D1\u05DF \u05E8' \u05E0\u05E4\u05EA\u05DC\u05D9 (\u05D9"\u05D1/\u05D9"\u05D2 \u05D0\u05D9\u05D9\u05E8 \u05EA\u05E9"\u05D3) \u05D0\u05D5\u05DF \u05E4\u05D9\u05D9\u05D2\u05D0 (\u05D2\u05D5\u05E0\u05E6\u05DC\u05E2\u05E8) \u05D1\u05EA \u05E8' \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D9\u05D9\u05D6\u05D9\u05E7 (\u05DB"\u05D7 \u05D0\u05D9\u05D9\u05E8 \u05EA\u05E9"\u05D3) \u05DE\u05D9\u05D8 9 \u05E7\u05D9\u05E0\u05D3\u05E2\u05E8 \u05D6\u05E2\u05E0\u05E2\u05DF \u05D0\u05D5\u05DE\u05D2\u05E2\u05E7\u05D5\u05DE\u05E2\u05DF \u05E2"\u05E7 \u05D4\u05E9\u05DD. \u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0'\u05E1 \u05E2\u05DC\u05D8\u05E2\u05E8\u05DF: \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05E6\u05D1\u05D9 \u05E9\u05D8\u05D9\u05D9\u05E0\u05D1\u05E2\u05E8\u05D2\u05E2\u05E8 \u05D1\u05DF \u05E8' \u05D9\u05E9\u05E8\u05D0\u05DC \u05DE\u05E9\u05D4 (\u05D2' \u05E1\u05D9\u05D5\u05DF) \u05D0\u05D5\u05DF \u05E8\u05D1\u05E7\u05D4 (\u05E9\u05D5\u05D5\u05D0\u05E8\u05E5) \u05D1\u05EA \u05E8' \u05D6\u05D0\u05D1 \u05D3\u05D5\u05D1 \u05D4\u05D9\"\u05D3.`,
        en: `R' Shia's parents R' Tzvi Eimer ben R' Naftali (12/13 Iyar 5704) & Feiga (Gunczler) bas R' Yitzchak Isaac (28 Iyar 5704) and 9 siblings perished in the Holocaust. Esther Yenta's parents: R' Avraham Tzvi Steinberger ben R' Yisrael Moshe (3 Sivan) & Rivkah (Schwartz) bas R' Zev Dov \u05D4\u05D9\"\u05D3.`
      },
      image: {
        src: "./photos/esther-yenta-eimer-portrait.jpg",
        ratio: "864/887",
        alt: { yi: '\u05DE\u05E8\u05EA \u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8 \u05E2"\u05D4', en: 'Esther Yenta Eimer a"h' },
        caption: { yi: '\u05DE\u05E8\u05EA \u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8 \u05E2"\u05D4 (\u05E8\u05E2\u05E1\u05D8\u05D0\u05E8\u05D9\u05E8\u05D8 \u05E4\u05D0\u05E8\u05D8\u05E8\u05E2\u05D8)', en: 'Esther Yenta Eimer a"h (restored portrait)' }
      }
    },
    {
      id: "dov-eisdorfer",
      branch: "eisdorfer",
      gen: 4,
      name: { yi: `\u05E8' \u05D3\u05D5\u05D1 (\u05D1\u05E2\u05E8\u05DC) \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D4\u05D9\"\u05D3`, en: `R' Dov (Berl/Bernard) Eisdorfer \u05D4\u05D9\"\u05D3` },
      role: { yi: "\u05E2\u05DC\u05D8\u05E2\u05E8-\u05E2\u05DC\u05D8\u05E2\u05E8-\u05D6\u05D9\u05D9\u05D3\u05E2", en: "2x Great-grandfather" },
      dates: { yi: "ארום תרס\"ז (~1907) - כ' תשרי תשכ\"ג (18 אקטאבער 1962)", en: "~1907 - 20 Tishrei 5723 (Oct 18, 1962)" },
      yahrzeit: { yi: "\u05DB' \u05EA\u05E9\u05E8\u05D9 (\u05D7\u05D5\u05DC \u05D4\u05DE\u05D5\u05E2\u05D3 \u05E1\u05D5\u05DB\u05D5\u05EA)", en: "20 Tishrei" },
      towns: { yi: "\u05D0\u05D5\u05E0\u05D2\u05D5\u05D5\u05D0\u05E8 \u2192 \u05D3\u05E2\u05D1\u05E8\u05E2\u05E6\u05D9\u05DF \u2192 \u05D5\u05D5\u05D9\u05DC\u05D9\u05D0\u05DE\u05E1\u05D1\u05D5\u05E8\u05D2 (#10713)", en: "Ungv\xE1r \u2192 Debrecen \u2192 Williamsburg (#10713)" },
      namesake: {
        yi: "זיין אייניקל ר' משה דוב אייזדארפער הייסט דוב נאך אים",
        en: "His grandson R' Moshe Dov Eisdorfer is named Dov after him"
      },
      story: {
        yi: "\u05D6\u05D5\u05DF \u05E4\u05D5\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05E4\u05E0\u05D7\u05E1 \u2190 \u05E8' \u05E7\u05DC\u05D5\u05E0\u05D9\u05DE\u05D5\u05E1 \u05DE\u05D0\u05D9\u05E8 \u05DE\u05D9\u05D0\u05DC\u05E0\u05D9\u05E6\u05D0 \u2190 \u05E8' \u05D0\u05DC\u05D9\u05D4\u05D5 \u05E6\u05D1\u05D9 \u2190 \u05E8' \u05E0\u05EA\u05DF \u05D0\u05D1\u05E8\u05D4\u05DD. \u05D0\u05D9\u05D6 \u05D0\u05D5\u05DE\u05D2\u05E2\u05E7\u05D5\u05DE\u05E2\u05DF \u05D0\u05D9\u05DF \u05D5\u05D5\u05D9\u05DC\u05D9\u05D0\u05DE\u05E1\u05D1\u05D5\u05E8\u05D2 \u05D1\u05E9\u05E2\u05EA \u05E2\u05E8 \u05D4\u05D0\u05D8 \u05D2\u05E2\u05D8\u05E8\u05D0\u05D2\u05DF \u05E0\u05D3\u05D1\u05D5\u05EA \u05E4\u05D0\u05E8 \u05D0 \u05D9\u05E9\u05D9\u05D1\u05D4; \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7'\u05E1 \u05DE\u05E2\u05D9\u05D0\u05E8 \u05E8\u05D0\u05D1\u05E2\u05E8\u05D8 \u05D5\u05D5\u05D0\u05D2\u05E0\u05E2\u05E8 \u05D4\u05D0\u05D8 \u05D2\u05E2\u05E9\u05D9\u05E7\u05D8 \u05D0 \u05D8\u05E2\u05DC\u05E2\u05D2\u05E8\u05D0\u05DE\u05E2 \u05E4\u05D5\u05DF \u05E0\u05D9\u05D7\u05D5\u05DD \u05D0\u05D1\u05DC\u05D9\u05DD. \u05DC\u05D5\u05D9\u05D8 \u05D3\u05D9 \u05E6\u05D9\u05D9\u05D8\u05D5\u05E0\u05D2\u05E2\u05DF \u05E4\u05D5\u05DF 1962 \u05D0\u05D9\u05D6 \u05E2\u05E8 \u05D2\u05E2\u05D5\u05D5\u05E2\u05DF 55 \u05D9\u05D0\u05E8 \u05D0\u05DC\u05D8, \u05D2\u05E2\u05E7\u05D5\u05DE\u05E2\u05DF \u05E7\u05D9\u05D9\u05DF \u05D0\u05DE\u05E2\u05E8\u05D9\u05E7\u05E2 \u05D0\u05E8\u05D5\u05DD 1948 \u05DE\u05D9\u05D8 \u05D6\u05D9\u05D9\u05DF \u05D5\u05D5\u05D9\u05D9\u05D1 \u05D0\u05D5\u05DF \u05E4\u05D9\u05E0\u05E3 \u05E7\u05D9\u05E0\u05D3\u05E2\u05E8, \u05D0\u05D5\u05DF \u05D2\u05E2\u05D5\u05D5\u05E2\u05DF \u05D3\u05E2\u05E8 \u05E7\u05D0\u05E1\u05D9\u05E8\u05E2\u05E8 \u05E4\u05D5\u05DF \u05D9\u05E9\u05D9\u05D1\u05D4 \u05D9\u05D8\u05D1 \u05DC\u05D1 \u05D3\u05E1\u05D0\u05D8\u05DE\u05D0\u05E8; \u05D0\u05E8\u05D5\u05DD 10,000 \u05D0\u05D9\u05D3\u05DF \u05D4\u05D0\u05D1\u05DF \u05D0\u05D9\u05DD \u05DE\u05DC\u05D5\u05D5\u05D4 \u05D2\u05E2\u05D5\u05D5\u05E2\u05DF \u05E6\u05D5 \u05D6\u05D9\u05D9\u05DF \u05DC\u05D5\u05D5\u05D9\u05D4.",
        en: "Lineage: R' Avraham Pinchas (Ungv\xE1r/Yankowitz) \u2190 R' Kalonymus Meir of Yolnitza \u2190 R' Eliyahu Tzvi \u2190 R' Natan Avraham. Murdered in Williamsburg while carrying yeshiva donations; NYC Mayor Robert F. Wagner sent a condolence telegram. 1962 newspaper reports say he was 55, came to America around 1948 with his wife and five children, and served as treasurer of Yeshiva Yetev Lev D\u2019Satmar; about 10,000 mourners attended his funeral."
      },
      image: {
        src: "./photos/havdalah-with-r-dov.jpg",
        ratio: "1100/1075",
        alt: { yi: "\u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05DE\u05D0\u05DB\u05D8 \u05D4\u05D1\u05D3\u05DC\u05D4", en: "R' Dov Eisdorfer making Havdalah" },
        caption: { yi: `\u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D4\u05D9\"\u05D3 \u05D1\u05D9\u05D9 \u05D4\u05D1\u05D3\u05DC\u05D4`, en: `R' Dov Eisdorfer \u05D4\u05D9\"\u05D3 making Havdalah` }
      }
    },
    {
      id: "rachel-eisdorfer",
      branch: "eisdorfer",
      gen: 4,
      name: { yi: "\u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC (\u05E8\u05D0\u05D6\u05D0) \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 (\u05DC\u05E2\u05D1\u05D0\u05D5\u05D5\u05D9\u05D8\u05E9)", en: "Bubby Rachel (R\xF3za) Eisdorfer (Lebovits)" },
      role: { yi: "\u05E2\u05DC\u05D8\u05E2\u05E8-\u05E2\u05DC\u05D8\u05E2\u05E8-\u05D1\u05D0\u05D1\u05E2", en: "2x Great-grandmother" },
      dates: { yi: "ארום תרפ\"א (~1921) - כ\"ד ניסן תשע\"ג (4 אפריל 2013, עלטער 91)", en: "~1921 - 24 Nissan 5773 (Apr 4, 2013, age 91)" },
      yahrzeit: { yi: '\u05DB"\u05D3 \u05E0\u05D9\u05E1\u05DF', en: "24 Nissan" },
      towns: { yi: "\u05D7\u05D5\u05E1\u05D8 \u2192 \u05D3\u05E2\u05D1\u05E8\u05E2\u05E6\u05D9\u05DF \u2192 \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7 \u2192 \u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC (#1103)", en: "Chust \u2192 Debrecen \u2192 New York \u2192 Kiryas Yoel (#1103)" },
      story: {
        yi: "\u05D8\u05D0\u05DB\u05D8\u05E2\u05E8 \u05E4\u05D5\u05DF \u05E8' \u05D9\u05E6\u05D7\u05E7 \u05D4\u05DC\u05D5\u05D9 \u05DC\u05E2\u05D1\u05D0\u05D5\u05D5\u05D9\u05D8\u05E9 \u05DE\u05D7\u05D5\u05E1\u05D8 \u05D0\u05D5\u05DF \u05DC\u05D0\u05D4 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05DC\u05D0\u05E7\u05E1 (\u05D1\u05EA \u05E8' \u05DE\u05E9\u05D4 \u05D1\u05DF \u05E8' \u05D9\u05E9\u05E8\u05D0\u05DC \u05D3\u05D5\u05D1 \u05DC\u05D0\u05E7\u05E1). \u05D4\u05D0\u05D8 \u05D0\u05D9\u05D1\u05E2\u05E8\u05D2\u05E2\u05DC\u05E2\u05D1\u05D8 \u05D3\u05D9 \u05DE\u05DC\u05D7\u05DE\u05D4 \u05D1\u05D0\u05D4\u05D0\u05DC\u05D8\u05DF \u05D0\u05D9\u05DF \u05D0 \u05D4\u05D9\u05D9\u05DC! \u05E9\u05E4\u05E2\u05D8\u05E2\u05E8 \u05D7\u05EA\u05D5\u05E0\u05D4 \u05D2\u05E2\u05D4\u05D0\u05D8 \u05DE\u05D9\u05D8 \u05E8' \u05D9\u05D5\u05E1\u05E3 \u05D1\u05E8\u05D5\u05DA \u05D2\u05DC\u05D9\u05E7\u05DE\u05D0\u05DF.",
        en: "Daughter of R' Yitzchak HaLevi Lebovits of Chust & Leah (Laks) (\u2190 R' Moshe \u2190 R' Yisrael Dov Laks). Survived WWII hiding in a cave! Later remarried R' Yosef Baruch Gluckman."
      },
      image: {
        src: "./photos/matzeiva-rachel-eisdorfer-1103.jpg",
        ratio: "578/1100",
        alt: { yi: '\u05DE\u05E6\u05D1\u05D4 \u05E4\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05E2"\u05D4', en: 'Matzeiva of Bubby Rachel Eisdorfer a"h' },
        caption: { yi: "\u05DE\u05E6\u05D1\u05D4 \u05D0\u05D9\u05DF \u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC (#1103), \u05DE\u05E8\u05EA \u05E8\u05D7\u05DC \u05D1\u05EA \u05E8' \u05D9\u05E6\u05D7\u05E7 \u05D4\u05DC\u05D5\u05D9", en: "Kiryas Yoel matzeiva (#1103), Rachel bas R' Yitzchak HaLevi" }
      }
    },
    {
      "id": "moshe-bracha-breuer",
      "branch": "breuer",
      "gen": 4,
      "name": {
        "yi": "ר' משה און ברכה איידל (ליכטמאן) ברייער",
        "en": "R' Moshe & Bracha Eidel (Lichtman) Breier"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע",
        "en": "2x Great-grandparents (Breier)"
      },
      "dates": {
        "yi": "ר' משה בן ר' חיים אריה: געב' תרס\"א (1901) סקערנעצא, נפ' אב תשל\"ג (אויגוסט 1973) ברוקלין, באערדיגט סאוט ברונסוויק, ניו דזשערזי (#10099) · ברכה איידל (ליכטמאן): געב' תרס\"ג (אויגוסט 1903), נפ' ט' ניסן תשמ\"ט (14 אפריל 1989), באערדיגט ניו דזשערזי (#10464), 86 יאר",
        "en": "R' Moshe ben R' Chaim Aryeh: b. 1901 Skernetza, d. Aug 1973 Brooklyn, buried South Brunswick, NJ (#10099) · Bracha Eidel (Lichtman): b. Aug 1903, d. 9 Nissan 5749 (Apr 14, 1989), buried NJ (#10464), age 86"
      },
      "yahrzeit": {
        "yi": "ר' משה: כ' אב · ברכה איידל: ט' ניסן",
        "en": "R' Moshe: 20 Av · Bracha Eidel: 9 Nissan"
      },
      "towns": {
        "yi": "סקערנעצא, טשעכאסלאוואקיי (ר' משה, געבורט) ← ברוקלין ← ניו דזשערזי · ברידער אין מאנטרעאל און קרית יואל",
        "en": "Skernetza, Czechoslovakia (R' Moshe, birth) → Brooklyn → New Jersey · sons in Montreal & Kiryas Yoel"
      },
      "namesake": {
        "yi": "'ברכה איידל' איז א באליבטער פאמיליע-נאמען וואס גייט ווייטער אין דער משפחה!",
        "en": "'Bracha Eidel' is a family name that keeps being passed on!"
      },
      "story": {
        "yi": "עלטערן פון ר' שלמה זאב ברייער ז\"ל און זיינע ברידער ר' חיים יוסף ברייער (#1893, מאנטרעאל) און ר' אברהם ברייער (#1468). ר' חיים יוסף (נפטר כ\"ח אב תשנ\"ח) האט, ווי זיין מצבה דערציילט, אוועקגעגעבן זיין לעבן צו לערנען תורה מיט אידישע קינדער אין אמעריקע, ווען די וועגן פון אידישקייט דארט זענען נאך געווען וויסט. ר' אברהם (נפטר ט\"ו כסלו תשע\"ב, 77 יאר אלט) ווערט אויף זיין מצבה אנגערופן \"אבינו רועינו, ראש משפחתינו\". ער איז אויפגעוואקסן אין א צייט ווען יראי ה' זענען געווען ווייניג, האט מחנך געווען זיינע קינדער צו תורה און מצוות, און האט געשטיצט תורה און גמילות חסדים. ר' משה ברייער האט געלעבט פון 1901 ביז 1973. ברכה איידל, געבוירן ליכטמאן, איז געבוירן געווארן אין 1903 און איז נפטר געווארן ט' ניסן תשמ\"ט, 86 יאר אלט. איר טאטע איז געווען ר' ראובן אליעזר ליכטמאן הלוי. ר' חיים יוסף איז געבוירן געווארן אין 1930 און ר' אברהם אין 1934 אין טשעכאסלאוואקיי, און צוזאמען מיט ר' שלמה זאב זענען זיי געווען פון א משפחה פון 6 קינדער. ר' משה איז געבוירן געווארן אין 1901 אין סקערנעצא, טשעכאסלאוואקיי, און איז נפטר געווארן אין אויגוסט 1973 אין ברוקלין. ער ליגט אין סאוט ברונסוויק, ניו דזשערזי. זיינע עלטערן זענען געווען ר' חיים אריה ברייער (פון סקערנעצא) און פריידא באבע (מאסקאוויטש) ברייער (פון מארגערעטן, רומעניע), וואס זענען ביידע אומגעקומען אין אוישוויץ אין 1944. ברכה איידל איז געבוירן געווארן אין אויגוסט 1903, און איז נפטר געווארן דעם 14טן אפריל 1989. אירע עלטערן זענען געווען ר' ראובן אליעזר ליפמאן הלוי ליכטמאן (1869-1942) און פייגא (נידערמאן) ליכטמאן (נפטר געווארן 1943).",
        "en": "Parents of Reb Shlomo Zev Breier z\"l and his brothers R' Chaim Yosef Breier (#1893, Montreal) and R' Avraham Breier (#1468). R' Chaim Yosef (niftar 28 Av 5758), as his matzeiva tells, devoted his life to teaching Torah to Jewish children in America, when the ways of Yiddishkeit there were still bare. R' Avraham (niftar 15 Kislev 5772, at 77) is called on his matzeiva \"אבינו רועינו, ראש משפחתינו\", our father, our shepherd, the head of our family. He grew up in a time when God-fearing people were few, raised his children to Torah and mitzvos, and supported Torah and gemilus chesed. R' Moshe Breier lived from 1901 to 1973. Bracha Eidel (Lichtman) was born in 1903 and was niftar on 9 Nissan 5749, at 86. Her father was R' Reuven Eliezer Lichtman HaLevi. R' Chaim Yosef was born in 1930 and R' Avraham in 1934 in Czechoslovakia, and together with R' Shlomo Zev they were part of a family of 6 children. R' Moshe was born in 1901 in Skernetza, Czechoslovakia, and passed away in August 1973 in Brooklyn. He is buried in South Brunswick, NJ. His parents were R' Chaim Aryeh Breier (of Skernetza) and Freida Baba (Moskowitz) Breier (of Margereten, Romania), who were both murdered in Auschwitz in 1944. Bracha Eidel was born in August 1903 and passed away April 14, 1989. Her parents were R' Reuven Eliezer Lipman HaLevi Lichtman (1869-1942) and Feiga (Niederman) Lichtman (passed away 1943)."
      }
    },
    // Generation 5: 3x Great-Grandparents & Martyrs
    {
      "id": "yisrael-moshe-hollender",
      "branch": "hollender",
      "gen": 5,
      "name": {
        "yi": "ר' ישראל משה און אלטא גאלדא האללענדער הי\"ד",
        "en": "R' Yisrael Moshe & Alta Golda Hollender הי\"ד"
      },
      "role": {
        "yi": "אור-עלטער-זיידע און באבע (ראחאוו)",
        "en": "3x Great-grandparents (Rahov)"
      },
      "dates": {
        "yi": "ר' ישראל משה: כ' כסלו תש\"ה (6 דעצ' 1944) · אלטא גאלדא: כ\"ה אייר תש\"ד (18 מאי 1944)",
        "en": "R' Yisrael Moshe: 20 Kislev 5705 (Dec 6, 1944) · Alta Golda: 25 Iyar 5704 (May 18, 1944)"
      },
      "yahrzeit": {
        "yi": "כ' כסלו · כ\"ה אייר",
        "en": "20 Kislev · 25 Iyar"
      },
      "towns": {
        "yi": "ראחאוו, מאראמאראש",
        "en": "Rahov, Maramureș"
      },
      "story": {
        "yi": "ר' ישראל משה בן ר' יעקב זלמן האללענדער הי\"ד און זיין פרוי אלטא ... גאלדא בת ר' אברהם משה הי\"ד, וועלכע איז אומגעקומען מיט אירע קינדער כ\"ה אייר תש\"ד. זייער זון ר' געציל האט איבערגעלעבט און געבויט א דור ישרים. לויט די משפחה רעקארדס איז ר' ישראל משה געבוירן געווארן פריד, א זון פון יעקב זלמן פריד. אלטא גאלדא (אויך פארשריבן אלטא גענענטשא גאלדא) איז געבוירן געווארן שפינדל, א טאכטער פון אברהם משה שפינדל און חיה דבורה.",
        "en": "R' Yisrael Moshe ben R' Yaakov Zalman Hollender הי\"ד and Alta ... Golda bas R' Avraham Moshe הי\"ד (murdered with her children 25 Iyar 5704). Their son R' Getzil survived and rebuilt. Family records list R' Yisrael Moshe as born Fried, a son of Jacob Zalman Fried. Alta Golda (also recorded as Alta Genentza Golde) was born Schpindel, a daughter of Avraham Moshe Schpindel and Chaya Devorah."
      }
    },
    {
      id: "avraham-david-laks",
      branch: "hollender",
      gen: 5,
      name: { yi: `\u05D4\u05DE\u05E7\u05D5\u05D1\u05DC \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05D0\u05D5\u05DF \u05D7\u05D9\u05D4 \u05E8\u05D7\u05DC \u05DC\u05D0\u05E7\u05E1 \u05D4\u05D9\"\u05D3`, en: `Mekubal R' Avraham David & Chaya Rachel Laks \u05D4\u05D9\"\u05D3` },
      role: { yi: "\u05D0\u05D5\u05E8-\u05E2\u05DC\u05D8\u05E2\u05E8-\u05D6\u05D9\u05D9\u05D3\u05E2 (\u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D6\u05D9\u05D9\u05D8 \u2192 \u05D1\u05D5\u05D8\u05E9\u05D0\u05D8\u05E9\u05E2\u05E8 \u05E8\u05D1)", en: "3x Great-grandfather (Shia's link to Buczacz Rav)" },
      dates: { yi: `\u05D0\u05D5\u05DE\u05D2\u05E2\u05E7\u05D5\u05DE\u05E2\u05DF \u05E2"\u05E7 \u05D4\u05E9\u05DD \u05D9"\u05D7 \u05D0\u05DC\u05D5\u05DC \u05EA\u05E9"\u05D3 (6 \u05E1\u05E2\u05E4\u05D8' 1944) \xB7 \u05D7\u05D9\u05D4 \u05E8\u05D7\u05DC: \u05D9"\u05D3 \u05DB\u05E1\u05DC\u05D5`, en: "Murdered 18 Elul 5704 (Sept 6, 1944) \xB7 Chaya Rachel: 14 Kislev" },
      yahrzeit: { yi: '\u05D9"\u05D7 \u05D0\u05DC\u05D5\u05DC \xB7 \u05D9"\u05D3 \u05DB\u05E1\u05DC\u05D5', en: "18 Elul \xB7 14 Kislev" },
      tzadik: true,
      story: {
        yi: `\u05D4\u05E8\u05D1 \u05D4\u05DE\u05E7\u05D5\u05D1\u05DC \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05D1\u05DF \u05E8' \u05DE\u05E8\u05D3\u05DB\u05D9 \u05E6\u05D1\u05D9 \u05DC\u05D0\u05E7\u05E1 \u05D4\u05D9\"\u05D3 \u05D0\u05D5\u05DF \u05D7\u05D9\u05D4 \u05E8\u05D7\u05DC \u05D1\u05EA \u05E8' \u05D3\u05D5\u05D1 \u05E2"\u05D4. \u05D6\u05D9\u05D9\u05E2\u05E8 \u05D8\u05D0\u05DB\u05D8\u05E2\u05E8 \u05D2\u05D9\u05D8\u05DC \u05D4\u05D0\u05D8 \u05D7\u05EA\u05D5\u05E0\u05D4 \u05D2\u05E2\u05D4\u05D0\u05D8 \u05DE\u05D9\u05D8 \u05E8' \u05DE\u05E8\u05D3\u05DB\u05D9 \u05e4\u05e8\u05d9\u05e2\u05d3\u05de\u05d0\u05df (\u05E2\u05DC\u05D8\u05E2\u05E8\u05DF \u05E4\u05D5\u05DF \u05E9\u05E8\u05D4 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8). \u05D3\u05E2\u05E8\u05DE\u05D0\u05E0\u05D8 \u05D0\u05D5\u05D9\u05E3 \u05D3\u05E2\u05E8 \u05DE\u05E6\u05D1\u05D4 \u05E4\u05D5\u05DF \u05D6\u05D9\u05D9\u05DF \u05D6\u05D5\u05DF \u05E8' \u05D9\u05D4\u05D5\u05E1\u05E3 \u05DC\u05D0\u05E7\u05E1 (#1793).`,
        en: `Kabbalist R' Avraham David ben R' Mordechai Tzvi Laks \u05D4\u05D9\"\u05D3 & Chaya Rachel bas R' Dov a"h; their daughter Gittel married R' Mordechai Friedman (parents of Sarah Hollender). Memorialized on son R' Yehosef Laks's stone (#1793).`
      },
      image: {
        src: "./photos/matzeiva-laks-1793.jpg",
        ratio: "544/1100",
        alt: { yi: `\u05DE\u05E6\u05D1\u05D4 \u05E4\u05D5\u05DF \u05E8' \u05D9\u05D4\u05D5\u05E1\u05E3 \u05DC\u05D0\u05E7\u05E1 \u05DE\u05D9\u05D8 \u05D4\u05D6\u05DB\u05E8\u05D4 \u05E4\u05D0\u05E8 \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05DC\u05D0\u05E7\u05E1 \u05D4\u05D9\"\u05D3`, en: `Matzeiva of R' Yehosef Laks memorializing R' Avraham David Laks \u05D4\u05D9\"\u05D3` },
        caption: { yi: `\u05DE\u05E6\u05D1\u05D4 \u05D0\u05D9\u05DF \u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC (#1793), \u05D4\u05D6\u05DB\u05E8\u05D4 \u05E4\u05D0\u05E8 \u05D4\u05DE\u05E7\u05D5\u05D1\u05DC \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05DC\u05D0\u05E7\u05E1 \u05D4\u05D9\"\u05D3`, en: `Kiryas Yoel matzeiva (#1793) memorializing Mekubal R' Avraham David Laks \u05D4\u05D9\"\u05D3` }
      }
    },
    // Generation 6: Shared Convergence & Tzadikim
    {
      id: "yisrael-dov-laks",
      branch: "shared",
      gen: 6,
      name: { yi: "\u2605 \u05E8' \u05D9\u05E9\u05E8\u05D0\u05DC \u05D3\u05D5\u05D1 \u05DC\u05D0\u05E7\u05E1", en: "\u2605 R' Yisrael Dov Laks" },
      role: { yi: "\u05D2\u05E2\u05DE\u05D9\u05D9\u05E0\u05D6\u05D0\u05DE\u05E2\u05E8 \u05D6\u05D9\u05D9\u05D3\u05E2 \u05E4\u05D5\u05DF \u05D1\u05D9\u05D9\u05D3\u05E2 \u05E6\u05D3\u05D3\u05D9\u05DD!", en: "Shared ancestor of BOTH Shia & Yides!" },
      tzadik: true,
      sharedRoot: true,
      story: {
        yi: "\u05D3\u05D0 \u05E7\u05D5\u05DE\u05E2\u05DF \u05E6\u05D5\u05D6\u05D0\u05DE\u05E2\u05DF \u05D1\u05D9\u05D9\u05D3\u05E2 \u05D9\u05D5\u05D7\u05E1: \u05D9\u05D5\u05E9\u05E2 \u05E7\u05D5\u05DE\u05D8 \u05D0\u05E8\u05D0\u05E4 \u05D3\u05D5\u05E8\u05DA \u05E8' \u05DE\u05E8\u05D3\u05DB\u05D9 \u05E6\u05D1\u05D9 \u2192 \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05DC\u05D0\u05E7\u05E1 \u2192 \u05D2\u05D9\u05D8\u05DC \u05e4\u05e8\u05d9\u05e2\u05d3\u05de\u05d0\u05df \u2192 \u05E9\u05E8\u05D4 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8; \u05D0\u05D5\u05DF \u05D9\u05D5\u05D3\u05EA \u05E7\u05D5\u05DE\u05D8 \u05D0\u05E8\u05D0\u05E4 \u05D3\u05D5\u05E8\u05DA \u05E8' \u05DE\u05E9\u05D4 \u05DC\u05D0\u05E7\u05E1 \u2192 \u05DC\u05D0\u05D4 \u05DC\u05E2\u05D1\u05D0\u05D5\u05D5\u05D9\u05D8\u05E9 \u2192 \u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8!",
        en: "Here both family trees meet: Shia descends via R' Mordechai Tzvi \u2192 R' Avraham David Laks \u2192 Gittel Friedman \u2192 Sarah Hollender; Yides descends via R' Moshe Laks \u2192 Leah Lebovits \u2192 Bubby Rachel Eisdorfer!"
      }
    },
    {
      id: "buczacz-rav",
      branch: "shared",
      gen: 6,
      name: { yi: `\u2605 \u05D3\u05E2\u05E8 \u05D1\u05D5\u05D8\u05E9\u05D0\u05D8\u05E9\u05E2\u05E8 \u05E8\u05D1 (\u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05D5\u05D5\u05D0\u05D4\u05E8\u05DE\u05D0\u05DF \u05D6\u05D9"\u05E2)`, en: `\u2605 The Buczacz Rav (R' Avraham David Wahrmann z"l)` },
      role: { yi: "\u05D2\u05D0\u05D5\u05DF \u05D5\u05E7\u05D3\u05D5\u05E9 \xB7 \u05D2\u05E2\u05DE\u05D9\u05D9\u05E0\u05D6\u05D0\u05DE\u05E2\u05E8 \u05D6\u05D9\u05D9\u05D3\u05E2 \u05E4\u05D5\u05DF \u05D9\u05D5\u05E9\u05E2 \u05D0\u05D5\u05DF \u05D9\u05D5\u05D3\u05EA", en: "Tzadik & Gadol \xB7 Shared ancestor of both parents" },
      towns: { yi: "\u05D1\u05D5\u05D8\u05E9\u05D0\u05D8\u05E9, \u05D2\u05D0\u05DC\u05D9\u05E6\u05D9\u05E2", en: "Buczacz, Galicia" },
      tzadik: true,
      sharedRoot: true,
      story: {
        yi: `\u05DE\u05D7\u05D1\u05E8 \u05E4\u05D5\u05DF '\u05D0\u05E9\u05DC \u05D0\u05D1\u05E8\u05D4\u05DD', '\u05D3\u05E2\u05EA \u05E7\u05D3\u05D5\u05E9\u05D9\u05DD' \u05D0\u05D5\u05DF '\u05D1\u05E8\u05DB\u05EA \u05D0\u05D1\u05E8\u05D4\u05DD', \u05D0\u05D9\u05D9\u05E0\u05E2\u05E8 \u05E4\u05D5\u05DF \u05D3\u05D9 \u05D2\u05E8\u05E2\u05E1\u05D8\u05E2 \u05D2\u05D0\u05D5\u05E0\u05D9\u05DD \u05D0\u05D5\u05DF \u05E6\u05D3\u05D9\u05E7\u05D9\u05DD \u05E4\u05D5\u05DF \u05D2\u05D0\u05DC\u05D9\u05E6\u05D9\u05E2. \u05E4\u05D5\u05DF \u05D0\u05D9\u05DD \u05E6\u05D9\u05E2\u05DF \u05D6\u05D9\u05DA \u05D3\u05D9 \u05D2\u05D0\u05DC\u05D3\u05E2\u05E0\u05E2 \u05E7\u05D9\u05D9\u05D8\u05DF \u05E6\u05D5 \u2605 \u05D3\u05E2\u05DD \u05E4\u05E8\u05E2\u05DE\u05D9\u05E9\u05DC\u05D0\u05E0\u05E2\u05E8 \u05E8\u05D1\u05D9, \u2605 \u05D3\u05E2\u05DD \u05D6\u05DC\u05D0\u05D8\u05E9\u05D0\u05D5\u05D5\u05E2\u05E8 \u05DE\u05D2\u05D9\u05D3, \u2605 \u05D9\u05D5\u05E9\u05E8 \u05D3\u05D1\u05E8\u05D9 \u05D0\u05DE\u05EA, \u2605 \u05EA\u05D5\u05E1\u05E4\u05D5\u05EA \u05D9\u05D5\u05DD \u05D8\u05D5\u05D1, \u2605 \u05E9"\u05DA, \u2605 \u05E0\u05D5\u05D3\u05E2 \u05D1\u05D9\u05D4\u05D5\u05D3\u05D4, \u2605 \u05E1\u05DE"\u05E7 \u05D0\u05D5\u05DF \u2605 \u05E8' \u05D9\u05D4\u05D5\u05D3\u05D4 \u05D4\u05D7\u05E1\u05D9\u05D3!`,
        en: "Author of Eshel Avraham and Da'as Kedoshim, one of the greatest tzadikim and gaonim of Galicia. His lineage leads to \u2605 the Premishlaner, \u2605 Zlotchover Maggid, \u2605 Yosher Divrei Emes, \u2605 Tosafos Yom Tov, \u2605 Shach, \u2605 Noda BiYehuda, \u2605 Semak, and \u2605 R' Yehuda HeChasid!"
      }
    },
    {
      id: "weber-yichus",
      branch: "eisdorfer",
      gen: 6,
      name: { yi: "ר' אברהם יודא און רחל (טעללער) וועבער", en: "R' Avraham Yuda & Ruchel (Teller) Weber" },
      role: { yi: "עלטער-עלטער-זיידע און באבע (וועבער / פאפא)", en: "2x Great-grandparents (Weber / Pupa)" },
      towns: { yi: "\u05E4\u05D0\u05E4\u05D0 (\u05D0\u05D5\u05E0\u05D2\u05D0\u05E8\u05DF) \u2192 \u05E7\u05E8\u05D0\u05E7\u05D0 \u2192 \u05E4\u05E8\u05D0\u05D2 \u2192 \u05D8\u05E8\u05D5\u05D9\u05E2\u05E1", en: "Pupa (Hungary) \u2192 Krak\xF3w \u2192 Prague \u2192 Troyes" },
      tzadik: true,
      story: {
        yi: `\u05D3\u05D5\u05E8\u05DA \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05D5\u05D3\u05D0 \u05D5\u05D5\u05E2\u05D1\u05E2\u05E8 (\u05DE\u05D1\u05D5\u05E0\u05D9 \u05E7\u05D4\u05D9\u05DC\u05EA \u05E4\u05D0\u05E4\u05D0) \u05D0\u05D5\u05DF \u05D8\u05E2\u05DC\u05DC\u05E2\u05E8-\u05DE\u05D9\u05D9\u05D6\u05E2\u05DC\u05E1: \u2605 \u05E8' \u05E4\u05E0\u05D7\u05E1 \u05E1\u05D0\u05DE\u05D0\u05D8\u05D0\u05E8\u05E2\u05E8 (\u05E0\u05E4' 1843), \u2605 \u05E8' \u05E9\u05DE\u05D5\u05D0\u05DC \u05E6\u05D9\u05DC\u05E5 (1802-1859), \u2605 \u05D3\u05E2\u05E8 \u05E9"\u05DA, \u2605 \u05D3\u05E2\u05E8 \u05E8\u05DE"\u05D0, \u2605 \u05D3\u05E2\u05E8 \u05DE\u05D4\u05E8"\u05DC \u05DE\u05E4\u05E8\u05D0\u05D2, \u2605 \u05DE\u05D4\u05E8"\u05DD \u05E4\u05D0\u05D3\u05D5\u05D0, \u2605 \u05E8\u05E9"\u05D9 \u05D4\u05E7\u05D3\u05D5\u05E9 \u05D1\u05D9\u05D6 \u2605 \u05D3\u05D5\u05D3 \u05D4\u05DE\u05DC\u05DA!`,
        en: "Through R' Avraham Yuda Weber (one of Pupa's builders) and the Teller/Meisels lines: \u2605 R' Pinchas Samatarer (d. 1843), \u2605 R' Shmuel Tziltz (1802-1859), \u2605 Shach, \u2605 Rema, \u2605 Maharal of Prague, \u2605 Maharam Padua, \u2605 Rashi, all the way to \u2605 King David!"
      }
    }
  ];
  var NAMESAKES = [
    {
      child: { yi: `\u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 (\u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D9' \u05D0\u05DC\u05D5\u05DC \u05EA\u05E9\u05E2"\u05D7)`, en: "Avrum Yitzchok (Born 10 Elul 5778)" },
      after: { yi: `\u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D6"\u05DC`, en: `R' Avraham Yitzchak Eisdorfer z"l` },
      branch: "eisdorfer",
      note: { yi: "\u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D0\u05D9\u05DF \u05D3\u05E2\u05D1\u05E8\u05E2\u05E6\u05D9\u05DF (1946), \u05D0\u05D5\u05E0\u05D6\u05E2\u05E8 \u05D6\u05D9\u05D9\u05D3\u05E2", en: "Born in Debrecen (1946), our grandfather" }
    },
    {
      child: { yi: '\u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 (\u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D8"\u05D5 \u05DB\u05E1\u05DC\u05D5 \u05EA\u05E9\u05E4"\u05D6)', en: "Shloma Zev (Born 15 Kislev 5787)" },
      after: { yi: `\u05E8' \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05D6"\u05DC`, en: 'Reb Shlomo Zev Breier z"l' },
      branch: "breuer",
      note: { yi: "\u05E4\u05D5\u05DF \u05D0\u05D5\u05E0\u05D2\u05D0\u05E8\u05DF \u2192 \u05DE\u05D0\u05E0\u05D8\u05E8\u05E2\u05D0\u05DC \u2192 \u05D1\u05D0\u05E8\u05D0 \u05E4\u05D0\u05E8\u05E7", en: "Hungary \u2192 Montreal \u2192 Boro Park" }
    },
    {
      child: { yi: "\u05D6\u05D9\u05D9\u05D3\u05E2 \u05E8' \u05D9\u05E2\u05E7\u05D1 \u05D6\u05DC\u05DE\u05DF \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Zeide R' Yaakov Zalman Hollender" },
      after: { yi: "\u05E8' \u05D9\u05E2\u05E7\u05D1 \u05D6\u05DC\u05DE\u05DF \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 \u05E4\u05D5\u05DF \u05E8\u05D0\u05D7\u05D0\u05D5\u05D5", en: "R' Yaakov Zalman Hollender of Rahov" },
      branch: "hollender",
      note: { yi: `\u05D4\u05D9\u05D9\u05E1\u05D8 \u05E0\u05D0\u05DA \u05D6\u05D9\u05D9\u05DF \u05D6\u05D9\u05D9\u05D3\u05DF (\u05D8\u05D0\u05D8\u05E2 \u05E4\u05D5\u05DF \u05E8' \u05D9\u05E9\u05E8\u05D0\u05DC \u05DE\u05E9\u05D4 \u05D4\u05D9\"\u05D3)`, en: `Named after his grandfather (father of R' Yisrael Moshe \u05D4\u05D9\"\u05D3)` }
    },
    {
      child: { yi: "\u05D1\u05D0\u05D1\u05E2 \u05D7\u05E0\u05D4 \u05E4\u05D9\u05D9\u05D2\u05D0 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Bubby Chana Faiga Hollender" },
      after: { yi: "\u05D7\u05E0\u05D4 \u05E4\u05D9\u05D9\u05D2\u05D0 (\u05DE\u05D0\u05DE\u05E2 \u05E4\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2 \u05D7\u05D9\u05D4 \u05E9\u05E8\u05D4 \u05D6\u05D0\u05E4\u05D9\u05E8)", en: "Chana Feiga (mother of Baba Chaya Sarah Zafir)" },
      branch: "zafir",
      note: { yi: "\u05D8\u05E8\u05D0\u05D2\u05D8 \u05D5\u05D5\u05D9\u05D9\u05D8\u05E2\u05E8 \u05D0\u05D9\u05E8 \u05E2\u05DC\u05D8\u05E2\u05E8-\u05D1\u05D0\u05D1\u05E2'\u05E1 \u05E0\u05D0\u05DE\u05E2\u05DF", en: "Carries her great-grandmother's name" }
    }
  ];
  // === 4. ROOTS MAP TOWNS ===
  var TOWNS = [
    { id: "rahov", lat: 48.05, lng: 24.2, category: { yi: "\u05D0\u05D9\u05D9\u05E8\u05D0\u05E4\u05E2", en: "Europe" }, name: { yi: "\u05E8\u05D0\u05D7\u05D0\u05D5\u05D5 (Rahov)", en: "Rahov (Rakhiv)" }, detail: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 \u05D4\u05D9\u05D9\u05DD-\u05E9\u05D8\u05E2\u05D8\u05DC \u05D0\u05D9\u05DF \u05DE\u05D0\u05E8\u05D0\u05DE\u05D0\u05E8\u05D0\u05E9", en: "Hollender hometown in Maramure\u0219" }, people: { yi: `\u05E8' \u05D9\u05E2\u05E7\u05D1 \u05D6\u05DC\u05DE\u05DF, \u05E8' \u05D9\u05E9\u05E8\u05D0\u05DC \u05DE\u05E9\u05D4 \u05D4\u05D9\"\u05D3, \u05E8' \u05D2\u05E2\u05E6\u05D9\u05DC \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8`, en: `R' Yaakov Zalman, R' Yisrael Moshe \u05D4\u05D9\"\u05D3, R' Getzil Hollender` }, note: { yi: "\u05D0\u05E0\u05D8\u05E4\u05DC\u05E2\u05E7\u05D8 \u05D0\u05D5\u05D9\u05E3 \u05E8' \u05D2\u05E2\u05E6\u05D9\u05DC \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8'\u05E1 \u05DE\u05E6\u05D1\u05D4 \u05D0\u05D9\u05DF \u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC (#1732).", en: "Found on R' Getzil Hollender's Kiryas Yoel matzeiva (#1732)." } },
    { id: "sighet", lat: 47.93, lng: 23.89, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "סיגעט (Sighet)", en: "Sighet, Maramureș" }, detail: { yi: "וואלדמאן: יהודית (דייטש) איז דא געבוירן געווארן (1912), און דא האבן ר' חיים און יהודית חתונה געהאט, ארום 1938", en: "Waldman: Yides (Deutsch) was born here (1912), and R' Chaim & Yides married here, circa 1938" }, people: { yi: "ר' חיים און יהודית (דייטש) וואלדמאן. ר' חיים איז געבוירן געווארן אין מיהאפאלווא, רומעניע.", en: "R' Chaim & Yides (Deutsch) Waldman. R' Chaim was born in Mihafolvo, Romania." } },
    { id: "chust", lat: 48.18, lng: 23.29, category: { yi: "\u05D0\u05D9\u05D9\u05E8\u05D0\u05E4\u05E2", en: "Europe" }, name: { yi: "\u05D7\u05D5\u05E1\u05D8 (Chust)", en: "Chust" }, detail: { yi: "\u05DC\u05E2\u05D1\u05D0\u05D5\u05D5\u05D9\u05D8\u05E9 \u05D0\u05D5\u05DF \u05DC\u05D0\u05E7\u05E1", en: "Lebovits & Laks" }, people: { yi: "\u05E8' \u05D9\u05E6\u05D7\u05E7 \u05D4\u05DC\u05D5\u05D9 \u05DC\u05E2\u05D1\u05D0\u05D5\u05D5\u05D9\u05D8\u05E9, \u05DC\u05D0\u05D4 \u05DC\u05D0\u05E7\u05E1, \u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "R' Yitzchak HaLevi Lebovits, Leah Laks, Bubby Rachel Eisdorfer" }, note: { yi: "\u05E4\u05D5\u05DF \u05D3\u05D0 \u05E7\u05D5\u05DE\u05D8 \u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC \u05D5\u05D5\u05E2\u05DC\u05DB\u05E2 \u05D4\u05D0\u05D8 \u05D0\u05D9\u05D1\u05E2\u05E8\u05D2\u05E2\u05DC\u05E2\u05D1\u05D8 \u05D3\u05D9 \u05DE\u05DC\u05D7\u05DE\u05D4 \u05D0\u05D9\u05DF \u05D0 \u05D4\u05D9\u05D9\u05DC.", en: "Home of Bubby Rachel's family before WWII." } },
    { id: "ungvar", lat: 48.62, lng: 22.29, category: { yi: "\u05D0\u05D9\u05D9\u05E8\u05D0\u05E4\u05E2", en: "Europe" }, name: { yi: "\u05D0\u05D5\u05E0\u05D2\u05D5\u05D5\u05D0\u05E8 (Ungv\xE1r)", en: "Ungv\xE1r (Uzhhorod)" }, detail: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D5\u05D5\u05D0\u05E8\u05E6\u05DC\u05E2\u05DF", en: "Eisdorfer roots" }, people: { yi: `\u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05E4\u05E0\u05D7\u05E1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8, \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D4\u05D9\"\u05D3`, en: `R' Avraham Pinchas Eisdorfer, R' Dov Eisdorfer \u05D4\u05D9\"\u05D3` }, note: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05DE\u05E9\u05E4\u05D7\u05D4 \u05E4\u05D5\u05DF \u05D0\u05D5\u05E0\u05D2\u05D5\u05D5\u05D0\u05E8 \u05D0\u05D5\u05DF \u05D9\u05D0\u05E0\u05E7\u05D0\u05D5\u05D5\u05D9\u05E5.", en: "Eisdorfer family origins in Ungv\xE1r & Yankowitz." } },
    { id: "debrecen", lat: 47.53, lng: 21.62, category: { yi: "\u05D0\u05D9\u05D9\u05E8\u05D0\u05E4\u05E2", en: "Europe" }, name: { yi: "\u05D3\u05E2\u05D1\u05E8\u05E2\u05E6\u05D9\u05DF (Debrecen)", en: "Debrecen, Hungary" }, detail: { yi: "32a Simonffy utca, 1946", en: "32a Simonffy utca, 1946" }, people: { yi: "\u05E8' \u05D3\u05D5\u05D1, \u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC, \u05D0\u05D5\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "R' Dov, Bubby Rachel, & R' Avraham Yitzchak Eisdorfer" }, note: { yi: `\u05D3\u05D0 \u05D0\u05D9\u05D6 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D6"\u05DC \u05D3\u05E2\u05DD 22\u05E1\u05D8\u05DF \u05D0\u05E4\u05E8\u05D9\u05DC 1946.`, en: `Birthplace of R' Avraham Yitzchak Eisdorfer z"l on Apr 22, 1946.` } },
    { id: "buczacz", lat: 49.06, lng: 25.39, category: { yi: "\u05D0\u05D9\u05D9\u05E8\u05D0\u05E4\u05E2", en: "Europe" }, name: { yi: "\u2605 \u05D1\u05D5\u05D8\u05E9\u05D0\u05D8\u05E9 (Buczacz)", en: "\u2605 Buczacz, Galicia" }, detail: { yi: "\u05D2\u05E2\u05DE\u05D9\u05D9\u05E0\u05D6\u05D0\u05DE\u05E2\u05E8 \u05D5\u05D5\u05D0\u05E8\u05E6\u05DC \u05E4\u05D5\u05DF \u05D1\u05D9\u05D9\u05D3\u05E2 \u05E6\u05D3\u05D3\u05D9\u05DD!", en: "Shared ancestral root of both sides!" }, people: { yi: `\u2605 \u05D3\u05E2\u05E8 \u05D1\u05D5\u05D8\u05E9\u05D0\u05D8\u05E9\u05E2\u05E8 \u05E8\u05D1 (\u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05D5\u05D5\u05D0\u05D4\u05E8\u05DE\u05D0\u05DF \u05D6\u05D9"\u05E2)`, en: "\u2605 The Buczacz Rav (R' Avraham David Wahrmann)" }, note: { yi: "\u05D3\u05D9 \u05E9\u05D8\u05D0\u05D8 \u05D5\u05D5\u05D0\u05D5 \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D0\u05D5\u05DF \u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D9\u05D5\u05D7\u05E1 \u05E7\u05D5\u05DE\u05E2\u05DF \u05D6\u05D9\u05DA \u05E6\u05D5\u05D6\u05D0\u05DE\u05E2\u05DF.", en: "The town where Shia's and Yides's family trees meet." } },
    { id: "pupa", lat: 47.33, lng: 17.47, category: { yi: "\u05D0\u05D9\u05D9\u05E8\u05D0\u05E4\u05E2", en: "Europe" }, name: { yi: "\u05E4\u05D0\u05E4\u05D0 (P\xE1pa)", en: "Pupa (P\xE1pa), Hungary" }, detail: { yi: "\u05D5\u05D5\u05E2\u05D1\u05E2\u05E8 \xB7 \u05DE\u05D1\u05D5\u05E0\u05D9 \u05E7\u05D4\u05D9\u05DC\u05EA \u05E4\u05D0\u05E4\u05D0", en: "Weber \xB7 early Pupa builders" }, people: { yi: `\u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05D5\u05D3\u05D0 \u05D5\u05D5\u05E2\u05D1\u05E2\u05E8 \u2190 \u2605 \u05E8\u05DE"\u05D0, \u2605 \u05DE\u05D4\u05E8"\u05DC, \u2605 \u05E9"\u05DA, \u2605 \u05E8\u05E9"\u05D9`, en: "R' Avraham Yuda Weber \u2190 \u2605 Rema, \u2605 Maharal, \u2605 Shach, \u2605 Rashi" }, note: { yi: "\u05D0\u05D9\u05D9\u05E0\u05E2 \u05E4\u05D5\u05DF \u05D0\u05D5\u05E0\u05D2\u05D0\u05E8\u05DF'\u05E1 \u05D1\u05D0\u05E8\u05D9\u05DE\u05D8\u05E1\u05D8\u05E2 \u05E7\u05D4\u05D9\u05DC\u05D5\u05EA.", en: "One of Hungary's most renowned Torah communities." } },
    { id: "premishlan", lat: 49.67, lng: 24.56, category: { yi: "\u05D0\u05D9\u05D9\u05E8\u05D0\u05E4\u05E2", en: "Europe" }, name: { yi: "\u2605 \u05E4\u05E8\u05E2\u05DE\u05D9\u05E9\u05DC\u05D0\u05DF (Premishlan)", en: "\u2605 Premishlan" }, detail: { yi: "\u05D7\u05E1\u05D9\u05D3\u05D9\u05E9\u05E2\u05E8 \u05D9\u05D7\u05D5\u05E1", en: "Chasidic yichus" }, people: { yi: '\u2605 \u05D3\u05E2\u05E8 \u05E4\u05E8\u05E2\u05DE\u05D9\u05E9\u05DC\u05D0\u05E0\u05E2\u05E8 \u05E8\u05D1\u05D9 \u05D6\u05D9"\u05E2', en: "\u2605 The Premishlaner Rebbe" }, note: { yi: "\u05D0 \u05D8\u05D9\u05D9\u05DC \u05E4\u05D5\u05DF \u05D3\u05E2\u05E8 \u05D1\u05D5\u05D8\u05E9\u05D0\u05D8\u05E9\u05E2\u05E8-\u05DC\u05D0\u05E7\u05E1 \u05D2\u05D0\u05DC\u05D3\u05E2\u05E0\u05E2\u05E8 \u05E7\u05D9\u05D9\u05D8.", en: "Part of the Buczacz-Laks golden chain." } },
    { id: "zlotchov", lat: 49.81, lng: 24.9, category: { yi: "\u05D0\u05D9\u05D9\u05E8\u05D0\u05E4\u05E2", en: "Europe" }, name: { yi: "\u2605 \u05D6\u05DC\u05D0\u05D8\u05E9\u05D0\u05D5\u05D5 (Zlotchov)", en: "\u2605 Zlotchov" }, detail: { yi: "\u05D3\u05E2\u05E8 \u05D6\u05DC\u05D0\u05D8\u05E9\u05D0\u05D5\u05D5\u05E2\u05E8 \u05DE\u05D2\u05D9\u05D3", en: "The Zlotchover Maggid" }, people: { yi: "\u2605 \u05D3\u05E2\u05E8 \u05D6\u05DC\u05D0\u05D8\u05E9\u05D0\u05D5\u05D5\u05E2\u05E8 \u05DE\u05D2\u05D9\u05D3 \u05D0\u05D5\u05DF \u2605 \u05D9\u05D5\u05E9\u05E8 \u05D3\u05D1\u05E8\u05D9 \u05D0\u05DE\u05EA", en: "\u2605 Zlotchover Maggid & \u2605 Yosher Divrei Emes" }, note: { yi: '\u05D2\u05D0\u05DC\u05D3\u05E2\u05E0\u05E2 \u05E7\u05D9\u05D9\u05D8 \u05E4\u05D5\u05DF \u05EA\u05DC\u05DE\u05D9\u05D3\u05D9 \u05D4\u05D1\u05E2\u05E9"\u05D8.', en: "Golden chain of early Chasidic masters." } },
    { id: "bnei-brak", lat: 32.08, lng: 34.83, category: { yi: "\u05D0\u05E8\u05E5 \u05D9\u05E9\u05E8\u05D0\u05DC", en: "Israel" }, name: { yi: "\u05D1\u05E0\u05D9 \u05D1\u05E8\u05E7 (Bnei Brak)", en: "Bnei Brak, Israel" }, detail: { yi: "\u05D6\u05D0\u05E4\u05D9\u05E8 \u05D0\u05D5\u05DF \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8", en: "Zafir & Eimer" }, people: { yi: "\u05E8' \u05D7\u05D9\u05D9\u05DD \u05D6\u05D0\u05E4\u05D9\u05E8 (1958 '\u05E9\u05E2\u05E8\u05D9\u05DD'), \u05E8' \u05D9\u05D4\u05D5\u05E9\u05E2 \u05D0\u05D5\u05DF \u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8", en: "R' Chaim Zafir (1958 She'arim), R' Shia & Esther Yenta Eimer" }, note: { yi: "\u05D0\u05D9\u05DF \u05D1\u05E0\u05D9 \u05D1\u05E8\u05E7 \u05D4\u05D0\u05D1\u05DF \u05D3\u05D9 \u05D6\u05D0\u05E4\u05D9\u05E8 \u05D0\u05D5\u05DF \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8 \u05DE\u05E9\u05E4\u05D7\u05D5\u05EA \u05D0\u05D9\u05D1\u05E2\u05E8\u05D2\u05E2\u05D1\u05D5\u05D9\u05D8 \u05E0\u05D0\u05DA \u05D3\u05E2\u05E8 \u05DE\u05DC\u05D7\u05DE\u05D4.", en: "Postwar rebuilding home of the Zafir and Eimer families." } },
    { id: "montreal", lat: 45.5, lng: -73.57, category: { yi: "\u05D0\u05DE\u05E2\u05E8\u05D9\u05E7\u05E2 \u05D0\u05D5\u05DF \u05E7\u05D0\u05E0\u05D0\u05D3\u05E2", en: "North America" }, name: { yi: "\u05DE\u05D0\u05E0\u05D8\u05E8\u05E2\u05D0\u05DC (Montreal)", en: "Montreal, Canada" }, detail: { yi: "\u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05D1\u05E8\u05D9\u05D3\u05E2\u05E8", en: "Breier brothers" }, people: { yi: `\u05E8' \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05D6"\u05DC \u05D0\u05D5\u05DF \u05D6\u05D9\u05D9\u05DF \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8 \u05E8' \u05D7\u05D9\u05D9\u05DD \u05D9\u05D5\u05E1\u05E3 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 (#1893)`, en: `Reb Shlomo Zev Breier z"l & brother R' Chaim Yosef Breier (#1893)` }, note: { yi: "\u05E2\u05E8\u05E9\u05D8\u05E2 \u05E1\u05D8\u05D0\u05E0\u05E6\u05D9\u05E2 \u05D0\u05D9\u05DF \u05E6\u05E4\u05D5\u05DF-\u05D0\u05DE\u05E2\u05E8\u05D9\u05E7\u05E2 \u05E4\u05D0\u05E8 \u05D3\u05E2\u05E8 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05DE\u05E9\u05E4\u05D7\u05D4.", en: "First North American home for the Breier brothers." } },
    { id: "williamsburg", lat: 40.71, lng: -73.96, category: { yi: "\u05D0\u05DE\u05E2\u05E8\u05D9\u05E7\u05E2 \u05D0\u05D5\u05DF \u05E7\u05D0\u05E0\u05D0\u05D3\u05E2", en: "North America" }, name: { yi: "\u05D5\u05D5\u05D9\u05DC\u05D9\u05D0\u05DE\u05E1\u05D1\u05D5\u05E8\u05D2 (Williamsburg)", en: "Williamsburg, Brooklyn" }, detail: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 \u05D0\u05D5\u05DF \u05D6\u05D0\u05E4\u05D9\u05E8 \u05D4\u05D9\u05D9\u05DD, \u05D0\u05D5\u05DF \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D4\u05D9\"\u05D3 (1962)", en: "Hollender & Zafir home, and R' Dov Eisdorfer הי\"ד (1962)" }, people: { yi: "\u05E8' \u05DE\u05EA\u05EA\u05D9\u05D4\u05D5 \u05D3\u05D5\u05D1 \u05D0\u05D5\u05DF \u05D7\u05E0\u05D4 \u05E4\u05D9\u05D9\u05D2\u05D0 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8, \u05E8' \u05D9\u05E2\u05E7\u05D1 \u05D6\u05DC\u05DE\u05DF \u05D0\u05D5\u05DF \u05E4\u05E8\u05D5\u05DE\u05E2\u05D8 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8, \u05E8' \u05D3\u05D5\u05D3 \u05D3\u05D5\u05D1 \u05D0\u05D5\u05DF \u05E8\u05D1\u05E7\u05D4 \u05D6\u05D0\u05E4\u05D9\u05E8, \u05D0\u05D5\u05DF \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "R' Matisyahu Dov & Chana Faiga Hollender, R' Yaakov Zalman & Frimet Hollender, R' Dovid Dov & Rivkah Zafir, and R' Dov & Bubby Rachel Eisdorfer" }, note: { yi: "\u05D3\u05D0 \u05D5\u05D5\u05D0\u05D5\u05D9\u05E0\u05E2\u05DF \u05D9\u05D5\u05E9\u05E2'\u05E1 \u05E2\u05DC\u05D8\u05E2\u05E8\u05DF \u05D0\u05D5\u05DF \u05D1\u05D9\u05D9\u05D3\u05E2 \u05D6\u05D9\u05D9\u05D3\u05E2\u05E1, \u05D0\u05D5\u05DF \u05D3\u05D0 \u05D4\u05D0\u05D8 \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D2\u05E2\u05D3\u05D9\u05E0\u05D8 \u05D3\u05E2\u05DD \u05DB\u05DC\u05DC \u05DE\u05D9\u05D8 \u05DE\u05E1\u05D9\u05E8\u05D5\u05EA \u05E0\u05E4\u05E9 \u05D1\u05D9\u05D6 \u05DB' \u05EA\u05E9\u05E8\u05D9 \u05EA\u05E9\u05DB\"\u05D2.", en: "Home today of Shia's parents and both of his grandfathers, and where R' Dov Eisdorfer served the community until he was killed al kiddush Hashem on Oct 18, 1962." } },
    { id: "boro-park", lat: 40.63, lng: -73.99, category: { yi: "\u05D0\u05DE\u05E2\u05E8\u05D9\u05E7\u05E2 \u05D0\u05D5\u05DF \u05E7\u05D0\u05E0\u05D0\u05D3\u05E2", en: "North America" }, name: { yi: "\u05D1\u05D0\u05E8\u05D0 \u05E4\u05D0\u05E8\u05E7 (Boro Park)", en: "Boro Park, Brooklyn" }, detail: { yi: "\u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05D4\u05D9\u05D9\u05DD", en: "Breier family home" }, people: { yi: "\u05E8' \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D0\u05D5\u05DF \u05D7\u05E1\u05D9\u05D0 \u05E4\u05E8\u05D9\u05D9\u05D3\u05D0 \u05EA\u05E8\u05E6\u05D4 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8", en: "Reb Shlomo Zev & Chasya Freida Tirtza Breier" }, note: { yi: "\u05D4\u05D9\u05D9\u05DD \u05E4\u05D5\u05DF \u05D3\u05E2\u05E8 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8 \u05DE\u05E9\u05E4\u05D7\u05D4 \u05E0\u05D0\u05DA \u05DE\u05D0\u05E0\u05D8\u05E8\u05E2\u05D0\u05DC.", en: "Home of Reb Shlomo Zev Breier after Montreal." } },
    { id: "kiryas-yoel", lat: 41.34, lng: -74.17, category: { yi: "\u05D0\u05DE\u05E2\u05E8\u05D9\u05E7\u05E2 \u05D0\u05D5\u05DF \u05E7\u05D0\u05E0\u05D0\u05D3\u05E2", en: "North America" }, name: { yi: "\u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC (Kiryas Yoel)", en: "Kiryas Yoel, NY" }, detail: { yi: "\u05D3\u05E2\u05E8 \u05D1\u05D9\u05EA \u05E2\u05D5\u05DC\u05DD \u05E4\u05D5\u05DF \u05D0\u05DC\u05E2 4 \u05E6\u05D5\u05D5\u05D9\u05D9\u05D2\u05DF", en: "Resting place across all 4 branches" }, people: { yi: "\u05E8' \u05D2\u05E2\u05E6\u05D9\u05DC \u05D0\u05D5\u05DF \u05E9\u05E8\u05D4 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8, \u05E8' \u05D7\u05D9\u05D9\u05DD \u05D0\u05D5\u05DF \u05D7\u05D9\u05D4 \u05E9\u05E8\u05D4 \u05D6\u05D0\u05E4\u05D9\u05E8, \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D5\u05DF \u05E8\u05D7\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8, \u05E8' \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8", en: "Hollender, Zafir, Eisdorfer, Laks, and Breier matzeivos" }, note: { yi: "\u05D3\u05D9 \u05DE\u05E6\u05D1\u05D5\u05EA \u05D3\u05D0 \u05D4\u05D0\u05D1\u05DF \u05D2\u05E2\u05D4\u05D0\u05DC\u05E4\u05DF \u05D1\u05D0\u05E9\u05D8\u05E2\u05D8\u05D9\u05D2\u05DF \u05D3\u05E2\u05DD \u05D2\u05D0\u05E0\u05E6\u05DF \u05D9\u05D5\u05D7\u05E1.", en: "The matzeivos here helped confirm the whole family tree." } },
    { id: "monsey", lat: 41.1112, lng: -74.0685, category: { yi: "אמעריקע און קאנאדע", en: "North America" }, name: { yi: "מאנסי (Monsey, NY)", en: "Monsey, NY" }, detail: { yi: "היינטיגע היים פון יושע, יודת און די קינדער, און פון יודת'ס עלטערן", en: "Home today of Shia, Yides and the children, and of Yides's parents" }, people: { yi: "יושע, יודת, אברהם יצחק און שלמה זאב, ר' משה דוב און אסתר פערל אייזדארפער", en: "Shia, Yides, Avrum Yitzchok & Shloma Zev, R' Moshe Dov & Esther Perl Eisdorfer" }, note: { yi: "דא וואוינען יושע, יודת און די קינדער, און אויך יודת'ס עלטערן.", en: "Home of Shia, Yides and the children, and Yides's parents." } }
  ];
  // === 5. STORIES TIMELINE ===
  var STORIES = [
    {
      year: "1770s-1840",
      title: { yi: "\u2605 \u05D3\u05E2\u05E8 \u05D1\u05D5\u05D8\u05E9\u05D0\u05D8\u05E9\u05E2\u05E8 \u05E8\u05D1, \u05D5\u05D5\u05D0\u05D5 \u05D1\u05D9\u05D9\u05D3\u05E2 \u05E6\u05D3\u05D3\u05D9\u05DD \u05D8\u05E8\u05E2\u05E4\u05DF \u05D6\u05D9\u05DA", en: "\u2605 The Buczacz Rav, Where Both Sides Meet" },
      branch: "shared",
      body: {
        yi: `\u05D3\u05D0\u05E1 \u05E9\u05E2\u05E0\u05E1\u05D8\u05E2 \u05D7\u05D9\u05D3\u05D5\u05E9 \u05D0\u05D9\u05DF \u05D0\u05D5\u05E0\u05D6\u05E2\u05E8 \u05DE\u05E9\u05E4\u05D7\u05D4-\u05D2\u05E2\u05E9\u05D9\u05DB\u05D8\u05E2: \u05E1\u05D9\u05D9 \u05D8\u05D0\u05D8\u05E2 \u05D9\u05D5\u05E9\u05E2 (\u05D3\u05D5\u05E8\u05DA \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 \u2190 \u05e4\u05e8\u05d9\u05e2\u05d3\u05de\u05d0\u05df \u2190 \u05D2\u05D9\u05D8\u05DC \u05DC\u05D0\u05E7\u05E1 \u2190 \u05D4\u05DE\u05E7\u05D5\u05D1\u05DC \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05DC\u05D0\u05E7\u05E1 \u05D4\u05D9\"\u05D3) \u05D0\u05D5\u05DF \u05E1\u05D9\u05D9 \u05DE\u05D0\u05DE\u05E2 \u05D9\u05D5\u05D3\u05EA (\u05D3\u05D5\u05E8\u05DA \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u2190 \u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC \u05DC\u05E2\u05D1\u05D0\u05D5\u05D5\u05D9\u05D8\u05E9 \u2190 \u05DC\u05D0\u05D4 \u05DC\u05D0\u05E7\u05E1 \u2190 \u05E8' \u05DE\u05E9\u05D4 \u05DC\u05D0\u05E7\u05E1) \u05E7\u05D5\u05DE\u05E2\u05DF \u05E6\u05D5\u05E8\u05D9\u05E7 \u05E6\u05D5 \u05E8' \u05D9\u05E9\u05E8\u05D0\u05DC \u05D3\u05D5\u05D1 \u05DC\u05D0\u05E7\u05E1 \u05D0\u05D5\u05DF \u2605 \u05D3\u05E2\u05DD \u05D1\u05D5\u05D8\u05E9\u05D0\u05D8\u05E9\u05E2\u05E8 \u05E8\u05D1 \u05D6\u05D9"\u05E2, \u05D0\u05D5\u05DF \u05E4\u05D5\u05DF \u05D3\u05D0\u05E8\u05D8 \u05E6\u05D5\u05DD \u05E4\u05E8\u05E2\u05DE\u05D9\u05E9\u05DC\u05D0\u05E0\u05E2\u05E8, \u05D6\u05DC\u05D0\u05D8\u05E9\u05D0\u05D5\u05D5\u05E2\u05E8 \u05DE\u05D2\u05D9\u05D3, \u05E9"\u05DA, \u05EA\u05D5\u05E1\u05E4\u05D5\u05EA \u05D9\u05D5\u05DD \u05D8\u05D5\u05D1 \u05D0\u05D5\u05DF \u05E0\u05D5\u05D3\u05E2 \u05D1\u05D9\u05D4\u05D5\u05D3\u05D4!`,
        en: `The most special find in our family tree: both Shia (Hollender \u2190 Friedman \u2190 Gittel Laks \u2190 Mekubal R' Avraham David Laks \u05D4\u05D9\"\u05D3) and Yides (Eisdorfer \u2190 Bubby Rachel Lebovits \u2190 Leah Laks \u2190 R' Moshe Laks) meet back at R' Yisrael Dov Laks and \u2605 the Buczacz Rav, and from there the golden chain goes on to the Premishlaner, Zlotchover Maggid, Shach, Tosafos Yom Tov, and Noda BiYehuda.`
      }
    },
    {
      year: "1944",
      title: { yi: '\u05E8\u05D0\u05D7\u05D0\u05D5\u05D5 \u05D0\u05D5\u05DF \u05D3\u05D9 \u05E7\u05D3\u05D5\u05E9\u05D9\u05DD \u05E4\u05D5\u05DF \u05EA\u05E9"\u05D3-\u05EA\u05E9"\u05D4', en: "Rahov & the Martyrs of 1944" },
      branch: "hollender",
      body: {
        yi: `\u05D0\u05D9\u05DF \u05D0\u05D9\u05D9\u05E8-\u05D0\u05DC\u05D5\u05DC \u05EA\u05E9"\u05D3 \u05D0\u05D5\u05DF \u05DB\u05E1\u05DC\u05D5 \u05EA\u05E9"\u05D4 \u05D6\u05E2\u05E0\u05E2\u05DF \u05D0\u05D5\u05DE\u05D2\u05E2\u05E7\u05D5\u05DE\u05E2\u05DF \u05E2"\u05E7 \u05D4\u05E9\u05DD \u05D0\u05D5\u05E0\u05D6\u05E2\u05E8\u05E2 \u05D6\u05D9\u05D9\u05D3\u05E2\u05E1 \u05D0\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2\u05E1: \u05E8' \u05D9\u05E9\u05E8\u05D0\u05DC \u05DE\u05E9\u05D4 \u05D0\u05D5\u05DF \u05D0\u05DC\u05D8\u05D0 \u05D2\u05D0\u05DC\u05D3\u05D0 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 \u05E4\u05D5\u05DF \u05E8\u05D0\u05D7\u05D0\u05D5\u05D5, \u05D4\u05DE\u05E7\u05D5\u05D1\u05DC \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05DC\u05D0\u05E7\u05E1 \u05D4\u05D9\"\u05D3, \u05D0\u05D5\u05DF \u05D3\u05D9 \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8 \u05E2\u05DC\u05D8\u05E2\u05E8\u05DF \u05DE\u05D9\u05D8 \u05D6\u05D9\u05D9\u05E2\u05E8\u05E2 \u05E7\u05D9\u05E0\u05D3\u05E2\u05E8. \u05E4\u05D5\u05DF \u05D9\u05E2\u05E0\u05E2 \u05E4\u05D9\u05E0\u05E1\u05D8\u05E2\u05E8\u05E2 \u05D8\u05E2\u05D2 \u05D6\u05E2\u05E0\u05E2\u05DF \u05D0\u05E8\u05D5\u05D9\u05E1 \u05D3\u05D9 \u05D2\u05D9\u05D1\u05D5\u05E8\u05D9\u05DD \u05D5\u05D5\u05D0\u05E1 \u05D4\u05D0\u05D1\u05DF \u05D2\u05E2\u05D1\u05D5\u05D9\u05D8 \u05E0\u05D9\u05D9\u05E2 \u05D0\u05D9\u05D3\u05D9\u05E9\u05E2 \u05D4\u05D9\u05D9\u05D6\u05E2\u05E8.`,
        en: `In 1944, our ancestors R' Yisrael Moshe & Alta Golda Hollender of Rahov, Mekubal R' Avraham David Laks \u05D4\u05D9\"\u05D3, and the Eimer parents with nine children were murdered in the Holocaust. From their memory rose the survivors who rebuilt every branch of our family.`
      }
    },
    {
      year: "1944-1946",
      title: { yi: "\u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC'\u05E1 \u05E0\u05E1 \u05D0\u05D9\u05DF \u05D3\u05E2\u05E8 \u05D4\u05D9\u05D9\u05DC \u05D0\u05D5\u05DF \u05D3\u05E2\u05D1\u05E8\u05E2\u05E6\u05D9\u05DF", en: "Bubby Rachel's Cave Survival & Debrecen" },
      branch: "eisdorfer",
      body: {
        yi: `\u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC (\u05DC\u05E2\u05D1\u05D0\u05D5\u05D5\u05D9\u05D8\u05E9) \u05E4\u05D5\u05DF \u05D7\u05D5\u05E1\u05D8 \u05D4\u05D0\u05D8 \u05D6\u05D9\u05DA \u05D1\u05D0\u05D4\u05D0\u05DC\u05D8\u05DF \u05D0\u05D9\u05DF \u05D0 \u05D4\u05D9\u05D9\u05DC \u05D1\u05E9\u05E2\u05EA \u05D3\u05E2\u05E8 \u05E6\u05D5\u05D5\u05D9\u05D9\u05D8\u05E2\u05E8 \u05D5\u05D5\u05E2\u05DC\u05D8-\u05DE\u05DC\u05D7\u05DE\u05D4 \u05D0\u05D5\u05DF \u05D6\u05D9\u05DA \u05D2\u05E2\u05E8\u05D0\u05D8\u05E2\u05D5\u05D5\u05E2\u05D8 \u05D1\u05E0\u05E1. \u05D2\u05DC\u05D9\u05D9\u05DA \u05E0\u05D0\u05DA \u05D3\u05E2\u05E8 \u05DE\u05DC\u05D7\u05DE\u05D4, \u05D3\u05E2\u05DD 22\u05E1\u05D8\u05DF \u05D0\u05E4\u05E8\u05D9\u05DC 1946, \u05D4\u05D0\u05D1\u05DF \u05D6\u05D9 \u05D0\u05D5\u05DF \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF \u05D6\u05D9\u05D9\u05E2\u05E8 \u05D6\u05D5\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D6"\u05DC \u05D0\u05D5\u05D9\u05E3 32a Simonffy utca \u05D0\u05D9\u05DF \u05D3\u05E2\u05D1\u05E8\u05E2\u05E6\u05D9\u05DF, \u05E0\u05D0\u05DA \u05D5\u05D5\u05E2\u05DE\u05E2\u05DF \u05D0\u05D5\u05E0\u05D6\u05E2\u05E8 \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D4\u05D9\u05D9\u05E1\u05D8!`,
        en: `Bubby Rachel (Lebovits) of Chust survived WWII by hiding in a cave. Right after the war, on April 22, 1946, she and R' Dov Eisdorfer welcomed their son R' Avraham Yitzchak z"l at 32a Simonffy utca in Debrecen, who our Avrum Yitzchok is named after!`
      }
    },
    {
      year: "1940s",
      title: { yi: "ר' בערל'ס אפענע שטוב אין דעברעצין", en: "R' Berl's Open House in Debrecen" },
      branch: "eisdorfer",
      body: {
        yi: "נאך די מלחמה זענען ר' בערל אייזדארפער ז\"ל און זיין פרוי געבליבן וואוינען אין דעברעצין, און זייער שטוב איז געווען אפן פאר יעדן. הונדערטער פליטים האבן דארט געטראפן א ווארימע אכסניא מיט נארהאפטיגע סעודות און ריינע בגדים, וואס האט זיי געגעבן דעם טרייב-קראפט צוריק אנצוהייבן א נייעם לעבן.",
        en: "After the war, R' Berl Eisdorfer z\"l and his wife stayed on in Debrecen, and their home was open to everyone. Hundreds of refugees found a warm place to stay there, with hearty meals and clean clothes, which gave them the strength to start a new life again."
      }
    },
    {
      year: "Late 1940s",
      title: { yi: "די ירושה חפצים אנשטאט דאס פארמעגן", en: "The Family Heirlooms Instead of the Fortune" },
      branch: "eisdorfer",
      body: {
        yi: "ווען אונגארן איז געווארן קאמוניסטיש, האט ר' בערל ז\"ל געוואלט פארלאזן אייראפע. ביים איבערלאזן אייראפע האט ער נישט געקענט מיטנעמען צופיל חפצים, אבער ער האט אויסגעקליבן מיטצונעמען די טייערע ירושה חפצים, זאגנדיג אז געלט וועט ער נאך קענען פארדינען אין אמעריקע, אבער די ירושה חפצים וועט ער קיינמאל נישט קענען צוריקבאקומען. אזוי האט ער מיטגענומען אן אלטע ירושה ספר תורה, א ש\"ס, א סלאוויטא תהלים, און א קובץ מיט חידושי תורה פון זיין טאטן הגה\"צ רבי אברהם פנחס זצ\"ל.",
        en: "When Hungary became communist, R' Berl z\"l wanted to leave Europe. He couldn't take many belongings with him, so he chose to take the precious family heirlooms, saying that money he could always earn again in America, but the heirlooms he would never be able to get back. So he took along an old family Sefer Torah, a Shas, a Slavita Tehillim, and a volume of chiddushei Torah from his father, R' Avraham Pinchas ztz\"l."
      }
    },
    {
      year: "Late 1940s",
      title: { yi: "\"שלום עליכם סאטמאר רב\"", en: "\"Shalom Aleichem, Satmar Rov!\"" },
      branch: "eisdorfer",
      body: {
        yi: "אנקומענדיג קיין ניו יארק זענען ר' בערל'ס צוויי קינדער געווען אפגעשוואכט, און מען האט זיי איבערגעלאזט אין א שפיטאל. ר' בערל ז\"ל איז ווייטער געפארן קיין קאנאדע, און פון דארט האט אים די סאטמארער קהלה געשיקט שריפטן, אנגעבענדיג אז ער איז א רב אין זייער קהלה, און אזוי האט ער געקענט קומען קיין ניו יארק. גלייך ביים אנקומען איז ער מיט זיין יונגן זון ר' אברהם יצחק ז\"ל געגאנגען שלום נעמען פונעם סאטמארן רבי'ן זי\"ע. דער רבי האט אים באגריסט מיט א שמייכל: \"שלום עליכם סאטמאר רב!\" און דער קליינער אברהם יצחק האט מיט זיין קינדערליכע תמימות געפרעגט זיין טאטן, צו דער רבי איז אויך סאטמארער רב...",
        en: "When they arrived in New York, R' Berl's two children were weak, and they were left in a hospital. R' Berl z\"l went on to Canada, and from there the Satmar kehillah sent him papers saying he was a rov in their kehillah, and with those he was able to come to New York. Right after arriving, he and his young son R' Avraham Yitzchak z\"l went to greet the Satmar Rebbe. The Rebbe greeted him with a smile: \"Shalom aleichem, Satmar Rov!\" And little Avraham Yitzchak, in his childlike innocence, asked his father if the Rebbe was also the Satmar Rov..."
      }
    },
    {
      year: "1950s",
      title: { yi: "וואס דער רבי האט איינגערוימט ביי כל נדרי", en: "What the Rebbe Whispered at Kol Nidrei" },
      branch: "eisdorfer",
      body: {
        yi: "איין יאר ביי כל נדרי, ווען דער סאטמארער רבי זי\"ע איז אריינגעקומען אין בית המדרש מיט א פנים ווי א מלאך אלקים, איז ער אנשטאט גלייך ארויפצוגיין צום עמוד, צוגעגאנגען צו ר' בערל ז\"ל און אים עפעס איינגערוימט. אלע ארום זענען געווארן נייגעריג, און טייל האבן אפילו אנגעטראגן געלט, אבי צו הערן וואס דער רבי האט געזאגט. שפעטער האט ר' בערל דערציילט: אינמיטן חודש אלול איז אן ארימאן געקומען צום רבי'ן אז ער דארף חתונה מאכן א קינד און האט נישט קיין געלט, און דער רבי האט געבעטן ר' בערל זאל עס נעמען אויף זיך. ר' בערל האט גלייך מסכים געווען, ער האט יעדן פון די וואס האבן אנגעטראגן געלט געבעטן זיך משתתף צו זיין, אליינס געגעבן א גרויסן סכום, און אין א קורצע צייט אריינגעטראגן דעם גאנצן סכום צום רבי'ן, וואס האט שטארק הנאה געהאט.",
        en: "One year at Kol Nidrei, as the Satmar Rebbe came into the beis medrash with a face like an angel, instead of going straight up to begin, he walked over to R' Berl z\"l and whispered something to him. Everyone around got curious, and some even offered money just to hear what the Rebbe had said. Later R' Berl told them: in the middle of Elul, a poor man had come to the Rebbe because he needed to marry off a child and had no money, and the Rebbe asked R' Berl to take it upon himself. R' Berl agreed right away. He asked everyone who had offered him money to join in, gave a large sum himself, and within a short time brought the whole amount to the Rebbe, who was very pleased."
      }
    },
    {
      year: "1950s-1962",
      title: { yi: "ר' בערל וויל זיך אפזאגן אלס טרעזשורער", en: "R' Berl Tries to Step Down as Treasurer" },
      branch: "eisdorfer",
      body: {
        yi: "ר' אברהם יצחק ז\"ל איז אלס בחור געפארן לערנען אין דער נייטרא ישיבה אין מאנט-קיסקא. א צייט שפעטער האבן זיך געוויסע מענטשן אפגערעדט פארן רבי'ן אז ר' בערל שיקט זיין זון לערנען ערגעץ אנדערש. איז ר' בערל ז\"ל אנגעקומען צום רבי'ן אין שטוב מיט די ביכער פון דער קהלה און די שליסל פונעם אפיס, און געזאגט אז ער זאגט זיך אפ אלס טרעזשורער. דעם רבי'ן האט עס זייער פארדראסן, און ער האט געזאגט: \"ר' בערל, איר זענט דאך א קלוגער איד, איר ווייסט דאך יא ווי גוט עס איז א ישיבה אויסער די שטאט!\" און ער האט אים שטארק געבעטן ווייטער צו בלייבן אויף זיין פאזיציע.",
        en: "As a bachur, R' Avraham Yitzchak z\"l went to learn in the Nitra Yeshiva in Mount Kisco. A while later, some people complained to the Rebbe that R' Berl was sending his son to learn somewhere else. So R' Berl z\"l came to the Rebbe's house holding the kehillah's books and the office keys, and said he was stepping down as treasurer. The Rebbe was very upset and said: \"R' Berl, you're a clever Jew, you know how good a yeshiva outside the city is!\" And he urged him to stay on in his position."
      }
    },
    {
      year: "1958",
      title: { yi: "\u05E8' \u05D7\u05D9\u05D9\u05DD \u05D6\u05D0\u05E4\u05D9\u05E8, \u05D0 \u05D1\u05D3\u05D7\u05DF \u05D5\u05D5\u05D0\u05E1 \u05D4\u05D0\u05D8 \u05DE\u05E9\u05DE\u05D7 \u05D2\u05E2\u05D5\u05D5\u05E2\u05DF \u05D0\u05D9\u05D3\u05DF", en: "R' Chaim Zafir, a Badchan Who Brought Simcha" },
      branch: "zafir",
      body: {
        yi: "\u05E0\u05D0\u05DB\u05D3\u05E2\u05DD \u05D5\u05D5\u05D0\u05E1 \u05E8' \u05D7\u05D9\u05D9\u05DD \u05D6\u05D0\u05E4\u05D9\u05E8 \u05D4\u05D0\u05D8 \u05E4\u05D0\u05E8\u05DC\u05D5\u05D9\u05E8\u05DF \u05D6\u05D9\u05D9\u05DF \u05E2\u05E8\u05E9\u05D8\u05E2 \u05DE\u05E9\u05E4\u05D7\u05D4 \u05D0\u05D9\u05DF \u05D7\u05D5\u05E8\u05D1\u05DF, \u05D4\u05D0\u05D8 \u05E2\u05E8 \u05D7\u05EA\u05D5\u05E0\u05D4 \u05D2\u05E2\u05D4\u05D0\u05D8 \u05DE\u05D9\u05D8 \u05D1\u05D0\u05D1\u05E2 \u05D7\u05D9\u05D4 \u05E9\u05E8\u05D4 \u05D0\u05D5\u05DF \u05D2\u05E2\u05D1\u05E8\u05E2\u05E0\u05D2\u05D8 \u05E9\u05DE\u05D7\u05D4 \u05E6\u05D5 \u05D8\u05D5\u05D9\u05D6\u05E0\u05D8\u05E2\u05E8 \u05D0\u05D9\u05D3\u05DF \u05D0\u05DC\u05E1 \u05D1\u05D0\u05DC\u05D9\u05D1\u05D8\u05E2\u05E8 \u05D1\u05D3\u05D7\u05DF \u05D0\u05D5\u05DF \u05D6\u05D9\u05E0\u05D2\u05E2\u05E8. \u05D3\u05D9 1958 \u05D1\u05E0\u05D9-\u05D1\u05E8\u05E7 \u05E6\u05D9\u05D9\u05D8\u05D5\u05E0\u05D2 '\u05E9\u05E2\u05E8\u05D9\u05DD' \u05D3\u05E2\u05E8\u05DE\u05D0\u05E0\u05D8 \u05D0\u05D9\u05DD \u05D1\u05E4\u05D9\u05E8\u05D5\u05E9! \u05E2\u05E8 \u05D4\u05D0\u05D8 \u05D6\u05D5\u05DB\u05D4 \u05D2\u05E2\u05D5\u05D5\u05E2\u05DF \u05E6\u05D5 \u05DC\u05E2\u05D1\u05DF \u05D1\u05D9\u05D6 90 \u05D9\u05D0\u05E8.",
        en: "After losing his first family in the Holocaust, R' Chaim Zafir rebuilt with Baba Chaya Sarah and brought simcha to so many as a beloved badchan and wedding singer, even mentioned in the 1958 Bnei Brak newspaper She'arim! He lived to age 90."
      }
    },
    {
      year: "1962",
      title: { yi: "\u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8'\u05E1 \u05DE\u05E1\u05D9\u05E8\u05D5\u05EA \u05E0\u05E4\u05E9 \u05D0\u05D5\u05DF \u05DE\u05E2\u05D9\u05D0\u05E8 \u05D5\u05D5\u05D0\u05D2\u05E0\u05E2\u05E8'\u05E1 \u05D8\u05E2\u05DC\u05E2\u05D2\u05E8\u05D0\u05DE\u05E2", en: "R' Dov Eisdorfer's Self-Sacrifice & Mayor Wagner's Telegram" },
      branch: "eisdorfer",
      body: {
        yi: `\u05DB' \u05EA\u05E9\u05E8\u05D9 \u05EA\u05E9\u05DB\"\u05D2 (18 \u05D0\u05E7\u05D8\u05D0\u05D1\u05E2\u05E8 1962), \u05D1\u05E9\u05E2\u05EA \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D4\u05D9\"\u05D3 \u05D4\u05D0\u05D8 \u05D2\u05E2\u05D8\u05E8\u05D0\u05D2\u05DF \u05D2\u05E2\u05DC\u05D8-\u05E0\u05D3\u05D1\u05D5\u05EA \u05E4\u05D0\u05E8 \u05D0 \u05D9\u05E9\u05D9\u05D1\u05D4 \u05D0\u05D9\u05DF \u05D5\u05D5\u05D9\u05DC\u05D9\u05D0\u05DE\u05E1\u05D1\u05D5\u05E8\u05D2, \u05D0\u05D9\u05D6 \u05E2\u05E8 \u05D0\u05D5\u05DE\u05D2\u05E2\u05E7\u05D5\u05DE\u05E2\u05DF \u05E2\u05DC \u05E7\u05D9\u05D3\u05D5\u05E9 \u05D4\u05E9\u05DD. \u05D3\u05D9 \u05D2\u05D0\u05E0\u05E6\u05E2 \u05E9\u05D8\u05D0\u05D8 \u05D0\u05D9\u05D6 \u05D2\u05E2\u05D5\u05D5\u05E2\u05DF \u05D0\u05D5\u05D9\u05E4\u05D2\u05E2\u05D8\u05E8\u05D9\u05D9\u05E1\u05DC\u05D8, \u05D0\u05D5\u05DF \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7'\u05E1 \u05DE\u05E2\u05D9\u05D0\u05E8 \u05E8\u05D0\u05D1\u05E2\u05E8\u05D8 \u05D5\u05D5\u05D0\u05D2\u05E0\u05E2\u05E8 \u05D4\u05D0\u05D8 \u05D2\u05E2\u05E9\u05D9\u05E7\u05D8 \u05D0 \u05E4\u05E2\u05E8\u05D6\u05E2\u05E0\u05DC\u05D9\u05DB\u05E2 \u05D8\u05E2\u05DC\u05E2\u05D2\u05E8\u05D0\u05DE\u05E2 \u05E6\u05D5 \u05D3\u05E2\u05E8 \u05DE\u05E9\u05E4\u05D7\u05D4.`,
        en: `On 20 Tishrei 5723 (Oct 18, 1962), R' Dov Eisdorfer \u05D4\u05D9\"\u05D3 was murdered in Williamsburg while carrying yeshiva charity funds. All of New York was shaken, and Mayor Robert F. Wagner sent a personal condolence telegram to the family.`
      }
    },
    {
      year: "1962-1963",
      title: { yi: "\"איצט וועל איך זיין דיין נאנטסטער מענטש\"", en: "\"Now I Will Be Your Closest Person\"" },
      branch: "eisdorfer",
      body: {
        yi: "נאך די פטירה פון זיין טאטן, האט ר' אברהם יצחק ז\"ל זוכה געווען צו א קירבות יתירה פונעם סאטמארן רבי'ן זי\"ע, וואס האט זיך אראפגעלאזט צו אים ממש ווי א טאטע צו א קינד. דער רבי האט אים געזאגט: \"דיין טאטע איז מיר געווען דער נאנטסטער מענטש, איצט וועל איך זיין דיין נאנטסטער מענטש,\" און אז וואס ער וויל נאר, זאל ער קומען ביי אים בעטן. ר' אברהם יצחק איז געווארן ווי א בן בית ביים רבי'ן אין שטוב, און פאר יעדע זאך, גרויס אדער קליין, האט ער זיך געוואנדן צום רבי'ן.",
        en: "After his father's passing, R' Avraham Yitzchak z\"l was zocheh to a special closeness from the Satmar Rebbe, who came down to him just like a father to a child. The Rebbe told him: \"Your father was my closest person, now I will be your closest person,\" and that whatever he wanted, he should come and ask him. R' Avraham Yitzchak became like one of the family in the Rebbe's home, and for everything, big or small, he turned to the Rebbe."
      }
    },
    {
      year: "1960s",
      title: { yi: "דער נייטרא רב פארט מיט צום דאקטאר", en: "The Nitra Rav Goes Along to the Doctor" },
      branch: "eisdorfer",
      body: {
        yi: "אלס בחור אין דער נייטרא ישיבה האט זיך ר' אברהם יצחק ז\"ל אמאל נישט גוט געשפירט, מיט שטארקע מאגן ווייטאג. דער נייטרא רב זצ\"ל האט אים אויסגעפרעגט און געזאגט אז מען דארף גיין צו א דאקטאר. דעם טאג פונעם אפוינטמענט איז דער רב אריינגעקומען אין בית המדרש מיטן אויבער-מלבוש אין האנט, און איז מיטגעגאנגען מיט אים צו דער באן. צום גרויסן וואונדער פונעם בחור איז דער רב אויך אריין אין דער באן, מיטגעפארן קיין מאנהעטן, און אפילו מיטגעהערט דעם דיאגנאז. יארן שפעטער האט דער נייטרא רב אים דערציילט אז פון די תשובות האט ער גלייך געזען אז עס איז גארנישט, נאר ווייל ער האט אין דער ישיבה נישט געהאט גענוג צייט צו פארברענגען מיט אים פערזענליך, האט ער אויסגעשטעלט א נסיעה פון צוויי שעה אהין און צוויי שעה צוריק, כדי צו קענען שמועסן מיט אים כדבר איש אל בנו.",
        en: "As a bachur in the Nitra Yeshiva, R' Avraham Yitzchak z\"l once didn't feel well and had strong stomach pains. The Nitra Rav ztz\"l asked him all about it and said he should see a doctor. On the day of the appointment, the Rav walked into the beis medrash with his coat in his hand and went with him to the train. To the bachur's great surprise, the Rav got on the train too, rode with him to Manhattan, and even stayed to hear the diagnosis. Years later, the Nitra Rav told him that from his answers he had seen right away that it was nothing, but since in the yeshiva he never had enough time to spend with him personally, he set up a trip of two hours there and two hours back, so he could talk with him like a father with his son."
      }
    },
    {
      year: "Later years",
      title: { yi: "די גאנצע דירה פארן נייטרא רב", en: "The Whole Apartment for the Nitra Rav" },
      branch: "eisdorfer",
      body: {
        yi: "ווען דער נייטרא רב זצ\"ל פלעגט קומען קיין בארא פארק אויף שבתים און אקציעס פאר דער ישיבה, איז ער איינגעשטאנען ביי ר' אברהם יצחק ז\"ל. ר' אברהם יצחק האט זיך מיט זיין גאנצע משפחה אראפגעצויגן אויפן אונטערשטן שטאק, און איבערגעגעבן זיין גאנצע דירה פארן רב. איין יאר האט ער עקסטער איינגעקויפט טיש און בענקלעך און זיי אראפגעשטעלט ביים וואלד, כדי דער רב זאל דארט קענען זיצן און לערנען. ווען די בני משפחה האבן געפרעגט פארוואס, עס איז דאך שוין דא א טיש און בענקלעך אויפן גאניק, האט ער געענטפערט מיט א פשטות: אויב דער רב וועט זיך וועלן זיצן אונטער די ביימער, וויל ער נישט אז ער זאל זיך דארפן מטריח זיין צו שלעפן א בענקל ביז צום וואלד.",
        en: "When the Nitra Rav ztz\"l came to Boro Park for Shabbosim and events for the yeshiva, he stayed at R' Avraham Yitzchak z\"l's home. R' Avraham Yitzchak and his whole family moved down to the lower floor and gave their whole apartment over to the Rav. One year he bought an extra table and benches and set them up by the woods, so the Rav could sit and learn there. When the family asked why, since there was already a table and benches on the porch, he answered simply: if the Rav wants to sit under the trees, he doesn't want him to have to bother dragging a bench all the way to the woods."
      }
    },
    {
      year: "1950s-2021",
      title: { yi: "\u05E8' \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8, \u05D0\u05D5\u05E0\u05D2\u05D0\u05E8\u05DF \u2192 \u05DE\u05D0\u05E0\u05D8\u05E8\u05E2\u05D0\u05DC \u2192 \u05D1\u05D0\u05E8\u05D0 \u05E4\u05D0\u05E8\u05E7", en: "Reb Shlomo Zev Breier, Hungary \u2192 Montreal \u2192 Boro Park" },
      branch: "breuer",
      body: {
        yi: "\u05D6\u05D5\u05DF \u05E4\u05D5\u05DF \u05E8' \u05DE\u05E9\u05D4 \u05D1\u05DF \u05E8' \u05D7\u05D9\u05D9\u05DD \u05D0\u05E8\u05D9\u05D4 \u05D0\u05D5\u05DF \u05D1\u05E8\u05DB\u05D4 \u05D0\u05D9\u05D9\u05D3\u05DC \u05D1\u05E8\u05D9\u05D9\u05E2\u05E8. \u05E6\u05D5\u05D6\u05D0\u05DE\u05E2\u05DF \u05DE\u05D9\u05D8 \u05D6\u05D9\u05D9\u05E0\u05E2 \u05D1\u05E8\u05D9\u05D3\u05E2\u05E8 \u05E8' \u05D7\u05D9\u05D9\u05DD \u05D9\u05D5\u05E1\u05E3 (\u05DE\u05D0\u05E0\u05D8\u05E8\u05E2\u05D0\u05DC) \u05D0\u05D5\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D4\u05D0\u05D8 \u05E2\u05E8 \u05D0\u05D9\u05D1\u05E2\u05E8\u05D2\u05E2\u05E4\u05DC\u05D0\u05E0\u05E6\u05D8 \u05D0\u05D5\u05E0\u05D2\u05D0\u05E8\u05D9\u05E9\u05E2 \u05E2\u05E8\u05DC\u05D9\u05DB\u05E7\u05D9\u05D9\u05D8 \u05D0\u05D9\u05DF \u05E7\u05D0\u05E0\u05D0\u05D3\u05E2 \u05D0\u05D5\u05DF \u05E0\u05D9\u05D5 \u05D9\u05D0\u05E8\u05E7. \u05D0\u05DC\u05E1 \u05D1\u05D7\u05D5\u05E8 \u05D0\u05D9\u05D6 \u05E2\u05E8 \u05D0\u05E8\u05D5\u05D9\u05E1 \u05E4\u05D5\u05DF \u05D0\u05D5\u05E0\u05D2\u05D0\u05E8\u05DF \u05D0\u05D5\u05D9\u05E3 \u05D3\u05E2\u05E8 \u05DC\u05E2\u05E6\u05D8\u05E2\u05E8 \u05E9\u05D9\u05E3 \u05E4\u05D0\u05E8 \u05D3\u05D9 \u05DE\u05DC\u05D7\u05DE\u05D4, \u05DE\u05D9\u05D8 \u05D3\u05D9 \u05D1\u05E8\u05DB\u05D4 \u05E4\u05D5\u05E0\u05E2\u05DD \u05E1\u05D0\u05D8\u05DE\u05D0\u05E8\u05DF \u05E8\u05D1\u05D9'\u05DF. \u05D3\u05D0\u05E1 \u05E8\u05D5\u05D1 \u05E4\u05D5\u05DF \u05D6\u05D9\u05D9\u05DF \u05DC\u05E2\u05D1\u05DF \u05D4\u05D0\u05D8 \u05E2\u05E8 \u05D2\u05E2\u05D5\u05D5\u05D0\u05D5\u05D9\u05E0\u05D8 \u05D0\u05D9\u05DF \u05DE\u05D0\u05E0\u05D8\u05E8\u05E2\u05D0\u05DC, \u05D0\u05D5\u05DF \u05D0\u05E8\u05D5\u05DD 15 \u05D9\u05D0\u05E8 \u05E4\u05D0\u05E8 \u05D6\u05D9\u05D9\u05DF \u05E4\u05D8\u05D9\u05E8\u05D4 \u05D4\u05D0\u05D8 \u05E2\u05E8 \u05D6\u05D9\u05DA \u05D0\u05E8\u05D9\u05D1\u05E2\u05E8\u05D2\u05E2\u05E6\u05D5\u05D9\u05D2\u05DF \u05E7\u05D9\u05D9\u05DF \u05D1\u05D0\u05E8\u05D0 \u05E4\u05D0\u05E8\u05E7, \u05D5\u05D5\u05D0\u05D5 \u05E2\u05E8 \u05D4\u05D0\u05D8 \u05D2\u05E2\u05D6\u05D0\u05D2\u05D8 \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05DD \u05D0\u05D9\u05E0\u05E2\u05DD \u05E1\u05D0\u05D8\u05DE\u05D0\u05E8\u05DF \u05D1\u05D9\u05EA \u05D4\u05DE\u05D3\u05E8\u05E9 \u05D0\u05D5\u05DF \u05D2\u05E2\u05D3\u05D0\u05D5\u05D5\u05E2\u05E0\u05D8 \u05D0\u05D9\u05E0\u05E2\u05DD \u05D5\u05D5\u05D0\u05DC\u05E7\u05D0\u05E0\u05E2\u05E8 \u05D1\u05D9\u05EA \u05D4\u05DE\u05D3\u05E8\u05E9 \u05D0\u05D5\u05D9\u05E3 57\u05E1\u05D8\u05E2 \u05D2\u05D0\u05E1. \u05D0\u05D5\u05DF \u05D4\u05D9\u05D9\u05E0\u05D8 \u05D8\u05E8\u05D0\u05D2\u05D8 \u05D0\u05D5\u05E0\u05D6\u05E2\u05E8 \u05E9\u05DC\u05DE\u05D4 \u05D6\u05D0\u05D1 \u05D6\u05D9\u05D9\u05DF \u05E0\u05D0\u05DE\u05E2\u05DF!",
        en: "Son of R' Moshe ben R' Chaim Aryeh & Bracha Eidel Breier. Alongside his brothers R' Chaim Yosef (Montreal) and R' Avraham, he brought Hungarian Yiddishkeit to North America. As a bachur he left Hungary on the last boat before the war, with the Satmar Rebbe's bracha. He lived most of his life in Montreal, and about 15 years before his petirah he moved to Boro Park, where he gave shiurim in the Satmar Beis Medrash and davened at the Volkoner Beis Medrash on 57th Street. Today our Shloma Zev carries his name."
      }
    }
  ];
  // === 6. PICTURES GALLERY ===
  var GALLERY = [
    { id: "g18", kind: "portraits", src: "./photos/avrum-yitzchok.jpg", ratio: "1600/2400", title: { yi: "\u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Avrum Yitzchok Hollender" }, caption: { yi: "\u05D0\u05D5\u05E0\u05D6\u05E2\u05E8 \u05D1\u05DB\u05D5\u05E8", en: "Our eldest son" }, branch: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Hollender" } },
    { id: "g1", kind: "portraits", src: "./photos/chaim-zafir.jpg", ratio: "1100/825", title: { yi: "\u05E8' \u05D7\u05D9\u05D9\u05DD \u05D0\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2 \u05D7\u05D9\u05D4 \u05E9\u05E8\u05D4 \u05D6\u05D0\u05E4\u05D9\u05E8", en: "R' Chaim & Baba Chaya Sarah Zafir" }, caption: { yi: "\u05E8\u05E2\u05E1\u05D8\u05D0\u05E8\u05D9\u05E8\u05D8 \u05E4\u05D0\u05DE\u05D9\u05DC\u05D9\u05E2-\u05D1\u05D9\u05DC\u05D3", en: "Restored family portrait" }, branch: { yi: "\u05D6\u05D0\u05E4\u05D9\u05E8", en: "Zafir" } },
    { id: "g2", kind: "portraits", src: "./photos/esther-yenta-eimer-portrait.jpg", ratio: "864/887", title: { yi: '\u05DE\u05E8\u05EA \u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8 \u05E2"\u05D4', en: 'Esther Yenta Eimer a"h' }, caption: { yi: "\u05E8\u05E2\u05E1\u05D8\u05D0\u05E8\u05D9\u05E8\u05D8 \u05E4\u05D0\u05E8\u05D8\u05E8\u05E2\u05D8 (\u05DE\u05D0\u05DE\u05E2 \u05E4\u05D5\u05DF \u05D1\u05D0\u05D1\u05E2 \u05D6\u05D0\u05E4\u05D9\u05E8)", en: "Restored portrait (mother of Bubby Zafir)" }, branch: { yi: "\u05D0\u05D9\u05D9\u05DE\u05E2\u05E8", en: "Eimer" } },
    { id: "g3", kind: "portraits", src: "./photos/esther-yenta-eimer-wedding.jpg", ratio: "1100/827", title: { yi: "\u05D7\u05EA\u05D5\u05E0\u05D4 \u05D1\u05D9\u05DC\u05D3 \u05DE\u05D9\u05D8 \u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D0\u05D9\u05D9\u05DE\u05E2\u05E8", en: "Vintage wedding photo with Esther Yenta Eimer" }, caption: { yi: "\u05D0\u05D9\u05DF \u05E6\u05E2\u05E0\u05D8\u05E2\u05E8 \u05DE\u05D9\u05D8 \u05D3\u05E2\u05E8 \u05D2\u05D0\u05DC\u05D3\u05E2\u05E0\u05E2\u05E8 \u05E7\u05D9\u05D9\u05D8, \u05E8\u05E2\u05DB\u05D8\u05E1 \u05E4\u05D5\u05DF \u05D3\u05E2\u05E8 \u05DB\u05DC\u05D4", en: "Center with gold chain, right of the kallah" }, branch: { yi: "\u05D0\u05D9\u05D9\u05DE\u05E2\u05E8", en: "Eimer" } },
    { id: "g4", kind: "portraits", src: "./photos/havdalah-with-r-dov.jpg", ratio: "1100/1075", title: { yi: "\u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D1\u05D9\u05D9 \u05D4\u05D1\u05D3\u05DC\u05D4", en: "R' Dov Eisdorfer making Havdalah" }, caption: { yi: `\u05D0 \u05D8\u05D9\u05D9\u05E2\u05E8 \u05D4\u05D9\u05E1\u05D8\u05D0\u05E8\u05D9\u05E9 \u05D1\u05D9\u05DC\u05D3 \u05E4\u05D5\u05DF \u05E8' \u05D3\u05D5\u05D1 \u05D4\u05D9\"\u05D3`, en: `Historic photo of R' Dov Eisdorfer \u05D4\u05D9\"\u05D3` }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g5", kind: "portraits", src: "./photos/learning-with-r-dov.jpg", ratio: "851/1100", title: { yi: "\u05DC\u05E2\u05E8\u05E0\u05E2\u05DF \u05DE\u05D9\u05D8 \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Learning with R' Dov Eisdorfer" }, caption: { yi: "\u05E8' \u05D3\u05D5\u05D1 \u05DC\u05E2\u05E8\u05E0\u05D8 \u05DE\u05D9\u05D8 \u05D6\u05D9\u05D9\u05DF \u05D6\u05D5\u05DF \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7", en: "R' Dov learning with his son Avraham Yitzchak" }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g6", kind: "portraits", src: "./photos/avraham-yitzchak-eisdorfer-portrait.jpg", ratio: "816/1100", title: { yi: `\u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D6"\u05DC`, en: `R' Avraham Yitzchak Eisdorfer z"l` }, caption: { yi: "\u05E0\u05D0\u05DA \u05D5\u05D5\u05E2\u05DE\u05E2\u05DF \u05D0\u05D5\u05E0\u05D6\u05E2\u05E8 \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D4\u05D9\u05D9\u05E1\u05D8", en: "Avrum Yitzchok's namesake" }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g15", kind: "portraits", src: "./photos/yisroel-yosef-hollender.jpg", ratio: "1600/2400", title: { yi: "\u05D9\u05E9\u05E8\u05D0\u05DC \u05D9\u05D5\u05E1\u05E3 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Yisroel Yosef Hollender" }, caption: { yi: "\u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Shia's brother" }, branch: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Hollender" } },
    { id: "g16", kind: "portraits", src: "./photos/mordechai-hollender.jpg", ratio: "1600/2400", title: { yi: "\u05DE\u05E8\u05D3\u05DB\u05D9 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Mordechai Hollender" }, caption: { yi: "\u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Shia's brother" }, branch: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Hollender" } },
    { id: "g17", kind: "portraits", src: "./photos/esther-yenta-hollender.jpg", ratio: "1600/2400", title: { yi: "\u05D0\u05E1\u05EA\u05E8 \u05D9\u05E2\u05E0\u05D8\u05D0 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Esther Yenta Hollender" }, caption: { yi: "\u05D9\u05D5\u05E9\u05E2'\u05E1 \u05E9\u05D5\u05D5\u05E2\u05E1\u05D8\u05E2\u05E8", en: "Shia's sister" }, branch: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Hollender" } },
    { id: "g19", kind: "portraits", src: "./photos/shmuel-yoel-eisdorfer.jpg", ratio: "667/1000", title: { yi: "\u05E9\u05DE\u05D5\u05D0\u05DC \u05D9\u05D5\u05D0\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Shmuel Yoel Eisdorfer" }, caption: { yi: "\u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Yides's brother" }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g20", kind: "portraits", src: "./photos/shimon-eisdorfer.jpg", ratio: "667/1000", title: { yi: "\u05E9\u05DE\u05E2\u05D5\u05DF \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Shimon Eisdorfer" }, caption: { yi: "\u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Yides's brother" }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g21", kind: "portraits", src: "./photos/yaakov-yosef-eisdorfer.jpg", ratio: "1/1", title: { yi: "\u05D9\u05E2\u05E7\u05D1 \u05D9\u05D5\u05E1\u05E3 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Yaakov Yosef Eisdorfer" }, caption: { yi: "\u05D9\u05D5\u05D3\u05EA'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Yides's brother" }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g22", kind: "portraits", src: "./photos/chaim-zanvil-hollender.jpg", ratio: "459/1100", title: { yi: "\u05D7\u05D9\u05D9\u05DD \u05D6\u05D0\u05E0\u05D5\u05D5\u05D9\u05DC \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Chaim Zanvil Hollender" }, caption: { yi: "\u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Shia's brother" }, branch: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Hollender" } },
    { id: "g23", kind: "portraits", src: "./photos/moshe-hollender.jpg", ratio: "488/1100", title: { yi: "\u05DE\u05E9\u05D4 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Moshe Hollender" }, caption: { yi: "\u05D9\u05D5\u05E9\u05E2'\u05E1 \u05D1\u05E8\u05D5\u05D3\u05E2\u05E8", en: "Shia's brother" }, branch: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Hollender" } },
    { id: "g7", kind: "documents", src: "./photos/1946-debrecen-birth-cert.jpg", ratio: "1100/761", title: { yi: "1946 \u05D2\u05E2\u05D1\u05D5\u05E8\u05D8\u05E1-\u05E9\u05D9\u05D9\u05DF \u05E4\u05D5\u05DF \u05D3\u05E2\u05D1\u05E8\u05E2\u05E6\u05D9\u05DF", en: "1946 Debrecen Birth Certificate" }, caption: { yi: "\u05D0\u05E4\u05E8\u05D9\u05DC 22, 1946, \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 (\u05D8\u05D9\u05D1\u05D0\u05E8) \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Apr 22, 1946, Avraham Yitzchak (Tibor) Eisdorfer" }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g8", kind: "documents", src: "./photos/1962-wagner-telegram.jpg", ratio: "1100/886", title: { yi: "1962 \u05D8\u05E2\u05DC\u05E2\u05D2\u05E8\u05D0\u05DE\u05E2 \u05E4\u05D5\u05DF \u05DE\u05E2\u05D9\u05D0\u05E8 \u05D5\u05D5\u05D0\u05D2\u05E0\u05E2\u05E8", en: "1962 NYC Mayor Wagner Telegram" }, caption: { yi: `\u05E0\u05D9\u05D7\u05D5\u05DD \u05D0\u05D1\u05DC\u05D9\u05DD \u05E0\u05D0\u05DA \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D4\u05D9\"\u05D3`, en: `Condolence telegram after R' Dov Eisdorfer \u05D4\u05D9\"\u05D3` }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g9", kind: "places", src: "./photos/debrecen-32-simonffy-house.jpg", ratio: "1100/624", title: { yi: "32a Simonffy utca, \u05D3\u05E2\u05D1\u05E8\u05E2\u05E6\u05D9\u05DF", en: "32a Simonffy utca, Debrecen" }, caption: { yi: "\u05D3\u05D0\u05E1 \u05D4\u05D5\u05D9\u05D6 \u05D5\u05D5\u05D0\u05D5 \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D9\u05E6\u05D7\u05E7 \u05D0\u05D9\u05D6 \u05D2\u05E2\u05D1\u05D5\u05D9\u05E8\u05DF", en: "The family house in Debrecen, Hungary" }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g10", kind: "matzeivos", src: "./photos/matzeiva-r-dov-eisdorfer-10713.jpg", ratio: "825/1100", title: { yi: `\u05DE\u05E6\u05D1\u05D4: \u05E8' \u05D3\u05D5\u05D1 \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05D4\u05D9\"\u05D3`, en: `Matzeiva: R' Dov Eisdorfer \u05D4\u05D9\"\u05D3` }, caption: { yi: `\u05DB' \u05EA\u05E9\u05E8\u05D9 \u05EA\u05E9\u05DB\"\u05D2 (#10713)`, en: "20 Tishrei 5723 (#10713)" }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    { id: "g11", kind: "matzeivos", src: "./photos/matzeiva-chaim-zafir-184.jpg", ratio: "491/1100", title: { yi: `\u05DE\u05E6\u05D1\u05D4: \u05E8' \u05D7\u05D9\u05D9\u05DD \u05D6\u05D0\u05E4\u05D9\u05E8 \u05D6"\u05DC`, en: `Matzeiva: R' Chaim Zafir z"l` }, caption: { yi: '\u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC (#184), \u05DB"\u05D0 \u05E1\u05D9\u05D5\u05DF \u05EA\u05E9\u05E1"\u05D3', en: "Kiryas Yoel (#184), 21 Sivan 5764" }, branch: { yi: "\u05D6\u05D0\u05E4\u05D9\u05E8", en: "Zafir" } },
    { id: "g12", kind: "matzeivos", src: "./photos/matzeiva-sarah-hollender-1211.jpg", ratio: "551/1100", title: { yi: "\u05DE\u05E6\u05D1\u05D4: \u05E9\u05E8\u05D4 \u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8 (\u05e4\u05e8\u05d9\u05e2\u05d3\u05de\u05d0\u05df)", en: "Matzeiva: Sarah Hollender (Friedman)" }, caption: { yi: '\u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC (#1211), \u05DB"\u05D5 \u05E0\u05D9\u05E1\u05DF \u05EA\u05E9\u05E2"\u05D4', en: "Kiryas Yoel (#1211), 26 Nissan 5775" }, branch: { yi: "\u05D4\u05D0\u05DC\u05DC\u05E2\u05E0\u05D3\u05E2\u05E8", en: "Hollender" } },
    { id: "g13", kind: "matzeivos", src: "./photos/matzeiva-laks-1793.jpg", ratio: "544/1100", title: { yi: `\u05DE\u05E6\u05D1\u05D4: \u05E8' \u05D9\u05D4\u05D5\u05E1\u05E3 \u05DC\u05D0\u05E7\u05E1 (\u05D4\u05D6\u05DB\u05E8\u05D4 \u05E4\u05D0\u05E8 \u05E8' \u05D0\u05D1\u05E8\u05D4\u05DD \u05D3\u05D5\u05D3 \u05D4\u05D9\"\u05D3)`, en: `Matzeiva: R' Yehosef Laks (memorializing R' Avraham David \u05D4\u05D9\"\u05D3)` }, caption: { yi: '\u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC (#1793), \u05D9"\u05D7 \u05D0\u05DC\u05D5\u05DC \u05EA\u05E9"\u05D3', en: "Kiryas Yoel (#1793), 18 Elul 5704" }, branch: { yi: "\u05DC\u05D0\u05E7\u05E1", en: "Laks" } },
    { id: "g14", kind: "matzeivos", src: "./photos/matzeiva-rachel-eisdorfer-1103.jpg", ratio: "578/1100", title: { yi: '\u05DE\u05E6\u05D1\u05D4: \u05D1\u05D0\u05D1\u05E2 \u05E8\u05D7\u05DC \u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8 \u05E2"\u05D4', en: 'Matzeiva: Bubby Rachel Eisdorfer a"h' }, caption: { yi: '\u05E7\u05E8\u05D9\u05EA \u05D9\u05D5\u05D0\u05DC (#1103), \u05DB"\u05D3 \u05E0\u05D9\u05E1\u05DF \u05EA\u05E9\u05E2"\u05D2', en: "Kiryas Yoel (#1103), 24 Nissan 5773" }, branch: { yi: "\u05D0\u05D9\u05D9\u05D6\u05D3\u05D0\u05E8\u05E4\u05E2\u05E8", en: "Eisdorfer" } },
    {"id": "g34", "kind": "portraits", "src": "./photos/zalmen-leib-waldman.jpg", "ratio": "1/1", "people": ["zalmen-leib-waldman"], "title": {"yi": "ר' זלמן לייב וואלדמאן הי\"ד", "en": "R' Zalmen Leib Waldman הי\"ד"}, "caption": {"yi": "געבוירן 1888 אין ביסטריץ, רומעניע, אומגעקומען אין אוישוויץ 1944", "en": "Born 1888 in Bistritz, Romania, murdered in Auschwitz 1944"}, "branch": {"yi": "וואלדמאן", "en": "Waldman"}},
    {"id": "g35", "kind": "portraits", "src": "./photos/chaya-perel-waldman.jpg", "ratio": "1/1", "people": ["zalmen-leib-waldman"], "title": {"yi": "חיה פערל וואלדמאן (גרינבוים) הי\"ד", "en": "Chaya Perel Waldman (Greenbaum) הי\"ד"}, "caption": {"yi": "געבוירן 8 אקטאבער 1882 אין האדנאנאש, אונגארן, אומגעקומען אין אוישוויץ 1944", "en": "Born October 8, 1882 in Hajdúnánás, Hungary, murdered in Auschwitz 1944"}, "branch": {"yi": "וואלדמאן", "en": "Waldman"}},
    {"id": "g36", "kind": "portraits", "src": "./photos/yides-deutsch-waldman.jpg", "ratio": "1/1", "people": ["chaim-waldman"], "title": {"yi": "יהודית (דייטש) וואלדמאן", "en": "Yides (Deutsch) Waldman"}, "caption": {"yi": "געבוירן 20 מערץ 1912 אין סיגעט, רומעניע, נפטר געווארן 9 אויגוסט 1991 אין מאנטרעאל", "en": "Born March 20, 1912 in Sighet, Romania, passed away August 9, 1991 in Montreal"}, "branch": {"yi": "וואלדמאן", "en": "Waldman"}},
    {"id": "g37", "kind": "portraits", "src": "./photos/mordechai-grunbaum.jpg", "ratio": "1/1", "people": ["mordechai-grunbaum"], "title": {"yi": "מרדכי (מארצעל) גרינבוים", "en": "Mordechai (Marczell) Grünbaum"}, "caption": {"yi": "געבוירן 1824 אין טעגלאש, אונגארן, נפטר געווארן 1 אקטאבער 1909, באערדיגט אין האדנאנאש", "en": "Born 1824 in Téglás, Hungary, passed away October 1, 1909, buried in Hajdúnánás"}, "branch": {"yi": "גרינבוים", "en": "Greenbaum"}},
    {"id": "g33", "kind": "portraits", "src": "./photos/chaim-waldman.jpg", "ratio": "1/1", "people": ["chaim-waldman"], "title": {"yi": "ר' חיים וואלדמאן", "en": "R' Chaim Waldman"}, "caption": {"yi": "געבוירן 31 דעצעמבער 1913 אין מיהאפאלווא, רומעניע", "en": "Born December 31, 1913 in Mihafolvo, Romania"}, "branch": {"yi": "וואלדמאן", "en": "Waldman"}},
    {"id": "g32", "kind": "matzeivos", "src": "./photos/matzeiva-simcha-waldman-2339.jpg", "ratio": "1300/2600", "people": ["fraida-breuer", "chaim-waldman"], "title": {"yi": "מצבה: ר' שמחה וואלדמאן ז\"ל", "en": "Matzeiva: R' Simcha Waldman z\"l"}, "caption": {"yi": "קרית יואל (#2339), ט' ניסן תשע\"ו, בן הרה\"ח ר' חיים וואלדמאן ז\"ל, שם אמו יהודית", "en": "Kiryas Yoel (#2339), 9 Nissan 5776, son of R' Chaim Waldman z\"l, mother's name Yides"}, "branch": {"yi": "ברייער", "en": "Breier"}},
    {"id": "g38", "kind": "matzeivos", "src": "./photos/matzeiva-mordechai-tzvi-weiss.jpg", "ratio": "2014/4650", "people": ["mordechai-hersh-weiss"], "title": {"yi": "מצבה: ר' מרדכי צבי (הערש) הכהן ווייס", "en": "Matzeiva: R' Mordechai Tzvi (Hersh) HaKohen Weiss"}, "caption": {"yi": "קרית יואל (ב 12 - 41), י\"א תשרי תשנ\"ו, בן הרה\"ח ר' יוסף חיים הכהן ווייס, פון סאטמאר", "en": "Kiryas Yoel (ב 12 - 41), 11 Tishrei 5756, son of R' Yosef Chaim HaKohen Weiss, from Satmar"}, "branch": {"yi": "האללענדער · ווייס", "en": "Hollender · Weiss"}},
    {"id": "g39", "kind": "matzeivos", "src": "./photos/matzeiva-breindel-leah-weiss.jpg", "ratio": "2507/4873", "people": ["mordechai-hersh-weiss"], "title": {"yi": "מצבה: בריינדל לאה ווייס (גוטמאן) ע\"ה", "en": "Matzeiva: Breindel (Brandel) Leah Weiss (Guttman) a\"h"}, "caption": {"yi": "קרית יואל (א 30 - 40), י\"א סיון תשנ\"ח, בת ר' יצחק גוטמאן, שם אמה פרומעט", "en": "Kiryas Yoel (א 30 - 40), 11 Sivan 5758, daughter of R' Yitzchok Guttman, mother's name Frimet"}, "branch": {"yi": "האללענדער · ווייס", "en": "Hollender · Weiss"}},
    {"id":"g24","kind":"portraits","src":"./photos/noda-biyehuda-portrait.jpg","ratio":"190/210","people":["h8e"],"title":{"yi":"הגה\"ק בעל נודע ביהודה (ר' יחזקאל לנדא זצ\"ל)","en":"The Noda BiYehuda (R' Yechezkel Landau zt\"l)"},"caption":{"yi":"היסטארישע גראווירונג פון 18טן יארהונדערט (וויקימעדיא, רשות הרבים)","en":"Authentic 18th-century historical engraving (Wikimedia Commons, Public Domain)"},"branch":{"yi":"לאקס / צדיקים","en":"Laks / Tzadikim"}},
    {"id":"g25","kind":"places","src":"./photos/buczacz-great-synagogue.jpg","ratio":"960/1299","people":["buczacz-rav"],"title":{"yi":"די גרויסע שול אין בוטשאטש (פאר דער מלחמה)","en":"The Great Synagogue of Buczacz (pre-war)"},"caption":{"yi":"וואו דער בוטשאטשער רב זי\"ע האט געדינט אלס רב (וויקימעדיא, רשות הרבים)","en":"Where the Buczacz Rav zt\"l served as Rav (Wikimedia Commons, Public Domain)"},"branch":{"yi":"בוטשאטש","en":"Buczacz"}},
    {"id":"g26","kind":"documents","src":"./photos/eshel-avraham-1906-title.jpg","ratio":"469/664","people":["buczacz-rav"],"title":{"yi":"שער-בלאט פון ספר אשל אברהם (בוטשאטש, תרס\"ו / 1906)","en":"Title page of Eshel Avraham (Buczacz, 1906)"},"caption":{"yi":"פונעם בוטשאטשער רב זי\"ע, געדרוקט אין בוטשאטש (HebrewBooks #14125)","en":"By the Buczacz Rav zt\"l, printed in Buczacz (HebrewBooks #14125)"},"branch":{"yi":"בוטשאטש","en":"Buczacz"}},
    {"id":"g27","kind":"documents","src":"./photos/daas-kedoshim-1871-title.jpg","ratio":"771/1228","people":["buczacz-rav"],"title":{"yi":"שער-בלאט פון ספר דעת קדושים (לעמבערג, תרל\"א / 1871)","en":"Title page of Da'as Kedoshim (Lemberg, 1871)"},"caption":{"yi":"פונעם בוטשאטשער רב זי\"ע, געדרוקט אין לעמבערג (HebrewBooks #37192)","en":"By the Buczacz Rav zt\"l, printed in Lemberg (HebrewBooks #37192)"},"branch":{"yi":"בוטשאטש","en":"Buczacz"}},
    {"id":"g28","kind":"documents","src":"./photos/yosher-divrei-emes-1905-title.jpg","ratio":"419/601","people":["h8a"],"title":{"yi":"שער-בלאט פון ספר יושר דברי אמת און נזירת שמשון (מונקאטש, 1905)","en":"Title page of Yosher Divrei Emes & Neziros Shimshon (Munkacs, 1905)"},"caption":{"yi":"פון הרה\"ק ר' משולם פייבוש מזבארוז און זיין זון ר' שמשון (HebrewBooks #46809)","en":"By R' Meshulam Feivish of Zbarazh & his son R' Shimshon (HebrewBooks #46809)"},"branch":{"yi":"לאקס / צדיקים","en":"Laks / Tzadikim"}},
    {"id":"g29","kind":"documents","src":"./photos/tosafos-yom-tov-1615-title.png","ratio":"633/849","people":["h8b"],"title":{"yi":"ערשטע דרוק פון תוספות יום טוב (פראג, שע\"ה / 1615)","en":"First-edition title page of Tosafos Yom Tov (Prague, 1615)"},"caption":{"yi":"משניות סדר זרעים מיטן פירוש פונעם תוספות יום טוב (וויקימעדיא, רשות הרבים)","en":"Mishnayos Zeraim with the Tosafos Yom Tov commentary (Wikimedia Commons, Public Domain)"},"branch":{"yi":"לאקס / צדיקים","en":"Laks / Tzadikim"}},
    {"id":"g30","kind":"places","src":"./photos/maharal-altneuschul-prague.jpg","ratio":"960/666","people":["w_mah"],"title":{"yi":"די אלטניישול אין פראג (שול פונעם מהר\"ל)","en":"The Altneuschul (Old New Synagogue) in Prague"},"caption":{"yi":"די היסטארישע שול וואו דער מהר\"ל מפראג זי\"ע האט געדינט (וויקימעדיא, CC BY-SA)","en":"Historic synagogue where the Maharal of Prague zt\"l served (Wikimedia Commons, CC BY-SA)"},"branch":{"yi":"וועבער / צדיקים","en":"Weber / Tzadikim"}},
    {"id":"g31","kind":"places","src":"./photos/rema-synagogue-krakow.jpg","ratio":"960/524","people":["w_rema"],"title":{"yi":"די רמ\"א שול אין קראקא (געבויט 1553)","en":"The Rema Synagogue in Krakow (built 1553)"},"caption":{"yi":"שול פון רבינו הרמ\"א זצ\"ל אין קאזימיעזש, קראקא (וויקימעדיא, CC BY-SA)","en":"Synagogue of the Rema zt\"l in Kazimierz, Krakow (Wikimedia Commons, CC BY-SA)"},"branch":{"yi":"וועבער / צדיקים","en":"Weber / Tzadikim"}}
  ];
  // === 7. TREE COLUMNS (4 branches; Gen 3 grandparents split into side-by-side tracks) ===
  var COLUMNS = [
    {
      "key": "hollender",
      "title": {
        "yi": "האללענדער",
        "en": "Hollender"
      },
      "side": {
        "yi": "יושע'ס זייט",
        "en": "Shia's Side"
      },
      "chain": [
        {
          "node": {
            "key": "h1",
            "person": "matisyahu-hollender",
            "name": {
              "yi": "ר' מתתיהו דוב האללענדער",
              "en": "R' Matisyahu Dov Hollender"
            },
            "sibs": "hollender",
            "sibCount": 8
          }
        },
        {
          "beside": true,
          "gpSplit": true,
          "tracks": [
            [
              {
                "node": {
                  "key": "h2a",
                  "person": "yaakov-zalman-hollender",
                  "name": {
                    "yi": "ר' יעקב זלמן האללענדער",
                    "en": "R' Yaakov Zalman Hollender"
                  }
                }
              },
              {
                "node": {
                  "key": "h3",
                  "person": "getzil-sarah-hollender",
                  "name": {
                    "yi": "ר' אליקים צבי (געציל) און שרה (פריעדמאן) האללענדער",
                    "en": "R' Elyakim Tzvi (Getzil) & Sarah (Friedman) Hollender"
                  },
                  "tag": {
                    "yi": "ראחאוו · פריעדמאן",
                    "en": "Rahov · Friedman"
                  }
                }
              },
              {
                "tracks": [
                  [
                    {
                      "node": {
                        "key": "h_ym",
                        "person": "yisrael-moshe-hollender",
                        "name": {
                          "yi": "ר' ישראל משה און אלטא גאלדא האללענדער הי\"ד",
                          "en": "R' Yisrael Moshe & Alta Golda Hollender הי\"ד"
                        },
                        "tag": {
                          "yi": "ראחאוו · תש\"ד-תש\"ה",
                          "en": "Rahov · 1944-1945"
                        }
                      }
                    },
                    {
                      "pair": [
                        {
                          "key": "h_yz0",
                          "name": {
                            "yi": "ר' יעקב זלמן האללענדער",
                            "en": "R' Yaakov Zalman Hollender"
                          },
                          "tag": {
                            "yi": "ראחאוו · דור 6",
                            "en": "Rahov · Gen 6"
                          },
                          "detail": {
                            "role": {
                              "yi": "טאטע פון ר' ישראל משה האללענדער הי\"ד",
                              "en": "Father of R' Yisrael Moshe Hollender הי\"ד"
                            },
                            "town": {
                              "yi": "ראחאוו, מאראמאראש",
                              "en": "Rahov (Rakhiv), Maramures"
                            },
                            "story": {
                              "yi": "אויף ר' געציל האללענדער'ס מצבה אין קרית יואל שטייט בפירוש: אביו ר' ישראל משה בן ר' יעקב זלמן. דער נאמען יעקב זלמן גייט צוריק צוויי דורות פריער אין ראחאוו. לויט די משפחה רעקארדס איז ר' ישראל משה געבוירן געווארן פריד, און ר' יעקב זלמן איז פארשריבן אלס יעקב זלמן פריד.",
                              "en": "Confirmed directly on R' Getzil Hollender's Kiryas Yoel matzeiva: his father was R' Yisrael Moshe ben R' Yaakov Zalman. The name Yaakov Zalman goes back two generations earlier in Rahov. Family records list R' Yisrael Moshe as born Fried, with R' Yaakov Zalman recorded as Jacob Zalman Fried."
                            }
                          }
                        },
                        {
                          "key": "h_am",
                          "name": {
                            "yi": "ר' אברהם משה",
                            "en": "R' Avraham Moshe"
                          },
                          "tag": {
                            "yi": "דור 6",
                            "en": "Gen 6"
                          },
                          "detail": {
                            "role": {
                              "yi": "טאטע פון אלטא גאלדא האללענדער הי\"ד",
                              "en": "Father of Alta Golda Hollender הי\"ד"
                            },
                            "story": {
                              "yi": "אויף ר' געציל האללענדער'ס מצבה אין קרית יואל שטייט בפירוש: אמו אלטא גאלדא בת ר' אברהם משה. לויט די משפחה רעקארדס איז ר' אברהם משה געווען א שפינדל, און זיין ווייב האט געהייסן חיה דבורה.",
                              "en": "Confirmed directly on R' Getzil Hollender's Kiryas Yoel matzeiva: his mother was Alta Golda bas R' Avraham Moshe. Family records list R' Avraham Moshe as a Schpindel, and his wife was Chaya Devorah."
                            }
                          }
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "node": {
                        "key": "h4",
                        "name": {
                          "yi": "ר' מרדכי פריעדמאן און גיטל (לאקס)",
                          "en": "R' Mordechai Friedman & Gittel (Laks)"
                        },
                        "tag": {
                          "yi": "שוחט",
                          "en": "Shochet"
                        },
                        "detail": {
                          "role": {
                            "yi": "עלטערן פון שרה האללענדער",
                            "en": "Parents of Sarah Hollender"
                          },
                          "story": {
                            "yi": "ר' מרדכי פריעדמאן, דער שוחט, און זיין ווייב גיטל געבוירן לאקס, די עלטערן פון שרה האללענדער. זיין אור-אור-אייניקל מרדכי האללענדער, זון פון ר' מתתיהו דוב, הייסט נאך אים. גיטל איז געווען א טאכטער פון המקובל ר' אברהם דוד לאקס הי\"ד, און אזוי פארבינדט זיך די האללענדער משפחה צו די לאקס און צום בוטשאטשער רב. ר' מרדכי פריעדמאן האט געלעבט ארום 1902 ביז 2002 אין ניו יארק. גיטל (אויך פארשריבן גיטי, לאקס) איז געווען א טאכטער פון ר' אברהם דוד ווארמאן-לאקס הי\"ד און חיה רחל (קירשנבוים).",
                            "en": "R' Mordechai Friedman, the shochet, and his wife Gittel (Laks), parents of Sarah Hollender. His great-great-grandson Mordechai Hollender, son of R' Matisyahu Dov, is named after him. Gittel was a daughter of Mekubal R' Avraham David Laks הי\"ד, which connects the Hollender family to the Laks and the Buczacz Rav. R' Mordechai Friedman lived from about 1902 to 2002 in New York. Gittel (also recorded as Gitty, Laks) was a daughter of R' Avraham Dovid Wahrman-Lax הי\"ד and Chaya Ruchel (Kirshenbaum)."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h5",
                        "person": "avraham-david-laks",
                        "name": {
                          "yi": "★ המקובל ר' אברהם דוד לאקס הי\"ד",
                          "en": "★ Mekubal R' Avraham David Laks הי\"ד"
                        },
                        "tzadik": true
                      }
                    },
                    {
                      "node": {
                        "key": "h5b",
                        "name": {
                          "yi": "ר' מרדכי צבי לאקס",
                          "en": "R' Mordechai Tzvi Laks"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' אברהם דוד לאקס",
                            "en": "Father of R' Avraham David Laks"
                          },
                          "story": {
                            "yi": "ר' מרדכי צבי לאקס, זון פון ר' ישראל דוב לאקס און טאטע פון המקובל ר' אברהם דוד לאקס, ווי עס שטייט אויפן שלשלת היחוסין בלאט פון ר' יהוסף לאקס.",
                            "en": "R' Mordechai Tzvi Laks, son of R' Yisrael Dov Laks and father of Mekubal R' Avraham David Laks, recorded on R' Yehosef Laks's lineage sheet."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h6",
                        "person": "yisrael-dov-laks",
                        "name": {
                          "yi": "ר' ישראל דוב לאקס",
                          "en": "R' Yisrael Dov Laks"
                        },
                        "tag": {
                          "yi": "ביידע צדדים",
                          "en": "Both sides"
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h6b",
                        "tzadik": true,
                        "name": {
                          "yi": "★ ר' אברהם דוד וואהרמאן",
                          "en": "★ R' Avraham David Wahrmann"
                        },
                        "detail": {
                          "role": {
                            "yi": "זון פון ר' ישראל ליב און איידעם פון ר' יעקב יצחק מפאלטישאן",
                            "en": "Son of R' Yisrael Leib & son-in-law of R' Yaakov Yitzchak of Falticeni"
                          },
                          "story": {
                            "yi": "ר' אברהם דוד, זון פון ר' ישראל ליב (זון פונעם בוטשאטשער רב) און טאטע פון ר' ישראל דוב לאקס. ער איז אויך געווען אן איידעם ביי ר' יעקב יצחק מפאלטישאן (זון פון ר' יוסף יהושע בן הבוטשאטשער רב), וואס פארבינדט די משפחה צו פרעמישלאן און וואלאטשיסק.",
                            "en": "R' Avraham David, son of R' Yisrael Leib (son of the Buczacz Rav) and father of R' Yisrael Dov Laks. He was also son-in-law of R' Yaakov Yitzchak of Falticeni (son of R' Yosef Yehoshua ben Buczacz Rav), linking the family to the Premishlan and Volochysk dynasties."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h6c",
                        "tzadik": true,
                        "name": {
                          "yi": "★ ר' ישראל ליב וואהרמאן",
                          "en": "★ R' Yisrael Leib Wahrmann"
                        },
                        "detail": {
                          "role": {
                            "yi": "זון פונעם בוטשאטשער רב זי\"ע",
                            "en": "Son of the Buczacz Rav zt\"l"
                          },
                          "story": {
                            "yi": "הגה\"צ ר' ישראל ליב זצ\"ל, זון פונעם בוטשאטשער רב זי\"ע. אויפן לאקס יחוס-בלאט איז ער אויך פארבונדן מיטן זבארוזער (יושר דברי אמת), נזירות שמשון, און דורך ר' ישעיהו שור און ר' יוסקה מלאשקוביץ צום מגיד מזלאטשאוו.",
                            "en": "R' Yisrael Leib zt\"l, son of the Buczacz Rav zt\"l. On the Laks lineage sheet, his line also connects to R' Shimshon (Neziros Shimshon), R' Meshulam Feivish of Zbarazh (Yosher Divrei Emes), and through R' Yeshayahu Shor and R' Yoske of Lashkovitz to the Zlotchover Maggid."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h7",
                        "person": "buczacz-rav",
                        "name": {
                          "yi": "★ הרה\"ק מבוטשאטש",
                          "en": "★ The Buczacz Rav"
                        },
                        "tzadik": true,
                        "gold": true
                      },
                      "bridge": true
                    },
                    {
                      "node": {
                        "key": "h7b",
                        "tzadik": true,
                        "name": {
                          "yi": "★ ר' אשר אנטשיל און ר' נתן נטע קרא (נטע שעשועים)",
                          "en": "★ R' Asher Anschel & R' Nosson Nota Kara (Neta Sha'ashuim)"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע און זיידע פונעם בוטשאטשער רב זי\"ע",
                            "en": "Father & grandfather of the Buczacz Rav zt\"l"
                          },
                          "town": {
                            "yi": "בוטשאטש, גאליציע",
                            "en": "Buczacz, Galicia"
                          },
                          "story": {
                            "yi": "דער בוטשאטשער רב איז געווען א זון פון ר' אשר אנטשיל ז\"ל, און אן אייניקל פונעם גאון הקדוש ר' נתן נטע קרא מבוטשאטש, בעל ספר נטע שעשועים.",
                            "en": "The Buczacz Rav was the son of R' Asher Anschel z\"l, and a descendant of R' Nosson Nota Kara of Buczacz, author of Neta Sha'ashuim."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h8a",
                        "tzadik": true,
                        "name": {
                          "yi": "★ ר' שמשון (נזירות שמשון) ← ★ ר' משולם פייבוש מזבארוז (יושר דברי אמת)",
                          "en": "★ R' Shimshon (Neziros Shimshon) ← ★ R' Meshulam Feivish of Zbarazh"
                        },
                        "detail": {
                          "role": {
                            "yi": "זבארוזער צדיקים אויפן לאקס יחוס-בלאט",
                            "en": "Zbarazh Tzadikim on the Laks lineage sheet"
                          },
                          "dates": {
                            "yi": "ת\"ק-תקנ\"ה (1742-1794)",
                            "en": "1742-1794"
                          },
                          "town": {
                            "yi": "זבארוז און אזשיראן, גאליציע",
                            "en": "Zbarazh & Oziran, Galicia"
                          },
                          "story": {
                            "yi": "הרה\"ק ר' משולם פייבוש העלער מזבארוז זי\"ע, תלמיד פונעם מעזריטשער מגיד און מחבר פון יושר דברי אמת, און זיין זון הרה\"ק ר' שמשון מאזשיראן, בעל קונטרס נזירות שמשון. דער יחוס גייט ווייטער בן אחר בן צום תוספות יום טוב און ר' יהודה החסיד.",
                            "en": "R' Meshulam Feivish Heller of Zbarazh zt\"l (1742-1794), disciple of the Maggid of Mezeritch and author of Yosher Divrei Emes, and his son R' Shimshon of Oziran, author of Neziros Shimshon. Their paternal line continues directly to the Tosafos Yom Tov and R' Yehuda HeChasid."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h8b",
                        "tzadik": true,
                        "name": {
                          "yi": "★ בעל תוספות יום טוב ← ★ ר' יהודה החסיד",
                          "en": "★ Tosafos Yom Tov ← ★ R' Yehuda HeChasid"
                        },
                        "detail": {
                          "role": {
                            "yi": "גדולי הראשונים והאחרונים",
                            "en": "Great Sages of Ashkenaz & Prague"
                          },
                          "dates": {
                            "yi": "1150-1654",
                            "en": "1150-1654"
                          },
                          "town": {
                            "yi": "פראג, וויען, קראקא און רעגענסבורג",
                            "en": "Prague, Vienna, Krakow & Regensburg"
                          },
                          "story": {
                            "yi": "רבינו יום טוב ליפמאן העלער (1579-1654), בעל תוספות יום טוב אויף משניות (געזען דא דער ערשטער דרוק פון פראג שע\"ה / 1615), בן אחר בן ביז רבינו יהודה החסיד (1150-1217), מחבר פון ספר חסידים.",
                            "en": "R' Yom-Tov Lipmann Heller (1579-1654), author of the Tosafos Yom Tov commentary on Mishnayos (1615 Prague first edition pictured), direct paternal descendant of R' Yehuda HeChasid (1150-1217), author of Sefer Chasidim."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h8c",
                        "tzadik": true,
                        "name": {
                          "yi": "★ ר' מרדכי מקרעמניץ ← ★ המגיד מזלאטשאוו",
                          "en": "★ R' Mordechai of Kremnitz ← ★ The Zlotchover Maggid"
                        },
                        "detail": {
                          "role": {
                            "yi": "זלאטשאווער חסידות קייט",
                            "en": "Zlotchov Chassidic lineage"
                          },
                          "dates": {
                            "yi": "1726-1820",
                            "en": "1726-1820"
                          },
                          "town": {
                            "yi": "קרעמניץ און זלאטשאוו",
                            "en": "Kremenets & Zolochiv"
                          },
                          "story": {
                            "yi": "דורך ר' ישעיהו שור און ר' יוסקה מלאשקוביץ קומט דער לאקס יחוס צו הרה\"ק ר' מרדכי מקרעמניץ זי\"ע, זון פונעם הייליגן מגיד מזלאטשאוו, הרה\"ק ר' יחיאל מיכל מזלאטשאוו זי\"ע (1726-1786).",
                            "en": "Through R' Yeshayahu Shor and R' Yoske of Lashkovitz, the Laks lineage reaches R' Mordechai of Kremnitz zt\"l, son of the Zlotchover Maggid, R' Yechiel Michel of Zlotchov zt\"l (1726-1786)."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h8d",
                        "tzadik": true,
                        "name": {
                          "yi": "★ ר' מאיר, ר' אהרן לייב און ר' מאיר הגדול מפרעמישלאן ← ★ סמ\"ק",
                          "en": "★ R' Meir, R' Aharon Leib & R' Meir HaGadol of Premishlan ← ★ Semak"
                        },
                        "detail": {
                          "role": {
                            "yi": "פרעמישלאנער רבי'ס ביזן סמ\"ק",
                            "en": "Premishlan Rebbes back to the Semak"
                          },
                          "dates": {
                            "yi": "1200s-1850",
                            "en": "1200s-1850"
                          },
                          "town": {
                            "yi": "פרעמישלאן און קורביל",
                            "en": "Peremyshliany & Corbeil"
                          },
                          "story": {
                            "yi": "דורך ר' יעקב יצחק מפאלטישאן און ר' יוסף יוסקה מלאשקוביץ קומט דער יחוס צו הרה\"ק ר' מאיר מפרעמישלאן (1783-1850), זון פון ר' אהרן לייב מפרעמישלאן, זון פון ר' מאיר הגדול מפרעמישלאן, אן אייניקל פון רבינו יצחק מקורביל (בעל הסמ\"ק, מבעלי התוספות).",
                            "en": "Through R' Yaakov Yitzchak of Falticeni and R' Yosef Yoske of Lashkovitz, the line reaches R' Meir of Premishlan (1783-1850), son of R' Aharon Leib, son of R' Meir HaGadol of Premishlan, descending from R' Yitzchak of Corbeil (author of the Semak, of the Ba'alei HaTosafos)."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h8e",
                        "tzadik": true,
                        "gold": true,
                        "name": {
                          "yi": "★ נודע ביהודה · ★ ר' צבי הירש מרימנוב · ★ ש\"ך",
                          "en": "★ Noda BiYehuda · ★ R' Tzvi Hirsh of Rimanov · ★ Shach"
                        },
                        "detail": {
                          "role": {
                            "yi": "גדולי ישראל אויפן לאקס און אייזדארפער יחוס",
                            "en": "Great Sages on the Laks & Eisdorfer lineage"
                          },
                          "dates": {
                            "yi": "1621-1846",
                            "en": "1621-1846"
                          },
                          "town": {
                            "yi": "פראג, רימנוב און האלעשוי",
                            "en": "Prague, Rymanow & Holesov"
                          },
                          "story": {
                            "yi": "ביידע יחוס-מקורות (דאס לאקס בלאט און דאס אייזדארפער זכרון-בוך) צייכענען אן דעם יחוס צום נודע ביהודה (ר' יחזקאל לנדא, 1713-1793, אב\"ד פראג), הרה\"ק ר' צבי הירש מרימנוב (1778-1846), און דעם הייליגן ש\"ך (ר' שבתי הכהן, 1621-1662).",
                            "en": "Both the Laks lineage sheet and the Eisdorfer memorial book record descent from the Noda BiYehuda (R' Yechezkel Landau, 1713-1793, Chief Rabbi of Prague, 18th-century engraving shown), R' Tzvi Hirsh of Rimanov (1778-1846), and the Shach (R' Shabsai HaKohen, 1621-1662)."
                          }
                        }
                      }
                    }
                  ]
                ]
              }
            ],
            [
              {
                "node": {
                  "key": "h2b",
                  "person": "frimet-hollender",
                  "name": {
                    "yi": "פרומעט (ווייס)",
                    "en": "Frimet (Weiss)"
                  }
                }
              },
              {
                "node": {
                  "key": "h3b",
                  "person": "mordechai-hersh-weiss",
                  "name": {
                    "yi": "ר' מרדכי צבי (הערש) הכהן ווייס און בריינדל לאה (גוטמאן)",
                    "en": "R' Mordechai Tzvi (Hersh) Weiss & Breindel Leah (Guttman)"
                  }
                }
              },
              {
                "pair": [
                  {
                    "key": "h4b",
                    "name": {
                      "yi": "ר' יוסף חיים הכהן ווייס",
                      "en": "R' Yosef Chaim HaKohen Weiss"
                    },
                    "detail": {
                      "role": {
                        "yi": "אור-עלטער-עלטער-זיידע (ווייס)",
                        "en": "3x Great-grandfather (Weiss)"
                      },
                      "story": {
                        "yi": "ר' יוסף חיים הכהן ווייס, טאטע פון ר' מרדכי צבי (הערש) הכהן ווייס, און זיידע פון פרומעט האללענדער (ווייס).",
                        "en": "R' Yosef Chaim HaKohen Weiss, father of R' Mordechai Tzvi (Hersh) HaKohen Weiss, and grandfather of Frimet Hollender (Weiss)."
                      }
                    }
                  },
                  {
                    "key": "h4b-g",
                    "name": {
                      "yi": "ר' יצחק און פרומעט גוטמאן",
                      "en": "R' Yitzchok & Frimet Guttman"
                    },
                    "detail": {
                      "role": {
                        "yi": "אור-עלטער-עלטער-זיידע און באבע (גוטמאן)",
                        "en": "3x Great-grandparents (Guttman)"
                      },
                      "story": {
                        "yi": "ר' יצחק גוטמאן און זיין ווייב פרומעט גוטמאן, די עלטערן פון בריינדל לאה ווייס (גוטמאן), און זיידע און באבע פון פרומעט האללענדער (ווייס). פרומעט הייסט נאך איר באבע פרומעט גוטמאן.",
                        "en": "R' Yitzchok Guttman and his wife Frimet Guttman, the parents of Breindel Leah Weiss (Guttman), and grandparents of Frimet Hollender (Weiss). Frimet is named after her grandmother Frimet Guttman."
                      }
                    }
                  }
                ]
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "zafir",
      "title": {
        "yi": "זאפיר",
        "en": "Zafir"
      },
      "side": {
        "yi": "יושע'ס זייט",
        "en": "Shia's Side"
      },
      "chain": [
        {
          "node": {
            "key": "z1",
            "person": "chana-faiga-hollender",
            "name": {
              "yi": "חנה פייגא (זאפיר)",
              "en": "Chana Faiga (Zafir)"
            },
            "sibs": "zafir",
            "sibCount": 9
          }
        },
        {
          "beside": true,
          "gpSplit": true,
          "tracks": [
            [
              {
                "node": {
                  "key": "z2a",
                  "person": "dovid-dov-zafir",
                  "name": {
                    "yi": "ר' דוד דוב זאפיר",
                    "en": "R' Dovid Dov Zafir"
                  }
                }
              },
              {
                "node": {
                  "key": "z3a",
                  "person": "chaim-zafir",
                  "name": {
                    "yi": "ר' חיים און חיה שרה זאפיר",
                    "en": "R' Chaim & Chaya Sarah Zafir"
                  }
                }
              },
              {
                "pair": [
                  {
                    "key": "z4a",
                    "name": {
                      "yi": "ר' אפרים צבי און העניא זאפיר",
                      "en": "R' Ephraim Tzvi & Henya Zafir"
                    },
                    "detail": {
                      "role": {
                        "yi": "עלטערן פון ר' חיים זאפיר",
                        "en": "Parents of R' Chaim Zafir"
                      },
                      "story": {
                        "yi": "ר' אפרים צבי זאפיר און זיין ווייב העניא, די עלטערן פון ר' חיים זאפיר (פון דער מצבה אין קרית יואל #184). ר' דוד דוב זאפיר'ס בכור אפרים צבי טראגט זיין נאמען. לויט די משפחה רעקארדס האט ר' אפרים צבי פריער געהייסן זאפרין, און איז נפטר געווארן אין 1929. העניא (בערקאוויטש) איז נפטר געווארן אין 1940.",
                        "en": "R' Ephraim Tzvi Zafir and his wife Henya, parents of R' Chaim Zafir (confirmed on Kiryas Yoel matzeiva #184). R' Dovid Dov Zafir's eldest son Ephraim Tzvi carries his name. Family records show R' Ephraim Tzvi was born Zafrin, and he passed away in 1929. Henya (Berkovitz) passed away in 1940."
                      }
                    }
                  },
                  {
                    "key": "z4b",
                    "name": {
                      "yi": "ר' אליעזר זאב (גראס) און חנה פייגא (פאסטערנאק)",
                      "en": "R' Eliezer Zev (Gross) & Chana Feiga (Pasternak)"
                    },
                    "detail": {
                      "role": {
                        "yi": "עלטערן פון באבע חיה שרה זאפיר",
                        "en": "Parents of Baba Chaya Sarah Zafir"
                      },
                      "story": {
                        "yi": "ר' אליעזר זאב און חנה פייגא, די עלטערן פון באבע חיה שרה זאפיר ע\"ה (פון דער מצבה אין קרית יואל #784). חנה פייגא האללענדער טראגט איר נאמען. לויט די משפחה רעקארדס איז ר' אליעזר זאב (לאזער) געווען א גראס, און חנה פייגא איז געבוירן געווארן פאסטערנאק.",
                        "en": "R' Eliezer Zev and Chana Feiga, parents of Baba Chaya Sarah Zafir a\"h (Kiryas Yoel matzeiva #784). Chana Faiga Hollender carries her name. Family records give R' Eliezer Zev (Lazer) the surname Gross, and Chana Feiga's family name as Pasternak."
                      }
                    }
                  }
                ]
              }
            ],
            [
              {
                "node": {
                  "key": "z2b",
                  "person": "rivkah-zafir",
                  "name": {
                    "yi": "רבקה (איימער)",
                    "en": "Rivkah (Eimer)"
                  }
                }
              },
              {
                "node": {
                  "key": "z3b",
                  "person": "yehoshua-esther-eimer",
                  "name": {
                    "yi": "ר' יהושע און אסתר יענטא איימער",
                    "en": "R' Shia & Esther Yenta Eimer"
                  }
                }
              },
              {
                "pair": [
                  {
                    "key": "z5a",
                    "name": {
                      "yi": "ר' צבי און פייגא איימער הי\"ד",
                      "en": "R' Tzvi & Feiga Eimer הי\"ד"
                    },
                    "tag": {
                      "yi": "אייר תש\"ד · 1944",
                      "en": "May 1944"
                    },
                    "detail": {
                      "role": {
                        "yi": "עלטערן פון ר' יהושע איימער",
                        "en": "Parents of R' Shia Eimer"
                      },
                      "dates": {
                        "yi": "נהרגו עקדה אייר תש\"ד (מאי 1944)",
                        "en": "Murdered in the Holocaust, May 1944"
                      },
                      "story": {
                        "yi": "ר' צבי בן ר' נפתלי איימער הי\"ד און זיין ווייב פייגא (גונצלער) בת ר' יצחק אייזיק הי\"ד, עלטערן פון ר' יהושע איימער. ביידע זענען אומגעקומען על קידוש השם אין אייר תש\"ד (1944), פארשריבן אויף די בני ברק איימער מצבות.",
                        "en": "R' Tzvi ben R' Naftali Eimer הי\"ד and his wife Feiga (Gunczler) bas R' Yitzchak Isaac הי\"ד, parents of R' Shia Eimer. Both perished al kiddush Hashem in May 1944, recorded on the Bnei Brak Eimer matzeivos."
                      }
                    }
                  },
                  {
                    "key": "z5b",
                    "name": {
                      "yi": "ר' אברהם צבי און רבקה הי\"ד",
                      "en": "R' Avraham Tzvi & Rivkah הי\"ד"
                    },
                    "tag": {
                      "yi": "אייר תש\"ד · 1944",
                      "en": "May 1944"
                    },
                    "detail": {
                      "role": {
                        "yi": "עלטערן פון אסתר יענטא איימער",
                        "en": "Parents of Esther Yenta Eimer"
                      },
                      "dates": {
                        "yi": "נהרגו עקדה אייר תש\"ד (מאי 1944)",
                        "en": "Murdered in the Holocaust, May 1944"
                      },
                      "story": {
                        "yi": "ר' אברהם צבי שטיינבערגער בן ר' ישראל משה הי\"ד און זיין ווייב רבקה (שווארץ) בת ר' זאב דוב הי\"ד, עלטערן פון אסתר יענטא איימער ע\"ה. ביידע אומגעקומען אין אייר תש\"ד (1944). באבע רבקה זאפיר טראגט איר נאמען.",
                        "en": "R' Avraham Tzvi Steinberger ben R' Yisrael Moshe הי\"ד and his wife Rivkah (Schwartz) bas R' Zev Dov הי\"ד, parents of Esther Yenta Eimer a\"h. Both perished in May 1944. Bubby Rivkah Zafir carries her name."
                      }
                    }
                  }
                ]
              },
              {
                "pair": [
                  {
                    "key": "z6a",
                    "name": {
                      "yi": "ר' נפתלי איימער",
                      "en": "R' Naftali Eimer"
                    },
                    "tag": {
                      "yi": "דור 6 · בני ברק מצבה",
                      "en": "Gen 6 · Bnei Brak stone"
                    },
                    "detail": {
                      "role": {
                        "yi": "טאטע פון ר' צבי איימער הי\"ד",
                        "en": "Father of R' Tzvi Eimer הי\"ד"
                      },
                      "story": {
                        "yi": "פארשריבן אויף די איימער מצבות אין בני ברק: ר' צבי בן ר' נפתלי איימער. באבע רבקה זאפיר'ס זון נפתלי טראגט זיין נאמען.",
                        "en": "Recorded on the Bnei Brak Eimer matzeivos: R' Tzvi ben R' Naftali Eimer. Bubby Rivkah's son Naftali carries his name."
                      }
                    }
                  },
                  {
                    "key": "z6a2",
                    "name": {
                      "yi": "ר' יצחק אייזיק",
                      "en": "R' Yitzchak Isaac"
                    },
                    "tag": {
                      "yi": "דור 6 · בני ברק מצבה",
                      "en": "Gen 6 · Bnei Brak stone"
                    },
                    "detail": {
                      "role": {
                        "yi": "טאטע פון פייגא איימער הי\"ד",
                        "en": "Father of Feiga Eimer הי\"ד"
                      },
                      "story": {
                        "yi": "פארשריבן אויף די איימער מצבות אין בני ברק: פייגא בת ר' יצחק אייזיק. באבע רבקה זאפיר'ס זון יצחק אייזיק טראגט זיין נאמען.",
                        "en": "Recorded on the Bnei Brak Eimer matzeivos: Feiga bas R' Yitzchak Isaac. Bubby Rivkah's son Yitzchak Isaac carries his name."
                      }
                    }
                  },
                  {
                    "key": "z6b",
                    "name": {
                      "yi": "ר' ישראל משה",
                      "en": "R' Yisrael Moshe"
                    },
                    "tag": {
                      "yi": "דור 6 · בני ברק מצבה",
                      "en": "Gen 6 · Bnei Brak stone"
                    },
                    "detail": {
                      "role": {
                        "yi": "טאטע פון ר' אברהם צבי הי\"ד",
                        "en": "Father of R' Avraham Tzvi הי\"ד"
                      },
                      "story": {
                        "yi": "פארשריבן אויף אסתר יענטא איימער'ס מצבה אין בני ברק: ר' אברהם צבי בן ר' ישראל משה.",
                        "en": "Recorded on Esther Yenta Eimer's Bnei Brak matzeiva: R' Avraham Tzvi ben R' Yisrael Moshe."
                      }
                    }
                  },
                  {
                    "key": "z6b2",
                    "name": {
                      "yi": "ר' זאב דוב",
                      "en": "R' Zev Dov"
                    },
                    "tag": {
                      "yi": "דור 6 · בני ברק מצבה",
                      "en": "Gen 6 · Bnei Brak stone"
                    },
                    "detail": {
                      "role": {
                        "yi": "טאטע פון רבקה הי\"ד",
                        "en": "Father of Rivkah הי\"ד"
                      },
                      "story": {
                        "yi": "פארשריבן אויף אסתר יענטא איימער'ס מצבה אין בני ברק: רבקה בת ר' זאב דוב.",
                        "en": "Recorded on Esther Yenta Eimer's Bnei Brak matzeiva: Rivkah bas R' Zev Dov."
                      }
                    }
                  }
                ]
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "eisdorfer",
      "title": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      },
      "side": {
        "yi": "יודת'ס זייט",
        "en": "Yides's Side"
      },
      "chain": [
        {
          "node": {
            "key": "e1",
            "person": "moshe-dov-eisdorfer",
            "name": {
              "yi": "ר' משה דוב אייזדארפער",
              "en": "R' Moshe Dov Eisdorfer"
            },
            "sibs": "eisdorfer",
            "sibCount": 7
          }
        },
        {
          "beside": true,
          "gpSplit": true,
          "tracks": [
            [
              {
                "node": {
                  "key": "e2a",
                  "person": "avraham-yitzchak-eisdorfer",
                  "name": {
                    "yi": "ר' אברהם יצחק אייזדארפער ז\"ל",
                    "en": "R' Avraham Yitzchak Eisdorfer z\"l"
                  }
                }
              },
              {
                "node": {
                  "key": "e3a",
                  "person": "dov-eisdorfer",
                  "name": {
                    "yi": "ר' דוב הי\"ד און רחל (לעבאוויטש)",
                    "en": "R' Dov Hy\"d & Rachel (Lebovits)"
                  }
                }
              },
              {
                "pair": [
                  {
                    "key": "e_ap",
                    "tzadik": true,
                    "name": {
                      "yi": "★ ר' אברהם פנחס אייזדארפער זצ\"ל",
                      "en": "★ R' Avraham Pinchas Eisdorfer zt\"l"
                    },
                    "tag": {
                      "yi": "אונגוואר / יענקאוויטץ",
                      "en": "Ungvar / Yankowitz"
                    },
                    "detail": {
                      "role": {
                        "yi": "טאטע פון ר' דוב אייזדארפער הי\"ד",
                        "en": "Father of R' Dov Eisdorfer הי\"ד"
                      },
                      "town": {
                        "yi": "אונגוואר און יענקאוויטץ",
                        "en": "Ungvar (Uzhhorod) & Yankowitz"
                      },
                      "story": {
                        "yi": "הגה\"צ ר' אברהם פנחס אייזדארפער זצ\"ל, מרביץ תורה בק\"ק אונגוואר און פריער שוחט ובודק אין יענקאוויטץ. ער איז געווען אן איידעם ביי ר' ישעיה מנחם ראזענבוים (איידעם פון ר' אברהם אליהו מיולניצא). זיין אייניקל ר' אברהם יצחק טראגט זיין נאמען.",
                        "en": "R' Avraham Pinchas Eisdorfer zt\"l, Marbitz Torah in Ungvar and earlier shochet in Yankowitz. He was son-in-law of R' Yeshaya Menachem Rosenbaum (son-in-law of R' Avraham Eliyahu of Yulnitza). His grandson R' Avraham Yitzchak was named after him."
                      }
                    }
                  },
                  {
                    "key": "e4",
                    "name": {
                      "yi": "ר' יצחק הלוי לעבאוויטש און לאה (לאקס)",
                      "en": "R' Yitzchak HaLevi Lebovits & Leah (Laks)"
                    },
                    "tag": {
                      "yi": "חוסט",
                      "en": "Chust"
                    },
                    "detail": {
                      "role": {
                        "yi": "עלטערן פון באבע רחל אייזדארפער ע\"ה",
                        "en": "Parents of Bubby Rachel Eisdorfer a\"h"
                      },
                      "town": {
                        "yi": "חוסט, קארפאטן",
                        "en": "Chust (Khust), Carpathian Ruthenia"
                      },
                      "story": {
                        "yi": "ר' יצחק הלוי לעבאוויטש מחוסט (זון פון ר' יחיאל מיכל הלוי לעבאוויטש) און לאה געבוירן לאקס, די עלטערן פון באבע רחל. לאה איז געווען א טאכטער פון ר' משה לאקס, און אזוי קומט יודת'ס צד צו ר' ישראל דוב לאקס און צום בוטשאטשער רב.",
                        "en": "R' Yitzchak HaLevi Lebovits of Chust (son of R' Yechiel Michel HaLevi Lebovits) & Leah (Laks), parents of Bubby Rachel. Leah was a daughter of R' Moshe Laks, connecting Yides's side to R' Yisrael Dov Laks and the Buczacz Rav."
                      }
                    }
                  }
                ]
              },
              {
                "pair": [
                  {
                    "key": "e_km",
                    "name": {
                      "yi": "ר' קלונימוס מאיר ← ר' אליהו צבי ← ר' נתן אברהם אייזדארפער",
                      "en": "R' Kalonymus Meir ← R' Eliyahu Tzvi ← R' Nosson Avraham Eisdorfer"
                    },
                    "tag": {
                      "yi": "יולניצא · 3 דורות",
                      "en": "Yulnitza · 3 gens"
                    },
                    "detail": {
                      "role": {
                        "yi": "די עלטערע אייזדארפער דורות (עמוד 1 אין זכרון-בוך)",
                        "en": "Earlier Eisdorfer paternal generations (Memorial Book p. 1)"
                      },
                      "town": {
                        "yi": "יולניצא, קארפאטן",
                        "en": "Yulnitza, Carpathian Ruthenia"
                      },
                      "story": {
                        "yi": "דריי עלטערע דורות פון דער אייזדארפער משפחה אויף עמוד 1 פונעם זכרון-בוך: ר' אברהם פנחס בן הרה\"ח ר' קלונימוס מאיר ז\"ל מיולניצא, בן הרה\"ח ר' אליהו צבי ז\"ל, בן הרה\"ח ר' נתן אברהם ז\"ל.",
                        "en": "Three earlier Eisdorfer paternal generations recorded on page 1 of the memorial book: R' Avraham Pinchas, son of R' Kalonymus Meir of Yulnitza, son of R' Eliyahu Tzvi, son of R' Nosson Avraham Eisdorfer."
                      }
                    }
                  },
                  {
                    "key": "e5",
                    "name": {
                      "yi": "ר' משה לאקס",
                      "en": "R' Moshe Laks"
                    },
                    "detail": {
                      "role": {
                        "yi": "טאטע פון לאה לעבאוויטש",
                        "en": "Father of Leah Lebovits"
                      },
                      "story": {
                        "yi": "ר' משה לאקס, זון פון ר' ישראל דוב לאקס און טאטע פון לאה (לעבאוויטש). דאס זכרון-בוך שרייבט אז ער איז געווען מגזע הגה\"ק בעל נודע ביהודה.",
                        "en": "R' Moshe Laks, son of R' Yisrael Dov Laks and father of Leah (Lebovits). The memorial book notes he descended from the Noda BiYehuda."
                      }
                    }
                  }
                ]
              },
              {
                "node": {
                  "key": "e6",
                  "person": "yisrael-dov-laks",
                  "name": {
                    "yi": "ר' ישראל דוב לאקס",
                    "en": "R' Yisrael Dov Laks"
                  },
                  "tag": {
                    "yi": "ביידע צדדים",
                    "en": "Both sides"
                  }
                }
              },
              {
                "node": {
                  "key": "e6b",
                  "tzadik": true,
                  "name": {
                    "yi": "★ ר' אברהם דוד ← ★ ר' ישראל ליב וואהרמאן",
                    "en": "★ R' Avraham David ← ★ R' Yisrael Leib Wahrmann"
                  },
                  "detail": {
                    "role": {
                      "yi": "זון און אייניקל פונעם בוטשאטשער רב",
                      "en": "Son & grandson of the Buczacz Rav"
                    },
                    "story": {
                      "yi": "ר' ישראל דוב לאקס בן הרה\"צ ר' אברהם דוד זצ\"ל בן הגה\"צ ר' ישראל ליב זצ\"ל בן הגה\"ק רבי אברהם דוד מבוטשאטש זי\"ע.",
                      "en": "R' Yisrael Dov Laks, son of R' Avraham David zt\"l, son of R' Yisrael Leib zt\"l, son of the Buczacz Rav zt\"l."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "e7",
                  "person": "buczacz-rav",
                  "name": {
                    "yi": "★ הרה\"ק מבוטשאטש",
                    "en": "★ The Buczacz Rav"
                  },
                  "tzadik": true,
                  "gold": true
                },
                "bridge": true
              },
              {
                "node": {
                  "key": "e7b",
                  "tzadik": true,
                  "name": {
                    "yi": "★ ר' נתן נטע קרא מבוטשאטש (נטע שעשועים)",
                    "en": "★ R' Nosson Nota Kara of Buczacz (Neta Sha'ashuim)"
                  },
                  "detail": {
                    "role": {
                      "yi": "זיידע פונעם בוטשאטשער רב זי\"ע",
                      "en": "Grandfather of the Buczacz Rav zt\"l"
                    },
                    "town": {
                      "yi": "בוטשאטש",
                      "en": "Buczacz"
                    },
                    "story": {
                      "yi": "הגה\"ק ר' נתן נטע קרא מבוטשאטש, בעל ספר נטע שעשועים, זיידע פונעם בוטשאטשער רב זי\"ע (עמוד 2 אין זכרון-בוך).",
                      "en": "R' Nosson Nota Kara of Buczacz, author of Neta Sha'ashuim, grandfather of the Buczacz Rav zt\"l (Memorial Book p. 2)."
                    }
                  }
                }
              }
            ],
            [
              {
                "node": {
                  "key": "e2b",
                  "person": "yachet-eisdorfer",
                  "name": {
                    "yi": "יכט (וועבער)",
                    "en": "Yachet (Weber)"
                  }
                }
              },
              {
                "node": {
                  "key": "w2",
                  "person": "weber-yichus",
                  "tzadik": true,
                  "name": {
                    "yi": "★ ר' אברהם יודא און רחל (טעללער) וועבער",
                    "en": "★ R' Avraham Yuda & Ruchel (Teller) Weber"
                  },
                  "tag": {
                    "yi": "מבוני קהילת פאפא",
                    "en": "Early Pupa builder"
                  }
                }
              },
              {
                "pair": [
                  {
                    "key": "w_ys",
                    "name": {
                      "yi": "ר' ישראל וועבער (און מרת זאבעל)",
                      "en": "R' Yisrael Weber (& Mrs. Zabel)"
                    },
                    "tag": {
                      "yi": "בעקעס-טשאבע",
                      "en": "Bekescsaba"
                    },
                    "detail": {
                      "role": {
                        "yi": "טאטע פון ר' אברהם יודא וועבער",
                        "en": "Father of R' Avraham Yuda Weber"
                      },
                      "town": {
                        "yi": "בעקעס-טשאבע, אונגארן",
                        "en": "Bekescsaba, Hungary"
                      },
                      "story": {
                        "yi": "ר' ישראל וועבער, מראשי הקהילה אין בעקעס-טשאבע, איידעם ביי ר' אשר זאבעל (איידעם ביי ר' מרדכי אהרן מענצער, זון פון ר' ישכר דוב מענצער אב\"ד יאקא, זון פונעם מקובל ר' יצחק באנהארד מחבר פון 33 ספרים). ר' אשר זאבעל'ס טאטע ר' ישעיה יחיאל זאבעל איז געווען אן איידעם ביי ר' שמואל צילץ (אב\"ד יאקא און ראב\"ד ניקלסבורג), זון פון ר' משה ליב צילץ (ראב\"ד ניקלסבורג), איידעם פון ר' אברהם אבעלעס מסערדאהעלי ← ר' אלכסנדר מייזליש ← ר' רפאל בעל תוספת שבת ← הב\"ח, הרמ\"א, המשאת בנימין והחלקת מחוקק.",
                        "en": "R' Yisrael Weber, communal leader of Bekescsaba, son-in-law of R' Asher Zabel. Through the Zabel marriage this line connects to R' Yissachar Dov Mentzer (ABD Jelka) and Kabbalist R' Yitzchak Banhard (33 seforim), and through R' Yeshaya Yechiel Zabel to R' Shmuel & R' Moshe Leib Tziltz (Ra'avad of Nikolsburg), R' Avraham Abeles of Szerdahely, R' Alexander Meisels, and R' Refael Baal Tosafos Shabbos (descendant of the Bach, Rema, Mas'as Binyamin & Chelkas Mechokek)."
                      }
                    }
                  },
                  {
                    "key": "w_ymt",
                    "name": {
                      "yi": "ר' יחזקאל משולם טעללער (און מרת מאנן)",
                      "en": "R' Yechezkel Meshulam Teller (& Mrs. Mann)"
                    },
                    "tag": {
                      "yi": "נירעדהאזע",
                      "en": "Nyiregyhaza"
                    },
                    "detail": {
                      "role": {
                        "yi": "טאטע פון רחל וועבער (טעללער)",
                        "en": "Father of Ruchel Weber (Teller)"
                      },
                      "town": {
                        "yi": "נירעדהאזע און ראצפערט, אונגארן",
                        "en": "Nyiregyhaza & Ujfeherto, Hungary"
                      },
                      "story": {
                        "yi": "ר' יחזקאל משולם טעללער מנירעדהאזע, שווער פון ר' אברהם יודא וועבער. ער איז געווען אן איידעם ביי ר' מנחם צבי הלוי מאנן (שוחט אין ראצפערט, בן ר' אברהם הלוי בן ר' יעקב דוב בן ר' עקיבא סג\"ל), איידעם ביי ר' משה דוד גוטמאן (בן ר' יושע, איידעם ביי ר' יצחק אייזיק האלפערט).",
                        "en": "R' Yechezkel Meshulam Teller of Nyiregyhaza, father-in-law of R' Avraham Yuda Weber. He was son-in-law of R' Menachem Tzvi HaLevi Mann (shochet of Ujfeherto, son of R' Avraham -> R' Yaakov Dov -> R' Akiva Segal, and son-in-law of R' Moshe David Gutman -> R' Yitzchak Isaac Halpert)."
                      }
                    }
                  }
                ]
              },
              {
                "pair": [
                  {
                    "key": "w_yos",
                    "name": {
                      "yi": "ר' יוסף ← ר' שמואל ← ר' אפרים וועבער",
                      "en": "R' Yosef ← R' Shmuel ← R' Ephraim Weber"
                    },
                    "tag": {
                      "yi": "מאקעווע · גזע הרמ\"א",
                      "en": "Mako · Rema line"
                    },
                    "detail": {
                      "role": {
                        "yi": "3 עלטערע וועבער דורות (עמוד 1-2 אין זכרון-בוך)",
                        "en": "3 earlier Weber generations (Memorial Book pp. 1-2)"
                      },
                      "town": {
                        "yi": "מאקעווע, אונגארן",
                        "en": "Mako, Hungary"
                      },
                      "story": {
                        "yi": "ר' יוסף וועבער ממאקעווע (איידעם ביי ר' מרדכי קליין, נכד הרמ\"א), זון פון ר' שמואל, זון פון ר' אפרים וועבער מגזע רבינו הרמ\"א. דער בעלזער רב (מהר\"א זי\"ע) האט בפירוש עדות געזאגט אז משפחת וועבער איז א מיוחסת'ע משפחה מצאצאי הרמ\"א.",
                        "en": "R' Yosef Weber of Mako (son-in-law of R' Mordechai Klein, descendant of the Rema), son of R' Shmuel, son of R' Ephraim Weber of the lineage of the Rema. The Belzer Rebbe (Mahara zt\"l) attested that the Weber family descends directly from the Rema."
                      }
                    }
                  },
                  {
                    "key": "w_tel2",
                    "tzadik": true,
                    "name": {
                      "yi": "ר' יודא דוב ← ר' יצחק אהרן ← ★ ר' יחזקאל משולם אב\"ד נירמאדע",
                      "en": "R' Yuda Dov ← R' Yitzchak Aharon ← ★ R' Yechezkel Meshulam (ABD Nyirmada)"
                    },
                    "tag": {
                      "yi": "נירמאדע / קאמרן",
                      "en": "Nyirmada / Komarom"
                    },
                    "detail": {
                      "role": {
                        "yi": "טעללער רבנים קייט",
                        "en": "Teller rabbinic chain"
                      },
                      "town": {
                        "yi": "נירמאדע און קאמרן",
                        "en": "Nyirmada & Komarom"
                      },
                      "story": {
                        "yi": "ר' יחזקאל משולם טעללער בן ר' יודא דוב בן ר' יצחק אהרן בן הגה\"צ ר' יחזקאל משולם אבדק\"ק נירמאדע (בן הגביר הצדיק ר' אליהו מקאמרן בן הצדיק ר' דוד). דער נירמאדער רב איז געווען אן איידעם ביי ר' פנחס סאמאטארער.",
                        "en": "R' Yechezkel Meshulam Teller, son of R' Yuda Dov, son of R' Yitzchak Aharon, son of R' Yechezkel Meshulam, Av Beis Din of Nyirmada (son of R' Eliyahu of Komarom -> R' David). The Nyirmada Rav was son-in-law of R' Pinchas Samatarer."
                      }
                    }
                  }
                ]
              },
              {
                "node": {
                  "key": "w_rap",
                  "tzadik": true,
                  "name": {
                    "yi": "★ ר' פנחס אריה הכהן ראפופרט (ר' פנחס סאמאטארער)",
                    "en": "★ R' Pinchas Aryeh Rapoport (R' Pinchas Samatarer)"
                  },
                  "tag": {
                    "yi": "איהעל · בעל תוקע פון ישמח משה",
                    "en": "Ujhely · Baal Tokea of Yismach Moshe"
                  },
                  "detail": {
                    "role": {
                      "yi": "שווער פונעם נירמאדער רב · אייניקל פונעם מגן אברהם",
                      "en": "Father-in-law of Nyirmada Rav · Magen Avraham line"
                    },
                    "town": {
                      "yi": "סאמאטאר און איהעל (Satoraljaujhely)",
                      "en": "Somotor & Satoraljaujhely (Ujhely)"
                    },
                    "story": {
                      "yi": "הגה\"צ ר' פנחס אריה הכהן ראפופרט (באקאנט אלס ר' פנחס סאמאטארער), פון די נאנטע תלמידים און דער בעל תוקע ביים ישמח משה זי\"ע, באגראבן אין איהעל לעבן אוהל פונעם ישמח משה. ער איז אויך געווען אן איידעם ביי ר' יחיאל מיכל, אייניקל פונעם מגן אברהם און ר' יחיאל מיכל מנעמרוב.",
                      "en": "R' Pinchas Aryeh HaKohen Rapoport ('R' Pinchas Samatarer'), close disciple and Baal Tokea of the Yismach Moshe zt\"l, buried in Ujhely right beside the Yismach Moshe's Ohel. He was also son-in-law of R' Yechiel Michel, grandson of the Magen Avraham and R' Yechiel Michel of Nemirov."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "w_yk",
                  "tzadik": true,
                  "name": {
                    "yi": "★ ר' יעקב הכהן כ\"ץ ראפופרט זצ\"ל",
                    "en": "★ R' Yaakov HaKohen Katz Rapoport zt\"l"
                  },
                  "detail": {
                    "role": {
                      "yi": "טאטע פון ר' פנחס סאמאטארער · נכד בעל סמיכת חכמים",
                      "en": "Father of R' Pinchas Samatarer · Semichas Chachamim line"
                    },
                    "story": {
                      "yi": "הגה\"צ ר' יעקב הכהן כ\"ץ ראפופרט זצ\"ל, טאטע פון ר' פנחס סאמאטארער און אייניקל פונעם הייליגן בעל סמיכת חכמים (ר' נפתלי כ\"ץ), וועמענס מצבה פירט דעם כ\"ץ יחוס ביז אהרן הכהן.",
                      "en": "R' Yaakov HaKohen Katz Rapoport zt\"l, father of R' Pinchas Samatarer and descendant of R' Naftali HaKohen Katz (Baal Semichas Chachamim), whose tombstone traces the Kohanic line to Aharon HaKohen."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "w_sc",
                  "tzadik": true,
                  "name": {
                    "yi": "★ ר' נפתלי הכהן כ\"ץ (בעל סמיכת חכמים)",
                    "en": "★ R' Naftali HaKohen Katz (Baal Semichas Chachamim)"
                  },
                  "tag": {
                    "yi": "1649-1719 · רא\"ש ← ראב\"ן",
                    "en": "1649-1719 · Rosh ← Ra'avan"
                  },
                  "detail": {
                    "role": {
                      "yi": "אב\"ד פוזנא און פראנקפורט · בעל סמיכת חכמים",
                      "en": "Chief Rabbi of Poznan & Frankfurt · Semichas Chachamim"
                    },
                    "dates": {
                      "yi": "ת\"ט-תע\"ט (1649-1719)",
                      "en": "1649-1719"
                    },
                    "town": {
                      "yi": "פוזנא, פראנקפורט און קושטא",
                      "en": "Poznan, Frankfurt & Constantinople"
                    },
                    "story": {
                      "yi": "הגה\"ק רבי נפתלי הכהן כ\"ץ זי\"ע, מחבר פון סמיכת חכמים, מגדולי הגאונים והמקובלים. ער איז געווען אן איידעם ביי ר' שמואל שמעלקא ז\"ק מאוסטרהא, מגזע רבינו אשר (הרא\"ש) ביזן ראב\"ן (רבינו אליעזר ב\"ר נתן).",
                      "en": "R' Naftali HaKohen Katz zt\"l (1649-1719), author of Semichas Chachamim and Chief Rabbi of Poznan and Frankfurt. He was son-in-law of R' Shmuel Shmelka Zak of Ostroh, descending from the Rosh (Rabbeinu Asher) back to the Ra'avan."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "w_ys2",
                  "tzadik": true,
                  "name": {
                    "yi": "★ ר' יצחק כ\"ץ מסטעפאן ← ★ ר' נפתלי כ\"ץ מלובלין ← ר' יצחק מפראג",
                    "en": "★ R' Yitzchak Katz of Stepan ← ★ R' Naftali Katz of Lublin ← R' Yitzchak of Prague"
                  },
                  "tag": {
                    "yi": "שאול וואהל · מהר\"ם פדובה · מהרש\"ל",
                    "en": "Shaul Wahl · Maharam Padua · Maharshal"
                  },
                  "detail": {
                    "role": {
                      "yi": "עלטערן פונעם בעל סמיכת חכמים (עמוד 4-6)",
                      "en": "Ancestors of the Semichas Chachamim (Memorial Book pp. 4-6)"
                    },
                    "story": {
                      "yi": "ר' יצחק כ\"ץ מסטעפאן (איידעם ביי ר' יהודה וואהל קצנלבויגן בן ר' שאול וואהל מבריסק ← ר' שמואל יהודה ← המהר\"ם מפדובה ← מהר\"י מינץ ← ראבי\"ה; און אויך ביי ר' מנחם מענדל מרגליות ← ר' משה חריף מלבוב ← ר' שלום שכנא מלובלין ← מהרש\"ל השני), זון פון ר' נפתלי כ\"ץ מלובלין, זון פון ר' יצחק מפראג (איידעם פונעם מהר\"ל מפראג).",
                      "en": "R' Yitzchak Katz of Stepan (married into the lines of R' Shaul Wahl of Brisk -> Maharam Padua -> Mahari Mintz -> Ra'avyah, and R' Moshe Charif of Lviv -> R' Shalom Shachna of Lublin -> Maharshal II), son of R' Naftali Katz of Lublin, son of R' Yitzchak Katz of Prague (son-in-law of the Maharal of Prague)."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "w_mah",
                  "tzadik": true,
                  "gold": true,
                  "name": {
                    "yi": "★ המהר\"ל מפראג (ר' יהודה ליוואי זי\"ע)",
                    "en": "★ The Maharal of Prague (R' Yehuda Loew zt\"l)"
                  },
                  "tag": {
                    "yi": "פראג · 1520-1609",
                    "en": "Prague · 1520-1609"
                  },
                  "detail": {
                    "role": {
                      "yi": "אב\"ד פראג · שווער פון ר' יצחק כ\"ץ מפראג",
                      "en": "Chief Rabbi of Prague · Father-in-law of R' Yitzchak Katz"
                    },
                    "dates": {
                      "yi": "בערך 1520-1609",
                      "en": "c. 1520-1609"
                    },
                    "town": {
                      "yi": "פראג, טשעכיע",
                      "en": "Prague, Bohemia"
                    },
                    "story": {
                      "yi": "רבינו יהודה ליוואי בן בצלאל, המהר\"ל מפראג זי\"ע, מחבר פון גור אריה, נצח ישראל און תפארת ישראל, וואס האט געדינט אין דער אלטניישול אין פראג. זיין טאכטער פאגעל איז געווען די ווייב פון ר' יצחק כ\"ץ מפראג, און זיין יחוס גייט צוריק ביז רב האי גאון און דוד המלך.",
                      "en": "R' Yehuda Loew ben Bezalel, the Maharal of Prague zt\"l (c. 1520-1609), author of Gur Aryeh, Netzach Yisrael, and Tiferes Yisrael, who served at Prague's Altneuschul. His daughter married R' Yitzchak Katz of Prague, carrying the lineage back to Rav Hai Gaon and King David."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "w_rema",
                  "tzadik": true,
                  "gold": true,
                  "name": {
                    "yi": "★ רבינו הרמ\"א און ★ הש\"ך זצ\"ל",
                    "en": "★ The Rema & ★ The Shach zt\"l"
                  },
                  "tag": {
                    "yi": "קראקא · 1530-1662",
                    "en": "Krakow · 1530-1662"
                  },
                  "detail": {
                    "role": {
                      "yi": "עמודי ההלכה באשכנז",
                      "en": "Pillars of Ashkenazi Halacha"
                    },
                    "dates": {
                      "yi": "1530-1572 (רמ\"א) · 1621-1662 (ש\"ך)",
                      "en": "1530-1572 (Rema) · 1621-1662 (Shach)"
                    },
                    "town": {
                      "yi": "קראקא, פוילן און האלעשוי",
                      "en": "Krakow, Poland & Holesov"
                    },
                    "story": {
                      "yi": "רבינו משה איסרליס (הרמ\"א זצ\"ל), פוסק פון גאנץ אשכנז אין קראקא (דא געזען די רמ\"א שול געבויט אין 1553), און דער הייליגער ש\"ך (ר' שבתי הכהן). די וועבער משפחה פארבינדט זיך צום רמ\"א דורך עטלעכע צווייגן: ר' אפרים וועבער, ר' מרדכי קליין, ר' שמחה בונם מייזליס, און דורך דער ראפופרט קייט.",
                      "en": "R' Moshe Isserles (the Rema zt\"l, 1530-1572), Halachic authority of Ashkenaz in Krakow (Rema Synagogue built 1553 pictured), and the Shach (R' Shabsai HaKohen, 1621-1662). The Weber line connects to the Rema through multiple branches: R' Ephraim Weber, R' Mordechai Klein, R' Simcha Bunem Meisels, and the Rapoport chain."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "w_rashi",
                  "tzadik": true,
                  "gold": true,
                  "name": {
                    "yi": "★ רש\"י ← ★ רב האי גאון ← ★ הלל הזקן ← ★ דוד המלך",
                    "en": "★ Rashi ← ★ Rav Hai Gaon ← ★ Hillel HaZaken ← ★ King David"
                  },
                  "tag": {
                    "yi": "שלשלת הדורות",
                    "en": "Golden Chain"
                  },
                  "detail": {
                    "role": {
                      "yi": "שורש היחוס (עמודים 3-8 אין זכרון-בוך)",
                      "en": "Root of the Golden Chain (Memorial Book pp. 3-8)"
                    },
                    "town": {
                      "yi": "טרואה (פראנקרייך), בבל און ירושלים",
                      "en": "Troyes (France), Babylonia & Jerusalem"
                    },
                    "story": {
                      "yi": "די גאלדענע קייט אין זכרון-בוך פירט דורך רש\"י הקדוש (ר' שלמה יצחקי, 1040-1105, טרואה) צו ר' יוחנן הסנדלר, רבן גמליאל הזקן און הלל הזקן, און דורך דעם מהר\"ל צו רב האי גאון, רב שרירא גאון, זרובבל פחת יהודה, ביז דוד מלך ישראל.",
                      "en": "The Golden Chain in the memorial book traces through Rashi (R' Shlomo Yitzchaki, 1040-1105, Troyes) to R' Yochanan HaSandlar, Rabban Gamliel, and Hillel HaZaken, and through the Maharal to Rav Hai Gaon, Rav Sherira Gaon, and Zerubavel back to King David."
                    }
                  }
                }
              }
            ]
          ]
        }
      ]
    },
    {
      "key": "breuer",
      "title": {
        "yi": "ברייער",
        "en": "Breier"
      },
      "side": {
        "yi": "יודת'ס זייט",
        "en": "Yides's Side"
      },
      "chain": [
        {
          "node": {
            "key": "b1",
            "person": "esther-perl-eisdorfer",
            "name": {
              "yi": "אסתר פערל (ברייער)",
              "en": "Esther Perl (Breier)"
            },
            "sibs": "breier",
            "sibCount": 9
          }
        },
        {
          "beside": true,
          "gpSplit": true,
          "tracks": [
            [
              {
                "node": {
                  "key": "b2a",
                  "person": "shlomo-zev-breuer",
                  "name": {
                    "yi": "ר' שלמה זאב ברייער ז\"ל",
                    "en": "R' Shlomo Zev Breier z\"l"
                  }
                }
              },
              {
                "node": {
                  "key": "b3",
                  "person": "moshe-bracha-breuer",
                  "name": {
                    "yi": "ר' משה און ברכה איידל (ליכטמאן) ברייער",
                    "en": "R' Moshe & Bracha Eidel (Lichtman) Breier"
                  }
                }
              },
              {
                "pair": [
                  {
                    "key": "b4a",
                    "name": {
                      "yi": "ר' חיים אריה און פריידא באבע (מאסקאוויטש) ברייער הי\"ד",
                      "en": "R' Chaim Aryeh & Freida Baba (Moskowitz) Breier הי\"ד"
                    },
                    "tag": {
                      "yi": "דור 5 · מצבה #10099",
                      "en": "Gen 5 · Stone #10099"
                    },
                    "detail": {
                      "role": {
                        "yi": "עלטערן פון ר' משה ברייער",
                        "en": "Parents of R' Moshe Breier"
                      },
                      "story": {
                        "yi": "פארשריבן אויף ר' משה ברייער'ס מצבה אינעם סאטמארן בית החיים אין ניו דזשערזי (#10099): ר' משה בן ר' חיים אריה ברייער (נפטר כ' אב תשל\"ג). לויט די משפחה ביימער פון סווערדליק און האלצמאן-קאפע איז ר' חיים אריה געבוירן געווארן אין סקערנעצא, און זיין ווייב פריידא באבע (מאסקאוויטש) איז געבוירן געווארן אין מארגערעטן, רומעניע. ביידע זענען אומגעקומען על קידוש השם אין אוישוויץ אין 1944.",
                        "en": "Recorded on R' Moshe Breier's matzeiva in the Satmar cemetery in New Jersey (#10099): R' Moshe ben R' Chaim Aryeh Breier (d. 20 Av 5733 / 1973). According to the Sverdlik and Holtzman-Kaffe family trees, R' Chaim Aryeh was born in Skernetza, and his wife Freida Baba (Moskowitz) was born in Margereten, Romania. Both were murdered in Auschwitz in 1944."
                      }
                    }
                  },
                  {
                    "key": "b4b",
                    "name": {
                      "yi": "ר' ראובן אליעזר ליפמאן און פייגא (נידערמאן) ליכטמאן",
                      "en": "R' Reuven Eliezer Lipman & Feiga (Niederman) Lichtman"
                    },
                    "tag": {
                      "yi": "דור 5 · מצבה #10464",
                      "en": "Gen 5 · Stone #10464"
                    },
                    "detail": {
                      "role": {
                        "yi": "עלטערן פון ברכה איידל ברייער",
                        "en": "Parents of Bracha Eidel Breier"
                      },
                      "story": {
                        "yi": "פארשריבן אויף ברכה איידל ברייער'ס מצבה אינעם סאטמארן בית החיים אין ניו דזשערזי (#10464): מרת ברכה איידל בת ר' ראובן אליעזר ליפמאן הלוי (נפטרה ט' ניסן תשמ\"ט), אשת ר' משה ברייער. אויפן משפחה רעקארד אויף Geni שטייט זי מיט איר מיידל נאמען ליכטמאן, אלס טאכטער פון ראובן אליעזר ליכטמאן. לויטן סווערדליק משפחה בוים איז ר' ראובן אליעזר ליפמאן הלוי ליכטמאן געלעבט פון 1869 ביז 1942, און זיין ווייב פייגא (נידערמאן) ליכטמאן איז נפטר געווארן אין 1943.",
                        "en": "Recorded on Bracha Eidel Breier's matzeiva in the Satmar cemetery in New Jersey (#10464): Bracha Eidel bas R' Reuven Eliezer Lipman HaLevi (d. 9 Nissan 5749 / 1989), wife of R' Moshe Breier. The family Geni record lists her maiden name as Lichtman, as the daughter of Reuven Eliezer Lichtman. According to the Sverdlik family tree, R' Reuven Eliezer Lipman HaLevi Lichtman lived from 1869 to 1942, and his wife Feiga (Niederman) Lichtman passed away in 1943."
                      }
                    }
                  }
                ]
              },
              {
                "node": {
                  "key": "b5",
                  "name": {
                    "yi": "ר' חיים יעקב און ר' ליפמאן מאיהעל",
                    "en": "R' Chaim Yaakov & R' Lipman of Ujhel"
                  },
                  "tag": {
                    "yi": "פארשריבן אויף ברכה איידל'ס מצבה",
                    "en": "On Bracha Eidel's matzeiva"
                  },
                  "detail": {
                    "role": {
                      "yi": "זיידע און עלטער-זיידע פון ברכה איידל ברייער",
                      "en": "Grandfather & great-grandfather of Bracha Eidel Breier"
                    },
                    "town": {
                      "yi": "איהעל (אונגארן)",
                      "en": "Ujhely (Hungary)"
                    },
                    "story": {
                      "yi": "אויף ברכה איידל ברייער'ס מצבה אינעם סאטמארן בית החיים אין ניו דזשערזי (#10464) ווערט פארשריבן איר טאטע ר' ראובן אליעזר ליפמאן הלוי, איר זיידע ר' חיים יעקב, א תלמיד פונעם ייטב לב מסיגוט, און איר עלטער זיידע ר' ליפמאן פון אוהעל, וואס איז געווען פון די גדולי תלמידי וחסידי פונעם הייליגן ישמח משה (ר' משה טייטלבוים מאיהעל, 1759-1841) און פונעם הייליגן בני יששכר (ר' צבי אלימלך מדינאוו, 1783-1841). אויפן משפחה רעקארד אויף Geni שטייט איר מיידל נאמען ליכטמאן.",
                      "en": "Bracha Eidel Breier's matzeiva in the Satmar cemetery in New Jersey (#10464) records her father R' Reuven Eliezer Lipman HaLevi, her grandfather R' Chaim Yaakov, a talmid of the Yetev Lev of Sighet, and her great-grandfather R' Lipman of Ujhel, who was one of the great talmidim and chassidim of the Yismach Moshe (R' Moshe Teitelbaum of Ujhely, 1759-1841) and the Bnei Yissaschar (R' Tzvi Elimelech of Dinov, 1783-1841). The family Geni record gives her maiden name as Lichtman."
                    }
                  }
                }
              }
            ],
            [
              {
                "node": {
                  "key": "b2b",
                  "person": "fraida-breuer",
                  "name": {
                    "yi": "חסיה פריידא תרצה (וואלדמאן)",
                    "en": "Freida (Waldman)"
                  }
                }
              },
              {
                "node": {
                  "key": "b3b",
                  "person": "chaim-waldman",
                  "name": {
                    "yi": "ר' חיים און יהודית (דייטש) וואלדמאן",
                    "en": "R' Chaim & Yides (Deutsch) Waldman"
                  }
                }
              },
              {
                "node": {
                  "key": "b4c",
                  "person": "zalmen-leib-waldman",
                  "name": {
                    "yi": "ר' זלמן לייב און חיה פערל (גרינבוים) וואלדמאן הי\"ד",
                    "en": "R' Zalmen Leib & Chaya Perel (Greenbaum) Waldman הי\"ד"
                  },
                  "tag": {
                    "yi": "1888-1944 · הי\"ד",
                    "en": "1888-1944 · הי\"ד"
                  }
                }
              },
              {
                "node": {
                  "key": "b5c",
                  "person": "yosef-greenbaum",
                  "name": {
                    "yi": "ר' יוסף און ראזא פרומעט רחל (בראון) גרינבוים",
                    "en": "R' Yosef & Roza Frimet Rachel (Braun) Greenbaum"
                  },
                  "tag": {
                    "yi": "עלטערן פון חיה פערל (גרינבוים)",
                    "en": "Parents of Chaya Perel (Greenbaum)"
                  }
                }
              },
              {
                "node": {
                  "key": "b6c",
                  "person": "mordechai-grunbaum",
                  "name": {
                    "yi": "מרדכי (מארצעל) און פערל (פרידלענדער) גרינבוים",
                    "en": "Mordechai (Marczell) & Perel (Friedlander) Grünbaum"
                  },
                  "tag": {
                    "yi": "עלטערן פון ר' יוסף גרינבוים",
                    "en": "Parents of R' Yosef Greenbaum"
                  }
                }
              }
            ]
          ]
        }
      ]
    }
  ];
  var COL_COLORS = {
    hollender: "#8B3A3A",
    zafir: "#2F5D50",
    eisdorfer: "#9A6B16",
    breuer: "#3D5A73"
  };
  window.FD = { BRANCH_COLORS, BRANCH_LABELS, TAGS, SIBLINGS, GRAND_SIBLINGS, ALL_SIBLINGS, SIDE_INFO, GEN_SHORT, PEOPLE, NAMESAKES, TOWNS, STORIES, GALLERY, COLUMNS, COL_COLORS };
})();
