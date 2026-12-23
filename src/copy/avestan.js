// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Text of the page about Avestan. en: English, fa: Persian.
export default {
  id: "avestan",
  script: "av",
  title: { en: "Avestan", fa: "اوستایی" },
  lead: {
    en: "Avestan is the language of the Avesta, the holy book of the Zoroastrians. People recited it by heart for many centuries. Its script came late, in the Sasanian period (AD 224 to 651), when the spoken language was already dead.",
    fa: "اوستایی زبان اوستا، کتاب مقدس زرتشتیان است. مردم سده‌ها آن را از بر می‌خواندند. خطش دیر ساخته شد، در روزگار ساسانی (۲۲۴ تا ۶۵۱ میلادی)، زمانی که دیگر کسی به این زبان سخن نمی‌گفت.",
  },
  facts: [
    { label: { en: "Direction", fa: "جهت" }, value: { en: "Right to left", fa: "راست به چپ" } },
    { label: { en: "Vowels", fa: "واکه" }, value: { en: "14 or 16, depending on the count", fa: "۱۴ یا ۱۶، بسته به شمارش" } },
    { label: { en: "Consonants", fa: "همخوان" }, value: { en: "37", fa: "۳۷" } },
    { label: { en: "Unicode", fa: "یونیکد" }, value: { en: "U+10B00–U+10B3F (2009)", fa: "U+10B00–U+10B3F (2009)" } },
  ],
  body: [
    { type: 'heading', en: "The story in dates", fa: "تاریخچه در یک نگاه" },
    {
      type: 'timeline',
      rows: [
        { date: { en: "About 1000 BC", fa: "حدود ۱۰۰۰ پ.م." }, en: "A common estimate for the Gathas, the oldest hymns. They were learned by heart, not written.", fa: "تاریخی که معمولاً برای گاهان، کهن‌ترین سرودها، برآورد می‌کنند. آن‌ها را از بر می‌کردند و نمی‌نوشتند." },
        { date: { en: "AD 224–651", fa: "۲۲۴ تا ۶۵۱ م." }, en: "The Sasanian period. The alphabet is made and the Avesta is written down.", fa: "روزگار ساسانی. الفبا ساخته می‌شود و اوستا به نوشته درمی‌آید." },
        { date: { en: "9th–10th century", fa: "سدهٔ ۹ تا ۱۰ م." }, en: "The time of the lost book from which, in Karl Hoffmann's view, all our copies come.", fa: "زمان کتابی گم‌شده که به نظر کارل هوفمان همهٔ نسخه‌های ما از آن آمده‌اند." },
        { date: { en: "1288", fa: "۱۲۸۸" }, en: "The date usually given for the oldest manuscript that survives.", fa: "تاریخی که معمولاً برای کهن‌ترین دستنویس مانده می‌آورند." },
        { date: { en: "1723", fa: "۱۷۲۳" }, en: "A manuscript of the Videvdad reaches the Bodleian Library in Oxford.", fa: "دستنویسی از وندیداد به کتابخانهٔ بادلیان در آکسفورد می‌رسد." },
        { date: { en: "1771", fa: "۱۷۷۱" }, en: "Anquetil-Duperron publishes the first European translation, in Paris.", fa: "آنکتیل دوپرون نخستین ترجمهٔ اروپایی را در پاریس منتشر می‌کند." },
        { date: { en: "1889–1896", fa: "۱۸۸۹ تا ۱۸۹۶" }, en: "Karl Friedrich Geldner's edition appears, based on more than 120 manuscripts.", fa: "ویرایش کارل فریدریش گلدنر بر پایهٔ بیش از ۱۲۰ دستنویس منتشر می‌شود." },
        { date: { en: "2009", fa: "۲۰۰۹" }, en: "The script enters Unicode.", fa: "این خط وارد یونیکد می‌شود." },
      ],
    },
    { type: 'heading', en: "A language much older than its script", fa: "زبانی بسیار کهن‌تر از خطش" },
    {
      type: 'text',
      en: "Avestan is related to Old Persian, but it is not the same language and it did not become the Persian of today. Its closest relative outside Iran is the Sanskrit of the Vedas in India. The Avesta itself has two stages of the language. Old Avestan is found in the Gathas and a few other texts. Young Avestan, in most of the rest, is some centuries later.",
      fa: "اوستایی خویشاوند پارسی باستان است، ولی همان زبان نیست و پارسی امروز هم از آن نیامده است. نزدیک‌ترین خویشاوندش بیرون از ایران، سانسکریت وداها در هند است. در خود اوستا دو دوره از زبان دیده می‌شود. اوستایی کهن در گاهان و چند متن دیگر آمده است. اوستایی نو که در بیشتر بخش‌های دیگر است، چند سده تازه‌تر است.",
    },
    {
      type: 'text',
      en: "Nobody can say exactly where or when it was spoken. The places that can be identified are in the east of the Iranian world, and the list of lands in the Videvdad has none in western Iran. For all that time the words were passed from teacher to pupil by voice alone.",
      fa: "هیچ‌کس نمی‌تواند دقیق بگوید کجا و کِی به آن سخن می‌گفتند. جاهایی که می‌توان شناخت در شرق جهان ایرانی‌اند و در فهرست سرزمین‌های وندیداد هیچ جایی از غرب ایران نیامده است. در همهٔ این مدت، واژه‌ها تنها با صدا از آموزگار به شاگرد می‌رسیدند.",
    },
    { type: 'heading', en: "Written down so that no sound was lost", fa: "نوشته شد تا هیچ صدایی گم نشود" },
    {
      type: 'text',
      en: "A prayer had to be said exactly right, and the Pahlavi script of the time could not show how. It left out short vowels and used one letter for several sounds. So a new alphabet was made with a letter for almost every sound that the priests could hear. In Persian it is called Din Dabireh, \"the script of the religion\".",
      fa: "نیایش باید بی‌خطا خوانده می‌شد و خط پهلوی آن زمان نمی‌توانست این را نشان دهد. واکه‌های کوتاه را نمی‌نوشت و یک حرف را برای چند صدا به کار می‌برد. پس الفبایی تازه ساختند که تقریباً برای هر صدایی که موبدان می‌شنیدند یک حرف داشت. نامش دین‌دبیره است، یعنی «خط دین».",
    },
    {
      type: 'text',
      en: "Its maker did not start from zero. According to Karl Hoffmann in Encyclopaedia Iranica, letters such as <code>a</code>, <code>i</code>, <code>k</code>, <code>t</code>, <code>p</code>, <code>b</code>, <code>m</code> and <code>n</code> came straight from cursive Pahlavi. Others were changed with an added stroke. The letter <code>d</code> was taken from the older Pahlavi hand used in a Christian book of Psalms. Long vowels were made by adding a stroke to the short ones, and <code>ə</code> may have been inspired by a Greek letter. The date is not settled. Hoffmann thinks of the fourth century, about the time of Shapur II. The survey of writing systems in the same encyclopaedia suggests the early seventh.",
      fa: "سازندهٔ آن از صفر آغاز نکرد. به نوشتهٔ کارل هوفمان در دانشنامهٔ ایرانیکا، حرف‌هایی مانند <code>a</code>، <code>i</code>، <code>k</code>، <code>t</code>، <code>p</code>، <code>b</code>، <code>m</code> و <code>n</code> یک‌راست از پهلوی پیوسته گرفته شدند و برخی دیگر با افزودن یک خط تغییر کردند. حرف <code>d</code> از دستخط کهن‌تر پهلوی آمده که در یک کتاب مزامیر مسیحی به کار رفته است. واکه‌های بلند را با افزودن یک خط به واکه‌های کوتاه ساختند و <code>ə</code> شاید از یک حرف یونانی الهام گرفته باشد. تاریخ دقیقش روشن نیست. هوفمان سدهٔ چهارم میلادی، حدود زمان شاپور دوم، را در نظر دارد. مقالهٔ خط‌های ایرانی در همان دانشنامه، آغاز سدهٔ هفتم را محتمل می‌داند.",
    },
    {
      type: 'example',
      signs: "a h u r ō _ m a z d ā̊",
      en: "ahurō mazdā̊: Ahura Mazda, \"the Wise Lord\", as the subject of a sentence.",
      fa: "ahurō mazdā̊: اهورامزدا، «سرور دانا»، در جایگاه نهاد جمله.",
    },
    { type: 'heading', en: "A letter for each sound", fa: "هر صدا یک حرف" },
    {
      type: 'text',
      en: "Short and long vowels have different letters, so far less is lost here than in cuneiform or Pahlavi. The letters stand apart and do not join. A dot marks the end of a word. y and v normally have their own letters only at the start of a word. Inside it they are written <code>ii</code> and <code>uu</code>, as in <code>saošiiaṇt</code>, the word behind the name Sushyant.",
      fa: "واکه‌های کوتاه و بلند حرف‌های جدا دارند، پس بسیار کمتر از میخی و پهلوی چیزی از دست می‌رود. حرف‌ها به هم نمی‌چسبند. پایان واژه با نقطه نشان داده می‌شود. y و v معمولاً تنها در آغاز واژه حرف خودشان را دارند و در میان آن <code>ii</code> و <code>uu</code> نوشته می‌شوند، مانند <code>saošiiaṇt</code> که ریشهٔ نام سوشیانت است.",
    },
    {
      type: 'example',
      signs: "s a o š i i a ṇ t",
      en: "saošiiaṇt: \"one who will bring benefit\", the future saviour in the Avesta.",
      fa: "saošiiaṇt: «سودرسان»، رهانندهٔ آینده در اوستا.",
    },
    { type: 'heading', en: "The alphabet", fa: "الفبا" },
    {
      type: 'text',
      en: "From right to left: 16 vowels, then 37 consonants, and the letter l. The Latin letters are a scholarly transliteration. They tell you which letter is on the page, and how it was said is a separate question.",
      fa: "از راست به چپ: ۱۶ واکه، سپس ۳۷ همخوان، و حرف l. برابرهای لاتین نویسه‌گردانی علمی‌اند. آن‌ها می‌گویند کدام حرف نوشته شده است و چگونگی تلفظ پرسشی جداست.",
    },
    { type: 'chart', chart: 'letters' },
    {
      type: 'text',
      en: "* Avestan had no l. This letter comes from Pazand, which is Middle Persian written in Avestan letters. The tool uses it for modern names such as Leila.",
      fa: "* زبان اوستایی l نداشت. این حرف از پازند آمده، یعنی پارسی میانه‌ای که با حروف اوستایی نوشته می‌شد. ابزار آن را برای نام‌های امروزی مانند لیلا به کار می‌برد.",
    },
    { type: 'heading', en: "What the Avesta contains", fa: "در اوستا چه هست" },
    {
      type: 'text',
      en: "The Avesta is a collection of texts from different times. The Yasna has 72 chapters and is recited in the main ceremony. The Gathas, 17 hymns that tradition gives to Zarathustra himself, stand inside it. The Visperad has 24 sections that are added on festival days. The Videvdad has 22 chapters, many of them about purity. There are 21 Yashts, hymns to beings such as Mithra and Anahita. The Khorda Avesta, \"the little Avesta\", holds prayers for every day.",
      fa: "اوستا مجموعه‌ای از متن‌های زمان‌های گوناگون است. یسنا ۷۲ بخش دارد و در آیین اصلی خوانده می‌شود. گاهان، ۱۷ سرودی که سنت آن‌ها را از خود زرتشت می‌داند، در دل یسناست. ویسپرد ۲۴ بخش دارد که در روزهای جشن افزوده می‌شود. وندیداد ۲۲ بخش دارد که بسیاری از آن‌ها دربارهٔ پاکی است. یشت‌ها ۲۱ سرود برای ایزدانی مانند مهر و آناهیتا هستند. خرده اوستا نیایش‌های هر روز را در بر دارد.",
    },
    {
      type: 'text',
      en: "The Sasanian Avesta was much larger. Pahlavi books say that it had 21 parts, called nasks, and only a fraction of it has survived. The same books tell that Alexander destroyed an older written copy. Historians do not accept this story, because there is no sign that the Avesta had been written down so early.",
      fa: "اوستای ساسانی بسیار بزرگ‌تر بود. کتاب‌های پهلوی می‌گویند ۲۱ بخش به نام نسک داشت و تنها پاره‌ای از آن مانده است. همان کتاب‌ها می‌گویند اسکندر نسخهٔ نوشته‌شدهٔ کهن‌تری را نابود کرد. تاریخ‌نگاران این داستان را نمی‌پذیرند، چون نشانه‌ای نیست که اوستا در آن زمان نوشته شده باشد.",
    },
    {
      type: 'text',
      en: "Three words are often mixed up. Avesta is the text in Avestan. Zand is its translation and commentary in Middle Persian. Pazand is Middle Persian written in the Avestan script, so that it could be read without the difficulties of Pahlavi. Older European books wrongly used \"Zend\" as the name of the language.",
      fa: "سه واژه را بسیار با هم اشتباه می‌گیرند. اوستا متنی است که به زبان اوستایی است. زند ترجمه و تفسیر آن به پارسی میانه است. پازند، پارسی میانه‌ای است که با خط اوستایی نوشته شده تا بی‌دشواری‌های پهلوی خوانده شود. کتاب‌های کهن‌تر اروپایی به‌اشتباه «زند» را نام این زبان می‌دانستند.",
    },
    { type: 'heading', en: "The books that carried it", fa: "کتاب‌هایی که آن را نگه داشتند" },
    {
      type: 'text',
      en: "No Sasanian copy of the Avesta survives. The script is known from manuscripts made in Yazd and Kerman in Iran, and in Gujarat in India. Iranica gives AD 1288 for the earliest of them. Centuries of copying changed some things: letters that were once separate, such as the three kinds of sh, were no longer kept apart by the scribes.",
      fa: "از اوستای ساسانی هیچ نسخه‌ای نمانده است. این خط را از دستنویس‌های یزد و کرمان در ایران و گجرات در هند می‌شناسیم. ایرانیکا تاریخ کهن‌ترینشان را ۱۲۸۸ میلادی می‌داند. سده‌ها رونویسی چیزهایی را هم عوض کرد. برای نمونه، کاتبان دیگر سه گونهٔ «ش» را از هم جدا نمی‌کردند.",
    },
    { type: 'heading', en: "How Europe came to read it", fa: "اروپا چگونه آن را خواند" },
    {
      type: 'text',
      en: "Unlike cuneiform, this script was never forgotten. Zoroastrian priests in Iran and India went on reading it. Abraham Hyacinthe Anquetil-Duperron went to India, studied with Parsi priests in Surat, and came back in 1762 with 180 manuscripts. When his translation was published in 1771, William Jones called it a forgery, and the argument went on for decades.",
      fa: "این خط برخلاف میخی هیچ‌گاه فراموش نشد. موبدان زرتشتی در ایران و هند همچنان آن را می‌خواندند. آبراهام یاسنت آنکتیل دوپرون به هند رفت، در سورت نزد موبدان پارسی درس خواند و در ۱۷۶۲ با ۱۸۰ دستنویس بازگشت. وقتی ترجمه‌اش در ۱۷۷۱ منتشر شد، ویلیام جونز آن را ساختگی خواند و این بحث چند دهه ادامه یافت.",
    },
    {
      type: 'text',
      en: "In 1826 the Danish scholar Rasmus Rask argued that the language was old and genuine, and he corrected the values given to many of the letters. Eugène Burnouf then compared the text with Sanskrit and put the study of Avestan on firm ground. That work also helped to read Old Persian cuneiform.",
      fa: "راسموس راسک، دانشمند دانمارکی، در ۱۸۲۶ نشان داد که این زبان کهن و اصیل است و ارزش بسیاری از حرف‌ها را درست کرد. سپس اوژن بورنوف متن را با سانسکریت سنجید و پژوهش اوستایی را بر پایه‌ای استوار گذاشت. همین کار به خواندن میخی پارسی باستان هم کمک کرد.",
    },
    { type: 'heading', en: "Where a modern name is approximate", fa: "کجا نام امروزی تقریبی می‌شود" },
    {
      type: 'text',
      en: "q takes the letter <code>k</code>, because Avestan had no such sound. Names found in the Avesta are given as stems, the way dictionaries list them. In a real sentence the ending would change with the grammar.",
      fa: "«ق» با حرف <code>k</code> نوشته می‌شود، چون اوستایی چنین صدایی نداشت. نام‌هایی که در اوستا آمده‌اند به شکل ستاک نشان داده می‌شوند، همان‌گونه که در فرهنگ‌ها می‌آید. در جملهٔ واقعی، پایان نام با دستور زبان عوض می‌شد.",
    },
  ],
};
