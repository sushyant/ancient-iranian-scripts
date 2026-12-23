// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Text of the page about Pahlavi. en: English, fa: Persian.
export default {
  id: "pahlavi",
  script: "ph",
  title: { en: "Pahlavi", fa: "پهلوی" },
  lead: {
    en: "Pahlavi is the name most people use for Middle Persian and its writing. It was the language of the Sasanian court, and it stands between Old Persian and the Persian spoken today.",
    fa: "پهلوی نامی است که بیشتر مردم برای پارسی میانه و خط آن به کار می‌برند. این زبان، زبان دربار ساسانی بود و میان پارسی باستان و پارسی امروز جای دارد.",
  },
  facts: [
    { label: { en: "Direction", fa: "جهت" }, value: { en: "Right to left", fa: "راست به چپ" } },
    { label: { en: "Letters", fa: "حرف" }, value: { en: "19", fa: "۱۹" } },
    { label: { en: "Comes from", fa: "ریشه" }, value: { en: "Imperial Aramaic", fa: "آرامی شاهنشاهی" } },
    { label: { en: "Unicode", fa: "یونیکد" }, value: { en: "U+10B60–U+10B7F (2009)", fa: "U+10B60–U+10B7F (2009)" } },
  ],
  body: [
    { type: 'heading', en: "The story in dates", fa: "تاریخچه در یک نگاه" },
    {
      type: 'timeline',
      rows: [
        { date: { en: "3rd–2nd century BC", fa: "سدهٔ ۳ تا ۲ پ.م." }, en: "Local rulers of Pars put their names on coins, in letters that are still Aramaic.", fa: "فرمانروایان محلی پارس نام خود را روی سکه می‌زنند. حرف‌ها هنوز آرامی‌اند." },
        { date: { en: "AD 224", fa: "۲۲۴ م." }, en: "Ardashir I founds the Sasanian empire.", fa: "اردشیر یکم شاهنشاهی ساسانی را بنیاد می‌گذارد." },
        { date: { en: "240–270", fa: "۲۴۰ تا ۲۷۰ م." }, en: "Shapur I has his great inscriptions cut in Middle Persian, Parthian and Greek.", fa: "شاپور یکم سنگ‌نوشته‌های بزرگش را به پارسی میانه، پارتی و یونانی می‌نویسد." },
        { date: { en: "293", fa: "۲۹۳ م." }, en: "King Narseh's text at Paikuli is the last Sasanian inscription with a Parthian version.", fa: "متن نرسه در پایکولی آخرین سنگ‌نوشتهٔ ساسانی است که متن پارتی هم دارد." },
        { date: { en: "7th century", fa: "سدهٔ ۷ م." }, en: "The joined script reaches its final form. The Sasanian empire falls in 651.", fa: "خط پیوسته به شکل پایانی خود می‌رسد. شاهنشاهی ساسانی در ۶۵۱ فرو می‌پاشد." },
        { date: { en: "9th–10th century", fa: "سدهٔ ۹ تا ۱۰ م." }, en: "Zoroastrian priests put together most of the Pahlavi books.", fa: "موبدان زرتشتی بیشتر کتاب‌های پهلوی را گرد می‌آورند." },
        { date: { en: "1020–1021", fa: "۱۰۲۰ تا ۱۰۲۱ م." }, en: "The tower of Radkan in northern Iran still carries Pahlavi beside Arabic.", fa: "برج رادکان در شمال ایران هنوز نوشتهٔ پهلوی را کنار عربی دارد." },
        { date: { en: "1793", fa: "۱۷۹۳" }, en: "Silvestre de Sacy publishes the first reading of the inscriptions.", fa: "سیلوستر دو ساسی نخستین خوانش سنگ‌نوشته‌ها را منتشر می‌کند." },
        { date: { en: "2009", fa: "۲۰۰۹" }, en: "Inscriptional Pahlavi enters Unicode.", fa: "پهلوی کتیبه‌ای وارد یونیکد می‌شود." },
      ],
    },
    { type: 'heading', en: "From Aramaic to Pahlavi", fa: "از آرامی تا پهلوی" },
    {
      type: 'text',
      en: "The Achaemenid kings carved their stones in cuneiform, but their offices wrote in Aramaic, with ink. When the empire fell, the scribes in each region kept these letters and slowly shaped them in their own way. Parthian, Pahlavi, Sogdian and Khwarezmian writing all began like this. In Pars the change can be followed on coins.",
      fa: "شاهان هخامنشی سنگ‌ها را به میخی می‌کندند، ولی دیوان‌هایشان با مرکب و به آرامی می‌نوشتند. وقتی شاهنشاهی فروپاشید، دبیران هر سرزمین این حرف‌ها را نگه داشتند و کم‌کم به شیوهٔ خود درآوردند. خط‌های پارتی، پهلوی، سغدی و خوارزمی همه چنین آغاز شدند. در پارس می‌توان این دگرگونی را روی سکه‌ها دنبال کرد.",
    },
    {
      type: 'text',
      en: "The word Pahlavi comes from the old name of Parthia. In time it was used for the older language of the Zoroastrian books, although that language is Middle Persian and belongs to Pars. Its own speakers called it Parsig, \"Persian\".",
      fa: "واژهٔ پهلوی از نام کهن سرزمین پارت می‌آید. با گذشت زمان آن را برای زبان کهن کتاب‌های زرتشتی به کار بردند، هرچند آن زبان پارسی میانه و از سرزمین پارس است. گویندگانش خود آن را «پارسیگ» می‌نامیدند، یعنی پارسی.",
    },
    { type: 'heading', en: "One name, several scripts", fa: "یک نام و چند خط" },
    {
      type: 'text',
      en: "The rock inscriptions of the Sasanian kings use separate letters that do not join. This is Inscriptional Pahlavi, and it is the script this tool writes. The Zoroastrian books use a later, joined form called Book Pahlavi, in which so many letters look the same that a word must be recognised as a whole. Book Pahlavi is not yet in Unicode, so it cannot be written as standard text.",
      fa: "سنگ‌نوشته‌های شاهان ساسانی با حرف‌های جدا نوشته شده‌اند. این خط پهلوی کتیبه‌ای نام دارد و ابزار همین را می‌نویسد. کتاب‌های زرتشتی با شکلی تازه‌تر و پیوسته نوشته شده‌اند که پهلوی کتابی نام دارد. در آن، حرف‌های بسیاری یک شکل شده‌اند و واژه را باید یک‌جا شناخت. پهلوی کتابی هنوز در یونیکد نیست و نمی‌توان آن را به‌صورت متن استاندارد نوشت.",
    },
    {
      type: 'text',
      en: "Between the two stands Psalter Pahlavi. It is named after a few pages of the Psalms of David in Middle Persian, found near Turfan in the northwest of China. They come from a Christian community and date from somewhere between the sixth and the eighth century. The followers of Mani wrote the same language in a clearer script of their own, taken from Syriac, and their texts tell us a great deal about how the words were really pronounced.",
      fa: "میان این دو، پهلوی زبوری جای دارد. نامش از چند برگ از مزامیر داوود به پارسی میانه آمده که نزدیک تورفان در شمال غربی چین پیدا شد. این برگ‌ها از جامعه‌ای مسیحی‌اند و تاریخشان جایی میان سدهٔ ششم تا هشتم میلادی است. پیروان مانی همین زبان را با خط روشن‌تر خودشان، که از سریانی گرفته بودند، می‌نوشتند و متن‌هایشان دربارهٔ تلفظ واقعی واژه‌ها چیزهای بسیاری به ما می‌آموزد.",
    },
    { type: 'heading', en: "Carved for kings and a high priest", fa: "برای شاهان و یک موبد بزرگ" },
    {
      type: 'text',
      en: "The first great texts are from the third century: Ardashir I and Shapur I at Naqsh-e Rostam and Naqsh-e Rajab, Shapur's arrow shot at Hajjiabad, and the priest Kartir, who had his own career cut into the rock. The same letters are on coins, where the king's name and titles run around his portrait.",
      fa: "نخستین متن‌های بزرگ از سدهٔ سوم میلادی‌اند: اردشیر یکم و شاپور یکم در نقش رستم و نقش رجب، تیراندازی شاپور در حاجی‌آباد، و کرتیر موبد که کارنامهٔ خودش را بر سنگ کند. همین حرف‌ها روی سکه‌ها هم هست و نام و لقب شاه گرد چهره‌اش می‌آید.",
    },
    {
      type: 'example',
      signs: "m l k ʾ n _ m l k ʾ _ ʾ y r ʾ n",
      en: "MLKʾn MLKʾ ʾyrʾn, read šāhān šāh Ērān: \"king of kings of Iran\", a title on Sasanian coins.",
      fa: "MLKʾn MLKʾ ʾyrʾn که šāhān šāh Ērān خوانده می‌شد: «شاهان شاه ایران»، لقبی روی سکه‌های ساسانی.",
    },
    {
      type: 'text',
      en: "The best known long text is Shapur I's, on the building called Kaʿba-ye Zardosht at Naqsh-e Rostam. It gives the same account in Middle Persian, Parthian and Greek, and it tells of his wars with Rome. Kartir left four inscriptions, all of them only in Middle Persian. Later the script was also used by private people, for tombs and for notes about buildings and land.",
      fa: "شناخته‌شده‌ترین متن بلند از شاپور یکم و بر بنای کعبهٔ زرتشت در نقش رستم است. همان گزارش را به پارسی میانه، پارتی و یونانی می‌آورد و از جنگ‌های او با روم می‌گوید. کرتیر چهار سنگ‌نوشته به جا گذاشت که همه تنها به پارسی میانه‌اند. بعدها مردم عادی هم این خط را برای گورها و یادداشت‌هایی دربارهٔ ساختمان و زمین به کار بردند.",
    },
    { type: 'heading', en: "Written in Aramaic, read in Persian", fa: "به آرامی می‌نوشتند، به پارسی می‌خواندند" },
    {
      type: 'text',
      en: "The example above shows the oddest habit of this script. The scribe wrote <code>MLKʾ</code>, the Aramaic word for king, and the reader said shah. Hundreds of common words were written this way. They are called heterograms, or huzwāresh. Names were usually spelled by sound, so this tool does not need heterograms for them.",
      fa: "نمونهٔ بالا عجیب‌ترین عادت این خط را نشان می‌دهد. کاتب <code>MLKʾ</code> می‌نوشت که در آرامی یعنی شاه، و خواننده «شاه» می‌گفت. صدها واژهٔ پرکاربرد چنین نوشته می‌شدند. به آن‌ها هزوارش می‌گویند. نام‌ها را بیشتر با صدایشان می‌نوشتند و برای همین ابزار به هزوارش نیاز ندارد.",
    },
    {
      type: 'text',
      en: "The habit goes back to offices where scribes knew both languages. By Sasanian times most of them no longer knew Aramaic and learned these spellings as fixed pictures of words. The word for son was written <code>BRḤ</code>, for example, and read pus. A glossary called Frahang-i Pahlavig listed such words with their reading, to help those who were learning to write.",
      fa: "این عادت به دیوان‌هایی برمی‌گردد که دبیرانشان هر دو زبان را می‌دانستند. در روزگار ساسانی بیشتر آن‌ها دیگر آرامی نمی‌دانستند و این املاها را مانند تصویر ثابت یک واژه یاد می‌گرفتند. برای نمونه، واژهٔ پسر را <code>BRḤ</code> می‌نوشتند و pus می‌خواندند. واژه‌نامه‌ای به نام فرهنگ پهلوی چنین واژه‌هایی را با خوانششان آورده بود تا به نوآموزان کمک کند.",
    },
    { type: 'heading', en: "The 19 letters", fa: "۱۹ حرف" },
    {
      type: 'text',
      en: "From right to left. w and r had become one shape. h and ṭ appear only in Aramaic word signs, so they are not used in names.",
      fa: "از راست به چپ. w و r یک شکل شده بودند. h و ṭ تنها در هزوارش‌های آرامی می‌آیند و در نام‌ها به کار نمی‌روند.",
    },
    { type: 'chart', chart: 'letters' },
    { type: 'heading', en: "Old spelling, newer sound", fa: "املای کهن، صدای تازه‌تر" },
    {
      type: 'text',
      en: "The short a is not written. Long vowels are shown with <code>ʾ</code>, <code>y</code> and <code>w</code>. The spelling was already old-fashioned when the inscriptions were cut: after a vowel, b, d and g were still written <code>p</code>, <code>t</code> and <code>k</code>, as people had said them generations before. Mehrdad is <code>mtrdʾt</code> in Sasanian texts. Shapur keeps a whole phrase inside it: <code>šḥpwḥry</code>, \"son of the king\".",
      fa: "«اَ»ی کوتاه نوشته نمی‌شود. واکه‌های بلند با <code>ʾ</code>، <code>y</code> و <code>w</code> نشان داده می‌شوند. املا همان زمان هم کهنه بود: b، d و g پس از واکه هنوز <code>p</code>، <code>t</code> و <code>k</code> نوشته می‌شدند، همان‌گونه که نسل‌ها پیش تلفظ می‌شدند. مهرداد در متن‌های ساسانی <code>mtrdʾt</code> است. شاپور یک عبارت کامل را در خود دارد: <code>šḥpwḥry</code>، «پسر شاه».",
    },
    {
      type: 'example',
      signs: "š ḥ p w ḥ r y",
      en: "šḥpwḥry: Shapur.",
      fa: "šḥpwḥry: شاپور.",
    },
    { type: 'heading', en: "After the Sasanians", fa: "پس از ساسانیان" },
    {
      type: 'text',
      en: "The script did not disappear with the empire. For some decades Arab governors struck silver coins of the Sasanian kind, with their own names in Pahlavi letters. Tax offices changed to Arabic around the year 700. In the ninth century Persian began a new life in Arabic letters, and that is the script it still uses.",
      fa: "این خط با شاهنشاهی از میان نرفت. فرمانداران عرب چند دهه سکه‌های سیمین به شیوهٔ ساسانی می‌زدند و نام خودشان را با حروف پهلوی بر آن می‌نوشتند. دیوان‌های مالیات حدود سال ۷۰۰ میلادی به عربی برگشتند. در سدهٔ نهم پارسی با الفبای عربی زندگی تازه‌ای آغاز کرد و هنوز هم با همان نوشته می‌شود.",
    },
    {
      type: 'text',
      en: "Zoroastrian priests kept Pahlavi for their books. The Denkard is a large work on the religion, and its eighth book describes parts of the Avesta that are now lost. The Bundahishn tells how the world was made. The script travelled far as well: a tombstone in Xi'an in China, dated 874, is written in Chinese and Pahlavi.",
      fa: "موبدان زرتشتی پهلوی را برای کتاب‌هایشان نگه داشتند. دینکرد کتابی بزرگ دربارهٔ دین است و کتاب هشتم آن بخش‌هایی از اوستا را شرح می‌دهد که امروز گم شده‌اند. بندهش از آفرینش جهان می‌گوید. این خط به جاهای دور هم رفت: سنگ گوری در شی‌آن چین، با تاریخ ۸۷۴ میلادی، به چینی و پهلوی نوشته شده است.",
    },
    { type: 'heading', en: "How it was read again", fa: "چگونه دوباره خوانده شد" },
    {
      type: 'text',
      en: "In 1765 Carsten Niebuhr copied short Sasanian inscriptions at Naqsh-e Rostam and Naqsh-e Rajab. They had a Greek version beside the Persian one. Antoine-Isaac Silvestre de Sacy began from the Greek and published his reading in Paris in 1793, nine years before the first success with Old Persian cuneiform.",
      fa: "کارستن نیبور در ۱۷۶۵ نوشته‌های کوتاه ساسانی را در نقش رستم و نقش رجب رونویسی کرد. کنار متن پارسی، متن یونانی هم آمده بود. آنتوان ایزاک سیلوستر دو ساسی از متن یونانی آغاز کرد و خوانش خود را در ۱۷۹۳ در پاریس منتشر کرد، نه سال پیش از نخستین کامیابی در خواندن میخی پارسی باستان.",
    },
    { type: 'heading', en: "Where a modern name is approximate", fa: "کجا نام امروزی تقریبی می‌شود" },
    {
      type: 'text',
      en: "f and p share one letter, and so do kh and h. r is mostly written with <code>l</code> in Iranian words, though real spellings vary: on coins, Peroz and Yazdgerd have been read both with <code>r</code> and with <code>l</code>. The tool shows one recorded form in each case.",
      fa: "f و p یک حرف دارند و «خ» و «ه» هم. r در واژه‌های ایرانی بیشتر با <code>l</code> نوشته می‌شود، ولی املاها یکسان نبودند: پیروز و یزدگرد روی سکه‌ها هم با <code>r</code> خوانده شده‌اند و هم با <code>l</code>. ابزار در هر مورد یکی از صورت‌های ثبت‌شده را نشان می‌دهد.",
    },
  ],
};
