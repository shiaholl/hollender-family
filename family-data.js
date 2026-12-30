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
    hollender: { yi: "האללענדער \xB7 פריעדמאן \xB7 לאקס \xB7 ווייס", en: "Hollender \xB7 Friedman \xB7 Laks \xB7 Weiss" },
    zafir: { yi: "זאפיר \xB7 איימער", en: "Zafir \xB7 Eimer" },
    eisdorfer: { yi: "אייזדארפער \xB7 וועבער", en: "Eisdorfer \xB7 Weber" },
    breuer: { yi: "ברייער \xB7 וואלדמאן", en: "Breier \xB7 Waldman" },
    shared: { yi: "געמיינזאמער ווארצל", en: "Shared root" }
  };
  // === 1. SHORT CARD TAGS (shown under names on Tree cards) ===
  var TAGS = {
    "avrum-yitzchok": { yi: `געבוירן י' אלול תשע"ח`, en: "b. Aug 21, 2018" },
    zev: { yi: `געבוירן ט"ו כסלו תשפ"ז`, en: "Born 15 Kislev 5787" },
    "shia-yides": { yi: "מאנסי", en: "Monsey" },
    "matisyahu-hollender": { yi: "האללענדער", en: "Hollender" },
    "chana-faiga-hollender": { yi: "זאפיר", en: "Zafir" },
    "moshe-dov-eisdorfer": { yi: "אייזדארפער", en: "Eisdorfer" },
    "esther-perl-eisdorfer": { yi: "ברייער", en: "Breier" },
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
    "getzil-hollender": { yi: "ראחאוו \xB7 קרית יואל", en: "Rahov \xB7 Kiryas Yoel" },
    "sarah-hollender": { yi: "פריעדמאן \xB7 לאקס", en: "Friedman \xB7 Laks" },
    "chaim-zafir": { yi: "בדחן \xB7 בני ברק", en: "Badchan \xB7 Bnei Brak" },
    "yehoshua-esther-eimer": { yi: "בני ברק", en: "Bnei Brak" },
    "dov-eisdorfer": { yi: 'וויליאמסבורג תשכ\"ג', en: "Williamsburg 1962" },
    "rachel-eisdorfer": { yi: "חוסט \xB7 לעבאוויטש", en: "Chust \xB7 Lebovits" },
    "moshe-bracha-breuer": { yi: "ברייער", en: "Breier" },
    "yisrael-moshe-hollender": { yi: 'ראחאוו \xB7 תש"ה', en: "Rahov \xB7 1944" },
    "avraham-david-laks": { yi: 'מקובל \xB7 תש"ד', en: "Mekubal \xB7 1944" },
    "yisrael-dov-laks": { yi: "ביידע צדדים", en: "Both sides" },
    "buczacz-rav": { yi: "בוטשאטש", en: "Buczacz" },
    "weber-yichus": { yi: "פאפא \xB7 וועבער", en: "Pupa \xB7 Weber" }
  };
  // === 2. SIBLINGS (Shia & Yides + Grandparents' children) ===
  var SIBLINGS = [
    { id: "sib-shia", side: "shia", name: { yi: "יושע", en: "Shia" }, parent: true, towns: { yi: "מאנסי, ניו יארק", en: "Monsey, NY" }, story: { yi: "דא קומען צוזאמען אלע פיר גאלדענע צווייגן: האללענדער-פריעדמאן-לאקס, זאפיר-איימער, אייזדארפער-וועבער, און ברייער-וואלדמאן. און וואס איז אזוי וואונדערליך: יושע און יהודית טרעפן זיך צוריק ביים בוטשאטשער רב!", en: "Here all four branches come together. And amazingly, both Shia's and Yides's trees meet back at R' Yisrael Dov Laks and the Buczacz Rav!" } },
    { id: "sib-elyakim", side: "shia", name: { yi: "אליקים צבי (הערשי)", en: "Elyakim Tzvi (Hershy)" }, namesake: {"yi": "הייסט נאך זיין עלטער-זיידן ר' אליקים צבי (געציל) האללענדער ז\"ל", "en": "Named after his great-grandfather R' Elyakim Tzvi (Getzil) Hollender z\"l"} },
    { id: "sib-mordechai", side: "shia", name: { yi: "מרדכי", en: "Mordechai" }, namesake: {"yi": "הייסט נאך ר' מרדכי פריעדמאן, דער שוחט, דער טאטע פון באבע שרה האללענדער", "en": "Named after R' Mordechai Friedman, the shochet, father of Bubby Sarah Hollender"}, image: { src: "./photos/mordechai-hollender.jpg", ratio: "1600/2400", alt: { yi: "מרדכי האללענדער", en: "Mordechai Hollender" }, caption: { yi: "מרדכי האללענדער, יושע'ס ברודער", en: "Mordechai Hollender, Shia's brother" } } },
    { id: "sib-yisrael-yosef", side: "shia", name: { yi: "ישראל יוסף", en: "Yisrael Yosef" }, image: { src: "./photos/yisroel-yosef-hollender.jpg", ratio: "1600/2400", alt: { yi: "ישראל יוסף האללענדער", en: "Yisroel Yosef Hollender" }, caption: { yi: "ישראל יוסף האללענדער, יושע'ס ברודער", en: "Yisroel Yosef Hollender, Shia's brother" } } },
    { id: "sib-esther-yenta", side: "shia", name: { yi: "אסתר יענטא", en: "Esther Yenta" }, namesake: {"yi": "הייסט נאך איר עלטער-באבע אסתר יענטא איימער ע\"ה", "en": "Named after her great-grandmother Esther Yenta Eimer a\"h"}, image: { src: "./photos/esther-yenta-hollender.jpg", ratio: "1600/2400", alt: { yi: "אסתר יענטא האללענדער", en: "Esther Yenta Hollender" }, caption: { yi: "אסתר יענטא האללענדער, יושע'ס שוועסטער", en: "Esther Yenta Hollender, Shia's sister" } } },
    {
      id: "sib-chaim-zanvil",
      side: "shia",
      name: { yi: "חיים זאנוויל", en: "Chaim Zanvil" },
      namesake: { yi: 'נאך ריבניץ, דער ריבניצער רבי זצ"ל', en: 'Named after the Ribnitzer Rebbe zt"l' },
      image: { src: "./photos/chaim-zanvil-hollender.jpg", ratio: "459/1100", alt: { yi: "חיים זאנוויל האללענדער", en: "Chaim Zanvil Hollender" }, caption: { yi: "חיים זאנוויל האללענדער, יושע'ס ברודער", en: "Chaim Zanvil Hollender, Shia's brother" } }
    },
    {
      id: "sib-moshe",
      side: "shia",
      name: { yi: "משה", en: "Moshe" },
      namesake: { yi: 'נאך ברך משה, דער סאטמארער רבי, דער ברך משה זצ"ל', en: 'Named after the Satmar Rebbe, the Beirach Moshe zt"l' },
      image: { src: "./photos/moshe-hollender.jpg", ratio: "488/1100", alt: { yi: "משה האללענדער", en: "Moshe Hollender" }, caption: { yi: "משה האללענדער, יושע'ס ברודער", en: "Moshe Hollender, Shia's brother" } }
    },
    { id: "sib-sarah", side: "shia", name: { yi: "שרה", en: "Sarah" }, namesake: {"yi": "הייסט נאך איר עלטער-באבע שרה האללענדער ע\"ה", "en": "Named after her great-grandmother Sarah Hollender a\"h"} },
    {
      id: "sib-bracha-eidel",
      side: "yides",
      name: { yi: "ברכה איידל (איידי)", en: "Bracha Eidel (Idy)" },
      namesake: { yi: "הייסט נאך איר עלטער-באבע ברכה איידל ברייער ע\"ה", en: "Named after her great-grandmother Bracha Eidel Breier a\"h" }
    },
    { id: "sib-shmuel-yoel", side: "yides", name: { yi: "שמואל יואל", en: "Shmuel Yoel" }, image: { src: "./photos/shmuel-yoel-eisdorfer.jpg", ratio: "1/1", alt: { yi: "שמואל יואל אייזדארפער", en: "Shmuel Yoel Eisdorfer" }, caption: { yi: "שמואל יואל אייזדארפער, יהודית'ס ברודער", en: "Shmuel Yoel Eisdorfer, Yides's brother" } } },
    { id: "sib-yaakov-yosef", side: "yides", name: { yi: "יעקב יוסף", en: "Yaakov Yosef" }, image: { src: "./photos/yaakov-yosef-eisdorfer.jpg", ratio: "1/1", alt: { yi: "יעקב יוסף אייזדארפער", en: "Yaakov Yosef Eisdorfer" }, caption: { yi: "יעקב יוסף אייזדארפער, יהודית'ס ברודער", en: "Yaakov Yosef Eisdorfer, Yides's brother" } } },
    { id: "sib-chanani", side: "yides", name: { yi: "חנני יום טוב ליפא", en: "Chananya Yom Tov Lipa" } },
    { id: "sib-yides", side: "yides", name: { yi: "יהודית", en: "Yides" }, parent: true, towns: { yi: "מאנסי, ניו יארק", en: "Monsey, NY" }, story: { yi: "דא קומען צוזאמען אלע פיר גאלדענע צווייגן: האללענדער-פריעדמאן-לאקס, זאפיר-איימער, אייזדארפער-וועבער, און ברייער-וואלדמאן. און וואס איז אזוי וואונדערליך: יושע און יהודית טרעפן זיך צוריק ביים בוטשאטשער רב!", en: "Here all four branches come together. And amazingly, both Shia's and Yides's trees meet back at R' Yisrael Dov Laks and the Buczacz Rav!" }, namesake: { yi: "הייסט נאך איר עלטער-באבע יהודית וואלדמאן ע\"ה (1912-1991)", en: "Named after her maternal great-grandmother Yides Waldman (1912-1991)" } },
    { id: "sib-shimon", side: "yides", name: { yi: "שמעון", en: "Shimon" }, image: { src: "./photos/shimon-eisdorfer.jpg", ratio: "667/1000", alt: { yi: "שמעון אייזדארפער", en: "Shimon Eisdorfer" }, caption: { yi: "שמעון אייזדארפער, יהודית'ס ברודער", en: "Shimon Eisdorfer, Yides's brother" } } }
  ];
  var GRAND_SIBLINGS = [
    { id: "gp-h-1", side: "hollender", name: { yi: "יוסף חיים משה", en: "Yosef Chaim Moshe" } },
    { id: "gp-h-2", side: "hollender", name: { yi: "מרים גיטל (ליכטענשטיין)", en: "Miriam Gittel (Lichtenstein)" } },
    { id: "gp-h-3", side: "hollender", name: { yi: "פייגא פראדל (אינדיג)", en: "Feiga Fradel (Indig)" } },
    { id: "gp-h-4", side: "hollender", name: { yi: "מתתיהו דוב", en: "Matisyahu Dov" }, parent: true },
    { id: "gp-h-5", side: "hollender", name: { yi: "שיינדעל (רובינפעלד)", en: "Sheindel (Rubinfeld)" } },
    { id: "gp-h-6", side: "hollender", name: { yi: "ישראל אריה", en: "Yisrael Aryeh" } },
    { id: "gp-h-7", side: "hollender", name: { yi: "יואל", en: "Yoel" } },
    { id: "gp-h-8", side: "hollender", name: { yi: "אברהם יצחק", en: "Avraham Yitzchak" } },
    { id: "gp-h-9", side: "hollender", name: { yi: "אהרן", en: "Aharon" } },
    { id: "gp-z-1", side: "zafir", name: { yi: "אפרים צבי (הערשי)", en: "Efraim Tzvi (Hershy)" } },
    { id: "gp-z-2", side: "zafir", name: { yi: "נפתלי", en: "Naftali" } },
    { id: "gp-z-3", side: "zafir", name: { yi: "חנה פייגא (האללענדער)", en: "Chana Faiga (Hollender)" }, parent: true },
    { id: "gp-z-4", side: "zafir", name: { yi: "משה", en: "Moshe" } },
    { id: "gp-z-5", side: "zafir", name: { yi: "יואל", en: "Yoel" } },
    { id: "gp-z-6", side: "zafir", name: { yi: "אסתר יענטא (גליק)", en: "Esther Yenta (Glick)" } },
    { id: "gp-z-7", side: "zafir", name: { yi: "יצחק אייזיק (ייצי)", en: "Yitzchak Isaac (Itzy)" } },
    { id: "gp-z-8", side: "zafir", name: { yi: "מרדכי מענדל", en: "Mordechai Mendel" } },
    { id: "gp-z-9", side: "zafir", name: { yi: "יושע", en: "Shia" } },
    { id: "gp-e-1", side: "eisdorfer", name: { yi: "משה דוב", en: "Moshe Dov" }, parent: true },
    { id: "gp-e-3", side: "eisdorfer", name: { yi: "יוסף ישראל", en: "Yosef Yisrael" } },
    { id: "gp-e-2", side: "eisdorfer", name: { yi: "קלמן", en: "Kalman" } },
    { id: "gp-e-4", side: "eisdorfer", name: { yi: "גענענדל (פישביין)", en: "Genendel (Fishbein)" } },
    { id: "gp-e-5", side: "eisdorfer", name: { yi: "יחזקאל משולם (חזקי)", en: "Yechezkel Meshulam (Chesky)" } },
    { id: "gp-e-6", side: "eisdorfer", name: { yi: 'שבע רבקה חיה ע"ה', en: 'Sheva Rivkah Chaya a"h' } },
    { id: "gp-e-7", side: "eisdorfer", name: { yi: "יואל", en: "Yoel" } },
    { id: "gp-b-1", side: "breier", name: { yi: "לייבי", en: "Leiby" } },
    { id: "gp-b-2", side: "breier", name: { yi: "אליעזר", en: "Lazer" } },
    { id: "gp-b-5", side: "breier", name: { yi: "מינדי (הערשקא)", en: "Mindy (Hersko)" } },
    { id: "gp-b-4", side: "breier", name: { yi: "אסתר פערל (אייזדארפער)", en: "Esther Perl (Eisdorfer)" }, parent: true },
    { id: "gp-b-3", side: "breier", name: { yi: "הערשי", en: "Hershy" } },
    { id: "gp-b-6", side: "breier", name: { yi: "גאלדי (פריעדמאן)", en: "Goldy (Friedman)" } },
    { id: "gp-b-7", side: "breier", name: { yi: "רחל לאה (שווארץ)", en: "Ruchel Leah (Schwartz)" } },
    { id: "gp-b-8", side: "breier", name: { yi: "שרה מלכי (בערקאוויטש)", en: "Sura Malky (Berkowitz)" } },
    { id: "gp-b-9", side: "breier", name: { yi: "דיני (לעווי)", en: "Dini (Lowy)" } }
  ];
  var ALL_SIBLINGS = [...SIBLINGS, ...GRAND_SIBLINGS];
  var SIDE_INFO = {
    shia: {
      accent: "#8B3A3A",
      strip: { yi: "יושע'ס געשוויסטער", en: "Shia's siblings" },
      label: { yi: "געשוויסטער פון יושע", en: "Sibling of Shia" },
      parents: { yi: "", en: "" },
      surname: { yi: "האללענדער", en: "Hollender" },
      highlight: { yi: " \xB7 טאטע פון אברהם יצחק און שלמה זאב", en: " \xB7 Father of Avrum Yitzchok & Shloma Zev" }
    },
    yides: {
      accent: "#9A6B16",
      strip: { yi: "יהודית'ס געשוויסטער", en: "Yides's siblings" },
      label: { yi: "געשוויסטער פון יהודית", en: "Sibling of Yides" },
      parents: { yi: "", en: "" },
      surname: { yi: "אייזדארפער", en: "Eisdorfer" },
      highlight: { yi: " \xB7 מאמע פון אברהם יצחק און שלמה זאב", en: " \xB7 Mother of Avrum Yitzchok & Shloma Zev" }
    },
    hollender: {
      accent: "#8B3A3A",
      strip: { yi: "האללענדער, יושע'ס טאטע'ס געשוויסטער", en: "Hollender, Shia's father's siblings" },
      label: { yi: "האללענדער געשוויסטער", en: "Hollender siblings" },
      parents: { yi: "", en: "" },
      surname: { yi: "", en: "" },
      highlight: { yi: " \xB7 יושע'ס טאטע", en: " \xB7 Shia's father" }
    },
    zafir: {
      accent: "#2F5D50",
      strip: { yi: "זאפיר, יושע'ס מאמע'ס געשוויסטער", en: "Zafir, Shia's mother's siblings" },
      label: { yi: "זאפיר געשוויסטער", en: "Zafir siblings" },
      parents: { yi: "", en: "" },
      surname: { yi: "", en: "" },
      highlight: { yi: " \xB7 יושע'ס מאמע", en: " \xB7 Shia's mother" }
    },
    eisdorfer: {
      accent: "#9A6B16",
      strip: { yi: "אייזדארפער, יהודית'ס טאטע'ס געשוויסטער", en: "Eisdorfer, Yides's father's siblings" },
      label: { yi: "אייזדארפער געשוויסטער", en: "Eisdorfer siblings" },
      parents: { yi: "", en: "" },
      surname: { yi: "", en: "" },
      highlight: { yi: " \xB7 יהודית'ס טאטע", en: " \xB7 Yides's father" }
    },
    breier: {
      accent: "#3D5A73",
      strip: { yi: "ברייער, יהודית'ס מאמע'ס געשוויסטער", en: "Breier, Yides's mother's siblings" },
      label: { yi: "ברייער געשוויסטער", en: "Breier siblings" },
      parents: { yi: "", en: "" },
      surname: { yi: "", en: "" },
      highlight: { yi: " · יהודית'ס מאמע", en: " · Yides's mother" }
    }
  };
  var GEN_SHORT = {
    6: { yi: "★ צדיקים און דער געמיינזאמער ווארצל", en: "★ Tzadikim & the shared root" },
    5: { yi: "אור-עלטער-זיידעס", en: "3x great-grandparents" },
    4: { yi: "עלטער-עלטער-זיידעס", en: "2x great-grandparents" },
    3: { yi: "עלטער-זיידעס און באבעס", en: "Great-grandparents" },
    2: { yi: "זיידעס און באבעס", en: "Grandparents" },
    1: { yi: "טאטע און מאמע", en: "Parents" },
    0: { yi: "אונזערע קינדער", en: "Our children" }
  };
  // === 3. PEOPLE PROFILES (pop-up bios, portraits, and optional siblings[]) ===
  var PEOPLE = [
    // Generation 0: The Children
    {
      id: "avrum-yitzchok",
      branch: "shared",
      gen: 0,
      name: { yi: "אברהם יצחק האללענדער", en: "Avrum Yitzchok Hollender" },
      role: { yi: "אונזער בכור", en: "Eldest son" },
      dates: { yi: `געבוירן י' אלול תשע"ח / 21 אויגוסט 2018`, en: "Born 10 Elul 5778 / August 21, 2018" },
      towns: { yi: "מאנסי, ניו יארק", en: "Monsey, NY" },
      namesake: {
        yi: `הייסט נאך זיין עלטער-זיידן ר' אברהם יצחק אייזדארפער ז"ל`,
        en: `Named after his great-grandfather R' Avraham Yitzchak Eisdorfer z"l`
      },
      story: {
        yi: `אברהם יצחק טראגט דעם נאמען פון זיין עלטער-זיידן ר' אברהם יצחק אייזדארפער ז"ל, וועלכער איז געבוירן אין דעברעצין נאך דער מלחמה און אויפגעוואקסן צו זיין א שטאלצער איד.`,
        en: `Avrum Yitzchok carries the name of his great-grandfather R' Avraham Yitzchak Eisdorfer z"l, born in postwar Debrecen in 1946.`
      },
      image: {
        src: "./photos/avrum-yitzchok.jpg",
        ratio: "1600/2400",
        alt: { yi: "אברהם יצחק האללענדער", en: "Avrum Yitzchok Hollender" },
        caption: { yi: "אברהם יצחק האללענדער", en: "Avrum Yitzchok Hollender" }
      }
    },
    {
      id: "zev",
      branch: "shared",
      gen: 0,
      name: { yi: "שלמה זאב האללענדער", en: "Shloma Zev Hollender" },
      role: { yi: "אונזער צווייטער", en: "Our second" },
      dates: { yi: 'געבוירן ט"ו כסלו תשפ"ז / 24 נאוועמבער 2026', en: "Born 15 Kislev 5787 / November 24, 2026" },
      towns: { yi: "מאנסי, ניו יארק", en: "Monsey, NY" },
      namesake: {
        yi: `הייסט נאך זיין עלטער-זיידן ר' שלמה זאב ברייער ז"ל`,
        en: 'Named after his great-grandfather Reb Shlomo Zev Breier z"l'
      },
      story: {
        yi: `שלמה זאב הייסט נאך זיין עלטער-זיידן ר' שלמה זאב ברייער ז"ל פון אונגארן, מאנטרעאל און בארא פארק.`,
        en: 'Shloma Zev is named after his great-grandfather Reb Shlomo Zev Breier z"l, of Hungary, Montreal, and Boro Park.'
      }
    },
    // Generation 1: Parents
    {
      id: "shia-yides",
      branch: "shared",
      gen: 1,
      name: { yi: "יושע און יהודית האללענדער", en: "Shia & Yides Hollender" },
      role: { yi: "טאטע און מאמע", en: "Parents (Hollender & Eisdorfer)" },
      towns: { yi: "מאנסי, ניו יארק", en: "Monsey, NY" },
      story: {
        yi: "דא קומען צוזאמען אלע פיר גאלדענע צווייגן: האללענדער-פריעדמאן-לאקס, זאפיר-איימער, אייזדארפער-וועבער, און ברייער-וואלדמאן. און וואס איז אזוי וואונדערליך: יושע און יהודית טרעפן זיך צוריק ביים בוטשאטשער רב! יהודית הייסט נאך איר עלטער-באבע יהודית וואלדמאן ע\"ה (1912-1991).",
        en: "Here all four branches come together. And amazingly, both Shia's and Yides's trees meet back at R' Yisrael Dov Laks and the Buczacz Rav! Yides is named after her maternal great-grandmother Yides Waldman (1912-1991)."
      }
    },
    // Generation 2: Grandparents
    {
      id: "matisyahu-hollender",
      branch: "hollender",
      gen: 2,
      name: { yi: "ר' מתתיהו דוב האללענדער", en: "R' Matisyahu Dov Hollender" },
      role: { yi: "זיידע (יושע'ס טאטע)", en: "Grandfather (Shia's father)" },
      towns: { yi: "וויליאמסבורג, ניו יארק", en: "Williamsburg, NY" },
      namesake: {
        yi: "גערופן נאך זיין באבע שרה האללענדער'ס ברודער הי\"ד וואס איז אומגעקומען אינעם קריג",
        en: "Named after his paternal grandmother Sarah Hollender's brother, who was killed in the Holocaust הי\"ד"
      },
      story: {
        yi: "פירט ווייטער די מסורה פון ראחאוו, פריעדמאן און לאקס.",
        en: "He carries on the Rahov Hollender, Friedman, and Laks family."
      }
    },
    {
      id: "chana-faiga-hollender",
      branch: "zafir",
      gen: 2,
      name: { yi: "חנה פייגא האללענדער (זאפיר)", en: "Chana Faiga Hollender (Zafir)" },
      role: { yi: "באבע (יושע'ס מאמע)", en: "Grandmother (Shia's mother)" },
      towns: { yi: "וויליאמסבורג, ניו יארק", en: "Williamsburg, NY" },
      namesake: {
        yi: "הייסט נאך איר עלטער-באבע חנה פייגא (מאמע פון באבא חיה שרה זאפיר)",
        en: "Named after her great-grandmother Chana Feiga (mother of Baba Chaya Sarah Zafir)"
      }
    },
    {
      id: "moshe-dov-eisdorfer",
      branch: "eisdorfer",
      gen: 2,
      name: { yi: "ר' משה דוב אייזדארפער", en: "R' Moshe Dov Eisdorfer" },
      role: { yi: "זיידע (יהודית'ס טאטע)", en: "Grandfather (Yides's father)" },
      towns: { yi: "מאנסי, ניו יארק", en: "Monsey, NY" },
      namesake: {
        yi: "הייסט דוב נאך זיין זיידן ר' דוב אייזדארפער הי\"ד, און דעם צוגעלייגטן נאמען משה נאכן ישמח משה",
        en: "Named Dov after his grandfather R' Dov Eisdorfer הי\"ד, with the added name Moshe after the Yismach Moshe"
      },
      story: {
        yi: `זיין יוחס גייט צוריק צו פאפא, אונגוואר און חוסט, און צום רמ"א, מהר"ל, ש"ך און רש"י. ער האט מנדב געווען אין איהעל די הרחבה פונעם אהל הגג איבערן ציון פונעם ישמח משה, און דאס אויפשטעלן פון א פלאץ צו צינדן ליכט לעבן קבר פון זיין עלטער זיידן ר' פנחס סאמאטארער זצ"ל, לעילוי נשמתו.`,
        en: `His lineage goes back to Pupa, Ungv\xE1r, and Chust, and to the Rema, Maharal, Shach, and Rashi. He donated the expansion of the roof of the Yismach Moshe's ohel and the candle-lighting area in Ujhely, l'ilui nishmas his ancestor R' Pinchas Samatarer zt\"l.`
      }
    },
    {
      id: "esther-perl-eisdorfer",
      branch: "breuer",
      gen: 2,
      name: { yi: "אסתר פערל אייזדארפער (ברייער)", en: "Esther Perl Eisdorfer (Breier)" },
      role: { yi: "באבע (יהודית'ס מאמע)", en: "Grandmother (Yides's mother)" },
      towns: { yi: "מאנסי, ניו יארק", en: "Monsey, NY" }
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
        "yi": "זיידע ר' יעקב זלמן הייסט נאך זיין אייגענעם זיידן ר' יעקב זלמן פריעד פון ראחאוו!",
        "en": "Zeide R' Yaakov Zalman is named after his own grandfather R' Yaakov Zalman Fried of Rahov!"
      },
      "siblings": [
        {
          "yi": "ישראל משה ז\"ל",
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
        "yi": "האט אויפגעשטעלט א שיינע משפחה אין וויליאמסבורג.",
        "en": "Raised a warm family in Williamsburg."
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
        "yi": "עלטער-באבע (ווייס)",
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
          "yi": "פייגא בערגער",
          "en": "Faigy Berger"
        }
      ],
      "namesake": {
        "yi": "הייסט נאך איר באבע פרומעט גוטמאן, די מאמע פון איר מאמע בריינדל לאה",
        "en": "Named after her maternal grandmother Frimet Guttman, her mother Breindel Leah's mother"
      }
    },
    {
      "id": "mordechai-hersh-weiss",
      siblingsTitle: { yi: "שוועסטער פון ר' מרדכי צבי (הערש) ווייס", en: "Sisters of R' Mordechai Tzvi (Hersh) Weiss" },
      siblings: [{"yi": "אילאנקא ליבע פריעדמאן (ווייס) הי\"ד", "en": "Ilonka Libe Friedmann (Weisz) הי\"ד"}],
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל און בריינדל לאה ווייס (גוטמאן) ע\"ה",
        "en": "R' Mordechai Tzvi (Hersh) HaKohen Weiss z\"l & Breindel (Brandel) Leah Weiss (Guttman) a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע (ווייס)",
        "en": "2x Great-grandparents (Weiss)"
      },
      "dates": {
        "yi": "ר' מרדכי צבי: געבוירן ח' ניסן תר\"ע (17 אפריל 1910), נפטר י\"א תשרי תשנ\"ו (5 אקטאבער 1995), 85 יאר אלט · בריינדל לאה (גוטמאן, סערענא): געבוירן 1917 (לויט Geni), נפטר י\"א סיון תשנ\"ח (5 יוני 1998)",
        "en": "R' Mordechai Tzvi: born Apr 17, 1910 (8 Nisan 5670), niftar 11 Tishrei 5756 (Oct 5, 1995), age 85 · Breindel Leah (Guttman, civil name Serena): born 1917 (per Geni), niftar 11 Sivan 5758 (June 5, 1998)"
      },
      "yahrzeit": {
        "yi": "ר' מרדכי צבי: י\"א תשרי · בריינדל לאה: י\"א סיון",
        "en": "R' Mordechai Tzvi: 11 Tishrei · Breindel Leah: 11 Sivan"
      },
      "towns": {
        "yi": "סאטמאר, וויליאמסבורג (119 ראטלעדזש סט.), קרית יואל (ר' מרדכי צבי: ב 12 - 41 · בריינדל לאה: א 30 - 40)",
        "en": "Satmar, Williamsburg (119 Rutledge St.), Kiryas Yoel (R' Mordechai Tzvi: ב 12 - 41 · Breindel Leah: א 30 - 40)"
      },
      "story": {
        "yi": "ר' מרדכי צבי (הערש) הכהן ווייס, מיטן ציווילן נאמען Maximilian Weisz, זון פון ר' יוסף חיים הכהן ווייס און פייגא (האניג) ווייס, און אייניקל פון ר' אלכסנדר אריה הכהן האניג און איידא איידל האניג, איז געבוירן אין סאטמאר דעם 17טן אפריל 1910. ער איז געווען דער איינציגסטער זון, און ער האט געהאט זעקס שוועסטער, וואס אלע זענען אומגעקומען הי\"ד אין אוישוויץ. ער איז געווען א תלמיד פון דעם בעל קרן לדוד זצ\"ל, אב\"ד סאטמאר, און פון דעם בעל שם אליעזר זי\"ע, און ער איז אויך געווען פון די מבאי ביתו פון רבי אהרן ראטה בעל שומר אמונים זצ\"ל. נאך דער מלחמה איז ער געבליבן אין סאטמאר, וואו ער האט געדינט אלס מלמד פאר אידישע קינדער אונטער דער שווערער קאמוניסטישער רעגירונג. צוליב זיין מסירת נפש פאר אידישקייט האבן די קאמוניסטן אים אריינגעזעצט אין תפיסה אויף א יאר צייט, און געשלאגן מיט אכזריות ווייל ער האט בשום אופן נישט געוואלט אויסזאגן די נעמען פון אנדערע אידן. ער איז געווען נאענט צום סקולענער רבי'ן זצ\"ל אין מעשים פון הצלת ישראל. דעם 24סטן אפריל 1962 (תשכ\"ב) האט ער באקומען זיין רומענישן רייזע-דאקומענט דורך בעלגיע און ארויסגעקומען אויף דער פרייער וועלט. דער הספד אין דער אידישער צייטונג שרייבט אז אין תשכ\"ג איז ער בחסדי ד' ארויסגעקומען אויף דער פרייער וועלט, געקומען קיין ניו יארק, און זיך באזעצט אין וויליאמסבורג. מיט זיין ווייב בריינדל לאה (גוטמאן) האט ער זיך באזעצט אויף 119 ראטלעדזש סטריט אין וויליאמסבורג, געווארן א מלמד אין דער וויזניצער תלמוד תורה, געלערנט ביי שיעורים אינדערפרי און אויפדערנאכט אין סאטמארער בית המדרש, און געזאמלט פושקעס פאר מוסדות יטב לב אין ארץ ישראל. אונטן אויף זיין מצבה איז דא א הזכרה פאר משפחה וואס איז אומגעקומען הי\"ד. זייער טאכטער פרומעט הייסט נאך איר באבע פרומעט גוטמאן. אויף יד ושם און אויף דער סאטמארער מארטירער ליסטע ווערט אילאנקא ליבע פריעדמאן (ווייס), 28 יאר אלט, פון בערקו לעבן סאטמאר, די ווייב פון זלמן יחזקאל פריעדמאן, וואס איז אומגעקומען אין אוישוויץ אין מאי 1944 צוזאמען מיט אירע פיר קליינע קינדער אגי, יענעווקע, זשוזשיקא, און יאזשיקא, פארשריבן אלס א טאכטער פון יוסף חיים ווייס. מסתמא איז זי געווען איינע פון די זעקס שוועסטער וואס זענען אומגעקומען הי\"ד אין אוישוויץ.",
        "en": "R' Mordechai Tzvi (Hersh) HaKohen Weiss, civil name Maximilian Weisz, son of R' Yosef Chaim HaKohen Weiss and Faiga (Honig) Weiss, and grandson of R' Alexander Aryeh Honig HaCohen and Ida Idel Honig, was born in Satmar on April 17, 1910. He was the only son, and he had six sisters, all of whom perished הי\"ד in Auschwitz. He was a talmid of the Keren L'Dovid zt\"l, the av beis din of Satmar, and of the Shem Eliezer zy\"a, and he was also a frequent visitor in the home of Rav Aharon Roth, author of Shomer Emunim zt\"l. After the war he remained in Satmar, teaching young Jewish children as a melamed under Romania's harsh Communist regime. For his work keeping Yiddishkeit alive, the authorities imprisoned him for a year and beat him mercilessly when he refused to give up the names of other Jews. He was close to the Skulener Rebbe zt\"l, who esteemed him deeply for his efforts in hatzalas Yisrael. On April 24, 1962 (5722), he obtained his Romanian travel certificate via Belgium and reached the free world. The Yiddish newspaper obituary writes that in 5723 (תשכ\"ג) he came out to the free world, came to New York, and settled in Williamsburg. Settling with his wife Breindel Leah (Guttman) at 119 Rutledge St. in Williamsburg, he taught at the Vizhnitzer Talmud Torah, attended daily shiurim morning and evening in the Satmar Beis Medrash, and collected pushkes for Mosdos Yitav Lev in Eretz Yisrael. The base of his matzeiva carries a memorial for family members who were killed הי\"ד. Their daughter Frimet is named after her grandmother Frimet Guttman. Yad Vashem and the Satu Mare Martyrs List record Ilonka Libe Friedmann (Weisz), age 28, of Bercu near Satu Mare, married to Zoltan Jehezkel Friedmann, who was murdered at Auschwitz in May 1944 together with her four young children Agi, Jenoke, Zsuzsika, and Jozsika, as a daughter of Jozsef Haym Weisz. She was likely one of the six sisters who perished הי\"ד in Auschwitz."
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
        { "yi": "העניא (קליין) ע\"ה", "en": "Henya (Klein) a\"h" },
        { "yi": "חנה (צייגער)", "en": "Chana (Tzeiger)" },
        { "yi": "רוחי (גלאזער)", "en": "Ruchy (Glazer)" },
        { "yi": "אליעזר וואלף", "en": "Eliezer Volf" },
        { "yi": "יענקל", "en": "Yankel" }
      ],
      "story": {
        "yi": "זיין ווייב חיה רבקה (איימער) איז פון בני ברק.",
        "en": "His wife Chaya Rivkah (Eimer) is from Bnei Brak."
      }
    },
    {
      "id": "rivkah-zafir",
      "branch": "zafir",
      "gen": 3,
      "name": {
        "yi": "חיה רבקה זאפיר (איימער)",
        "en": "Chaya Rivkah Zafir (Eimer)"
      },
      "role": {
        "yi": "עלטער-באבע (איימער)",
        "en": "Great-grandmother (Eimer)"
      },
      "towns": {
        "yi": "בני ברק, וויליאמסבורג, ניו יארק",
        "en": "Bnei Brak, Williamsburg, NY"
      },
      "siblings": [
        { "yi": "אברהם הערש (בארא פארק)", "en": "Avrum Hersh (Boro Park)" },
        { "yi": "בערל (ארץ ישראל, צווילינג מיט פייגא)", "en": "Berel (Israel, twin with Faigy)" },
        { "yi": "פייגא (מיללער, צווילינג מיט בערל)", "en": "Faigy (Miller, twin with Berel)" },
        { "yi": "מרדכי (ארץ ישראל)", "en": "Mordechai (Israel)" }
      ]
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
        "yi": "דעברעצין (32a Simonffy utca), ניו יארק",
        "en": "Debrecen (32a Simonffy utca), New York"
      },
      "namesake": {
        "yi": "אונזער אברהם יצחק הייסט נאך אים!",
        "en": "Our Avrum Yitzchok is named after him!"
      },
      "siblings": [
        { "yi": "רבקה (פערלשטיין)", "en": "Rivka (Perlstein)", "open": "aye-sib-rivka" },
        { "yi": "אלישבע (קורץ)", "en": "Shavy (Kurtz)", "open": "aye-sib-elisheva" },
        { "yi": "לאה (שענפעלד)", "en": "Leah (Schonfeld)", "open": "aye-sib-leah" }
      ],
      "story": {
        "yi": "געבוירן גלייך נאך דער מלחמה (ציווילער נאמען: טיבאר).",
        "en": "Born right after WWII; his civil name was Tibor."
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
        "yi": "עלטער-באבע (וועבער)",
        "en": "Great-grandmother (Weber)"
      },
      "dates": {
        "yi": "געבוירן תש\"ז (1947) אין אנטווערפן, בעלגיע · חתונה תשכ\"ה (1965) אין ברוקלין",
        "en": "Born 1947 in Antwerp, Belgium · married 1965 in Brooklyn"
      },
      "towns": {
        "yi": "אנטווערפן, בעלגיע, ברוקלין, ניו יארק",
        "en": "Antwerp, Belgium, Brooklyn, NY"
      },
      "namesake": {
        "yi": "הייסט נאך איר באבע יכט מאן הי\"ד, די ווייב פון ר' יחזקאל משולם טעללער",
        "en": "Named after her grandmother Yachet Mann הי\"ד, the wife of R' Yechezkel Meshulam Teller"
      },
      "siblings": [
        { "yi": "ישראל וועבער ז\"ל", "en": "Yisrael Weber z\"l", "open": "yw-sib-yisrael" },
        { "yi": "גענענדל (אלטמאן) ע\"ה", "en": "Genendel (Altman) a\"h", "open": "yw-sib-genendel" },
        { "yi": "יחזקאל משולם וועבער", "en": "Yechezkel Meshulam Weber", "open": "yw-sib-yechezkel" }
      ],
      "story": {
        "yi": "אירע עלטערן, די וועבערס, זענען געווען מבוני קהילת פאפא, מיט א יחוס צום רמ\"א, מהר\"ל, ש\"ך און רש\"י. איר יינגסטער ברודער יחזקאל משולם וועבער האט חתונה געהאט מיט מירי (מרים) וואלדמאן, א טאפעלע משפחה פארבינדונג וואס ווערט דערציילט אויפן מעשיות טאב.",
        "en": "Her parents, the Webers, were early builders of Pupa, with lineage to the Rema, Maharal, Shach, and Rashi. Her youngest brother Yechezkel Meshulam Weber is married to Miry (Miriam) Waldman, a double family connection told on the Stories tab."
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
        "yi": "ארום תרפ\"ח (1928) אונגארן, נפ' ח' חשון תשפ\"ב (14 אקטאבער 2021), באערדיגט קרית יואל",
        "en": "~1928 Hungary, d. 8 Cheshvan 5782 (Oct 14, 2021, buried Kiryas Yoel)"
      },
      "yahrzeit": {
        "yi": "ח' חשון",
        "en": "8 Cheshvan"
      },
      "towns": {
        "yi": "אונגארן, מאנטרעאל, בארא פארק, קרית יואל",
        "en": "Hungary, Montreal, Boro Park, Kiryas Yoel"
      },
      "namesake": {
        "yi": "אונזער שלמה זאב טראגט זיין נאמען!",
        "en": "Our Shloma Zev carries his name!"
      },
      "siblings": [
        { "yi": "אסתר (גאטליעב)", "en": "Esther (Gottlieb)" },
        { "yi": "ר' חיים יוסף ברייער ז\"ל (מאנטרעאל)", "en": "R' Chaim Yosef Breier z\"l (Montreal)" },
        { "yi": "ר' יעקב ברייער (וויליאמסבורג)", "en": "R' Yaakov Breier (Williamsburg)" },
        { "yi": "ר' אברהם ברייער ז\"ל", "en": "R' Avraham Breier z\"l" },
        { "yi": "הענטשי (העכט)", "en": "Hentshy (Hecht)" }
      ],
      "story": {
        "yi": "אלס בחור איז ער ארויס פון אונגארן אויף דער לעצטער שיף פאר די מלחמה, מיט די ברכה פונעם סאטמארן רבי'ן. דאס רוב פון זיין לעבן האט ער געוואוינט אין מאנטרעאל (וואו זיין ברודער ר' חיים יוסף האט אויך געוואוינט), וואו ער איז געווען באקאנט אלס א גרויסער מתמיד און א איד מיט יראת שמים און חסידות. ארום 15 יאר פאר זיין פטירה האט ער זיך אריבערגעצויגן קיין בארא פארק, וואו ער האט פארברענגט זיינע טעג אין לערנען, געזאגט שיעורים אינעם סאטמארן בית המדרש און געדאווענט אינעם וואלקאנער בית המדרש אויף 57סטע גאס. נפטר געווארן צו 93 יאר. ער איז געווען דער דריטער פון זעקס קינדער. זיין עלטסטע שוועסטער אסתר האט חתונה געהאט מיט בן ציון גאטליעב, א זון פון א סטראפקאווער רב, וואס איז געווען א חזן. נאך איר איז געקומען זיין ברודער ר' חיים יוסף ברייער ז\"ל פון מאנטרעאל, דערנאך ר' שלמה זאב אליין, דערנאך זיין ברודער ר' יעקב ברייער, וואס האט געוואוינט אין וויליאמסבורג און איז געווען אן איידעם ביי זילבער. דערנאך זיין ברודער ר' אברהם ברייער ז\"ל, אן איידעם ביי ר' יעקב קליין פון קראסנא, און די יינגסטע איז געווען זיין שוועסטער הענטשי, וואס האט חתונה געהאט מיט העכט.",
        "en": "As a bachur he left Hungary on the last boat before the war, with the Satmar Rebbe's bracha. He lived most of his life in Montreal (alongside his brother R' Chaim Yosef), where he was known for his hasmada in learning and for his yiras Shamayim and chassidus. About 15 years before his petirah he moved to Boro Park, where he spent his days learning, gave shiurim in the Satmar Beis Medrash, and davened at the Volkoner Beis Medrash on 57th Street. He was niftar at 93. He was the third of six children. His oldest sister Esther married Bentzion Gottlieb, the son of a Stropkover Rav, who was a chazzan. After her came his brother R' Chaim Yosef Breier z\"l of Montreal, then R' Shlomo Zev himself, then his brother R' Yaakov Breier, who lived in Williamsburg and was a son-in-law of Silber. Then came his brother R' Avraham Breier z\"l, a son-in-law of R' Yaakov Klein of Krasna, and the youngest was his sister Hentshy, who married Hecht."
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
        "yi": "עלטער-באבע (וואלדמאן)",
        "en": "Great-grandmother (Waldman)"
      },
      "towns": {
        "yi": "מאנטרעאל, בארא פארק",
        "en": "Montreal, Boro Park"
      },
      "siblings": [
        {
          "yi": "ר' שמחה וואלדמאן ז\"ל",
          "en": "R' Simcha Waldman z\"l"
        },
        {
          "yi": "ישראל מאיר וואלדמאן (לעיקוואוד)",
          "en": "Yisrael Meir Waldman (Lakewood)"
        }
      ],
      "story": {
        "yi": "איר ברודער ר' שמחה וואלדמאן ז\"ל איז נפטר געווארן ט' ניסן תשע\"ו (אפריל 2016) און ליגט אין קרית יואל. איר יינגערער ברודער ישראל מאיר וואלדמאן וואוינט אין לעיקוואוד. די עלטסטע טאכטער פון איר עלטסטן ברודער ר' שמחה וואלדמאן ז\"ל האט חתונה געהאט מיט יחזקאל משולם וועבער, א טאפעלע משפחה פארבינדונג וואס ווערט דערציילט אויפן מעשיות טאב.",
        "en": "Her brother R' Simcha Waldman z\"l was niftar 9 Nissan 5776 (April 2016) and is buried in Kiryas Yoel. Her younger brother Yisrael Meir Waldman lives in Lakewood. The oldest daughter of her oldest brother R' Simcha Waldman z\"l married Yechezkel Meshulam Weber, a double family connection told on the Stories tab."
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
        "yi": "ר' חיים: געבוירן ב' טבת תרע\"ד (31 דעצעמבער 1913) · יהודית (דייטש): געבוירן ב' ניסן תרע\"ב (20 מערץ 1912), נפ' כ\"ט אב תשנ\"א (9 אויגוסט 1991) · חתונה: ארום 1938",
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
          "yi": "מרדכי וואלדמאן (געבוירן 1910)",
          "en": "Mordche Waldman (b. 1910)"
        }
      ],
      "story": {
        "yi": "זיי זענען אויך געווען די עלטערן פון ר' שמחה וואלדמאן ז\"ל און פון ישראל מאיר וואלדמאן. זייער אור-אייניקל יהודית האללענדער הייסט נאך יהודית וואלדמאן. אירע עלטערן: יעקב (יאקאב) דייטש איז געבוירן געווארן י\"ז אב תרמ\"ה (29 יולי 1885) אין סיגעט, און איז געווען א בעל מלאכה. ער האט חתונה געהאט מיט מינדל (באש) דעם 16טן יוני 1910 אין סיגעט, און איז נפטר געווארן כ\"ז אייר תש\"ד (20 מאי 1944) אין סיגעט. מינדל (באש) איז געבוירן געווארן י\"ז אייר תרנ\"א (25 מאי 1891) אין סיגעט, און איז נפטר געווארן אין סיגעט.",
        "en": "They were also the parents of R' Simcha Waldman z\"l and of Yisrael Meir Waldman. Their great-granddaughter Yides Hollender is named after Yides Waldman. Her parents: Yakov (Jakob) Deutsch was born July 29, 1885 in Sighet, and was a tradesman. He married Mindel (Basch) on June 16, 1910 in Sighet, and passed away May 20, 1944 in Sighet. Mindel (Basch) was born May 25, 1891 in Sighet, and passed away in Sighet."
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
        "yi": "ר' זלמן לייב: תרמ\"ח-תש\"ד (1888-1944) · חיה פערל (גרינבוים): געבוירן כ\"ה תשרי תרמ\"ג (8 אקטאבער 1882), נפ' תש\"ד (1944)",
        "en": "R' Zalmen Leib: 1888-1944 · Chaya Perel (Greenbaum): 1882-1944"
      },
      "towns": {
        "yi": "ר' זלמן לייב: ביסטריץ, רומעניע (געבורט) · חיה פערל: האדנאנאש, אונגארן (געבורט)",
        "en": "R' Zalmen Leib: Bistritz (Bistrița), Romania (birth) · Chaya Perel: Hajdúnánás, Hungary (birth)"
      },
      "story": {
        "yi": "עלטערן פון ר' חיים וואלדמאן (געבוירן 1913 אין מיהאפאלווא, רומעניע) און פון זיין ברודער מרדכי וואלדמאן (געבוירן 1910). ר' זלמן לייב וואלדמאן איז געווען א סוחר. ביידע זענען אומגעקומען על קידוש השם אין אוישוויץ אין 1944. ר' זלמן לייב איז איבערגעגעבן געווארן צו יד ושם דורך זיין שוואגער ברוך גרינבוים.",
        "en": "Parents of R' Chaim Waldman (born 1913 in Mihafolvo, Romania) and of his brother Mordche Waldman (born 1910). R' Zalmen Leib Waldman was a merchant. Chaya Perel (Greenbaum) was born on October 8, 1882. Both were murdered in Auschwitz in 1944. R' Zalmen Leib was reported to Yad Vashem by his brother-in-law Baruch Grinbaum."
      }
    },
    {
      "id": "yosef-greenbaum",
      "branch": "breuer",
      "name": {
        "yi": "ר' יוסף ז\"ל און ראזא פרומעט רחל (בראון) גרינבוים ע\"ה",
        "en": "R' Yosef z\"l & Roza Frimet Rachel (Braun) Greenbaum a\"h"
      },
      "role": {
        "yi": "עלטערן פון חיה פערל (גרינבוים) וואלדמאן הי\"ד",
        "en": "Parents of Chaya Perel (Greenbaum) Waldman הי\"ד"
      },
      "dates": {
        "yi": "ר' יוסף: געבוירן י\"א תשרי תרט\"ו (3 אקטאבער 1854), נפ' כ\"ה תמוז תרע\"ה (7 יולי 1915) · ראזא פרומעט רחל (בראון): געבוירן י\"ח אייר תרי\"ג (26 מאי 1853)",
        "en": "R' Yosef: b. Oct 3, 1854, d. Jul 7, 1915 · Roza Frimet Rachel (Braun): b. May 26, 1853"
      },
      "yahrzeit": {
        "yi": "ר' יוסף: כ\"ה תמוז",
        "en": "R' Yosef: 25 Tammuz"
      },
      "towns": {
        "yi": "ר' יוסף: האדנאנאש, אונגארן (געבורט און קבורה) · ראזא פרומעט רחל (בראון): נירמיהאלדי, אונגארן (געבורט)",
        "en": "R' Yosef: Hajdúnánás, Hungary (birth and burial) · Roza Frimet Rachel (Braun): Nyírmihálydi, Hungary (birth)"
      },
      "story": {
        "yi": "עלטערן פון חיה פערל (גרינבוים) וואלדמאן הי\"ד, וואס איז געבוירן געווארן דעם 8טן אקטאבער 1882 אין האדנאנאש, אונגארן. ר' יוסף (יאזשעף) גרינבוים איז געווען א רב אין האדנאנאש, און האט מחבר געווען דעם ספר הכרמל.",
        "en": "Parents of Chaya Perel (Greenbaum) Waldman הי\"ד, who was born October 8, 1882 in Hajdúnánás, Hungary. R' Yosef (József) Greenbaum was a rabbi in Hajdúnánás and wrote the sefer HaCarmel (הכרמל)."
      }
    },
    {
      "id": "mordechai-grunbaum",
      "branch": "breuer",
      "name": {
        "yi": "מרדכי (מארצעל) ז\"ל און פערל (פריעדלענדער) גרינבוים ע\"ה",
        "en": "Mordechai (Marczell) z\"l & Perel (Friedlander) Grünbaum a\"h"
      },
      "role": {
        "yi": "עלטערן פון ר' יוסף גרינבוים",
        "en": "Parents of R' Yosef Greenbaum"
      },
      "dates": {
        "yi": "מרדכי: געבוירן תקפ\"ד (1824), נפ' ט\"ז תשרי תר\"ע (1 אקטאבער 1909) · פערל (פריעדלענדער): געבוירן תקצ\"ו (1836)",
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
        "yi": "זייער זון ר' יוסף גרינבוים איז געווען דער רב פון האדנאנאש און מחבר פון ספר הכרמל. פערל איז אויך פארשריבן אלס דזשארדזשי, און איר פאמיליע נאמען אלס פארקאש-פריעדלענדער.",
        "en": "Their son R' Yosef Greenbaum was the rabbi of Hajdúnánás and author of the sefer HaCarmel. Perel was also recorded as Györgyi, and her family name as Farkas-Friedlander."
      }
    },
    // Generation 4: 2x Great-Grandparents
    {
      "id": "getzil-sarah-hollender",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "ר' אליקים צבי (געציל) ז\"ל און שרה (פריעדמאן) האללענדער ע\"ה",
        "en": "R' Elyakim Tzvi (Getzil) z\"l & Sarah (Friedman) Hollender a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און עלטער-עלטער-באבע",
        "en": "2x Great-grandparents (Hollender / Friedman)"
      },
      "dates": {
        "yi": "ר' געציל: ארום תרפ\"ח (~1928), נפ' כ\"א כסלו תשנ\"ז (1997) · שרה: געבוירן י\"ד שבט תרפ\"ט (25 יאנואר 1929), נפ' כ\"ו ניסן תשע\"ה (15 אפריל 2015)",
        "en": "R' Getzil: ~1928, d. 21 Kislev 5757 (1997) · Sarah: b. Jan 25, 1929, d. 26 Nissan 5775 (Apr 15, 2015)"
      },
      "yahrzeit": {
        "yi": "ר' געציל: כ\"א כסלו · שרה: כ\"ו ניסן",
        "en": "R' Getzil: 21 Kislev · Sarah: 26 Nissan"
      },
      "towns": {
        "yi": "ראחאוו (מאראמאראש), קרית יואל (#1732, #1211)",
        "en": "Rahov (Maramures), Kiryas Yoel (#1732, #1211)"
      },
      "story": {
        "yi": "ר' אליקים צבי (געציל) האללענדער פון ראחאוו און שרה (פריעדמאן). זיין מצבה אין קרית יואל (#1732) האט אנטפלעקט אונזער האללענדער-שטעטל ראחאוו, און דורך באבע שרה (#1211) קומט די האללענדער-משפחה צו ר' אברהם דוד לאקס הי\"ד און דעם בוטשאטשער רב! זייער אייניקל ר' מתתיהו דוב האללענדער הייסט נאך באבע שרה'ס ברודער הי\"ד וואס איז אומגעקומען אינעם קריג. זייער אור-אייניקל שרה האללענדער, טאכטער פון ר' מתתיהו דוב, הייסט נאך באבע שרה.",
        "en": "R' Elyakim Tzvi (Getzil) Hollender of Rahov and Sarah (Friedman). His Kiryas Yoel matzeiva (#1732) revealed the Hollender hometown of Rahov, and through Bubby Sarah (#1211) the Hollender family traces back to R' Avraham David Laks Hy\"d and the Buczacz Rav! Their grandson R' Matisyahu Dov Hollender is named after Bubby Sarah's brother, who was killed in the Holocaust הי\"ד. Their great-granddaughter Sarah Hollender, daughter of R' Matisyahu Dov, is named after Bubby Sarah."
      }
    },
    {
      "id": "getzil-hollender",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "ר' אליקים צבי (געציל) האללענדער ז\"ל",
        "en": "R' Elyakim Tzvi (Getzil) Hollender z\"l"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע (ראחאוו)",
        "en": "2x Great-grandfather (from Rahov)"
      },
      "dates": {
        "yi": "געבוירן ארום תרפ\"ח (~1928), נפ' כ\"א כסלו תשנ\"ז (1997)",
        "en": "b. ~1928, d. 21 Kislev 5757 (1997)"
      },
      "yahrzeit": {
        "yi": "כ\"א כסלו",
        "en": "21 Kislev"
      },
      "towns": {
        "yi": "ראחאוו (מאראמאראש), קרית יואל (#1732)",
        "en": "Rahov (Maramureș), Kiryas Yoel (#1732)"
      },
      "namesake": {
        "yi": "זיין אור-אייניקל אליקים צבי (הערשי) האללענדער הייסט נאך אים",
        "en": "His great-grandson Elyakim Tzvi (Hershy) Hollender is named after him"
      },
      "story": {
        "yi": "די מצבה אין קרית יואל (#1732) האט אנטפלעקט אונזער האללענדער-שטעטל ראחאוו און צוויי פריערדיגע דורות ביז ר' יעקב זלמן פריעד!",
        "en": "His Kiryas Yoel matzeiva (#1732) showed us the Hollender hometown of Rahov and two earlier generations back to R' Yaakov Zalman Fried!"
      }
    },
    {
      "id": "sarah-hollender",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "שרה האללענדער (פריעדמאן) ע\"ה",
        "en": "Sarah Hollender (Friedman) a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-באבע",
        "en": "2x Great-grandmother"
      },
      "dates": {
        "yi": "געבוירן י\"ד שבט תרפ\"ט (25 יאנואר 1929), נפ' כ\"ו ניסן תשע\"ה (15 אפריל 2015)",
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
        "yi": "איר טאטע ר' מרדכי פריעדמאן איז געווען א שוחט. דורך איר קומט די האללענדער-משפחה צו ר' אברהם דוד לאקס הי\"ד און דעם בוטשאטשער רב! איר אייניקל ר' מתתיהו דוב האללענדער הייסט נאך איר ברודער הי\"ד וואס איז אומגעקומען אינעם קריג.",
        "en": "Her father R' Mordechai Friedman was a shochet. Through her, the Hollender family goes back to R' Avraham David Laks הי\"ד and the Buczacz Rav! Her grandson R' Matisyahu Dov Hollender is named after her brother, who was killed in the Holocaust הי\"ד."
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
        "yi": "ר' חיים ז\"ל און באבא חיה שרה (גראס) זאפיר ע\"ה",
        "en": "R' Chaim z\"l & Baba Chaya Sarah (Gross) Zafir a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע",
        "en": "2x Great-grandparents (Zafir)"
      },
      "dates": {
        "yi": "ר' חיים: געבוירן ט\"ו אלול תרע\"ד (6 סעפטעמבער 1914), נפ' כ\"א סיון תשס\"ד (10 יוני 2004, 90) · חיה שרה: געבוירן כ\"ו אב תרפ\"ב (20 אויגוסט 1922), נפ' כ\"ח כסלו תשס\"ב (13 דעצעמבער 2001, 80)",
        "en": "R' Chaim: b. Sep 6, 1914, d. 21 Sivan 5764 (Jun 10, 2004, age 90) · Chaya Sarah: b. Aug 20, 1922, d. 28 Kislev 5762 (Dec 13, 2001, age 80)"
      },
      "yahrzeit": {
        "yi": "ר' חיים: כ\"א סיון · חיה שרה: כ\"ח כסלו",
        "en": "R' Chaim: 21 Sivan · Chaya Sarah: 28 Kislev"
      },
      "towns": {
        "yi": "רומעניע (געבורט), בני ברק, ברוקלין, סאטמאר בית החיים, קרית יואל (#184, #784)",
        "en": "Romania (birth), Bnei Brak, Brooklyn, Satmar Cemetery, Kiryas Yoel (#184, #784)"
      },
      "story": {
        "yi": "ר' חיים האט פארלוירן זיין ערשטע משפחה אין חורבן אייראפע און מיט גבורה איבערגעבויט מיט באבא חיה שרה. א באליבטער בדחן און זינגער, דערמאנט אין 'שערים' (1958) אין בני ברק!",
        "en": "R' Chaim lost his first family in the Holocaust and courageously rebuilt with survivor Baba Chaya Sarah. A beloved badchan & wedding singer cited in the 1958 She'arim newspaper in Bnei Brak!"
      },
      "image": {
        "src": "./photos/chaim-zafir.jpg",
        "ratio": "1100/825",
        "alt": {
          "yi": "ר' חיים ז\"ל און באבא חיה שרה (גראס) זאפיר ע\"ה",
          "en": "R' Chaim z\"l & Baba Chaya Sarah (Gross) Zafir a\"h"
        },
        "caption": {
          "yi": "ר' חיים און באבא חיה שרה זאפיר (רעסטארירט בילד)",
          "en": "R' Chaim & Baba Chaya Sarah Zafir (restored portrait)"
        }
      }
    },
    {
      id: "yehoshua-esther-eimer",
      siblingGroups: [
        { title: { yi: "געשוויסטער פון ר' יהושע איימער", en: "Siblings of R' Shia Eimer" }, forParent: "z5a", siblings: [{"yi": "נפתלי (נאנדאר) איימער הי\"ד (געבוירן 1920 אין מאטעסאלקא)", "en": "Naftali (Nandor) Eimer הי\"ד (born 1920 in Mátészalka)"}, {"yi": "צבי", "en": "Tzvi"}] },
        { title: { yi: "געשוויסטער פון אסתר יענטא איימער (שטיינבערגער)", en: "Siblings of Esther Yenta Eimer (Steinberger)" }, forParent: "z5b", siblings: [{"yi": "ישראל משה שטיינבערגער (האט איבערגעלעבט)", "en": "Yisrael Moshe Steinberger (survived)"}, {"yi": "חיים שטיינבערגער הי\"ד (געבוירן 1904, שוחט אין הערנאדסענטאנדראש, ווייב פייגא (קרויס), אומגעקומען 1943 אין אוקריינא)", "en": "Chaim Steinberger הי\"ד (born 1904, shochet in Hernádszentandrás, married Feiga (Krausz), died 1943 in Ukraine)"}, {"yi": "אייזיק לייב שטיינבערגער הי\"ד (געבוירן 1905 אין נירבאטאר, סוחר אין אויפעסט, ווייב אסתר (פריימאן))", "en": "Aizik Leib Steinberger הי\"ד (born 1905 in Nyírbátor, merchant in Újpest, married Ester (Freiman))"}, {"yi": "ליפא שטיינבערגער הי\"ד (געבוירן 1908, בעל הבית פון א דרוקעריי, ווייב מלכה (פרייז))", "en": "Lipa Steinberger הי\"ד (born 1908, print shop owner, married Malka (Preis))"}, {"yi": "פריידא שטיינבערגער הי\"ד (געבוירן 1922, נייטארין)", "en": "Frieda Steinberger הי\"ד (born 1922, seamstress)"}, {"yi": "בן ציון (בענציון) שטיינבערגער הי\"ד (געבוירן 1925, איינבינדער)", "en": "Bencijon (Ben Zion) Steinberger הי\"ד (born 1925, bookbinder)"}] }
      ],
      branch: "zafir",
      gen: 4,
      name: { yi: "ר' יהושע ז\"ל און אסתר יענטא (שטיינבערגער) איימער ע\"ה", en: "R' Shia z\"l & Esther Yenta (Steinberger) Eimer a\"h" },
      role: { yi: "עלטער-עלטער-זיידע און באבע", en: "2x Great-grandparents (Eimer)" },
      dates: { yi: `ר' יהושע: געבוירן 15 אויגוסט 1912 (אונגארן), נפ' י"ז טבת תשנ"ב (24 דעצעמבער 1991) · אסתר יענטא: געבוירן נירבאטאר, אונגארן, נפ' י' ניסן תשמ"א (14 אפריל 1981) · ביידע באערדיגט אין בני ברק`, en: "R' Shia: b. Aug 15, 1912 (Hungary), d. Dec 24, 1991 (17 Tevet 5752), buried Bnei Brak · Esther Yenta: born in Nyírbátor, Hungary, d. Apr 14, 1981 (10 Nissan 5741), buried Bnei Brak" },
      yahrzeit: { yi: "ר' יהושע: י\"ז טבת · אסתר יענטא: י' ניסן", en: "R' Shia: 17 Tevet · Esther Yenta: 10 Nissan" },
      towns: { yi: "אונגארן (אסתר יענטא געבוירן אין נירבאטאר), בני ברק", en: "Hungary (Esther Yenta born in Nyírbátor), Bnei Brak" },
      namesake: {
        "yi": "אסתר יענטא האללענדער, טאכטער פון חנה פייגא, הייסט נאך אסתר יענטא איימער ע\"ה",
        "en": "Esther Yenta Hollender, daughter of Chana Faiga, is named after Esther Yenta Eimer a\"h"
      },
      story: {
        yi: `ר' יהושע'ס עלטערן ר' צבי איימער בן ר' נפתלי (י"ב/י"ג אייר תש"ד) און פייגא (גונצלער) בת ר' יצחק אייזיק (כ"ח אייר תש"ד) מיט 9 קינדער זענען אומגעקומען ע"ק השם. אסתר יענטא'ס עלטערן: ר' אברהם צבי שטיינבערגער בן ר' ישראל משה (ג' סיון) און רבקה (שווארץ) בת ר' זאב דוב הי\"ד.`,
        en: `R' Shia's parents R' Tzvi Eimer ben R' Naftali (12/13 Iyar 5704) & Feiga (Gunczler) bas R' Yitzchak Isaac (28 Iyar 5704) perished in the Holocaust together with 9 of their children. Esther Yenta's parents: R' Avraham Tzvi Steinberger ben R' Yisrael Moshe (3 Sivan) & Rivkah (Schwartz) bas R' Zev Dov הי\"ד.`
      },
      image: {
        src: "./photos/esther-yenta-eimer-portrait.jpg",
        ratio: "864/887",
        alt: { yi: 'מרת אסתר יענטא איימער ע"ה', en: 'Esther Yenta Eimer a"h' },
        caption: { yi: 'מרת אסתר יענטא איימער ע"ה (רעסטארירט פארטרעט)', en: 'Esther Yenta Eimer a"h (restored portrait)' }
      }
    },
    {
      id: "dov-eisdorfer",
      branch: "eisdorfer",
      gen: 4,
      name: { yi: `ר' דוב (בערל) אייזדארפער הי\"ד`, en: `R' Dov (Berl/Bernard) Eisdorfer הי\"ד` },
      role: { yi: "עלטער-עלטער-זיידע", en: "2x Great-grandfather" },
      dates: { yi: "געבוירן ג' אייר תרס\"ז (17 אפריל 1907) אין אונגוואר · נפ' כ' תשרי תשכ\"ג (18 אקטאבער 1962)", en: "Born Apr 17, 1907 (3 Iyar 5667) in Ungvar · 20 Tishrei 5723 (Oct 18, 1962)" },
      yahrzeit: { yi: "כ' תשרי (חול המועד סוכות)", en: "20 Tishrei" },
      towns: { yi: "אונגוואר, דעברעצין, וויליאמסבורג · באערדיגט בית משה בית החיים, וועסט באבילון, ניו יארק (2-18-13 #6)", en: "Ungv\xE1r, Debrecen, Williamsburg · buried Beth Moses Cemetery, West Babylon, NY (2-18-13 #6)" },
      namesake: {
        yi: "זיין אייניקל ר' משה דוב אייזדארפער הייסט דוב נאך אים",
        en: "His grandson R' Moshe Dov Eisdorfer is named Dov after him"
      },
      "siblings": [
        { "yi": "ר' שמואל הי\"ד (1902-1944, אומגעקומען אין אוישוויץ)", "en": "R' Shmuel הי\"ד (1902-1944, killed in Auschwitz)" },
        { "yi": "ר' זלמן לייב הי\"ד (געבוירן 1905)", "en": "R' Zalman Leib הי\"ד (born 1905)" },
        { "yi": "רבקה (דאווידאוויטש) הי\"ד (געבוירן 1906)", "en": "Rivka (Davidovitz) הי\"ד (born 1906)" },
        { "yi": "חנה ליבא (ראטענשטיין) הי\"ד (געבוירן 1912)", "en": "Chana Liba (Rottenstein) הי\"ד (born 1912)" },
        { "yi": "ר' אלעזר (בית וגן, ירושלים) (1916-2000)", "en": "R' Elazar (Bayit Vegan, Jerusalem) (1916-2000)" },
        { "yi": "ר' יחזקאל שרגא (וויליאמסבורג) (1920-2006)", "en": "R' Yechezkel Shraga (Williamsburg) (1920-2006)" },
        { "yi": "מענדל (1924, אוועק אלס פיצל קינד)", "en": "Mendel (1924, died as a baby)" },
        { "yi": "שרה (לאנדא) (וויליאמסבורג) (1925-1998)", "en": "Sarah (Landau) (Williamsburg) (1925-1998)" }
      ],
      story: {
        yi: "אומגעקומען אין וויליאמסבורג בשעת ער האט געטראגן נדבות פאר א ישיבה; ניו יארק'ס מעיאר ראבערט וואגנער האט געשיקט א טעלעגראמע פון ניחום אבלים. לויט די צייטונגען פון 1962 איז ער געווען 55 יאר אלט, געקומען קיין אמעריקע ארום 1948 מיט זיין ווייב און פינף קינדער, און געווען דער קאסירער פון ישיבה יטב לב דסאטמאר; ארום 10,000 אידן האבן אים מלווה געווען צו זיין לוויה. ער האט געהאט אכט געשוויסטער. דריי האבן איבערגעלעבט: ר' אלעזר, וואס האט געוואוינט מיט זיין ווייב בתיה אויף רחוב משולם ראט 4 אין בית וגן, ירושלים, ר' יחזקאל שרגא אין וויליאמסבורג, און זיין שוועסטער שרה לאנדא, ווייב פון אברהם הערש (צבי) לאנדא, דער בעל הבית פון Continental Sprinklers, אין וויליאמסבורג. זיין ברודער ר' שמואל איז אומגעקומען אין אוישוויץ, און אזוי אויך זיין ברודער ר' זלמן לייב, זיין שוועסטער רבקה (דאווידאוויטש) און זיין שוועסטער חנה ליבא (ראטענשטיין). זיין ברודער מענדל איז אוועק אלס פיצל קינד.",
        en: "Murdered in Williamsburg while carrying yeshiva donations; NYC Mayor Robert F. Wagner sent a condolence telegram. 1962 newspaper reports say he was 55, came to America around 1948 with his wife and five children, and served as treasurer of Yeshiva Yetev Lev D’Satmar; about 10,000 mourners attended his funeral. He had eight siblings. Three survived: R' Elazar, who lived with his wife Basya at Rechov Meshulam Rath 4 in Bayit Vegan, Jerusalem, R' Yechezkel Shraga in Williamsburg, and his sister Sarah Landau, wife of Avraham Hersh (Tzvi) Landau, the owner of Continental Sprinklers, in Williamsburg. His brother R' Shmuel was killed in Auschwitz, as were his brother R' Zalman Leib, his sister Rivka (Davidovitz) and his sister Chana Liba (Rottenstein). His brother Mendel died as a baby."
      },
      image: {
        src: "./photos/havdalah-with-r-dov.jpg",
        ratio: "1100/1075",
        alt: { yi: "ר' דוב אייזדארפער הי\"ד מאכט הבדלה", en: "R' Dov Eisdorfer הי\"ד making Havdalah" },
        caption: { yi: `ר' דוב אייזדארפער הי\"ד ביי הבדלה`, en: `R' Dov Eisdorfer הי\"ד making Havdalah` }
      }
    },
    {
      id: "rachel-eisdorfer",
      branch: "eisdorfer",
      gen: 4,
      name: { yi: "באבע רחל (ראזא) אייזדארפער (לעבאוויטש) ע\"ה", en: "Bubby Rachel (R\xF3za) Eisdorfer (Lebovits) a\"h" },
      role: { yi: "עלטער-עלטער-באבע", en: "2x Great-grandmother" },
      dates: { yi: "געבוירן ב' סיון תרפ\"ב (29 מאי 1922) אין חוסט · חתונה תש\"א (1941) אין אונגוואר · נפ' כ\"ד ניסן תשע\"ג (4 אפריל 2013)", en: "Born May 29, 1922 (2 Sivan 5682) in Chust · married 1941 in Ungvar · d. 24 Nissan 5773 (Apr 4, 2013)" },
      yahrzeit: { yi: 'כ"ד ניסן', en: "24 Nissan" },
      towns: { yi: "חוסט, דעברעצין, ניו יארק, קרית יואל (#1103)", en: "Chust, Debrecen, New York, Kiryas Yoel (#1103)" },
      "siblings": [
        { "yi": "בלאנקא (לעבאוויטש)", "en": "Blanka (Lebovits)" }
      ],
      story: {
        yi: "האט איבערגעלעבט די מלחמה באהאלטן אין א הייל! שפעטער חתונה געהאט מיט ר' יוסף ברוך גליקמאן.",
        en: "Survived WWII hiding in a cave! Later remarried R' Yosef Baruch Gluckman."
      },
      image: {
        src: "./photos/matzeiva-rachel-eisdorfer-1103.jpg",
        ratio: "578/1100",
        alt: { yi: 'מצבה פון באבע רחל אייזדארפער ע"ה', en: 'Matzeiva of Bubby Rachel Eisdorfer a"h' },
        caption: { yi: "מצבה אין קרית יואל (#1103), מרת רחל בת ר' יצחק הלוי", en: "Kiryas Yoel matzeiva (#1103), Rachel bas R' Yitzchak HaLevi" }
      }
    },
    {
      "id": "moshe-bracha-breuer",
      "branch": "breuer",
      "gen": 4,
      "name": {
        "yi": "ר' משה ז\"ל און ברכה איידל (ליכטמאן) ברייער ע\"ה",
        "en": "R' Moshe z\"l & Bracha Eidel (Lichtman) Breier a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע",
        "en": "2x Great-grandparents (Breier)"
      },
      "dates": {
        "yi": "ר' משה בן ר' חיים אריה: געבוירן תרס\"א (1901) סקערנעצא, נפ' אב תשל\"ג (אויגוסט 1973) ברוקלין, באערדיגט סאוט ברונסוויק, ניו דזשערזי (#10099) · ברכה איידל (ליכטמאן): געבוירן תרס\"ג (אויגוסט 1903), נפ' ט' ניסן תשמ\"ט (14 אפריל 1989), באערדיגט ניו דזשערזי (#10464), 86 יאר",
        "en": "R' Moshe ben R' Chaim Aryeh: b. 1901 Skernetza, d. Aug 1973 Brooklyn, buried South Brunswick, NJ (#10099) · Bracha Eidel (Lichtman): b. Aug 1903, d. 9 Nissan 5749 (Apr 14, 1989), buried NJ (#10464), age 86"
      },
      "yahrzeit": {
        "yi": "ר' משה: כ' אב · ברכה איידל: ט' ניסן",
        "en": "R' Moshe: 20 Av · Bracha Eidel: 9 Nissan"
      },
      "towns": {
        "yi": "סקערנעצא, טשעכאסלאוואקיי (ר' משה, געבורט), ברוקלין, ניו דזשערזי · ברידער אין מאנטרעאל און קרית יואל",
        "en": "Skernetza, Czechoslovakia (R' Moshe, birth), Brooklyn, New Jersey · sons in Montreal & Kiryas Yoel"
      },
      "namesake": {
        "yi": "זייער אור-אייניקל ברכה איידל (איידי) טראגט איר נאמען!",
        "en": "Their great-granddaughter Bracha Eidel (Idy) carries her name!"
      },
      "story": {
        "yi": "עלטערן פון ר' שלמה זאב ברייער ז\"ל און זיינע ברידער ר' חיים יוסף ברייער (#1893, מאנטרעאל) און ר' אברהם ברייער (#1468). ר' חיים יוסף (נפטר כ\"ח אב תשנ\"ח) האט, ווי זיין מצבה דערציילט, אוועקגעגעבן זיין לעבן צו לערנען תורה מיט אידישע קינדער אין אמעריקע, ווען די וועגן פון אידישקייט דארט זענען נאך געווען וויסט. ר' אברהם (נפטר ט\"ו כסלו תשע\"ב, 77 יאר אלט) ווערט אויף זיין מצבה אנגערופן \"אבינו רועינו, ראש משפחתינו\". ער איז אויפגעוואקסן אין א צייט ווען יראי ה' זענען געווען ווייניג, האט מחנך געווען זיינע קינדער צו תורה און מצוות, און האט געשטיצט תורה און גמילות חסדים. ר' חיים יוסף איז געבוירן געווארן אין 1930 און ר' אברהם אין 1934 אין טשעכאסלאוואקיי, און צוזאמען מיט ר' שלמה זאב זענען זיי געווען פון א משפחה פון 6 קינדער.",
        "en": "Parents of Reb Shlomo Zev Breier z\"l and his brothers R' Chaim Yosef Breier (#1893, Montreal) and R' Avraham Breier (#1468). R' Chaim Yosef (niftar 28 Av 5758), as his matzeiva tells, devoted his life to teaching Torah to Jewish children in America, when the ways of Yiddishkeit there were still bare. R' Avraham (niftar 15 Kislev 5772, at 77) is called on his matzeiva \"אבינו רועינו, ראש משפחתינו\", our father, our shepherd, the head of our family. He grew up in a time when God-fearing people were few, raised his children to Torah and mitzvos, and supported Torah and gemilus chesed. R' Chaim Yosef was born in 1930 and R' Avraham in 1934 in Czechoslovakia, and together with R' Shlomo Zev they were part of a family of 6 children."
      }
    },
    // Generation 5: 3x Great-Grandparents & Martyrs
    {
      "id": "yisrael-moshe-hollender",
      "branch": "hollender",
      "gen": 5,
      "name": {
        "yi": "ר' ישראל משה און אלטא מענצא גאלדא האללענדער הי\"ד",
        "en": "R' Yisrael Moshe & Alta Mentza Golda Hollender הי\"ד"
      },
      "role": {
        "yi": "אור-עלטער-זיידע און באבע (ראחאוו)",
        "en": "3x Great-grandparents (Rahov)"
      },
      "dates": {
        "yi": "ר' ישראל משה: כ' כסלו תש\"ה (6 דעצ' 1944) · אלטא מענצא גאלדא: כ\"ה אייר תש\"ד (18 מאי 1944)",
        "en": "R' Yisrael Moshe: 20 Kislev 5705 (Dec 6, 1944) · Alta Mentza Golda: 25 Iyar 5704 (May 18, 1944)"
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
        "yi": "ר' ישראל משה בן ר' יעקב זלמן פריעד הי\"ד און זיין פרוי אלטא מענצא גאלדא בת ר' אברהם משה הי\"ד, וועלכע איז אומגעקומען מיט אירע קינדער כ\"ה אייר תש\"ד. זייער זון ר' געציל האט איבערגעלעבט און געבויט א דור ישרים. לויט די משפחה רעקארדס אויף Geni איז ר' ישראל משה געבוירן געווארן פריעד, א זון פון יעקב זלמן פריעד. אין דער משפחה געדענקט מען אז דער משפחה נאמען איז פון אנפאנג געווען פריעד, און אז ארום די מלחמה האט מען עס געטוישט אויף האללענדער. אלטא מענצא גאלדא איז געבוירן געווארן שפינדל, א טאכטער פון אברהם משה שפינדל און חיה דבורה.",
        "en": "R' Yisrael Moshe ben R' Yaakov Zalman Fried הי\"ד and Alta Mentza Golda bas R' Avraham Moshe הי\"ד (murdered with her children 25 Iyar 5704). Their son R' Getzil survived and rebuilt. Family records on Geni list R' Yisrael Moshe as born Fried, a son of Jacob Zalman Fried. The family remembers that the name was originally Fried and was changed to Hollender around the time of the war. Alta Mentza Golda was born Schpindel, a daughter of Avraham Moshe Schpindel and Chaya Devorah."
      }
    },
    {
      id: "avraham-david-laks",
      branch: "hollender",
      gen: 5,
      name: { yi: `המקובל ר' אברהם דוד און חיה רחל לאקס הי\"ד`, en: `Mekubal R' Avraham David & Chaya Rachel Laks הי\"ד` },
      role: { yi: "אור-עלטער-זיידע (פון יושע'ס זייט ביזן בוטשאטשער רב)", en: "3x Great-grandfather (Shia's link to Buczacz Rav)" },
      dates: { yi: `אומגעקומען ע"ק השם י"ח אלול תש"ד (6 סעפט' 1944) \xB7 חיה רחל: י"ד כסלו`, en: "Murdered 18 Elul 5704 (Sept 6, 1944) \xB7 Chaya Rachel: 14 Kislev" },
      yahrzeit: { yi: 'י"ח אלול \xB7 י"ד כסלו', en: "18 Elul \xB7 14 Kislev" },
      tzadik: true,
      story: {
        yi: `הרב המקובל ר' אברהם דוד בן ר' מרדכי צבי לאקס הי\"ד און חיה רחל בת ר' דוב ע"ה. זייער טאכטער גיטל האט חתונה געהאט מיט ר' מרדכי פריעדמאן (עלטערן פון שרה האללענדער). דערמאנט אויף דער מצבה פון זיין זון ר' יהוסף לאקס (#1793).`,
        en: `Kabbalist R' Avraham David ben R' Mordechai Tzvi Laks הי\"ד & Chaya Rachel bas R' Dov a"h; their daughter Gittel married R' Mordechai Friedman (parents of Sarah Hollender). Memorialized on son R' Yehosef Laks's stone (#1793).`
      },
      image: {
        src: "./photos/matzeiva-laks-1793.jpg",
        ratio: "544/1100",
        alt: { yi: `מצבה פון ר' יהוסף לאקס מיט הזכרה פאר ר' אברהם דוד לאקס הי\"ד`, en: `Matzeiva of R' Yehosef Laks memorializing R' Avraham David Laks הי\"ד` },
        caption: { yi: `מצבה אין קרית יואל (#1793), הזכרה פאר המקובל ר' אברהם דוד לאקס הי\"ד`, en: `Kiryas Yoel matzeiva (#1793) memorializing Mekubal R' Avraham David Laks הי\"ד` }
      }
    },
    // Generation 6: Shared Convergence & Tzadikim
    {
      id: "yisrael-dov-laks",
      branch: "shared",
      gen: 6,
      name: { yi: "★ ר' ישראל דוב לאקס", en: "★ R' Yisrael Dov Laks" },
      role: { yi: "געמיינזאמער זיידע פון ביידע צדדים!", en: "Shared ancestor of BOTH Shia & Yides!" },
      tzadik: true,
      sharedRoot: true,
      story: {
        yi: "דא קומען צוזאמען ביידע יוחס: יושע קומט אראפ דורך ר' מרדכי צבי, ר' אברהם דוד לאקס, גיטל פריעדמאן, שרה האללענדער; און יהודית קומט אראפ דורך ר' משה לאקס, לאה לעבאוויטש, באבע רחל אייזדארפער!",
        en: "Here both family trees meet: Shia descends via R' Mordechai Tzvi, R' Avraham David Laks, Gittel Friedman, Sarah Hollender; Yides descends via R' Moshe Laks, Leah Lebovits, Bubby Rachel Eisdorfer!"
      }
    },
    {
      id: "buczacz-rav",
      branch: "shared",
      gen: 6,
      name: { yi: `★ דער בוטשאטשער רב (ר' אברהם דוד וואהרמאן זי"ע)`, en: `★ The Buczacz Rav (R' Avraham David Wahrmann zt\"l)` },
      role: { yi: "גאון וקדוש \xB7 געמיינזאמער זיידע פון יושע און יהודית", en: "Tzadik & Gadol \xB7 Shared ancestor of both parents" },
      towns: { yi: "בוטשאטש, גאליציע", en: "Buczacz, Galicia" },
      tzadik: true,
      sharedRoot: true,
      story: {
        yi: `מחבר פון 'אשל אברהם', 'דעת קדושים' און 'ברכת אברהם', איינער פון די גרעסטע גאונים און צדיקים פון גאליציע. פון אים ציען זיך די גאלדענע קייטן צו ★ דעם פרעמישלאנער רבי, ★ דעם זלאטשאווער מגיד, ★ יושר דברי אמת, ★ תוספות יום טוב, ★ ש"ך, ★ נודע ביהודה, ★ סמ"ק און ★ ר' יהודה החסיד!`,
        en: "Author of Eshel Avraham and Da'as Kedoshim, one of the greatest tzadikim and gaonim of Galicia. His lineage leads to ★ the Premishlaner, ★ Zlotchover Maggid, ★ Yosher Divrei Emes, ★ Tosafos Yom Tov, ★ Shach, ★ Noda BiYehuda, ★ Semak, and ★ R' Yehuda HeChasid!"
      }
    },
    {
      id: "weber-yichus",
      branch: "eisdorfer",
      gen: 4,
      name: { yi: "ר' אברהם יודא ז\"ל און רחל (טעללער) וועבער ע\"ה", en: "R' Avraham Yuda z\"l & Ruchel (Teller) Weber a\"h" },
      role: { yi: "עלטער-עלטער-זיידע און באבע (וועבער / פאפא)", en: "2x Great-grandparents (Weber / Pupa)" },
      dates: { yi: "ר' אברהם יודא ז\"ל: נפ' כ\"ח תמוז תש\"ע (10 יולי 2010), באערדיגט אין קרית פאפא בית החיים, אסינינג, ניו יארק · רחל (טעללער): געבוירן 1925 אין נאפקאר, אונגארן · נפ' תמוז תשע\"ח (יולי 2018) אין ברוקלין", en: "R' Avraham Yuda z\"l: passed away 28 Tammuz 5770 (July 10, 2010), buried at Kiryas Pupa Cemetery, Ossining, NY · Ruchel (Teller): born 1925 in Napkor, Hungary · passed away July 2018 in Brooklyn" },
      towns: { yi: "פאפא, אונגארן · ברוקלין, ניו יארק", en: "Pupa, Hungary · Brooklyn, NY" },
      tzadik: true,
      "siblingsTitle": {"yi": "געשוויסטער פון רחל וועבער", "en": "Siblings of Ruchel Weber"},
      "siblings": [
        { "yi": "ר' משה דוד טעללער (בני ברק)", "en": "R' Moshe Dovid Teller (Bnei Brak)" },
        { "yi": "אברהם טעללער הי\"ד", "en": "Avram Teller הי\"ד" },
        { "yi": "מרים טעללער הי\"ד", "en": "Miriam Teller הי\"ד" },
        { "yi": "יהודה טעללער הי\"ד", "en": "Yehuda Teller הי\"ד" },
        { "yi": "דוב בער טעללער הי\"ד", "en": "Dov Ber Teller הי\"ד" },
        { "yi": "יעטא אסתר טעללער הי\"ד", "en": "Yetta Esther Teller הי\"ד" },
        { "yi": "חנה לאה טעללער הי\"ד", "en": "Chana Leah Teller הי\"ד" }
      ],
      story: {
        yi: `דורך ר' אברהם יודא וועבער (מבוני קהילת פאפא) און טעללער-מייזעלס: ★ ר' פנחס סאמאטארער (נפ' כ' ניסן תרנ\"ג, 1893), ★ ר' שמואל צילץ (1802-1859), ★ דער ש"ך, ★ דער רמ"א, ★ דער מהר"ל מפראג, ★ מהר"ם פאדוא, ★ רש"י הקדוש ביז ★ דוד המלך! ר' אברהם יודא איז געבוירן געווארן אין בעקעס-טשאבע, אונגארן. פון רחל'ס געשוויסטער האט איר ברודער ר' משה דוד טעללער איבערגעלעבט און געוואוינט אויף רחוב רמב\"ם 4 אין בני ברק, און זעקס פון אירע געשוויסטער זענען אומגעקומען אין אוישוויץ. אויף איר מצבה שטייט "בת מוה"ר יחזקאל משולם טעללער ז"ל מק"ק קאלוב - נאפקאר", א טאכטער פון ר' יחזקאל משולם טעללער פון קאלוב - נאפקאר.`,
        en: "Through R' Avraham Yuda Weber (one of Pupa's builders) and the Teller/Meisels lines: ★ R' Pinchas Samatarer (d. 20 Nissan 5653, 1893), ★ R' Shmuel Tziltz (1802-1859), ★ Shach, ★ Rema, ★ Maharal of Prague, ★ Maharam Padua, ★ Rashi, all the way to ★ King David! R' Avraham Yuda was born in Bekescsaba, Hungary. Of Ruchel's siblings, her brother R' Moshe Dovid Teller survived and lived on Rechov Rambam 4 in Bnei Brak, while six of her siblings perished in Auschwitz. Her matzeiva calls her \"בת מוה\"ר יחזקאל משולם טעללער ז\"ל מק\"ק קאלוב - נאפקאר\", the daughter of R' Yechezkel Meshulam Teller of Kalov - Napkor."
      }
    }
  ];
  var NAMESAKES = [
    {
      child: { yi: `אברהם יצחק (געבוירן י' אלול תשע"ח)`, en: "Avrum Yitzchok (b. 10 Elul 5778)" },
      after: { yi: `ר' אברהם יצחק אייזדארפער ז"ל`, en: `R' Avraham Yitzchak Eisdorfer z"l` },
      branch: "eisdorfer",
      note: { yi: "געבוירן אין דעברעצין (1946), זיין עלטער-זיידע", en: "Born in Debrecen (1946), his great-grandfather" }
    },
    {
      child: { yi: 'שלמה זאב (געבוירן ט"ו כסלו תשפ"ז)', en: "Shloma Zev (b. 15 Kislev 5787)" },
      after: { yi: `ר' שלמה זאב ברייער ז"ל`, en: 'Reb Shlomo Zev Breier z"l' },
      branch: "breuer",
      note: { yi: "פון אונגארן, מאנטרעאל, בארא פארק", en: "Hungary, Montreal, Boro Park" }
    },
    {
      child: { yi: "זיידע ר' יעקב זלמן האללענדער", en: "Zeide R' Yaakov Zalman Hollender" },
      after: { yi: "ר' יעקב זלמן פריעד פון ראחאוו", en: "R' Yaakov Zalman Fried of Rahov" },
      branch: "hollender",
      note: { yi: `הייסט נאך זיין זיידן (טאטע פון ר' ישראל משה הי\"ד)`, en: `Named after his grandfather (father of R' Yisrael Moshe הי\"ד)` }
    },
    {
      child: { yi: "באבע חנה פייגא האללענדער", en: "Bubby Chana Faiga Hollender" },
      after: { yi: "חנה פייגא (מאמע פון באבא חיה שרה זאפיר)", en: "Chana Feiga (mother of Baba Chaya Sarah Zafir)" },
      branch: "zafir",
      note: { yi: "טראגט ווייטער איר עלטער-באבע'ס נאמען", en: "Carries her great-grandmother's name" }
    }
  ];
  // === 4. ROOTS MAP TOWNS ===
  var TOWNS = [
    { id: "rahov", lat: 48.05, lng: 24.2, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "ראחאוו (Rahov)", en: "Rahov (Rakhiv)" }, detail: { yi: "האללענדער היים-שטעטל אין מאראמאראש", en: "Hollender hometown in Maramureș" }, people: { yi: `ר' יעקב זלמן, ר' ישראל משה הי\"ד, ר' געציל האללענדער`, en: `R' Yaakov Zalman, R' Yisrael Moshe הי\"ד, R' Getzil Hollender` }, note: { yi: "אנטפלעקט אויף ר' געציל האללענדער'ס מצבה אין קרית יואל (#1732).", en: "Found on R' Getzil Hollender's Kiryas Yoel matzeiva (#1732)." } },
    { id: "sighet", lat: 47.93, lng: 23.89, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "סיגעט (Sighet)", en: "Sighet, Maramureș" }, detail: { yi: "וואלדמאן: יהודית (דייטש) איז דא געבוירן געווארן (1912), און דא האבן ר' חיים און יהודית חתונה געהאט, ארום 1938", en: "Waldman: Yides (Deutsch) was born here (1912), and R' Chaim & Yides married here, circa 1938" }, people: { yi: "ר' חיים און יהודית (דייטש) וואלדמאן. ר' חיים איז געבוירן געווארן אין מיהאפאלווא, רומעניע.", en: "R' Chaim & Yides (Deutsch) Waldman. R' Chaim was born in Mihafolvo, Romania." } },
    { id: "chust", lat: 48.18, lng: 23.29, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "חוסט (Chust)", en: "Chust" }, detail: { yi: "לעבאוויטש און לאקס", en: "Lebovits & Laks" }, people: { yi: "ר' יצחק הלוי לעבאוויטש, לאה לאקס, באבע רחל אייזדארפער", en: "R' Yitzchak HaLevi Lebovits, Leah Laks, Bubby Rachel Eisdorfer" }, note: { yi: "פון דא קומט באבע רחל וועלכע האט איבערגעלעבט די מלחמה אין א הייל.", en: "Home of Bubby Rachel's family before WWII." } },
    { id: "ungvar", lat: 48.62, lng: 22.29, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "אונגוואר (Ungv\xE1r)", en: "Ungv\xE1r (Uzhhorod)" }, detail: { yi: "אייזדארפער ווארצלען", en: "Eisdorfer roots" }, people: { yi: `ר' אברהם פנחס אייזדארפער, ר' דוב אייזדארפער הי\"ד`, en: `R' Avraham Pinchas Eisdorfer, R' Dov Eisdorfer הי\"ד` }, note: { yi: "אייזדארפער משפחה פון אונגוואר און יאנקאוויץ.", en: "Eisdorfer family origins in Ungv\xE1r & Yankowitz." } },
    { id: "debrecen", lat: 47.53, lng: 21.62, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "דעברעצין (Debrecen)", en: "Debrecen, Hungary" }, detail: { yi: "32a Simonffy utca, 1946", en: "32a Simonffy utca, 1946" }, people: { yi: "ר' דוב, באבע רחל, און ר' אברהם יצחק אייזדארפער", en: "R' Dov, Bubby Rachel, & R' Avraham Yitzchak Eisdorfer" }, note: { yi: `דא איז געבוירן ר' אברהם יצחק אייזדארפער ז"ל דעם 22סטן אפריל 1946.`, en: `Birthplace of R' Avraham Yitzchak Eisdorfer z"l on Apr 22, 1946.` } },
    { id: "buczacz", lat: 49.06, lng: 25.39, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "★ בוטשאטש (Buczacz)", en: "★ Buczacz, Galicia" }, detail: { yi: "געמיינזאמער ווארצל פון ביידע צדדים!", en: "Shared ancestral root of both sides!" }, people: { yi: `★ דער בוטשאטשער רב (ר' אברהם דוד וואהרמאן זי"ע)`, en: "★ The Buczacz Rav (R' Avraham David Wahrmann)" }, note: { yi: "די שטאט וואו יושע'ס און יהודית'ס יוחס קומען זיך צוזאמען.", en: "The town where Shia's and Yides's family trees meet." } },
    { id: "pupa", lat: 47.33, lng: 17.47, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "פאפא (P\xE1pa)", en: "Pupa (P\xE1pa), Hungary" }, detail: { yi: "וועבער \xB7 מבוני קהילת פאפא", en: "Weber \xB7 early Pupa builders" }, people: { yi: `ר' אברהם יודא וועבער, ביז ★ רמ"א, ★ מהר"ל, ★ ש"ך, ★ רש"י`, en: "R' Avraham Yuda Weber, back to ★ Rema, ★ Maharal, ★ Shach, ★ Rashi" }, note: { yi: "איינע פון אונגארן'ס בארימטסטע קהילות.", en: "One of Hungary's most renowned Torah communities." } },
    { id: "premishlan", lat: 49.67, lng: 24.56, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "★ פרעמישלאן (Premishlan)", en: "★ Premishlan" }, detail: { yi: "חסידישער יחוס", en: "Chasidic yichus" }, people: { yi: '★ דער פרעמישלאנער רבי זי"ע', en: "★ The Premishlaner Rebbe" }, note: { yi: "א טייל פון דער בוטשאטשער-לאקס גאלדענער קייט.", en: "Part of the Buczacz-Laks golden chain." } },
    { id: "zlotchov", lat: 49.81, lng: 24.9, category: { yi: "אייראפע", en: "Europe" }, name: { yi: "★ זלאטשאוו (Zlotchov)", en: "★ Zlotchov" }, detail: { yi: "דער זלאטשאווער מגיד", en: "The Zlotchover Maggid" }, people: { yi: "★ דער זלאטשאווער מגיד און ★ יושר דברי אמת", en: "★ Zlotchover Maggid & ★ Yosher Divrei Emes" }, note: { yi: 'גאלדענע קייט פון תלמידי הבעש"ט.', en: "Golden chain of early Chasidic masters." } },
    { id: "bnei-brak", lat: 32.08, lng: 34.83, category: { yi: "ארץ ישראל", en: "Israel" }, name: { yi: "בני ברק (Bnei Brak)", en: "Bnei Brak, Israel" }, detail: { yi: "זאפיר און איימער", en: "Zafir & Eimer" }, people: { yi: "ר' חיים זאפיר (1958 'שערים'), ר' יהושע און אסתר יענטא איימער", en: "R' Chaim Zafir (1958 She'arim), R' Shia & Esther Yenta Eimer" }, note: { yi: "אין בני ברק האבן די זאפיר און איימער משפחות איבערגעבויט נאך דער מלחמה.", en: "Postwar rebuilding home of the Zafir and Eimer families." } },
    { id: "montreal", lat: 45.5, lng: -73.57, category: { yi: "אמעריקע און קאנאדע", en: "North America" }, name: { yi: "מאנטרעאל (Montreal)", en: "Montreal, Canada" }, detail: { yi: "ברייער ברידער", en: "Breier brothers" }, people: { yi: `ר' שלמה זאב ברייער ז"ל און זיין ברודער ר' חיים יוסף ברייער (#1893)`, en: `Reb Shlomo Zev Breier z"l & brother R' Chaim Yosef Breier (#1893)` }, note: { yi: "ערשטע סטאנציע אין צפון-אמעריקע פאר דער ברייער משפחה.", en: "First North American home for the Breier brothers." } },
    { id: "williamsburg", lat: 40.71, lng: -73.96, category: { yi: "אמעריקע און קאנאדע", en: "North America" }, name: { yi: "וויליאמסבורג (Williamsburg)", en: "Williamsburg, Brooklyn" }, detail: { yi: "האללענדער און זאפיר היים, און ר' דוב אייזדארפער הי\"ד (1962)", en: "Hollender & Zafir home, and R' Dov Eisdorfer הי\"ד (1962)" }, people: { yi: "ר' מתתיהו דוב און חנה פייגא האללענדער, ר' יעקב זלמן און פרומעט האללענדער, ר' דוד דוב און חיה רבקה זאפיר, און ר' דוב און באבע רחל אייזדארפער", en: "R' Matisyahu Dov & Chana Faiga Hollender, R' Yaakov Zalman & Frimet Hollender, R' Dovid Dov & Chaya Rivkah Zafir, and R' Dov & Bubby Rachel Eisdorfer" }, note: { yi: "דא וואוינען יושע'ס עלטערן און ביידע זיידעס, און דא האט ר' דוב אייזדארפער געדינט דעם כלל מיט מסירות נפש ביז כ' תשרי תשכ\"ג.", en: "Home today of Shia's parents and both of his grandfathers, and where R' Dov Eisdorfer served the community until he was killed al kiddush Hashem on Oct 18, 1962." } },
    { id: "boro-park", lat: 40.63, lng: -73.99, category: { yi: "אמעריקע און קאנאדע", en: "North America" }, name: { yi: "בארא פארק (Boro Park)", en: "Boro Park, Brooklyn" }, detail: { yi: "ברייער היים", en: "Breier family home" }, people: { yi: "ר' שלמה זאב און חסיא פריידא תרצה ברייער", en: "Reb Shlomo Zev & Chasya Freida Tirtza Breier" }, note: { yi: "היים פון דער ברייער משפחה נאך מאנטרעאל.", en: "Home of Reb Shlomo Zev Breier after Montreal." } },
    { id: "kiryas-yoel", lat: 41.34, lng: -74.17, category: { yi: "אמעריקע און קאנאדע", en: "North America" }, name: { yi: "קרית יואל (Kiryas Yoel)", en: "Kiryas Yoel, NY" }, detail: { yi: "דער בית עולם פון אלע 4 צווייגן", en: "Resting place across all 4 branches" }, people: { yi: "ר' געציל און שרה האללענדער, ר' חיים און חיה שרה זאפיר, ר' דוב און רחל אייזדארפער, ר' שלמה זאב ברייער", en: "Hollender, Zafir, Eisdorfer, Laks, and Breier matzeivos" }, note: { yi: "די מצבות דא האבן געהאלפן באשטעטיגן דעם גאנצן יוחס.", en: "The matzeivos here helped confirm the whole family tree." } },
    { id: "monsey", lat: 41.1112, lng: -74.0685, category: { yi: "אמעריקע און קאנאדע", en: "North America" }, name: { yi: "מאנסי (Monsey, NY)", en: "Monsey, NY" }, detail: { yi: "היינטיגע היים פון יושע, יהודית און די קינדער, און פון יהודית'ס עלטערן", en: "Home today of Shia, Yides and the children, and of Yides's parents" }, people: { yi: "יושע, יהודית, אברהם יצחק און שלמה זאב, ר' משה דוב און אסתר פערל אייזדארפער", en: "Shia, Yides, Avrum Yitzchok & Shloma Zev, R' Moshe Dov & Esther Perl Eisdorfer" }, note: { yi: "דא וואוינען יושע, יהודית און די קינדער, און אויך יהודית'ס עלטערן.", en: "Home of Shia, Yides and the children, and Yides's parents." } }
  ];
  // === 5. STORIES TIMELINE ===
  var STORIES = [
    {
      year: "1770s-1840",
      title: { yi: "★ דער בוטשאטשער רב, וואו ביידע צדדים טרעפן זיך", en: "★ The Buczacz Rav, Where Both Sides Meet" },
      branch: "shared",
      body: {
        yi: `דאס שענסטע חידוש אין אונזער משפחה-געשיכטע: סיי טאטע יושע (דורך האללענדער, פריעדמאן, גיטל לאקס, המקובל ר' אברהם דוד לאקס הי\"ד) און סיי מאמע יהודית (דורך אייזדארפער, באבע רחל לעבאוויטש, לאה לאקס, ר' משה לאקס) קומען צוריק צו ר' ישראל דוב לאקס און ★ דעם בוטשאטשער רב זי"ע, און פון דארט צום פרעמישלאנער, זלאטשאווער מגיד, ש"ך, תוספות יום טוב און נודע ביהודה!`,
        en: `The most special find in our family tree: both Shia (Hollender, Friedman, Gittel Laks, Mekubal R' Avraham David Laks הי\"ד) and Yides (Eisdorfer, Bubby Rachel Lebovits, Leah Laks, R' Moshe Laks) meet back at R' Yisrael Dov Laks and ★ the Buczacz Rav, and from there the golden chain goes on to the Premishlaner, Zlotchover Maggid, Shach, Tosafos Yom Tov, and Noda BiYehuda.`
      }
    },
    {
      year: "1893",
      title: { yi: "★ ר' פנחס סאמאטארער און דער אוהל פונעם ישמח משה אין איהעל", en: "★ R' Pinchas Samatarer & the Yismach Moshe's Ohel in Ujhely" },
      branch: "eisdorfer",
      body: {
        yi: "הגה\"צ ר' פנחס אריה הכהן ראפופרט זצ\"ל, באקאנט אלס ר' פנחס סאמאטארער (נפטר כ' ניסן תרנ\"ג, 1893), איז געווען פון די נאנטע תלמידים און דער בעל תוקע ביים ישמח משה זי\"ע, און ער ליגט באגראבן אין איהעל ממש לעבן אוהל פונעם ישמח משה. דורות שפעטער האט זיין אייניקל ר' משה דוב אייזדארפער מנדב געווען די הרחבה פונעם אהל הגג איבערן ציון פונעם ישמח משה און דאס אויפשטעלן פון א פלאץ צו צינדן ליכט לעבן ר' פנחס סאמאטארער'ס קבר, לעילוי נשמתו.",
        en: "R' Pinchas Aryeh HaKohen Rapoport zt\"l, known as R' Pinchas Samatarer (passed away 20 Nissan 5653, 1893), was a close disciple and the Baal Tokea of the Yismach Moshe zt\"l, and is buried in Ujhely right beside the Yismach Moshe's ohel. Generations later, his descendant R' Moshe Dov Eisdorfer donated the expansion of the roof of the Yismach Moshe's ohel and the candle-lighting area right next to R' Pinchas Samatarer's kever, l'ilui nishmaso."
      }
    },
    {
      year: "1927 / 1989",
      title: { yi: "דרעזיל (פריעדמאן) ראזענבוים'ס איינציגע מצבה אין דאמאץ", en: "Drezil (Friedman) Rosenbaum's Lone Matzeiva in Damack" },
      branch: "eisdorfer",
      body: {
        yi: "דרעזיל (פריעדמאן) ראזענבוים ע\"ה, די מאמע פון שבע (ראזענבוים) אייזדארפער הי\"ד, איז נפטר געווארן אין 1927 (ה' אדר א' תרפ\"ז) אין דאמאץ, ווען זי איז געקומען באזוכן איר טאכטער לאה רחל ווייס. אין דאמאץ האבן געוואוינט נאר צוויי אידישע משפחות און עס איז נישט געווען קיין אידישער בית החיים, האט מען איר באערדיגט אינדרויסן פון דעם פארקאן פונעם בית החיים. איבער זעכציג יאר שפעטער, אין 1989, זענען איר אייניקל שרה (אייזדארפער) לאנדא און איר מאן אברהם צבי לאנדא פון ניו יארק געפארן זוכן דעם קבר, איר געפונען, און צוריק אויפגעשטעלט די מצבה אזוי ווי זי שטייט היינט. דאס איז די איינציגסטע אידישע מצבה אין דעם גאנצן דארף.",
        en: "Drezil (Friedman) Rosenbaum a\"h, the mother of Sheva (Rosenbaum) Eisdorfer הי\"ד, passed away in 1927 (5 Adar I 5687) in Damack while visiting her daughter Leah Rachel Weiss. Only two Jewish families lived in Damack and there was no Jewish cemetery, so she was buried just outside the fence of the village cemetery. Over sixty years later, in 1989, her granddaughter Sarah (Eisdorfer) Landau and her husband Avraham Tzvi Landau of New York traveled there, located the grave, and rebuilt the matzeiva as it stands today. It is the only Jewish gravestone in the entire village."
      }
    },
    {
      year: "1944",
      title: { yi: 'ראחאוו און די קדושים פון תש"ד-תש"ה', en: "Rahov & the Martyrs of 1944" },
      branch: "hollender",
      body: {
        yi: `אין אייר-אלול תש"ד און כסלו תש"ה זענען אומגעקומען ע"ק השם אונזערע זיידעס און באבעס: ר' ישראל משה און אלטא מענצא גאלדא האללענדער פון ראחאוו, המקובל ר' אברהם דוד לאקס הי\"ד, און די איימער עלטערן מיט זייערע קינדער. פון יענע פינסטערע טעג זענען ארויס די גיבורים וואס האבן געבויט נייע אידישע הייזער.`,
        en: `In 1944, our ancestors R' Yisrael Moshe & Alta Mentza Golda Hollender of Rahov, Mekubal R' Avraham David Laks הי\"ד, and the Eimer parents with nine children were murdered in the Holocaust. From their memory rose the survivors who rebuilt every branch of our family.`
      }
    },
    {
      year: "1944-1946",
      title: { yi: "באבע רחל'ס נס אין דער הייל און דעברעצין", en: "Bubby Rachel's Cave Survival & Debrecen" },
      branch: "eisdorfer",
      body: {
        yi: `באבע רחל (לעבאוויטש) פון חוסט האט זיך באהאלטן אין א הייל בשעת דער צווייטער וועלט-מלחמה און זיך געראטעוועט בנס. גלייך נאך דער מלחמה, דעם 22סטן אפריל 1946, האבן זי און ר' דוב אייזדארפער געבוירן זייער זון ר' אברהם יצחק ז"ל אויף 32a Simonffy utca אין דעברעצין, נאך וועמען אונזער אברהם יצחק הייסט!`,
        en: `Bubby Rachel (Lebovits) of Chust survived WWII by hiding in a cave. Right after the war, on April 22, 1946, she and R' Dov Eisdorfer welcomed their son R' Avraham Yitzchak z"l, who our Avrum Yitzchok is named after, at 32a Simonffy utca in Debrecen!`
      }
    },
    {
      year: "1940s",
      title: { yi: "ר' בערל'ס אפענע שטוב אין דעברעצין", en: "R' Berl's Open House in Debrecen" },
      branch: "eisdorfer",
      body: {
        yi: "נאך די מלחמה זענען ר' בערל אייזדארפער הי\"ד און זיין פרוי געבליבן וואוינען אין דעברעצין, און זייער שטוב איז געווען אפן פאר יעדן. הונדערטער פליטים האבן דארט געטראפן א ווארימע אכסניא מיט נארהאפטיגע סעודות און ריינע בגדים, וואס האט זיי געגעבן דעם טרייב-קראפט צוריק אנצוהייבן א נייעם לעבן.",
        en: "After the war, R' Berl Eisdorfer הי\"ד and his wife stayed on in Debrecen, and their home was open to everyone. Hundreds of refugees found a warm place to stay there, with hearty meals and clean clothes, which gave them the strength to start a new life again."
      }
    },
    {
      year: "Late 1940s",
      title: { yi: "די ירושה חפצים אנשטאט דאס פארמעגן", en: "The Family Heirlooms Instead of the Fortune" },
      branch: "eisdorfer",
      body: {
        yi: "ווען אונגארן איז געווארן קאמוניסטיש, האט ר' בערל הי\"ד געוואלט פארלאזן אייראפע. ביים איבערלאזן אייראפע האט ער נישט געקענט מיטנעמען צופיל חפצים, אבער ער האט אויסגעקליבן מיטצונעמען די טייערע ירושה חפצים, זאגנדיג אז געלט וועט ער נאך קענען פארדינען אין אמעריקע, אבער די ירושה חפצים וועט ער קיינמאל נישט קענען צוריקבאקומען. אזוי האט ער מיטגענומען אן אלטע ירושה ספר תורה, א ש\"ס, א סלאוויטא תהלים, און א קובץ מיט חידושי תורה פון זיין טאטן הגה\"צ רבי אברהם פנחס זצ\"ל.",
        en: "When Hungary became communist, R' Berl הי\"ד wanted to leave Europe. He couldn't take many belongings with him, so he chose to take the precious family heirlooms, saying that money he could always earn again in America, but the heirlooms he would never be able to get back. So he took along an old family Sefer Torah, a Shas, a Slavita Tehillim, and a volume of chiddushei Torah from his father, R' Avraham Pinchas ztz\"l."
      }
    },
    {
      year: "Late 1940s",
      title: { yi: "\"שלום עליכם סאטמאר רב\"", en: "\"Shalom Aleichem, Satmar Rov!\"" },
      branch: "eisdorfer",
      body: {
        yi: "אנקומענדיג קיין ניו יארק זענען ר' בערל'ס צוויי קינדער געווען אפגעשוואכט, און מען האט זיי איבערגעלאזט אין א שפיטאל. ר' בערל הי\"ד איז ווייטער געפארן קיין קאנאדע, און פון דארט האט אים די סאטמארער קהלה געשיקט שריפטן, אנגעבענדיג אז ער איז א רב אין זייער קהלה, און אזוי האט ער געקענט קומען קיין ניו יארק. גלייך ביים אנקומען איז ער מיט זיין יונגן זון ר' אברהם יצחק ז\"ל געגאנגען שלום נעמען פונעם סאטמארן רבי'ן זי\"ע. דער רבי האט אים באגריסט מיט א שמייכל: \"שלום עליכם סאטמאר רב!\" און דער קליינער אברהם יצחק האט מיט זיין קינדערליכע תמימות געפרעגט זיין טאטן, צו דער רבי איז אויך סאטמארער רב...",
        en: "When they arrived in New York, R' Berl's two children were weak, and they were left in a hospital. R' Berl הי\"ד went on to Canada, and from there the Satmar kehillah sent him papers saying he was a rov in their kehillah, and with those he was able to come to New York. Right after arriving, he and his young son R' Avraham Yitzchak z\"l went to greet the Satmar Rebbe. The Rebbe greeted him with a smile: \"Shalom aleichem, Satmar Rov!\" And little Avraham Yitzchak, in his childlike innocence, asked his father if the Rebbe was also the Satmar Rov..."
      }
    },
    {
      year: "1950s",
      title: { yi: "וואס דער רבי האט איינגערוימט ביי כל נדרי", en: "What the Rebbe Whispered at Kol Nidrei" },
      branch: "eisdorfer",
      body: {
        yi: "איין יאר ביי כל נדרי, ווען דער סאטמארער רבי זי\"ע איז אריינגעקומען אין בית המדרש מיט א פנים ווי א מלאך אלקים, איז ער אנשטאט גלייך ארויפצוגיין צום עמוד, צוגעגאנגען צו ר' בערל הי\"ד און אים עפעס איינגערוימט. אלע ארום זענען געווארן נייגעריג, און טייל האבן אפילו אנגעטראגן געלט, אבי צו הערן וואס דער רבי האט געזאגט. שפעטער האט ר' בערל דערציילט: אינמיטן חודש אלול איז אן ארימאן געקומען צום רבי'ן אז ער דארף חתונה מאכן א קינד און האט נישט קיין געלט, און דער רבי האט געבעטן ר' בערל זאל עס נעמען אויף זיך. ר' בערל האט גלייך מסכים געווען, ער האט יעדן פון די וואס האבן אנגעטראגן געלט געבעטן זיך משתתף צו זיין, אליינס געגעבן א גרויסן סכום, און אין א קורצע צייט אריינגעטראגן דעם גאנצן סכום צום רבי'ן, וואס האט שטארק הנאה געהאט.",
        en: "One year at Kol Nidrei, as the Satmar Rebbe came into the beis medrash with a face like an angel, instead of going straight up to begin, he walked over to R' Berl הי\"ד and whispered something to him. Everyone around got curious, and some even offered money just to hear what the Rebbe had said. Later R' Berl told them: in the middle of Elul, a poor man had come to the Rebbe because he needed to marry off a child and had no money, and the Rebbe asked R' Berl to take it upon himself. R' Berl agreed right away. He asked everyone who had offered him money to join in, gave a large sum himself, and within a short time brought the whole amount to the Rebbe, who was very pleased."
      }
    },
    {
      year: "1950s",
      title: { yi: "א יאר אין קאמוניסטישער תפיסה, קיין איין נאמען נישט ארויסגעגעבן", en: "A Year in Communist Prison, Not One Name Given" },
      branch: "hollender",
      body: {
        yi: "נאך דער צווייטער וועלט מלחמה איז ר' מרדכי הערש ווייס ז\"ל געבליבן אין סאטמאר, רומעניע, וואו ער האט מיט מסירת נפש אנגעהאלטן אידישקייט אונטער דער שווערער קאמוניסטישער רעגירונג און געדינט אלס מלמד פאר אידישע קינדער. צוליב זיין ארבעט פאר חינוך און הצלת ישראל האבן די קאמוניסטן אים אריינגעזעצט אין תפיסה אויף א יאר צייט. זיי האבן אים אנגעבאטן לייכטערע באהאנדלונג אויב ער וועט אויסזאגן די נעמען פון אנדערע עסקנים און אידן, אבער ער האט זיך פעסט אפגעזאגט. זיי האבן אים געשלאגן מכות רצח, און ער האט בעסער געליטן שווערע יסורים איידער איבערצוגעבן אפילו איין איד אין די אכזריותדיגע הענט פון דער רעגירונג. אין יענע יארן איז ער אויך געווען שטארק נאענט צום סקולענער רבי'ן זצ\"ל, וועלכער האט אים שטארק מחשיב געווען פאר זיינע גרויסע מעשים פאר כלל ישראל.",
        en: "After the Second World War, R' Mordechai Hersh Weiss z\"l stayed on in Satmar, Romania, keeping Yiddishkeit alive under the harsh Communist regime and serving as a melamed for young Jewish children. Because of his devotion to Torah education and helping fellow Jews, the authorities imprisoned him for a year. They pressed him to give up the names of other Jews and activists, beating him mercilessly when he refused. He chose to endure brutal suffering rather than hand even a single Jew over to the regime. During those years he also stood close to the Skulener Rebbe zt\"l, who held him in deep esteem for his quiet heroism in hatzalas Yisrael."
      }
    },
    {
      year: "1950s-1962",
      title: { yi: "ר' בערל וויל זיך אפזאגן אלס טרעזשורער", en: "R' Berl Tries to Step Down as Treasurer" },
      branch: "eisdorfer",
      body: {
        yi: "ר' אברהם יצחק ז\"ל איז אלס בחור געפארן לערנען אין דער נייטרא ישיבה אין מאנט-קיסקא. א צייט שפעטער האבן זיך געוויסע מענטשן אפגערעדט פארן רבי'ן אז ר' בערל שיקט זיין זון לערנען ערגעץ אנדערש. איז ר' בערל הי\"ד אנגעקומען צום רבי'ן אין שטוב מיט די ביכער פון דער קהלה און די שליסל פונעם אפיס, און געזאגט אז ער זאגט זיך אפ אלס טרעזשורער. דעם רבי'ן האט עס זייער פארדראסן, און ער האט געזאגט: \"ר' בערל, איר זענט דאך א קלוגער איד, איר ווייסט דאך יא ווי גוט עס איז א ישיבה אויסער די שטאט!\" און ער האט אים שטארק געבעטן ווייטער צו בלייבן אויף זיין פאזיציע.",
        en: "As a bachur, R' Avraham Yitzchak z\"l went to learn in the Nitra Yeshiva in Mount Kisco. A while later, some people complained to the Rebbe that R' Berl was sending his son to learn somewhere else. So R' Berl הי\"ד came to the Rebbe's house holding the kehillah's books and the office keys, and said he was stepping down as treasurer. The Rebbe was very upset and said: \"R' Berl, you're a clever Jew, you know how good a yeshiva outside the city is!\" And he urged him to stay on in his position."
      }
    },
    {
      year: "1958",
      title: { yi: "ר' חיים זאפיר, א בדחן וואס האט משמח געווען אידן", en: "R' Chaim Zafir, a Badchan Who Brought Simcha" },
      branch: "zafir",
      body: {
        yi: "נאכדעם וואס ר' חיים זאפיר האט פארלוירן זיין ערשטע משפחה אין חורבן, האט ער חתונה געהאט מיט באבא חיה שרה און געברענגט שמחה צו טויזנטער אידן אלס באליבטער בדחן און זינגער. אפילו די 1958 בני-ברק צייטונג 'שערים' שרייבט וועגן אים. ער האט זוכה געווען צו לעבן ביז 90 יאר.",
        en: "After losing his first family in the Holocaust, R' Chaim Zafir rebuilt with Baba Chaya Sarah and brought simcha to so many as a beloved badchan and wedding singer, even mentioned in the 1958 Bnei Brak newspaper She'arim! He lived to age 90."
      }
    },
    {
      year: "1962",
      title: { yi: "די פטירה על קידוש השם פון ר' דוב אייזדארפער הי\"ד", en: "The Passing of R' Dov (Berl) Eisdorfer הי\"ד" },
      branch: "eisdorfer",
      body: {
        yi: `דעם ד' חול המועד סוכות, כ' תשרי תשכ\"ג (18 אקטאבער 1962), אין עלטער פון 55 יאר, איז ר' דוב (בערל) אייזדארפער הי\"ד אומגעקומען על קידוש השם אין וויליאמסבורג, בשעת ער האט געטראגן נדבות פאר ישיבה יטב לב דסאטמאר וואו ער איז געווען דער קאסירער. גאנץ אידיש ניו יארק איז געווען אויפגעטרייסלט. ארום 10,000 אידן האבן אנגעפילט די גאסן פון וויליאמסבורג אים צו מלווה זיין צו זיין לוויה, אזוי ווי עס שטייט אויף זיין מצבה: "והובל לקברות ע\"י אלפי ישראל שקוננו עליו במר נפשם." אויך דער ניו יארק'ער מעיאר ראבערט וואגנער האט געשיקט א טעלעגראמע פון ניחום אבלים צו דער משפחה.`,
        en: `On 20 Tishrei 5723 (October 18, 1962), Chol HaMoed Sukkos, at age 55, R' Dov (Berl) Eisdorfer הי\"ד was murdered in Williamsburg while carrying charity donations for Yeshiva Yetev Lev D'Satmar, where he served as treasurer. All of Jewish New York was shaken by the tragedy. About 10,000 mourners filled the streets of Williamsburg to escort him at his levayah, echoing the words inscribed on his matzeiva ("escorted to burial by thousands of Jews who wept bitterly over him"). NYC Mayor Robert F. Wagner also sent a condolence telegram to the family.`
      }
    },
    {
      year: "1962",
      title: { yi: "ארויס פון רומעניע קיין וויליאמסבורג", en: "Out of Romania to Williamsburg" },
      branch: "hollender",
      body: {
        yi: "דעם 24סטן אפריל 1962 (תשכ\"ב) האט ר' מרדכי הערש ווייס באקומען זיין רומענישן רייזע-דאקומענט (Certificat de Calatorie) צו פארן דורך בעלגיע, און בחסדי השם ארויסגעקומען פון הינטערן אייזערנעם פארהאנג אויף דער פרייער וועלט. מיט זיין ווייב בריינדל לאה (גוטמאן) האט ער זיך באזעצט אויף 119 ראטלעדזש סטריט אין וויליאמסבורג. דארט איז ער געווארן פון די ותיקי המתפללים אין סאטמארער בית המדרש, געלערנט ביי שיעורים אינדערפרי און אויפדערנאכט, געווען מרביץ תורה אלס מלמד אין דער וויזניצער תלמוד תורה, און זיך אפגעגעבן מיט צדקה און זאמלען פושקעס פאר מוסדות יטב לב אין ארץ ישראל.",
        en: "On April 24, 1962 (5722), R' Mordechai Hersh Weiss received his Romanian travel certificate (Certificat de Calatorie) to depart via Belgium, finally leaving Communist Romania for the free world. He and his wife Breindel Leah (Guttman) settled at 119 Rutledge St. in Williamsburg. There he became one of the steady fixtures of the Satmar Beis Medrash, attending shiurim morning and evening, teaching Torah as a melamed in the Vizhnitzer Talmud Torah, and faithfully collecting pushkes for Mosdos Yitav Lev in Eretz Yisrael."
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
      year: "1995",
      title: { yi: "זיין לעצטער יום כיפור", en: "His Final Yom Kippur" },
      branch: "hollender",
      body: {
        yi: "אין זיינע לעצטע יארן האט ר' מרדכי הערש ווייס געליטן פון א סטראוק, אבער ער האט געקעמפט מיט זיין מחלה בחרוף נפש און קיינמאל נישט נאכגעלאזט פון זיין תקיפות און פלייס אין תורה ותפילה, אפילו זייענדיג שוואך איז ער ווייטער געקומען צו די שיעורים. ערב יום כיפור תשנ\"ו, צו 85 יאר, איז ער נאך געווען ביי כל נדרי אין סאטמארער בית המדרש. שחרית האט ער געדאוונט מיט א מנין ביי זיך אין שטוב און געהאט אן עליה לתורה. גלייך נאך שחרית האט ער זיך דערפילט שלעכט, מ'האט אים אפגעפירט אין שפיטאל, און ממחרת יום הכיפורים, י\"א תשרי תשנ\"ו (5 אקטאבער 1995), איז ער נפטר געווארן בשיבה טובה.",
        en: "In his final years R' Mordechai Hersh Weiss suffered from a stroke, yet he met his illness with quiet grit and never slacked in his tefillah or his daily shiurim. On Yom Kippur 5756 (October 1995), at age 85, he still made it to the Satmar Beis Medrash for Kol Nidrei. The next morning he davened Shacharis with a minyan at home and was called up for an aliyah to the Torah. Right after Shacharis he felt unwell and was taken to the hospital, where he passed away the very next day, 11 Tishrei 5756 (October 5, 1995)."
      }
    },
    {
      year: "1950s-2021",
      title: { yi: "ר' שלמה זאב ברייער, אונגארן, מאנטרעאל, בארא פארק", en: "Reb Shlomo Zev Breier, Hungary, Montreal, Boro Park" },
      branch: "breuer",
      body: {
        yi: "זון פון ר' משה בן ר' חיים אריה און ברכה איידל ברייער. צוזאמען מיט זיינע ברידער ר' חיים יוסף (מאנטרעאל) און ר' אברהם האט ער איבערגעפלאנצט אונגארישע ערליכקייט אין קאנאדע און ניו יארק. אלס בחור איז ער ארויס פון אונגארן אויף דער לעצטער שיף פאר די מלחמה, מיט די ברכה פונעם סאטמארן רבי'ן. דאס רוב פון זיין לעבן האט ער געוואוינט אין מאנטרעאל, און ארום 15 יאר פאר זיין פטירה האט ער זיך אריבערגעצויגן קיין בארא פארק, וואו ער האט געזאגט שיעורים אינעם סאטמארן בית המדרש און געדאווענט אינעם וואלקאנער בית המדרש אויף 57סטע גאס. און היינט טראגט אונזער שלמה זאב זיין נאמען!",
        en: "Son of R' Moshe ben R' Chaim Aryeh & Bracha Eidel Breier. Alongside his brothers R' Chaim Yosef (Montreal) and R' Avraham, he brought Hungarian Yiddishkeit to North America. As a bachur he left Hungary on the last boat before the war, with the Satmar Rebbe's bracha. He lived most of his life in Montreal, and about 15 years before his petirah he moved to Boro Park, where he gave shiurim in the Satmar Beis Medrash and davened at the Volkoner Beis Medrash on 57th Street. Today our Shloma Zev carries his name."
      }
    },
    {
      year: "1978",
      title: {"yi": "א טאפעלע משפחה פארבינדונג: וועבער און וואלדמאן", "en": "A Double Family Connection: Weber and Waldman"},
      branch: "eisdorfer",
      body: {
        yi: "יחזקאל משולם וועבער, דער יינגסטער ברודער פון באבע יכט אייזדארפער (וועבער), האט חתונה געהאט אין תשל\"ח (1978) מיט מירי (מרים) וואלדמאן, די עלטסטע טאכטער פון ר' שמחה וואלדמאן ז\"ל. ר' שמחה איז געווען דער עלטסטער ברודער פון באבע חסיה פריידא תרצה ברייער (וואלדמאן). אזוי טרעפן זיך די וועבער און וואלדמאן צווייגן פון יהודית'ס משפחה צוויי מאל, איין מאל דורך באבע יכט'ס ברודער און איין מאל דורך באבע חסיה פריידא תרצה'ס ברודער. א שיינע טאפעלע משפחה פארבינדונג!",
        en: "Yechezkel Meshulam Weber, the youngest brother of Bubby Yachet Eisdorfer (Weber), married Miry (Miriam) Waldman in 1978, the oldest daughter of R' Simcha Waldman z\"l. R' Simcha was the oldest brother of Bubby Chasya Freida Tirtza Breier (Waldman). So the Weber and Waldman branches of Yides's family meet twice, once through Bubby Yachet's brother and once through Bubby Chasya Freida Tirtza's brother. A sweet double family connection!"
      }
    }
  ];
  // === 6. PICTURES GALLERY ===
  var GALLERY = [
    { id: "g18", kind: "portraits", src: "./photos/avrum-yitzchok.jpg", ratio: "1600/2400", title: { yi: "אברהם יצחק האללענדער", en: "Avrum Yitzchok Hollender" }, caption: { yi: "אונזער בכור", en: "Our eldest son" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "g1", kind: "portraits", src: "./photos/chaim-zafir.jpg", ratio: "1100/825", title: { yi: "ר' חיים ז\"ל און באבא חיה שרה זאפיר ע\"ה", en: "R' Chaim z\"l & Baba Chaya Sarah Zafir a\"h" }, caption: { yi: "רעסטארירט פאמיליע-בילד", en: "Restored family portrait" }, branch: { yi: "זאפיר", en: "Zafir" } },
    { id: "g2", kind: "portraits", src: "./photos/esther-yenta-eimer-portrait.jpg", ratio: "864/887", title: { yi: 'מרת אסתר יענטא איימער ע"ה', en: 'Esther Yenta Eimer a"h' }, caption: { yi: "רעסטארירט פארטרעט (מאמע פון באבע זאפיר)", en: "Restored portrait (mother of Bubby Zafir)" }, branch: { yi: "איימער", en: "Eimer" } },
    { id: "g3", kind: "portraits", src: "./photos/esther-yenta-eimer-wedding.jpg", ratio: "1100/827", title: { yi: "חתונה בילד מיט אסתר יענטא איימער", en: "Vintage wedding photo with Esther Yenta Eimer" }, caption: { yi: "אין צענטער מיט דער גאלדענער קייט, רעכטס פון דער כלה", en: "Center with gold chain, right of the kallah" }, branch: { yi: "איימער", en: "Eimer" } },
    { id: "g4", kind: "portraits", src: "./photos/havdalah-with-r-dov.jpg", ratio: "1100/1075", title: { yi: "ר' דוב אייזדארפער הי\"ד ביי הבדלה", en: "R' Dov Eisdorfer הי\"ד making Havdalah" }, caption: { yi: `א טייער היסטאריש בילד פון ר' דוב הי\"ד`, en: `Historic photo of R' Dov Eisdorfer הי\"ד` }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g5", kind: "portraits", src: "./photos/learning-with-r-dov.jpg", ratio: "851/1100", title: { yi: "לערנען מיט ר' דוב אייזדארפער הי\"ד", en: "Learning with R' Dov Eisdorfer הי\"ד" }, caption: { yi: "ר' דוב לערנט מיט זיין זון ר' אברהם יצחק", en: "R' Dov learning with his son Avraham Yitzchak" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g6", kind: "portraits", src: "./photos/avraham-yitzchak-eisdorfer-portrait.jpg", ratio: "816/1100", title: { yi: `ר' אברהם יצחק אייזדארפער ז"ל`, en: `R' Avraham Yitzchak Eisdorfer z"l` }, caption: { yi: "נאך וועמען אונזער אברהם יצחק הייסט", en: "Avrum Yitzchok's namesake" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g15", kind: "portraits", src: "./photos/yisroel-yosef-hollender.jpg", ratio: "1600/2400", title: { yi: "ישראל יוסף האללענדער", en: "Yisroel Yosef Hollender" }, caption: { yi: "יושע'ס ברודער", en: "Shia's brother" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "g16", kind: "portraits", src: "./photos/mordechai-hollender.jpg", ratio: "1600/2400", title: { yi: "מרדכי האללענדער", en: "Mordechai Hollender" }, caption: { yi: "יושע'ס ברודער", en: "Shia's brother" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "g17", kind: "portraits", src: "./photos/esther-yenta-hollender.jpg", ratio: "1600/2400", title: { yi: "אסתר יענטא האללענדער", en: "Esther Yenta Hollender" }, caption: { yi: "יושע'ס שוועסטער", en: "Shia's sister" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "g19", kind: "portraits", src: "./photos/shmuel-yoel-eisdorfer.jpg", ratio: "1/1", title: { yi: "שמואל יואל אייזדארפער", en: "Shmuel Yoel Eisdorfer" }, caption: { yi: "יהודית'ס ברודער", en: "Yides's brother" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g20", kind: "portraits", src: "./photos/shimon-eisdorfer.jpg", ratio: "667/1000", title: { yi: "שמעון אייזדארפער", en: "Shimon Eisdorfer" }, caption: { yi: "יהודית'ס ברודער", en: "Yides's brother" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g21", kind: "portraits", src: "./photos/yaakov-yosef-eisdorfer.jpg", ratio: "1/1", title: { yi: "יעקב יוסף אייזדארפער", en: "Yaakov Yosef Eisdorfer" }, caption: { yi: "יהודית'ס ברודער", en: "Yides's brother" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g22", kind: "portraits", src: "./photos/chaim-zanvil-hollender.jpg", ratio: "459/1100", title: { yi: "חיים זאנוויל האללענדער", en: "Chaim Zanvil Hollender" }, caption: { yi: "יושע'ס ברודער", en: "Shia's brother" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "g23", kind: "portraits", src: "./photos/moshe-hollender.jpg", ratio: "488/1100", title: { yi: "משה האללענדער", en: "Moshe Hollender" }, caption: { yi: "יושע'ס ברודער", en: "Shia's brother" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "g7", kind: "documents", src: "./photos/1946-debrecen-birth-cert.jpg", ratio: "1100/761", title: { yi: "1946 געבורטס-שיין פון דעברעצין", en: "1946 Debrecen Birth Certificate" }, caption: { yi: "אפריל 22, 1946, אברהם יצחק (טיבאר) אייזדארפער", en: "Apr 22, 1946, Avraham Yitzchak (Tibor) Eisdorfer" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g8", kind: "documents", src: "./photos/1962-wagner-telegram.jpg", ratio: "1100/886", title: { yi: "1962 טעלעגראמע פון מעיאר וואגנער", en: "1962 NYC Mayor Wagner Telegram" }, caption: { yi: `ניחום אבלים נאך ר' דוב אייזדארפער הי\"ד`, en: `Condolence telegram after R' Dov Eisdorfer הי\"ד` }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g9", kind: "places", src: "./photos/debrecen-32-simonffy-house.jpg", ratio: "1100/624", title: { yi: "32a Simonffy utca, דעברעצין", en: "32a Simonffy utca, Debrecen" }, caption: { yi: "דאס הויז וואו ר' אברהם יצחק איז געבוירן", en: "The family house in Debrecen, Hungary" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g10", kind: "matzeivos", src: "./photos/matzeiva-r-dov-eisdorfer-10713.jpg", ratio: "825/1100", title: { yi: `מצבה: ר' דוב אייזדארפער הי\"ד`, en: `Matzeiva: R' Dov Eisdorfer הי\"ד` }, caption: { yi: `כ' תשרי תשכ\"ג (#10713)`, en: "20 Tishrei 5723 (#10713)" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    { id: "g11", kind: "matzeivos", src: "./photos/matzeiva-chaim-zafir-184.jpg", ratio: "491/1100", title: { yi: `מצבה: ר' חיים זאפיר ז"ל`, en: `Matzeiva: R' Chaim Zafir z"l` }, caption: { yi: 'קרית יואל (#184), כ"א סיון תשס"ד', en: "Kiryas Yoel (#184), 21 Sivan 5764" }, branch: { yi: "זאפיר", en: "Zafir" } },
    { id: "g12", kind: "matzeivos", src: "./photos/matzeiva-sarah-hollender-1211.jpg", ratio: "551/1100", title: { yi: "מצבה: שרה האללענדער (פריעדמאן) ע\"ה", en: "Matzeiva: Sarah Hollender (Friedman) a\"h" }, caption: { yi: 'קרית יואל (#1211), כ"ו ניסן תשע"ה', en: "Kiryas Yoel (#1211), 26 Nissan 5775" }, branch: { yi: "האללענדער", en: "Hollender" } },
    { id: "g13", kind: "matzeivos", src: "./photos/matzeiva-laks-1793.jpg", ratio: "544/1100", title: { yi: `מצבה: ר' יהוסף לאקס (הזכרה פאר ר' אברהם דוד הי\"ד)`, en: `Matzeiva: R' Yehosef Laks (memorializing R' Avraham David הי\"ד)` }, caption: { yi: 'קרית יואל (#1793), י"ח אלול תש"ד', en: "Kiryas Yoel (#1793), 18 Elul 5704" }, branch: { yi: "לאקס", en: "Laks" } },
    { id: "g14", kind: "matzeivos", src: "./photos/matzeiva-rachel-eisdorfer-1103.jpg", ratio: "578/1100", title: { yi: 'מצבה: באבע רחל אייזדארפער ע"ה', en: 'Matzeiva: Bubby Rachel Eisdorfer a"h' }, caption: { yi: 'קרית יואל (#1103), כ"ד ניסן תשע"ג', en: "Kiryas Yoel (#1103), 24 Nissan 5773" }, branch: { yi: "אייזדארפער", en: "Eisdorfer" } },
    {"id": "g34", "kind": "portraits", "src": "./photos/zalmen-leib-waldman.jpg", "ratio": "1/1", "people": ["zalmen-leib-waldman"], "title": {"yi": "ר' זלמן לייב וואלדמאן הי\"ד", "en": "R' Zalmen Leib Waldman הי\"ד"}, "caption": {"yi": "געבוירן 1888 אין ביסטריץ, רומעניע, אומגעקומען אין אוישוויץ 1944", "en": "Born 1888 in Bistritz, Romania, murdered in Auschwitz 1944"}, "branch": {"yi": "וואלדמאן", "en": "Waldman"}},
    {"id": "g35", "kind": "portraits", "src": "./photos/chaya-perel-waldman.jpg", "ratio": "1/1", "people": ["zalmen-leib-waldman"], "title": {"yi": "חיה פערל וואלדמאן (גרינבוים) הי\"ד", "en": "Chaya Perel Waldman (Greenbaum) הי\"ד"}, "caption": {"yi": "געבוירן 8 אקטאבער 1882 אין האדנאנאש, אונגארן, אומגעקומען אין אוישוויץ 1944", "en": "Born October 8, 1882 in Hajdúnánás, Hungary, murdered in Auschwitz 1944"}, "branch": {"yi": "וואלדמאן", "en": "Waldman"}},
    {"id": "g36", "kind": "portraits", "src": "./photos/yides-deutsch-waldman.jpg", "ratio": "1/1", "people": ["chaim-waldman"], "title": {"yi": "יהודית (דייטש) וואלדמאן ע\"ה", "en": "Yides (Deutsch) Waldman a\"h"}, "caption": {"yi": "געבוירן 20 מערץ 1912 אין סיגעט, רומעניע, נפטר געווארן 9 אויגוסט 1991 אין מאנטרעאל", "en": "Born March 20, 1912 in Sighet, Romania, passed away August 9, 1991 in Montreal"}, "branch": {"yi": "וואלדמאן", "en": "Waldman"}},
    {"id": "g37", "kind": "portraits", "src": "./photos/mordechai-grunbaum.jpg", "ratio": "1/1", "people": ["mordechai-grunbaum"], "title": {"yi": "מרדכי (מארצעל) גרינבוים ז\"ל", "en": "Mordechai (Marczell) Grünbaum z\"l"}, "caption": {"yi": "געבוירן 1824 אין טעגלאש, אונגארן, נפטר געווארן 1 אקטאבער 1909, באערדיגט אין האדנאנאש", "en": "Born 1824 in Téglás, Hungary, passed away October 1, 1909, buried in Hajdúnánás"}, "branch": {"yi": "גרינבוים", "en": "Greenbaum"}},
    {"id": "g33", "kind": "portraits", "src": "./photos/chaim-waldman.jpg", "ratio": "1/1", "people": ["chaim-waldman"], "title": {"yi": "ר' חיים וואלדמאן", "en": "R' Chaim Waldman"}, "caption": {"yi": "געבוירן 31 דעצעמבער 1913 אין מיהאפאלווא, רומעניע", "en": "Born December 31, 1913 in Mihafolvo, Romania"}, "branch": {"yi": "וואלדמאן", "en": "Waldman"}},
    {"id": "g32", "kind": "matzeivos", "src": "./photos/matzeiva-simcha-waldman-2339.jpg", "ratio": "1300/2600", "people": ["fraida-breuer", "chaim-waldman"], "title": {"yi": "מצבה: ר' שמחה וואלדמאן ז\"ל", "en": "Matzeiva: R' Simcha Waldman z\"l"}, "caption": {"yi": "קרית יואל (#2339), ט' ניסן תשע\"ו, בן הרה\"ח ר' חיים וואלדמאן ז\"ל, שם אמו יהודית", "en": "Kiryas Yoel (#2339), 9 Nissan 5776, son of R' Chaim Waldman z\"l, mother's name Yides"}, "branch": {"yi": "ברייער", "en": "Breier"}},
    {"id": "g38", "kind": "matzeivos", "src": "./photos/matzeiva-mordechai-tzvi-weiss.jpg", "ratio": "2014/4650", "people": ["mordechai-hersh-weiss"], "title": {"yi": "מצבה: ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל", "en": "Matzeiva: R' Mordechai Tzvi (Hersh) HaKohen Weiss z\"l"}, "caption": {"yi": "קרית יואל (ב 12 - 41), י\"א תשרי תשנ\"ו, בן הרה\"ח ר' יוסף חיים הכהן ווייס, פון סאטמאר", "en": "Kiryas Yoel (ב 12 - 41), 11 Tishrei 5756, son of R' Yosef Chaim HaKohen Weiss, from Satmar"}, "branch": {"yi": "האללענדער · ווייס", "en": "Hollender · Weiss"}},
    {"id": "g39", "kind": "matzeivos", "src": "./photos/matzeiva-breindel-leah-weiss.jpg", "ratio": "2507/4873", "people": ["mordechai-hersh-weiss"], "title": {"yi": "מצבה: בריינדל לאה ווייס (גוטמאן) ע\"ה", "en": "Matzeiva: Breindel (Brandel) Leah Weiss (Guttman) a\"h"}, "caption": {"yi": "קרית יואל (א 30 - 40), י\"א סיון תשנ\"ח, בת ר' יצחק גוטמאן, שם אמה פרומעט", "en": "Kiryas Yoel (א 30 - 40), 11 Sivan 5758, daughter of R' Yitzchok Guttman, mother's name Frimet"}, "branch": {"yi": "האללענדער · ווייס", "en": "Hollender · Weiss"}},
    {"id":"g24","kind":"portraits","src":"./photos/noda-biyehuda-portrait.jpg","ratio":"190/210","people":["h8e"],"title":{"yi":"הגה\"ק בעל נודע ביהודה (ר' יחזקאל לנדא זצ\"ל)","en":"The Noda BiYehuda (R' Yechezkel Landau zt\"l)"},"caption":{"yi":"היסטארישע גראווירונג פון 18טן יארהונדערט (וויקימעדיא, רשות הרבים)","en":"Authentic 18th-century historical engraving (Wikimedia Commons, Public Domain)"},"branch":{"yi":"לאקס / צדיקים","en":"Laks / Tzadikim"}},
    {"id":"g25","kind":"places","src":"./photos/buczacz-great-synagogue.jpg","ratio":"960/1299","people":["buczacz-rav"],"title":{"yi":"די גרויסע שול אין בוטשאטש (פאר דער מלחמה)","en":"The Great Synagogue of Buczacz (pre-war)"},"caption":{"yi":"וואו דער בוטשאטשער רב זי\"ע האט געדינט אלס רב (וויקימעדיא, רשות הרבים)","en":"Where the Buczacz Rav zt\"l served as Rav (Wikimedia Commons, Public Domain)"},"branch":{"yi":"בוטשאטש","en":"Buczacz"}},
    {"id":"g26","kind":"documents","src":"./photos/eshel-avraham-1906-title.jpg","ratio":"469/664","people":["buczacz-rav"],"title":{"yi":"שער-בלאט פון ספר אשל אברהם (בוטשאטש, תרס\"ו / 1906)","en":"Title page of Eshel Avraham (Buczacz, 1906)"},"caption":{"yi":"פונעם בוטשאטשער רב זי\"ע, געדרוקט אין בוטשאטש (HebrewBooks #14125)","en":"By the Buczacz Rav zt\"l, printed in Buczacz (HebrewBooks #14125)"},"branch":{"yi":"בוטשאטש","en":"Buczacz"}},
    {"id":"g27","kind":"documents","src":"./photos/daas-kedoshim-1871-title.jpg","ratio":"771/1228","people":["buczacz-rav"],"title":{"yi":"שער-בלאט פון ספר דעת קדושים (לעמבערג, תרל\"א / 1871)","en":"Title page of Da'as Kedoshim (Lemberg, 1871)"},"caption":{"yi":"פונעם בוטשאטשער רב זי\"ע, געדרוקט אין לעמבערג (HebrewBooks #37192)","en":"By the Buczacz Rav zt\"l, printed in Lemberg (HebrewBooks #37192)"},"branch":{"yi":"בוטשאטש","en":"Buczacz"}},
    {"id":"g28","kind":"documents","src":"./photos/yosher-divrei-emes-1905-title.jpg","ratio":"419/601","people":["h8a"],"title":{"yi":"שער-בלאט פון ספר יושר דברי אמת און נזירת שמשון (מונקאטש, 1905)","en":"Title page of Yosher Divrei Emes & Neziros Shimshon (Munkacs, 1905)"},"caption":{"yi":"פון הרה\"ק ר' משולם פייבוש מזבארוז און זיין זון ר' שמשון (HebrewBooks #46809)","en":"By R' Meshulam Feivish of Zbarazh & his son R' Shimshon (HebrewBooks #46809)"},"branch":{"yi":"לאקס / צדיקים","en":"Laks / Tzadikim"}},
    {"id":"g29","kind":"documents","src":"./photos/tosafos-yom-tov-1615-title.png","ratio":"633/849","people":["h8b"],"title":{"yi":"ערשטע דרוק פון תוספות יום טוב (פראג, שע\"ה / 1615)","en":"First-edition title page of Tosafos Yom Tov (Prague, 1615)"},"caption":{"yi":"משניות סדר זרעים מיטן פירוש פונעם תוספות יום טוב (וויקימעדיא, רשות הרבים)","en":"Mishnayos Zeraim with the Tosafos Yom Tov commentary (Wikimedia Commons, Public Domain)"},"branch":{"yi":"לאקס / צדיקים","en":"Laks / Tzadikim"}},
    {"id":"g30","kind":"places","src":"./photos/maharal-altneuschul-prague.jpg","ratio":"960/666","people":["w_mah"],"title":{"yi":"די אלטניישול אין פראג (שול פונעם מהר\"ל)","en":"The Altneuschul (Old New Synagogue) in Prague"},"caption":{"yi":"די היסטארישע שול וואו דער מהר\"ל מפראג זי\"ע האט געדינט (וויקימעדיא, CC BY-SA)","en":"Historic synagogue where the Maharal of Prague zt\"l served (Wikimedia Commons, CC BY-SA)"},"branch":{"yi":"וועבער / צדיקים","en":"Weber / Tzadikim"}},
    {"id":"g31","kind":"places","src":"./photos/rema-synagogue-krakow.jpg","ratio":"960/524","people":["w_rema"],"title":{"yi":"די רמ\"א שול אין קראקא (געבויט 1553)","en":"The Rema Synagogue in Krakow (built 1553)"},"caption":{"yi":"שול פון רבינו הרמ\"א זצ\"ל אין קאזימיעזש, קראקא (וויקימעדיא, CC BY-SA)","en":"Synagogue of the Rema zt\"l in Kazimierz, Krakow (Wikimedia Commons, CC BY-SA)"},"branch":{"yi":"וועבער / צדיקים","en":"Weber / Tzadikim"}},
    {"id": "n01", "kind": "portraits", "src": "./photos/r-berl-eisdorfer-family.jpg", "ratio": "1598/2048", "people": ["dov-eisdorfer", "rachel-eisdorfer"], "title": {"yi": "ר' בערל (דוב) אייזדארפער הי\"ד מיט זיין ווייב באבע רחל און די קינדער", "en": "R' Berl (Dov) Eisdorfer הי\"ד with his wife Bubby Rachel and the children"}},
    {"id": "n02", "kind": "portraits", "src": "./photos/r-berl-eisdorfer-family-indoors.jpg", "ratio": "442/478", "people": ["dov-eisdorfer", "rachel-eisdorfer"], "title": {"yi": "ר' בערל אייזדארפער הי\"ד און באבע רחל מיט א טאכטער", "en": "R' Berl Eisdorfer הי\"ד and Bubby Rachel with a daughter"}},
    {"id": "n03", "kind": "portraits", "src": "./photos/r-berl-eisdorfer-with-wife-and-son.jpg", "ratio": "682/489", "people": ["dov-eisdorfer", "rachel-eisdorfer", "avraham-yitzchak-eisdorfer"], "title": {"yi": "ר' בערל (דוב) אייזדארפער הי\"ד מיט זיין ווייב באבע רחל און די קינדער", "en": "R' Berl (Dov) Eisdorfer הי\"ד with his wife Bubby Rachel and the children"}},
    {"id": "n04", "kind": "portraits", "src": "./photos/r-berl-eisdorfer-at-meeting.jpg", "ratio": "701/477", "people": ["dov-eisdorfer"], "title": {"yi": "זיידע ר' בערל ביי א מיטינג", "en": "Zeide R' Berl at a meeting"}},
    {"id": "n05", "kind": "portraits", "src": "./photos/r-berl-eisdorfer-in-shop.jpg", "ratio": "632/385", "people": ["dov-eisdorfer"], "title": {"yi": "זיידע ר' בערל אין געשעפט מיט זיין שוואגער אהרן שמואל שמולעוויטש", "en": "Zeide R' Berl in the shop with his brother-in-law Aharon Shmuel Shmulevitz"}},
    {"id": "n06", "kind": "portraits", "src": "./photos/yachet-with-father-avraham-yuda-weber.jpg", "ratio": "1600/1067", "people": ["weber-yichus", "yachet-eisdorfer"], "title": {"yi": "באבע יכט מיט איר טאטע ר' אברהם יודא וועבער ז\"ל", "en": "Bubby Yachet with her father R' Avraham Yuda Weber z\"l"}},
    {"id": "n07", "kind": "portraits", "src": "./photos/shlomo-zev-breier-with-chaim-waldman.jpg", "ratio": "1175/944", "people": ["shlomo-zev-breuer", "chaim-waldman"], "title": {"yi": "ר' שלמה זאב ברייער ז\"ל מיט זיין שווער ר' חיים וואלדמאן", "en": "R' Shlomo Zev Breier z\"l with his father-in-law R' Chaim Waldman"}},
    {"id": "n08", "kind": "portraits", "src": "./photos/shlomo-zev-breier-chosson.jpg", "ratio": "672/666", "people": ["shlomo-zev-breuer", "moshe-bracha-breuer"], "title": {"yi": "חתן ר' שלמה ברייער", "en": "The chosson R' Shlomo Breier"}, "caption": {"yi": "חתן איז ר' שלמה ברייער, זיין פאטער ר' משה מיט ווייסע בארד אינטערן חתן, פאפא רב ויחי יוסף רעכטע זייט, לינקע זייט סאטמאר סיגעט רב בעל ברך משה", "en": "The chosson is R' Shlomo Breier, his father R' Moshe with the white beard behind the chosson, the Pupa Rav Vayechi Yosef on the right side, on the left side the Satmar-Sighet Rav, author of Berach Moshe"}},
    {"id": "n09", "kind": "portraits", "src": "./photos/moshe-dov-eisdorfer-with-avrum-yitzchok.jpg", "ratio": "1200/1600", "people": ["avrum-yitzchok"], "title": {"yi": "ר' משה דוב אייזדארפער מיט אברהם יצחק", "en": "R' Moshe Dov Eisdorfer with Avrum Yitzchok"}},
    {"id": "n11", "kind": "portraits", "src": "./photos/bracha-eidel-breier-booklet-page.jpg", "ratio": "1525/2001", "people": ["moshe-bracha-breuer"], "title": {"yi": "ברכה איידל ברייער ע\"ה, זייט פון ספר זכרון", "en": "Bracha Eidel Breier a\"h, page from the memorial booklet"}},
    {"id": "n12", "kind": "portraits", "src": "./photos/bracha-eidel-and-feiga-booklet-page.jpg", "ratio": "1477/2009", "people": ["moshe-bracha-breuer", "b4b"], "title": {"yi": "ברכה איידל ברייער ע\"ה אלס מיידל, און איר מאמע פייגא (נידערמאן) ליכטמאן ע\"ה", "en": "Bracha Eidel Breier a\"h as a girl, and her mother Feiga (Niederman) Lichtman a\"h"}},
    {"id": "n14", "kind": "portraits", "src": "./photos/moshe-breier-booklet-page.jpg", "ratio": "1941/1463", "people": ["moshe-bracha-breuer"], "title": {"yi": "ר' משה ברייער ז\"ל, זייט פון ספר זכרון", "en": "R' Moshe Breier z\"l, page from the memorial booklet"}},
    {"id": "n15", "kind": "matzeivos", "src": "./photos/matzeiva-feiga-lichtman.jpg", "ratio": "757/1600", "people": ["b4b"], "title": {"yi": "מצבה: פייגא (נידערמאן) ליכטמאן ע\"ה", "en": "Matzeiva: Feiga (Niederman) Lichtman a\"h"}, "caption": {"yi": "נפטרה כ\"ה אדר א' תשי\"ז", "en": "Passed away 25 Adar I 5717"}},
    {"id": "n16", "kind": "matzeivos", "src": "./photos/matzeiva-ruchel-weber.jpg", "ratio": "1110/1400", "people": ["weber-yichus"], "title": {"yi": "מצבה: רחל וועבער (טעללער) ע\"ה", "en": "Matzeiva: Ruchel Weber (Teller) a\"h"}, "caption": {"yi": "בת מוה\"ר יחזקאל משולם טעללער ז\"ל מק\"ק קאלוב - נאפקאר, אשת ר' אברהם יהודה וועבער ז\"ל", "en": "Daughter of R' Yechezkel Meshulam Teller z\"l of Kalov - Napkor, wife of R' Avraham Yehuda Weber z\"l"}},
    {"id": "n17", "kind": "matzeivos", "src": "./photos/matzeiva-mordechai-grunbaum.jpg", "ratio": "924/1217", "people": ["mordechai-grunbaum"], "title": {"yi": "מצבה: מרדכי (מארצעל) גרינבוים ז\"ל", "en": "Matzeiva: Mordechai (Marczell) Grünbaum z\"l"}},
    {"id": "n18", "kind": "matzeivos", "src": "./photos/matzeiva-pinchas-samatarer.jpg", "ratio": "1238/1600", "people": ["w_rap"], "title": {"yi": "מצבה: ר' פנחס אריה הכהן ראפופרט זצ\"ל (ר' פנחס סאמאטארער)", "en": "Matzeiva: R' Pinchas Aryeh HaKohen Rapoport zt\"l (R' Pinchas Samatarer)"}},
    {"id": "n19", "kind": "matzeivos", "src": "./photos/matzeiva-pinchas-samatarer-ohel.jpg", "ratio": "1200/1600", "people": ["w_rap"], "title": {"yi": "דער אוהל פון ר' פנחס סאמאטארער זצ\"ל", "en": "The ohel of R' Pinchas Samatarer zt\"l"}},
    {"id": "n20", "kind": "matzeivos", "src": "./photos/pinchas-samatarer-restoration-plaque.jpg", "ratio": "1080/1920", "people": ["w_rap", "moshe-dov-eisdorfer"], "title": {"yi": "טאוול: הרחבת אהל הגג מעל ציון הישמח משה והעמדת מקום להדלקת הנרות", "en": "Plaque: expansion of the roof of the Yismach Moshe's ohel and setting up a candle-lighting area"}, "caption": {"yi": "לע\"נ ר' פנחס סאמאטארער זצ\"ל, נדבת נכדו ר' משה דוב בן יכט אייזדארפער", "en": "Next to R' Pinchas Samatarer's kever, l'ilui nishmas R' Pinchas Samatarer zt\"l, donated by his descendant R' Moshe Dov ben Yachet Eisdorfer"}},
    {"id": "n21", "kind": "matzeivos", "src": "./photos/matzeiva-yechezkel-meshulam-teller.jpg", "ratio": "1536/2048", "people": ["w_tel2"], "title": {"yi": "מצבה פון ר' יחזקאל משולם טעללער זצ\"ל, אב\"ד נירמאדע, בן ר' אליהו טעללער זצ\"ל, אין נירמאדע", "en": "Matzeiva of R' Yechezkel Meshulam Teller zt\"l, Av Beis Din of Nyirmada, son of R' Eliyahu Teller zt\"l, in Nyirmada"}},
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
                    "yi": "ר' אליקים צבי (געציל) ז\"ל און שרה (פריעדמאן) האללענדער ע\"ה",
                    "en": "R' Elyakim Tzvi (Getzil) z\"l & Sarah (Friedman) Hollender a\"h"
                  },
                  "tag": {
                    "yi": "ראחאוו · פריעדמאן",
                    "en": "Rahov · Friedman"
                  }
                }
              },
              {
                "beside": true,
                "tracks": [
                  [
                    {
                      "node": {
                        "key": "h_ym",
                        "person": "yisrael-moshe-hollender",
                        "name": {
                          "yi": "ר' ישראל משה און אלטא מענצא גאלדא האללענדער הי\"ד",
                          "en": "R' Yisrael Moshe & Alta Mentza Golda Hollender הי\"ד"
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
                            "yi": "ר' יעקב זלמן פריעד ז\"ל",
                            "en": "R' Yaakov Zalman Fried z\"l"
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
                              "yi": "אויף ר' געציל האללענדער'ס מצבה אין קרית יואל שטייט קלאר: אביו ר' ישראל משה בן ר' יעקב זלמן. דער נאמען יעקב זלמן גייט צוריק צוויי דורות פריער אין ראחאוו. לויט די משפחה רעקארדס אויף Geni איז ר' ישראל משה געבוירן געווארן פריעד, און ר' יעקב זלמן איז פארשריבן אלס יעקב זלמן פריעד. אין דער משפחה געדענקט מען אז דער משפחה נאמען איז פון אנפאנג געווען פריעד, און אז ארום די מלחמה האט מען עס געטוישט אויף האללענדער.",
                              "en": "Confirmed directly on R' Getzil Hollender's Kiryas Yoel matzeiva: his father was R' Yisrael Moshe ben R' Yaakov Zalman. The name Yaakov Zalman goes back two generations earlier in Rahov. Family records on Geni list R' Yisrael Moshe as born Fried, with R' Yaakov Zalman recorded as Jacob Zalman Fried. The family remembers that the name was originally Fried and was changed to Hollender around the time of the war."
                            }
                          }
                        },
                        {
                          "key": "h_am",
                          "name": {
                            "yi": "ר' אברהם משה ז\"ל",
                            "en": "R' Avraham Moshe z\"l"
                          },
                          "tag": {
                            "yi": "דור 6",
                            "en": "Gen 6"
                          },
                          "detail": {
                            "role": {
                              "yi": "טאטע פון אלטא מענצא גאלדא האללענדער הי\"ד",
                              "en": "Father of Alta Mentza Golda Hollender הי\"ד"
                            },
                            "story": {
                              "yi": "אויף ר' געציל האללענדער'ס מצבה אין קרית יואל שטייט קלאר: אמו אלטא מענצא גאלדא בת ר' אברהם משה. לויט די משפחה רעקארדס איז ר' אברהם משה געווען א שפינדל, און זיין ווייב האט געהייסן חיה דבורה.",
                              "en": "Confirmed directly on R' Getzil Hollender's Kiryas Yoel matzeiva: his mother was Alta Mentza Golda bas R' Avraham Moshe. Family records list R' Avraham Moshe as a Schpindel, and his wife was Chaya Devorah."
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
                          "yi": "ר' מרדכי פריעדמאן ז\"ל און גיטל (לאקס)",
                          "en": "R' Mordechai Friedman z\"l & Gittel (Laks)"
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
                            "yi": "ר' מרדכי פריעדמאן, דער שוחט, און זיין ווייב גיטל (לאקס). זיין אור-אור-אייניקל מרדכי האללענדער, זון פון ר' מתתיהו דוב, הייסט נאך אים. גיטל איז געווען א טאכטער פון המקובל ר' אברהם דוד לאקס הי\"ד, און אזוי פארבינדט זיך די האללענדער משפחה צו די לאקס און צום בוטשאטשער רב. ר' מרדכי פריעדמאן האט געלעבט ארום 1902 ביז 2002 אין ניו יארק. גיטל (אויך פארשריבן גיטי, לאקס) איז געווען א טאכטער פון ר' אברהם דוד ווארמאן-לאקס הי\"ד און חיה רחל (קירשנבוים).",
                            "en": "R' Mordechai Friedman, the shochet, and his wife Gittel (Laks). His great-great-grandson Mordechai Hollender, son of R' Matisyahu Dov, is named after him. Gittel was a daughter of Mekubal R' Avraham David Laks הי\"ד, which connects the Hollender family to the Laks and the Buczacz Rav. R' Mordechai Friedman lived from about 1902 to 2002 in New York. Gittel (also recorded as Gitty, Laks) was a daughter of R' Avraham Dovid Wahrman-Lax הי\"ד and Chaya Ruchel (Kirshenbaum)."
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
                          "yi": "ר' מרדכי צבי לאקס ז\"ל",
                          "en": "R' Mordechai Tzvi Laks z\"l"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' אברהם דוד לאקס",
                            "en": "Father of R' Avraham David Laks"
                          },
                          "story": {
                            "yi": "פארשריבן אויפן שלשלת היחוסין בלאט פון ר' יהוסף לאקס.",
                            "en": "Recorded on R' Yehosef Laks's lineage sheet."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h6",
                        "person": "yisrael-dov-laks",
                        "name": {
                          "yi": "ר' ישראל דוב לאקס ז\"ל",
                          "en": "R' Yisrael Dov Laks z\"l"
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
                          "yi": "★ ר' שמשון (נזירות שמשון), ★ ר' משולם פייבוש מזבארוז (יושר דברי אמת)",
                          "en": "★ R' Shimshon (Neziros Shimshon), ★ R' Meshulam Feivish of Zbarazh"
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
                          "yi": "★ בעל תוספות יום טוב, ★ ר' יהודה החסיד",
                          "en": "★ Tosafos Yom Tov, ★ R' Yehuda HeChasid"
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
                          "yi": "★ ר' מרדכי מקרעמניץ, ★ המגיד מזלאטשאוו",
                          "en": "★ R' Mordechai of Kremnitz, ★ The Zlotchover Maggid"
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
                          "yi": "★ ר' מאיר, ר' אהרן לייב און ר' מאיר הגדול מפרעמישלאן, ★ סמ\"ק",
                          "en": "★ R' Meir, R' Aharon Leib & R' Meir HaGadol of Premishlan, ★ Semak"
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
                    "yi": "ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל און בריינדל לאה (גוטמאן) ע\"ה",
                    "en": "R' Mordechai Tzvi (Hersh) Weiss z\"l & Breindel Leah (Guttman) a\"h"
                  }
                }
              },
              {
                "beside": true,
                "tracks": [
                  [
                    {
                      "node": {
                        "key": "h4b",
                        "name": {
                          "yi": "ר' יוסף חיים הכהן ווייס ז\"ל און פייגא (האניג) ווייס ע\"ה",
                          "en": "R' Yosef Chaim HaKohen Weiss z\"l & Faiga (Honig) Weiss a\"h"
                        },
                        "detail": {
                          "role": {
                            "yi": "אור-עלטער-עלטער-זיידע און באבע (ווייס)",
                            "en": "3x Great-grandparents (Weiss)"
                          },
                          "story": {
                            "yi": "טאטע און מאמע פון ר' מרדכי צבי (הערש) הכהן ווייס פון סאטמאר. פייגא איז געווען א טאכטער פון ר' אלכסנדר אריה און איידא איידל האניג, און ר' יוסף חיים איז געווען זיין איידעם. זיידע און באבע פון פרומעט האללענדער (ווייס). אין דעם הספד אין דער אידישער צייטונג אויף זייער זון ר' מרדכי הערש ווערט זיין טאטע ר' יוסף חיים ז\"ל אנגערופן \"דער ארויסגעבער פון דעם קובץ 'מגד ירחים' אין סאטמאר\".",
                            "en": "Father and mother of R' Mordechai Tzvi (Hersh) HaKohen Weiss of Satmar. Faiga was a daughter of R' Alexander Aryeh & Ida Idel Honig, and R' Yosef Chaim was his son-in-law. Grandparents of Frimet Hollender (Weiss). The Yiddish newspaper obituary for their son R' Mordechai Hersh calls his father R' Yosef Chaim z\"l \"the publisher of the journal 'מגד ירחים' in Satmar\"."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "h5b-hn",
                        "name": {
                          "yi": "ר' אלכסנדר אריה און איידא איידל האניג",
                          "en": "R' Alexander Aryeh & Ida Idel Honig"
                        },
                        "detail": {
                          "role": {
                            "yi": "עלטערן פון פייגא ווייס (האניג)",
                            "en": "Parents of Faiga Weiss (Honig)"
                          },
                          "story": {
                            "yi": "ר' אלכסנדר אריה הכהן האניג ז\"ל און איידא איידל האניג ע\"ה זענען געווען די עלטערן פון פייגא ווייס (האניג) ע\"ה, לויט Geni. זיי זענען די עלטערן פון דער מאמע פון ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל.",
                            "en": "R' Alexander Aryeh Honig HaCohen z\"l and Ida Idel Honig a\"h were the parents of Faiga Weiss (Honig) a\"h, according to Geni. They are the maternal grandparents of R' Mordechai Tzvi (Hersh) HaKohen Weiss z\"l."
                          }
                        }
                        }
                    }
                  ],
                  [
                    {
                      "node": {
                        "key": "h4b-g",
                        "name": {
                          "yi": "ר' יצחק ז\"ל און פרומעט גוטמאן ע\"ה",
                          "en": "R' Yitzchok z\"l & Frimet Guttman a\"h"
                        },
                        "detail": {
                          "role": {
                            "yi": "אור-עלטער-עלטער-זיידע און באבע (גוטמאן)",
                            "en": "3x Great-grandparents (Guttman)"
                          },
                          "story": {
                            "yi": "זיידע און באבע פון פרומעט האללענדער (ווייס). פרומעט הייסט נאך איר באבע פרומעט גוטמאן.",
                            "en": "Grandparents of Frimet Hollender (Weiss). Frimet is named after her grandmother Frimet Guttman."
                          }
                        }
                      }
                    }
                  ]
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
                    "yi": "ר' חיים ז\"ל און באבא חיה שרה (גראס) זאפיר ע\"ה",
                    "en": "R' Chaim z\"l & Baba Chaya Sarah (Gross) Zafir a\"h"
                  }
                }
              },
              {
                "beside": true,
                "tracks": [
                  [
                    {
                      "node": {
                          "key": "z4a",
                          "name": {
                            "yi": "ר' אפרים צבי ז\"ל און העניא זאפיר ע\"ה",
                            "en": "R' Ephraim Tzvi z\"l & Henya Zafir a\"h"
                          },
                          "detail": {
                            "role": {
                              "yi": "עלטערן פון ר' חיים זאפיר",
                              "en": "Parents of R' Chaim Zafir"
                            },
                            "story": {
                              "yi": "ר' אפרים צבי זאפיר און זיין ווייב העניא, די עלטערן פון ר' חיים זאפיר (פון דער מצבה אין קרית יואל #184). ר' דוד דוב זאפיר'ס בכור אפרים צבי טראגט זיין נאמען. לויט די משפחה רעקארדס האט ר' אפרים צבי פריער געהייסן זאפרין, און איז נפטר געווארן אין 1929. העניא (בערקאוויטש) איז נפטר געווארן אין 1940. אויף א יד ושם בלאט פאר אפרים צבי זאפיר פון קארולי, וואס אליעזר זאב זאפיר האט אריינגעגעבן, שטייט אז ער איז געווען א זון פון דוד דוב, זיין ווייב העניא, און אז ער איז אומגעקומען הי\"ד.",
                              "en": "R' Ephraim Tzvi Zafir and his wife Henya, parents of R' Chaim Zafir (confirmed on Kiryas Yoel matzeiva #184). R' Dovid Dov Zafir's eldest son Ephraim Tzvi carries his name. Family records show R' Ephraim Tzvi was born Zafrin, and he passed away in 1929. Henya (Berkovitz) passed away in 1940. A Yad Vashem page for Efraim Tzvi Zafir of Carei, submitted by Eliezer Zeev Zafir, lists him as the son of David Dov, married to Henia, and says he perished הי\"ד."
                            }
                          }
                        }
                    },
                    {
                      "node": {
                        "key": "z4a-dd",
                        "name": {
                          "yi": "ר' דוד דוב זאפיר",
                          "en": "R' Dovid Dov Zafir"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' אפרים צבי זאפיר ז\"ל",
                            "en": "Father of R' Ephraim Tzvi Zafir z\"l"
                          },
                          "story": {
                            "yi": "ר' דוד דוב זאפיר, דער טאטע פון ר' אפרים צבי זאפיר ז\"ל (דער טאטע פון ר' חיים זאפיר). אויף א יד ושם בלאט פאר אפרים צבי זאפיר פון קארולי, וואס אליעזר זאב זאפיר האט אריינגעגעבן, שטייט אז ער איז געווען א זון פון דוד דוב, און זיין ווייב העניא.",
                            "en": "R' Dovid Dov Zafir, father of R' Ephraim Tzvi Zafir z\"l (the father of R' Chaim Zafir). A Yad Vashem page for Efraim Tzvi Zafir of Carei, submitted by Eliezer Zeev Zafir, lists him as the son of David Dov, married to Henia."
                          }
                        }
                      }
                    }
                  ],
                  [
                    {
                      "node": {
                          "key": "z4b",
                          "name": {
                            "yi": "ר' אליעזר זאב (גראס) ז\"ל און חנה פייגא (פאסטערנאק) ע\"ה",
                            "en": "R' Eliezer Zev (Gross) z\"l & Chana Feiga (Pasternak) a\"h"
                          },
                          "detail": {
                            "role": {
                              "yi": "עלטערן פון באבא חיה שרה זאפיר",
                              "en": "Parents of Baba Chaya Sarah Zafir"
                            },
                            "story": {
                              "yi": "ר' אליעזר זאב און חנה פייגא, די עלטערן פון באבא חיה שרה זאפיר ע\"ה (פון דער מצבה אין קרית יואל #784). חנה פייגא האללענדער טראגט איר נאמען. לויט די משפחה רעקארדס איז ר' אליעזר זאב (לאזער) געווען א גראס, און חנה פייגא איז געבוירן געווארן פאסטערנאק.",
                              "en": "R' Eliezer Zev and Chana Feiga, parents of Baba Chaya Sarah Zafir a\"h (Kiryas Yoel matzeiva #784). Chana Faiga Hollender carries her name. Family records give R' Eliezer Zev (Lazer) the surname Gross, and Chana Feiga's family name as Pasternak."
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
                  "key": "z2b",
                  "person": "rivkah-zafir",
                  "name": {
                    "yi": "חיה רבקה (איימער)",
                    "en": "Chaya Rivkah (Eimer)"
                  }
                }
              },
              {
                "node": {
                  "key": "z3b",
                  "person": "yehoshua-esther-eimer",
                  "name": {
                    "yi": "ר' יהושע ז\"ל און אסתר יענטא (שטיינבערגער) איימער ע\"ה",
                    "en": "R' Shia z\"l & Esther Yenta (Steinberger) Eimer a\"h"
                  }
                }
              },
              {
                "beside": true,
                "tracks": [
                  [
                    {
                      "node": {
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
                            "yi": "ר' צבי בן ר' נפתלי איימער הי\"ד און זיין ווייב פייגא (גונצלער) בת ר' יצחק אייזיק הי\"ד, עלטערן פון ר' יהושע איימער. ביידע זענען אומגעקומען על קידוש השם אין אייר תש\"ד (1944), פארשריבן אויף די בני ברק איימער מצבות. אויף ר' יהושע איימער'ס מצבה אין בני ברק שטייט: \"ואמו האה\"ח מ' פייגא בת הרה\"ח ר' יצחק אייזיק, כ\"ח אייר תש\"ד\". אויף יד ושם בלעטער וואס אברהם מרדכי קליין האט אריינגעגעבן, פון נעמען וואס זענען געשריבן אין ספרים, ווערט ר' צבי איימער'ס ווייב, א טאכטער פון ר' יצחק אייזיק (גינצלער), פארשריבן אלס אסתר, אומגעקומען אין אוישוויץ.",
                            "en": "R' Tzvi ben R' Naftali Eimer הי\"ד and his wife Feiga (Gunczler) bas R' Yitzchak Isaac הי\"ד, parents of R' Shia Eimer. Both perished al kiddush Hashem in May 1944, recorded on the Bnei Brak Eimer matzeivos. On R' Shia Eimer's own matzeiva in Bnei Brak it says: \"ואמו האה\"ח מ' פייגא בת הרה\"ח ר' יצחק אייזיק, כ\"ח אייר תש\"ד\", his mother Feiga bas R' Yitzchak Isaac, 28 Iyar 5704. Yad Vashem pages submitted by Avraham Mordechai Klein, from names written in seforim, list Tzvi Eimer's wife, daughter of Yitzchak Isaac (Gintzler), as Ester, murdered at Auschwitz."
                          }
                        }
                      }
                    },
                    {
                      "pair": [
                        {
                          "key": "z6a",
                          "name": {
                            "yi": "ר' נפתלי איימער ז\"ל",
                            "en": "R' Naftali Eimer z\"l"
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
                              "yi": "פארשריבן אויף די איימער מצבות אין בני ברק: ר' צבי בן ר' נפתלי איימער. באבע חיה רבקה זאפיר'ס זון נפתלי טראגט זיין נאמען.",
                              "en": "Recorded on the Bnei Brak Eimer matzeivos: R' Tzvi ben R' Naftali Eimer. Bubby Chaya Rivkah's son Naftali carries his name."
                            }
                          }
                        },
                        {
                          "key": "z6a2",
                          "name": {
                            "yi": "ר' יצחק אייזיק ז\"ל",
                            "en": "R' Yitzchak Isaac z\"l"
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
                              "yi": "פארשריבן אויף די איימער מצבות אין בני ברק: פייגא בת ר' יצחק אייזיק. באבע חיה רבקה זאפיר'ס זון יצחק אייזיק טראגט זיין נאמען.",
                              "en": "Recorded on the Bnei Brak Eimer matzeivos: Feiga bas R' Yitzchak Isaac. Bubby Chaya Rivkah's son Yitzchak Isaac carries his name."
                            }
                          }
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "node": {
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
                          "siblingGroups": [
                        { "title": { "yi": "געשוויסטער פון ר' אברהם צבי שטיינבערגער", "en": "Siblings of R' Avraham Tzvi Steinberger" }, "forParent": "z6b", "siblings": [{"yi": "זאב (וואלף) שטיינבערגער הי\"ד (געבוירן 1881 אין גאניא, סוחר אין דעברעצין, ווייב רבקה (מאנדל))", "en": "Wolf Zeev Steinberger הי\"ד (born 1881 in Ganya, merchant in Debrecen, married Rivka (Mandel))"}, {"yi": "שלמה שטיינבערגער הי\"ד (געבוירן 1883 אין גאניא, מלמד אין נירבאטאר, ווייב רבקה (קאלין))", "en": "Schlomo Steinberger הי\"ד (born 1883 in Ganya, melamed in Nyírbátor, married Rivka (Kalin))"}] },
                        { "title": { "yi": "געשוויסטער פון רבקה (שווארץ) שטיינבערגער", "en": "Siblings of Rivkah (Schwartz) Steinberger" }, "forParent": "z6b2", "siblings": [{"yi": "שמואל צבי (סאמו) שווארץ הי\"ד (געבוירן 1890 אין נירעדהאז, געוואוינט אין נירבאטאר, ווייב שרה (סערענא))", "en": "Samu Shmuel Tzvi Schwarz הי\"ד (born 1890 in Nyíregyháza, lived in Nyírbátor, married Sara (Serena))"}] }
                      ],
                          "role": {
                            "yi": "עלטערן פון אסתר יענטא איימער",
                            "en": "Parents of Esther Yenta Eimer"
                          },
                          "dates": {
                            "yi": "נהרגו עקדה אייר תש\"ד (מאי 1944)",
                            "en": "Murdered in the Holocaust, May 1944"
                          },
                          "story": {
                            "yi": "ר' אברהם צבי שטיינבערגער בן ר' ישראל משה הי\"ד און זיין ווייב רבקה (שווארץ) בת ר' זאב דוב הי\"ד, עלטערן פון אסתר יענטא איימער ע\"ה. ביידע אומגעקומען אין אייר תש\"ד (1944). באבע רבקה זאפיר טראגט איר נאמען. ר' אברהם צבי'ס ציווילער נאמען איז געווען אדאלף. ער איז געבוירן אין 1877 אין גאניא, קארפאטן רוס, און איז געווען א סוחר אין נירבאטאר. ער איז אומגעקומען אין אוישוויץ אין 1944, פארשריבן אויף יד ושם בלעטער וואס זיין זון ישראל משה, וואס האט איבערגעלעבט, און שלמה שטיינבערגער האבן אריינגעגעבן. רבקה (שווארץ) איז געבוירן אין 1882 אין נירעדהאז. אן אנדער יד ושם בלאט שרייבט 1885, אז זי איז געבוירן אין נירבאטאר, און אז איר מאמע האט געהייסן חנה. אויף יד ושם בלעטער פון א קוזין ווערן אויך דערמאנט נאך דריי קינדער: לאגאש (געבוירן 1909), מאנצי (געבוירן 1922), און אראנקא (געבוירן 1923).",
                            "en": "R' Avraham Tzvi Steinberger ben R' Yisrael Moshe הי\"ד and his wife Rivkah (Schwartz) bas R' Zev Dov הי\"ד, parents of Esther Yenta Eimer a\"h. Both perished in May 1944. Bubby Chaya Rivkah Zafir carries her name. R' Avraham Tzvi's civil name was Adolf. He was born in 1877 in Ganya, Carpathian Ruthenia, and was a merchant in Nyírbátor. He was murdered at Auschwitz in 1944, as recorded on Yad Vashem pages submitted by his surviving son Yisrael Moshe and by Shlomo Steinberger. Rivkah (Schwartz) was born in 1882 in Nyíregyháza. Another Yad Vashem page gives 1885, says she was born in Nyírbátor, and names her mother as Chana. A cousin's Yad Vashem pages also mention three more children: Lagosch (born 1909), Manzi (born 1922), and Aranka (born 1923)."
                          }
                        }
                      }
                    },
                    {
                      "pair": [
                        {
                          "key": "z6b",
                          "name": {
                            "yi": "ר' ישראל משה און פריידא שטיינבערגער ז\"ל",
                            "en": "R' Yisrael Moshe & Freida Steinberger z\"l"
                          },
                          "tag": {
                            "yi": "דור 6 · בני ברק מצבה",
                            "en": "Gen 6 · Bnei Brak stone"
                          },
                          "detail": {
                            "role": {
                              "yi": "עלטערן פון ר' אברהם צבי שטיינבערגער הי\"ד",
                              "en": "Parents of R' Avraham Tzvi Steinberger הי\"ד"
                            },
                            "story": {
                              "yi": "פארשריבן אויף אסתר יענטא איימער'ס מצבה אין בני ברק: ר' אברהם צבי בן ר' ישראל משה. אויף יד ושם בלעטער וואס זייער זון ישראל משה, וואס האט איבערגעלעבט, און שלמה שטיינבערגער האבן אריינגעגעבן, ווערן ר' אברהם צבי'ס עלטערן פארשריבן אלס ישראל משה און פריידא.",
                              "en": "Recorded on Esther Yenta Eimer's Bnei Brak matzeiva: R' Avraham Tzvi ben R' Yisrael Moshe. Yad Vashem pages submitted by their surviving son Yisrael Moshe and by Shlomo Steinberger name R' Avraham Tzvi's parents as Yisrael Moshe and Freida."
                            }
                          }
                        },
                        {
                          "key": "z6b2",
                          "name": {
                            "yi": "ר' זאב דוב און חיה שווארץ ז\"ל",
                            "en": "R' Zev Dov & Chaya Schwartz z\"l"
                          },
                          "tag": {
                            "yi": "דור 6 · בני ברק מצבה",
                            "en": "Gen 6 · Bnei Brak stone"
                          },
                          "detail": {
                            "role": {
                              "yi": "עלטערן פון רבקה (שווארץ) הי\"ד",
                              "en": "Parents of Rivkah (Schwartz) הי\"ד"
                            },
                            "story": {
                              "yi": "פארשריבן אויף אסתר יענטא איימער'ס מצבה אין בני ברק: רבקה בת ר' זאב דוב. אויף א יד ושם בלאט וואס זייער אייניקל ישראל משה שטיינבערגער האט אריינגעגעבן, ווערן רבקה'ס עלטערן פארשריבן אלס זאב דוב און חיה. אן אנדער בלאט, פון א קוזין, שרייבט אז איר מאמע האט געהייסן חנה.",
                              "en": "Recorded on Esther Yenta Eimer's Bnei Brak matzeiva: Rivkah bas R' Zev Dov. A Yad Vashem page submitted by their grandson Yisrael Moshe Steinberger names Rivkah's parents as Zeev Dov and Chaya. Another page, submitted by a cousin, names her mother as Chana."
                            }
                          }
                        }
                      ]
                    }
                  ]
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
        "yi": "יהודית'ס זייט",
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
                      "yi": "★ ר' אברהם פנחס און שבע (ראזענבוים) אייזדארפער הי\"ד",
                      "en": "★ R' Avraham Pinchas & Sheva (Rosenbaum) Eisdorfer הי\"ד"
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
                        "yi": "הגה\"צ ר' אברהם פנחס אייזדארפער הי\"ד, מרביץ תורה בק\"ק אונגוואר און פריער שוחט ובודק אין יענקאוויטץ, געבוירן יאנואר 1881 אין אילניצע. זיין ווייב שבע (ראזענבוים) אייזדארפער הי\"ד איז געבוירן געווארן כ' נאוועמבער 1880 (י\"א כסלו תרמ\"א) אין אלשא-האראסטא / אילניצע. זיי האבן חתונה געהאט דעם 17טן פעברואר 1902 (י' אדר א' תרס\"ב) אין אילניצע, און ביידע זענען אומגעקומען צוזאמען דעם 19טן מאי 1944 אין אוישוויץ. זייער אור-אייניקל שבע רבקה חיה ע\"ה הייסט נאך שבע. שבע'ס עלטערן זענען געווען ר' ישעיה מנחם מענדל ראזענבוים און דרעזיל (פריעדמאן) ראזענבוים ע\"ה, און די מעשה פון דרעזיל'ס איינציגע מצבה אין דאמאץ שטייט אין זייער אייגענעם קארטל.",
                        "en": "R' Avraham Pinchas Eisdorfer הי\"ד, Marbitz Torah in Ungvar and earlier shochet in Yankowitz, born January 1881 in Iloncza. His wife Sheva (Rosenbaum) Eisdorfer הי\"ד was born November 20, 1880 (11 Kislev 5641) in Alsó-Harasztó / Iloncza. They married on February 17, 1902 (10 Adar I 5662) in Iloncza, and both were murdered together on May 19, 1944 in Auschwitz. Their great-granddaughter Sheva Rivkah Chaya a\"h is named after Sheva. Sheva's parents were R' Yeshaya Menachem Mendel & Drezil (Friedman) Rosenbaum, and the story of Drezil's lone matzeiva in Damack is told on their own card."
                      },
                      "siblingsTitle": {"yi": "געשוויסטער פון שבע (ראזענבוים)", "en": "Siblings of Sheva (Rosenbaum)"},
                      "siblings": [
                        { "yi": "הערקא ראזענבוים (געבוירן 1873)", "en": "Herko Rosenbaum (born 1873)" },
                        { "yi": "יעטא בראנע (ראטענשטיין) הי\"ד (אומגעקומען 1944)", "en": "Yetta Brane (Rottenstein) הי\"ד (1944)" },
                        { "yi": "חיים אייזיק ראזענבוים הי\"ד (אומגעקומען 1944)", "en": "Chajem Eizik Rosenbaum הי\"ד (1944)" },
                        { "yi": "עזריאל צבי הערשל ראזענבוים הי\"ד (אומגעקומען 1944)", "en": "Ezriel Zvi Hershel Rosenbaum הי\"ד (1944)" },
                        { "yi": "אברהם אליהו ראזענבוים (1886-1887)", "en": "Abraham Elya Rosenbaum (1886-1887)" },
                        { "yi": "לאה רחל (ווייס) הי\"ד (אומגעקומען 1944)", "en": "Leah Rachel (Weiss) הי\"ד (1944)" },
                        { "yi": "יעקב שמואל ראזענבוים הי\"ד (אומגעקומען 1944)", "en": "Yacov Samuel Rosenbaum הי\"ד (1944)" },
                        { "yi": "דוד דוב לייב ראזענבוים הי\"ד (אומגעקומען 1944)", "en": "David Dov Leib Rosenbaum הי\"ד (1944)" }
                      ]
                    }
                  },
                  {
                    "key": "e4",
                    "name": {
                      "yi": "ר' יצחק הלוי לעבאוויטש ז\"ל און לאה (לאקס)",
                      "en": "R' Yitzchak HaLevi Lebovits z\"l & Leah (Laks)"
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
                        "yi": "ר' יצחק הלוי לעבאוויטש מחוסט (זון פון ר' יחיאל מיכל הלוי לעבאוויטש) און לאה (לאקס), די עלטערן פון באבע רחל. לאה איז געווען א טאכטער פון ר' משה לאקס, און אזוי קומט יהודית'ס צד צו ר' ישראל דוב לאקס און צום בוטשאטשער רב.",
                        "en": "R' Yitzchak HaLevi Lebovits of Chust (son of R' Yechiel Michel HaLevi Lebovits) & Leah (Laks), parents of Bubby Rachel. Leah was a daughter of R' Moshe Laks, connecting Yides's side to R' Yisrael Dov Laks and the Buczacz Rav."
                      }
                    }
                  }
                ]
              },
              {
                "tracks": [
                  [
                    { "node": {
                      "key": "e_km",
                      "name": {
                        "yi": "ר' קלונימוס מאיר, ר' אליהו צבי, ר' נתן אברהם אייזדארפער",
                        "en": "R' Kalonymus Meir, R' Eliyahu Tzvi, R' Nosson Avraham Eisdorfer"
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
                          "yi": "דריי עלטערע דורות פון דער אייזדארפער משפחה אויף עמוד 1 פונעם זכרון-בוך: ר' אברהם פנחס בן הרה\"ח ר' קלונימוס מאיר ז\"ל מיולניצא, בן הרה\"ח ר' אליהו צבי ז\"ל, בן הרה\"ח ר' נתן אברהם ז\"ל. ר' קלונימוס מאיר'ס ווייב איז געווען רבקה (פריעדמאן), די מאמע פון ר' אברהם פנחס.",
                          "en": "Three earlier Eisdorfer paternal generations recorded on page 1 of the memorial book: R' Avraham Pinchas, son of R' Kalonymus Meir of Yulnitza, son of R' Eliyahu Tzvi, son of R' Nosson Avraham Eisdorfer. R' Kalonymus Meir's wife was Rivka (Friedman), the mother of R' Avraham Pinchas."
                        }
                      }
                    } },
                    { "node": {
                      "key": "e_ros",
                      "name": {
                        "yi": "ר' ישעיה מנחם מענדל ראזענבוים ז\"ל און דרעזיל (פריעדמאן) ע\"ה",
                        "en": "R' Yeshaya Menachem Mendel & Drezil (Friedman) Rosenbaum"
                      },
                      "tag": {
                        "yi": "אילניצע · דאמאץ",
                        "en": "Iloncza · Damack"
                      },
                      "detail": {
                        "role": {
                          "yi": "עלטערן פון שבע (ראזענבוים) אייזדארפער הי\"ד",
                          "en": "Parents of Sheva (Rosenbaum) Eisdorfer הי\"ד"
                        },
                        "town": {
                          "yi": "אילניצע און דאמאץ",
                          "en": "Iloncza (Ilnice) & Damack"
                        },
                        "story": {
                          "yi": "ר' ישעיה מנחם מענדל ראזענבוים ז\"ל איז געבוירן געווארן ארום 1847, א זון פון ר' שמואל און הני ליבא ראזענבוים, און איז נפטר געווארן ו' אייר תרפ\"ד (10 מאי 1924) אין אילניצע. זיין ווייב דרעזיל (פריעדמאן) ע\"ה איז געבוירן געווארן ארום 1850, א טאכטער פון ר' אברהם אליהו און איטא, און זיי האבן געוואוינט אין אילניצע. דרעזיל איז נפטר געווארן ה' אדר א' תרפ\"ז (7 פעברואר 1927) אין דאמאץ, ווען זי איז געקומען באזוכן איר טאכטער לאה רחל ווייס. אין דאמאץ האבן געוואוינט נאר צוויי אידישע משפחות און עס איז נישט געווען קיין אידישער בית החיים, האט מען איר באערדיגט אינדרויסן פון דעם פארקאן פונעם בית החיים. איבער זעכציג יאר שפעטער, אין 1989, האבן איר אייניקל שרה (אייזדארפער) לאנדא און איר מאן אברהם צבי לאנדא פון ניו יארק געפונען די מצבה און איר צוריק אויפגעשטעלט אזוי ווי זי שטייט היינט. דאס איז די איינציגסטע אידישע מצבה אין דעם גאנצן דארף.",
                          "en": "R' Yeshaya Menachem Mendel Rosenbaum z\"l was born about 1847, a son of R' Shmuel and Hani Lieba Rosenbaum, and passed away on 6 Iyar 5684 (May 10, 1924) in Iloncza. His wife Drezil (Friedman) a\"h was born about 1850, a daughter of R' Avraham Eliyahu and Yitta, and they lived in Iloncza. Drezil passed away on 5 Adar I 5687 (February 7, 1927) in Damack, while she was visiting her daughter Leah Rachel Weiss. Only two Jewish families lived in Damack and there was no Jewish cemetery, so she was buried outside the fence of the cemetery. Over sixty years later, in 1989, her granddaughter Sarah (Eisdorfer) Landau and her husband Avraham Tzvi Landau of New York found the matzeiva and rebuilt it the way it stands today. It is the only Jewish gravestone in the entire village."
                        }
                      }
                    } }
                  ],
                  [
                    { "node": {
                      "key": "e5",
                      "name": {
                        "yi": "ר' משה לאקס ז\"ל",
                        "en": "R' Moshe Laks z\"l"
                      },
                      "detail": {
                        "role": {
                          "yi": "טאטע פון לאה לעבאוויטש",
                          "en": "Father of Leah Lebovits"
                        },
                        "story": {
                          "yi": "דאס זכרון-בוך שרייבט אז ער איז געווען מגזע הגה\"ק בעל נודע ביהודה.",
                          "en": "The memorial book notes he descended from the Noda BiYehuda."
                        }
                      }
                    } }
                  ]
                ],
                "beside": true
              },
              {
                "node": {
                  "key": "e6",
                  "person": "yisrael-dov-laks",
                  "name": {
                    "yi": "ר' ישראל דוב לאקס ז\"ל",
                    "en": "R' Yisrael Dov Laks z\"l"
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
                    "yi": "★ ר' אברהם דוד, ★ ר' ישראל ליב וואהרמאן",
                    "en": "★ R' Avraham David, ★ R' Yisrael Leib Wahrmann"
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
                    "yi": "★ ר' אברהם יודא ז\"ל און רחל (טעללער) וועבער ע\"ה",
                    "en": "★ R' Avraham Yuda z\"l & Ruchel (Teller) Weber a\"h"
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
                      "yi": "ר' ישראל ז\"ל און גענענדל וועבער הי\"ד",
                      "en": "R' Yisrael z\"l & Genendel Weber הי\"ד"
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
                        "yi": "ר' ישראל וועבער, מראשי הקהילה אין בעקעס-טשאבע, און זיין ווייב גענענדל. ער איז געווען אן איידעם ביי ר' אשר זאבעל (איידעם ביי ר' מרדכי אהרן מענצער, זון פון ר' ישכר דוב מענצער אב\"ד יאקא, זון פונעם מקובל ר' יצחק באנהארד מחבר פון 33 ספרים). ר' אשר זאבעל'ס טאטע ר' ישעיה יחיאל זאבעל איז געווען אן איידעם ביי ר' שמואל צילץ (אב\"ד יאקא און ראב\"ד ניקלסבורג), זון פון ר' משה ליב צילץ (ראב\"ד ניקלסבורג), איידעם פון ר' אברהם אבעלעס מסערדאהעלי, ר' אלכסנדר מייזליש, ר' רפאל בעל תוספת שבת, הב\"ח, הרמ\"א, המשאת בנימין והחלקת מחוקק. זייער זון ר' אברהם יודא וועבער איז געבוירן געווארן אין בעקעס-טשאבע, אונגארן. גענענדל אלטמאן, זייער אייניקל, און גענענדל פישביין, זייער אור-אייניקל, טראגן גענענדל'ס נאמען.",
                        "en": "R' Yisrael Weber, communal leader of Bekescsaba, and his wife Genendel. He was a son-in-law of R' Asher Zabel. Through the Zabel marriage this line connects to R' Yissachar Dov Mentzer (ABD Jelka) and Kabbalist R' Yitzchak Banhard (33 seforim), and through R' Yeshaya Yechiel Zabel to R' Shmuel & R' Moshe Leib Tziltz (Ra'avad of Nikolsburg), R' Avraham Abeles of Szerdahely, R' Alexander Meisels, and R' Refael Baal Tosafos Shabbos (descendant of the Bach, Rema, Mas'as Binyamin & Chelkas Mechokek). Their son R' Avraham Yuda Weber was born in Bekescsaba, Hungary. Genendel Altman, their granddaughter, and Genendel Fishbein, their great-granddaughter, carry Genendel's name."
                      }
                    }
                  },
                  {
                    "key": "w_ymt",
                    "name": {
                      "yi": "ר' יחזקאל משולם טעללער און יכט (מאן) הי\"ד",
                      "en": "R' Yechezkel Meshulam Teller & Yachet (Mann) הי\"ד"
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
                        "yi": "ר' יחזקאל משולם טעללער מנירעדהאזע, דער שווער פון ר' אברהם יודא וועבער, איז געבוירן געווארן אין 1899 אין נאדיקאלא און איז אומגעקומען כ\"ג אייר תש\"ד (16 מאי 1944) אין אוישוויץ. זיין ווייב יכט (מאן) הי\"ד איז געבוירן געווארן דעם 24טן אקטאבער 1898 אין געבע (נאדיקאלא), אונגארן, און איז אומגעקומען ג' סיון תש\"ד (25 מאי 1944) אין אוישוויץ. באבע יכט אייזדארפער הייסט נאך איר. יכט און ר' יחזקאל משולם זענען געווען ערשטע קוזינען. וויבאלד זיי זענען אומגעקומען אין אוישוויץ, האבן זיי נישט קיין מצבה.",
                        "en": "R' Yechezkel Meshulam Teller of Nyiregyhaza, father-in-law of R' Avraham Yuda Weber, was born in 1899 in Nagykallo and was murdered on 23 Iyar 5704 (May 16, 1944) in Auschwitz. His wife Yachet (Mann) הי\"ד was born on October 24, 1898 in Gebe (Nagykallo), Hungary, and was murdered on 3 Sivan 5704 (May 25, 1944) in Auschwitz. Bubby Yachet Eisdorfer is named after her. Yachet and R' Yechezkel Meshulam were first cousins. Since they perished in Auschwitz, they have no matzeiva."
                      },
                    }
                  }
                ]
              },
              {
                "tracks": [
                  [
                    { "node": {
                      "key": "w_yos",
                      "name": {
                        "yi": "ר' יוסף, ר' שמואל, ר' אפרים וועבער",
                        "en": "R' Yosef, R' Shmuel, R' Ephraim Weber"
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
                          "yi": "ר' יוסף וועבער ממאקעווע (איידעם ביי ר' מרדכי קליין, נכד הרמ\"א), זון פון ר' שמואל, זון פון ר' אפרים וועבער מגזע רבינו הרמ\"א. דער בעלזער רב (מהר\"א זי\"ע) האט עדות געזאגט אז משפחת וועבער איז א מיוחסת'ע משפחה מצאצאי הרמ\"א.",
                          "en": "R' Yosef Weber of Mako (son-in-law of R' Mordechai Klein, descendant of the Rema), son of R' Shmuel, son of R' Ephraim Weber of the lineage of the Rema. The Belzer Rebbe (Mahara zt\"l) attested that the Weber family descends directly from the Rema."
                        }
                      }
                    } },
                    { "node": {
                      "key": "w_man1",
                      "name": {
                        "yi": "ר' מנחם צבי הלוי מאן און רבקה (גוטמאן) הי\"ד",
                        "en": "R' Menachem Tzvi HaLevi Mann & Rivka (Guttman) הי\"ד"
                      },
                      "tag": {
                        "yi": "ראצפערט",
                        "en": "Ujfeherto"
                      },
                      "detail": {
                        "role": {
                          "yi": "עלטערן פון יכט (מאן) טעללער הי\"ד",
                          "en": "Parents of Yachet (Mann) Teller הי\"ד"
                        },
                        "town": {
                          "yi": "ראצפערט, קארלאט און נאדיקאלא",
                          "en": "Ujfeherto, Korlat & Nagykallo"
                        },
                        "dates": {
                          "yi": "ר' מנחם צבי הלוי מאן: אומגעקומען כ\"ג אייר תש\"ד (16 מאי 1944) · רבקה (גוטמאן): אומגעקומען כ\"ג אייר תש\"ד (16 מאי 1944), אין אוישוויץ",
                          "en": "R' Menachem Tzvi HaLevi Mann: murdered 23 Iyar 5704 (May 16, 1944) · Rivka (Guttman): murdered 23 Iyar 5704 (May 16, 1944), in Auschwitz"
                        },
                        "yahrzeit": {
                          "yi": "כ\"ג אייר",
                          "en": "23 Iyar"
                        },
                        "story": {
                          "yi": "ר' מנחם צבי הלוי מאן הי\"ד איז געבוירן געווארן ארום 1868 אין קארלאט און איז געווען דער שוחט אין ראצפערט (Ujfeherto). ער איז געווען א זון פון ר' אברהם (אבריש) מאן און אסתר רבקה (שווארץ), און אן אייניקל פון ר' יעקב דוב בער און מלכה מאן. זיין ווייב רבקה (גוטמאן) הי\"ד איז געבוירן געווארן אין 1875 אין מונקאטש, א טאכטער פון ר' משה דוד גוטמאן און גאלדא (האלפערט), און זיי האבן חתונה געהאט דעם 24טן יאנואר 1893 אין נירעדהאזע. ביידע זענען אומגעקומען כ\"ג אייר תש\"ד (16 מאי 1944) אין אוישוויץ. זייער טאכטער יכט (מאן) הי\"ד האט חתונה געהאט מיט איר ערשטן קוזין ר' יחזקאל משולם טעללער, א זון פון איר טאנטע רחל ראזא (מאן).",
                          "en": "R' Menachem Tzvi HaLevi Mann הי\"ד was born about 1868 in Korlat and was the shochet of Ujfeherto (Ratzfert). He was a son of R' Avraham (Abrish) Mann and Esther Rivka (Schwartz), and a grandson of R' Yaakov Dov Ber & Malka Mann. His wife Rivka (Guttman) הי\"ד was born in 1875 in Munkacs, a daughter of R' Moshe David Guttman and Golda (Halpert), and they married on January 24, 1893 in Nyiregyhaza. Both were murdered on 23 Iyar 5704 (May 16, 1944) in Auschwitz. Their daughter Yachet (Mann) הי\"ד married her first cousin R' Yechezkel Meshulam Teller, a son of her aunt Rachel Rosa (Mann)."
                        },
                        "siblingsTitle": {
                          "yi": "געשוויסטער פון ר' מנחם צבי הלוי מאן",
                          "en": "Siblings of R' Menachem Tzvi HaLevi Mann"
                        },
                        "siblings": [
                          {
                            "yi": "רחל ראזא (מאן) טעללער (1864-1903), די מאמע פון ר' יחזקאל משולם טעללער",
                            "en": "Rachel Rosa (Mann) Teller (1864-1903), mother of R' Yechezkel Meshulam Teller",
                            "open": "w_tel_yd"
                          },
                          {
                            "yi": "לאה לינא (פאללאק) (געבוירן 1866 אין קארלאט, נפטר ד' ניסן תרע\"ז, 1917, אין ירושלים, באערדיגט אויפן הר הזיתים)",
                            "en": "Lea Lina (Pollak) (born 1866 in Korlat, passed away 4 Nissan 5677, 1917, in Jerusalem, buried on Har Hazeisim)"
                          }
                        ]
                      }
                    } },
                    { "node": {
                      "key": "w_man2",
                      "name": {
                        "yi": "ר' יעקב דוב און מלכה מאן",
                        "en": "R' Yaakov Dov & Malka Mann"
                      },
                      "tag": {
                        "yi": "באלאדאגקאוואראליא",
                        "en": "Boldogkovaralja"
                      },
                      "detail": {
                        "role": {
                          "yi": "זיידע און באבע פון ר' מנחם צבי הלוי מאן",
                          "en": "Grandparents of R' Menachem Tzvi HaLevi Mann"
                        },
                        "town": {
                          "yi": "פעלשעגאדי, אלפאר און באלאדאגקאוואראליא",
                          "en": "Felsogagy, Alpar & Boldogkovaralja"
                        },
                        "dates": {
                          "yi": "ר' יעקב דוב בער: נפטר ב' דחוה\"מ סוכות תרנ\"ח (י\"ח תשרי) · מלכה: נפטר כ\"ד כסלו תרנ\"ד (3 דעצעמבער 1893)",
                          "en": "R' Yaakov Dov Ber: passed away 2nd day of Chol HaMoed Sukkos 5658 (18 Tishrei) · Malka: passed away 24 Kislev 5654 (December 3, 1893)"
                        },
                        "story": {
                          "yi": "ר' יעקב דוב בער מאן איז געבוירן געווארן ארום 1814 אין פעלשעגאדי, א זון פון ר' עקיבא מאן הלוי, און איז נפטר געווארן אין באלאדאגקאוואראליא. אויף זיין מצבה שטייט \"מו\"ה יעקב דוב מאנן ז\"ל הלוי, בן מו\"ה עקיבא סג\"ל זצ\"ל\", און אז ער איז נפטר געווארן ביום ב' דחוה\"מ סוכות תרנ\"ח. זיין ווייב מלכה מאלי (שווארץ) איז געבוירן געווארן ארום 1815 אין אלפאר און איז נפטר געווארן כ\"ד כסלו תרנ\"ד (3 דעצעמבער 1893) אין באלאדאגקאוואראליא. אויף איר מצבה שטייט \"מרת מלכה בת מו\"ה אברהם הלוי ז\"ל\", דאס הייסט אז איר טאטע איז געווען ר' אברהם הלוי. זייער זון ר' אברהם (אבריש) מאן (געבוירן ארום 1838 אין אלפאר, נפטר י\"א אדר א' תרפ\"א, 19 פעברואר 1921, אין נאדיקאלא) און זיין ווייב אסתר רבקה (שווארץ) (געבוירן ארום 1839 אין קארלאט, נפטר י\"ז אלול תרנ\"ז, 14 סעפטעמבער 1897, אין נאדיקאלא) זענען געווען די עלטערן פון ר' מנחם צבי הלוי מאן הי\"ד און פון רחל ראזא (מאן) טעללער. ר' אברהם האט געהאט א ברודער, ר' חיים מאן, וואס האט געוואוינט אין פרעשאוו און איז נפטר געווארן אין 1907.",
                          "en": "R' Yaakov Dov Ber Mann was born about 1814 in Felsogagy, a son of R' Akiva Mann HaLevi, and passed away in Boldogkovaralja. His matzeiva reads \"מו\"ה יעקב דוב מאנן ז\"ל הלוי, בן מו\"ה עקיבא סג\"ל זצ\"ל\", and says he passed away on the second day of Chol HaMoed Sukkos 5658. His wife Malka Mali (Schwartz) was born about 1815 in Alpar and passed away on 24 Kislev 5654 (December 3, 1893) in Boldogkovaralja. Her matzeiva reads \"מרת מלכה בת מו\"ה אברהם הלוי ז\"ל\", so her father was R' Avraham HaLevi. Their son R' Avraham (Abrish) Mann (born about 1838 in Alpar, niftar 11 Adar I 5681, February 19, 1921, in Nagykallo) and his wife Esther Rivka (Schwartz) (born about 1839 in Korlat, niftar 17 Elul 5657, September 14, 1897, in Nagykallo) were the parents of R' Menachem Tzvi HaLevi Mann הי\"ד and of Rachel Rosa (Mann) Teller. R' Avraham had a brother, R' Chaim Mann, who lived in Presov and passed away in 1907."
                        }
                      }
                    } }
                  ],
                  [
                    { "node": {
                      "key": "w_tel_yd",
                      "name": {
                        "yi": "ר' יודא דוב און רחל ראזא (מאן) טעללער",
                        "en": "R' Yuda Dov & Rachel Rosa (Mann) Teller"
                      },
                      "tag": {
                        "yi": "נירמאדע · איהעל",
                        "en": "Nyirmada · Ujhely"
                      },
                      "detail": {
                        "role": {
                          "yi": "עלטערן פון ר' יחזקאל משולם טעללער הי\"ד",
                          "en": "Parents of R' Yechezkel Meshulam Teller הי\"ד"
                        },
                        "town": {
                          "yi": "נירמאדע, נאדיקאלא און איהעל",
                          "en": "Nyirmada, Nagykallo & Ujhely"
                        },
                        "story": {
                          "yi": "ר' יודא דוב טעללער (געבוירן ארום 1861 אין נירמאדע, נפטר כ\"ד אייר תרפ\"ו, 8 מאי 1926, אין איהעל) און זיין ווייב רחל ראזא (מאן) (געבוירן 1864 אין קארלאט, נפטר י\"א אלול תרס\"ג, 3 סעפטעמבער 1903, אין נאדיקאלא). רחל ראזא איז געווען א שוועסטער פון ר' מנחם צבי הלוי מאן הי\"ד, אזוי אז יכט (מאן) און ר' יחזקאל משולם זענען געווען ערשטע קוזינען.",
                          "en": "R' Yuda Dov Teller (born about 1861 in Nyirmada, niftar 24 Iyar 5686, May 8, 1926, in Ujhely) and his wife Rachel Rosa (Mann) (born 1864 in Korlat, niftar 11 Elul 5663, September 3, 1903, in Nagykallo). Rachel Rosa was a sister of R' Menachem Tzvi HaLevi Mann הי\"ד, so Yachet (Mann) and R' Yechezkel Meshulam were first cousins."
                        }
                      }
                    } },
                    { "node": {
                      "key": "w_tel_ya",
                      "name": {
                        "yi": "ר' יצחק אהרן טעללער",
                        "en": "R' Yitzchak Aharon Teller"
                      },
                      "tag": {
                        "yi": "טעללער",
                        "en": "Teller"
                      },
                      "detail": {
                        "role": {
                          "yi": "טאטע פון ר' יודא דוב טעללער · זון פונעם נירמאדער רב",
                          "en": "Father of R' Yuda Dov Teller · son of the Nyirmada Rav"
                        },
                        "town": {
                          "yi": "נירמאדע",
                          "en": "Nyirmada"
                        },
                        "story": {
                          "yi": "",
                          "en": ""
                        }
                      }
                    } },
                    { "node": {
                      "key": "w_tel2",
                      "tzadik": true,
                      "name": {
                        "yi": "★ ר' יחזקאל משולם טעללער זצ\"ל, אב\"ד נירמאדע",
                        "en": "★ R' Yechezkel Meshulam Teller zt\"l, Av Beis Din of Nyirmada"
                      },
                      "tag": {
                        "yi": "נירמאדער רב",
                        "en": "Nyirmada Rav"
                      },
                      "detail": {
                        "role": {
                          "yi": "אב\"ד נירמאדע · זון פון ר' אליהו טעללער זצ\"ל · איידעם ביי ר' פנחס סאמאטארער",
                          "en": "Av Beis Din of Nyirmada · son of R' Eliyahu Teller zt\"l · son-in-law of R' Pinchas Samatarer"
                        },
                        "town": {
                          "yi": "נירמאדע, אונגארן",
                          "en": "Nyirmada, Hungary"
                        },
                        "story": {
                          "yi": "הגה\"צ ר' יחזקאל משולם טעללער זצ\"ל, אב\"ד נירמאדע, איז געווען א זון פון ר' אליהו טעללער זצ\"ל פון קאמרן, אזוי ווי עס שטייט אויף זיין מצבה אין נירמאדע: \"מוהר\"ר יחזקאל משולם זצ\"ל בן הרב הגה\"צ ר' אליהו טעללער זצ\"ל מק\"ק קאמארן\", און \"אב\"ד פה ק\"ק ניר מאדא והגלילות\".",
                          "en": "R' Yechezkel Meshulam Teller zt\"l, Av Beis Din of Nyirmada, was a son of R' Eliyahu Teller zt\"l of Komarom, as his matzeiva in Nyirmada says: \"מוהר\"ר יחזקאל משולם זצ\"ל בן הרב הגה\"צ ר' אליהו טעללער זצ\"ל מק\"ק קאמארן\", and \"אב\"ד פה ק\"ק ניר מאדא והגלילות\"."
                        }
                      }
                    } }
                  ]
                ],
                "beside": true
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
                    "dates": {"yi": "נפטר כ' ניסן תרנ\"ג (6 אפריל 1893) · שם אמו שרה", "en": "Passed away 20 Nissan 5653 (April 6, 1893) · mother's name Sarah"},
                    "yahrzeit": {"yi": "כ' ניסן", "en": "20 Nissan"},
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
                    "yi": "1649-1719 · רא\"ש, ראב\"ן",
                    "en": "1649-1719 · Rosh, Ra'avan"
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
                    "yi": "★ ר' יצחק כ\"ץ מסטעפאן, ★ ר' נפתלי כ\"ץ מלובלין, ר' יצחק מפראג",
                    "en": "★ R' Yitzchak Katz of Stepan, ★ R' Naftali Katz of Lublin, R' Yitzchak of Prague"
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
                      "yi": "ר' יצחק כ\"ץ מסטעפאן (איידעם ביי ר' יהודה וואהל קצנלבויגן בן ר' שאול וואהל מבריסק, ר' שמואל יהודה, המהר\"ם מפדובה, מהר\"י מינץ, ראבי\"ה; און אויך ביי ר' מנחם מענדל מרגליות, ר' משה חריף מלבוב, ר' שלום שכנא מלובלין, מהרש\"ל השני), זון פון ר' נפתלי כ\"ץ מלובלין, זון פון ר' יצחק מפראג (איידעם פונעם מהר\"ל מפראג).",
                      "en": "R' Yitzchak Katz of Stepan (married into the lines of R' Shaul Wahl of Brisk, Maharam Padua, Mahari Mintz, Ra'avyah, and R' Moshe Charif of Lviv, R' Shalom Shachna of Lublin, Maharshal II), son of R' Naftali Katz of Lublin, son of R' Yitzchak Katz of Prague (son-in-law of the Maharal of Prague)."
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
                      "en": "R' Yehuda Loew ben Bezalel, the Maharal of Prague zt\"l (c. 1520-1609), author of Gur Aryeh, Netzach Yisrael, and Tiferes Yisrael, who served at Prague's Altneuschul. His daughter Vogel married R' Yitzchak Katz of Prague, carrying the lineage back to Rav Hai Gaon and King David."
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
                    "yi": "★ רש\"י, ★ רב האי גאון, ★ הלל הזקן, ★ דוד המלך",
                    "en": "★ Rashi, ★ Rav Hai Gaon, ★ Hillel HaZaken, ★ King David"
                  },
                  "tag": {
                    "yi": "די גאלדענע קייט",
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
        "yi": "יהודית'ס זייט",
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
                    "yi": "ר' משה ז\"ל און ברכה איידל (ליכטמאן) ברייער ע\"ה",
                    "en": "R' Moshe z\"l & Bracha Eidel (Lichtman) Breier a\"h"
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
                      "yi": "ר' ראובן אליעזר ליפמאן ז\"ל און פייגא (נידערמאן) ליכטמאן ע\"ה",
                      "en": "R' Reuven Eliezer Lipman z\"l & Feiga (Niederman) Lichtman a\"h"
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
                        "yi": "פארשריבן אויף ברכה איידל ברייער'ס מצבה אינעם סאטמארן בית החיים אין ניו דזשערזי (#10464): מרת ברכה איידל בת ר' ראובן אליעזר ליפמאן הלוי (נפטרה ט' ניסן תשמ\"ט), אשת ר' משה ברייער. איר מיידל נאמען איז געווען ליכטמאן. לויטן סווערדליק משפחה בוים איז ר' ראובן אליעזר ליפמאן הלוי ליכטמאן געלעבט פון 1869 ביז 1942, און זיין ווייב פייגא (נידערמאן) ליכטמאן ע\"ה איז נפטר געווארן כ\"ה אדר א' תשי\"ז (1957). אויף איר מצבה שטייט: נפטרה כ\"ה אדר א' תשי\"ז. דער אונטערשריפט אינעם ספר זכרון רופט איר \"די באבא פייגא נידערמאן פון סקערניצע\". ר' ראובן אליעזר ליפמאן ליכטמאן איז געווען פון סערעדנע, און פייגא'ס טאטע ר' חיים יוסף נידערמאן פון קעבריל.",
                        "en": "Recorded on Bracha Eidel Breier's matzeiva in the Satmar cemetery in New Jersey (#10464): Bracha Eidel bas R' Reuven Eliezer Lipman HaLevi (d. 9 Nissan 5749 / 1989), wife of R' Moshe Breier. Her maiden name was Lichtman. According to the Sverdlik family tree, R' Reuven Eliezer Lipman HaLevi Lichtman lived from 1869 to 1942, and his wife Feiga (Niederman) Lichtman a\"h passed away on 25 Adar I 5717 (1957). Her matzeiva reads: נפטרה כ\"ה אדר א' תשי\"ז. The memorial booklet caption calls her \"די באבא פייגא נידערמאן פון סקערניצע\", from Skierniewice. R' Reuven Eliezer Lipman Lichtman was from Serednye, and Feiga's father R' Chaim Yosef Niederman was from Kebril."
                      }
                    }
                  }
                ]
              },
              {
                "node": {
                  "key": "b5",
                  "name": {
                    "yi": "ר' חיים יעקב ז\"ל און ר' ליפמאן מאיהעל ז\"ל",
                    "en": "R' Chaim Yaakov z\"l & R' Lipman of Ujhel z\"l"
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
                      "yi": "אויף ברכה איידל ברייער'ס מצבה אינעם סאטמארן בית החיים אין ניו דזשערזי (#10464) ווערט פארשריבן איר טאטע ר' ראובן אליעזר ליפמאן הלוי, איר זיידע ר' חיים יעקב, א תלמיד פונעם ייטב לב מסיגוט, און איר עלטער זיידע ר' ליפמאן פון אוהעל, וואס איז געווען פון די גדולי תלמידי וחסידי פונעם הייליגן ישמח משה (ר' משה טייטלבוים מאיהעל, 1759-1841) און פונעם הייליגן בני יששכר (ר' צבי אלימלך מדינאוו, 1783-1841).",
                      "en": "Bracha Eidel Breier's matzeiva in the Satmar cemetery in New Jersey (#10464) records her father R' Reuven Eliezer Lipman HaLevi, her grandfather R' Chaim Yaakov, a talmid of the Yetev Lev of Sighet, and her great-grandfather R' Lipman of Ujhel, who was one of the great talmidim and chassidim of the Yismach Moshe (R' Moshe Teitelbaum of Ujhely, 1759-1841) and the Bnei Yissaschar (R' Tzvi Elimelech of Dinov, 1783-1841)."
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
                    "en": "Chasya Freida Tirtza (Waldman)"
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
                    "yi": "ר' יוסף ז\"ל און ראזא פרומעט רחל (בראון) גרינבוים ע\"ה",
                    "en": "R' Yosef z\"l & Roza Frimet Rachel (Braun) Greenbaum a\"h"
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
                    "yi": "מרדכי (מארצעל) ז\"ל און פערל (פריעדלענדער) גרינבוים ע\"ה",
                    "en": "Mordechai (Marczell) z\"l & Perel (Friedlander) Grünbaum a\"h"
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
  window.FD = {
  "BRANCH_COLORS": {
    "hollender": "#8B3A3A",
    "zafir": "#2F5D50",
    "eisdorfer": "#9A6B16",
    "breuer": "#3D5A73",
    "shared": "#8A6A3B"
  },
  "BRANCH_LABELS": {
    "hollender": {
      "yi": "האללענדער · פריעדמאן · לאקס · ווייס",
      "en": "Hollender · Friedman · Laks · Weiss"
    },
    "zafir": {
      "yi": "זאפיר · איימער",
      "en": "Zafir · Eimer"
    },
    "eisdorfer": {
      "yi": "אייזדארפער · וועבער",
      "en": "Eisdorfer · Weber"
    },
    "breuer": {
      "yi": "ברייער · וואלדמאן",
      "en": "Breier · Waldman"
    },
    "shared": {
      "yi": "געמיינזאמער ווארצל",
      "en": "Shared root"
    }
  },
  "TAGS": {
    "avrum-yitzchok": {
      "yi": "געבוירן י' אלול תשע\"ח",
      "en": "b. Aug 21, 2018"
    },
    "zev": {
      "yi": "געבוירן ט\"ו כסלו תשפ\"ז",
      "en": "Born 15 Kislev 5787"
    },
    "shia-yides": {
      "yi": "מאנסי",
      "en": "Monsey"
    },
    "matisyahu-hollender": {
      "yi": "האללענדער",
      "en": "Hollender"
    },
    "chana-faiga-hollender": {
      "yi": "זאפיר",
      "en": "Zafir"
    },
    "moshe-dov-eisdorfer": {
      "yi": "אייזדארפער",
      "en": "Eisdorfer"
    },
    "esther-perl-eisdorfer": {
      "yi": "ברייער",
      "en": "Breier"
    },
    "yaakov-zalman-hollender": {
      "yi": "וויליאמסבורג",
      "en": "Williamsburg"
    },
    "frimet-hollender": {
      "yi": "ווייס · וויליאמסבורג",
      "en": "Weiss · Williamsburg"
    },
    "dovid-dov-zafir": {
      "yi": "זאפיר · וויליאמסבורג",
      "en": "Zafir · Williamsburg"
    },
    "rivkah-zafir": {
      "yi": "איימער · בני ברק",
      "en": "Eimer · Bnei Brak"
    },
    "avraham-yitzchak-eisdorfer": {
      "yi": "דעברעצין 1946",
      "en": "Debrecen 1946"
    },
    "yachet-eisdorfer": {
      "yi": "וועבער · פאפא",
      "en": "Weber · Pupa"
    },
    "shlomo-zev-breuer": {
      "yi": "מאנטרעאל · בארא פארק",
      "en": "Montreal · Boro Park"
    },
    "fraida-breuer": {
      "yi": "וואלדמאן",
      "en": "Waldman"
    },
    "chaim-waldman": {
      "yi": "מיהאפאלווא · סיגעט",
      "en": "Mihafolvo · Sighet"
    },
    "zalmen-leib-waldman": {
      "yi": "תרמ\"ח-תש\"ד · הי\"ד",
      "en": "1888-1944 · הי\"ד"
    },
    "getzil-sarah-hollender": {
      "yi": "ראחאוו · פריעדמאן",
      "en": "Rahov · Friedman"
    },
    "getzil-hollender": {
      "yi": "ראחאוו · קרית יואל",
      "en": "Rahov · Kiryas Yoel"
    },
    "sarah-hollender": {
      "yi": "פריעדמאן · לאקס",
      "en": "Friedman · Laks"
    },
    "chaim-zafir": {
      "yi": "בדחן · בני ברק",
      "en": "Badchan · Bnei Brak"
    },
    "yehoshua-esther-eimer": {
      "yi": "בני ברק",
      "en": "Bnei Brak"
    },
    "dov-eisdorfer": {
      "yi": "וויליאמסבורג תשכ\"ג",
      "en": "Williamsburg 1962"
    },
    "rachel-eisdorfer": {
      "yi": "חוסט · לעבאוויטש",
      "en": "Chust · Lebovits"
    },
    "moshe-bracha-breuer": {
      "yi": "ברייער",
      "en": "Breier"
    },
    "yisrael-moshe-hollender": {
      "yi": "ראחאוו · תש\"ה",
      "en": "Rahov · 1944"
    },
    "avraham-david-laks": {
      "yi": "מקובל · תש\"ד",
      "en": "Mekubal · 1944"
    },
    "yisrael-dov-laks": {
      "yi": "ביידע צדדים",
      "en": "Both sides"
    },
    "buczacz-rav": {
      "yi": "בוטשאטש",
      "en": "Buczacz"
    },
    "weber-yichus": {
      "yi": "פאפא · וועבער",
      "en": "Pupa · Weber"
    }
  },
  "SIBLINGS": [
    {
      "id": "sib-shia",
      "side": "shia",
      "name": {
        "yi": "יושע",
        "en": "Shia"
      },
      "parent": true,
      "towns": {
        "yi": "מאנסי, ניו יארק",
        "en": "Monsey, NY"
      },
      "story": {
        "yi": "דא קומען צוזאמען אלע פיר גאלדענע צווייגן: האללענדער-פריעדמאן-לאקס, זאפיר-איימער, אייזדארפער-וועבער, און ברייער-וואלדמאן. און וואס איז אזוי וואונדערליך: יושע און יהודית טרעפן זיך צוריק ביים בוטשאטשער רב!",
        "en": "Here all four branches come together. And amazingly, both Shia's and Yides's trees meet back at R' Yisrael Dov Laks and the Buczacz Rav!"
      }
    },
    {
      "id": "sib-elyakim",
      "side": "shia",
      "name": {
        "yi": "אליקים צבי (הערשי)",
        "en": "Elyakim Tzvi (Hershy)"
      },
      "namesake": {
        "yi": "הייסט נאך זיין עלטער-זיידן ר' אליקים צבי (געציל) האללענדער ז\"ל",
        "en": "Named after his great-grandfather R' Elyakim Tzvi (Getzil) Hollender z\"l"
      }
    },
    {
      "id": "sib-mordechai",
      "side": "shia",
      "name": {
        "yi": "מרדכי",
        "en": "Mordechai"
      },
      "namesake": {
        "yi": "הייסט נאך ר' מרדכי פריעדמאן, דער שוחט, דער טאטע פון באבע שרה האללענדער",
        "en": "Named after R' Mordechai Friedman, the shochet, father of Bubby Sarah Hollender"
      },
      "image": {
        "src": "./photos/mordechai-hollender.jpg",
        "ratio": "1600/2400",
        "alt": {
          "yi": "מרדכי האללענדער",
          "en": "Mordechai Hollender"
        },
        "caption": {
          "yi": "מרדכי האללענדער, יושע'ס ברודער",
          "en": "Mordechai Hollender, Shia's brother"
        }
      }
    },
    {
      "id": "sib-yisrael-yosef",
      "side": "shia",
      "name": {
        "yi": "ישראל יוסף",
        "en": "Yisrael Yosef"
      },
      "image": {
        "src": "./photos/yisroel-yosef-hollender.jpg",
        "ratio": "1600/2400",
        "alt": {
          "yi": "ישראל יוסף האללענדער",
          "en": "Yisroel Yosef Hollender"
        },
        "caption": {
          "yi": "ישראל יוסף האללענדער, יושע'ס ברודער",
          "en": "Yisroel Yosef Hollender, Shia's brother"
        }
      }
    },
    {
      "id": "sib-esther-yenta",
      "side": "shia",
      "name": {
        "yi": "אסתר יענטא",
        "en": "Esther Yenta"
      },
      "namesake": {
        "yi": "הייסט נאך איר עלטער-באבע אסתר יענטא איימער ע\"ה",
        "en": "Named after her great-grandmother Esther Yenta Eimer a\"h"
      },
      "image": {
        "src": "./photos/esther-yenta-hollender.jpg",
        "ratio": "1600/2400",
        "alt": {
          "yi": "אסתר יענטא האללענדער",
          "en": "Esther Yenta Hollender"
        },
        "caption": {
          "yi": "אסתר יענטא האללענדער, יושע'ס שוועסטער",
          "en": "Esther Yenta Hollender, Shia's sister"
        }
      }
    },
    {
      "id": "sib-chaim-zanvil",
      "side": "shia",
      "name": {
        "yi": "חיים זאנוויל",
        "en": "Chaim Zanvil"
      },
      "namesake": {
        "yi": "נאך ריבניץ, דער ריבניצער רבי זצ\"ל",
        "en": "Named after the Ribnitzer Rebbe zt\"l"
      },
      "image": {
        "src": "./photos/chaim-zanvil-hollender.jpg",
        "ratio": "459/1100",
        "alt": {
          "yi": "חיים זאנוויל האללענדער",
          "en": "Chaim Zanvil Hollender"
        },
        "caption": {
          "yi": "חיים זאנוויל האללענדער, יושע'ס ברודער",
          "en": "Chaim Zanvil Hollender, Shia's brother"
        }
      }
    },
    {
      "id": "sib-moshe",
      "side": "shia",
      "name": {
        "yi": "משה",
        "en": "Moshe"
      },
      "namesake": {
        "yi": "נאך ברך משה, דער סאטמארער רבי, דער ברך משה זצ\"ל",
        "en": "Named after the Satmar Rebbe, the Beirach Moshe zt\"l"
      },
      "image": {
        "src": "./photos/moshe-hollender.jpg",
        "ratio": "488/1100",
        "alt": {
          "yi": "משה האללענדער",
          "en": "Moshe Hollender"
        },
        "caption": {
          "yi": "משה האללענדער, יושע'ס ברודער",
          "en": "Moshe Hollender, Shia's brother"
        }
      }
    },
    {
      "id": "sib-sarah",
      "side": "shia",
      "name": {
        "yi": "שרה",
        "en": "Sarah"
      },
      "namesake": {
        "yi": "הייסט נאך איר עלטער-באבע שרה האללענדער ע\"ה",
        "en": "Named after her great-grandmother Sarah Hollender a\"h"
      }
    },
    {
      "id": "sib-bracha-eidel",
      "side": "yides",
      "name": {
        "yi": "ברכה איידל (איידי)",
        "en": "Bracha Eidel (Idy)"
      },
      "namesake": {
        "yi": "הייסט נאך איר עלטער-באבע ברכה איידל ברייער ע\"ה",
        "en": "Named after her great-grandmother Bracha Eidel Breier a\"h"
      }
    },
    {
      "id": "sib-shmuel-yoel",
      "side": "yides",
      "name": {
        "yi": "שמואל יואל",
        "en": "Shmuel Yoel"
      },
      "image": {
        "src": "./photos/shmuel-yoel-eisdorfer.jpg",
        "ratio": "1/1",
        "alt": {
          "yi": "שמואל יואל אייזדארפער",
          "en": "Shmuel Yoel Eisdorfer"
        },
        "caption": {
          "yi": "שמואל יואל אייזדארפער, יהודית'ס ברודער",
          "en": "Shmuel Yoel Eisdorfer, Yides's brother"
        }
      }
    },
    {
      "id": "sib-yaakov-yosef",
      "side": "yides",
      "name": {
        "yi": "יעקב יוסף",
        "en": "Yaakov Yosef"
      },
      "image": {
        "src": "./photos/yaakov-yosef-eisdorfer.jpg",
        "ratio": "1/1",
        "alt": {
          "yi": "יעקב יוסף אייזדארפער",
          "en": "Yaakov Yosef Eisdorfer"
        },
        "caption": {
          "yi": "יעקב יוסף אייזדארפער, יהודית'ס ברודער",
          "en": "Yaakov Yosef Eisdorfer, Yides's brother"
        }
      }
    },
    {
      "id": "sib-chanani",
      "side": "yides",
      "name": {
        "yi": "חנני יום טוב ליפא",
        "en": "Chananya Yom Tov Lipa"
      }
    },
    {
      "id": "sib-yides",
      "side": "yides",
      "name": {
        "yi": "יהודית",
        "en": "Yides"
      },
      "parent": true,
      "towns": {
        "yi": "מאנסי, ניו יארק",
        "en": "Monsey, NY"
      },
      "story": {
        "yi": "דא קומען צוזאמען אלע פיר גאלדענע צווייגן: האללענדער-פריעדמאן-לאקס, זאפיר-איימער, אייזדארפער-וועבער, און ברייער-וואלדמאן. און וואס איז אזוי וואונדערליך: יושע און יהודית טרעפן זיך צוריק ביים בוטשאטשער רב!",
        "en": "Here all four branches come together. And amazingly, both Shia's and Yides's trees meet back at R' Yisrael Dov Laks and the Buczacz Rav!"
      },
      "namesake": {
        "yi": "הייסט נאך איר עלטער-באבע יהודית וואלדמאן ע\"ה (1912-1991)",
        "en": "Named after her maternal great-grandmother Yides Waldman (1912-1991)"
      }
    },
    {
      "id": "sib-shimon",
      "side": "yides",
      "name": {
        "yi": "שמעון",
        "en": "Shimon"
      },
      "image": {
        "src": "./photos/shimon-eisdorfer.jpg",
        "ratio": "667/1000",
        "alt": {
          "yi": "שמעון אייזדארפער",
          "en": "Shimon Eisdorfer"
        },
        "caption": {
          "yi": "שמעון אייזדארפער, יהודית'ס ברודער",
          "en": "Shimon Eisdorfer, Yides's brother"
        }
      }
    }
  ],
  "GRAND_SIBLINGS": [
    {
      "id": "gp-h-1",
      "side": "hollender",
      "name": {
        "yi": "יוסף חיים משה",
        "en": "Yosef Chaim Moshe"
      }
    },
    {
      "id": "gp-h-2",
      "side": "hollender",
      "name": {
        "yi": "מרים גיטל (ליכטענשטיין)",
        "en": "Miriam Gittel (Lichtenstein)"
      }
    },
    {
      "id": "gp-h-3",
      "side": "hollender",
      "name": {
        "yi": "פייגא פראדל (אינדיג)",
        "en": "Feiga Fradel (Indig)"
      }
    },
    {
      "id": "gp-h-4",
      "side": "hollender",
      "name": {
        "yi": "מתתיהו דוב",
        "en": "Matisyahu Dov"
      },
      "parent": true
    },
    {
      "id": "gp-h-5",
      "side": "hollender",
      "name": {
        "yi": "שיינדעל (רובינפעלד)",
        "en": "Sheindel (Rubinfeld)"
      }
    },
    {
      "id": "gp-h-6",
      "side": "hollender",
      "name": {
        "yi": "ישראל אריה",
        "en": "Yisrael Aryeh"
      }
    },
    {
      "id": "gp-h-7",
      "side": "hollender",
      "name": {
        "yi": "יואל",
        "en": "Yoel"
      }
    },
    {
      "id": "gp-h-8",
      "side": "hollender",
      "name": {
        "yi": "אברהם יצחק",
        "en": "Avraham Yitzchak"
      }
    },
    {
      "id": "gp-h-9",
      "side": "hollender",
      "name": {
        "yi": "אהרן",
        "en": "Aharon"
      }
    },
    {
      "id": "gp-z-1",
      "side": "zafir",
      "name": {
        "yi": "אפרים צבי (הערשי)",
        "en": "Efraim Tzvi (Hershy)"
      }
    },
    {
      "id": "gp-z-2",
      "side": "zafir",
      "name": {
        "yi": "נפתלי",
        "en": "Naftali"
      }
    },
    {
      "id": "gp-z-3",
      "side": "zafir",
      "name": {
        "yi": "חנה פייגא (האללענדער)",
        "en": "Chana Faiga (Hollender)"
      },
      "parent": true
    },
    {
      "id": "gp-z-4",
      "side": "zafir",
      "name": {
        "yi": "משה",
        "en": "Moshe"
      }
    },
    {
      "id": "gp-z-5",
      "side": "zafir",
      "name": {
        "yi": "יואל",
        "en": "Yoel"
      }
    },
    {
      "id": "gp-z-6",
      "side": "zafir",
      "name": {
        "yi": "אסתר יענטא (גליק)",
        "en": "Esther Yenta (Glick)"
      }
    },
    {
      "id": "gp-z-7",
      "side": "zafir",
      "name": {
        "yi": "יצחק אייזיק (ייצי)",
        "en": "Yitzchak Isaac (Itzy)"
      }
    },
    {
      "id": "gp-z-8",
      "side": "zafir",
      "name": {
        "yi": "מרדכי מענדל",
        "en": "Mordechai Mendel"
      }
    },
    {
      "id": "gp-z-9",
      "side": "zafir",
      "name": {
        "yi": "יושע",
        "en": "Shia"
      }
    },
    {
      "id": "gp-e-1",
      "side": "eisdorfer",
      "name": {
        "yi": "משה דוב",
        "en": "Moshe Dov"
      },
      "parent": true
    },
    {
      "id": "gp-e-3",
      "side": "eisdorfer",
      "name": {
        "yi": "יוסף ישראל",
        "en": "Yosef Yisrael"
      }
    },
    {
      "id": "gp-e-2",
      "side": "eisdorfer",
      "name": {
        "yi": "קלמן",
        "en": "Kalman"
      }
    },
    {
      "id": "gp-e-4",
      "side": "eisdorfer",
      "name": {
        "yi": "גענענדל (פישביין)",
        "en": "Genendel (Fishbein)"
      }
    },
    {
      "id": "gp-e-5",
      "side": "eisdorfer",
      "name": {
        "yi": "יחזקאל משולם (חזקי)",
        "en": "Yechezkel Meshulam (Chesky)"
      }
    },
    {
      "id": "gp-e-6",
      "side": "eisdorfer",
      "name": {
        "yi": "שבע רבקה חיה ע\"ה",
        "en": "Sheva Rivkah Chaya a\"h"
      }
    },
    {
      "id": "gp-e-7",
      "side": "eisdorfer",
      "name": {
        "yi": "יואל",
        "en": "Yoel"
      }
    },
    {
      "id": "gp-b-1",
      "side": "breier",
      "name": {
        "yi": "לייבי",
        "en": "Leiby"
      }
    },
    {
      "id": "gp-b-2",
      "side": "breier",
      "name": {
        "yi": "אליעזר",
        "en": "Lazer"
      }
    },
    {
      "id": "gp-b-5",
      "side": "breier",
      "name": {
        "yi": "מינדי (הערשקא)",
        "en": "Mindy (Hersko)"
      }
    },
    {
      "id": "gp-b-4",
      "side": "breier",
      "name": {
        "yi": "אסתר פערל (אייזדארפער)",
        "en": "Esther Perl (Eisdorfer)"
      },
      "parent": true
    },
    {
      "id": "gp-b-3",
      "side": "breier",
      "name": {
        "yi": "הערשי",
        "en": "Hershy"
      }
    },
    {
      "id": "gp-b-6",
      "side": "breier",
      "name": {
        "yi": "גאלדי (פריעדמאן)",
        "en": "Goldy (Friedman)"
      }
    },
    {
      "id": "gp-b-7",
      "side": "breier",
      "name": {
        "yi": "רחל לאה (שווארץ)",
        "en": "Ruchel Leah (Schwartz)"
      }
    },
    {
      "id": "gp-b-8",
      "side": "breier",
      "name": {
        "yi": "שרה מלכי (בערקאוויטש)",
        "en": "Sura Malky (Berkowitz)"
      }
    },
    {
      "id": "gp-b-9",
      "side": "breier",
      "name": {
        "yi": "דיני (לעווי)",
        "en": "Dini (Lowy)"
      }
    }
  ],
  "ALL_SIBLINGS": [
    {
      "id": "sib-shia",
      "side": "shia",
      "name": {
        "yi": "יושע",
        "en": "Shia"
      },
      "parent": true,
      "towns": {
        "yi": "מאנסי, ניו יארק",
        "en": "Monsey, NY"
      },
      "story": {
        "yi": "דא קומען צוזאמען אלע פיר גאלדענע צווייגן: האללענדער-פריעדמאן-לאקס, זאפיר-איימער, אייזדארפער-וועבער, און ברייער-וואלדמאן. און וואס איז אזוי וואונדערליך: יושע און יהודית טרעפן זיך צוריק ביים בוטשאטשער רב!",
        "en": "Here all four branches come together. And amazingly, both Shia's and Yides's trees meet back at R' Yisrael Dov Laks and the Buczacz Rav!"
      }
    },
    {
      "id": "sib-elyakim",
      "side": "shia",
      "name": {
        "yi": "אליקים צבי (הערשי)",
        "en": "Elyakim Tzvi (Hershy)"
      },
      "namesake": {
        "yi": "הייסט נאך זיין עלטער-זיידן ר' אליקים צבי (געציל) האללענדער ז\"ל",
        "en": "Named after his great-grandfather R' Elyakim Tzvi (Getzil) Hollender z\"l"
      }
    },
    {
      "id": "sib-mordechai",
      "side": "shia",
      "name": {
        "yi": "מרדכי",
        "en": "Mordechai"
      },
      "namesake": {
        "yi": "הייסט נאך ר' מרדכי פריעדמאן, דער שוחט, דער טאטע פון באבע שרה האללענדער",
        "en": "Named after R' Mordechai Friedman, the shochet, father of Bubby Sarah Hollender"
      },
      "image": {
        "src": "./photos/mordechai-hollender.jpg",
        "ratio": "1600/2400",
        "alt": {
          "yi": "מרדכי האללענדער",
          "en": "Mordechai Hollender"
        },
        "caption": {
          "yi": "מרדכי האללענדער, יושע'ס ברודער",
          "en": "Mordechai Hollender, Shia's brother"
        }
      }
    },
    {
      "id": "sib-yisrael-yosef",
      "side": "shia",
      "name": {
        "yi": "ישראל יוסף",
        "en": "Yisrael Yosef"
      },
      "image": {
        "src": "./photos/yisroel-yosef-hollender.jpg",
        "ratio": "1600/2400",
        "alt": {
          "yi": "ישראל יוסף האללענדער",
          "en": "Yisroel Yosef Hollender"
        },
        "caption": {
          "yi": "ישראל יוסף האללענדער, יושע'ס ברודער",
          "en": "Yisroel Yosef Hollender, Shia's brother"
        }
      }
    },
    {
      "id": "sib-esther-yenta",
      "side": "shia",
      "name": {
        "yi": "אסתר יענטא",
        "en": "Esther Yenta"
      },
      "namesake": {
        "yi": "הייסט נאך איר עלטער-באבע אסתר יענטא איימער ע\"ה",
        "en": "Named after her great-grandmother Esther Yenta Eimer a\"h"
      },
      "image": {
        "src": "./photos/esther-yenta-hollender.jpg",
        "ratio": "1600/2400",
        "alt": {
          "yi": "אסתר יענטא האללענדער",
          "en": "Esther Yenta Hollender"
        },
        "caption": {
          "yi": "אסתר יענטא האללענדער, יושע'ס שוועסטער",
          "en": "Esther Yenta Hollender, Shia's sister"
        }
      }
    },
    {
      "id": "sib-chaim-zanvil",
      "side": "shia",
      "name": {
        "yi": "חיים זאנוויל",
        "en": "Chaim Zanvil"
      },
      "namesake": {
        "yi": "נאך ריבניץ, דער ריבניצער רבי זצ\"ל",
        "en": "Named after the Ribnitzer Rebbe zt\"l"
      },
      "image": {
        "src": "./photos/chaim-zanvil-hollender.jpg",
        "ratio": "459/1100",
        "alt": {
          "yi": "חיים זאנוויל האללענדער",
          "en": "Chaim Zanvil Hollender"
        },
        "caption": {
          "yi": "חיים זאנוויל האללענדער, יושע'ס ברודער",
          "en": "Chaim Zanvil Hollender, Shia's brother"
        }
      }
    },
    {
      "id": "sib-moshe",
      "side": "shia",
      "name": {
        "yi": "משה",
        "en": "Moshe"
      },
      "namesake": {
        "yi": "נאך ברך משה, דער סאטמארער רבי, דער ברך משה זצ\"ל",
        "en": "Named after the Satmar Rebbe, the Beirach Moshe zt\"l"
      },
      "image": {
        "src": "./photos/moshe-hollender.jpg",
        "ratio": "488/1100",
        "alt": {
          "yi": "משה האללענדער",
          "en": "Moshe Hollender"
        },
        "caption": {
          "yi": "משה האללענדער, יושע'ס ברודער",
          "en": "Moshe Hollender, Shia's brother"
        }
      }
    },
    {
      "id": "sib-sarah",
      "side": "shia",
      "name": {
        "yi": "שרה",
        "en": "Sarah"
      },
      "namesake": {
        "yi": "הייסט נאך איר עלטער-באבע שרה האללענדער ע\"ה",
        "en": "Named after her great-grandmother Sarah Hollender a\"h"
      }
    },
    {
      "id": "sib-bracha-eidel",
      "side": "yides",
      "name": {
        "yi": "ברכה איידל (איידי)",
        "en": "Bracha Eidel (Idy)"
      },
      "namesake": {
        "yi": "הייסט נאך איר עלטער-באבע ברכה איידל ברייער ע\"ה",
        "en": "Named after her great-grandmother Bracha Eidel Breier a\"h"
      }
    },
    {
      "id": "sib-shmuel-yoel",
      "side": "yides",
      "name": {
        "yi": "שמואל יואל",
        "en": "Shmuel Yoel"
      },
      "image": {
        "src": "./photos/shmuel-yoel-eisdorfer.jpg",
        "ratio": "1/1",
        "alt": {
          "yi": "שמואל יואל אייזדארפער",
          "en": "Shmuel Yoel Eisdorfer"
        },
        "caption": {
          "yi": "שמואל יואל אייזדארפער, יהודית'ס ברודער",
          "en": "Shmuel Yoel Eisdorfer, Yides's brother"
        }
      }
    },
    {
      "id": "sib-yaakov-yosef",
      "side": "yides",
      "name": {
        "yi": "יעקב יוסף",
        "en": "Yaakov Yosef"
      },
      "image": {
        "src": "./photos/yaakov-yosef-eisdorfer.jpg",
        "ratio": "1/1",
        "alt": {
          "yi": "יעקב יוסף אייזדארפער",
          "en": "Yaakov Yosef Eisdorfer"
        },
        "caption": {
          "yi": "יעקב יוסף אייזדארפער, יהודית'ס ברודער",
          "en": "Yaakov Yosef Eisdorfer, Yides's brother"
        }
      }
    },
    {
      "id": "sib-chanani",
      "side": "yides",
      "name": {
        "yi": "חנני יום טוב ליפא",
        "en": "Chananya Yom Tov Lipa"
      }
    },
    {
      "id": "sib-yides",
      "side": "yides",
      "name": {
        "yi": "יהודית",
        "en": "Yides"
      },
      "parent": true,
      "towns": {
        "yi": "מאנסי, ניו יארק",
        "en": "Monsey, NY"
      },
      "story": {
        "yi": "דא קומען צוזאמען אלע פיר גאלדענע צווייגן: האללענדער-פריעדמאן-לאקס, זאפיר-איימער, אייזדארפער-וועבער, און ברייער-וואלדמאן. און וואס איז אזוי וואונדערליך: יושע און יהודית טרעפן זיך צוריק ביים בוטשאטשער רב!",
        "en": "Here all four branches come together. And amazingly, both Shia's and Yides's trees meet back at R' Yisrael Dov Laks and the Buczacz Rav!"
      },
      "namesake": {
        "yi": "הייסט נאך איר עלטער-באבע יהודית וואלדמאן ע\"ה (1912-1991)",
        "en": "Named after her maternal great-grandmother Yides Waldman (1912-1991)"
      }
    },
    {
      "id": "sib-shimon",
      "side": "yides",
      "name": {
        "yi": "שמעון",
        "en": "Shimon"
      },
      "image": {
        "src": "./photos/shimon-eisdorfer.jpg",
        "ratio": "667/1000",
        "alt": {
          "yi": "שמעון אייזדארפער",
          "en": "Shimon Eisdorfer"
        },
        "caption": {
          "yi": "שמעון אייזדארפער, יהודית'ס ברודער",
          "en": "Shimon Eisdorfer, Yides's brother"
        }
      }
    },
    {
      "id": "gp-h-1",
      "side": "hollender",
      "name": {
        "yi": "יוסף חיים משה",
        "en": "Yosef Chaim Moshe"
      }
    },
    {
      "id": "gp-h-2",
      "side": "hollender",
      "name": {
        "yi": "מרים גיטל (ליכטענשטיין)",
        "en": "Miriam Gittel (Lichtenstein)"
      }
    },
    {
      "id": "gp-h-3",
      "side": "hollender",
      "name": {
        "yi": "פייגא פראדל (אינדיג)",
        "en": "Feiga Fradel (Indig)"
      }
    },
    {
      "id": "gp-h-4",
      "side": "hollender",
      "name": {
        "yi": "מתתיהו דוב",
        "en": "Matisyahu Dov"
      },
      "parent": true
    },
    {
      "id": "gp-h-5",
      "side": "hollender",
      "name": {
        "yi": "שיינדעל (רובינפעלד)",
        "en": "Sheindel (Rubinfeld)"
      }
    },
    {
      "id": "gp-h-6",
      "side": "hollender",
      "name": {
        "yi": "ישראל אריה",
        "en": "Yisrael Aryeh"
      }
    },
    {
      "id": "gp-h-7",
      "side": "hollender",
      "name": {
        "yi": "יואל",
        "en": "Yoel"
      }
    },
    {
      "id": "gp-h-8",
      "side": "hollender",
      "name": {
        "yi": "אברהם יצחק",
        "en": "Avraham Yitzchak"
      }
    },
    {
      "id": "gp-h-9",
      "side": "hollender",
      "name": {
        "yi": "אהרן",
        "en": "Aharon"
      }
    },
    {
      "id": "gp-z-1",
      "side": "zafir",
      "name": {
        "yi": "אפרים צבי (הערשי)",
        "en": "Efraim Tzvi (Hershy)"
      }
    },
    {
      "id": "gp-z-2",
      "side": "zafir",
      "name": {
        "yi": "נפתלי",
        "en": "Naftali"
      }
    },
    {
      "id": "gp-z-3",
      "side": "zafir",
      "name": {
        "yi": "חנה פייגא (האללענדער)",
        "en": "Chana Faiga (Hollender)"
      },
      "parent": true
    },
    {
      "id": "gp-z-4",
      "side": "zafir",
      "name": {
        "yi": "משה",
        "en": "Moshe"
      }
    },
    {
      "id": "gp-z-5",
      "side": "zafir",
      "name": {
        "yi": "יואל",
        "en": "Yoel"
      }
    },
    {
      "id": "gp-z-6",
      "side": "zafir",
      "name": {
        "yi": "אסתר יענטא (גליק)",
        "en": "Esther Yenta (Glick)"
      }
    },
    {
      "id": "gp-z-7",
      "side": "zafir",
      "name": {
        "yi": "יצחק אייזיק (ייצי)",
        "en": "Yitzchak Isaac (Itzy)"
      }
    },
    {
      "id": "gp-z-8",
      "side": "zafir",
      "name": {
        "yi": "מרדכי מענדל",
        "en": "Mordechai Mendel"
      }
    },
    {
      "id": "gp-z-9",
      "side": "zafir",
      "name": {
        "yi": "יושע",
        "en": "Shia"
      }
    },
    {
      "id": "gp-e-1",
      "side": "eisdorfer",
      "name": {
        "yi": "משה דוב",
        "en": "Moshe Dov"
      },
      "parent": true
    },
    {
      "id": "gp-e-3",
      "side": "eisdorfer",
      "name": {
        "yi": "יוסף ישראל",
        "en": "Yosef Yisrael"
      }
    },
    {
      "id": "gp-e-2",
      "side": "eisdorfer",
      "name": {
        "yi": "קלמן",
        "en": "Kalman"
      }
    },
    {
      "id": "gp-e-4",
      "side": "eisdorfer",
      "name": {
        "yi": "גענענדל (פישביין)",
        "en": "Genendel (Fishbein)"
      }
    },
    {
      "id": "gp-e-5",
      "side": "eisdorfer",
      "name": {
        "yi": "יחזקאל משולם (חזקי)",
        "en": "Yechezkel Meshulam (Chesky)"
      }
    },
    {
      "id": "gp-e-6",
      "side": "eisdorfer",
      "name": {
        "yi": "שבע רבקה חיה ע\"ה",
        "en": "Sheva Rivkah Chaya a\"h"
      }
    },
    {
      "id": "gp-e-7",
      "side": "eisdorfer",
      "name": {
        "yi": "יואל",
        "en": "Yoel"
      }
    },
    {
      "id": "gp-b-1",
      "side": "breier",
      "name": {
        "yi": "לייבי",
        "en": "Leiby"
      }
    },
    {
      "id": "gp-b-2",
      "side": "breier",
      "name": {
        "yi": "אליעזר",
        "en": "Lazer"
      }
    },
    {
      "id": "gp-b-5",
      "side": "breier",
      "name": {
        "yi": "מינדי (הערשקא)",
        "en": "Mindy (Hersko)"
      }
    },
    {
      "id": "gp-b-4",
      "side": "breier",
      "name": {
        "yi": "אסתר פערל (אייזדארפער)",
        "en": "Esther Perl (Eisdorfer)"
      },
      "parent": true
    },
    {
      "id": "gp-b-3",
      "side": "breier",
      "name": {
        "yi": "הערשי",
        "en": "Hershy"
      }
    },
    {
      "id": "gp-b-6",
      "side": "breier",
      "name": {
        "yi": "גאלדי (פריעדמאן)",
        "en": "Goldy (Friedman)"
      }
    },
    {
      "id": "gp-b-7",
      "side": "breier",
      "name": {
        "yi": "רחל לאה (שווארץ)",
        "en": "Ruchel Leah (Schwartz)"
      }
    },
    {
      "id": "gp-b-8",
      "side": "breier",
      "name": {
        "yi": "שרה מלכי (בערקאוויטש)",
        "en": "Sura Malky (Berkowitz)"
      }
    },
    {
      "id": "gp-b-9",
      "side": "breier",
      "name": {
        "yi": "דיני (לעווי)",
        "en": "Dini (Lowy)"
      }
    }
  ],
  "SIDE_INFO": {
    "shia": {
      "accent": "#8B3A3A",
      "strip": {
        "yi": "יושע'ס געשוויסטער",
        "en": "Shia's siblings"
      },
      "label": {
        "yi": "געשוויסטער פון יושע",
        "en": "Sibling of Shia"
      },
      "parents": {
        "yi": "",
        "en": ""
      },
      "surname": {
        "yi": "האללענדער",
        "en": "Hollender"
      },
      "highlight": {
        "yi": " · טאטע פון אברהם יצחק און שלמה זאב",
        "en": " · Father of Avrum Yitzchok & Shloma Zev"
      }
    },
    "yides": {
      "accent": "#9A6B16",
      "strip": {
        "yi": "יהודית'ס געשוויסטער",
        "en": "Yides's siblings"
      },
      "label": {
        "yi": "געשוויסטער פון יהודית",
        "en": "Sibling of Yides"
      },
      "parents": {
        "yi": "",
        "en": ""
      },
      "surname": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      },
      "highlight": {
        "yi": " · מאמע פון אברהם יצחק און שלמה זאב",
        "en": " · Mother of Avrum Yitzchok & Shloma Zev"
      }
    },
    "hollender": {
      "accent": "#8B3A3A",
      "strip": {
        "yi": "האללענדער, יושע'ס טאטע'ס געשוויסטער",
        "en": "Hollender, Shia's father's siblings"
      },
      "label": {
        "yi": "האללענדער געשוויסטער",
        "en": "Hollender siblings"
      },
      "parents": {
        "yi": "",
        "en": ""
      },
      "surname": {
        "yi": "",
        "en": ""
      },
      "highlight": {
        "yi": " · יושע'ס טאטע",
        "en": " · Shia's father"
      }
    },
    "zafir": {
      "accent": "#2F5D50",
      "strip": {
        "yi": "זאפיר, יושע'ס מאמע'ס געשוויסטער",
        "en": "Zafir, Shia's mother's siblings"
      },
      "label": {
        "yi": "זאפיר געשוויסטער",
        "en": "Zafir siblings"
      },
      "parents": {
        "yi": "",
        "en": ""
      },
      "surname": {
        "yi": "",
        "en": ""
      },
      "highlight": {
        "yi": " · יושע'ס מאמע",
        "en": " · Shia's mother"
      }
    },
    "eisdorfer": {
      "accent": "#9A6B16",
      "strip": {
        "yi": "אייזדארפער, יהודית'ס טאטע'ס געשוויסטער",
        "en": "Eisdorfer, Yides's father's siblings"
      },
      "label": {
        "yi": "אייזדארפער געשוויסטער",
        "en": "Eisdorfer siblings"
      },
      "parents": {
        "yi": "",
        "en": ""
      },
      "surname": {
        "yi": "",
        "en": ""
      },
      "highlight": {
        "yi": " · יהודית'ס טאטע",
        "en": " · Yides's father"
      }
    },
    "breier": {
      "accent": "#3D5A73",
      "strip": {
        "yi": "ברייער, יהודית'ס מאמע'ס געשוויסטער",
        "en": "Breier, Yides's mother's siblings"
      },
      "label": {
        "yi": "ברייער געשוויסטער",
        "en": "Breier siblings"
      },
      "parents": {
        "yi": "",
        "en": ""
      },
      "surname": {
        "yi": "",
        "en": ""
      },
      "highlight": {
        "yi": " · יהודית'ס מאמע",
        "en": " · Yides's mother"
      }
    }
  },
  "GEN_SHORT": {
    "0": {
      "yi": "אונזערע קינדער",
      "en": "Our children"
    },
    "1": {
      "yi": "טאטע און מאמע",
      "en": "Parents"
    },
    "2": {
      "yi": "זיידעס און באבעס",
      "en": "Grandparents"
    },
    "3": {
      "yi": "עלטער-זיידעס און באבעס",
      "en": "Great-grandparents"
    },
    "4": {
      "yi": "עלטער-עלטער-זיידעס",
      "en": "2x great-grandparents"
    },
    "5": {
      "yi": "אור-עלטער-זיידעס",
      "en": "3x great-grandparents"
    },
    "6": {
      "yi": "★ צדיקים און דער געמיינזאמער ווארצל",
      "en": "★ Tzadikim & the shared root"
    }
  },
  "PEOPLE": [
    {
      "id": "avrum-yitzchok",
      "branch": "shared",
      "gen": 0,
      "name": {
        "yi": "אברהם יצחק האללענדער",
        "en": "Avrum Yitzchok Hollender"
      },
      "role": {
        "yi": "אונזער בכור",
        "en": "Eldest son"
      },
      "dates": {
        "yi": "געבוירן י' אלול תשע\"ח / 21 אויגוסט 2018",
        "en": "Born 10 Elul 5778 / August 21, 2018"
      },
      "towns": {
        "yi": "מאנסי, ניו יארק",
        "en": "Monsey, NY"
      },
      "namesake": {
        "yi": "הייסט נאך זיין עלטער-זיידן ר' אברהם יצחק אייזדארפער ז\"ל",
        "en": "Named after his great-grandfather R' Avraham Yitzchak Eisdorfer z\"l"
      },
      "story": {
        "yi": "אברהם יצחק טראגט דעם נאמען פון זיין עלטער-זיידן ר' אברהם יצחק אייזדארפער ז\"ל, וועלכער איז געבוירן אין דעברעצין נאך דער מלחמה און אויפגעוואקסן צו זיין א שטאלצער איד.",
        "en": "Avrum Yitzchok carries the name of his great-grandfather R' Avraham Yitzchak Eisdorfer z\"l, born in postwar Debrecen in 1946."
      },
      "image": {
        "src": "./photos/avrum-yitzchok.jpg",
        "ratio": "1600/2400",
        "alt": {
          "yi": "אברהם יצחק האללענדער",
          "en": "Avrum Yitzchok Hollender"
        },
        "caption": {
          "yi": "אברהם יצחק האללענדער",
          "en": "Avrum Yitzchok Hollender"
        }
      }
    },
    {
      "id": "zev",
      "branch": "shared",
      "gen": 0,
      "name": {
        "yi": "שלמה זאב האללענדער",
        "en": "Shloma Zev Hollender"
      },
      "role": {
        "yi": "אונזער צווייטער",
        "en": "Our second"
      },
      "dates": {
        "yi": "געבוירן ט\"ו כסלו תשפ\"ז / 24 נאוועמבער 2026",
        "en": "Born 15 Kislev 5787 / November 24, 2026"
      },
      "towns": {
        "yi": "מאנסי, ניו יארק",
        "en": "Monsey, NY"
      },
      "namesake": {
        "yi": "הייסט נאך זיין עלטער-זיידן ר' שלמה זאב ברייער ז\"ל",
        "en": "Named after his great-grandfather Reb Shlomo Zev Breier z\"l"
      },
      "story": {
        "yi": "שלמה זאב הייסט נאך זיין עלטער-זיידן ר' שלמה זאב ברייער ז\"ל פון אונגארן, מאנטרעאל און בארא פארק.",
        "en": "Shloma Zev is named after his great-grandfather Reb Shlomo Zev Breier z\"l, of Hungary, Montreal, and Boro Park."
      }
    },
    {
      "id": "shia-yides",
      "branch": "shared",
      "gen": 1,
      "name": {
        "yi": "יושע און יהודית האללענדער",
        "en": "Shia & Yides Hollender"
      },
      "role": {
        "yi": "טאטע און מאמע",
        "en": "Parents (Hollender & Eisdorfer)"
      },
      "towns": {
        "yi": "מאנסי, ניו יארק",
        "en": "Monsey, NY"
      },
      "story": {
        "yi": "דא קומען צוזאמען אלע פיר גאלדענע צווייגן: האללענדער-פריעדמאן-לאקס, זאפיר-איימער, אייזדארפער-וועבער, און ברייער-וואלדמאן. און וואס איז אזוי וואונדערליך: יושע און יהודית טרעפן זיך צוריק ביים בוטשאטשער רב! יהודית הייסט נאך איר עלטער-באבע יהודית וואלדמאן ע\"ה (1912-1991).",
        "en": "Here all four branches come together. And amazingly, both Shia's and Yides's trees meet back at R' Yisrael Dov Laks and the Buczacz Rav! Yides is named after her maternal great-grandmother Yides Waldman (1912-1991)."
      }
    },
    {
      "id": "matisyahu-hollender",
      "branch": "hollender",
      "gen": 2,
      "name": {
        "yi": "ר' מתתיהו דוב האללענדער",
        "en": "R' Matisyahu Dov Hollender"
      },
      "role": {
        "yi": "זיידע (יושע'ס טאטע)",
        "en": "Grandfather (Shia's father)"
      },
      "towns": {
        "yi": "וויליאמסבורג, ניו יארק",
        "en": "Williamsburg, NY"
      },
      "namesake": {
        "yi": "גערופן נאך זיין באבע שרה האללענדער'ס ברודער הי\"ד וואס איז אומגעקומען אינעם קריג",
        "en": "Named after his paternal grandmother Sarah Hollender's brother, who was killed in the Holocaust הי\"ד"
      },
      "story": {
        "yi": "פירט ווייטער די מסורה פון ראחאוו, פריעדמאן און לאקס.",
        "en": "He carries on the Rahov Hollender, Friedman, and Laks family."
      }
    },
    {
      "id": "chana-faiga-hollender",
      "branch": "zafir",
      "gen": 2,
      "name": {
        "yi": "חנה פייגא האללענדער (זאפיר)",
        "en": "Chana Faiga Hollender (Zafir)"
      },
      "role": {
        "yi": "באבע (יושע'ס מאמע)",
        "en": "Grandmother (Shia's mother)"
      },
      "towns": {
        "yi": "וויליאמסבורג, ניו יארק",
        "en": "Williamsburg, NY"
      },
      "namesake": {
        "yi": "הייסט נאך איר עלטער-באבע חנה פייגא (מאמע פון באבא חיה שרה זאפיר)",
        "en": "Named after her great-grandmother Chana Feiga (mother of Baba Chaya Sarah Zafir)"
      }
    },
    {
      "id": "moshe-dov-eisdorfer",
      "branch": "eisdorfer",
      "gen": 2,
      "name": {
        "yi": "ר' משה דוב אייזדארפער",
        "en": "R' Moshe Dov Eisdorfer"
      },
      "role": {
        "yi": "זיידע (יהודית'ס טאטע)",
        "en": "Grandfather (Yides's father)"
      },
      "towns": {
        "yi": "מאנסי, ניו יארק",
        "en": "Monsey, NY"
      },
      "namesake": {
        "yi": "הייסט דוב נאך זיין זיידן ר' דוב אייזדארפער הי\"ד, און דעם צוגעלייגטן נאמען משה נאכן ישמח משה",
        "en": "Named Dov after his grandfather R' Dov Eisdorfer הי\"ד, with the added name Moshe after the Yismach Moshe"
      },
      "story": {
        "yi": "זיין יוחס גייט צוריק צו פאפא, אונגוואר און חוסט, און צום רמ\"א, מהר\"ל, ש\"ך און רש\"י. ער האט מנדב געווען אין איהעל די הרחבה פונעם אהל הגג איבערן ציון פונעם ישמח משה, און דאס אויפשטעלן פון א פלאץ צו צינדן ליכט לעבן קבר פון זיין עלטער זיידן ר' פנחס סאמאטארער זצ\"ל, לעילוי נשמתו.",
        "en": "His lineage goes back to Pupa, Ungvár, and Chust, and to the Rema, Maharal, Shach, and Rashi. He donated the expansion of the roof of the Yismach Moshe's ohel and the candle-lighting area in Ujhely, l'ilui nishmas his ancestor R' Pinchas Samatarer zt\"l."
      }
    },
    {
      "id": "esther-perl-eisdorfer",
      "branch": "breuer",
      "gen": 2,
      "name": {
        "yi": "אסתר פערל אייזדארפער (ברייער)",
        "en": "Esther Perl Eisdorfer (Breier)"
      },
      "role": {
        "yi": "באבע (יהודית'ס מאמע)",
        "en": "Grandmother (Yides's mother)"
      },
      "towns": {
        "yi": "מאנסי, ניו יארק",
        "en": "Monsey, NY"
      }
    },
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
        "yi": "זיידע ר' יעקב זלמן הייסט נאך זיין אייגענעם זיידן ר' יעקב זלמן פריעד פון ראחאוו!",
        "en": "Zeide R' Yaakov Zalman is named after his own grandfather R' Yaakov Zalman Fried of Rahov!"
      },
      "siblings": [
        {
          "yi": "ישראל משה ז\"ל",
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
        "yi": "האט אויפגעשטעלט א שיינע משפחה אין וויליאמסבורג.",
        "en": "Raised a warm family in Williamsburg."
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
        "yi": "עלטער-באבע (ווייס)",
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
          "yi": "פייגא בערגער",
          "en": "Faigy Berger"
        }
      ],
      "namesake": {
        "yi": "הייסט נאך איר באבע פרומעט גוטמאן, די מאמע פון איר מאמע בריינדל לאה",
        "en": "Named after her maternal grandmother Frimet Guttman, her mother Breindel Leah's mother"
      }
    },
    {
      "id": "mordechai-hersh-weiss",
      "siblingsTitle": {
        "yi": "שוועסטער פון ר' מרדכי צבי (הערש) ווייס",
        "en": "Sisters of R' Mordechai Tzvi (Hersh) Weiss"
      },
      "siblings": [
        {
          "yi": "אילאנקא ליבע פריעדמאן (ווייס) הי\"ד",
          "en": "Ilonka Libe Friedmann (Weisz) הי\"ד"
        }
      ],
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל און בריינדל לאה ווייס (גוטמאן) ע\"ה",
        "en": "R' Mordechai Tzvi (Hersh) HaKohen Weiss z\"l & Breindel (Brandel) Leah Weiss (Guttman) a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע (ווייס)",
        "en": "2x Great-grandparents (Weiss)"
      },
      "dates": {
        "yi": "ר' מרדכי צבי: געבוירן ח' ניסן תר\"ע (17 אפריל 1910), נפטר י\"א תשרי תשנ\"ו (5 אקטאבער 1995), 85 יאר אלט · בריינדל לאה (גוטמאן, סערענא): געבוירן 1917 (לויט Geni), נפטר י\"א סיון תשנ\"ח (5 יוני 1998)",
        "en": "R' Mordechai Tzvi: born Apr 17, 1910 (8 Nisan 5670), niftar 11 Tishrei 5756 (Oct 5, 1995), age 85 · Breindel Leah (Guttman, civil name Serena): born 1917 (per Geni), niftar 11 Sivan 5758 (June 5, 1998)"
      },
      "yahrzeit": {
        "yi": "ר' מרדכי צבי: י\"א תשרי · בריינדל לאה: י\"א סיון",
        "en": "R' Mordechai Tzvi: 11 Tishrei · Breindel Leah: 11 Sivan"
      },
      "towns": {
        "yi": "סאטמאר, וויליאמסבורג (119 ראטלעדזש סט.), קרית יואל (ר' מרדכי צבי: ב 12 - 41 · בריינדל לאה: א 30 - 40)",
        "en": "Satmar, Williamsburg (119 Rutledge St.), Kiryas Yoel (R' Mordechai Tzvi: ב 12 - 41 · Breindel Leah: א 30 - 40)"
      },
      "story": {
        "yi": "ר' מרדכי צבי (הערש) הכהן ווייס, מיטן ציווילן נאמען Maximilian Weisz, זון פון ר' יוסף חיים הכהן ווייס און פייגא (האניג) ווייס, און אייניקל פון ר' אלכסנדר אריה הכהן האניג און איידא איידל האניג, איז געבוירן אין סאטמאר דעם 17טן אפריל 1910. ער איז געווען דער איינציגסטער זון, און ער האט געהאט זעקס שוועסטער, וואס אלע זענען אומגעקומען הי\"ד אין אוישוויץ. ער איז געווען א תלמיד פון דעם בעל קרן לדוד זצ\"ל, אב\"ד סאטמאר, און פון דעם בעל שם אליעזר זי\"ע, און ער איז אויך געווען פון די מבאי ביתו פון רבי אהרן ראטה בעל שומר אמונים זצ\"ל. נאך דער מלחמה איז ער געבליבן אין סאטמאר, וואו ער האט געדינט אלס מלמד פאר אידישע קינדער אונטער דער שווערער קאמוניסטישער רעגירונג. צוליב זיין מסירת נפש פאר אידישקייט האבן די קאמוניסטן אים אריינגעזעצט אין תפיסה אויף א יאר צייט, און געשלאגן מיט אכזריות ווייל ער האט בשום אופן נישט געוואלט אויסזאגן די נעמען פון אנדערע אידן. ער איז געווען נאענט צום סקולענער רבי'ן זצ\"ל אין מעשים פון הצלת ישראל. דעם 24סטן אפריל 1962 (תשכ\"ב) האט ער באקומען זיין רומענישן רייזע-דאקומענט דורך בעלגיע און ארויסגעקומען אויף דער פרייער וועלט. דער הספד אין דער אידישער צייטונג שרייבט אז אין תשכ\"ג איז ער בחסדי ד' ארויסגעקומען אויף דער פרייער וועלט, געקומען קיין ניו יארק, און זיך באזעצט אין וויליאמסבורג. מיט זיין ווייב בריינדל לאה (גוטמאן) האט ער זיך באזעצט אויף 119 ראטלעדזש סטריט אין וויליאמסבורג, געווארן א מלמד אין דער וויזניצער תלמוד תורה, געלערנט ביי שיעורים אינדערפרי און אויפדערנאכט אין סאטמארער בית המדרש, און געזאמלט פושקעס פאר מוסדות יטב לב אין ארץ ישראל. אונטן אויף זיין מצבה איז דא א הזכרה פאר משפחה וואס איז אומגעקומען הי\"ד. זייער טאכטער פרומעט הייסט נאך איר באבע פרומעט גוטמאן. אויף יד ושם און אויף דער סאטמארער מארטירער ליסטע ווערט אילאנקא ליבע פריעדמאן (ווייס), 28 יאר אלט, פון בערקו לעבן סאטמאר, די ווייב פון זלמן יחזקאל פריעדמאן, וואס איז אומגעקומען אין אוישוויץ אין מאי 1944 צוזאמען מיט אירע פיר קליינע קינדער אגי, יענעווקע, זשוזשיקא, און יאזשיקא, פארשריבן אלס א טאכטער פון יוסף חיים ווייס. מסתמא איז זי געווען איינע פון די זעקס שוועסטער וואס זענען אומגעקומען הי\"ד אין אוישוויץ. אויף Geni שטייט אויך נאך א ווייב, סורי ווייס, און א זון בנימין ווייס, א האלבער ברודער פון פרומעט. אויף Geni שטייען די געשוויסטער פון בריינדל לאה: יצחק ליפא פריעדמאן (גוטמאן) און רבקה גוטמאן. בריינדל לאה איז געבוירן געווארן אין 1917, לויט Geni. אויף איר אמעריקאנער אימיגראציע פערמיט פון 1966 שטייט 2 סעפטעמבער 1918.",
        "en": "R' Mordechai Tzvi (Hersh) HaKohen Weiss, civil name Maximilian Weisz, son of R' Yosef Chaim HaKohen Weiss and Faiga (Honig) Weiss, and grandson of R' Alexander Aryeh Honig HaCohen and Ida Idel Honig, was born in Satmar on April 17, 1910. He was the only son, and he had six sisters, all of whom perished הי\"ד in Auschwitz. He was a talmid of the Keren L'Dovid zt\"l, the av beis din of Satmar, and of the Shem Eliezer zy\"a, and he was also a frequent visitor in the home of Rav Aharon Roth, author of Shomer Emunim zt\"l. After the war he remained in Satmar, teaching young Jewish children as a melamed under Romania's harsh Communist regime. For his work keeping Yiddishkeit alive, the authorities imprisoned him for a year and beat him mercilessly when he refused to give up the names of other Jews. He was close to the Skulener Rebbe zt\"l, who esteemed him deeply for his efforts in hatzalas Yisrael. On April 24, 1962 (5722), he obtained his Romanian travel certificate via Belgium and reached the free world. The Yiddish newspaper obituary writes that in 5723 (תשכ\"ג) he came out to the free world, came to New York, and settled in Williamsburg. Settling with his wife Breindel Leah (Guttman) at 119 Rutledge St. in Williamsburg, he taught at the Vizhnitzer Talmud Torah, attended daily shiurim morning and evening in the Satmar Beis Medrash, and collected pushkes for Mosdos Yitav Lev in Eretz Yisrael. The base of his matzeiva carries a memorial for family members who were killed הי\"ד. Their daughter Frimet is named after her grandmother Frimet Guttman. Yad Vashem and the Satu Mare Martyrs List record Ilonka Libe Friedmann (Weisz), age 28, of Bercu near Satu Mare, married to Zoltan Jehezkel Friedmann, who was murdered at Auschwitz in May 1944 together with her four young children Agi, Jenoke, Zsuzsika, and Jozsika, as a daughter of Jozsef Haym Weisz. She was likely one of the six sisters who perished הי\"ד in Auschwitz. Geni also lists another wife, Suri Weisz, and a son Benjamin Weisz, a half-brother of Frimet. Geni lists Breindel Leah's siblings as Isaac Lipa Friedman (Guttman) and Rivka Gutman. Breindel Leah was born in 1917, according to Geni. Her 1966 U.S. INS permit listed Sept 2, 1918."
      },
      "siblingGroups": [
        {
          "title": {
            "yi": "געשוויסטער פון בריינדל לאה (גוטמאן)",
            "en": "Siblings of Breindel Leah (Guttman)"
          },
          "forParent": "h4b-g",
          "siblings": [
            {
              "yi": "יצחק ליפא פריעדמאן (גוטמאן)",
              "en": "Isaac Lipa Friedman (Guttman)"
            },
            {
              "yi": "רבקה גוטמאן",
              "en": "Rivka Gutman"
            }
          ]
        }
      ]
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
          "yi": "העניא (קליין) ע\"ה",
          "en": "Henya (Klein) a\"h"
        },
        {
          "yi": "חנה (צייגער)",
          "en": "Chana (Tzeiger)"
        },
        {
          "yi": "רוחי (גלאזער)",
          "en": "Ruchy (Glazer)"
        },
        {
          "yi": "אליעזר וואלף",
          "en": "Eliezer Volf"
        },
        {
          "yi": "יענקל",
          "en": "Yankel"
        }
      ],
      "story": {
        "yi": "זיין ווייב חיה רבקה (איימער) איז פון בני ברק.",
        "en": "His wife Chaya Rivkah (Eimer) is from Bnei Brak."
      }
    },
    {
      "id": "rivkah-zafir",
      "branch": "zafir",
      "gen": 3,
      "name": {
        "yi": "חיה רבקה זאפיר (איימער)",
        "en": "Chaya Rivkah Zafir (Eimer)"
      },
      "role": {
        "yi": "עלטער-באבע (איימער)",
        "en": "Great-grandmother (Eimer)"
      },
      "towns": {
        "yi": "בני ברק, וויליאמסבורג, ניו יארק",
        "en": "Bnei Brak, Williamsburg, NY"
      },
      "siblings": [
        {
          "yi": "אברהם הערש (בארא פארק)",
          "en": "Avrum Hersh (Boro Park)"
        },
        {
          "yi": "בערל (ארץ ישראל, צווילינג מיט פייגא)",
          "en": "Berel (Israel, twin with Faigy)"
        },
        {
          "yi": "פייגא (מיללער, צווילינג מיט בערל)",
          "en": "Faigy (Miller, twin with Berel)"
        },
        {
          "yi": "מרדכי (ארץ ישראל)",
          "en": "Mordechai (Israel)"
        }
      ]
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
      "yahrzeit": {
        "yi": "כ\"ב אדר א'",
        "en": "22 Adar I"
      },
      "towns": {
        "yi": "דעברעצין (32a Simonffy utca), ניו יארק",
        "en": "Debrecen (32a Simonffy utca), New York"
      },
      "namesake": {
        "yi": "אונזער אברהם יצחק הייסט נאך אים!",
        "en": "Our Avrum Yitzchok is named after him!"
      },
      "siblings": [
        {
          "yi": "רבקה (פערלשטיין)",
          "en": "Rivka (Perlstein)",
          "open": "aye-sib-rivka"
        },
        {
          "yi": "אלישבע (קורץ)",
          "en": "Shavy (Kurtz)",
          "open": "aye-sib-elisheva"
        },
        {
          "yi": "לאה (שענפעלד)",
          "en": "Leah (Schonfeld)",
          "open": "aye-sib-leah"
        }
      ],
      "story": {
        "yi": "געבוירן גלייך נאך דער מלחמה (ציווילער נאמען: טיבאר).",
        "en": "Born right after WWII; his civil name was Tibor."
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
        "yi": "עלטער-באבע (וועבער)",
        "en": "Great-grandmother (Weber)"
      },
      "dates": {
        "yi": "געבוירן תש\"ז (1947) אין אנטווערפן, בעלגיע · חתונה תשכ\"ה (1965) אין ברוקלין",
        "en": "Born 1947 in Antwerp, Belgium · married 1965 in Brooklyn"
      },
      "towns": {
        "yi": "אנטווערפן, בעלגיע, ברוקלין, ניו יארק",
        "en": "Antwerp, Belgium, Brooklyn, NY"
      },
      "namesake": {
        "yi": "הייסט נאך איר באבע יכט מאן הי\"ד, די ווייב פון ר' יחזקאל משולם טעללער",
        "en": "Named after her grandmother Yachet Mann הי\"ד, the wife of R' Yechezkel Meshulam Teller"
      },
      "siblings": [
        {
          "yi": "ישראל וועבער ז\"ל",
          "en": "Yisrael Weber z\"l",
          "open": "yw-sib-yisrael"
        },
        {
          "yi": "גענענדל (אלטמאן) ע\"ה",
          "en": "Genendel (Altman) a\"h",
          "open": "yw-sib-genendel"
        },
        {
          "yi": "יחזקאל משולם וועבער",
          "en": "Yechezkel Meshulam Weber",
          "open": "yw-sib-yechezkel"
        }
      ],
      "story": {
        "yi": "אירע עלטערן, די וועבערס, זענען געווען מבוני קהילת פאפא, מיט א יחוס צום רמ\"א, מהר\"ל, ש\"ך און רש\"י. איר יינגסטער ברודער יחזקאל משולם וועבער האט חתונה געהאט מיט מירי (מרים) וואלדמאן, א טאפעלע משפחה פארבינדונג וואס ווערט דערציילט אויפן מעשיות טאב.",
        "en": "Her parents, the Webers, were early builders of Pupa, with lineage to the Rema, Maharal, Shach, and Rashi. Her youngest brother Yechezkel Meshulam Weber is married to Miry (Miriam) Waldman, a double family connection told on the Stories tab."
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
        "yi": "ארום תרפ\"ח (1928) אונגארן, נפ' ח' חשון תשפ\"ב (14 אקטאבער 2021), באערדיגט קרית יואל",
        "en": "~1928 Hungary, d. 8 Cheshvan 5782 (Oct 14, 2021, buried Kiryas Yoel)"
      },
      "yahrzeit": {
        "yi": "ח' חשון",
        "en": "8 Cheshvan"
      },
      "towns": {
        "yi": "אונגארן, מאנטרעאל, בארא פארק, קרית יואל",
        "en": "Hungary, Montreal, Boro Park, Kiryas Yoel"
      },
      "namesake": {
        "yi": "אונזער שלמה זאב טראגט זיין נאמען!",
        "en": "Our Shloma Zev carries his name!"
      },
      "siblings": [
        {
          "yi": "אסתר (גאטליעב)",
          "en": "Esther (Gottlieb)"
        },
        {
          "yi": "ר' חיים יוסף ברייער ז\"ל (מאנטרעאל)",
          "en": "R' Chaim Yosef Breier z\"l (Montreal)"
        },
        {
          "yi": "ר' יעקב ברייער (וויליאמסבורג)",
          "en": "R' Yaakov Breier (Williamsburg)"
        },
        {
          "yi": "ר' אברהם ברייער ז\"ל",
          "en": "R' Avraham Breier z\"l"
        },
        {
          "yi": "הענטשי (העכט)",
          "en": "Hentshy (Hecht)"
        }
      ],
      "story": {
        "yi": "אלס בחור איז ער ארויס פון אונגארן אויף דער לעצטער שיף פאר די מלחמה, מיט די ברכה פונעם סאטמארן רבי'ן. דאס רוב פון זיין לעבן האט ער געוואוינט אין מאנטרעאל (וואו זיין ברודער ר' חיים יוסף האט אויך געוואוינט), וואו ער איז געווען באקאנט אלס א גרויסער מתמיד און א איד מיט יראת שמים און חסידות. ארום 15 יאר פאר זיין פטירה האט ער זיך אריבערגעצויגן קיין בארא פארק, וואו ער האט פארברענגט זיינע טעג אין לערנען, געזאגט שיעורים אינעם סאטמארן בית המדרש און געדאווענט אינעם וואלקאנער בית המדרש אויף 57סטע גאס. נפטר געווארן צו 93 יאר. ער איז געווען דער דריטער פון זעקס קינדער. זיין עלטסטע שוועסטער אסתר האט חתונה געהאט מיט בן ציון גאטליעב, א זון פון א סטראפקאווער רב, וואס איז געווען א חזן. נאך איר איז געקומען זיין ברודער ר' חיים יוסף ברייער ז\"ל פון מאנטרעאל, דערנאך ר' שלמה זאב אליין, דערנאך זיין ברודער ר' יעקב ברייער, וואס האט געוואוינט אין וויליאמסבורג און איז געווען אן איידעם ביי זילבער. דערנאך זיין ברודער ר' אברהם ברייער ז\"ל, אן איידעם ביי ר' יעקב קליין פון קראסנא, און די יינגסטע איז געווען זיין שוועסטער הענטשי, וואס האט חתונה געהאט מיט העכט.",
        "en": "As a bachur he left Hungary on the last boat before the war, with the Satmar Rebbe's bracha. He lived most of his life in Montreal (alongside his brother R' Chaim Yosef), where he was known for his hasmada in learning and for his yiras Shamayim and chassidus. About 15 years before his petirah he moved to Boro Park, where he spent his days learning, gave shiurim in the Satmar Beis Medrash, and davened at the Volkoner Beis Medrash on 57th Street. He was niftar at 93. He was the third of six children. His oldest sister Esther married Bentzion Gottlieb, the son of a Stropkover Rav, who was a chazzan. After her came his brother R' Chaim Yosef Breier z\"l of Montreal, then R' Shlomo Zev himself, then his brother R' Yaakov Breier, who lived in Williamsburg and was a son-in-law of Silber. Then came his brother R' Avraham Breier z\"l, a son-in-law of R' Yaakov Klein of Krasna, and the youngest was his sister Hentshy, who married Hecht."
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
        "yi": "עלטער-באבע (וואלדמאן)",
        "en": "Great-grandmother (Waldman)"
      },
      "towns": {
        "yi": "מאנטרעאל, בארא פארק",
        "en": "Montreal, Boro Park"
      },
      "siblings": [
        {
          "yi": "ר' שמחה וואלדמאן ז\"ל",
          "en": "R' Simcha Waldman z\"l"
        },
        {
          "yi": "ישראל מאיר וואלדמאן (לעיקוואוד)",
          "en": "Yisrael Meir Waldman (Lakewood)"
        }
      ],
      "story": {
        "yi": "איר ברודער ר' שמחה וואלדמאן ז\"ל איז נפטר געווארן ט' ניסן תשע\"ו (אפריל 2016) און ליגט אין קרית יואל. איר יינגערער ברודער ישראל מאיר וואלדמאן וואוינט אין לעיקוואוד. די עלטסטע טאכטער פון איר עלטסטן ברודער ר' שמחה וואלדמאן ז\"ל האט חתונה געהאט מיט יחזקאל משולם וועבער, א טאפעלע משפחה פארבינדונג וואס ווערט דערציילט אויפן מעשיות טאב.",
        "en": "Her brother R' Simcha Waldman z\"l was niftar 9 Nissan 5776 (April 2016) and is buried in Kiryas Yoel. Her younger brother Yisrael Meir Waldman lives in Lakewood. The oldest daughter of her oldest brother R' Simcha Waldman z\"l married Yechezkel Meshulam Weber, a double family connection told on the Stories tab."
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
        "yi": "ר' חיים: געבוירן ב' טבת תרע\"ד (31 דעצעמבער 1913) · יהודית (דייטש): געבוירן ב' ניסן תרע\"ב (20 מערץ 1912), נפ' כ\"ט אב תשנ\"א (9 אויגוסט 1991) · חתונה: ארום 1938",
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
          "yi": "מרדכי וואלדמאן (געבוירן 1910)",
          "en": "Mordche Waldman (b. 1910)"
        }
      ],
      "story": {
        "yi": "זיי זענען אויך געווען די עלטערן פון ר' שמחה וואלדמאן ז\"ל און פון ישראל מאיר וואלדמאן. זייער אור-אייניקל יהודית האללענדער הייסט נאך יהודית וואלדמאן. אירע עלטערן: יעקב (יאקאב) דייטש איז געבוירן געווארן י\"ז אב תרמ\"ה (29 יולי 1885) אין סיגעט, און איז געווען א בעל מלאכה. ער האט חתונה געהאט מיט מינדל (באש) דעם 16טן יוני 1910 אין סיגעט, און איז נפטר געווארן כ\"ז אייר תש\"ד (20 מאי 1944) אין סיגעט. מינדל (באש) איז געבוירן געווארן י\"ז אייר תרנ\"א (25 מאי 1891) אין סיגעט, און איז נפטר געווארן אין סיגעט.",
        "en": "They were also the parents of R' Simcha Waldman z\"l and of Yisrael Meir Waldman. Their great-granddaughter Yides Hollender is named after Yides Waldman. Her parents: Yakov (Jakob) Deutsch was born July 29, 1885 in Sighet, and was a tradesman. He married Mindel (Basch) on June 16, 1910 in Sighet, and passed away May 20, 1944 in Sighet. Mindel (Basch) was born May 25, 1891 in Sighet, and passed away in Sighet."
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
        "yi": "ר' זלמן לייב: תרמ\"ח-תש\"ד (1888-1944) · חיה פערל (גרינבוים): געבוירן כ\"ה תשרי תרמ\"ג (8 אקטאבער 1882), נפ' תש\"ד (1944)",
        "en": "R' Zalmen Leib: 1888-1944 · Chaya Perel (Greenbaum): 1882-1944"
      },
      "towns": {
        "yi": "ר' זלמן לייב: ביסטריץ, רומעניע (געבורט) · חיה פערל: האדנאנאש, אונגארן (געבורט)",
        "en": "R' Zalmen Leib: Bistritz (Bistrița), Romania (birth) · Chaya Perel: Hajdúnánás, Hungary (birth)"
      },
      "story": {
        "yi": "עלטערן פון ר' חיים וואלדמאן (געבוירן 1913 אין מיהאפאלווא, רומעניע) און פון זיין ברודער מרדכי וואלדמאן (געבוירן 1910). ר' זלמן לייב וואלדמאן איז געווען א סוחר. ביידע זענען אומגעקומען על קידוש השם אין אוישוויץ אין 1944. ר' זלמן לייב איז איבערגעגעבן געווארן צו יד ושם דורך זיין שוואגער ברוך גרינבוים.",
        "en": "Parents of R' Chaim Waldman (born 1913 in Mihafolvo, Romania) and of his brother Mordche Waldman (born 1910). R' Zalmen Leib Waldman was a merchant. Chaya Perel (Greenbaum) was born on October 8, 1882. Both were murdered in Auschwitz in 1944. R' Zalmen Leib was reported to Yad Vashem by his brother-in-law Baruch Grinbaum."
      }
    },
    {
      "id": "yosef-greenbaum",
      "branch": "breuer",
      "name": {
        "yi": "ר' יוסף ז\"ל און ראזא פרומעט רחל (בראון) גרינבוים ע\"ה",
        "en": "R' Yosef z\"l & Roza Frimet Rachel (Braun) Greenbaum a\"h"
      },
      "role": {
        "yi": "עלטערן פון חיה פערל (גרינבוים) וואלדמאן הי\"ד",
        "en": "Parents of Chaya Perel (Greenbaum) Waldman הי\"ד"
      },
      "dates": {
        "yi": "ר' יוסף: געבוירן י\"א תשרי תרט\"ו (3 אקטאבער 1854), נפ' כ\"ה תמוז תרע\"ה (7 יולי 1915) · ראזא פרומעט רחל (בראון): געבוירן י\"ח אייר תרי\"ג (26 מאי 1853)",
        "en": "R' Yosef: b. Oct 3, 1854, d. Jul 7, 1915 · Roza Frimet Rachel (Braun): b. May 26, 1853"
      },
      "yahrzeit": {
        "yi": "ר' יוסף: כ\"ה תמוז",
        "en": "R' Yosef: 25 Tammuz"
      },
      "towns": {
        "yi": "ר' יוסף: האדנאנאש, אונגארן (געבורט און קבורה) · ראזא פרומעט רחל (בראון): נירמיהאלדי, אונגארן (געבורט)",
        "en": "R' Yosef: Hajdúnánás, Hungary (birth and burial) · Roza Frimet Rachel (Braun): Nyírmihálydi, Hungary (birth)"
      },
      "story": {
        "yi": "עלטערן פון חיה פערל (גרינבוים) וואלדמאן הי\"ד, וואס איז געבוירן געווארן דעם 8טן אקטאבער 1882 אין האדנאנאש, אונגארן. ר' יוסף (יאזשעף) גרינבוים איז געווען א רב אין האדנאנאש, און האט מחבר געווען דעם ספר הכרמל.",
        "en": "Parents of Chaya Perel (Greenbaum) Waldman הי\"ד, who was born October 8, 1882 in Hajdúnánás, Hungary. R' Yosef (József) Greenbaum was a rabbi in Hajdúnánás and wrote the sefer HaCarmel (הכרמל)."
      }
    },
    {
      "id": "mordechai-grunbaum",
      "branch": "breuer",
      "name": {
        "yi": "מרדכי (מארצעל) ז\"ל און פערל (פריעדלענדער) גרינבוים ע\"ה",
        "en": "Mordechai (Marczell) z\"l & Perel (Friedlander) Grünbaum a\"h"
      },
      "role": {
        "yi": "עלטערן פון ר' יוסף גרינבוים",
        "en": "Parents of R' Yosef Greenbaum"
      },
      "dates": {
        "yi": "מרדכי: געבוירן תקפ\"ד (1824), נפ' ט\"ז תשרי תר\"ע (1 אקטאבער 1909) · פערל (פריעדלענדער): געבוירן תקצ\"ו (1836)",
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
        "yi": "זייער זון ר' יוסף גרינבוים איז געווען דער רב פון האדנאנאש און מחבר פון ספר הכרמל. פערל איז אויך פארשריבן אלס דזשארדזשי, און איר פאמיליע נאמען אלס פארקאש-פריעדלענדער.",
        "en": "Their son R' Yosef Greenbaum was the rabbi of Hajdúnánás and author of the sefer HaCarmel. Perel was also recorded as Györgyi, and her family name as Farkas-Friedlander."
      }
    },
    {
      "id": "getzil-sarah-hollender",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "ר' אליקים צבי (געציל) ז\"ל און שרה (פריעדמאן) האללענדער ע\"ה",
        "en": "R' Elyakim Tzvi (Getzil) z\"l & Sarah (Friedman) Hollender a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און עלטער-עלטער-באבע",
        "en": "2x Great-grandparents (Hollender / Friedman)"
      },
      "dates": {
        "yi": "ר' געציל: ארום תרפ\"ח (~1928), נפ' כ\"א כסלו תשנ\"ז (1997) · שרה: געבוירן י\"ד שבט תרפ\"ט (25 יאנואר 1929), נפ' כ\"ו ניסן תשע\"ה (15 אפריל 2015)",
        "en": "R' Getzil: ~1928, d. 21 Kislev 5757 (1997) · Sarah: b. Jan 25, 1929, d. 26 Nissan 5775 (Apr 15, 2015)"
      },
      "yahrzeit": {
        "yi": "ר' געציל: כ\"א כסלו · שרה: כ\"ו ניסן",
        "en": "R' Getzil: 21 Kislev · Sarah: 26 Nissan"
      },
      "towns": {
        "yi": "ראחאוו (מאראמאראש), קרית יואל (#1732, #1211)",
        "en": "Rahov (Maramures), Kiryas Yoel (#1732, #1211)"
      },
      "story": {
        "yi": "ר' אליקים צבי (געציל) האללענדער פון ראחאוו און שרה (פריעדמאן). זיין מצבה אין קרית יואל (#1732) האט אנטפלעקט אונזער האללענדער-שטעטל ראחאוו, און דורך באבע שרה (#1211) קומט די האללענדער-משפחה צו ר' אברהם דוד לאקס הי\"ד און דעם בוטשאטשער רב! זייער אייניקל ר' מתתיהו דוב האללענדער הייסט נאך באבע שרה'ס ברודער הי\"ד וואס איז אומגעקומען אינעם קריג. זייער אור-אייניקל שרה האללענדער, טאכטער פון ר' מתתיהו דוב, הייסט נאך באבע שרה.",
        "en": "R' Elyakim Tzvi (Getzil) Hollender of Rahov and Sarah (Friedman). His Kiryas Yoel matzeiva (#1732) revealed the Hollender hometown of Rahov, and through Bubby Sarah (#1211) the Hollender family traces back to R' Avraham David Laks Hy\"d and the Buczacz Rav! Their grandson R' Matisyahu Dov Hollender is named after Bubby Sarah's brother, who was killed in the Holocaust הי\"ד. Their great-granddaughter Sarah Hollender, daughter of R' Matisyahu Dov, is named after Bubby Sarah."
      }
    },
    {
      "id": "getzil-hollender",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "ר' אליקים צבי (געציל) האללענדער ז\"ל",
        "en": "R' Elyakim Tzvi (Getzil) Hollender z\"l"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע (ראחאוו)",
        "en": "2x Great-grandfather (from Rahov)"
      },
      "dates": {
        "yi": "געבוירן ארום תרפ\"ח (~1928), נפ' כ\"א כסלו תשנ\"ז (1997)",
        "en": "b. ~1928, d. 21 Kislev 5757 (1997)"
      },
      "yahrzeit": {
        "yi": "כ\"א כסלו",
        "en": "21 Kislev"
      },
      "towns": {
        "yi": "ראחאוו (מאראמאראש), קרית יואל (#1732)",
        "en": "Rahov (Maramureș), Kiryas Yoel (#1732)"
      },
      "namesake": {
        "yi": "זיין אור-אייניקל אליקים צבי (הערשי) האללענדער הייסט נאך אים",
        "en": "His great-grandson Elyakim Tzvi (Hershy) Hollender is named after him"
      },
      "story": {
        "yi": "די מצבה אין קרית יואל (#1732) האט אנטפלעקט אונזער האללענדער-שטעטל ראחאוו און צוויי פריערדיגע דורות ביז ר' יעקב זלמן פריעד!",
        "en": "His Kiryas Yoel matzeiva (#1732) showed us the Hollender hometown of Rahov and two earlier generations back to R' Yaakov Zalman Fried!"
      }
    },
    {
      "id": "sarah-hollender",
      "branch": "hollender",
      "gen": 4,
      "name": {
        "yi": "שרה האללענדער (פריעדמאן) ע\"ה",
        "en": "Sarah Hollender (Friedman) a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-באבע",
        "en": "2x Great-grandmother"
      },
      "dates": {
        "yi": "געבוירן י\"ד שבט תרפ\"ט (25 יאנואר 1929), נפ' כ\"ו ניסן תשע\"ה (15 אפריל 2015)",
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
        "yi": "איר טאטע ר' מרדכי פריעדמאן איז געווען א שוחט. דורך איר קומט די האללענדער-משפחה צו ר' אברהם דוד לאקס הי\"ד און דעם בוטשאטשער רב! איר אייניקל ר' מתתיהו דוב האללענדער הייסט נאך איר ברודער הי\"ד וואס איז אומגעקומען אינעם קריג.",
        "en": "Her father R' Mordechai Friedman was a shochet. Through her, the Hollender family goes back to R' Avraham David Laks הי\"ד and the Buczacz Rav! Her grandson R' Matisyahu Dov Hollender is named after her brother, who was killed in the Holocaust הי\"ד."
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
      },
      "siblings": [
        {
          "yi": "פרומעט ראזענפעלד",
          "en": "Frimet Rosenfeld"
        }
      ],
      "siblingGroups": [
        {
          "title": {
            "yi": "האלבע געשוויסטער פון שרה (קינדער פון ר' מרדכי פריעדמאן און זיין צווייטע ווייב פרומע אבראמאוויטש)",
            "en": "Half-siblings of Sarah (children of R' Mordechai Friedman and his second wife Fruma Abramowitz)"
          },
          "siblings": [
            {
              "yi": "משה פריעדמאן",
              "en": "Moshe Friedman"
            },
            {
              "yi": "צפורה בלום",
              "en": "Tzipora Blum"
            },
            {
              "yi": "אסתר גראהמאן",
              "en": "Esther Grohman"
            }
          ],
          "forParent": "__none__"
        }
      ]
    },
    {
      "id": "chaim-zafir",
      "branch": "zafir",
      "gen": 4,
      "name": {
        "yi": "ר' חיים ז\"ל און באבא חיה שרה (גראס) זאפיר ע\"ה",
        "en": "R' Chaim z\"l & Baba Chaya Sarah (Gross) Zafir a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע",
        "en": "2x Great-grandparents (Zafir)"
      },
      "dates": {
        "yi": "ר' חיים: געבוירן ט\"ו אלול תרע\"ד (6 סעפטעמבער 1914), נפ' כ\"א סיון תשס\"ד (10 יוני 2004, 90) · חיה שרה: געבוירן כ\"ו אב תרפ\"ב (20 אויגוסט 1922), נפ' כ\"ח כסלו תשס\"ב (13 דעצעמבער 2001, 80)",
        "en": "R' Chaim: b. Sep 6, 1914, d. 21 Sivan 5764 (Jun 10, 2004, age 90) · Chaya Sarah: b. Aug 20, 1922, d. 28 Kislev 5762 (Dec 13, 2001, age 80)"
      },
      "yahrzeit": {
        "yi": "ר' חיים: כ\"א סיון · חיה שרה: כ\"ח כסלו",
        "en": "R' Chaim: 21 Sivan · Chaya Sarah: 28 Kislev"
      },
      "towns": {
        "yi": "רומעניע (געבורט), בני ברק, ברוקלין, סאטמאר בית החיים, קרית יואל (#184, #784)",
        "en": "Romania (birth), Bnei Brak, Brooklyn, Satmar Cemetery, Kiryas Yoel (#184, #784)"
      },
      "story": {
        "yi": "ר' חיים האט פארלוירן זיין ערשטע משפחה אין חורבן אייראפע און מיט גבורה איבערגעבויט מיט באבא חיה שרה. א באליבטער בדחן און זינגער, דערמאנט אין 'שערים' (1958) אין בני ברק!",
        "en": "R' Chaim lost his first family in the Holocaust and courageously rebuilt with survivor Baba Chaya Sarah. A beloved badchan & wedding singer cited in the 1958 She'arim newspaper in Bnei Brak!"
      },
      "image": {
        "src": "./photos/chaim-zafir.jpg",
        "ratio": "1100/825",
        "alt": {
          "yi": "ר' חיים ז\"ל און באבא חיה שרה (גראס) זאפיר ע\"ה",
          "en": "R' Chaim z\"l & Baba Chaya Sarah (Gross) Zafir a\"h"
        },
        "caption": {
          "yi": "ר' חיים און באבא חיה שרה זאפיר (רעסטארירט בילד)",
          "en": "R' Chaim & Baba Chaya Sarah Zafir (restored portrait)"
        }
      }
    },
    {
      "id": "yehoshua-esther-eimer",
      "siblingGroups": [
        {
          "title": {
            "yi": "געשוויסטער פון ר' יהושע איימער",
            "en": "Siblings of R' Shia Eimer"
          },
          "forParent": "z5a",
          "siblings": [
            {
              "yi": "נפתלי (נאנדאר) איימער הי\"ד (געבוירן 1920 אין מאטעסאלקא)",
              "en": "Naftali (Nandor) Eimer הי\"ד (born 1920 in Mátészalka)"
            },
            {
              "yi": "צבי",
              "en": "Tzvi"
            }
          ]
        },
        {
          "title": {
            "yi": "געשוויסטער פון אסתר יענטא איימער (שטיינבערגער)",
            "en": "Siblings of Esther Yenta Eimer (Steinberger)"
          },
          "forParent": "z5b",
          "siblings": [
            {
              "yi": "ישראל משה שטיינבערגער (האט איבערגעלעבט)",
              "en": "Yisrael Moshe Steinberger (survived)"
            },
            {
              "yi": "חיים שטיינבערגער הי\"ד (געבוירן 1904, שוחט אין הערנאדסענטאנדראש, ווייב פייגא (קרויס), אומגעקומען 1943 אין אוקריינא)",
              "en": "Chaim Steinberger הי\"ד (born 1904, shochet in Hernádszentandrás, married Feiga (Krausz), died 1943 in Ukraine)"
            },
            {
              "yi": "אייזיק לייב שטיינבערגער הי\"ד (געבוירן 1905 אין נירבאטאר, סוחר אין אויפעסט, ווייב אסתר (פריימאן))",
              "en": "Aizik Leib Steinberger הי\"ד (born 1905 in Nyírbátor, merchant in Újpest, married Ester (Freiman))"
            },
            {
              "yi": "ליפא שטיינבערגער הי\"ד (געבוירן 1908, בעל הבית פון א דרוקעריי, ווייב מלכה (פרייז))",
              "en": "Lipa Steinberger הי\"ד (born 1908, print shop owner, married Malka (Preis))"
            },
            {
              "yi": "פריידא שטיינבערגער הי\"ד (געבוירן 1922, נייטארין)",
              "en": "Frieda Steinberger הי\"ד (born 1922, seamstress)"
            },
            {
              "yi": "בן ציון (בענציון) שטיינבערגער הי\"ד (געבוירן 1925, איינבינדער)",
              "en": "Bencijon (Ben Zion) Steinberger הי\"ד (born 1925, bookbinder)"
            }
          ]
        }
      ],
      "branch": "zafir",
      "gen": 4,
      "name": {
        "yi": "ר' יהושע ז\"ל און אסתר יענטא (שטיינבערגער) איימער ע\"ה",
        "en": "R' Shia z\"l & Esther Yenta (Steinberger) Eimer a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע",
        "en": "2x Great-grandparents (Eimer)"
      },
      "dates": {
        "yi": "ר' יהושע: געבוירן 15 אויגוסט 1912 (אונגארן), נפ' י\"ז טבת תשנ\"ב (24 דעצעמבער 1991) · אסתר יענטא: געבוירן נירבאטאר, אונגארן, נפ' י' ניסן תשמ\"א (14 אפריל 1981) · ביידע באערדיגט אין בני ברק",
        "en": "R' Shia: b. Aug 15, 1912 (Hungary), d. Dec 24, 1991 (17 Tevet 5752), buried Bnei Brak · Esther Yenta: born in Nyírbátor, Hungary, d. Apr 14, 1981 (10 Nissan 5741), buried Bnei Brak"
      },
      "yahrzeit": {
        "yi": "ר' יהושע: י\"ז טבת · אסתר יענטא: י' ניסן",
        "en": "R' Shia: 17 Tevet · Esther Yenta: 10 Nissan"
      },
      "towns": {
        "yi": "אונגארן (אסתר יענטא געבוירן אין נירבאטאר), בני ברק",
        "en": "Hungary (Esther Yenta born in Nyírbátor), Bnei Brak"
      },
      "namesake": {
        "yi": "אסתר יענטא האללענדער, טאכטער פון חנה פייגא, הייסט נאך אסתר יענטא איימער ע\"ה",
        "en": "Esther Yenta Hollender, daughter of Chana Faiga, is named after Esther Yenta Eimer a\"h"
      },
      "story": {
        "yi": "ר' יהושע'ס עלטערן ר' צבי איימער בן ר' נפתלי (י\"ב/י\"ג אייר תש\"ד) און פייגא (גונצלער) בת ר' יצחק אייזיק (כ\"ח אייר תש\"ד) מיט 9 קינדער זענען אומגעקומען ע\"ק השם. אסתר יענטא'ס עלטערן: ר' אברהם צבי שטיינבערגער בן ר' ישראל משה (ג' סיון) און רבקה (שווארץ) בת ר' זאב דוב הי\"ד.",
        "en": "R' Shia's parents R' Tzvi Eimer ben R' Naftali (12/13 Iyar 5704) & Feiga (Gunczler) bas R' Yitzchak Isaac (28 Iyar 5704) perished in the Holocaust together with 9 of their children. Esther Yenta's parents: R' Avraham Tzvi Steinberger ben R' Yisrael Moshe (3 Sivan) & Rivkah (Schwartz) bas R' Zev Dov הי\"ד."
      },
      "image": {
        "src": "./photos/esther-yenta-eimer-portrait.jpg",
        "ratio": "864/887",
        "alt": {
          "yi": "מרת אסתר יענטא איימער ע\"ה",
          "en": "Esther Yenta Eimer a\"h"
        },
        "caption": {
          "yi": "מרת אסתר יענטא איימער ע\"ה (רעסטארירט פארטרעט)",
          "en": "Esther Yenta Eimer a\"h (restored portrait)"
        }
      }
    },
    {
      "id": "dov-eisdorfer",
      "branch": "eisdorfer",
      "gen": 4,
      "name": {
        "yi": "ר' דוב (בערל) אייזדארפער הי\"ד",
        "en": "R' Dov (Berl/Bernard) Eisdorfer הי\"ד"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע",
        "en": "2x Great-grandfather"
      },
      "dates": {
        "yi": "געבוירן ג' אייר תרס\"ז (17 אפריל 1907) אין אונגוואר · נפ' כ' תשרי תשכ\"ג (18 אקטאבער 1962)",
        "en": "Born Apr 17, 1907 (3 Iyar 5667) in Ungvar · 20 Tishrei 5723 (Oct 18, 1962)"
      },
      "yahrzeit": {
        "yi": "כ' תשרי (חול המועד סוכות)",
        "en": "20 Tishrei"
      },
      "towns": {
        "yi": "אונגוואר, דעברעצין, וויליאמסבורג · באערדיגט בית משה בית החיים, וועסט באבילון, ניו יארק (2-18-13 #6)",
        "en": "Ungvár, Debrecen, Williamsburg · buried Beth Moses Cemetery, West Babylon, NY (2-18-13 #6)"
      },
      "namesake": {
        "yi": "זיין אייניקל ר' משה דוב אייזדארפער הייסט דוב נאך אים",
        "en": "His grandson R' Moshe Dov Eisdorfer is named Dov after him"
      },
      "siblings": [
        {
          "yi": "ר' שמואל הי\"ד (1902-1944, אומגעקומען אין אוישוויץ)",
          "en": "R' Shmuel הי\"ד (1902-1944, killed in Auschwitz)"
        },
        {
          "yi": "ר' זלמן לייב הי\"ד (געבוירן 1905)",
          "en": "R' Zalman Leib הי\"ד (born 1905)"
        },
        {
          "yi": "רבקה (דאווידאוויטש) הי\"ד (געבוירן 1906)",
          "en": "Rivka (Davidovitz) הי\"ד (born 1906)"
        },
        {
          "yi": "חנה ליבא (ראטענשטיין) הי\"ד (געבוירן 1912)",
          "en": "Chana Liba (Rottenstein) הי\"ד (born 1912)"
        },
        {
          "yi": "ר' אלעזר (בית וגן, ירושלים) (1916-2000)",
          "en": "R' Elazar (Bayit Vegan, Jerusalem) (1916-2000)"
        },
        {
          "yi": "ר' יחזקאל שרגא (וויליאמסבורג) (1920-2006)",
          "en": "R' Yechezkel Shraga (Williamsburg) (1920-2006)"
        },
        {
          "yi": "מענדל (1924, אוועק אלס פיצל קינד)",
          "en": "Mendel (1924, died as a baby)"
        },
        {
          "yi": "שרה (לאנדא) (וויליאמסבורג) (1925-1998)",
          "en": "Sarah (Landau) (Williamsburg) (1925-1998)"
        }
      ],
      "story": {
        "yi": "אומגעקומען אין וויליאמסבורג בשעת ער האט געטראגן נדבות פאר א ישיבה; ניו יארק'ס מעיאר ראבערט וואגנער האט געשיקט א טעלעגראמע פון ניחום אבלים. לויט די צייטונגען פון 1962 איז ער געווען 55 יאר אלט, געקומען קיין אמעריקע ארום 1948 מיט זיין ווייב און פינף קינדער, און געווען דער קאסירער פון ישיבה יטב לב דסאטמאר; ארום 10,000 אידן האבן אים מלווה געווען צו זיין לוויה. ער האט געהאט אכט געשוויסטער. דריי האבן איבערגעלעבט: ר' אלעזר, וואס האט געוואוינט מיט זיין ווייב בתיה אויף רחוב משולם ראט 4 אין בית וגן, ירושלים, ר' יחזקאל שרגא אין וויליאמסבורג, און זיין שוועסטער שרה לאנדא, ווייב פון אברהם הערש (צבי) לאנדא, דער בעל הבית פון Continental Sprinklers, אין וויליאמסבורג. זיין ברודער ר' שמואל איז אומגעקומען אין אוישוויץ, און אזוי אויך זיין ברודער ר' זלמן לייב, זיין שוועסטער רבקה (דאווידאוויטש) און זיין שוועסטער חנה ליבא (ראטענשטיין). זיין ברודער מענדל איז אוועק אלס פיצל קינד.",
        "en": "Murdered in Williamsburg while carrying yeshiva donations; NYC Mayor Robert F. Wagner sent a condolence telegram. 1962 newspaper reports say he was 55, came to America around 1948 with his wife and five children, and served as treasurer of Yeshiva Yetev Lev D’Satmar; about 10,000 mourners attended his funeral. He had eight siblings. Three survived: R' Elazar, who lived with his wife Basya at Rechov Meshulam Rath 4 in Bayit Vegan, Jerusalem, R' Yechezkel Shraga in Williamsburg, and his sister Sarah Landau, wife of Avraham Hersh (Tzvi) Landau, the owner of Continental Sprinklers, in Williamsburg. His brother R' Shmuel was killed in Auschwitz, as were his brother R' Zalman Leib, his sister Rivka (Davidovitz) and his sister Chana Liba (Rottenstein). His brother Mendel died as a baby."
      },
      "image": {
        "src": "./photos/havdalah-with-r-dov.jpg",
        "ratio": "1100/1075",
        "alt": {
          "yi": "ר' דוב אייזדארפער הי\"ד מאכט הבדלה",
          "en": "R' Dov Eisdorfer הי\"ד making Havdalah"
        },
        "caption": {
          "yi": "ר' דוב אייזדארפער הי\"ד ביי הבדלה",
          "en": "R' Dov Eisdorfer הי\"ד making Havdalah"
        }
      }
    },
    {
      "id": "rachel-eisdorfer",
      "branch": "eisdorfer",
      "gen": 4,
      "name": {
        "yi": "באבע רחל (ראזא) אייזדארפער (לעבאוויטש) ע\"ה",
        "en": "Bubby Rachel (Róza) Eisdorfer (Lebovits) a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-באבע",
        "en": "2x Great-grandmother"
      },
      "dates": {
        "yi": "געבוירן ב' סיון תרפ\"ב (29 מאי 1922) אין חוסט · חתונה תש\"א (1941) אין אונגוואר · נפ' כ\"ד ניסן תשע\"ג (4 אפריל 2013)",
        "en": "Born May 29, 1922 (2 Sivan 5682) in Chust · married 1941 in Ungvar · d. 24 Nissan 5773 (Apr 4, 2013)"
      },
      "yahrzeit": {
        "yi": "כ\"ד ניסן",
        "en": "24 Nissan"
      },
      "towns": {
        "yi": "חוסט, דעברעצין, ניו יארק, קרית יואל (#1103)",
        "en": "Chust, Debrecen, New York, Kiryas Yoel (#1103)"
      },
      "siblings": [
        {
          "yi": "בלאנקא (לעבאוויטש)",
          "en": "Blanka (Lebovits)"
        }
      ],
      "story": {
        "yi": "האט איבערגעלעבט די מלחמה באהאלטן אין א הייל! שפעטער חתונה געהאט מיט ר' יוסף ברוך גליקמאן.",
        "en": "Survived WWII hiding in a cave! Later remarried R' Yosef Baruch Gluckman."
      },
      "image": {
        "src": "./photos/matzeiva-rachel-eisdorfer-1103.jpg",
        "ratio": "578/1100",
        "alt": {
          "yi": "מצבה פון באבע רחל אייזדארפער ע\"ה",
          "en": "Matzeiva of Bubby Rachel Eisdorfer a\"h"
        },
        "caption": {
          "yi": "מצבה אין קרית יואל (#1103), מרת רחל בת ר' יצחק הלוי",
          "en": "Kiryas Yoel matzeiva (#1103), Rachel bas R' Yitzchak HaLevi"
        }
      }
    },
    {
      "id": "moshe-bracha-breuer",
      "branch": "breuer",
      "gen": 4,
      "name": {
        "yi": "ר' משה ז\"ל און ברכה איידל (ליכטמאן) ברייער ע\"ה",
        "en": "R' Moshe z\"l & Bracha Eidel (Lichtman) Breier a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע",
        "en": "2x Great-grandparents (Breier)"
      },
      "dates": {
        "yi": "ר' משה בן ר' חיים אריה: געבוירן תרס\"א (1901) סקערנעצא, נפ' אב תשל\"ג (אויגוסט 1973) ברוקלין, באערדיגט סאוט ברונסוויק, ניו דזשערזי (#10099) · ברכה איידל (ליכטמאן): געבוירן תרס\"ג (אויגוסט 1903), נפ' ט' ניסן תשמ\"ט (14 אפריל 1989), באערדיגט ניו דזשערזי (#10464), 86 יאר",
        "en": "R' Moshe ben R' Chaim Aryeh: b. 1901 Skernetza, d. Aug 1973 Brooklyn, buried South Brunswick, NJ (#10099) · Bracha Eidel (Lichtman): b. Aug 1903, d. 9 Nissan 5749 (Apr 14, 1989), buried NJ (#10464), age 86"
      },
      "yahrzeit": {
        "yi": "ר' משה: כ' אב · ברכה איידל: ט' ניסן",
        "en": "R' Moshe: 20 Av · Bracha Eidel: 9 Nissan"
      },
      "towns": {
        "yi": "סקערנעצא, טשעכאסלאוואקיי (ר' משה, געבורט), ברוקלין, ניו דזשערזי · ברידער אין מאנטרעאל און קרית יואל",
        "en": "Skernetza, Czechoslovakia (R' Moshe, birth), Brooklyn, New Jersey · sons in Montreal & Kiryas Yoel"
      },
      "namesake": {
        "yi": "זייער אור-אייניקל ברכה איידל (איידי) טראגט איר נאמען!",
        "en": "Their great-granddaughter Bracha Eidel (Idy) carries her name!"
      },
      "story": {
        "yi": "עלטערן פון ר' שלמה זאב ברייער ז\"ל און זיינע ברידער ר' חיים יוסף ברייער (#1893, מאנטרעאל) און ר' אברהם ברייער (#1468). ר' חיים יוסף (נפטר כ\"ח אב תשנ\"ח) האט, ווי זיין מצבה דערציילט, אוועקגעגעבן זיין לעבן צו לערנען תורה מיט אידישע קינדער אין אמעריקע, ווען די וועגן פון אידישקייט דארט זענען נאך געווען וויסט. ר' אברהם (נפטר ט\"ו כסלו תשע\"ב, 77 יאר אלט) ווערט אויף זיין מצבה אנגערופן \"אבינו רועינו, ראש משפחתינו\". ער איז אויפגעוואקסן אין א צייט ווען יראי ה' זענען געווען ווייניג, האט מחנך געווען זיינע קינדער צו תורה און מצוות, און האט געשטיצט תורה און גמילות חסדים. ר' חיים יוסף איז געבוירן געווארן אין 1930 און ר' אברהם אין 1934 אין טשעכאסלאוואקיי, און צוזאמען מיט ר' שלמה זאב זענען זיי געווען פון א משפחה פון 6 קינדער.",
        "en": "Parents of Reb Shlomo Zev Breier z\"l and his brothers R' Chaim Yosef Breier (#1893, Montreal) and R' Avraham Breier (#1468). R' Chaim Yosef (niftar 28 Av 5758), as his matzeiva tells, devoted his life to teaching Torah to Jewish children in America, when the ways of Yiddishkeit there were still bare. R' Avraham (niftar 15 Kislev 5772, at 77) is called on his matzeiva \"אבינו רועינו, ראש משפחתינו\", our father, our shepherd, the head of our family. He grew up in a time when God-fearing people were few, raised his children to Torah and mitzvos, and supported Torah and gemilus chesed. R' Chaim Yosef was born in 1930 and R' Avraham in 1934 in Czechoslovakia, and together with R' Shlomo Zev they were part of a family of 6 children."
      }
    },
    {
      "id": "yisrael-moshe-hollender",
      "branch": "hollender",
      "gen": 5,
      "name": {
        "yi": "ר' ישראל משה און אלטא מענצא גאלדא האללענדער הי\"ד",
        "en": "R' Yisrael Moshe & Alta Mentza Golda Hollender הי\"ד"
      },
      "role": {
        "yi": "אור-עלטער-זיידע און באבע (ראחאוו)",
        "en": "3x Great-grandparents (Rahov)"
      },
      "dates": {
        "yi": "ר' ישראל משה: כ' כסלו תש\"ה (6 דעצ' 1944) · אלטא מענצא גאלדא: כ\"ה אייר תש\"ד (18 מאי 1944)",
        "en": "R' Yisrael Moshe: 20 Kislev 5705 (Dec 6, 1944) · Alta Mentza Golda: 25 Iyar 5704 (May 18, 1944)"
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
        "yi": "ר' ישראל משה בן ר' יעקב זלמן פריעד הי\"ד און זיין פרוי אלטא מענצא גאלדא בת ר' אברהם משה הי\"ד, וועלכע איז אומגעקומען מיט אירע קינדער כ\"ה אייר תש\"ד. זייער זון ר' געציל האט איבערגעלעבט און געבויט א דור ישרים. לויט די משפחה רעקארדס אויף Geni איז ר' ישראל משה געבוירן געווארן פריעד, א זון פון יעקב זלמן פריעד. אין דער משפחה געדענקט מען אז דער משפחה נאמען איז פון אנפאנג געווען פריעד, און אז ארום די מלחמה האט מען עס געטוישט אויף האללענדער. אלטא מענצא גאלדא איז געבוירן געווארן שפינדל, א טאכטער פון אברהם משה שפינדל און חיה דבורה.",
        "en": "R' Yisrael Moshe ben R' Yaakov Zalman Fried הי\"ד and Alta Mentza Golda bas R' Avraham Moshe הי\"ד (murdered with her children 25 Iyar 5704). Their son R' Getzil survived and rebuilt. Family records on Geni list R' Yisrael Moshe as born Fried, a son of Jacob Zalman Fried. The family remembers that the name was originally Fried and was changed to Hollender around the time of the war. Alta Mentza Golda was born Schpindel, a daughter of Avraham Moshe Schpindel and Chaya Devorah."
      }
    },
    {
      "id": "avraham-david-laks",
      "branch": "hollender",
      "gen": 5,
      "name": {
        "yi": "המקובל ר' אברהם דוד און חיה רחל לאקס הי\"ד",
        "en": "Mekubal R' Avraham David & Chaya Rachel Laks הי\"ד"
      },
      "role": {
        "yi": "אור-עלטער-זיידע (פון יושע'ס זייט ביזן בוטשאטשער רב)",
        "en": "3x Great-grandfather (Shia's link to Buczacz Rav)"
      },
      "dates": {
        "yi": "אומגעקומען ע\"ק השם י\"ח אלול תש\"ד (6 סעפט' 1944) · חיה רחל: י\"ד כסלו",
        "en": "Murdered 18 Elul 5704 (Sept 6, 1944) · Chaya Rachel: 14 Kislev"
      },
      "yahrzeit": {
        "yi": "י\"ח אלול · י\"ד כסלו",
        "en": "18 Elul · 14 Kislev"
      },
      "tzadik": true,
      "story": {
        "yi": "הרב המקובל ר' אברהם דוד בן ר' מרדכי צבי לאקס הי\"ד און חיה רחל בת ר' דוב ע\"ה. זייער טאכטער גיטל האט חתונה געהאט מיט ר' מרדכי פריעדמאן (עלטערן פון שרה האללענדער). דערמאנט אויף דער מצבה פון זיין זון ר' יהוסף לאקס (#1793).",
        "en": "Kabbalist R' Avraham David ben R' Mordechai Tzvi Laks הי\"ד & Chaya Rachel bas R' Dov a\"h; their daughter Gittel married R' Mordechai Friedman (parents of Sarah Hollender). Memorialized on son R' Yehosef Laks's stone (#1793)."
      },
      "image": {
        "src": "./photos/matzeiva-laks-1793.jpg",
        "ratio": "544/1100",
        "alt": {
          "yi": "מצבה פון ר' יהוסף לאקס מיט הזכרה פאר ר' אברהם דוד לאקס הי\"ד",
          "en": "Matzeiva of R' Yehosef Laks memorializing R' Avraham David Laks הי\"ד"
        },
        "caption": {
          "yi": "מצבה אין קרית יואל (#1793), הזכרה פאר המקובל ר' אברהם דוד לאקס הי\"ד",
          "en": "Kiryas Yoel matzeiva (#1793) memorializing Mekubal R' Avraham David Laks הי\"ד"
        }
      }
    },
    {
      "id": "yisrael-dov-laks",
      "branch": "shared",
      "gen": 6,
      "name": {
        "yi": "★ ר' ישראל דוב לאקס",
        "en": "★ R' Yisrael Dov Laks"
      },
      "role": {
        "yi": "געמיינזאמער זיידע פון ביידע צדדים!",
        "en": "Shared ancestor of BOTH Shia & Yides!"
      },
      "tzadik": true,
      "sharedRoot": true,
      "story": {
        "yi": "דא קומען צוזאמען ביידע יוחס: יושע קומט אראפ דורך ר' מרדכי צבי, ר' אברהם דוד לאקס, גיטל פריעדמאן, שרה האללענדער; און יהודית קומט אראפ דורך ר' משה לאקס, לאה לעבאוויטש, באבע רחל אייזדארפער!",
        "en": "Here both family trees meet: Shia descends via R' Mordechai Tzvi, R' Avraham David Laks, Gittel Friedman, Sarah Hollender; Yides descends via R' Moshe Laks, Leah Lebovits, Bubby Rachel Eisdorfer!"
      }
    },
    {
      "id": "buczacz-rav",
      "branch": "shared",
      "gen": 6,
      "name": {
        "yi": "★ דער בוטשאטשער רב (ר' אברהם דוד וואהרמאן זי\"ע)",
        "en": "★ The Buczacz Rav (R' Avraham David Wahrmann zt\"l)"
      },
      "role": {
        "yi": "גאון וקדוש · געמיינזאמער זיידע פון יושע און יהודית",
        "en": "Tzadik & Gadol · Shared ancestor of both parents"
      },
      "towns": {
        "yi": "בוטשאטש, גאליציע",
        "en": "Buczacz, Galicia"
      },
      "tzadik": true,
      "sharedRoot": true,
      "story": {
        "yi": "מחבר פון 'אשל אברהם', 'דעת קדושים' און 'ברכת אברהם', איינער פון די גרעסטע גאונים און צדיקים פון גאליציע. פון אים ציען זיך די גאלדענע קייטן צו ★ דעם פרעמישלאנער רבי, ★ דעם זלאטשאווער מגיד, ★ יושר דברי אמת, ★ תוספות יום טוב, ★ ש\"ך, ★ נודע ביהודה, ★ סמ\"ק און ★ ר' יהודה החסיד!",
        "en": "Author of Eshel Avraham and Da'as Kedoshim, one of the greatest tzadikim and gaonim of Galicia. His lineage leads to ★ the Premishlaner, ★ Zlotchover Maggid, ★ Yosher Divrei Emes, ★ Tosafos Yom Tov, ★ Shach, ★ Noda BiYehuda, ★ Semak, and ★ R' Yehuda HeChasid!"
      }
    },
    {
      "id": "weber-yichus",
      "branch": "eisdorfer",
      "gen": 4,
      "name": {
        "yi": "ר' אברהם יודא ז\"ל און רחל (טעללער) וועבער ע\"ה",
        "en": "R' Avraham Yuda z\"l & Ruchel (Teller) Weber a\"h"
      },
      "role": {
        "yi": "עלטער-עלטער-זיידע און באבע (וועבער / פאפא)",
        "en": "2x Great-grandparents (Weber / Pupa)"
      },
      "dates": {
        "yi": "ר' אברהם יודא ז\"ל: נפ' כ\"ח תמוז תש\"ע (10 יולי 2010), באערדיגט אין קרית פאפא בית החיים, אסינינג, ניו יארק · רחל (טעללער): געבוירן 1925 אין נאפקאר, אונגארן · נפ' תמוז תשע\"ח (יולי 2018) אין ברוקלין",
        "en": "R' Avraham Yuda z\"l: passed away 28 Tammuz 5770 (July 10, 2010), buried at Kiryas Pupa Cemetery, Ossining, NY · Ruchel (Teller): born 1925 in Napkor, Hungary · passed away July 2018 in Brooklyn"
      },
      "towns": {
        "yi": "פאפא, אונגארן · ברוקלין, ניו יארק",
        "en": "Pupa, Hungary · Brooklyn, NY"
      },
      "tzadik": true,
      "siblingsTitle": {
        "yi": "געשוויסטער פון רחל וועבער",
        "en": "Siblings of Ruchel Weber"
      },
      "siblings": [
        {
          "yi": "ר' משה דוד טעללער (בני ברק)",
          "en": "R' Moshe Dovid Teller (Bnei Brak)"
        },
        {
          "yi": "אברהם טעללער הי\"ד",
          "en": "Avram Teller הי\"ד"
        },
        {
          "yi": "מרים טעללער הי\"ד",
          "en": "Miriam Teller הי\"ד"
        },
        {
          "yi": "יהודה טעללער הי\"ד",
          "en": "Yehuda Teller הי\"ד"
        },
        {
          "yi": "דוב בער טעללער הי\"ד",
          "en": "Dov Ber Teller הי\"ד"
        },
        {
          "yi": "יעטא אסתר טעללער הי\"ד",
          "en": "Yetta Esther Teller הי\"ד"
        },
        {
          "yi": "חנה לאה טעללער הי\"ד",
          "en": "Chana Leah Teller הי\"ד"
        }
      ],
      "story": {
        "yi": "דורך ר' אברהם יודא וועבער (מבוני קהילת פאפא) און טעללער-מייזעלס: ★ ר' פנחס סאמאטארער (נפ' כ' ניסן תרנ\"ג, 1893), ★ ר' שמואל צילץ (1802-1859), ★ דער ש\"ך, ★ דער רמ\"א, ★ דער מהר\"ל מפראג, ★ מהר\"ם פאדוא, ★ רש\"י הקדוש ביז ★ דוד המלך! ר' אברהם יודא איז געבוירן געווארן אין בעקעס-טשאבע, אונגארן. פון רחל'ס געשוויסטער האט איר ברודער ר' משה דוד טעללער איבערגעלעבט און געוואוינט אויף רחוב רמב\"ם 4 אין בני ברק, און זעקס פון אירע געשוויסטער זענען אומגעקומען אין אוישוויץ. אויף איר מצבה שטייט \"בת מוה\"ר יחזקאל משולם טעללער ז\"ל מק\"ק קאלוב - נאפקאר\", א טאכטער פון ר' יחזקאל משולם טעללער פון קאלוב - נאפקאר.",
        "en": "Through R' Avraham Yuda Weber (one of Pupa's builders) and the Teller/Meisels lines: ★ R' Pinchas Samatarer (d. 20 Nissan 5653, 1893), ★ R' Shmuel Tziltz (1802-1859), ★ Shach, ★ Rema, ★ Maharal of Prague, ★ Maharam Padua, ★ Rashi, all the way to ★ King David! R' Avraham Yuda was born in Bekescsaba, Hungary. Of Ruchel's siblings, her brother R' Moshe Dovid Teller survived and lived on Rechov Rambam 4 in Bnei Brak, while six of her siblings perished in Auschwitz. Her matzeiva calls her \"בת מוה\"ר יחזקאל משולם טעללער ז\"ל מק\"ק קאלוב - נאפקאר\", the daughter of R' Yechezkel Meshulam Teller of Kalov - Napkor."
      }
    }
  ],
  "NAMESAKES": [
    {
      "child": {
        "yi": "אברהם יצחק (געבוירן י' אלול תשע\"ח)",
        "en": "Avrum Yitzchok (b. 10 Elul 5778)"
      },
      "after": {
        "yi": "ר' אברהם יצחק אייזדארפער ז\"ל",
        "en": "R' Avraham Yitzchak Eisdorfer z\"l"
      },
      "branch": "eisdorfer",
      "note": {
        "yi": "געבוירן אין דעברעצין (1946), זיין עלטער-זיידע",
        "en": "Born in Debrecen (1946), his great-grandfather"
      }
    },
    {
      "child": {
        "yi": "שלמה זאב (געבוירן ט\"ו כסלו תשפ\"ז)",
        "en": "Shloma Zev (b. 15 Kislev 5787)"
      },
      "after": {
        "yi": "ר' שלמה זאב ברייער ז\"ל",
        "en": "Reb Shlomo Zev Breier z\"l"
      },
      "branch": "breuer",
      "note": {
        "yi": "פון אונגארן, מאנטרעאל, בארא פארק",
        "en": "Hungary, Montreal, Boro Park"
      }
    },
    {
      "child": {
        "yi": "זיידע ר' יעקב זלמן האללענדער",
        "en": "Zeide R' Yaakov Zalman Hollender"
      },
      "after": {
        "yi": "ר' יעקב זלמן פריעד פון ראחאוו",
        "en": "R' Yaakov Zalman Fried of Rahov"
      },
      "branch": "hollender",
      "note": {
        "yi": "הייסט נאך זיין זיידן (טאטע פון ר' ישראל משה הי\"ד)",
        "en": "Named after his grandfather (father of R' Yisrael Moshe הי\"ד)"
      }
    },
    {
      "child": {
        "yi": "באבע חנה פייגא האללענדער",
        "en": "Bubby Chana Faiga Hollender"
      },
      "after": {
        "yi": "חנה פייגא (מאמע פון באבא חיה שרה זאפיר)",
        "en": "Chana Feiga (mother of Baba Chaya Sarah Zafir)"
      },
      "branch": "zafir",
      "note": {
        "yi": "טראגט ווייטער איר עלטער-באבע'ס נאמען",
        "en": "Carries her great-grandmother's name"
      }
    }
  ],
  "TOWNS": [
    {
      "id": "rahov",
      "lat": 48.05,
      "lng": 24.2,
      "category": {
        "yi": "אייראפע",
        "en": "Europe"
      },
      "name": {
        "yi": "ראחאוו (Rahov)",
        "en": "Rahov (Rakhiv)"
      },
      "detail": {
        "yi": "האללענדער היים-שטעטל אין מאראמאראש",
        "en": "Hollender hometown in Maramureș"
      },
      "people": {
        "yi": "ר' יעקב זלמן, ר' ישראל משה הי\"ד, ר' געציל האללענדער",
        "en": "R' Yaakov Zalman, R' Yisrael Moshe הי\"ד, R' Getzil Hollender"
      },
      "note": {
        "yi": "אנטפלעקט אויף ר' געציל האללענדער'ס מצבה אין קרית יואל (#1732).",
        "en": "Found on R' Getzil Hollender's Kiryas Yoel matzeiva (#1732)."
      }
    },
    {
      "id": "sighet",
      "lat": 47.93,
      "lng": 23.89,
      "category": {
        "yi": "אייראפע",
        "en": "Europe"
      },
      "name": {
        "yi": "סיגעט (Sighet)",
        "en": "Sighet, Maramureș"
      },
      "detail": {
        "yi": "וואלדמאן: יהודית (דייטש) איז דא געבוירן געווארן (1912), און דא האבן ר' חיים און יהודית חתונה געהאט, ארום 1938",
        "en": "Waldman: Yides (Deutsch) was born here (1912), and R' Chaim & Yides married here, circa 1938"
      },
      "people": {
        "yi": "ר' חיים און יהודית (דייטש) וואלדמאן. ר' חיים איז געבוירן געווארן אין מיהאפאלווא, רומעניע.",
        "en": "R' Chaim & Yides (Deutsch) Waldman. R' Chaim was born in Mihafolvo, Romania."
      }
    },
    {
      "id": "chust",
      "lat": 48.18,
      "lng": 23.29,
      "category": {
        "yi": "אייראפע",
        "en": "Europe"
      },
      "name": {
        "yi": "חוסט (Chust)",
        "en": "Chust"
      },
      "detail": {
        "yi": "לעבאוויטש און לאקס",
        "en": "Lebovits & Laks"
      },
      "people": {
        "yi": "ר' יצחק הלוי לעבאוויטש, לאה לאקס, באבע רחל אייזדארפער",
        "en": "R' Yitzchak HaLevi Lebovits, Leah Laks, Bubby Rachel Eisdorfer"
      },
      "note": {
        "yi": "פון דא קומט באבע רחל וועלכע האט איבערגעלעבט די מלחמה אין א הייל.",
        "en": "Home of Bubby Rachel's family before WWII."
      }
    },
    {
      "id": "ungvar",
      "lat": 48.62,
      "lng": 22.29,
      "category": {
        "yi": "אייראפע",
        "en": "Europe"
      },
      "name": {
        "yi": "אונגוואר (Ungvár)",
        "en": "Ungvár (Uzhhorod)"
      },
      "detail": {
        "yi": "אייזדארפער ווארצלען",
        "en": "Eisdorfer roots"
      },
      "people": {
        "yi": "ר' אברהם פנחס אייזדארפער, ר' דוב אייזדארפער הי\"ד",
        "en": "R' Avraham Pinchas Eisdorfer, R' Dov Eisdorfer הי\"ד"
      },
      "note": {
        "yi": "אייזדארפער משפחה פון אונגוואר און יאנקאוויץ.",
        "en": "Eisdorfer family origins in Ungvár & Yankowitz."
      }
    },
    {
      "id": "debrecen",
      "lat": 47.53,
      "lng": 21.62,
      "category": {
        "yi": "אייראפע",
        "en": "Europe"
      },
      "name": {
        "yi": "דעברעצין (Debrecen)",
        "en": "Debrecen, Hungary"
      },
      "detail": {
        "yi": "32a Simonffy utca, 1946",
        "en": "32a Simonffy utca, 1946"
      },
      "people": {
        "yi": "ר' דוב, באבע רחל, און ר' אברהם יצחק אייזדארפער",
        "en": "R' Dov, Bubby Rachel, & R' Avraham Yitzchak Eisdorfer"
      },
      "note": {
        "yi": "דא איז געבוירן ר' אברהם יצחק אייזדארפער ז\"ל דעם 22סטן אפריל 1946.",
        "en": "Birthplace of R' Avraham Yitzchak Eisdorfer z\"l on Apr 22, 1946."
      }
    },
    {
      "id": "buczacz",
      "lat": 49.06,
      "lng": 25.39,
      "category": {
        "yi": "אייראפע",
        "en": "Europe"
      },
      "name": {
        "yi": "★ בוטשאטש (Buczacz)",
        "en": "★ Buczacz, Galicia"
      },
      "detail": {
        "yi": "געמיינזאמער ווארצל פון ביידע צדדים!",
        "en": "Shared ancestral root of both sides!"
      },
      "people": {
        "yi": "★ דער בוטשאטשער רב (ר' אברהם דוד וואהרמאן זי\"ע)",
        "en": "★ The Buczacz Rav (R' Avraham David Wahrmann)"
      },
      "note": {
        "yi": "די שטאט וואו יושע'ס און יהודית'ס יוחס קומען זיך צוזאמען.",
        "en": "The town where Shia's and Yides's family trees meet."
      }
    },
    {
      "id": "pupa",
      "lat": 47.33,
      "lng": 17.47,
      "category": {
        "yi": "אייראפע",
        "en": "Europe"
      },
      "name": {
        "yi": "פאפא (Pápa)",
        "en": "Pupa (Pápa), Hungary"
      },
      "detail": {
        "yi": "וועבער · מבוני קהילת פאפא",
        "en": "Weber · early Pupa builders"
      },
      "people": {
        "yi": "ר' אברהם יודא וועבער, ביז ★ רמ\"א, ★ מהר\"ל, ★ ש\"ך, ★ רש\"י",
        "en": "R' Avraham Yuda Weber, back to ★ Rema, ★ Maharal, ★ Shach, ★ Rashi"
      },
      "note": {
        "yi": "איינע פון אונגארן'ס בארימטסטע קהילות.",
        "en": "One of Hungary's most renowned Torah communities."
      }
    },
    {
      "id": "premishlan",
      "lat": 49.67,
      "lng": 24.56,
      "category": {
        "yi": "אייראפע",
        "en": "Europe"
      },
      "name": {
        "yi": "★ פרעמישלאן (Premishlan)",
        "en": "★ Premishlan"
      },
      "detail": {
        "yi": "חסידישער יחוס",
        "en": "Chasidic yichus"
      },
      "people": {
        "yi": "★ דער פרעמישלאנער רבי זי\"ע",
        "en": "★ The Premishlaner Rebbe"
      },
      "note": {
        "yi": "א טייל פון דער בוטשאטשער-לאקס גאלדענער קייט.",
        "en": "Part of the Buczacz-Laks golden chain."
      }
    },
    {
      "id": "zlotchov",
      "lat": 49.81,
      "lng": 24.9,
      "category": {
        "yi": "אייראפע",
        "en": "Europe"
      },
      "name": {
        "yi": "★ זלאטשאוו (Zlotchov)",
        "en": "★ Zlotchov"
      },
      "detail": {
        "yi": "דער זלאטשאווער מגיד",
        "en": "The Zlotchover Maggid"
      },
      "people": {
        "yi": "★ דער זלאטשאווער מגיד און ★ יושר דברי אמת",
        "en": "★ Zlotchover Maggid & ★ Yosher Divrei Emes"
      },
      "note": {
        "yi": "גאלדענע קייט פון תלמידי הבעש\"ט.",
        "en": "Golden chain of early Chasidic masters."
      }
    },
    {
      "id": "bnei-brak",
      "lat": 32.08,
      "lng": 34.83,
      "category": {
        "yi": "ארץ ישראל",
        "en": "Israel"
      },
      "name": {
        "yi": "בני ברק (Bnei Brak)",
        "en": "Bnei Brak, Israel"
      },
      "detail": {
        "yi": "זאפיר און איימער",
        "en": "Zafir & Eimer"
      },
      "people": {
        "yi": "ר' חיים זאפיר (1958 'שערים'), ר' יהושע און אסתר יענטא איימער",
        "en": "R' Chaim Zafir (1958 She'arim), R' Shia & Esther Yenta Eimer"
      },
      "note": {
        "yi": "אין בני ברק האבן די זאפיר און איימער משפחות איבערגעבויט נאך דער מלחמה.",
        "en": "Postwar rebuilding home of the Zafir and Eimer families."
      }
    },
    {
      "id": "montreal",
      "lat": 45.5,
      "lng": -73.57,
      "category": {
        "yi": "אמעריקע און קאנאדע",
        "en": "North America"
      },
      "name": {
        "yi": "מאנטרעאל (Montreal)",
        "en": "Montreal, Canada"
      },
      "detail": {
        "yi": "ברייער ברידער",
        "en": "Breier brothers"
      },
      "people": {
        "yi": "ר' שלמה זאב ברייער ז\"ל און זיין ברודער ר' חיים יוסף ברייער (#1893)",
        "en": "Reb Shlomo Zev Breier z\"l & brother R' Chaim Yosef Breier (#1893)"
      },
      "note": {
        "yi": "ערשטע סטאנציע אין צפון-אמעריקע פאר דער ברייער משפחה.",
        "en": "First North American home for the Breier brothers."
      }
    },
    {
      "id": "williamsburg",
      "lat": 40.71,
      "lng": -73.96,
      "category": {
        "yi": "אמעריקע און קאנאדע",
        "en": "North America"
      },
      "name": {
        "yi": "וויליאמסבורג (Williamsburg)",
        "en": "Williamsburg, Brooklyn"
      },
      "detail": {
        "yi": "האללענדער און זאפיר היים, און ר' דוב אייזדארפער הי\"ד (1962)",
        "en": "Hollender & Zafir home, and R' Dov Eisdorfer הי\"ד (1962)"
      },
      "people": {
        "yi": "ר' מתתיהו דוב און חנה פייגא האללענדער, ר' יעקב זלמן און פרומעט האללענדער, ר' דוד דוב און חיה רבקה זאפיר, און ר' דוב און באבע רחל אייזדארפער",
        "en": "R' Matisyahu Dov & Chana Faiga Hollender, R' Yaakov Zalman & Frimet Hollender, R' Dovid Dov & Chaya Rivkah Zafir, and R' Dov & Bubby Rachel Eisdorfer"
      },
      "note": {
        "yi": "דא וואוינען יושע'ס עלטערן און ביידע זיידעס, און דא האט ר' דוב אייזדארפער געדינט דעם כלל מיט מסירות נפש ביז כ' תשרי תשכ\"ג.",
        "en": "Home today of Shia's parents and both of his grandfathers, and where R' Dov Eisdorfer served the community until he was killed al kiddush Hashem on Oct 18, 1962."
      }
    },
    {
      "id": "boro-park",
      "lat": 40.63,
      "lng": -73.99,
      "category": {
        "yi": "אמעריקע און קאנאדע",
        "en": "North America"
      },
      "name": {
        "yi": "בארא פארק (Boro Park)",
        "en": "Boro Park, Brooklyn"
      },
      "detail": {
        "yi": "ברייער היים",
        "en": "Breier family home"
      },
      "people": {
        "yi": "ר' שלמה זאב און חסיא פריידא תרצה ברייער",
        "en": "Reb Shlomo Zev & Chasya Freida Tirtza Breier"
      },
      "note": {
        "yi": "היים פון דער ברייער משפחה נאך מאנטרעאל.",
        "en": "Home of Reb Shlomo Zev Breier after Montreal."
      }
    },
    {
      "id": "kiryas-yoel",
      "lat": 41.34,
      "lng": -74.17,
      "category": {
        "yi": "אמעריקע און קאנאדע",
        "en": "North America"
      },
      "name": {
        "yi": "קרית יואל (Kiryas Yoel)",
        "en": "Kiryas Yoel, NY"
      },
      "detail": {
        "yi": "דער בית עולם פון אלע 4 צווייגן",
        "en": "Resting place across all 4 branches"
      },
      "people": {
        "yi": "ר' געציל און שרה האללענדער, ר' חיים און חיה שרה זאפיר, ר' דוב און רחל אייזדארפער, ר' שלמה זאב ברייער",
        "en": "Hollender, Zafir, Eisdorfer, Laks, and Breier matzeivos"
      },
      "note": {
        "yi": "די מצבות דא האבן געהאלפן באשטעטיגן דעם גאנצן יוחס.",
        "en": "The matzeivos here helped confirm the whole family tree."
      }
    },
    {
      "id": "monsey",
      "lat": 41.1112,
      "lng": -74.0685,
      "category": {
        "yi": "אמעריקע און קאנאדע",
        "en": "North America"
      },
      "name": {
        "yi": "מאנסי (Monsey, NY)",
        "en": "Monsey, NY"
      },
      "detail": {
        "yi": "היינטיגע היים פון יושע, יהודית און די קינדער, און פון יהודית'ס עלטערן",
        "en": "Home today of Shia, Yides and the children, and of Yides's parents"
      },
      "people": {
        "yi": "יושע, יהודית, אברהם יצחק און שלמה זאב, ר' משה דוב און אסתר פערל אייזדארפער",
        "en": "Shia, Yides, Avrum Yitzchok & Shloma Zev, R' Moshe Dov & Esther Perl Eisdorfer"
      },
      "note": {
        "yi": "דא וואוינען יושע, יהודית און די קינדער, און אויך יהודית'ס עלטערן.",
        "en": "Home of Shia, Yides and the children, and Yides's parents."
      }
    }
  ],
  "STORIES": [
    {
      "year": "1770s-1840",
      "title": {
        "yi": "★ דער בוטשאטשער רב, וואו ביידע צדדים טרעפן זיך",
        "en": "★ The Buczacz Rav, Where Both Sides Meet"
      },
      "branch": "shared",
      "body": {
        "yi": "דאס שענסטע חידוש אין אונזער משפחה-געשיכטע: סיי טאטע יושע (דורך האללענדער, פריעדמאן, גיטל לאקס, המקובל ר' אברהם דוד לאקס הי\"ד) און סיי מאמע יהודית (דורך אייזדארפער, באבע רחל לעבאוויטש, לאה לאקס, ר' משה לאקס) קומען צוריק צו ר' ישראל דוב לאקס און ★ דעם בוטשאטשער רב זי\"ע, און פון דארט צום פרעמישלאנער, זלאטשאווער מגיד, ש\"ך, תוספות יום טוב און נודע ביהודה!",
        "en": "The most special find in our family tree: both Shia (Hollender, Friedman, Gittel Laks, Mekubal R' Avraham David Laks הי\"ד) and Yides (Eisdorfer, Bubby Rachel Lebovits, Leah Laks, R' Moshe Laks) meet back at R' Yisrael Dov Laks and ★ the Buczacz Rav, and from there the golden chain goes on to the Premishlaner, Zlotchover Maggid, Shach, Tosafos Yom Tov, and Noda BiYehuda."
      }
    },
    {
      "year": "1893",
      "title": {
        "yi": "★ ר' פנחס סאמאטארער און דער אוהל פונעם ישמח משה אין איהעל",
        "en": "★ R' Pinchas Samatarer & the Yismach Moshe's Ohel in Ujhely"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "הגה\"צ ר' פנחס אריה הכהן ראפופרט זצ\"ל, באקאנט אלס ר' פנחס סאמאטארער (נפטר כ' ניסן תרנ\"ג, 1893), איז געווען פון די נאנטע תלמידים און דער בעל תוקע ביים ישמח משה זי\"ע, און ער ליגט באגראבן אין איהעל ממש לעבן אוהל פונעם ישמח משה. דורות שפעטער האט זיין אייניקל ר' משה דוב אייזדארפער מנדב געווען די הרחבה פונעם אהל הגג איבערן ציון פונעם ישמח משה און דאס אויפשטעלן פון א פלאץ צו צינדן ליכט לעבן ר' פנחס סאמאטארער'ס קבר, לעילוי נשמתו.",
        "en": "R' Pinchas Aryeh HaKohen Rapoport zt\"l, known as R' Pinchas Samatarer (passed away 20 Nissan 5653, 1893), was a close disciple and the Baal Tokea of the Yismach Moshe zt\"l, and is buried in Ujhely right beside the Yismach Moshe's ohel. Generations later, his descendant R' Moshe Dov Eisdorfer donated the expansion of the roof of the Yismach Moshe's ohel and the candle-lighting area right next to R' Pinchas Samatarer's kever, l'ilui nishmaso."
      }
    },
    {
      "year": "1927 / 1989",
      "title": {
        "yi": "דרעזיל (פריעדמאן) ראזענבוים'ס איינציגע מצבה אין דאמאץ",
        "en": "Drezil (Friedman) Rosenbaum's Lone Matzeiva in Damack"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "דרעזיל (פריעדמאן) ראזענבוים ע\"ה, די מאמע פון שבע (ראזענבוים) אייזדארפער הי\"ד, איז נפטר געווארן אין 1927 (ה' אדר א' תרפ\"ז) אין דאמאץ, ווען זי איז געקומען באזוכן איר טאכטער לאה רחל ווייס. אין דאמאץ האבן געוואוינט נאר צוויי אידישע משפחות און עס איז נישט געווען קיין אידישער בית החיים, האט מען איר באערדיגט אינדרויסן פון דעם פארקאן פונעם בית החיים. איבער זעכציג יאר שפעטער, אין 1989, זענען איר אייניקל שרה (אייזדארפער) לאנדא און איר מאן אברהם צבי לאנדא פון ניו יארק געפארן זוכן דעם קבר, איר געפונען, און צוריק אויפגעשטעלט די מצבה אזוי ווי זי שטייט היינט. דאס איז די איינציגסטע אידישע מצבה אין דעם גאנצן דארף.",
        "en": "Drezil (Friedman) Rosenbaum a\"h, the mother of Sheva (Rosenbaum) Eisdorfer הי\"ד, passed away in 1927 (5 Adar I 5687) in Damack while visiting her daughter Leah Rachel Weiss. Only two Jewish families lived in Damack and there was no Jewish cemetery, so she was buried just outside the fence of the village cemetery. Over sixty years later, in 1989, her granddaughter Sarah (Eisdorfer) Landau and her husband Avraham Tzvi Landau of New York traveled there, located the grave, and rebuilt the matzeiva as it stands today. It is the only Jewish gravestone in the entire village."
      }
    },
    {
      "year": "1944",
      "title": {
        "yi": "ראחאוו און די קדושים פון תש\"ד-תש\"ה",
        "en": "Rahov & the Martyrs of 1944"
      },
      "branch": "hollender",
      "body": {
        "yi": "אין אייר-אלול תש\"ד און כסלו תש\"ה זענען אומגעקומען ע\"ק השם אונזערע זיידעס און באבעס: ר' ישראל משה און אלטא מענצא גאלדא האללענדער פון ראחאוו, המקובל ר' אברהם דוד לאקס הי\"ד, און די איימער עלטערן מיט זייערע קינדער. פון יענע פינסטערע טעג זענען ארויס די גיבורים וואס האבן געבויט נייע אידישע הייזער.",
        "en": "In 1944, our ancestors R' Yisrael Moshe & Alta Mentza Golda Hollender of Rahov, Mekubal R' Avraham David Laks הי\"ד, and the Eimer parents with nine children were murdered in the Holocaust. From their memory rose the survivors who rebuilt every branch of our family."
      }
    },
    {
      "year": "1944-1946",
      "title": {
        "yi": "באבע רחל'ס נס אין דער הייל און דעברעצין",
        "en": "Bubby Rachel's Cave Survival & Debrecen"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "באבע רחל (לעבאוויטש) פון חוסט האט זיך באהאלטן אין א הייל בשעת דער צווייטער וועלט-מלחמה און זיך געראטעוועט בנס. גלייך נאך דער מלחמה, דעם 22סטן אפריל 1946, האבן זי און ר' דוב אייזדארפער געבוירן זייער זון ר' אברהם יצחק ז\"ל אויף 32a Simonffy utca אין דעברעצין, נאך וועמען אונזער אברהם יצחק הייסט!",
        "en": "Bubby Rachel (Lebovits) of Chust survived WWII by hiding in a cave. Right after the war, on April 22, 1946, she and R' Dov Eisdorfer welcomed their son R' Avraham Yitzchak z\"l, who our Avrum Yitzchok is named after, at 32a Simonffy utca in Debrecen!"
      }
    },
    {
      "year": "1940s",
      "title": {
        "yi": "ר' בערל'ס אפענע שטוב אין דעברעצין",
        "en": "R' Berl's Open House in Debrecen"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "נאך די מלחמה זענען ר' בערל אייזדארפער הי\"ד און זיין פרוי געבליבן וואוינען אין דעברעצין, און זייער שטוב איז געווען אפן פאר יעדן. הונדערטער פליטים האבן דארט געטראפן א ווארימע אכסניא מיט נארהאפטיגע סעודות און ריינע בגדים, וואס האט זיי געגעבן דעם טרייב-קראפט צוריק אנצוהייבן א נייעם לעבן.",
        "en": "After the war, R' Berl Eisdorfer הי\"ד and his wife stayed on in Debrecen, and their home was open to everyone. Hundreds of refugees found a warm place to stay there, with hearty meals and clean clothes, which gave them the strength to start a new life again."
      }
    },
    {
      "year": "Late 1940s",
      "title": {
        "yi": "די ירושה חפצים אנשטאט דאס פארמעגן",
        "en": "The Family Heirlooms Instead of the Fortune"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "ווען אונגארן איז געווארן קאמוניסטיש, האט ר' בערל הי\"ד געוואלט פארלאזן אייראפע. ביים איבערלאזן אייראפע האט ער נישט געקענט מיטנעמען צופיל חפצים, אבער ער האט אויסגעקליבן מיטצונעמען די טייערע ירושה חפצים, זאגנדיג אז געלט וועט ער נאך קענען פארדינען אין אמעריקע, אבער די ירושה חפצים וועט ער קיינמאל נישט קענען צוריקבאקומען. אזוי האט ער מיטגענומען אן אלטע ירושה ספר תורה, א ש\"ס, א סלאוויטא תהלים, און א קובץ מיט חידושי תורה פון זיין טאטן הגה\"צ רבי אברהם פנחס זצ\"ל.",
        "en": "When Hungary became communist, R' Berl הי\"ד wanted to leave Europe. He couldn't take many belongings with him, so he chose to take the precious family heirlooms, saying that money he could always earn again in America, but the heirlooms he would never be able to get back. So he took along an old family Sefer Torah, a Shas, a Slavita Tehillim, and a volume of chiddushei Torah from his father, R' Avraham Pinchas ztz\"l."
      }
    },
    {
      "year": "Late 1940s",
      "title": {
        "yi": "\"שלום עליכם סאטמאר רב\"",
        "en": "\"Shalom Aleichem, Satmar Rov!\""
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "אנקומענדיג קיין ניו יארק זענען ר' בערל'ס צוויי קינדער געווען אפגעשוואכט, און מען האט זיי איבערגעלאזט אין א שפיטאל. ר' בערל הי\"ד איז ווייטער געפארן קיין קאנאדע, און פון דארט האט אים די סאטמארער קהלה געשיקט שריפטן, אנגעבענדיג אז ער איז א רב אין זייער קהלה, און אזוי האט ער געקענט קומען קיין ניו יארק. גלייך ביים אנקומען איז ער מיט זיין יונגן זון ר' אברהם יצחק ז\"ל געגאנגען שלום נעמען פונעם סאטמארן רבי'ן זי\"ע. דער רבי האט אים באגריסט מיט א שמייכל: \"שלום עליכם סאטמאר רב!\" און דער קליינער אברהם יצחק האט מיט זיין קינדערליכע תמימות געפרעגט זיין טאטן, צו דער רבי איז אויך סאטמארער רב...",
        "en": "When they arrived in New York, R' Berl's two children were weak, and they were left in a hospital. R' Berl הי\"ד went on to Canada, and from there the Satmar kehillah sent him papers saying he was a rov in their kehillah, and with those he was able to come to New York. Right after arriving, he and his young son R' Avraham Yitzchak z\"l went to greet the Satmar Rebbe. The Rebbe greeted him with a smile: \"Shalom aleichem, Satmar Rov!\" And little Avraham Yitzchak, in his childlike innocence, asked his father if the Rebbe was also the Satmar Rov..."
      }
    },
    {
      "year": "1950s",
      "title": {
        "yi": "וואס דער רבי האט איינגערוימט ביי כל נדרי",
        "en": "What the Rebbe Whispered at Kol Nidrei"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "איין יאר ביי כל נדרי, ווען דער סאטמארער רבי זי\"ע איז אריינגעקומען אין בית המדרש מיט א פנים ווי א מלאך אלקים, איז ער אנשטאט גלייך ארויפצוגיין צום עמוד, צוגעגאנגען צו ר' בערל הי\"ד און אים עפעס איינגערוימט. אלע ארום זענען געווארן נייגעריג, און טייל האבן אפילו אנגעטראגן געלט, אבי צו הערן וואס דער רבי האט געזאגט. שפעטער האט ר' בערל דערציילט: אינמיטן חודש אלול איז אן ארימאן געקומען צום רבי'ן אז ער דארף חתונה מאכן א קינד און האט נישט קיין געלט, און דער רבי האט געבעטן ר' בערל זאל עס נעמען אויף זיך. ר' בערל האט גלייך מסכים געווען, ער האט יעדן פון די וואס האבן אנגעטראגן געלט געבעטן זיך משתתף צו זיין, אליינס געגעבן א גרויסן סכום, און אין א קורצע צייט אריינגעטראגן דעם גאנצן סכום צום רבי'ן, וואס האט שטארק הנאה געהאט.",
        "en": "One year at Kol Nidrei, as the Satmar Rebbe came into the beis medrash with a face like an angel, instead of going straight up to begin, he walked over to R' Berl הי\"ד and whispered something to him. Everyone around got curious, and some even offered money just to hear what the Rebbe had said. Later R' Berl told them: in the middle of Elul, a poor man had come to the Rebbe because he needed to marry off a child and had no money, and the Rebbe asked R' Berl to take it upon himself. R' Berl agreed right away. He asked everyone who had offered him money to join in, gave a large sum himself, and within a short time brought the whole amount to the Rebbe, who was very pleased."
      }
    },
    {
      "year": "1950s",
      "title": {
        "yi": "א יאר אין קאמוניסטישער תפיסה, קיין איין נאמען נישט ארויסגעגעבן",
        "en": "A Year in Communist Prison, Not One Name Given"
      },
      "branch": "hollender",
      "body": {
        "yi": "נאך דער צווייטער וועלט מלחמה איז ר' מרדכי הערש ווייס ז\"ל געבליבן אין סאטמאר, רומעניע, וואו ער האט מיט מסירת נפש אנגעהאלטן אידישקייט אונטער דער שווערער קאמוניסטישער רעגירונג און געדינט אלס מלמד פאר אידישע קינדער. צוליב זיין ארבעט פאר חינוך און הצלת ישראל האבן די קאמוניסטן אים אריינגעזעצט אין תפיסה אויף א יאר צייט. זיי האבן אים אנגעבאטן לייכטערע באהאנדלונג אויב ער וועט אויסזאגן די נעמען פון אנדערע עסקנים און אידן, אבער ער האט זיך פעסט אפגעזאגט. זיי האבן אים געשלאגן מכות רצח, און ער האט בעסער געליטן שווערע יסורים איידער איבערצוגעבן אפילו איין איד אין די אכזריותדיגע הענט פון דער רעגירונג. אין יענע יארן איז ער אויך געווען שטארק נאענט צום סקולענער רבי'ן זצ\"ל, וועלכער האט אים שטארק מחשיב געווען פאר זיינע גרויסע מעשים פאר כלל ישראל.",
        "en": "After the Second World War, R' Mordechai Hersh Weiss z\"l stayed on in Satmar, Romania, keeping Yiddishkeit alive under the harsh Communist regime and serving as a melamed for young Jewish children. Because of his devotion to Torah education and helping fellow Jews, the authorities imprisoned him for a year. They pressed him to give up the names of other Jews and activists, beating him mercilessly when he refused. He chose to endure brutal suffering rather than hand even a single Jew over to the regime. During those years he also stood close to the Skulener Rebbe zt\"l, who held him in deep esteem for his quiet heroism in hatzalas Yisrael."
      }
    },
    {
      "year": "1950s-1962",
      "title": {
        "yi": "ר' בערל וויל זיך אפזאגן אלס טרעזשורער",
        "en": "R' Berl Tries to Step Down as Treasurer"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "ר' אברהם יצחק ז\"ל איז אלס בחור געפארן לערנען אין דער נייטרא ישיבה אין מאנט-קיסקא. א צייט שפעטער האבן זיך געוויסע מענטשן אפגערעדט פארן רבי'ן אז ר' בערל שיקט זיין זון לערנען ערגעץ אנדערש. איז ר' בערל הי\"ד אנגעקומען צום רבי'ן אין שטוב מיט די ביכער פון דער קהלה און די שליסל פונעם אפיס, און געזאגט אז ער זאגט זיך אפ אלס טרעזשורער. דעם רבי'ן האט עס זייער פארדראסן, און ער האט געזאגט: \"ר' בערל, איר זענט דאך א קלוגער איד, איר ווייסט דאך יא ווי גוט עס איז א ישיבה אויסער די שטאט!\" און ער האט אים שטארק געבעטן ווייטער צו בלייבן אויף זיין פאזיציע.",
        "en": "As a bachur, R' Avraham Yitzchak z\"l went to learn in the Nitra Yeshiva in Mount Kisco. A while later, some people complained to the Rebbe that R' Berl was sending his son to learn somewhere else. So R' Berl הי\"ד came to the Rebbe's house holding the kehillah's books and the office keys, and said he was stepping down as treasurer. The Rebbe was very upset and said: \"R' Berl, you're a clever Jew, you know how good a yeshiva outside the city is!\" And he urged him to stay on in his position."
      }
    },
    {
      "year": "1958",
      "title": {
        "yi": "ר' חיים זאפיר, א בדחן וואס האט משמח געווען אידן",
        "en": "R' Chaim Zafir, a Badchan Who Brought Simcha"
      },
      "branch": "zafir",
      "body": {
        "yi": "נאכדעם וואס ר' חיים זאפיר האט פארלוירן זיין ערשטע משפחה אין חורבן, האט ער חתונה געהאט מיט באבא חיה שרה און געברענגט שמחה צו טויזנטער אידן אלס באליבטער בדחן און זינגער. אפילו די 1958 בני-ברק צייטונג 'שערים' שרייבט וועגן אים. ער האט זוכה געווען צו לעבן ביז 90 יאר.",
        "en": "After losing his first family in the Holocaust, R' Chaim Zafir rebuilt with Baba Chaya Sarah and brought simcha to so many as a beloved badchan and wedding singer, even mentioned in the 1958 Bnei Brak newspaper She'arim! He lived to age 90."
      }
    },
    {
      "year": "1962",
      "title": {
        "yi": "די פטירה על קידוש השם פון ר' דוב אייזדארפער הי\"ד",
        "en": "The Passing of R' Dov (Berl) Eisdorfer הי\"ד"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "דעם ד' חול המועד סוכות, כ' תשרי תשכ\"ג (18 אקטאבער 1962), אין עלטער פון 55 יאר, איז ר' דוב (בערל) אייזדארפער הי\"ד אומגעקומען על קידוש השם אין וויליאמסבורג, בשעת ער האט געטראגן נדבות פאר ישיבה יטב לב דסאטמאר וואו ער איז געווען דער קאסירער. גאנץ אידיש ניו יארק איז געווען אויפגעטרייסלט. ארום 10,000 אידן האבן אנגעפילט די גאסן פון וויליאמסבורג אים צו מלווה זיין צו זיין לוויה, אזוי ווי עס שטייט אויף זיין מצבה: \"והובל לקברות ע\"י אלפי ישראל שקוננו עליו במר נפשם.\" אויך דער ניו יארק'ער מעיאר ראבערט וואגנער האט געשיקט א טעלעגראמע פון ניחום אבלים צו דער משפחה.",
        "en": "On 20 Tishrei 5723 (October 18, 1962), Chol HaMoed Sukkos, at age 55, R' Dov (Berl) Eisdorfer הי\"ד was murdered in Williamsburg while carrying charity donations for Yeshiva Yetev Lev D'Satmar, where he served as treasurer. All of Jewish New York was shaken by the tragedy. About 10,000 mourners filled the streets of Williamsburg to escort him at his levayah, echoing the words inscribed on his matzeiva (\"escorted to burial by thousands of Jews who wept bitterly over him\"). NYC Mayor Robert F. Wagner also sent a condolence telegram to the family."
      }
    },
    {
      "year": "1962",
      "title": {
        "yi": "ארויס פון רומעניע קיין וויליאמסבורג",
        "en": "Out of Romania to Williamsburg"
      },
      "branch": "hollender",
      "body": {
        "yi": "דעם 24סטן אפריל 1962 (תשכ\"ב) האט ר' מרדכי הערש ווייס באקומען זיין רומענישן רייזע-דאקומענט (Certificat de Calatorie) צו פארן דורך בעלגיע, און בחסדי השם ארויסגעקומען פון הינטערן אייזערנעם פארהאנג אויף דער פרייער וועלט. מיט זיין ווייב בריינדל לאה (גוטמאן) האט ער זיך באזעצט אויף 119 ראטלעדזש סטריט אין וויליאמסבורג. דארט איז ער געווארן פון די ותיקי המתפללים אין סאטמארער בית המדרש, געלערנט ביי שיעורים אינדערפרי און אויפדערנאכט, געווען מרביץ תורה אלס מלמד אין דער וויזניצער תלמוד תורה, און זיך אפגעגעבן מיט צדקה און זאמלען פושקעס פאר מוסדות יטב לב אין ארץ ישראל.",
        "en": "On April 24, 1962 (5722), R' Mordechai Hersh Weiss received his Romanian travel certificate (Certificat de Calatorie) to depart via Belgium, finally leaving Communist Romania for the free world. He and his wife Breindel Leah (Guttman) settled at 119 Rutledge St. in Williamsburg. There he became one of the steady fixtures of the Satmar Beis Medrash, attending shiurim morning and evening, teaching Torah as a melamed in the Vizhnitzer Talmud Torah, and faithfully collecting pushkes for Mosdos Yitav Lev in Eretz Yisrael."
      }
    },
    {
      "year": "1962-1963",
      "title": {
        "yi": "\"איצט וועל איך זיין דיין נאנטסטער מענטש\"",
        "en": "\"Now I Will Be Your Closest Person\""
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "נאך די פטירה פון זיין טאטן, האט ר' אברהם יצחק ז\"ל זוכה געווען צו א קירבות יתירה פונעם סאטמארן רבי'ן זי\"ע, וואס האט זיך אראפגעלאזט צו אים ממש ווי א טאטע צו א קינד. דער רבי האט אים געזאגט: \"דיין טאטע איז מיר געווען דער נאנטסטער מענטש, איצט וועל איך זיין דיין נאנטסטער מענטש,\" און אז וואס ער וויל נאר, זאל ער קומען ביי אים בעטן. ר' אברהם יצחק איז געווארן ווי א בן בית ביים רבי'ן אין שטוב, און פאר יעדע זאך, גרויס אדער קליין, האט ער זיך געוואנדן צום רבי'ן.",
        "en": "After his father's passing, R' Avraham Yitzchak z\"l was zocheh to a special closeness from the Satmar Rebbe, who came down to him just like a father to a child. The Rebbe told him: \"Your father was my closest person, now I will be your closest person,\" and that whatever he wanted, he should come and ask him. R' Avraham Yitzchak became like one of the family in the Rebbe's home, and for everything, big or small, he turned to the Rebbe."
      }
    },
    {
      "year": "1960s",
      "title": {
        "yi": "דער נייטרא רב פארט מיט צום דאקטאר",
        "en": "The Nitra Rav Goes Along to the Doctor"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "אלס בחור אין דער נייטרא ישיבה האט זיך ר' אברהם יצחק ז\"ל אמאל נישט גוט געשפירט, מיט שטארקע מאגן ווייטאג. דער נייטרא רב זצ\"ל האט אים אויסגעפרעגט און געזאגט אז מען דארף גיין צו א דאקטאר. דעם טאג פונעם אפוינטמענט איז דער רב אריינגעקומען אין בית המדרש מיטן אויבער-מלבוש אין האנט, און איז מיטגעגאנגען מיט אים צו דער באן. צום גרויסן וואונדער פונעם בחור איז דער רב אויך אריין אין דער באן, מיטגעפארן קיין מאנהעטן, און אפילו מיטגעהערט דעם דיאגנאז. יארן שפעטער האט דער נייטרא רב אים דערציילט אז פון די תשובות האט ער גלייך געזען אז עס איז גארנישט, נאר ווייל ער האט אין דער ישיבה נישט געהאט גענוג צייט צו פארברענגען מיט אים פערזענליך, האט ער אויסגעשטעלט א נסיעה פון צוויי שעה אהין און צוויי שעה צוריק, כדי צו קענען שמועסן מיט אים כדבר איש אל בנו.",
        "en": "As a bachur in the Nitra Yeshiva, R' Avraham Yitzchak z\"l once didn't feel well and had strong stomach pains. The Nitra Rav ztz\"l asked him all about it and said he should see a doctor. On the day of the appointment, the Rav walked into the beis medrash with his coat in his hand and went with him to the train. To the bachur's great surprise, the Rav got on the train too, rode with him to Manhattan, and even stayed to hear the diagnosis. Years later, the Nitra Rav told him that from his answers he had seen right away that it was nothing, but since in the yeshiva he never had enough time to spend with him personally, he set up a trip of two hours there and two hours back, so he could talk with him like a father with his son."
      }
    },
    {
      "year": "Later years",
      "title": {
        "yi": "די גאנצע דירה פארן נייטרא רב",
        "en": "The Whole Apartment for the Nitra Rav"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "ווען דער נייטרא רב זצ\"ל פלעגט קומען קיין בארא פארק אויף שבתים און אקציעס פאר דער ישיבה, איז ער איינגעשטאנען ביי ר' אברהם יצחק ז\"ל. ר' אברהם יצחק האט זיך מיט זיין גאנצע משפחה אראפגעצויגן אויפן אונטערשטן שטאק, און איבערגעגעבן זיין גאנצע דירה פארן רב. איין יאר האט ער עקסטער איינגעקויפט טיש און בענקלעך און זיי אראפגעשטעלט ביים וואלד, כדי דער רב זאל דארט קענען זיצן און לערנען. ווען די בני משפחה האבן געפרעגט פארוואס, עס איז דאך שוין דא א טיש און בענקלעך אויפן גאניק, האט ער געענטפערט מיט א פשטות: אויב דער רב וועט זיך וועלן זיצן אונטער די ביימער, וויל ער נישט אז ער זאל זיך דארפן מטריח זיין צו שלעפן א בענקל ביז צום וואלד.",
        "en": "When the Nitra Rav ztz\"l came to Boro Park for Shabbosim and events for the yeshiva, he stayed at R' Avraham Yitzchak z\"l's home. R' Avraham Yitzchak and his whole family moved down to the lower floor and gave their whole apartment over to the Rav. One year he bought an extra table and benches and set them up by the woods, so the Rav could sit and learn there. When the family asked why, since there was already a table and benches on the porch, he answered simply: if the Rav wants to sit under the trees, he doesn't want him to have to bother dragging a bench all the way to the woods."
      }
    },
    {
      "year": "1995",
      "title": {
        "yi": "זיין לעצטער יום כיפור",
        "en": "His Final Yom Kippur"
      },
      "branch": "hollender",
      "body": {
        "yi": "אין זיינע לעצטע יארן האט ר' מרדכי הערש ווייס געליטן פון א סטראוק, אבער ער האט געקעמפט מיט זיין מחלה בחרוף נפש און קיינמאל נישט נאכגעלאזט פון זיין תקיפות און פלייס אין תורה ותפילה, אפילו זייענדיג שוואך איז ער ווייטער געקומען צו די שיעורים. ערב יום כיפור תשנ\"ו, צו 85 יאר, איז ער נאך געווען ביי כל נדרי אין סאטמארער בית המדרש. שחרית האט ער געדאוונט מיט א מנין ביי זיך אין שטוב און געהאט אן עליה לתורה. גלייך נאך שחרית האט ער זיך דערפילט שלעכט, מ'האט אים אפגעפירט אין שפיטאל, און ממחרת יום הכיפורים, י\"א תשרי תשנ\"ו (5 אקטאבער 1995), איז ער נפטר געווארן בשיבה טובה.",
        "en": "In his final years R' Mordechai Hersh Weiss suffered from a stroke, yet he met his illness with quiet grit and never slacked in his tefillah or his daily shiurim. On Yom Kippur 5756 (October 1995), at age 85, he still made it to the Satmar Beis Medrash for Kol Nidrei. The next morning he davened Shacharis with a minyan at home and was called up for an aliyah to the Torah. Right after Shacharis he felt unwell and was taken to the hospital, where he passed away the very next day, 11 Tishrei 5756 (October 5, 1995)."
      }
    },
    {
      "year": "1950s-2021",
      "title": {
        "yi": "ר' שלמה זאב ברייער, אונגארן, מאנטרעאל, בארא פארק",
        "en": "Reb Shlomo Zev Breier, Hungary, Montreal, Boro Park"
      },
      "branch": "breuer",
      "body": {
        "yi": "זון פון ר' משה בן ר' חיים אריה און ברכה איידל ברייער. צוזאמען מיט זיינע ברידער ר' חיים יוסף (מאנטרעאל) און ר' אברהם האט ער איבערגעפלאנצט אונגארישע ערליכקייט אין קאנאדע און ניו יארק. אלס בחור איז ער ארויס פון אונגארן אויף דער לעצטער שיף פאר די מלחמה, מיט די ברכה פונעם סאטמארן רבי'ן. דאס רוב פון זיין לעבן האט ער געוואוינט אין מאנטרעאל, און ארום 15 יאר פאר זיין פטירה האט ער זיך אריבערגעצויגן קיין בארא פארק, וואו ער האט געזאגט שיעורים אינעם סאטמארן בית המדרש און געדאווענט אינעם וואלקאנער בית המדרש אויף 57סטע גאס. און היינט טראגט אונזער שלמה זאב זיין נאמען!",
        "en": "Son of R' Moshe ben R' Chaim Aryeh & Bracha Eidel Breier. Alongside his brothers R' Chaim Yosef (Montreal) and R' Avraham, he brought Hungarian Yiddishkeit to North America. As a bachur he left Hungary on the last boat before the war, with the Satmar Rebbe's bracha. He lived most of his life in Montreal, and about 15 years before his petirah he moved to Boro Park, where he gave shiurim in the Satmar Beis Medrash and davened at the Volkoner Beis Medrash on 57th Street. Today our Shloma Zev carries his name."
      }
    },
    {
      "year": "1978",
      "title": {
        "yi": "א טאפעלע משפחה פארבינדונג: וועבער און וואלדמאן",
        "en": "A Double Family Connection: Weber and Waldman"
      },
      "branch": "eisdorfer",
      "body": {
        "yi": "יחזקאל משולם וועבער, דער יינגסטער ברודער פון באבע יכט אייזדארפער (וועבער), האט חתונה געהאט אין תשל\"ח (1978) מיט מירי (מרים) וואלדמאן, די עלטסטע טאכטער פון ר' שמחה וואלדמאן ז\"ל. ר' שמחה איז געווען דער עלטסטער ברודער פון באבע חסיה פריידא תרצה ברייער (וואלדמאן). אזוי טרעפן זיך די וועבער און וואלדמאן צווייגן פון יהודית'ס משפחה צוויי מאל, איין מאל דורך באבע יכט'ס ברודער און איין מאל דורך באבע חסיה פריידא תרצה'ס ברודער. א שיינע טאפעלע משפחה פארבינדונג!",
        "en": "Yechezkel Meshulam Weber, the youngest brother of Bubby Yachet Eisdorfer (Weber), married Miry (Miriam) Waldman in 1978, the oldest daughter of R' Simcha Waldman z\"l. R' Simcha was the oldest brother of Bubby Chasya Freida Tirtza Breier (Waldman). So the Weber and Waldman branches of Yides's family meet twice, once through Bubby Yachet's brother and once through Bubby Chasya Freida Tirtza's brother. A sweet double family connection!"
      }
    },
    {
      "year": "1780-1853",
      "title": {
        "yi": "סטרופקוב און פשעווארסק פארבינדונג אויף דער גוטמאן זייט",
        "en": "Stropkov & Pshevorsk Family Connection on the Guttman Line"
      },
      "branch": "hollender",
      "body": {
        "yi": "ווען מען גייט ארויף אויף דער טאטע'ס זייט פון בריינדל לאה ווייס (גוטמאן) ע\"ה, דורך נאפקאר און קאלוב, קומט מען אן צו דער רבנישער משפחה זופניק פון סטרופקוב. איר עלטער-זיידע ר' יצחק גוטמאן (1837-1886) איז געווען א זון פון ר' יוסף לייב (יהודה) זופניק און אן אייניקל פון הרב ר' אליקים געציל זופניק זצ\"ל (ארום 1780-1844), אב\"ד סטרופקוב. דורך ר' יוסף לייב'ס ווייב אנא (בוים) פארבינדט זיך די זעלבע קייט מיט ר' דוד לייב בוים מסווידניק (געבוירן 1781), וועמענס זון יושע העשיל בוים איז א זיידע פון ר' יענקעלע, דער פשעווארסקער רבי, און זיין אנדערער זון איז געווען הרב אברהם יעקב בוים מסווידניק.",
        "en": "Tracing Breindel Leah (Guttman) Weiss's paternal line up through Napkor and Nagykálló brings the family to the Zupnick rabbinic line of Stropkov. Her great-grandfather R' Yitzchak Guttmann (1837-1886) was the son of R' Yosef Leib (Yehuda) Zupnick and grandson of Rabbi Elyakim Getzel Zupnick zt\"l (c. 1780-1844), Av Beis Din of Stropkov. Through R' Yosef Leib's wife Anna (Baum), the same line connects to R' Dovid Leib Baum of Svidnik (b. 1781), whose son Shia Heshil Baum is an ancestor of Reb Yankele, the Pshevorsker Rebbe, and whose other son was Rabbi Abraham Yakov Baum of Svidnik."
      }
    }
  ],
  "GALLERY": [
    {
      "id": "g18",
      "kind": "portraits",
      "src": "./photos/avrum-yitzchok.jpg",
      "ratio": "1600/2400",
      "title": {
        "yi": "אברהם יצחק האללענדער",
        "en": "Avrum Yitzchok Hollender"
      },
      "caption": {
        "yi": "אונזער בכור",
        "en": "Our eldest son"
      },
      "branch": {
        "yi": "האללענדער",
        "en": "Hollender"
      }
    },
    {
      "id": "g1",
      "kind": "portraits",
      "src": "./photos/chaim-zafir.jpg",
      "ratio": "1100/825",
      "title": {
        "yi": "ר' חיים ז\"ל און באבא חיה שרה זאפיר ע\"ה",
        "en": "R' Chaim z\"l & Baba Chaya Sarah Zafir a\"h"
      },
      "caption": {
        "yi": "רעסטארירט פאמיליע-בילד",
        "en": "Restored family portrait"
      },
      "branch": {
        "yi": "זאפיר",
        "en": "Zafir"
      }
    },
    {
      "id": "g2",
      "kind": "portraits",
      "src": "./photos/esther-yenta-eimer-portrait.jpg",
      "ratio": "864/887",
      "title": {
        "yi": "מרת אסתר יענטא איימער ע\"ה",
        "en": "Esther Yenta Eimer a\"h"
      },
      "caption": {
        "yi": "רעסטארירט פארטרעט (מאמע פון באבע זאפיר)",
        "en": "Restored portrait (mother of Bubby Zafir)"
      },
      "branch": {
        "yi": "איימער",
        "en": "Eimer"
      }
    },
    {
      "id": "g3",
      "kind": "portraits",
      "src": "./photos/esther-yenta-eimer-wedding.jpg",
      "ratio": "1100/827",
      "title": {
        "yi": "חתונה בילד מיט אסתר יענטא איימער",
        "en": "Vintage wedding photo with Esther Yenta Eimer"
      },
      "caption": {
        "yi": "אין צענטער מיט דער גאלדענער קייט, רעכטס פון דער כלה",
        "en": "Center with gold chain, right of the kallah"
      },
      "branch": {
        "yi": "איימער",
        "en": "Eimer"
      }
    },
    {
      "id": "g4",
      "kind": "portraits",
      "src": "./photos/havdalah-with-r-dov.jpg",
      "ratio": "1100/1075",
      "title": {
        "yi": "ר' דוב אייזדארפער הי\"ד ביי הבדלה",
        "en": "R' Dov Eisdorfer הי\"ד making Havdalah"
      },
      "caption": {
        "yi": "א טייער היסטאריש בילד פון ר' דוב הי\"ד",
        "en": "Historic photo of R' Dov Eisdorfer הי\"ד"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g5",
      "kind": "portraits",
      "src": "./photos/learning-with-r-dov.jpg",
      "ratio": "851/1100",
      "title": {
        "yi": "לערנען מיט ר' דוב אייזדארפער הי\"ד",
        "en": "Learning with R' Dov Eisdorfer הי\"ד"
      },
      "caption": {
        "yi": "ר' דוב לערנט מיט זיין זון ר' אברהם יצחק",
        "en": "R' Dov learning with his son Avraham Yitzchak"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g6",
      "kind": "portraits",
      "src": "./photos/avraham-yitzchak-eisdorfer-portrait.jpg",
      "ratio": "816/1100",
      "title": {
        "yi": "ר' אברהם יצחק אייזדארפער ז\"ל",
        "en": "R' Avraham Yitzchak Eisdorfer z\"l"
      },
      "caption": {
        "yi": "נאך וועמען אונזער אברהם יצחק הייסט",
        "en": "Avrum Yitzchok's namesake"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g15",
      "kind": "portraits",
      "src": "./photos/yisroel-yosef-hollender.jpg",
      "ratio": "1600/2400",
      "title": {
        "yi": "ישראל יוסף האללענדער",
        "en": "Yisroel Yosef Hollender"
      },
      "caption": {
        "yi": "יושע'ס ברודער",
        "en": "Shia's brother"
      },
      "branch": {
        "yi": "האללענדער",
        "en": "Hollender"
      }
    },
    {
      "id": "g16",
      "kind": "portraits",
      "src": "./photos/mordechai-hollender.jpg",
      "ratio": "1600/2400",
      "title": {
        "yi": "מרדכי האללענדער",
        "en": "Mordechai Hollender"
      },
      "caption": {
        "yi": "יושע'ס ברודער",
        "en": "Shia's brother"
      },
      "branch": {
        "yi": "האללענדער",
        "en": "Hollender"
      }
    },
    {
      "id": "g17",
      "kind": "portraits",
      "src": "./photos/esther-yenta-hollender.jpg",
      "ratio": "1600/2400",
      "title": {
        "yi": "אסתר יענטא האללענדער",
        "en": "Esther Yenta Hollender"
      },
      "caption": {
        "yi": "יושע'ס שוועסטער",
        "en": "Shia's sister"
      },
      "branch": {
        "yi": "האללענדער",
        "en": "Hollender"
      }
    },
    {
      "id": "g19",
      "kind": "portraits",
      "src": "./photos/shmuel-yoel-eisdorfer.jpg",
      "ratio": "1/1",
      "title": {
        "yi": "שמואל יואל אייזדארפער",
        "en": "Shmuel Yoel Eisdorfer"
      },
      "caption": {
        "yi": "יהודית'ס ברודער",
        "en": "Yides's brother"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g20",
      "kind": "portraits",
      "src": "./photos/shimon-eisdorfer.jpg",
      "ratio": "667/1000",
      "title": {
        "yi": "שמעון אייזדארפער",
        "en": "Shimon Eisdorfer"
      },
      "caption": {
        "yi": "יהודית'ס ברודער",
        "en": "Yides's brother"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g21",
      "kind": "portraits",
      "src": "./photos/yaakov-yosef-eisdorfer.jpg",
      "ratio": "1/1",
      "title": {
        "yi": "יעקב יוסף אייזדארפער",
        "en": "Yaakov Yosef Eisdorfer"
      },
      "caption": {
        "yi": "יהודית'ס ברודער",
        "en": "Yides's brother"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g22",
      "kind": "portraits",
      "src": "./photos/chaim-zanvil-hollender.jpg",
      "ratio": "459/1100",
      "title": {
        "yi": "חיים זאנוויל האללענדער",
        "en": "Chaim Zanvil Hollender"
      },
      "caption": {
        "yi": "יושע'ס ברודער",
        "en": "Shia's brother"
      },
      "branch": {
        "yi": "האללענדער",
        "en": "Hollender"
      }
    },
    {
      "id": "g23",
      "kind": "portraits",
      "src": "./photos/moshe-hollender.jpg",
      "ratio": "488/1100",
      "title": {
        "yi": "משה האללענדער",
        "en": "Moshe Hollender"
      },
      "caption": {
        "yi": "יושע'ס ברודער",
        "en": "Shia's brother"
      },
      "branch": {
        "yi": "האללענדער",
        "en": "Hollender"
      }
    },
    {
      "id": "g7",
      "kind": "documents",
      "src": "./photos/1946-debrecen-birth-cert.jpg",
      "ratio": "1100/761",
      "title": {
        "yi": "1946 געבורטס-שיין פון דעברעצין",
        "en": "1946 Debrecen Birth Certificate"
      },
      "caption": {
        "yi": "אפריל 22, 1946, אברהם יצחק (טיבאר) אייזדארפער",
        "en": "Apr 22, 1946, Avraham Yitzchak (Tibor) Eisdorfer"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g8",
      "kind": "documents",
      "src": "./photos/1962-wagner-telegram.jpg",
      "ratio": "1100/886",
      "title": {
        "yi": "1962 טעלעגראמע פון מעיאר וואגנער",
        "en": "1962 NYC Mayor Wagner Telegram"
      },
      "caption": {
        "yi": "ניחום אבלים נאך ר' דוב אייזדארפער הי\"ד",
        "en": "Condolence telegram after R' Dov Eisdorfer הי\"ד"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g9",
      "kind": "places",
      "src": "./photos/debrecen-32-simonffy-house.jpg",
      "ratio": "1100/624",
      "title": {
        "yi": "32a Simonffy utca, דעברעצין",
        "en": "32a Simonffy utca, Debrecen"
      },
      "caption": {
        "yi": "דאס הויז וואו ר' אברהם יצחק איז געבוירן",
        "en": "The family house in Debrecen, Hungary"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g10",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-r-dov-eisdorfer-10713.jpg",
      "ratio": "825/1100",
      "title": {
        "yi": "מצבה: ר' דוב אייזדארפער הי\"ד",
        "en": "Matzeiva: R' Dov Eisdorfer הי\"ד"
      },
      "caption": {
        "yi": "כ' תשרי תשכ\"ג (#10713)",
        "en": "20 Tishrei 5723 (#10713)"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g11",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-chaim-zafir-184.jpg",
      "ratio": "491/1100",
      "title": {
        "yi": "מצבה: ר' חיים זאפיר ז\"ל",
        "en": "Matzeiva: R' Chaim Zafir z\"l"
      },
      "caption": {
        "yi": "קרית יואל (#184), כ\"א סיון תשס\"ד",
        "en": "Kiryas Yoel (#184), 21 Sivan 5764"
      },
      "branch": {
        "yi": "זאפיר",
        "en": "Zafir"
      }
    },
    {
      "id": "g12",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-sarah-hollender-1211.jpg",
      "ratio": "551/1100",
      "title": {
        "yi": "מצבה: שרה האללענדער (פריעדמאן) ע\"ה",
        "en": "Matzeiva: Sarah Hollender (Friedman) a\"h"
      },
      "caption": {
        "yi": "קרית יואל (#1211), כ\"ו ניסן תשע\"ה",
        "en": "Kiryas Yoel (#1211), 26 Nissan 5775"
      },
      "branch": {
        "yi": "האללענדער",
        "en": "Hollender"
      }
    },
    {
      "id": "g13",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-laks-1793.jpg",
      "ratio": "544/1100",
      "title": {
        "yi": "מצבה: ר' יהוסף לאקס (הזכרה פאר ר' אברהם דוד הי\"ד)",
        "en": "Matzeiva: R' Yehosef Laks (memorializing R' Avraham David הי\"ד)"
      },
      "caption": {
        "yi": "קרית יואל (#1793), י\"ח אלול תש\"ד",
        "en": "Kiryas Yoel (#1793), 18 Elul 5704"
      },
      "branch": {
        "yi": "לאקס",
        "en": "Laks"
      }
    },
    {
      "id": "g14",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-rachel-eisdorfer-1103.jpg",
      "ratio": "578/1100",
      "title": {
        "yi": "מצבה: באבע רחל אייזדארפער ע\"ה",
        "en": "Matzeiva: Bubby Rachel Eisdorfer a\"h"
      },
      "caption": {
        "yi": "קרית יואל (#1103), כ\"ד ניסן תשע\"ג",
        "en": "Kiryas Yoel (#1103), 24 Nissan 5773"
      },
      "branch": {
        "yi": "אייזדארפער",
        "en": "Eisdorfer"
      }
    },
    {
      "id": "g34",
      "kind": "portraits",
      "src": "./photos/zalmen-leib-waldman.jpg",
      "ratio": "1/1",
      "people": [
        "zalmen-leib-waldman"
      ],
      "title": {
        "yi": "ר' זלמן לייב וואלדמאן הי\"ד",
        "en": "R' Zalmen Leib Waldman הי\"ד"
      },
      "caption": {
        "yi": "געבוירן 1888 אין ביסטריץ, רומעניע, אומגעקומען אין אוישוויץ 1944",
        "en": "Born 1888 in Bistritz, Romania, murdered in Auschwitz 1944"
      },
      "branch": {
        "yi": "וואלדמאן",
        "en": "Waldman"
      }
    },
    {
      "id": "g35",
      "kind": "portraits",
      "src": "./photos/chaya-perel-waldman.jpg",
      "ratio": "1/1",
      "people": [
        "zalmen-leib-waldman"
      ],
      "title": {
        "yi": "חיה פערל וואלדמאן (גרינבוים) הי\"ד",
        "en": "Chaya Perel Waldman (Greenbaum) הי\"ד"
      },
      "caption": {
        "yi": "געבוירן 8 אקטאבער 1882 אין האדנאנאש, אונגארן, אומגעקומען אין אוישוויץ 1944",
        "en": "Born October 8, 1882 in Hajdúnánás, Hungary, murdered in Auschwitz 1944"
      },
      "branch": {
        "yi": "וואלדמאן",
        "en": "Waldman"
      }
    },
    {
      "id": "g36",
      "kind": "portraits",
      "src": "./photos/yides-deutsch-waldman.jpg",
      "ratio": "1/1",
      "people": [
        "chaim-waldman"
      ],
      "title": {
        "yi": "יהודית (דייטש) וואלדמאן ע\"ה",
        "en": "Yides (Deutsch) Waldman a\"h"
      },
      "caption": {
        "yi": "געבוירן 20 מערץ 1912 אין סיגעט, רומעניע, נפטר געווארן 9 אויגוסט 1991 אין מאנטרעאל",
        "en": "Born March 20, 1912 in Sighet, Romania, passed away August 9, 1991 in Montreal"
      },
      "branch": {
        "yi": "וואלדמאן",
        "en": "Waldman"
      }
    },
    {
      "id": "g37",
      "kind": "portraits",
      "src": "./photos/mordechai-grunbaum.jpg",
      "ratio": "1/1",
      "people": [
        "mordechai-grunbaum"
      ],
      "title": {
        "yi": "מרדכי (מארצעל) גרינבוים ז\"ל",
        "en": "Mordechai (Marczell) Grünbaum z\"l"
      },
      "caption": {
        "yi": "געבוירן 1824 אין טעגלאש, אונגארן, נפטר געווארן 1 אקטאבער 1909, באערדיגט אין האדנאנאש",
        "en": "Born 1824 in Téglás, Hungary, passed away October 1, 1909, buried in Hajdúnánás"
      },
      "branch": {
        "yi": "גרינבוים",
        "en": "Greenbaum"
      }
    },
    {
      "id": "g33",
      "kind": "portraits",
      "src": "./photos/chaim-waldman.jpg",
      "ratio": "1/1",
      "people": [
        "chaim-waldman"
      ],
      "title": {
        "yi": "ר' חיים וואלדמאן",
        "en": "R' Chaim Waldman"
      },
      "caption": {
        "yi": "געבוירן 31 דעצעמבער 1913 אין מיהאפאלווא, רומעניע",
        "en": "Born December 31, 1913 in Mihafolvo, Romania"
      },
      "branch": {
        "yi": "וואלדמאן",
        "en": "Waldman"
      }
    },
    {
      "id": "g32",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-simcha-waldman-2339.jpg",
      "ratio": "1300/2600",
      "people": [
        "fraida-breuer",
        "chaim-waldman"
      ],
      "title": {
        "yi": "מצבה: ר' שמחה וואלדמאן ז\"ל",
        "en": "Matzeiva: R' Simcha Waldman z\"l"
      },
      "caption": {
        "yi": "קרית יואל (#2339), ט' ניסן תשע\"ו, בן הרה\"ח ר' חיים וואלדמאן ז\"ל, שם אמו יהודית",
        "en": "Kiryas Yoel (#2339), 9 Nissan 5776, son of R' Chaim Waldman z\"l, mother's name Yides"
      },
      "branch": {
        "yi": "ברייער",
        "en": "Breier"
      }
    },
    {
      "id": "g38",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-mordechai-tzvi-weiss.jpg",
      "ratio": "2014/4650",
      "people": [
        "mordechai-hersh-weiss"
      ],
      "title": {
        "yi": "מצבה: ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל",
        "en": "Matzeiva: R' Mordechai Tzvi (Hersh) HaKohen Weiss z\"l"
      },
      "caption": {
        "yi": "קרית יואל (ב 12 - 41), י\"א תשרי תשנ\"ו, בן הרה\"ח ר' יוסף חיים הכהן ווייס, פון סאטמאר",
        "en": "Kiryas Yoel (ב 12 - 41), 11 Tishrei 5756, son of R' Yosef Chaim HaKohen Weiss, from Satmar"
      },
      "branch": {
        "yi": "האללענדער · ווייס",
        "en": "Hollender · Weiss"
      }
    },
    {
      "id": "g39",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-breindel-leah-weiss.jpg",
      "ratio": "2507/4873",
      "people": [
        "mordechai-hersh-weiss"
      ],
      "title": {
        "yi": "מצבה: בריינדל לאה ווייס (גוטמאן) ע\"ה",
        "en": "Matzeiva: Breindel (Brandel) Leah Weiss (Guttman) a\"h"
      },
      "caption": {
        "yi": "קרית יואל (א 30 - 40), י\"א סיון תשנ\"ח, בת ר' יצחק גוטמאן, שם אמה פרומעט",
        "en": "Kiryas Yoel (א 30 - 40), 11 Sivan 5758, daughter of R' Yitzchok Guttman, mother's name Frimet"
      },
      "branch": {
        "yi": "האללענדער · ווייס",
        "en": "Hollender · Weiss"
      }
    },
    {
      "id": "g24",
      "kind": "portraits",
      "src": "./photos/noda-biyehuda-portrait.jpg",
      "ratio": "190/210",
      "people": [
        "h8e"
      ],
      "title": {
        "yi": "הגה\"ק בעל נודע ביהודה (ר' יחזקאל לנדא זצ\"ל)",
        "en": "The Noda BiYehuda (R' Yechezkel Landau zt\"l)"
      },
      "caption": {
        "yi": "היסטארישע גראווירונג פון 18טן יארהונדערט (וויקימעדיא, רשות הרבים)",
        "en": "Authentic 18th-century historical engraving (Wikimedia Commons, Public Domain)"
      },
      "branch": {
        "yi": "לאקס / צדיקים",
        "en": "Laks / Tzadikim"
      }
    },
    {
      "id": "g25",
      "kind": "places",
      "src": "./photos/buczacz-great-synagogue.jpg",
      "ratio": "960/1299",
      "people": [
        "buczacz-rav"
      ],
      "title": {
        "yi": "די גרויסע שול אין בוטשאטש (פאר דער מלחמה)",
        "en": "The Great Synagogue of Buczacz (pre-war)"
      },
      "caption": {
        "yi": "וואו דער בוטשאטשער רב זי\"ע האט געדינט אלס רב (וויקימעדיא, רשות הרבים)",
        "en": "Where the Buczacz Rav zt\"l served as Rav (Wikimedia Commons, Public Domain)"
      },
      "branch": {
        "yi": "בוטשאטש",
        "en": "Buczacz"
      }
    },
    {
      "id": "g26",
      "kind": "documents",
      "src": "./photos/eshel-avraham-1906-title.jpg",
      "ratio": "469/664",
      "people": [
        "buczacz-rav"
      ],
      "title": {
        "yi": "שער-בלאט פון ספר אשל אברהם (בוטשאטש, תרס\"ו / 1906)",
        "en": "Title page of Eshel Avraham (Buczacz, 1906)"
      },
      "caption": {
        "yi": "פונעם בוטשאטשער רב זי\"ע, געדרוקט אין בוטשאטש (HebrewBooks #14125)",
        "en": "By the Buczacz Rav zt\"l, printed in Buczacz (HebrewBooks #14125)"
      },
      "branch": {
        "yi": "בוטשאטש",
        "en": "Buczacz"
      }
    },
    {
      "id": "g27",
      "kind": "documents",
      "src": "./photos/daas-kedoshim-1871-title.jpg",
      "ratio": "771/1228",
      "people": [
        "buczacz-rav"
      ],
      "title": {
        "yi": "שער-בלאט פון ספר דעת קדושים (לעמבערג, תרל\"א / 1871)",
        "en": "Title page of Da'as Kedoshim (Lemberg, 1871)"
      },
      "caption": {
        "yi": "פונעם בוטשאטשער רב זי\"ע, געדרוקט אין לעמבערג (HebrewBooks #37192)",
        "en": "By the Buczacz Rav zt\"l, printed in Lemberg (HebrewBooks #37192)"
      },
      "branch": {
        "yi": "בוטשאטש",
        "en": "Buczacz"
      }
    },
    {
      "id": "g28",
      "kind": "documents",
      "src": "./photos/yosher-divrei-emes-1905-title.jpg",
      "ratio": "419/601",
      "people": [
        "h8a"
      ],
      "title": {
        "yi": "שער-בלאט פון ספר יושר דברי אמת און נזירת שמשון (מונקאטש, 1905)",
        "en": "Title page of Yosher Divrei Emes & Neziros Shimshon (Munkacs, 1905)"
      },
      "caption": {
        "yi": "פון הרה\"ק ר' משולם פייבוש מזבארוז און זיין זון ר' שמשון (HebrewBooks #46809)",
        "en": "By R' Meshulam Feivish of Zbarazh & his son R' Shimshon (HebrewBooks #46809)"
      },
      "branch": {
        "yi": "לאקס / צדיקים",
        "en": "Laks / Tzadikim"
      }
    },
    {
      "id": "g29",
      "kind": "documents",
      "src": "./photos/tosafos-yom-tov-1615-title.png",
      "ratio": "633/849",
      "people": [
        "h8b"
      ],
      "title": {
        "yi": "ערשטע דרוק פון תוספות יום טוב (פראג, שע\"ה / 1615)",
        "en": "First-edition title page of Tosafos Yom Tov (Prague, 1615)"
      },
      "caption": {
        "yi": "משניות סדר זרעים מיטן פירוש פונעם תוספות יום טוב (וויקימעדיא, רשות הרבים)",
        "en": "Mishnayos Zeraim with the Tosafos Yom Tov commentary (Wikimedia Commons, Public Domain)"
      },
      "branch": {
        "yi": "לאקס / צדיקים",
        "en": "Laks / Tzadikim"
      }
    },
    {
      "id": "g30",
      "kind": "places",
      "src": "./photos/maharal-altneuschul-prague.jpg",
      "ratio": "960/666",
      "people": [
        "w_mah"
      ],
      "title": {
        "yi": "די אלטניישול אין פראג (שול פונעם מהר\"ל)",
        "en": "The Altneuschul (Old New Synagogue) in Prague"
      },
      "caption": {
        "yi": "די היסטארישע שול וואו דער מהר\"ל מפראג זי\"ע האט געדינט (וויקימעדיא, CC BY-SA)",
        "en": "Historic synagogue where the Maharal of Prague zt\"l served (Wikimedia Commons, CC BY-SA)"
      },
      "branch": {
        "yi": "וועבער / צדיקים",
        "en": "Weber / Tzadikim"
      }
    },
    {
      "id": "g31",
      "kind": "places",
      "src": "./photos/rema-synagogue-krakow.jpg",
      "ratio": "960/524",
      "people": [
        "w_rema"
      ],
      "title": {
        "yi": "די רמ\"א שול אין קראקא (געבויט 1553)",
        "en": "The Rema Synagogue in Krakow (built 1553)"
      },
      "caption": {
        "yi": "שול פון רבינו הרמ\"א זצ\"ל אין קאזימיעזש, קראקא (וויקימעדיא, CC BY-SA)",
        "en": "Synagogue of the Rema zt\"l in Kazimierz, Krakow (Wikimedia Commons, CC BY-SA)"
      },
      "branch": {
        "yi": "וועבער / צדיקים",
        "en": "Weber / Tzadikim"
      }
    },
    {
      "id": "n01",
      "kind": "portraits",
      "src": "./photos/r-berl-eisdorfer-family.jpg",
      "ratio": "1598/2048",
      "people": [
        "dov-eisdorfer",
        "rachel-eisdorfer"
      ],
      "title": {
        "yi": "ר' בערל (דוב) אייזדארפער הי\"ד מיט זיין ווייב באבע רחל און די קינדער",
        "en": "R' Berl (Dov) Eisdorfer הי\"ד with his wife Bubby Rachel and the children"
      }
    },
    {
      "id": "n02",
      "kind": "portraits",
      "src": "./photos/r-berl-eisdorfer-family-indoors.jpg",
      "ratio": "442/478",
      "people": [
        "dov-eisdorfer",
        "rachel-eisdorfer"
      ],
      "title": {
        "yi": "ר' בערל אייזדארפער הי\"ד און באבע רחל מיט א טאכטער",
        "en": "R' Berl Eisdorfer הי\"ד and Bubby Rachel with a daughter"
      }
    },
    {
      "id": "n03",
      "kind": "portraits",
      "src": "./photos/r-berl-eisdorfer-with-wife-and-son.jpg",
      "ratio": "682/489",
      "people": [
        "dov-eisdorfer",
        "rachel-eisdorfer",
        "avraham-yitzchak-eisdorfer"
      ],
      "title": {
        "yi": "ר' בערל (דוב) אייזדארפער הי\"ד מיט זיין ווייב באבע רחל און די קינדער",
        "en": "R' Berl (Dov) Eisdorfer הי\"ד with his wife Bubby Rachel and the children"
      }
    },
    {
      "id": "n04",
      "kind": "portraits",
      "src": "./photos/r-berl-eisdorfer-at-meeting.jpg",
      "ratio": "701/477",
      "people": [
        "dov-eisdorfer"
      ],
      "title": {
        "yi": "זיידע ר' בערל ביי א מיטינג",
        "en": "Zeide R' Berl at a meeting"
      }
    },
    {
      "id": "n05",
      "kind": "portraits",
      "src": "./photos/r-berl-eisdorfer-in-shop.jpg",
      "ratio": "632/385",
      "people": [
        "dov-eisdorfer"
      ],
      "title": {
        "yi": "זיידע ר' בערל אין געשעפט מיט זיין שוואגער אהרן שמואל שמולעוויטש",
        "en": "Zeide R' Berl in the shop with his brother-in-law Aharon Shmuel Shmulevitz"
      }
    },
    {
      "id": "n06",
      "kind": "portraits",
      "src": "./photos/yachet-with-father-avraham-yuda-weber.jpg",
      "ratio": "1600/1067",
      "people": [
        "weber-yichus",
        "yachet-eisdorfer"
      ],
      "title": {
        "yi": "באבע יכט מיט איר טאטע ר' אברהם יודא וועבער ז\"ל",
        "en": "Bubby Yachet with her father R' Avraham Yuda Weber z\"l"
      }
    },
    {
      "id": "n07",
      "kind": "portraits",
      "src": "./photos/shlomo-zev-breier-with-chaim-waldman.jpg",
      "ratio": "1175/944",
      "people": [
        "shlomo-zev-breuer",
        "chaim-waldman"
      ],
      "title": {
        "yi": "ר' שלמה זאב ברייער ז\"ל מיט זיין שווער ר' חיים וואלדמאן",
        "en": "R' Shlomo Zev Breier z\"l with his father-in-law R' Chaim Waldman"
      }
    },
    {
      "id": "n08",
      "kind": "portraits",
      "src": "./photos/shlomo-zev-breier-chosson.jpg",
      "ratio": "672/666",
      "people": [
        "shlomo-zev-breuer",
        "moshe-bracha-breuer"
      ],
      "title": {
        "yi": "חתן ר' שלמה ברייער",
        "en": "The chosson R' Shlomo Breier"
      },
      "caption": {
        "yi": "חתן איז ר' שלמה ברייער, זיין פאטער ר' משה מיט ווייסע בארד אינטערן חתן, פאפא רב ויחי יוסף רעכטע זייט, לינקע זייט סאטמאר סיגעט רב בעל ברך משה",
        "en": "The chosson is R' Shlomo Breier, his father R' Moshe with the white beard behind the chosson, the Pupa Rav Vayechi Yosef on the right side, on the left side the Satmar-Sighet Rav, author of Berach Moshe"
      }
    },
    {
      "id": "n09",
      "kind": "portraits",
      "src": "./photos/moshe-dov-eisdorfer-with-avrum-yitzchok.jpg",
      "ratio": "1200/1600",
      "people": [
        "avrum-yitzchok"
      ],
      "title": {
        "yi": "ר' משה דוב אייזדארפער מיט אברהם יצחק",
        "en": "R' Moshe Dov Eisdorfer with Avrum Yitzchok"
      }
    },
    {
      "id": "n11",
      "kind": "portraits",
      "src": "./photos/bracha-eidel-breier-booklet-page.jpg",
      "ratio": "1525/2001",
      "people": [
        "moshe-bracha-breuer"
      ],
      "title": {
        "yi": "ברכה איידל ברייער ע\"ה, זייט פון ספר זכרון",
        "en": "Bracha Eidel Breier a\"h, page from the memorial booklet"
      }
    },
    {
      "id": "n12",
      "kind": "portraits",
      "src": "./photos/bracha-eidel-and-feiga-booklet-page.jpg",
      "ratio": "1477/2009",
      "people": [
        "moshe-bracha-breuer",
        "b4b"
      ],
      "title": {
        "yi": "ברכה איידל ברייער ע\"ה אלס מיידל, און איר מאמע פייגא (נידערמאן) ליכטמאן ע\"ה",
        "en": "Bracha Eidel Breier a\"h as a girl, and her mother Feiga (Niederman) Lichtman a\"h"
      }
    },
    {
      "id": "n14",
      "kind": "portraits",
      "src": "./photos/moshe-breier-booklet-page.jpg",
      "ratio": "1941/1463",
      "people": [
        "moshe-bracha-breuer"
      ],
      "title": {
        "yi": "ר' משה ברייער ז\"ל, זייט פון ספר זכרון",
        "en": "R' Moshe Breier z\"l, page from the memorial booklet"
      }
    },
    {
      "id": "n15",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-feiga-lichtman.jpg",
      "ratio": "757/1600",
      "people": [
        "b4b"
      ],
      "title": {
        "yi": "מצבה: פייגא (נידערמאן) ליכטמאן ע\"ה",
        "en": "Matzeiva: Feiga (Niederman) Lichtman a\"h"
      },
      "caption": {
        "yi": "נפטרה כ\"ה אדר א' תשי\"ז",
        "en": "Passed away 25 Adar I 5717"
      }
    },
    {
      "id": "n16",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-ruchel-weber.jpg",
      "ratio": "1110/1400",
      "people": [
        "weber-yichus"
      ],
      "title": {
        "yi": "מצבה: רחל וועבער (טעללער) ע\"ה",
        "en": "Matzeiva: Ruchel Weber (Teller) a\"h"
      },
      "caption": {
        "yi": "בת מוה\"ר יחזקאל משולם טעללער ז\"ל מק\"ק קאלוב - נאפקאר, אשת ר' אברהם יהודה וועבער ז\"ל",
        "en": "Daughter of R' Yechezkel Meshulam Teller z\"l of Kalov - Napkor, wife of R' Avraham Yehuda Weber z\"l"
      }
    },
    {
      "id": "n17",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-mordechai-grunbaum.jpg",
      "ratio": "924/1217",
      "people": [
        "mordechai-grunbaum"
      ],
      "title": {
        "yi": "מצבה: מרדכי (מארצעל) גרינבוים ז\"ל",
        "en": "Matzeiva: Mordechai (Marczell) Grünbaum z\"l"
      }
    },
    {
      "id": "n18",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-pinchas-samatarer.jpg",
      "ratio": "1238/1600",
      "people": [
        "w_rap"
      ],
      "title": {
        "yi": "מצבה: ר' פנחס אריה הכהן ראפופרט זצ\"ל (ר' פנחס סאמאטארער)",
        "en": "Matzeiva: R' Pinchas Aryeh HaKohen Rapoport zt\"l (R' Pinchas Samatarer)"
      }
    },
    {
      "id": "n19",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-pinchas-samatarer-ohel.jpg",
      "ratio": "1200/1600",
      "people": [
        "w_rap"
      ],
      "title": {
        "yi": "דער אוהל פון ר' פנחס סאמאטארער זצ\"ל",
        "en": "The ohel of R' Pinchas Samatarer zt\"l"
      }
    },
    {
      "id": "n20",
      "kind": "matzeivos",
      "src": "./photos/pinchas-samatarer-restoration-plaque.jpg",
      "ratio": "1080/1920",
      "people": [
        "w_rap",
        "moshe-dov-eisdorfer"
      ],
      "title": {
        "yi": "טאוול: הרחבת אהל הגג מעל ציון הישמח משה והעמדת מקום להדלקת הנרות",
        "en": "Plaque: expansion of the roof of the Yismach Moshe's ohel and setting up a candle-lighting area"
      },
      "caption": {
        "yi": "לע\"נ ר' פנחס סאמאטארער זצ\"ל, נדבת נכדו ר' משה דוב בן יכט אייזדארפער",
        "en": "Next to R' Pinchas Samatarer's kever, l'ilui nishmas R' Pinchas Samatarer zt\"l, donated by his descendant R' Moshe Dov ben Yachet Eisdorfer"
      }
    },
    {
      "id": "n21",
      "kind": "matzeivos",
      "src": "./photos/matzeiva-yechezkel-meshulam-teller.jpg",
      "ratio": "1536/2048",
      "people": [
        "w_tel2"
      ],
      "title": {
        "yi": "מצבה פון ר' יחזקאל משולם טעללער זצ\"ל, אב\"ד נירמאדע, בן ר' אליהו טעללער זצ\"ל, אין נירמאדע",
        "en": "Matzeiva of R' Yechezkel Meshulam Teller zt\"l, Av Beis Din of Nyirmada, son of R' Eliyahu Teller zt\"l, in Nyirmada"
      }
    }
  ],
  "COLUMNS": [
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
                    "yi": "ר' אליקים צבי (געציל) ז\"ל און שרה (פריעדמאן) האללענדער ע\"ה",
                    "en": "R' Elyakim Tzvi (Getzil) z\"l & Sarah (Friedman) Hollender a\"h"
                  },
                  "tag": {
                    "yi": "ראחאוו · פריעדמאן",
                    "en": "Rahov · Friedman"
                  }
                }
              },
              {
                "beside": true,
                "tracks": [
                  [
                    {
                      "node": {
                        "key": "h_ym",
                        "person": "yisrael-moshe-hollender",
                        "name": {
                          "yi": "ר' ישראל משה און אלטא מענצא גאלדא האללענדער הי\"ד",
                          "en": "R' Yisrael Moshe & Alta Mentza Golda Hollender הי\"ד"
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
                            "yi": "ר' יעקב זלמן און רבקה פריעד ז\"ל",
                            "en": "R' Yaakov Zalman & Rivka Fried z\"l"
                          },
                          "tag": {
                            "yi": "ראחאוו · דור 6",
                            "en": "Rahov · Gen 6"
                          },
                          "detail": {
                            "role": {
                              "yi": "טאטע און מאמע פון ר' ישראל משה האללענדער הי\"ד",
                              "en": "Parents of R' Yisrael Moshe Hollender הי\"ד"
                            },
                            "town": {
                              "yi": "ראחאוו, מאראמאראש",
                              "en": "Rahov (Rakhiv), Maramures"
                            },
                            "story": {
                              "yi": "אויף ר' געציל האללענדער'ס מצבה אין קרית יואל שטייט קלאר: אביו ר' ישראל משה בן ר' יעקב זלמן. דער נאמען יעקב זלמן גייט צוריק צוויי דורות פריער אין ראחאוו. לויט די משפחה רעקארדס אויף Geni איז ר' ישראל משה געבוירן געווארן פריעד, און ר' יעקב זלמן איז פארשריבן אלס יעקב זלמן פריעד. אין דער משפחה געדענקט מען אז דער משפחה נאמען איז פון אנפאנג געווען פריעד, און אז ארום די מלחמה האט מען עס געטוישט אויף האללענדער. אויף Geni שטייט אויך זיין ווייב רבקה פריעד, די מאמע פון ר' ישראל משה, און א האלבער ברודער פון ר' ישראל משה מיטן נאמען עקיבא פריעד.",
                              "en": "Confirmed directly on R' Getzil Hollender's Kiryas Yoel matzeiva: his father was R' Yisrael Moshe ben R' Yaakov Zalman. The name Yaakov Zalman goes back two generations earlier in Rahov. Family records on Geni list R' Yisrael Moshe as born Fried, with R' Yaakov Zalman recorded as Jacob Zalman Fried. The family remembers that the name was originally Fried and was changed to Hollender around the time of the war. Geni also lists his wife, Rivka Fried (רבקה פריד), the mother of R' Yisrael Moshe, and a half-brother of R' Yisrael Moshe named Akiva Fried."
                            }
                          }
                        },
                        {
                          "key": "h_am",
                          "name": {
                            "yi": "ר' אברהם משה ז\"ל",
                            "en": "R' Avraham Moshe z\"l"
                          },
                          "tag": {
                            "yi": "דור 6",
                            "en": "Gen 6"
                          },
                          "detail": {
                            "role": {
                              "yi": "טאטע פון אלטא מענצא גאלדא האללענדער הי\"ד",
                              "en": "Father of Alta Mentza Golda Hollender הי\"ד"
                            },
                            "story": {
                              "yi": "אויף ר' געציל האללענדער'ס מצבה אין קרית יואל שטייט קלאר: אמו אלטא מענצא גאלדא בת ר' אברהם משה. לויט די משפחה רעקארדס איז ר' אברהם משה געווען א שפינדל, און זיין ווייב האט געהייסן חיה דבורה. אויף Geni שטייט אז ר' אברהם משה שפינדל איז נפטר געווארן אין 1943, א זון פון יחיאל מיכל שפינדל.",
                              "en": "Confirmed directly on R' Getzil Hollender's Kiryas Yoel matzeiva: his mother was Alta Mentza Golda bas R' Avraham Moshe. Family records list R' Avraham Moshe as a Schpindel, and his wife was Chaya Devorah. Geni lists R' Avraham Moshe Schpindel as passing away in 1943, a son of Yichal Machil Schpindel."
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
                          "yi": "ר' מרדכי פריעדמאן ז\"ל און גיטל (לאקס)",
                          "en": "R' Mordechai Friedman z\"l & Gittel (Laks)"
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
                            "yi": "ר' מרדכי פריעדמאן, דער שוחט, און זיין ווייב גיטל (לאקס). זיין אור-אור-אייניקל מרדכי האללענדער, זון פון ר' מתתיהו דוב, הייסט נאך אים. גיטל איז געווען א טאכטער פון המקובל ר' אברהם דוד לאקס הי\"ד, און אזוי פארבינדט זיך די האללענדער משפחה צו די לאקס און צום בוטשאטשער רב. ר' מרדכי פריעדמאן האט געלעבט ארום 1902 ביז 2002 אין ניו יארק. גיטל (אויך פארשריבן גיטי, לאקס) איז געווען א טאכטער פון ר' אברהם דוד ווארמאן-לאקס הי\"ד און חיה רחל (קירשנבוים). זייערע קינדער זענען געווען שרה האללענדער (פריעדמאן) און פרומעט ראזענפעלד. אויף Geni שטייט אויך א צווייטע ווייב פון ר' מרדכי, פרומע אבראמאוויטש, און זייערע קינדער משה פריעדמאן, צפורה בלום און אסתר גראהמאן, האלבע געשוויסטער פון שרה.",
                            "en": "R' Mordechai Friedman, the shochet, and his wife Gittel (Laks). His great-great-grandson Mordechai Hollender, son of R' Matisyahu Dov, is named after him. Gittel was a daughter of Mekubal R' Avraham David Laks הי\"ד, which connects the Hollender family to the Laks and the Buczacz Rav. R' Mordechai Friedman lived from about 1902 to 2002 in New York. Gittel (also recorded as Gitty, Laks) was a daughter of R' Avraham Dovid Wahrman-Lax הי\"ד and Chaya Ruchel (Kirshenbaum). Their children were Sarah Hollender (Friedman) and Frimet Rosenfeld. Geni also lists a second wife of R' Mordechai, Fruma Abramowitz, and their children Moshe Friedman, Tzipora Blum, and Esther Grohman, half-siblings of Sarah."
                          }
                        }
                      }
                    },
                    {
                      "beside": true,
                      "tracks": [
                        [
                          {
                            "node": {
                              "key": "h5f",
                              "name": {
                                "yi": "יעקב זיכערמאן און מלכה פריעדמאן",
                                "en": "Jacob Zicherman & Malka Friedman"
                              },
                              "detail": {
                                "role": {
                                  "yi": "עלטערן פון ר' מרדכי פריעדמאן",
                                  "en": "Parents of R' Mordechai Friedman"
                                },
                                "story": {
                                  "yi": "לויט Geni זענען די עלטערן פון ר' מרדכי פריעדמאן ז\"ל געווען יעקב זיכערמאן און מלכה פריעדמאן. מלכה איז געווען א טאכטער פון דוד אריה און לאה ראזענטאל.",
                                  "en": "According to Geni, the parents of R' Mordechai Friedman z\"l were Jacob Zicherman and Malka Friedman. Malka was a daughter of David Arye and Leah Rosental."
                                }
                              }
                            }
                          }
                        ],
                        [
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
                                "yi": "ר' מרדכי צבי לאקס ז\"ל",
                                "en": "R' Mordechai Tzvi Laks z\"l"
                              },
                              "detail": {
                                "role": {
                                  "yi": "טאטע פון ר' אברהם דוד לאקס",
                                  "en": "Father of R' Avraham David Laks"
                                },
                                "story": {
                                  "yi": "פארשריבן אויפן שלשלת היחוסין בלאט פון ר' יהוסף לאקס.",
                                  "en": "Recorded on R' Yehosef Laks's lineage sheet."
                                }
                              }
                            }
                          },
                          {
                            "node": {
                              "key": "h6",
                              "person": "yisrael-dov-laks",
                              "name": {
                                "yi": "ר' ישראל דוב לאקס ז\"ל",
                                "en": "R' Yisrael Dov Laks z\"l"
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
                                "yi": "★ ר' שמשון (נזירות שמשון), ★ ר' משולם פייבוש מזבארוז (יושר דברי אמת)",
                                "en": "★ R' Shimshon (Neziros Shimshon), ★ R' Meshulam Feivish of Zbarazh"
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
                                "yi": "★ בעל תוספות יום טוב, ★ ר' יהודה החסיד",
                                "en": "★ Tosafos Yom Tov, ★ R' Yehuda HeChasid"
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
                                "yi": "★ ר' מרדכי מקרעמניץ, ★ המגיד מזלאטשאוו",
                                "en": "★ R' Mordechai of Kremnitz, ★ The Zlotchover Maggid"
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
                                "yi": "★ ר' מאיר, ר' אהרן לייב און ר' מאיר הגדול מפרעמישלאן, ★ סמ\"ק",
                                "en": "★ R' Meir, R' Aharon Leib & R' Meir HaGadol of Premishlan, ★ Semak"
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
                    "yi": "ר' מרדכי צבי (הערש) הכהן ווייס ז\"ל און בריינדל לאה (גוטמאן) ע\"ה",
                    "en": "R' Mordechai Tzvi (Hersh) Weiss z\"l & Breindel Leah (Guttman) a\"h"
                  }
                }
              },
              {
                "beside": true,
                "tracks": [
                  [
                    {
                      "node": {
                        "key": "h4b",
                        "name": {
                          "yi": "ר' יוסף חיים הכהן ווייס ז\"ל און פייגא (האניג) ווייס ע\"ה",
                          "en": "R' Yosef Chaim HaKohen Weiss z\"l & Faiga (Honig) Weiss a\"h"
                        },
                        "detail": {
                          "role": {
                            "yi": "אור-עלטער-עלטער-זיידע און באבע (ווייס)",
                            "en": "3x Great-grandparents (Weiss)"
                          },
                          "story": {
                            "yi": "טאטע און מאמע פון ר' מרדכי צבי (הערש) הכהן ווייס פון סאטמאר. פייגא (פאני) ווייס (האניג) ע\"ה איז געבוירן געווארן דעם 13טן אקטאבער 1880 (ח' חשון תרמ\"א) אין ראהאד, לויט Geni. זי האט חתונה געהאט מיט ר' יוסף חיים הכהן ווייס דעם 20סטן מערץ 1904 (ד' ניסן תרס\"ד). זיידע און באבע פון פרומעט האללענדער (ווייס). אין דעם הספד אין דער אידישער צייטונג אויף זייער זון ר' מרדכי הערש ווערט זיין טאטע ר' יוסף חיים ז\"ל אנגערופן \"דער ארויסגעבער פון דעם קובץ 'מגד ירחים' אין סאטמאר\". אויף Geni שטייט אז ר' יוסף חיים איז געבוירן געווארן דעם 16טן יולי 1874 (ב' אב תרל\"ד) אין ראהאד, און זיינע געשוויסטער זענען צבי הערש, מנחם מענדל, יצחק יודא און פערל. אויף Geni שטייט אויך דעם 20סטן מערץ 1904 (ד' ניסן תרס\"ד) אלס דער טאג פון זייער חתונה.",
                            "en": "Father and mother of R' Mordechai Tzvi (Hersh) HaKohen Weiss of Satmar. Faiga (Fani) Weiss (Honig) a\"h was born October 13, 1880 (8 Cheshvan 5641) in Rohod, according to Geni. She married R' Yosef Chaim HaKohen Weiss on March 20, 1904 (4 Nisan 5664). Grandparents of Frimet Hollender (Weiss). The Yiddish newspaper obituary for their son R' Mordechai Hersh calls his father R' Yosef Chaim z\"l \"the publisher of the journal 'מגד ירחים' in Satmar\". Geni lists R' Yosef Chaim as born July 16, 1874 (2 Av 5634) in Rohod, and lists his siblings as Zvi Hersch, Menachem Mendel, Yitzchuk Yida, and Perl. Geni also gives March 20, 1904 (4 Nisan 5664) as the date of their wedding."
                          },
                          "siblingGroups": [
                            {
                              "title": {
                                "yi": "געשוויסטער פון ר' יוסף חיים הכהן ווייס",
                                "en": "Siblings of R' Yosef Chaim HaKohen Weiss"
                              },
                              "siblings": [
                                {
                                  "yi": "צבי הערש",
                                  "en": "Zvi Hersch"
                                },
                                {
                                  "yi": "מנחם מענדל",
                                  "en": "Menachem Mendel"
                                },
                                {
                                  "yi": "יצחק יודא",
                                  "en": "Yitzchuk Yida"
                                },
                                {
                                  "yi": "פערל",
                                  "en": "Perl"
                                }
                              ],
                              "forParent": "h5b-mw"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "beside": true,
                      "tracks": [
                        [
                          {
                            "node": {
                              "key": "h5b-mw",
                              "name": {
                                "yi": "ר' מרדכי און שיינדל ווייס ז\"ל",
                                "en": "R' Mordechai & Shindel Weiss z\"l"
                              },
                              "detail": {
                                "role": {
                                  "yi": "עלטערן פון ר' יוסף חיים הכהן ווייס",
                                  "en": "Parents of R' Yosef Chaim HaKohen Weiss"
                                },
                                "dates": {
                                  "yi": "ר' מרדכי: ארום 1817-1869 · שיינדל: נפטר ה' שבט תרס\"ה (1905)",
                                  "en": "R' Mordechai: est. 1817-1869 · Shindel: d. Jan 11, 1905"
                                },
                                "story": {
                                  "yi": "ר' מרדכי און שיינדל ווייס, די עלטערן פון ר' יוסף חיים הכהן ווייס ז\"ל, לויט Geni. ר' מרדכי (ארום 1817-1869) איז געווען א זון פון א פריערדיגן ר' יוסף חיים ווייס, און שיינדל איז געווען א טאכטער פון ר' מנחם. שיינדל איז נפטר געווארן דעם 11טן יאנואר 1905 (ה' שבט תרס\"ה).",
                                  "en": "R' Mordechai and Shindel Weiss, the parents of R' Yosef Chaim HaKohen Weiss z\"l, according to Geni. R' Mordechai (est. 1817-1869) was a son of an earlier R' Yosef Chaim Weiss, and Shindel was a daughter of R' Menachem. Shindel passed away on January 11, 1905 (5 Shevat 5665)."
                                }
                              }
                            }
                          },
                          {
                            "node": {
                              "key": "h6b-ycw",
                              "name": {
                                "yi": "ר' יוסף חיים ווייס ז\"ל",
                                "en": "R' Yosef Chaim Weiss z\"l"
                              },
                              "detail": {
                                "role": {
                                  "yi": "טאטע פון ר' מרדכי ווייס",
                                  "en": "Father of R' Mordechai Weiss"
                                },
                                "story": {
                                  "yi": "טאטע פון ר' מרדכי ווייס ז\"ל און זון פון ר' צבי ווייס ז\"ל, לויט Geni. א פריערדיגער זיידע מיטן זעלבן נאמען ווי פייגא (האניג)'ס מאן ר' יוסף חיים הכהן ווייס ז\"ל.",
                                  "en": "Father of R' Mordechai Weiss z\"l and son of R' Tzvi Weiss z\"l, according to Geni. An earlier grandfather with the same name as Faiga (Honig)'s husband R' Yosef Chaim HaKohen Weiss z\"l."
                                }
                              }
                            }
                          },
                          {
                            "node": {
                              "key": "h7b-tw",
                              "name": {
                                "yi": "ר' צבי ווייס ז\"ל",
                                "en": "R' Tzvi Weiss z\"l"
                              },
                              "detail": {
                                "role": {
                                  "yi": "טאטע פון ר' יוסף חיים ווייס",
                                  "en": "Father of R' Yosef Chaim Weiss"
                                },
                                "story": {
                                  "yi": "דער עלטסטער פארצייכנטער זיידע אויף דער ווייס טאטע'ס זייט אויף Geni; טאטע פונעם פריערדיגן ר' יוסף חיים ווייס ז\"ל און זיידע פון ר' מרדכי ווייס ז\"ל.",
                                  "en": "Earliest recorded ancestor on the paternal Weiss line on Geni; father of the earlier R' Yosef Chaim Weiss z\"l and grandfather of R' Mordechai Weiss z\"l."
                                }
                              }
                            }
                          }
                        ],
                        [
                          {
                            "node": {
                              "key": "h5b-hn",
                              "name": {
                                "yi": "ר' אלכסנדר אריה און איידא איידל האניג",
                                "en": "R' Alexander Aryeh & Ida Idel Honig"
                              },
                              "detail": {
                                "role": {
                                  "yi": "עלטערן פון פייגא ווייס (האניג)",
                                  "en": "Parents of Faiga Weiss (Honig)"
                                },
                                "dates": {
                                  "yi": "ר' אלכסנדר אריה האניג: 1839-1917 · איידא איידל האניג: 1845-1932",
                                  "en": "R' Alexander Aryeh Honig: 1839-1917 · Ida Idel Honig: 1845-1932"
                                },
                                "story": {
                                  "yi": "ר' אלכסנדר אריה הכהן האניג ז\"ל (1839-1917), זון פון ר' משה און עטל (גראסמאן) האניג, און איידא איידל האניג (שענקער) ע\"ה (1845-1932), טאכטער פון ר' יעקב יצחק און פערל (ווייס) שענקער, זענען געווען די עלטערן פון פייגא ווייס (האניג) ע\"ה, לויט Geni.",
                                  "en": "R' Alexander Aryeh Honig HaCohen z\"l (1839-1917), son of R' Moshe & Ettel (Grossman) Honig, and Ida Idel Honig (Schenker) a\"h (1845-1932), daughter of R' Yaakov Yitzchak & Perl (Weisz) Schenker, were the parents of Faiga Weiss (Honig) a\"h, according to Geni."
                                }
                              }
                            }
                          },
                          {
                            "beside": true,
                            "tracks": [
                              [
                                {
                                  "node": {
                                    "key": "h6b-mh",
                                    "name": {
                                      "yi": "ר' משה ז\"ל און עטל (גראסמאן) האניג ע\"ה",
                                      "en": "R' Moshe z\"l & Ettel (Grossman) Honig a\"h"
                                    },
                                    "detail": {
                                      "role": {
                                        "yi": "עלטערן פון ר' אלכסנדר אריה הכהן האניג",
                                        "en": "Parents of R' Alexander Aryeh Honig HaCohen"
                                      },
                                      "dates": {
                                        "yi": "ר' משה: 1807-1904 · עטל: 1821-1898",
                                        "en": "R' Moshe: 1807-1904 · Ettel: 1821-1898"
                                      },
                                      "town": {
                                        "yi": "ברוסניצא (סלאוואקיי) און ראהאד (אונגארן)",
                                        "en": "Brusnica, Slovakia & Rohod, Hungary"
                                      },
                                      "story": {
                                        "yi": "עלטערן פון ר' אלכסנדר אריה הכהן האניג ז\"ל, לויט Geni. ר' משה האניג איז געבוירן געווארן אין 1807 אין ברוסניצא, סלאוואקיי, און איז נפטר געווארן דעם 13טן דעצעמבער 1904 (ה' טבת תרס\"ה) אין ראהאד, אונגארן. עטל האניג (גראסמאן) איז געבוירן געווארן אין 1821 און איז נפטר געווארן דעם 27סטן סעפטעמבער 1898 (י\"א תשרי תרנ\"ט) אין ראהאד. אירע עלטערן זענען געווען ר' מאיר גראסמאן און צפורה גראסמאן.",
                                        "en": "Parents of R' Alexander Aryeh Honig HaCohen z\"l, according to Geni. R' Moshe Honig was born in 1807 in Brusnica, Slovakia and passed away on December 13, 1904 (5 Tevet 5665) in Rohod, Hungary. Ettel Honig (Grossman) was born in 1821 and passed away on September 27, 1898 (11 Tishrei 5659) in Rohod. Her parents were R' Mayer Grossman and Tzipora Grossman."
                                      }
                                    }
                                  }
                                },
                                {
                                  "node": {
                                    "key": "h7b-yth",
                                    "name": {
                                      "yi": "ר' יצחק צבי און מאריא אנא (שוואטקען) האניג",
                                      "en": "R' Yitzchak Tzvi (Herman) & Maria Anna (Schwatken) Honig"
                                    },
                                    "detail": {
                                      "role": {
                                        "yi": "עלטערן פון ר' משה האניג",
                                        "en": "Parents of R' Moshe Honig"
                                      },
                                      "dates": {
                                        "yi": "ר' יצחק צבי: 1780-1850",
                                        "en": "R' Yitzchak Tzvi: 1780-1850"
                                      },
                                      "town": {
                                        "yi": "ברוסניצא, סלאוואקיי",
                                        "en": "Brusnica, Slovakia"
                                      },
                                      "story": {
                                        "yi": "עלטערן פון ר' משה האניג ז\"ל, לויט Geni. ר' יצחק צבי (הערמאן) האניג איז געבוירן געווארן אין 1780 אין ברוסניצא, סלאוואקיי, און איז נפטר געווארן דארט אין 1850. זיין ווייב איז געווען מאריא אנא האניג (שוואטקען).",
                                        "en": "Parents of R' Moshe Honig z\"l, according to Geni. R' Yitzchak Tzvi (Herman) Honig was born in 1780 in Brusnica, Slovakia and passed away there in 1850. His wife was Maria Anna Honig (Schwatken)."
                                      }
                                    }
                                  }
                                },
                                {
                                  "node": {
                                    "key": "h8b-mgh",
                                    "name": {
                                      "yi": "ר' מרדכי גימפל האניג ז\"ל",
                                      "en": "R' Mordechai Gimpel Honig z\"l"
                                    },
                                    "detail": {
                                      "role": {
                                        "yi": "טאטע פון ר' יצחק צבי האניג",
                                        "en": "Father of R' Yitzchak Tzvi Honig"
                                      },
                                      "story": {
                                        "yi": "דער עלטסטער פארצייכנטער זיידע אויף דער האניג זייט אויף Geni; טאטע פון ר' יצחק צבי (הערמאן) האניג פון ברוסניצא.",
                                        "en": "Earliest recorded ancestor on the Honig line on Geni; father of R' Yitzchak Tzvi (Herman) Honig of Brusnica."
                                      }
                                    }
                                  }
                                }
                              ],
                              [
                                {
                                  "node": {
                                    "key": "h6b-sc",
                                    "name": {
                                      "yi": "ר' יעקב יצחק און פערל (ווייס) שענקער",
                                      "en": "R' Yaakov Yitzchak (Jeno) & Perl (Pepi, Weisz) Schenker"
                                    },
                                    "tag": {
                                      "yi": "עלטערן פון איידא איידל (שענקער)",
                                      "en": "Parents of Ida Idel (Schenker)"
                                    },
                                    "detail": {
                                      "role": {
                                        "yi": "עלטערן פון איידא איידל האניג (שענקער)",
                                        "en": "Parents of Ida Idel Honig (Schenker)"
                                      },
                                      "story": {
                                        "yi": "די עלטערן פון איידא איידל האניג (שענקער) ע\"ה, לויט Geni: ר' יעקב יצחק (יענא) שענקער און פערל (פעפי) שענקער (ווייס).",
                                        "en": "The parents of Ida Idel Honig (Schenker) a\"h, according to Geni: R' Yaakov Yitzchak (Jeno) Schenker and Perl (Pepi) Schenker (Weisz)."
                                      }
                                    }
                                  }
                                }
                              ]
                            ]
                          }
                        ]
                      ],
                      "colsClass": "w12"
                    }
                  ],
                  [
                    {
                      "node": {
                        "key": "h4b-g",
                        "name": {
                          "yi": "ר' יצחק ז\"ל און פרומעט גוטמאן ע\"ה",
                          "en": "R' Yitzchok z\"l & Frimet Guttman a\"h"
                        },
                        "detail": {
                          "role": {
                            "yi": "אור-עלטער-עלטער-זיידע און באבע (גוטמאן)",
                            "en": "3x Great-grandparents (Guttman)"
                          },
                          "story": {
                            "yi": "זיידע און באבע פון פרומעט האללענדער (ווייס). פרומעט הייסט נאך איר באבע פרומעט גוטמאן. אויף Geni שטייט אז ר' יצחק גוטמאן איז געבוירן געווארן דעם 15טן יולי 1889 (ט\"ז תמוז תרמ\"ט) אין נאפקאר, נעבן נאדיקאלא, און אז ר' יצחק און פרומעט זענען ביידע נפטר געווארן אין 1944.",
                            "en": "Grandparents of Frimet Hollender (Weiss). Frimet is named after her grandmother Frimet Guttman. Geni lists R' Yitzchok Guttman as born July 15, 1889 (16 Tammuz 5649) in Napkor, near Nagykallo, and says both R' Yitzchok and Frimet died in 1944."
                          }
                        }
                      }
                    },
                    {
                      "beside": true,
                      "tracks": [
                        [
                          {
                            "node": {
                              "key": "h5b-gp",
                              "name": {
                                "yi": "ר' אליקים געציל און אסתר (טישלער) גוטמאן ז\"ל",
                                "en": "R' Elyakim Getzel (Ignaz) & Esther (Tischler) Guttmann z\"l"
                              },
                              "detail": {
                                "role": {
                                  "yi": "עלטערן פון ר' יצחק גוטמאן",
                                  "en": "Parents of R' Yitzchok Guttman"
                                },
                                "dates": {
                                  "yi": "ר' אליקים געציל: 1861-1937 · אסתר: 1863-1928",
                                  "en": "R' Elyakim Getzel: 1861-1937 · Esther: 1863-1928"
                                },
                                "town": {
                                  "yi": "נאפקאר, אונגארן",
                                  "en": "Napkor, Hungary"
                                },
                                "story": {
                                  "yi": "די עלטערן פון ר' יצחק גוטמאן ז\"ל, לויט Geni. ר' אליקים געציל (איגנאץ) גוטמאן איז געבוירן געווארן אין 1861 אין נאפקאר, אונגארן, און איז נפטר געווארן דארט דעם 27סטן מאי 1937 (י\"ז סיון תרצ\"ז). אסתר גוטמאן (טישלער) איז געבוירן געווארן אין 1863 אין נאפקאר און איז נפטר געווארן דארט דעם 10טן נאוועמבער 1928 (כ\"ז חשון תרפ\"ט).",
                                  "en": "The parents of R' Yitzchok Guttman z\"l, according to Geni. R' Elyakim Getzel (Ignaz) Guttmann was born in 1861 in Napkor, Hungary and passed away there on May 27, 1937 (17 Sivan 5697). Esther Guttmann (Tischler) was born in 1863 in Napkor and passed away there on November 10, 1928 (27 Cheshvan 5689)."
                                }
                              }
                            }
                          },
                          {
                            "beside": true,
                            "tracks": [
                              [
                                {
                                  "node": {
                                    "key": "h6b-yg",
                                    "name": {
                                      "yi": "ר' יצחק און שרה גוטמאן ז\"ל",
                                      "en": "R' Yitzchak (Ignatz) & Sarah Guttmann z\"l"
                                    },
                                    "detail": {
                                      "role": {
                                        "yi": "עלטערן פון ר' אליקים געציל גוטמאן",
                                        "en": "Parents of R' Elyakim Getzel Guttmann"
                                      },
                                      "dates": {
                                        "yi": "ר' יצחק: 1837-1886 · שרה: ארום 1840-1916",
                                        "en": "R' Yitzchak: 1837-1886 · Sarah: c. 1840-1916"
                                      },
                                      "town": {
                                        "yi": "אונגוואר, קאלוב און ניראדאני, אונגארן",
                                        "en": "Uzhhorod, Nagykálló & Nyíradony, Hungary"
                                      },
                                      "story": {
                                        "yi": "עלטערן פון ר' אליקים געציל גוטמאן ז\"ל, לויט Geni. ר' יצחק (איגנאץ) גוטמאן איז געבוירן געווארן אין 1837 אין אונגוואר און איז נפטר געווארן דעם 20סטן אקטאבער 1886 (כ\"א תשרי תרמ\"ז) אין קאלוב, וואו ער ליגט באערדיגט. ער איז געווען א זון פון ר' יוסף לייב (יהודה) זופניק און אנא (בוים). שרה (ראזאליא / זאלי) גוטמאן איז געבוירן געווארן ארום 1840 און איז נפטר געווארן דעם 4טן מערץ 1916 (כ\"ט אדר א' תרע\"ו) אין ניראדאני, אונגארן; אירע עלטערן זענען געווען שמואל גוטמאן און לעני (פריעדמאן).",
                                        "en": "Parents of R' Elyakim Getzel Guttmann z\"l, according to Geni. R' Yitzchak (Ignatz) Guttmann was born in 1837 in Uzhhorod and passed away on October 20, 1886 (21 Tishrei 5647) in Nagykálló, where he is buried. He was a son of R' Yosef Leib (Yehuda) Zupnick and Anna (Baum). Sarah (Rosalia / Záli) Guttmann was born around 1840 and passed away on March 4, 1916 (29 Adar I 5676) in Nyíradony, Hungary; her parents were Sámuel Guttmann and Leni (Friedmann)."
                                      }
                                    }
                                  }
                                },
                                {
                                  "node": {
                                    "key": "h7b-zup",
                                    "tzadik": true,
                                    "name": {
                                      "yi": "★ הרב ר' אליקים געציל זופניק זצ\"ל (אב\"ד סטרופקוב) און בוים מסווידניק",
                                      "en": "★ Rabbi Elyakim Getzel Zupnick zt\"l (Av Beis Din of Stropkov) & Baum of Svidnik"
                                    },
                                    "detail": {
                                      "role": {
                                        "yi": "יחוס קייט פון סטרופקוב און בוים מסווידניק",
                                        "en": "Stropkov rabbinic & Baum of Svidnik lineage"
                                      },
                                      "dates": {
                                        "yi": "ארום 1750-1853",
                                        "en": "c. 1750-1853"
                                      },
                                      "town": {
                                        "yi": "סטרופקוב און סווידניק, סלאוואקיי",
                                        "en": "Stropkov & Svidnik, Slovakia"
                                      },
                                      "story": {
                                        "yi": "זופניק רבנישע קייט: ר' יצחק גוטמאן (1837-1886) איז געווען א זון פון ר' יוסף לייב (יהודה) זופניק (ארום 1805 - י\"ד ניסן תרי\"ג / 22סטן אפריל 1853, סטרופקוב) און אנא (פעסל?) זופניק (בוים) (געבוירן 1804). ר' יוסף לייב איז געווען א זון פון הרב ר' אליקים געציל זופניק זצ\"ל (ארום 1780, מעסטיסקא - 1844, אב\"ד סטרופקוב) און דבורה זופניק, און אן אייניקל פון ר' יחיאל זופניק (ארום 1750). בוים מסווידניק קייט: אנא (פעסל?) זופניק (בוים) איז געווען א טאכטער פון ר' דוד לייב בוים מסווידניק (געבוירן 1781, סווערזאוו, סלאוואקיי) און שיינדל בוים (גאלד) (געבוירן 1782, לאדאמיראווא), און אן אייניקל פון ר' שמואל בוים מסווידניק. דער זון פון ר' דוד לייב בוים, יושע העשיל בוים, איז א זיידע פון ר' יענקעלע, דער פשעווארסקער רבי, און זיין אנדערער זון איז געווען הרב אברהם יעקב בוים מסווידניק. (די עלטערן פון שרה גוטמאן זענען געווען שמואל גוטמאן און לעני (פריעדמאן).)",
                                        "en": "Zupnick rabbinic line: R' Yitzchak Guttmann (1837-1886) was the son of R' Yosef Leib (Yehuda) Zupnick (c. 1805 - April 22, 1853 / 14 Nissan 5613, Stropkov) and Anna (Pessel?) Zupnick (Baum) (b. 1804). R' Yosef Leib was the son of Rabbi Elyakim Getzel Zupnick zt\"l (c. 1780, Mestisko - 1844, Av Beis Din of Stropkov) and Devorah Zupnick, and grandson of R' Yechiel Zupnik (c. 1750). Baum of Svidnik line: Anna (Pessel?) Zupnick (Baum) was the daughter of R' Dovid Leib Baum of Svidnik (b. 1781, Sveržov, Slovakia) and Scheindel Baum (Gold) (b. 1782, Ladomirová), and granddaughter of R' Shmuel Baum of Svidnik. R' Dovid Leib Baum's son Shia Heshil Baum is an ancestor of Reb Yankele, the Pshevorsker Rebbe, and his other son was Rabbi Abraham Yakov Baum of Svidnik. (Sarah Guttmann's parents were Sámuel Guttmann and Leni (Friedmann).)"
                                      }
                                    }
                                  }
                                }
                              ],
                              [
                                {
                                  "node": {
                                    "key": "h6b-st",
                                    "name": {
                                      "yi": "ר' שמואל און פאני (קופפערשטיין) טישלער ז\"ל",
                                      "en": "R' Shmuel & Fani (Kupferstein) Tischler z\"l"
                                    },
                                    "tag": {
                                      "yi": "עלטערן פון אסתר (טישלער)",
                                      "en": "Parents of Esther (Tischler)"
                                    },
                                    "detail": {
                                      "role": {
                                        "yi": "עלטערן פון אסתר גוטמאן (טישלער)",
                                        "en": "Parents of Esther Guttmann (Tischler)"
                                      },
                                      "dates": {
                                        "yi": "ר' שמואל: 1820-1892 · פאני: 1822-1895",
                                        "en": "R' Shmuel: 1820-1892 · Fani: 1822-1895"
                                      },
                                      "town": {
                                        "yi": "ווערטעש, ראץ-פערט, נאפקאר און קאלוב, אונגארן",
                                        "en": "Vértes, Újfehértó, Napkor & Nagykálló, Hungary"
                                      },
                                      "story": {
                                        "yi": "עלטערן פון אסתר גוטמאן (טישלער) ע\"ה, לויט Geni. ר' שמואל טישלער איז געבוירן געווארן אין 1820 אין ווערטעש, אונגארן, איז נפטר געווארן דעם 8טן יאנואר 1892 (ח' טבת תרנ\"ב) אין נאפקאר, און ליגט באערדיגט אין קאלוב. פאני טישלער (קופפערשטיין) איז געבוירן געווארן אין 1822 אין ראץ-פערט (Újfehértó), אונגארן, און איז נפטר געווארן דעם 19טן מאי 1895 (כ\"ה אייר תרנ\"ה) אין נאפקאר.",
                                        "en": "Parents of Esther Guttmann (Tischler) a\"h, according to Geni. R' Shmuel Tischler was born in 1820 in Vértes, Hungary, passed away on January 8, 1892 (8 Tevet 5652) in Napkor, and is buried in Nagykálló. Fani Tischler (Kupferstein) was born in 1822 in Újfehértó, Hungary and passed away on May 19, 1895 (25 Iyar 5655) in Napkor."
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
                              "key": "h5b-kl",
                              "name": {
                                "yi": "ר' מרדכי און פריידל קליין ז\"ל",
                                "en": "R' Mordechai & Fradel Klein z\"l"
                              },
                              "detail": {
                                "role": {
                                  "yi": "עלטערן פון פרומעט גוטמאן (קליין)",
                                  "en": "Parents of Frimet Guttman (Klein)"
                                },
                                "story": {
                                  "yi": "די עלטערן פון פרומעט גוטמאן (קליין) ע\"ה, לויט Geni. עלטער-זיידע און באבע פון בריינדל לאה ווייס (גוטמאן) ע\"ה.",
                                  "en": "The parents of Frimet Guttman (Klein) a\"h, according to Geni. Maternal grandparents of Breindel Leah Weiss (Guttman) a\"h."
                                }
                              }
                            }
                          }
                        ]
                      ],
                      "colsClass": "w21"
                    }
                  ]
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
                    "yi": "ר' חיים ז\"ל און באבא חיה שרה (גראס) זאפיר ע\"ה",
                    "en": "R' Chaim z\"l & Baba Chaya Sarah (Gross) Zafir a\"h"
                  }
                }
              },
              {
                "beside": true,
                "tracks": [
                  [
                    {
                      "node": {
                        "key": "z4a",
                        "name": {
                          "yi": "ר' אפרים צבי ז\"ל און העניא זאפיר ע\"ה",
                          "en": "R' Ephraim Tzvi z\"l & Henya Zafir a\"h"
                        },
                        "detail": {
                          "role": {
                            "yi": "עלטערן פון ר' חיים זאפיר",
                            "en": "Parents of R' Chaim Zafir"
                          },
                          "story": {
                            "yi": "ר' אפרים צבי זאפיר און זיין ווייב העניא, די עלטערן פון ר' חיים זאפיר (פון דער מצבה אין קרית יואל #184). ר' דוד דוב זאפיר'ס בכור אפרים צבי טראגט זיין נאמען. לויט די משפחה רעקארדס האט ר' אפרים צבי פריער געהייסן זאפרין, און איז נפטר געווארן אין 1929. העניא (בערקאוויטש) איז נפטר געווארן אין 1940. אויף א יד ושם בלאט פאר אפרים צבי זאפיר פון קארולי, וואס אליעזר זאב זאפיר האט אריינגעגעבן, שטייט אז ער איז געווען א זון פון דוד דוב, זיין ווייב העניא, און אז ער איז אומגעקומען הי\"ד.",
                            "en": "R' Ephraim Tzvi Zafir and his wife Henya, parents of R' Chaim Zafir (confirmed on Kiryas Yoel matzeiva #184). R' Dovid Dov Zafir's eldest son Ephraim Tzvi carries his name. Family records show R' Ephraim Tzvi was born Zafrin, and he passed away in 1929. Henya (Berkovitz) passed away in 1940. A Yad Vashem page for Efraim Tzvi Zafir of Carei, submitted by Eliezer Zeev Zafir, lists him as the son of David Dov, married to Henia, and says he perished הי\"ד."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "z4a-dd",
                        "name": {
                          "yi": "ר' דוד דוב זאפיר",
                          "en": "R' Dovid Dov Zafir"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' אפרים צבי זאפיר ז\"ל",
                            "en": "Father of R' Ephraim Tzvi Zafir z\"l"
                          },
                          "story": {
                            "yi": "ר' דוד דוב זאפיר, דער טאטע פון ר' אפרים צבי זאפיר ז\"ל (דער טאטע פון ר' חיים זאפיר). אויף א יד ושם בלאט פאר אפרים צבי זאפיר פון קארולי, וואס אליעזר זאב זאפיר האט אריינגעגעבן, שטייט אז ער איז געווען א זון פון דוד דוב, און זיין ווייב העניא.",
                            "en": "R' Dovid Dov Zafir, father of R' Ephraim Tzvi Zafir z\"l (the father of R' Chaim Zafir). A Yad Vashem page for Efraim Tzvi Zafir of Carei, submitted by Eliezer Zeev Zafir, lists him as the son of David Dov, married to Henia."
                          }
                        }
                      }
                    }
                  ],
                  [
                    {
                      "node": {
                        "key": "z4b",
                        "name": {
                          "yi": "ר' אליעזר זאב (גראס) ז\"ל און חנה פייגא (פאסטערנאק) ע\"ה",
                          "en": "R' Eliezer Zev (Gross) z\"l & Chana Feiga (Pasternak) a\"h"
                        },
                        "detail": {
                          "role": {
                            "yi": "עלטערן פון באבא חיה שרה זאפיר",
                            "en": "Parents of Baba Chaya Sarah Zafir"
                          },
                          "story": {
                            "yi": "ר' אליעזר זאב און חנה פייגא, די עלטערן פון באבא חיה שרה זאפיר ע\"ה (פון דער מצבה אין קרית יואל #784). חנה פייגא האללענדער טראגט איר נאמען. לויט די משפחה רעקארדס איז ר' אליעזר זאב (לאזער) געווען א גראס, און חנה פייגא איז געבוירן געווארן פאסטערנאק.",
                            "en": "R' Eliezer Zev and Chana Feiga, parents of Baba Chaya Sarah Zafir a\"h (Kiryas Yoel matzeiva #784). Chana Faiga Hollender carries her name. Family records give R' Eliezer Zev (Lazer) the surname Gross, and Chana Feiga's family name as Pasternak."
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
                  "key": "z2b",
                  "person": "rivkah-zafir",
                  "name": {
                    "yi": "חיה רבקה (איימער)",
                    "en": "Chaya Rivkah (Eimer)"
                  }
                }
              },
              {
                "node": {
                  "key": "z3b",
                  "person": "yehoshua-esther-eimer",
                  "name": {
                    "yi": "ר' יהושע ז\"ל און אסתר יענטא (שטיינבערגער) איימער ע\"ה",
                    "en": "R' Shia z\"l & Esther Yenta (Steinberger) Eimer a\"h"
                  }
                }
              },
              {
                "beside": true,
                "tracks": [
                  [
                    {
                      "node": {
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
                            "yi": "ר' צבי בן ר' נפתלי איימער הי\"ד און זיין ווייב פייגא (גונצלער) בת ר' יצחק אייזיק הי\"ד, עלטערן פון ר' יהושע איימער. ביידע זענען אומגעקומען על קידוש השם אין אייר תש\"ד (1944), פארשריבן אויף די בני ברק איימער מצבות. אויף ר' יהושע איימער'ס מצבה אין בני ברק שטייט: \"ואמו האה\"ח מ' פייגא בת הרה\"ח ר' יצחק אייזיק, כ\"ח אייר תש\"ד\". אויף יד ושם בלעטער וואס אברהם מרדכי קליין האט אריינגעגעבן, פון נעמען וואס זענען געשריבן אין ספרים, ווערט ר' צבי איימער'ס ווייב, א טאכטער פון ר' יצחק אייזיק (גינצלער), פארשריבן אלס אסתר, אומגעקומען אין אוישוויץ.",
                            "en": "R' Tzvi ben R' Naftali Eimer הי\"ד and his wife Feiga (Gunczler) bas R' Yitzchak Isaac הי\"ד, parents of R' Shia Eimer. Both perished al kiddush Hashem in May 1944, recorded on the Bnei Brak Eimer matzeivos. On R' Shia Eimer's own matzeiva in Bnei Brak it says: \"ואמו האה\"ח מ' פייגא בת הרה\"ח ר' יצחק אייזיק, כ\"ח אייר תש\"ד\", his mother Feiga bas R' Yitzchak Isaac, 28 Iyar 5704. Yad Vashem pages submitted by Avraham Mordechai Klein, from names written in seforim, list Tzvi Eimer's wife, daughter of Yitzchak Isaac (Gintzler), as Ester, murdered at Auschwitz."
                          }
                        }
                      }
                    },
                    {
                      "pair": [
                        {
                          "key": "z6a",
                          "name": {
                            "yi": "ר' נפתלי איימער ז\"ל",
                            "en": "R' Naftali Eimer z\"l"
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
                              "yi": "פארשריבן אויף די איימער מצבות אין בני ברק: ר' צבי בן ר' נפתלי איימער. באבע חיה רבקה זאפיר'ס זון נפתלי טראגט זיין נאמען.",
                              "en": "Recorded on the Bnei Brak Eimer matzeivos: R' Tzvi ben R' Naftali Eimer. Bubby Chaya Rivkah's son Naftali carries his name."
                            }
                          }
                        },
                        {
                          "key": "z6a2",
                          "name": {
                            "yi": "ר' יצחק אייזיק ז\"ל",
                            "en": "R' Yitzchak Isaac z\"l"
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
                              "yi": "פארשריבן אויף די איימער מצבות אין בני ברק: פייגא בת ר' יצחק אייזיק. באבע חיה רבקה זאפיר'ס זון יצחק אייזיק טראגט זיין נאמען.",
                              "en": "Recorded on the Bnei Brak Eimer matzeivos: Feiga bas R' Yitzchak Isaac. Bubby Chaya Rivkah's son Yitzchak Isaac carries his name."
                            }
                          }
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "node": {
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
                          "siblingGroups": [
                            {
                              "title": {
                                "yi": "געשוויסטער פון ר' אברהם צבי שטיינבערגער",
                                "en": "Siblings of R' Avraham Tzvi Steinberger"
                              },
                              "forParent": "z6b",
                              "siblings": [
                                {
                                  "yi": "זאב (וואלף) שטיינבערגער הי\"ד (געבוירן 1881 אין גאניא, סוחר אין דעברעצין, ווייב רבקה (מאנדל))",
                                  "en": "Wolf Zeev Steinberger הי\"ד (born 1881 in Ganya, merchant in Debrecen, married Rivka (Mandel))"
                                },
                                {
                                  "yi": "שלמה שטיינבערגער הי\"ד (געבוירן 1883 אין גאניא, מלמד אין נירבאטאר, ווייב רבקה (קאלין))",
                                  "en": "Schlomo Steinberger הי\"ד (born 1883 in Ganya, melamed in Nyírbátor, married Rivka (Kalin))"
                                }
                              ]
                            },
                            {
                              "title": {
                                "yi": "געשוויסטער פון רבקה (שווארץ) שטיינבערגער",
                                "en": "Siblings of Rivkah (Schwartz) Steinberger"
                              },
                              "forParent": "z6b2",
                              "siblings": [
                                {
                                  "yi": "שמואל צבי (סאמו) שווארץ הי\"ד (געבוירן 1890 אין נירעדהאז, געוואוינט אין נירבאטאר, ווייב שרה (סערענא))",
                                  "en": "Samu Shmuel Tzvi Schwarz הי\"ד (born 1890 in Nyíregyháza, lived in Nyírbátor, married Sara (Serena))"
                                }
                              ]
                            }
                          ],
                          "role": {
                            "yi": "עלטערן פון אסתר יענטא איימער",
                            "en": "Parents of Esther Yenta Eimer"
                          },
                          "dates": {
                            "yi": "נהרגו עקדה אייר תש\"ד (מאי 1944)",
                            "en": "Murdered in the Holocaust, May 1944"
                          },
                          "story": {
                            "yi": "ר' אברהם צבי שטיינבערגער בן ר' ישראל משה הי\"ד און זיין ווייב רבקה (שווארץ) בת ר' זאב דוב הי\"ד, עלטערן פון אסתר יענטא איימער ע\"ה. ביידע אומגעקומען אין אייר תש\"ד (1944). באבע רבקה זאפיר טראגט איר נאמען. ר' אברהם צבי'ס ציווילער נאמען איז געווען אדאלף. ער איז געבוירן אין 1877 אין גאניא, קארפאטן רוס, און איז געווען א סוחר אין נירבאטאר. ער איז אומגעקומען אין אוישוויץ אין 1944, פארשריבן אויף יד ושם בלעטער וואס זיין זון ישראל משה, וואס האט איבערגעלעבט, און שלמה שטיינבערגער האבן אריינגעגעבן. רבקה (שווארץ) איז געבוירן אין 1882 אין נירעדהאז. אן אנדער יד ושם בלאט שרייבט 1885, אז זי איז געבוירן אין נירבאטאר, און אז איר מאמע האט געהייסן חנה. אויף יד ושם בלעטער פון א קוזין ווערן אויך דערמאנט נאך דריי קינדער: לאגאש (געבוירן 1909), מאנצי (געבוירן 1922), און אראנקא (געבוירן 1923).",
                            "en": "R' Avraham Tzvi Steinberger ben R' Yisrael Moshe הי\"ד and his wife Rivkah (Schwartz) bas R' Zev Dov הי\"ד, parents of Esther Yenta Eimer a\"h. Both perished in May 1944. Bubby Chaya Rivkah Zafir carries her name. R' Avraham Tzvi's civil name was Adolf. He was born in 1877 in Ganya, Carpathian Ruthenia, and was a merchant in Nyírbátor. He was murdered at Auschwitz in 1944, as recorded on Yad Vashem pages submitted by his surviving son Yisrael Moshe and by Shlomo Steinberger. Rivkah (Schwartz) was born in 1882 in Nyíregyháza. Another Yad Vashem page gives 1885, says she was born in Nyírbátor, and names her mother as Chana. A cousin's Yad Vashem pages also mention three more children: Lagosch (born 1909), Manzi (born 1922), and Aranka (born 1923)."
                          }
                        }
                      }
                    },
                    {
                      "pair": [
                        {
                          "key": "z6b",
                          "name": {
                            "yi": "ר' ישראל משה און פריידא שטיינבערגער ז\"ל",
                            "en": "R' Yisrael Moshe & Freida Steinberger z\"l"
                          },
                          "tag": {
                            "yi": "דור 6 · בני ברק מצבה",
                            "en": "Gen 6 · Bnei Brak stone"
                          },
                          "detail": {
                            "role": {
                              "yi": "עלטערן פון ר' אברהם צבי שטיינבערגער הי\"ד",
                              "en": "Parents of R' Avraham Tzvi Steinberger הי\"ד"
                            },
                            "story": {
                              "yi": "פארשריבן אויף אסתר יענטא איימער'ס מצבה אין בני ברק: ר' אברהם צבי בן ר' ישראל משה. אויף יד ושם בלעטער וואס זייער זון ישראל משה, וואס האט איבערגעלעבט, און שלמה שטיינבערגער האבן אריינגעגעבן, ווערן ר' אברהם צבי'ס עלטערן פארשריבן אלס ישראל משה און פריידא.",
                              "en": "Recorded on Esther Yenta Eimer's Bnei Brak matzeiva: R' Avraham Tzvi ben R' Yisrael Moshe. Yad Vashem pages submitted by their surviving son Yisrael Moshe and by Shlomo Steinberger name R' Avraham Tzvi's parents as Yisrael Moshe and Freida."
                            }
                          }
                        },
                        {
                          "key": "z6b2",
                          "name": {
                            "yi": "ר' זאב דוב און חיה שווארץ ז\"ל",
                            "en": "R' Zev Dov & Chaya Schwartz z\"l"
                          },
                          "tag": {
                            "yi": "דור 6 · בני ברק מצבה",
                            "en": "Gen 6 · Bnei Brak stone"
                          },
                          "detail": {
                            "role": {
                              "yi": "עלטערן פון רבקה (שווארץ) הי\"ד",
                              "en": "Parents of Rivkah (Schwartz) הי\"ד"
                            },
                            "story": {
                              "yi": "פארשריבן אויף אסתר יענטא איימער'ס מצבה אין בני ברק: רבקה בת ר' זאב דוב. אויף א יד ושם בלאט וואס זייער אייניקל ישראל משה שטיינבערגער האט אריינגעגעבן, ווערן רבקה'ס עלטערן פארשריבן אלס זאב דוב און חיה. אן אנדער בלאט, פון א קוזין, שרייבט אז איר מאמע האט געהייסן חנה.",
                              "en": "Recorded on Esther Yenta Eimer's Bnei Brak matzeiva: Rivkah bas R' Zev Dov. A Yad Vashem page submitted by their grandson Yisrael Moshe Steinberger names Rivkah's parents as Zeev Dov and Chaya. Another page, submitted by a cousin, names her mother as Chana."
                            }
                          }
                        }
                      ]
                    }
                  ]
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
        "yi": "יהודית'ס זייט",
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
                      "yi": "★ ר' אברהם פנחס און שבע (ראזענבוים) אייזדארפער הי\"ד",
                      "en": "★ R' Avraham Pinchas & Sheva (Rosenbaum) Eisdorfer הי\"ד"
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
                        "yi": "הגה\"צ ר' אברהם פנחס אייזדארפער הי\"ד, מרביץ תורה בק\"ק אונגוואר און פריער שוחט ובודק אין יענקאוויטץ, געבוירן יאנואר 1881 אין אילניצע. זיין ווייב שבע (ראזענבוים) אייזדארפער הי\"ד איז געבוירן געווארן כ' נאוועמבער 1880 (י\"א כסלו תרמ\"א) אין אלשא-האראסטא / אילניצע. זיי האבן חתונה געהאט דעם 17טן פעברואר 1902 (י' אדר א' תרס\"ב) אין אילניצע, און ביידע זענען אומגעקומען צוזאמען דעם 19טן מאי 1944 אין אוישוויץ. זייער אור-אייניקל שבע רבקה חיה ע\"ה הייסט נאך שבע. שבע'ס עלטערן זענען געווען ר' ישעיה מנחם מענדל ראזענבוים און דרעזיל (פריעדמאן) ראזענבוים ע\"ה, און די מעשה פון דרעזיל'ס איינציגע מצבה אין דאמאץ שטייט אין זייער אייגענעם קארטל.",
                        "en": "R' Avraham Pinchas Eisdorfer הי\"ד, Marbitz Torah in Ungvar and earlier shochet in Yankowitz, born January 1881 in Iloncza. His wife Sheva (Rosenbaum) Eisdorfer הי\"ד was born November 20, 1880 (11 Kislev 5641) in Alsó-Harasztó / Iloncza. They married on February 17, 1902 (10 Adar I 5662) in Iloncza, and both were murdered together on May 19, 1944 in Auschwitz. Their great-granddaughter Sheva Rivkah Chaya a\"h is named after Sheva. Sheva's parents were R' Yeshaya Menachem Mendel & Drezil (Friedman) Rosenbaum, and the story of Drezil's lone matzeiva in Damack is told on their own card."
                      },
                      "siblingsTitle": {
                        "yi": "געשוויסטער פון שבע (ראזענבוים)",
                        "en": "Siblings of Sheva (Rosenbaum)"
                      },
                      "siblings": [
                        {
                          "yi": "הערקא ראזענבוים (געבוירן 1873)",
                          "en": "Herko Rosenbaum (born 1873)"
                        },
                        {
                          "yi": "יעטא בראנע (ראטענשטיין) הי\"ד (אומגעקומען 1944)",
                          "en": "Yetta Brane (Rottenstein) הי\"ד (1944)"
                        },
                        {
                          "yi": "חיים אייזיק ראזענבוים הי\"ד (אומגעקומען 1944)",
                          "en": "Chajem Eizik Rosenbaum הי\"ד (1944)"
                        },
                        {
                          "yi": "עזריאל צבי הערשל ראזענבוים הי\"ד (אומגעקומען 1944)",
                          "en": "Ezriel Zvi Hershel Rosenbaum הי\"ד (1944)"
                        },
                        {
                          "yi": "אברהם אליהו ראזענבוים (1886-1887)",
                          "en": "Abraham Elya Rosenbaum (1886-1887)"
                        },
                        {
                          "yi": "לאה רחל (ווייס) הי\"ד (אומגעקומען 1944)",
                          "en": "Leah Rachel (Weiss) הי\"ד (1944)"
                        },
                        {
                          "yi": "יעקב שמואל ראזענבוים הי\"ד (אומגעקומען 1944)",
                          "en": "Yacov Samuel Rosenbaum הי\"ד (1944)"
                        },
                        {
                          "yi": "דוד דוב לייב ראזענבוים הי\"ד (אומגעקומען 1944)",
                          "en": "David Dov Leib Rosenbaum הי\"ד (1944)"
                        }
                      ]
                    }
                  },
                  {
                    "key": "e4",
                    "name": {
                      "yi": "ר' יצחק הלוי לעבאוויטש ז\"ל און לאה (לאקס)",
                      "en": "R' Yitzchak HaLevi Lebovits z\"l & Leah (Laks)"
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
                        "yi": "ר' יצחק הלוי לעבאוויטש מחוסט (זון פון ר' יחיאל מיכל הלוי לעבאוויטש) און לאה (לאקס), די עלטערן פון באבע רחל. לאה איז געווען א טאכטער פון ר' משה לאקס, און אזוי קומט יהודית'ס צד צו ר' ישראל דוב לאקס און צום בוטשאטשער רב.",
                        "en": "R' Yitzchak HaLevi Lebovits of Chust (son of R' Yechiel Michel HaLevi Lebovits) & Leah (Laks), parents of Bubby Rachel. Leah was a daughter of R' Moshe Laks, connecting Yides's side to R' Yisrael Dov Laks and the Buczacz Rav."
                      }
                    }
                  }
                ]
              },
              {
                "tracks": [
                  [
                    {
                      "node": {
                        "key": "e_km",
                        "name": {
                          "yi": "ר' קלונימוס מאיר ז\"ל און רבקה (פריעדמאן) אייזדארפער ע\"ה",
                          "en": "R' Kalonymus Meir z\"l & Rivka (Friedman) Eisdorfer a\"h"
                        },
                        "tag": {
                          "yi": "יולניצא",
                          "en": "Yulnitza"
                        },
                        "detail": {
                          "role": {
                            "yi": "עלטערן פון ר' אברהם פנחס אייזדארפער הי\"ד",
                            "en": "Parents of R' Avraham Pinchas Eisdorfer הי\"ד"
                          },
                          "town": {
                            "yi": "יולניצא, קארפאטן",
                            "en": "Yulnitza, Carpathian Ruthenia"
                          },
                          "story": {
                            "yi": "הרה\"ח ר' קלונימוס מאיר אייזדארפער ז\"ל מיולניצא און זיין ווייב רבקה (פריעדמאן) ע\"ה, עלטערן פון ר' אברהם פנחס אייזדארפער הי\"ד, פארשריבן אויף עמוד 1 פונעם זכרון-בוך.",
                            "en": "R' Kalonymus Meir Eisdorfer z\"l of Yulnitza and his wife Rivka (Friedman) a\"h, parents of R' Avraham Pinchas Eisdorfer הי\"ד, recorded on page 1 of the memorial book."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "e_et",
                        "name": {
                          "yi": "ר' אליהו צבי אייזדארפער ז\"ל",
                          "en": "R' Eliyahu Tzvi Eisdorfer z\"l"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' קלונימוס מאיר אייזדארפער ז\"ל",
                            "en": "Father of R' Kalonymus Meir Eisdorfer z\"l"
                          },
                          "story": {
                            "yi": "הרה\"ח ר' אליהו צבי אייזדארפער ז\"ל, טאטע פון ר' קלונימוס מאיר אייזדארפער מיולניצא, פארשריבן אויף עמוד 1 פונעם זכרון-בוך.",
                            "en": "R' Eliyahu Tzvi Eisdorfer z\"l, father of R' Kalonymus Meir Eisdorfer of Yulnitza, recorded on page 1 of the memorial book."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "e_na",
                        "name": {
                          "yi": "ר' נתן אברהם אייזדארפער ז\"ל",
                          "en": "R' Nosson Avraham Eisdorfer z\"l"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' אליהו צבי אייזדארפער ז\"ל",
                            "en": "Father of R' Eliyahu Tzvi Eisdorfer z\"l"
                          },
                          "story": {
                            "yi": "הרה\"ח ר' נתן אברהם אייזדארפער ז\"ל, דער עלטסטער פארשריבענער אייזדארפער דור אויף עמוד 1 פונעם זכרון-בוך.",
                            "en": "R' Nosson Avraham Eisdorfer z\"l, the earliest recorded Eisdorfer paternal generation on page 1 of the memorial book."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "e_ros",
                        "name": {
                          "yi": "ר' ישעיה מנחם מענדל ראזענבוים ז\"ל און דרעזיל (פריעדמאן) ע\"ה",
                          "en": "R' Yeshaya Menachem Mendel & Drezil (Friedman) Rosenbaum"
                        },
                        "tag": {
                          "yi": "אילניצע · דאמאץ",
                          "en": "Iloncza · Damack"
                        },
                        "detail": {
                          "role": {
                            "yi": "עלטערן פון שבע (ראזענבוים) אייזדארפער הי\"ד",
                            "en": "Parents of Sheva (Rosenbaum) Eisdorfer הי\"ד"
                          },
                          "town": {
                            "yi": "אילניצע און דאמאץ",
                            "en": "Iloncza (Ilnice) & Damack"
                          },
                          "story": {
                            "yi": "ר' ישעיה מנחם מענדל ראזענבוים ז\"ל איז געבוירן געווארן ארום 1847, א זון פון ר' שמואל און הני ליבא ראזענבוים, און איז נפטר געווארן ו' אייר תרפ\"ד (10 מאי 1924) אין אילניצע. זיין ווייב דרעזיל (פריעדמאן) ע\"ה איז געבוירן געווארן ארום 1850, א טאכטער פון ר' אברהם אליהו און איטא, און זיי האבן געוואוינט אין אילניצע. דרעזיל איז נפטר געווארן ה' אדר א' תרפ\"ז (7 פעברואר 1927) אין דאמאץ, ווען זי איז געקומען באזוכן איר טאכטער לאה רחל ווייס. אין דאמאץ האבן געוואוינט נאר צוויי אידישע משפחות און עס איז נישט געווען קיין אידישער בית החיים, האט מען איר באערדיגט אינדרויסן פון דעם פארקאן פונעם בית החיים. איבער זעכציג יאר שפעטער, אין 1989, האבן איר אייניקל שרה (אייזדארפער) לאנדא און איר מאן אברהם צבי לאנדא פון ניו יארק געפונען די מצבה און איר צוריק אויפגעשטעלט אזוי ווי זי שטייט היינט. דאס איז די איינציגסטע אידישע מצבה אין דעם גאנצן דארף.",
                            "en": "R' Yeshaya Menachem Mendel Rosenbaum z\"l was born about 1847, a son of R' Shmuel and Hani Lieba Rosenbaum, and passed away on 6 Iyar 5684 (May 10, 1924) in Iloncza. His wife Drezil (Friedman) a\"h was born about 1850, a daughter of R' Avraham Eliyahu and Yitta, and they lived in Iloncza. Drezil passed away on 5 Adar I 5687 (February 7, 1927) in Damack, while she was visiting her daughter Leah Rachel Weiss. Only two Jewish families lived in Damack and there was no Jewish cemetery, so she was buried outside the fence of the cemetery. Over sixty years later, in 1989, her granddaughter Sarah (Eisdorfer) Landau and her husband Avraham Tzvi Landau of New York found the matzeiva and rebuilt it the way it stands today. It is the only Jewish gravestone in the entire village."
                          }
                        }
                      }
                    }
                  ],
                  [
                    {
                      "node": {
                        "key": "e5",
                        "name": {
                          "yi": "ר' משה לאקס ז\"ל",
                          "en": "R' Moshe Laks z\"l"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון לאה לעבאוויטש",
                            "en": "Father of Leah Lebovits"
                          },
                          "story": {
                            "yi": "דאס זכרון-בוך שרייבט אז ער איז געווען מגזע הגה\"ק בעל נודע ביהודה.",
                            "en": "The memorial book notes he descended from the Noda BiYehuda."
                          }
                        }
                      }
                    }
                  ]
                ],
                "beside": true
              },
              {
                "node": {
                  "key": "e6",
                  "person": "yisrael-dov-laks",
                  "name": {
                    "yi": "ר' ישראל דוב לאקס ז\"ל",
                    "en": "R' Yisrael Dov Laks z\"l"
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
                    "yi": "★ ר' אברהם דוד וואהרמאן",
                    "en": "★ R' Avraham David Wahrmann"
                  },
                  "detail": {
                    "role": {
                      "yi": "זון פון ר' ישראל ליב · איידעם ביי ר' יעקב יצחק מפאלטישאן",
                      "en": "Son of R' Yisrael Leib & son-in-law of R' Yaakov Yitzchak of Falticeni"
                    },
                    "story": {
                      "yi": "ר' אברהם דוד ז\"ל, זון פון ר' ישראל ליב וואהרמאן (זון פונעם בוטשאטשער רב) און טאטע פון ר' ישראל דוב לאקס. ער איז אויך געווען אן איידעם ביי ר' יעקב יצחק מפאלטישאן (זון פון ר' יוסף יהושע בן הבוטשאטשער רב), וואס פארבינדט די משפחה צו פרעמישלאן און וואלאטשיסק.",
                      "en": "R' Avraham David z\"l, son of R' Yisrael Leib Wahrmann (son of the Buczacz Rav) and father of R' Yisrael Dov Laks. He was also son-in-law of R' Yaakov Yitzchak of Falticeni (son of R' Yosef Yehoshua ben Buczacz Rav), linking the family to the Premishlan and Volochysk dynasties."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "e6c",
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
                      "yi": "ר' ישראל ליב וואהרמאן זצ\"ל, זון פונעם הייליגן בוטשאטשער רב (ר' אברהם דוד מבוטשאטש זי\"ע) און טאטע פון ר' אברהם דוד וואהרמאן.",
                      "en": "R' Yisrael Leib Wahrmann zt\"l, son of the Buczacz Rav (R' Avraham David of Buczacz zt\"l) and father of R' Avraham David Wahrmann."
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
                    "yi": "★ ר' אברהם יודא ז\"ל און רחל (טעללער) וועבער ע\"ה",
                    "en": "★ R' Avraham Yuda z\"l & Ruchel (Teller) Weber a\"h"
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
                      "yi": "ר' ישראל ז\"ל און גענענדל וועבער הי\"ד",
                      "en": "R' Yisrael z\"l & Genendel Weber הי\"ד"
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
                        "yi": "ר' ישראל וועבער ז\"ל, מראשי הקהילה אין בעקעס-טשאבע, און זיין ווייב גענענדל הי\"ד (טאכטער פון ר' אשר זאבעל ז\"ל). זייער זון ר' אברהם יודא וועבער איז געבוירן געווארן אין בעקעס-טשאבע, אונגארן. גענענדל אלטמאן ע\"ה, זייער אייניקל, און גענענדל פישביין, זייער אור-אייניקל, טראגן גענענדל'ס נאמען.",
                        "en": "R' Yisrael Weber z\"l, communal leader of Bekescsaba, and his wife Genendel הי\"ד (daughter of R' Asher Zabel z\"l). Their son R' Avraham Yuda Weber was born in Bekescsaba, Hungary. Genendel Altman a\"h, their granddaughter, and Genendel Fishbein, their great-granddaughter, carry Genendel's name."
                      }
                    }
                  },
                  {
                    "key": "w_ymt",
                    "name": {
                      "yi": "ר' יחזקאל משולם טעללער און יכט (מאן) הי\"ד",
                      "en": "R' Yechezkel Meshulam Teller & Yachet (Mann) הי\"ד"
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
                        "yi": "ר' יחזקאל משולם טעללער מנירעדהאזע, דער שווער פון ר' אברהם יודא וועבער, איז געבוירן געווארן אין 1899 אין נאדיקאלא און איז אומגעקומען כ\"ג אייר תש\"ד (16 מאי 1944) אין אוישוויץ. זיין ווייב יכט (מאן) הי\"ד איז געבוירן געווארן דעם 24טן אקטאבער 1898 אין געבע (נאדיקאלא), אונגארן, און איז אומגעקומען ג' סיון תש\"ד (25 מאי 1944) אין אוישוויץ. באבע יכט אייזדארפער הייסט נאך איר. יכט און ר' יחזקאל משולם זענען געווען ערשטע קוזינען. וויבאלד זיי זענען אומגעקומען אין אוישוויץ, האבן זיי נישט קיין מצבה.",
                        "en": "R' Yechezkel Meshulam Teller of Nyiregyhaza, father-in-law of R' Avraham Yuda Weber, was born in 1899 in Nagykallo and was murdered on 23 Iyar 5704 (May 16, 1944) in Auschwitz. His wife Yachet (Mann) הי\"ד was born on October 24, 1898 in Gebe (Nagykallo), Hungary, and was murdered on 3 Sivan 5704 (May 25, 1944) in Auschwitz. Bubby Yachet Eisdorfer is named after her. Yachet and R' Yechezkel Meshulam were first cousins. Since they perished in Auschwitz, they have no matzeiva."
                      }
                    }
                  }
                ]
              },
              {
                "tracks": [
                  [
                    {
                      "node": {
                        "key": "w_yos",
                        "name": {
                          "yi": "ר' יוסף וועבער ז\"ל",
                          "en": "R' Yosef Weber z\"l"
                        },
                        "tag": {
                          "yi": "מאקעווע",
                          "en": "Mako"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' ישראל וועבער ז\"ל",
                            "en": "Father of R' Yisrael Weber z\"l"
                          },
                          "town": {
                            "yi": "מאקעווע, אונגארן",
                            "en": "Mako, Hungary"
                          },
                          "story": {
                            "yi": "ר' יוסף וועבער ז\"ל ממאקעווע, טאטע פון ר' ישראל וועבער. ער איז געווען אן איידעם ביי ר' מרדכי קליין, א נכד פונעם הייליגן רמ\"א (עמוד 1-2 אין זכרון-בוך).",
                            "en": "R' Yosef Weber z\"l of Mako, father of R' Yisrael Weber. He was a son-in-law of R' Mordechai Klein, a descendant of the Rema (Memorial Book pp. 1-2)."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "w_shm",
                        "name": {
                          "yi": "ר' שמואל וועבער ז\"ל",
                          "en": "R' Shmuel Weber z\"l"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' יוסף וועבער ז\"ל",
                            "en": "Father of R' Yosef Weber z\"l"
                          },
                          "story": {
                            "yi": "ר' שמואל וועבער ז\"ל, טאטע פון ר' יוסף וועבער ממאקעווע, פארשריבן אין דעם אייזדארפער זכרון-בוך (עמוד 1-2).",
                            "en": "R' Shmuel Weber z\"l, father of R' Yosef Weber of Mako, recorded in the Eisdorfer memorial book (pp. 1-2)."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "w_eph",
                        "name": {
                          "yi": "ר' אפרים וועבער ז\"ל",
                          "en": "R' Ephraim Weber z\"l"
                        },
                        "tag": {
                          "yi": "גזע הרמ\"א",
                          "en": "Rema line"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' שמואל וועבער ז\"ל",
                            "en": "Father of R' Shmuel Weber z\"l"
                          },
                          "story": {
                            "yi": "ר' אפרים וועבער ז\"ל מגזע רבינו הרמ\"א. דער בעלזער רב (מהר\"א זי\"ע) האט עדות געזאגט אז משפחת וועבער איז א מיוחסת'ע משפחה מצאצאי הרמ\"א (עמוד 1-2 אין זכרון-בוך).",
                            "en": "R' Ephraim Weber z\"l, of the lineage of the Rema. The Belzer Rebbe (Mahara zt\"l) attested that the Weber family descends directly from the Rema (Memorial Book pp. 1-2)."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "w_zab",
                        "name": {
                          "yi": "ר' אשר זאבעל ז\"ל",
                          "en": "R' Asher Zabel z\"l"
                        },
                        "tag": {
                          "yi": "טאטע פון גענענדל וועבער",
                          "en": "Father of Genendel Weber"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון גענענדל וועבער · שווער פון ר' ישראל וועבער ז\"ל",
                            "en": "Father of Genendel Weber · Father-in-law of R' Yisrael Weber z\"l"
                          },
                          "story": {
                            "yi": "ר' אשר זאבעל ז\"ל, טאטע פון גענענדל וועבער און שווער פון ר' ישראל וועבער. ער איז געווען אן איידעם ביי ר' מרדכי אהרן מענצער, זון פון ר' ישכר דוב מענצער אב\"ד יאקא, זון פונעם מקובל ר' יצחק באנהארד מחבר פון 33 ספרים. ר' אשר זאבעל'ס טאטע ר' ישעיה יחיאל זאבעל איז געווען אן איידעם ביי ר' שמואל צילץ (אב\"ד יאקא און ראב\"ד ניקלסבורג), זון פון ר' משה ליב צילץ (ראב\"ד ניקלסבורג), איידעם פון ר' אברהם אבעלעס מסערדאהעלי, ר' אלכסנדר מייזליש, ר' רפאל בעל תוספת שבת, הב\"ח, הרמ\"א, המשאת בנימין והחלקת מחוקק.",
                            "en": "R' Asher Zabel z\"l, father of Genendel Weber and father-in-law of R' Yisrael Weber. He was a son-in-law of R' Mordechai Aharon Mentzer, son of R' Yissachar Dov Mentzer (ABD Jelka), son of the Kabbalist R' Yitzchak Banhard (author of 33 seforim). His father R' Yeshaya Yechiel Zabel was a son-in-law of R' Shmuel Tziltz (ABD Jelka and Ra'avad of Nikolsburg), son of R' Moshe Leib Tziltz (Ra'avad of Nikolsburg), connecting to R' Avraham Abeles of Szerdahely, R' Alexander Meisels, and R' Refael Baal Tosafos Shabbos (descendant of the Bach, Rema, Mas'as Binyamin and Chelkas Mechokek)."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "w_man1",
                        "name": {
                          "yi": "ר' מנחם צבי הלוי מאן און רבקה (גוטמאן) הי\"ד",
                          "en": "R' Menachem Tzvi HaLevi Mann & Rivka (Guttman) הי\"ד"
                        },
                        "tag": {
                          "yi": "ראצפערט",
                          "en": "Ujfeherto"
                        },
                        "detail": {
                          "role": {
                            "yi": "עלטערן פון יכט (מאן) טעללער הי\"ד",
                            "en": "Parents of Yachet (Mann) Teller הי\"ד"
                          },
                          "town": {
                            "yi": "ראצפערט, קארלאט און נאדיקאלא",
                            "en": "Ujfeherto, Korlat & Nagykallo"
                          },
                          "dates": {
                            "yi": "ר' מנחם צבי הלוי מאן: אומגעקומען כ\"ג אייר תש\"ד (16 מאי 1944) · רבקה (גוטמאן): אומגעקומען כ\"ג אייר תש\"ד (16 מאי 1944), אין אוישוויץ",
                            "en": "R' Menachem Tzvi HaLevi Mann: murdered 23 Iyar 5704 (May 16, 1944) · Rivka (Guttman): murdered 23 Iyar 5704 (May 16, 1944), in Auschwitz"
                          },
                          "yahrzeit": {
                            "yi": "כ\"ג אייר",
                            "en": "23 Iyar"
                          },
                          "story": {
                            "yi": "ר' מנחם צבי הלוי מאן הי\"ד איז געבוירן געווארן ארום 1868 אין קארלאט און איז געווען דער שוחט אין ראצפערט (Ujfeherto). ער איז געווען א זון פון ר' אברהם (אבריש) מאן און אסתר רבקה (שווארץ), און אן אייניקל פון ר' יעקב דוב בער און מלכה מאן. זיין ווייב רבקה (גוטמאן) הי\"ד איז געבוירן געווארן אין 1875 אין מונקאטש, א טאכטער פון ר' משה דוד גוטמאן און גאלדא (האלפערט), און זיי האבן חתונה געהאט דעם 24טן יאנואר 1893 אין נירעדהאזע. ביידע זענען אומגעקומען כ\"ג אייר תש\"ד (16 מאי 1944) אין אוישוויץ. זייער טאכטער יכט (מאן) הי\"ד האט חתונה געהאט מיט איר ערשטן קוזין ר' יחזקאל משולם טעללער, א זון פון איר טאנטע רחל ראזא (מאן).",
                            "en": "R' Menachem Tzvi HaLevi Mann הי\"ד was born about 1868 in Korlat and was the shochet of Ujfeherto (Ratzfert). He was a son of R' Avraham (Abrish) Mann and Esther Rivka (Schwartz), and a grandson of R' Yaakov Dov Ber & Malka Mann. His wife Rivka (Guttman) הי\"ד was born in 1875 in Munkacs, a daughter of R' Moshe David Guttman and Golda (Halpert), and they married on January 24, 1893 in Nyiregyhaza. Both were murdered on 23 Iyar 5704 (May 16, 1944) in Auschwitz. Their daughter Yachet (Mann) הי\"ד married her first cousin R' Yechezkel Meshulam Teller, a son of her aunt Rachel Rosa (Mann)."
                          },
                          "siblingsTitle": {
                            "yi": "געשוויסטער פון ר' מנחם צבי הלוי מאן",
                            "en": "Siblings of R' Menachem Tzvi HaLevi Mann"
                          },
                          "siblings": [
                            {
                              "yi": "רחל ראזא (מאן) טעללער (1864-1903), די מאמע פון ר' יחזקאל משולם טעללער",
                              "en": "Rachel Rosa (Mann) Teller (1864-1903), mother of R' Yechezkel Meshulam Teller",
                              "open": "w_tel_yd"
                            },
                            {
                              "yi": "לאה לינא (פאללאק) (געבוירן 1866 אין קארלאט, נפטר ד' ניסן תרע\"ז, 1917, אין ירושלים, באערדיגט אויפן הר הזיתים)",
                              "en": "Lea Lina (Pollak) (born 1866 in Korlat, passed away 4 Nissan 5677, 1917, in Jerusalem, buried on Har Hazeisim)"
                            }
                          ]
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "w_man2",
                        "name": {
                          "yi": "ר' יעקב דוב און מלכה מאן",
                          "en": "R' Yaakov Dov & Malka Mann"
                        },
                        "tag": {
                          "yi": "באלאדאגקאוואראליא",
                          "en": "Boldogkovaralja"
                        },
                        "detail": {
                          "role": {
                            "yi": "זיידע און באבע פון ר' מנחם צבי הלוי מאן",
                            "en": "Grandparents of R' Menachem Tzvi HaLevi Mann"
                          },
                          "town": {
                            "yi": "פעלשעגאדי, אלפאר און באלאדאגקאוואראליא",
                            "en": "Felsogagy, Alpar & Boldogkovaralja"
                          },
                          "dates": {
                            "yi": "ר' יעקב דוב בער: נפטר ב' דחוה\"מ סוכות תרנ\"ח (י\"ח תשרי) · מלכה: נפטר כ\"ד כסלו תרנ\"ד (3 דעצעמבער 1893)",
                            "en": "R' Yaakov Dov Ber: passed away 2nd day of Chol HaMoed Sukkos 5658 (18 Tishrei) · Malka: passed away 24 Kislev 5654 (December 3, 1893)"
                          },
                          "story": {
                            "yi": "ר' יעקב דוב בער מאן איז געבוירן געווארן ארום 1814 אין פעלשעגאדי, א זון פון ר' עקיבא מאן הלוי, און איז נפטר געווארן אין באלאדאגקאוואראליא. אויף זיין מצבה שטייט \"מו\"ה יעקב דוב מאנן ז\"ל הלוי, בן מו\"ה עקיבא סג\"ל זצ\"ל\", און אז ער איז נפטר געווארן ביום ב' דחוה\"מ סוכות תרנ\"ח. זיין ווייב מלכה מאלי (שווארץ) איז געבוירן געווארן ארום 1815 אין אלפאר און איז נפטר געווארן כ\"ד כסלו תרנ\"ד (3 דעצעמבער 1893) אין באלאדאגקאוואראליא. אויף איר מצבה שטייט \"מרת מלכה בת מו\"ה אברהם הלוי ז\"ל\", דאס הייסט אז איר טאטע איז געווען ר' אברהם הלוי. זייער זון ר' אברהם (אבריש) מאן (געבוירן ארום 1838 אין אלפאר, נפטר י\"א אדר א' תרפ\"א, 19 פעברואר 1921, אין נאדיקאלא) און זיין ווייב אסתר רבקה (שווארץ) (געבוירן ארום 1839 אין קארלאט, נפטר י\"ז אלול תרנ\"ז, 14 סעפטעמבער 1897, אין נאדיקאלא) זענען געווען די עלטערן פון ר' מנחם צבי הלוי מאן הי\"ד און פון רחל ראזא (מאן) טעללער. ר' אברהם האט געהאט א ברודער, ר' חיים מאן, וואס האט געוואוינט אין פרעשאוו און איז נפטר געווארן אין 1907.",
                            "en": "R' Yaakov Dov Ber Mann was born about 1814 in Felsogagy, a son of R' Akiva Mann HaLevi, and passed away in Boldogkovaralja. His matzeiva reads \"מו\"ה יעקב דוב מאנן ז\"ל הלוי, בן מו\"ה עקיבא סג\"ל זצ\"ל\", and says he passed away on the second day of Chol HaMoed Sukkos 5658. His wife Malka Mali (Schwartz) was born about 1815 in Alpar and passed away on 24 Kislev 5654 (December 3, 1893) in Boldogkovaralja. Her matzeiva reads \"מרת מלכה בת מו\"ה אברהם הלוי ז\"ל\", so her father was R' Avraham HaLevi. Their son R' Avraham (Abrish) Mann (born about 1838 in Alpar, niftar 11 Adar I 5681, February 19, 1921, in Nagykallo) and his wife Esther Rivka (Schwartz) (born about 1839 in Korlat, niftar 17 Elul 5657, September 14, 1897, in Nagykallo) were the parents of R' Menachem Tzvi HaLevi Mann הי\"ד and of Rachel Rosa (Mann) Teller. R' Avraham had a brother, R' Chaim Mann, who lived in Presov and passed away in 1907."
                          }
                        }
                      }
                    }
                  ],
                  [
                    {
                      "node": {
                        "key": "w_tel_yd",
                        "name": {
                          "yi": "ר' יודא דוב און רחל ראזא (מאן) טעללער",
                          "en": "R' Yuda Dov & Rachel Rosa (Mann) Teller"
                        },
                        "tag": {
                          "yi": "נירמאדע · איהעל",
                          "en": "Nyirmada · Ujhely"
                        },
                        "detail": {
                          "role": {
                            "yi": "עלטערן פון ר' יחזקאל משולם טעללער הי\"ד",
                            "en": "Parents of R' Yechezkel Meshulam Teller הי\"ד"
                          },
                          "town": {
                            "yi": "נירמאדע, נאדיקאלא און איהעל",
                            "en": "Nyirmada, Nagykallo & Ujhely"
                          },
                          "story": {
                            "yi": "ר' יודא דוב טעללער (געבוירן ארום 1861 אין נירמאדע, נפטר כ\"ד אייר תרפ\"ו, 8 מאי 1926, אין איהעל) און זיין ווייב רחל ראזא (מאן) (געבוירן 1864 אין קארלאט, נפטר י\"א אלול תרס\"ג, 3 סעפטעמבער 1903, אין נאדיקאלא). רחל ראזא איז געווען א שוועסטער פון ר' מנחם צבי הלוי מאן הי\"ד, אזוי אז יכט (מאן) און ר' יחזקאל משולם זענען געווען ערשטע קוזינען.",
                            "en": "R' Yuda Dov Teller (born about 1861 in Nyirmada, niftar 24 Iyar 5686, May 8, 1926, in Ujhely) and his wife Rachel Rosa (Mann) (born 1864 in Korlat, niftar 11 Elul 5663, September 3, 1903, in Nagykallo). Rachel Rosa was a sister of R' Menachem Tzvi HaLevi Mann הי\"ד, so Yachet (Mann) and R' Yechezkel Meshulam were first cousins."
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "w_tel_ya",
                        "name": {
                          "yi": "ר' יצחק אהרן טעללער",
                          "en": "R' Yitzchak Aharon Teller"
                        },
                        "tag": {
                          "yi": "טעללער",
                          "en": "Teller"
                        },
                        "detail": {
                          "role": {
                            "yi": "טאטע פון ר' יודא דוב טעללער · זון פונעם נירמאדער רב",
                            "en": "Father of R' Yuda Dov Teller · son of the Nyirmada Rav"
                          },
                          "town": {
                            "yi": "נירמאדע",
                            "en": "Nyirmada"
                          },
                          "story": {
                            "yi": "",
                            "en": ""
                          }
                        }
                      }
                    },
                    {
                      "node": {
                        "key": "w_tel2",
                        "tzadik": true,
                        "name": {
                          "yi": "★ ר' יחזקאל משולם טעללער זצ\"ל, אב\"ד נירמאדע",
                          "en": "★ R' Yechezkel Meshulam Teller zt\"l, Av Beis Din of Nyirmada"
                        },
                        "tag": {
                          "yi": "נירמאדער רב",
                          "en": "Nyirmada Rav"
                        },
                        "detail": {
                          "role": {
                            "yi": "אב\"ד נירמאדע · זון פון ר' אליהו טעללער זצ\"ל · איידעם ביי ר' פנחס סאמאטארער",
                            "en": "Av Beis Din of Nyirmada · son of R' Eliyahu Teller zt\"l · son-in-law of R' Pinchas Samatarer"
                          },
                          "town": {
                            "yi": "נירמאדע, אונגארן",
                            "en": "Nyirmada, Hungary"
                          },
                          "story": {
                            "yi": "הגה\"צ ר' יחזקאל משולם טעללער זצ\"ל, אב\"ד נירמאדע, איז געווען א זון פון ר' אליהו טעללער זצ\"ל פון קאמרן, אזוי ווי עס שטייט אויף זיין מצבה אין נירמאדע: \"מוהר\"ר יחזקאל משולם זצ\"ל בן הרב הגה\"צ ר' אליהו טעללער זצ\"ל מק\"ק קאמארן\", און \"אב\"ד פה ק\"ק ניר מאדא והגלילות\".",
                            "en": "R' Yechezkel Meshulam Teller zt\"l, Av Beis Din of Nyirmada, was a son of R' Eliyahu Teller zt\"l of Komarom, as his matzeiva in Nyirmada says: \"מוהר\"ר יחזקאל משולם זצ\"ל בן הרב הגה\"צ ר' אליהו טעללער זצ\"ל מק\"ק קאמארן\", and \"אב\"ד פה ק\"ק ניר מאדא והגלילות\"."
                          }
                        }
                      }
                    }
                  ]
                ],
                "beside": true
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
                    "dates": {
                      "yi": "נפטר כ' ניסן תרנ\"ג (6 אפריל 1893) · שם אמו שרה",
                      "en": "Passed away 20 Nissan 5653 (April 6, 1893) · mother's name Sarah"
                    },
                    "yahrzeit": {
                      "yi": "כ' ניסן",
                      "en": "20 Nissan"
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
                    "yi": "1649-1719 · רא\"ש, ראב\"ן",
                    "en": "1649-1719 · Rosh, Ra'avan"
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
                    "yi": "★ ר' יצחק הכהן כ\"ץ מסטעפאן זצ\"ל",
                    "en": "★ R' Yitzchak HaKohen Katz of Stepan zt\"l"
                  },
                  "tag": {
                    "yi": "שאול וואהל · מהר\"ם פדובה · מהרש\"ל",
                    "en": "Shaul Wahl · Maharam Padua · Maharshal"
                  },
                  "detail": {
                    "role": {
                      "yi": "טאטע פונעם בעל סמיכת חכמים זצ\"ל",
                      "en": "Father of the Baal Semichas Chachamim zt\"l"
                    },
                    "story": {
                      "yi": "הגה\"צ ר' יצחק הכהן כ\"ץ מסטעפאן זצ\"ל, טאטע פונעם בעל סמיכת חכמים. ער איז געווען אן איידעם ביי ר' יהודה וואהל קצנלבויגן בן ר' שאול וואהל מבריסק (מגזע ר' שמואל יהודה, המהר\"ם מפדובה, מהר\"י מינץ און ראבי\"ה), און אויך פארבונדן צו ר' מנחם מענדל מרגליות, ר' משה חריף מלבוב, ר' שלום שכנא מלובלין און מהרש\"ל השני (עמוד 4-6 אין זכרון-בוך).",
                      "en": "R' Yitzchak HaKohen Katz of Stepan zt\"l, father of the Baal Semichas Chachamim. He married into the lines of R' Yehuda Wahl Katzenellenbogen ben R' Shaul Wahl of Brisk (Maharam Padua, Mahari Mintz, Ra'avyah), and also connects to R' Menachem Mendel Margolies, R' Moshe Charif of Lviv, R' Shalom Shachna of Lublin, and Maharshal II (Memorial Book pp. 4-6)."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "w_nk",
                  "tzadik": true,
                  "name": {
                    "yi": "★ ר' נפתלי הכהן כ\"ץ מלובלין זצ\"ל",
                    "en": "★ R' Naftali HaKohen Katz of Lublin zt\"l"
                  },
                  "tag": {
                    "yi": "לובלין",
                    "en": "Lublin"
                  },
                  "detail": {
                    "role": {
                      "yi": "טאטע פון ר' יצחק כ\"ץ מסטעפאן זצ\"ל",
                      "en": "Father of R' Yitzchak Katz of Stepan zt\"l"
                    },
                    "story": {
                      "yi": "הגה\"צ ר' נפתלי הכהן כ\"ץ מלובלין זצ\"ל, טאטע פון ר' יצחק כ\"ץ מסטעפאן און זיידע פונעם בעל סמיכת חכמים, וועלכער הייסט נאך אים (עמוד 4-6 אין זכרון-בוך).",
                      "en": "R' Naftali HaKohen Katz of Lublin zt\"l, father of R' Yitzchak Katz of Stepan and grandfather of the Baal Semichas Chachamim, who was named after him (Memorial Book pp. 4-6)."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "w_yp",
                  "name": {
                    "yi": "ר' יצחק הכהן כ\"ץ מפראג זצ\"ל",
                    "en": "R' Yitzchak HaKohen Katz of Prague zt\"l"
                  },
                  "tag": {
                    "yi": "פראג · איידעם פונעם מהר\"ל",
                    "en": "Prague · Son-in-law of Maharal"
                  },
                  "detail": {
                    "role": {
                      "yi": "טאטע פון ר' נפתלי כ\"ץ מלובלין · איידעם פונעם מהר\"ל מפראג",
                      "en": "Father of R' Naftali Katz of Lublin · Son-in-law of the Maharal of Prague"
                    },
                    "story": {
                      "yi": "הגה\"צ ר' יצחק הכהן כ\"ץ מפראג זצ\"ל, טאטע פון ר' נפתלי כ\"ץ מלובלין און איידעם פונעם מהר\"ל מפראג זי\"ע (עמוד 4-6 אין זכרון-בוך).",
                      "en": "R' Yitzchak HaKohen Katz of Prague zt\"l, father of R' Naftali Katz of Lublin and son-in-law of the Maharal of Prague zt\"l (Memorial Book pp. 4-6)."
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
                      "en": "R' Yehuda Loew ben Bezalel, the Maharal of Prague zt\"l (c. 1520-1609), author of Gur Aryeh, Netzach Yisrael, and Tiferes Yisrael, who served at Prague's Altneuschul. His daughter Vogel married R' Yitzchak Katz of Prague, carrying the lineage back to Rav Hai Gaon and King David."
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
                    "yi": "★ רש\"י, ★ רב האי גאון, ★ הלל הזקן, ★ דוד המלך",
                    "en": "★ Rashi, ★ Rav Hai Gaon, ★ Hillel HaZaken, ★ King David"
                  },
                  "tag": {
                    "yi": "די גאלדענע קייט",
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
        "yi": "יהודית'ס זייט",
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
                    "yi": "ר' משה ז\"ל און ברכה איידל (ליכטמאן) ברייער ע\"ה",
                    "en": "R' Moshe z\"l & Bracha Eidel (Lichtman) Breier a\"h"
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
                      "yi": "ר' ראובן אליעזר ליפמאן ז\"ל און פייגא (נידערמאן) ליכטמאן ע\"ה",
                      "en": "R' Reuven Eliezer Lipman z\"l & Feiga (Niederman) Lichtman a\"h"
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
                        "yi": "פארשריבן אויף ברכה איידל ברייער'ס מצבה אינעם סאטמארן בית החיים אין ניו דזשערזי (#10464): מרת ברכה איידל בת ר' ראובן אליעזר ליפמאן הלוי (נפטרה ט' ניסן תשמ\"ט), אשת ר' משה ברייער. איר מיידל נאמען איז געווען ליכטמאן. לויטן סווערדליק משפחה בוים איז ר' ראובן אליעזר ליפמאן הלוי ליכטמאן געלעבט פון 1869 ביז 1942, און זיין ווייב פייגא (נידערמאן) ליכטמאן ע\"ה איז נפטר געווארן כ\"ה אדר א' תשי\"ז (1957). אויף איר מצבה שטייט: נפטרה כ\"ה אדר א' תשי\"ז. דער אונטערשריפט אינעם ספר זכרון רופט איר \"די באבא פייגא נידערמאן פון סקערניצע\". ר' ראובן אליעזר ליפמאן ליכטמאן איז געווען פון סערעדנע, און פייגא'ס טאטע ר' חיים יוסף נידערמאן פון קעבריל.",
                        "en": "Recorded on Bracha Eidel Breier's matzeiva in the Satmar cemetery in New Jersey (#10464): Bracha Eidel bas R' Reuven Eliezer Lipman HaLevi (d. 9 Nissan 5749 / 1989), wife of R' Moshe Breier. Her maiden name was Lichtman. According to the Sverdlik family tree, R' Reuven Eliezer Lipman HaLevi Lichtman lived from 1869 to 1942, and his wife Feiga (Niederman) Lichtman a\"h passed away on 25 Adar I 5717 (1957). Her matzeiva reads: נפטרה כ\"ה אדר א' תשי\"ז. The memorial booklet caption calls her \"די באבא פייגא נידערמאן פון סקערניצע\", from Skierniewice. R' Reuven Eliezer Lipman Lichtman was from Serednye, and Feiga's father R' Chaim Yosef Niederman was from Kebril."
                      }
                    }
                  }
                ]
              },
              {
                "node": {
                  "key": "b5",
                  "name": {
                    "yi": "ר' חיים יעקב ליכטמאן ז\"ל",
                    "en": "R' Chaim Yaakov Lichtman z\"l"
                  },
                  "tag": {
                    "yi": "תלמיד פונעם ייטב לב",
                    "en": "Talmid of Yetev Lev"
                  },
                  "detail": {
                    "role": {
                      "yi": "טאטע פון ר' ראובן אליעזר ליפמאן ליכטמאן · זיידע פון ברכה איידל ברייער",
                      "en": "Father of R' Reuven Eliezer Lipman Lichtman · Grandfather of Bracha Eidel Breier"
                    },
                    "story": {
                      "yi": "ר' חיים יעקב הלוי ליכטמאן ז\"ל, פארשריבן אויף ברכה איידל ברייער'ס מצבה אינעם סאטמארן בית החיים אין ניו דזשערזי (#10464) אלס איר זיידע און א תלמיד פונעם ייטב לב מסיגוט.",
                      "en": "R' Chaim Yaakov HaLevi Lichtman z\"l, recorded on Bracha Eidel Breier's matzeiva in the Satmar cemetery in New Jersey (#10464) as her grandfather and a talmid of the Yetev Lev of Sighet."
                    }
                  }
                }
              },
              {
                "node": {
                  "key": "b6",
                  "name": {
                    "yi": "ר' ליפמאן מאיהעל ז\"ל",
                    "en": "R' Lipman of Ujhel z\"l"
                  },
                  "tag": {
                    "yi": "תלמיד פונעם ישמח משה און בני יששכר",
                    "en": "Talmid of Yismach Moshe & Bnei Yissaschar"
                  },
                  "detail": {
                    "role": {
                      "yi": "טאטע פון ר' חיים יעקב ליכטמאן · עלטער-זיידע פון ברכה איידל ברייער",
                      "en": "Father of R' Chaim Yaakov Lichtman · Great-grandfather of Bracha Eidel Breier"
                    },
                    "town": {
                      "yi": "איהעל (אונגארן)",
                      "en": "Ujhely (Hungary)"
                    },
                    "story": {
                      "yi": "ר' ליפמאן פון אוהעל ז\"ל, פארשריבן אויף ברכה איידל ברייער'ס מצבה (#10464) אלס איר עלטער-זיידע. ער איז געווען פון די גדולי תלמידי וחסידי פונעם הייליגן ישמח משה (ר' משה טייטלבוים מאיהעל, 1759-1841) און פונעם הייליגן בני יששכר (ר' צבי אלימלך מדינאוו, 1783-1841).",
                      "en": "R' Lipman of Ujhel z\"l, recorded on Bracha Eidel Breier's matzeiva (#10464) as her great-grandfather. He was one of the great talmidim and chassidim of the Yismach Moshe (R' Moshe Teitelbaum of Ujhely, 1759-1841) and the Bnei Yissaschar (R' Tzvi Elimelech of Dinov, 1783-1841)."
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
                    "en": "Chasya Freida Tirtza (Waldman)"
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
                    "yi": "ר' יוסף ז\"ל און ראזא פרומעט רחל (בראון) גרינבוים ע\"ה",
                    "en": "R' Yosef z\"l & Roza Frimet Rachel (Braun) Greenbaum a\"h"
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
                    "yi": "מרדכי (מארצעל) ז\"ל און פערל (פריעדלענדער) גרינבוים ע\"ה",
                    "en": "Mordechai (Marczell) z\"l & Perel (Friedlander) Grünbaum a\"h"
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
  ],
  "COL_COLORS": {
    "hollender": "#8B3A3A",
    "zafir": "#2F5D50",
    "eisdorfer": "#9A6B16",
    "breuer": "#3D5A73"
  }
};
})();
