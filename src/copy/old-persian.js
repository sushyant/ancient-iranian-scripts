// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Text of the page about Old Persian cuneiform. en: English, fa: Persian.
export default {
  id: "old-persian",
  script: "op",
  title: { en: "Old Persian cuneiform", fa: "میخی پارسی باستان" },
  lead: {
    en: "Old Persian was the language of the Achaemenid kings. Its script was made for royal inscriptions, and nearly everything we have was written between the reign of Darius I, who came to the throne in 522 BC, and Artaxerxes III, who died in 338 BC.",
    fa: "پارسی باستان زبان شاهان هخامنشی بود. خط آن برای سنگ‌نوشته‌های شاهانه ساخته شد. تقریباً همهٔ آنچه در دست داریم از روزگار داریوش یکم، که در ۵۲۲ پیش از میلاد به شاهی رسید، تا اردشیر سوم است که در ۳۳۸ پیش از میلاد درگذشت.",
  },
  facts: [
    { label: { en: "Direction", fa: "جهت" }, value: { en: "Left to right", fa: "چپ به راست" } },
    { label: { en: "Sound signs", fa: "نشانهٔ آوایی" }, value: { en: "36", fa: "۳۶" } },
    { label: { en: "Word signs", fa: "واژه‌نگار" }, value: { en: "8", fa: "۸" } },
    { label: { en: "Unicode", fa: "یونیکد" }, value: { en: "U+103A0–U+103DF (2005)", fa: "U+103A0–U+103DF (2005)" } },
  ],
  body: [
    { type: 'heading', en: "The story in dates", fa: "تاریخچه در یک نگاه" },
    {
      type: 'timeline',
      rows: [
        { date: { en: "522 BC", fa: "۵۲۲ پ.م." }, en: "Darius I takes the throne after killing Gaumata, the man he calls a false king.", fa: "داریوش یکم پس از کشتن گئومات، که او را شاه دروغین می‌نامد، به شاهی می‌رسد." },
        { date: { en: "520–519 BC", fa: "۵۲۰ تا ۵۱۹ پ.م." }, en: "The Bisotun texts are cut into the cliff: first Elamite, then Babylonian, then Old Persian.", fa: "متن‌های بیستون بر صخره کنده می‌شوند: نخست ایلامی، سپس بابلی و پس از آن پارسی باستان." },
        { date: { en: "486–465 BC", fa: "۴۸۶ تا ۴۶۵ پ.م." }, en: "Xerxes is king. Most of the texts we have belong to him and to his father Darius.", fa: "خشایارشا شاه است. بیشتر متن‌هایی که داریم از او و پدرش داریوش است." },
        { date: { en: "338 BC", fa: "۳۳۸ پ.م." }, en: "Artaxerxes III dies. He is the last king known to have used the script.", fa: "اردشیر سوم می‌میرد. او آخرین شاهی است که می‌دانیم این خط را به کار برد." },
        { date: { en: "1778", fa: "۱۷۷۸" }, en: "Carsten Niebuhr publishes the first exact copies, made at Persepolis in 1765.", fa: "کارستن نیبور نخستین رونوشت‌های دقیق را، که در ۱۷۶۵ در تخت جمشید برداشته بود، منتشر می‌کند." },
        { date: { en: "1802", fa: "۱۸۰۲" }, en: "Georg Friedrich Grotefend finds the names of the kings.", fa: "گئورگ فریدریش گروتفند نام شاهان را پیدا می‌کند." },
        { date: { en: "1846–1847", fa: "۱۸۴۶ تا ۱۸۴۷" }, en: "Henry Rawlinson publishes and translates the whole Old Persian text of Bisotun.", fa: "هنری راولینسون همهٔ متن پارسی باستان بیستون را با ترجمه منتشر می‌کند." },
        { date: { en: "2005", fa: "۲۰۰۵" }, en: "The script enters Unicode, so it can be typed on a computer.", fa: "این خط وارد یونیکد می‌شود و می‌توان آن را با رایانه نوشت." },
      ],
    },
    { type: 'heading', en: "A script made for one inscription", fa: "خطی که برای یک سنگ‌نوشته ساخته شد" },
    {
      type: 'text',
      en: "The rock face at Bisotun tells how Darius took power. It carries the same account in Elamite, Babylonian and Old Persian. Michiel de Vaan and Alexander Lubotsky connect the birth of the script directly to this text: Darius wanted his own language beside the two that were already planned. Some scholars think the work began earlier, under Cyrus. No find has settled the question.",
      fa: "سنگ‌نوشتهٔ بیستون می‌گوید داریوش چگونه به قدرت رسید. این گزارش به ایلامی، بابلی و پارسی باستان نوشته شده است. میخیل دِ وان و آلکساندر لوبوتسکی پیدایش خط را مستقیم به همین متن پیوند می‌دهند: داریوش می‌خواست زبان خودش هم کنار آن دو زبان باشد که از پیش در برنامه بودند. برخی پژوهشگران آغاز کار را به زمان کوروش می‌برند. هیچ یافته‌ای این پرسش را پایان نداده است.",
    },
    {
      type: 'example',
      signs: "a-d-m : d-a-r-y-v-u-š : x-š-a-y-θ-i-y",
      en: "adam Dārayavauš xšāyaθiya: \"I am Darius, the king\", the opening of the Bisotun text.",
      fa: "adam Dārayavauš xšāyaθiya: «من داریوشم، شاه»، آغاز متن بیستون.",
    },
    {
      type: 'text',
      en: "The long texts are at Bisotun, Persepolis and Susa, on the tomb of Darius at Naqsh-e Rostam, and on a monument near the Suez Canal. Short ones are found on vases, seals and weights. The shapes borrow the wedge from Mesopotamia, but the signs themselves are new.",
      fa: "متن‌های بلند در بیستون، تخت جمشید، شوش، آرامگاه داریوش در نقش رستم و یادمانی نزدیک آبراههٔ سوئز پیدا شده‌اند. نوشته‌های کوتاه روی گلدان، مهر و وزنه هم هست. شکل میخ از میان‌رودان آمده، ولی خود نشانه‌ها تازه‌اند.",
    },
    { type: 'heading', en: "What Darius said about it", fa: "داریوش دربارهٔ این خط چه گفت" },
    {
      type: 'text',
      en: "Near the end of the Bisotun text, in the part now numbered paragraph 70, the king speaks about the writing itself. As it is usually read, he made a new form of writing by the will of Ahura Mazda. The text was read out to him, and then he sent it to all the lands. The passage is badly damaged, some of its key words are almost lost, and new readings are still being proposed.",
      fa: "نزدیک پایان متن بیستون، در بخشی که امروز بند ۷۰ نامیده می‌شود، شاه از خودِ نوشته سخن می‌گوید. بنا بر خوانش رایج، او به خواست اهورامزدا شکلی تازه از نوشتن ساخت. متن را برای او خواندند و سپس آن را به همهٔ سرزمین‌ها فرستاد. این بخش بسیار آسیب دیده است، برخی واژه‌های کلیدی‌اش تقریباً از میان رفته‌اند و هنوز خوانش‌های تازه‌ای برایش پیشنهاد می‌شود.",
    },
    {
      type: 'text',
      en: "The copies really did travel. A piece of a Babylonian copy was found in Babylon. An Aramaic copy on papyrus, from about 420 BC, comes from the island of Elephantine in the south of Egypt, where a Jewish community lived.",
      fa: "رونوشت‌ها به‌راستی سفر کردند. تکه‌ای از رونوشت بابلی در شهر بابل پیدا شد. رونوشتی به آرامی روی پاپیروس، از حدود ۴۲۰ پیش از میلاد، از جزیرهٔ الفانتین در جنوب مصر به دست آمده که جامعه‌ای یهودی در آن زندگی می‌کرد.",
    },
    {
      type: 'text',
      en: "The inscriptions at Bisotun cover an area 7.8 metres high and 22 metres wide. The Old Persian text stands below the carved figures in five columns. It has 414 lines and about 3,600 words, which makes it by far the longest text in this script.",
      fa: "نوشته‌های بیستون سطحی به بلندی ۷٫۸ متر و پهنای ۲۲ متر را می‌پوشانند. متن پارسی باستان زیر نقش‌ها و در پنج ستون آمده است. ۴۱۴ سطر و حدود ۳۶۰۰ واژه دارد و بلندترین متنی است که به این خط داریم.",
    },
    { type: 'heading', en: "Who wrote with it, and on what", fa: "چه کسانی با آن می‌نوشتند و روی چه" },
    {
      type: 'text',
      en: "This was a royal script, cut by trained scribes. Most texts are on stone, and many repeat the same message in Old Persian, Elamite and Babylonian. There are also gold and silver plates. Two gold tablets from Hamadan carry the names of Ariaramnes and Arsames, ancestors of Darius, but they are believed to have been made later.",
      fa: "این خط شاهانه بود و دبیران آموزش‌دیده آن را می‌نوشتند. بیشتر متن‌ها روی سنگ‌اند و بسیاری از آن‌ها یک پیام را به پارسی باستان، ایلامی و بابلی تکرار می‌کنند. لوح‌های زرین و سیمین هم هست. دو لوح زرین از همدان نام آریارمنه و آرشام، نیاکان داریوش، را دارند، ولی گمان می‌رود که دیرتر ساخته شده باشند.",
    },
    {
      type: 'text',
      en: "Daily records of the empire were kept mainly in Elamite and Aramaic. An archive of 20,000 to 25,000 clay tablets and fragments was found in the fortification wall of Persepolis in 1933. Only one tablet in it is known to be in Old Persian. It was recognised in 2006, and it is an ordinary note about giving out some dry goods.",
      fa: "کارهای روزانهٔ شاهنشاهی بیشتر به ایلامی و آرامی ثبت می‌شد. در ۱۹۳۳ بایگانی‌ای از ۲۰ تا ۲۵ هزار لوح و تکه‌لوح گِلی در باروی تخت جمشید پیدا شد. تنها یکی از آن‌ها به پارسی باستان شناخته شده است. آن را در ۲۰۰۶ شناسایی کردند و یادداشتی ساده دربارهٔ پخش مقداری کالای خشک است.",
    },
    {
      type: 'text',
      en: "After Xerxes the texts become shorter and mostly repeat old formulas. The grammar in them slowly breaks down, which suggests that the spoken language had already changed. After the Achaemenids nobody wrote in this script, and the knowledge of it was lost.",
      fa: "پس از خشایارشا متن‌ها کوتاه‌تر می‌شوند و بیشتر همان عبارت‌های پیشین را تکرار می‌کنند. دستور زبانشان کم‌کم به هم می‌ریزد و این نشان می‌دهد که زبان گفتار دیگر عوض شده بود. پس از هخامنشیان کسی با این خط ننوشت و دانش خواندنش از یاد رفت.",
    },
    { type: 'heading', en: "Three vowels, and consonants with a vowel inside", fa: "سه واکه، و همخوان‌هایی که واکه در خود دارند" },
    {
      type: 'text',
      en: "There are signs for a, i and u. Every other sign is a consonant that already holds a vowel. <code>da</code>, <code>di</code> and <code>du</code> are three different signs. There is no sign for <code>ti</code>, so ti is written <code>t-i</code>. This is why the script is called half syllabic: it is neither an alphabet nor a full syllabary.",
      fa: "برای a، i و u نشانه هست. هر نشانهٔ دیگر همخوانی است که واکه‌ای را در خود دارد. <code>da</code>، <code>di</code> و <code>du</code> سه نشانهٔ جدا هستند. <code>ti</code> نشانه ندارد و <code>t-i</code> نوشته می‌شود. این خط را نیمه‌هجایی می‌نامند، چون نه الفباست و نه هجانگار کامل.",
    },
    {
      type: 'text',
      en: "A final i takes an extra <code>y</code> and a final u an extra <code>v</code>, so Ali becomes <code>a-l-i-y</code>. Before most consonants n and m were left out: the word bandaka, \"servant\", was cut as <code>b-d-k</code>. h was left out before u. A reader who knew the language filled these in without trouble. A modern name written this way loses the same sounds, and you can switch the rule off in the tool.",
      fa: "«ای» در پایان واژه یک <code>y</code> و «او» یک <code>v</code> می‌گیرد؛ علی می‌شود <code>a-l-i-y</code>. n و m پیش از بیشتر همخوان‌ها نوشته نمی‌شدند: واژهٔ bandaka به معنای «بنده» را <code>b-d-k</code> می‌کندند. h هم پیش از u نمی‌آمد. خواننده‌ای که زبان را می‌دانست این‌ها را خودش پر می‌کرد. نام امروزی هم در این خط همان صداها را از دست می‌دهد و می‌توانید این قاعده را در ابزار خاموش کنید.",
    },
    { type: 'heading', en: "How a sign is built", fa: "هر نشانه چگونه ساخته می‌شود" },
    {
      type: 'text',
      en: "Every sign is made of a few parts: a wedge that lies flat, a wedge that stands up, and an angle that looks like an arrowhead. A sound sign has five parts at most, and its wedges never cross each other. Babylonian signs could be far more crowded. This is one reason why Old Persian looks so clean on the stone.",
      fa: "هر نشانه از چند جزء ساخته می‌شود: میخ خوابیده، میخ ایستاده و زاویه‌ای که به سر پیکان می‌ماند. نشانهٔ آوایی دست بالا پنج جزء دارد و میخ‌هایش هیچ‌گاه از روی هم نمی‌گذرند. نشانه‌های بابلی گاهی بسیار شلوغ‌تر بودند. این یکی از دلیل‌هایی است که پارسی باستان روی سنگ چنین پاکیزه دیده می‌شود.",
    },
    { type: 'heading', en: "The 36 sound signs", fa: "۳۶ نشانهٔ آوایی" },
    {
      type: 'text',
      en: "Three separate vowels come first, then 33 consonant signs. Each group of three places shows one consonant: its basic sign, then its signs for i and u. An empty place means there was no separate sign, so the basic sign and a vowel sign were used together.",
      fa: "نخست سه واکهٔ مستقل آمده و سپس ۳۳ نشانهٔ همخوانی. هر دستهٔ سه‌خانه‌ای یک همخوان است: نشانهٔ پایه، و نشانه‌های ویژهٔ آن برای i و u. جای خالی یعنی نشانهٔ جداگانه‌ای نبود و نشانهٔ پایه با یک واکه می‌آمد.",
    },
    { type: 'chart', chart: 'sounds' },
    { type: 'heading', en: "Word signs, numbers and the divider", fa: "واژه‌نگارها، عددها و جداکننده" },
    {
      type: 'text',
      en: "Eight signs stand for whole words: king, god, earth, two forms of country and three forms of Ahura Mazda. Using one was a choice, because the same words were also spelled with sound signs. A slanted wedge stands between words, which was a great help to the people who later had to read the script from nothing.",
      fa: "هشت نشانه برای یک واژهٔ کامل‌اند: شاه، خدا، زمین، دو شکل سرزمین و سه شکل اهورامزدا. به کار بردنشان اختیاری بود، چون همان واژه‌ها را با نشانه‌های آوایی هم می‌نوشتند. میان واژه‌ها یک میخ کج می‌آمد. همین جداکننده بعدها به کسانی که باید خط را از صفر می‌خواندند بسیار کمک کرد.",
    },
    { type: 'chart', chart: 'words' },
    {
      type: 'text',
      en: "Numbers were built by adding. There are signs for 1, 2, 10, 20 and 100, and the larger ones come first.",
      fa: "عددها با جمع کردن ساخته می‌شدند. برای ۱، ۲، ۱۰، ۲۰ و ۱۰۰ نشانه هست و بزرگ‌ترها جلوتر می‌آیند.",
    },
    {
      type: 'example',
      signs: "#103d4-#103d2-#103d1",
      en: "20 + 2 + 1 = 23, the number of lands that Darius counts at Bisotun.",
      fa: "۲۰ + ۲ + ۱ = ۲۳، شمار سرزمین‌هایی که داریوش در بیستون برمی‌شمارد.",
    },
    { type: 'heading', en: "How it was read again", fa: "چگونه دوباره خوانده شد" },
    {
      type: 'text',
      en: "For about two thousand years nobody could read these signs. Niebuhr saw that they run from left to right. In 1798 Oluf Tychsen understood that the slanted wedge separates words, and in 1802 Friedrich Münter connected the texts with the Achaemenid kings.",
      fa: "نزدیک دو هزار سال کسی نمی‌توانست این نشانه‌ها را بخواند. نیبور دریافت که از چپ به راست نوشته شده‌اند. اولوف تیکسن در ۱۷۹۸ فهمید که میخ کج واژه‌ها را از هم جدا می‌کند و فریدریش مونتر در ۱۸۰۲ متن‌ها را به شاهان هخامنشی پیوند داد.",
    },
    {
      type: 'text',
      en: "Grotefend, a school teacher in Göttingen, had a simple and clever idea. A king would give his own name, his title and the name of his father. He looked for that pattern in two short texts from Persepolis and found Darius, Xerxes and Hystaspes, who was the father of Darius but not a king. This gave him the values of about ten signs.",
      fa: "گروتفند که در گوتینگن آموزگار بود، فکری ساده و هوشمندانه داشت. هر شاه نام خود، لقب خود و نام پدرش را می‌آورد. او همین الگو را در دو متن کوتاه تخت جمشید جست و داریوش، خشایارشا و ویشتاسپ را یافت. ویشتاسپ پدر داریوش بود، ولی شاه نبود. او از این راه ارزش حدود ده نشانه را به دست آورد.",
    },
    {
      type: 'text',
      en: "Others added the rest. Rasmus Rask found n and m in 1826. Eugène Burnouf and Christian Lassen used their knowledge of Avestan in 1836, and in 1845 Lassen explained that the consonants carry a vowel. Rawlinson copied the text on the cliff at Bisotun, at times hanging from ropes. Jules Oppert read the last sign, l, in 1851. Because the same text stood there in three languages, Old Persian then helped scholars to read Babylonian and Elamite.",
      fa: "دیگران بقیه را کامل کردند. راسموس راسک در ۱۸۲۶ n و m را پیدا کرد. اوژن بورنوف و کریستین لاسن در ۱۸۳۶ از دانش خود دربارهٔ اوستایی کمک گرفتند و لاسن در ۱۸۴۵ نشان داد که همخوان‌ها واکه‌ای در خود دارند. راولینسون متن بیستون را از روی صخره رونویسی کرد و گاهی برای این کار از طناب آویزان می‌شد. ژول اوپر در ۱۸۵۱ آخرین نشانه، یعنی l، را خواند. چون همان متن به سه زبان آمده بود، پارسی باستان سپس به خواندن بابلی و ایلامی هم کمک کرد.",
    },
    { type: 'heading', en: "Where a modern name is approximate", fa: "کجا نام امروزی تقریبی می‌شود" },
    {
      type: 'text',
      en: "The script had no signs for e or o, so they are written with <code>i</code> and <code>u</code>. zh, gh and q take the nearest sign. The l sign is known from only four foreign names. At the end of a word only m, r and š were normally written; the tool writes other final consonants so that your name can still be read.",
      fa: "این خط برای «اِ» و «اُ» نشانه نداشت و این دو با <code>i</code> و <code>u</code> نوشته می‌شوند. «ژ»، «غ» و «ق» نزدیک‌ترین نشانه را می‌گیرند. نشانهٔ l تنها از چهار نام بیگانه شناخته شده است. در پایان واژه معمولاً تنها m، r و š نوشته می‌شد. ابزار همخوان‌های پایانی دیگر را هم می‌نویسد تا نام شما خوانا بماند.",
    },
  ],
};
