// 词卡数据
//   word    — 汉字（必填）
//   pinyin  — 拼音
//   meaning — 俄语释义
//   image   — 图片路径，相对于 lesson.html（可选，没有或加载失败则正面显示汉字）
window.LESSONS = {
  4: {
    title: "Урок 4",
    topic: "Семья, животные, еда и вещи",
    preview: "爸爸 · 妈妈 · 猫 · 狗",
    cards: [
      { word: "爸爸", pinyin: "bà ba",   meaning: "папа",            image: "word/爸爸.jpg" },
      { word: "妈妈", pinyin: "mā ma",   meaning: "мама",            image: "word/妈妈.jpg" },
      { word: "哥哥", pinyin: "gē ge",   meaning: "старший брат",    image: "word/哥哥.jpg" },
      { word: "姐姐", pinyin: "jiě jie", meaning: "старшая сестра",  image: "word/姐姐.jpg" },
      { word: "弟弟", pinyin: "dì di",   meaning: "младший брат",    image: "word/弟弟.jpg" },
      { word: "妹妹", pinyin: "mèi mei", meaning: "младшая сестра",  image: "word/妹妹.jpg" },
      { word: "家",   pinyin: "jiā",     meaning: "дом; семья",      image: "word/家.jpg" },
      { word: "猫",   pinyin: "māo",     meaning: "кот; кошка",      image: "word/猫.jpg" },
      { word: "狗",   pinyin: "gǒu",     meaning: "собака",          image: "word/狗.jpg" },
      { word: "香蕉", pinyin: "xiāng jiāo", meaning: "банан",        image: "word/香蕉.jpg" },
      { word: "冰激凌", pinyin: "bīng jī líng", meaning: "мороженое", image: "word/冰激凌.jpg" },
      { word: "面包", pinyin: "miàn bāo", meaning: "хлеб",           image: "word/面包.jpg" },
      { word: "裙子", pinyin: "qún zi",  meaning: "юбка",            image: "word/裙子.jpg" },
      { word: "汽车", pinyin: "qì chē",  meaning: "машина; автомобиль", image: "word/汽车.jpg" }
    ]
  },
  5: {
    title: "Урок 5",
    topic: "Числа от 1 до 10",
    preview: "一 · 二 · 三 · 四 · 五 · 六 · 七 · 八 · 九 · 十",
    cards: [
      { word: "一", pinyin: "yī",   meaning: "один",   image: "word/一-数字.jpg" },
      { word: "一", pinyin: "yī",   meaning: "один",   image: "word/一-物品.jpg" },
      { word: "二", pinyin: "èr",   meaning: "два",    image: "word/二-数字.jpg" },
      { word: "二", pinyin: "èr",   meaning: "два",    image: "word/二-物品.jpg" },
      { word: "三", pinyin: "sān",  meaning: "три",    image: "word/三-数字.jpg" },
      { word: "三", pinyin: "sān",  meaning: "три",    image: "word/三-物品.jpg" },
      { word: "四", pinyin: "sì",   meaning: "четыре", image: "word/四-数字.jpg" },
      { word: "四", pinyin: "sì",   meaning: "четыре", image: "word/四-物品.jpg" },
      { word: "五", pinyin: "wǔ",   meaning: "пять",   image: "word/五-数字.jpg" },
      { word: "五", pinyin: "wǔ",   meaning: "пять",   image: "word/五-物品.jpg" },
      { word: "六", pinyin: "liù",  meaning: "шесть",  image: "word/六-数字.jpg" },
      { word: "六", pinyin: "liù",  meaning: "шесть",  image: "word/六-物品.jpg" },
      { word: "七", pinyin: "qī",   meaning: "семь",   image: "word/七-数字.jpg" },
      { word: "七", pinyin: "qī",   meaning: "семь",   image: "word/七-物品.jpg" },
      { word: "八", pinyin: "bā",   meaning: "восемь", image: "word/八-数字.jpg" },
      { word: "八", pinyin: "bā",   meaning: "восемь", image: "word/八-物品.jpg" },
      { word: "九", pinyin: "jiǔ",  meaning: "девять", image: "word/九-数字.jpg" },
      { word: "九", pinyin: "jiǔ",  meaning: "девять", image: "word/九-物品.jpg" },
      { word: "十", pinyin: "shí",  meaning: "десять", image: "word/十-数字.jpg" },
      { word: "十", pinyin: "shí",  meaning: "десять", image: "word/十-物品.jpg" }
    ]
  }
};

window.CARDS = window.LESSONS[4].cards;
