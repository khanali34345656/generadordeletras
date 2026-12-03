/**
 * Motor de conversión Unicode para el Generador de Nombres con Estilo.
 * Incluye normalización inteligente de caracteres del español (ñ, tildes y diéresis).
 */

const SPANISH_FALLBACK = {
  'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ü': 'u', 'ñ': 'n',
  'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ü': 'U', 'Ñ': 'N'
};

const NORMAL_UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NORMAL_LOWER = "abcdefghijklmnopqrstuvwxyz";
const NORMAL_DIGITS = "0123456789";

function buildCharMap(upperArr, lowerArr, digitArr) {
  const map = {};
  if (upperArr) {
    const chars = Array.from(upperArr);
    for (let i = 0; i < NORMAL_UPPER.length && i < chars.length; i++) {
      map[NORMAL_UPPER[i]] = chars[i];
    }
  }
  if (lowerArr) {
    const chars = Array.from(lowerArr);
    for (let i = 0; i < NORMAL_LOWER.length && i < chars.length; i++) {
      map[NORMAL_LOWER[i]] = chars[i];
    }
  }
  if (digitArr) {
    const chars = Array.from(digitArr);
    for (let i = 0; i < NORMAL_DIGITS.length && i < chars.length; i++) {
      map[NORMAL_DIGITS[i]] = chars[i];
    }
  }
  return map;
}

function mapText(text, charMap) {
  return Array.from(text).map((ch) => {
    if (charMap[ch]) return charMap[ch];
    const normalized = SPANISH_FALLBACK[ch];
    if (normalized && charMap[normalized]) return charMap[normalized];
    return ch;
  }).join("");
}

function combineEachChar(text, combiningMark) {
  return Array.from(text).map((ch) => (ch === " " ? " " : ch + combiningMark)).join("");
}

function flipText(text) {
  const flipMap = {
    a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ',
    i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd',
    q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x',
    y: 'ʎ', z: 'z',
    A: '∀', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H',
    I: 'I', J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ',
    Q: 'Q', R: 'ᴚ', S: 'S', T: '┴', U: '∩', V: 'Λ', W: 'M', X: 'X',
    Y: '⅄', Z: 'Z',
    '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ',
    '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0'
  };
  return Array.from(text)
    .reverse()
    .map((ch) => {
      const base = SPANISH_FALLBACK[ch] || ch;
      return flipMap[base] || ch;
    })
    .join("");
}

// Mapas Unicode verificados
const MAPS = {
  boldSerif: buildCharMap(
    "𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙",
    "𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳",
    "𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗"
  ),
  italicSerif: buildCharMap(
    "𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍",
    "𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧",
    null
  ),
  boldItalicSerif: buildCharMap(
    "𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁",
    "𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛",
    null
  ),
  script: buildCharMap(
    "𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵",
    "𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏",
    null
  ),
  scriptBold: buildCharMap(
    "𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩",
    "𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃",
    null
  ),
  fraktur: buildCharMap(
    "𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ",
    "𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷",
    null
  ),
  frakturBold: buildCharMap(
    "𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅",
    "𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟",
    null
  ),
  doubleStruck: buildCharMap(
    "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ",
    "𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫",
    "𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡"
  ),
  sansBold: buildCharMap(
    "𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭",
    "𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇",
    "𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵"
  ),
  sansItalic: buildCharMap(
    "𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡",
    "𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻",
    null
  ),
  sansBoldItalic: buildCharMap(
    "𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕",
    "𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯",
    null
  ),
  monospace: buildCharMap(
    "𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉",
    "𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣",
    "𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿"
  ),
  fullwidth: buildCharMap(
    "ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ",
    "ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ",
    "０１２３４５６７８９"
  ),
  smallCaps: buildCharMap(
    "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ",
    "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ",
    null
  ),
  circled: buildCharMap(
    "ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ",
    "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ",
    "⓪①②③④⑤⑥⑦⑧⑨"
  ),
  circledDark: buildCharMap(
    "🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩",
    "🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩",
    "⓿❶❷❸❹❺❻❼❽❾"
  ),
  squared: buildCharMap(
    "🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉",
    "🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉",
    null
  ),
  squaredDark: buildCharMap(
    "🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉",
    "🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉",
    null
  ),
  parenthesized: buildCharMap(
    "🄐🄑🄒🄓🄔🄕🄖🄗🄘🄙🄚🄛🄜🄝🄞🄟🄠🄡🄢🄣🄤🄥🄦🄧🄨🄩",
    "⒜⒝c⒟⒠⒡⒢⒣⒤⒥⒦⒧⒨⒩⒪⒫⒬⒭⒮⒯⒰⒱⒲⒳⒴⒵",
    null
  ),
  superscript: buildCharMap(
    "ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ",
    "ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ",
    "⁰¹²³⁴⁵⁶⁷⁸⁹"
  ),
  cuteAsia: buildCharMap(
    "卂乃匚刀乇下呂卄工丿长乚爪几口尸Q尺丂丁凵リ山乂丫乙",
    "卂乃匚刀乇下呂卄工丿长乚爪几口尸Q尺丂丁凵リ山乂丫乙",
    null
  ),
  greekStyle: buildCharMap(
    "ΛBᄃDΣFGΉIJKᄂMПӨPQЯƧƬЦVЩXYZ",
    "αв¢∂єfgнιנкℓмησρqяѕтυνωχуz",
    null
  ),
  runic: buildCharMap(
    "ᗩᗷᑕᗪEᖴGᕼIᒍKᒪᗰᑎOᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ",
    "ᗩᗷᑕᗪEᖴGᕼIᒍKᒪᗰᑎOᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ",
    null
  )
};

// Marcos decorativos personalizables
const DECORATORS = [
  { id: "none", label: "Sin marco", left: "", right: "" },
  { id: "crown", label: "♛ Corona", left: "♛ ", right: " ♛" },
  { id: "wings", label: "꧁ Alas ꧂", left: "꧁༒ ", right: " ༒꧂" },
  { id: "sparkles", label: "✧ Brillos", left: "✧･ﾟ: *✧･ﾟ ", right: " ･ﾟ✧*:･ﾟ✧" },
  { id: "hearts", label: "♡ Corazones", left: "♡₊˚ ", right: " ˚₊♡" },
  { id: "clan", label: "『 Clan 』", left: "『", right: "』" },
  { id: "swords", label: "⚔️ Espadas", left: "⚔️ ", right: " ⚔️" },
  { id: "stars", label: "★彡 Estrellas", left: "★彡 ", right: " 彡★" },
  { id: "bolt", label: "⚡ Rayo", left: "⚡ ", right: " ⚡" },
  { id: "flower", label: "✿ Flor", left: "✿.｡.:* ", right: " *.:｡.✿" }
];

// Catálogo de más de 40 estilos organizados por categoría
const FONT_STYLES = [
  // Elegantes
  { id: "script-bold", name: "Cursiva Negrita", category: "elegantes", transform: (t) => mapText(t, MAPS.scriptBold) },
  { id: "script", name: "Cursiva Clásica", category: "elegantes", transform: (t) => mapText(t, MAPS.script) },
  { id: "fraktur-bold", name: "Gótica Negrita", category: "elegantes", transform: (t) => mapText(t, MAPS.frakturBold) },
  { id: "fraktur", name: "Gótica Medieval", category: "elegantes", transform: (t) => mapText(t, MAPS.fraktur) },
  { id: "double-struck", name: "Doble Trazo", category: "elegantes", transform: (t) => mapText(t, MAPS.doubleStruck) },
  { id: "serif-bold", name: "Serif Negrita", category: "elegantes", transform: (t) => mapText(t, MAPS.boldSerif) },
  { id: "serif-italic", name: "Serif Itálica", category: "elegantes", transform: (t) => mapText(t, MAPS.italicSerif) },
  { id: "serif-bold-italic", name: "Serif Negrita Itálica", category: "elegantes", transform: (t) => mapText(t, MAPS.boldItalicSerif) },
  { id: "sans-bold", name: "Moderna Negrita", category: "elegantes", transform: (t) => mapText(t, MAPS.sansBold) },
  { id: "sans-bold-italic", name: "Moderna Dinámica", category: "elegantes", transform: (t) => mapText(t, MAPS.sansBoldItalic) },

  // Gamer / Free Fire
  { id: "ff-rey", name: "Free Fire Rey", category: "gamer", transform: (t) => `꧁༒♛${mapText(t, MAPS.frakturBold)}♛༒꧂` },
  { id: "ff-pro", name: "Clan Pro 乡", category: "gamer", transform: (t) => `乡${mapText(t, MAPS.smallCaps)}乡` },
  { id: "ff-legend", name: "Leyenda 亗", category: "gamer", transform: (t) => `亗 ${mapText(t, MAPS.sansBold)} 亗` },
  { id: "ff-katana", name: "Samurái 〆", category: "gamer", transform: (t) => `〆${mapText(t, MAPS.cuteAsia)}〆` },
  { id: "ff-wings", name: "Alas de Fuego", category: "gamer", transform: (t) => `꧁༺${mapText(t, MAPS.boldSerif)}༻꧂` },
  { id: "ff-brackets", name: "Escuadrón 『』", category: "gamer", transform: (t) => `『${mapText(t, MAPS.sansBoldItalic)}』` },
  { id: "ff-bolt", name: "Relámpago Pro", category: "gamer", transform: (t) => `⚡${mapText(t, MAPS.squaredDark)}⚡` },
  { id: "ff-sniper", name: "Francotirador", category: "gamer", transform: (t) => `▄︻デ${mapText(t, MAPS.smallCaps)}══━一` },
  { id: "ff-crown", name: "Corona Imperial", category: "gamer", transform: (t) => `♛ ${mapText(t, MAPS.doubleStruck)} ♛` },
  { id: "ff-toxic", name: "Tóxico Gamer", category: "gamer", transform: (t) => `☠︎ ${mapText(t, MAPS.greekStyle)} ☠︎` },

  // Aesthetic
  { id: "small-caps", name: "Versalitas Aesthetic", category: "aesthetic", transform: (t) => mapText(t, MAPS.smallCaps) },
  { id: "vaporwave", name: "Vaporwave Espaciado", category: "aesthetic", transform: (t) => mapText(t, MAPS.fullwidth) },
  { id: "soft-hearts", name: "Corazones Suaves", category: "aesthetic", transform: (t) => `♡ ${mapText(t, MAPS.script)} ♡` },
  { id: "star-dust", name: "Polvo de Estrellas", category: "aesthetic", transform: (t) => `✧･ﾟ ${mapText(t, MAPS.smallCaps)} ･ﾟ✧` },
  { id: "angel-aura", name: "Aura Celestial", category: "aesthetic", transform: (t) => `˚₊· ͟͟͞͞➳❥ ${mapText(t, MAPS.italicSerif)}` },
  { id: "luna", name: "Luna y Estrellas", category: "aesthetic", transform: (t) => `☾⋆｡𖦹°‧★ ${mapText(t, MAPS.sansItalic)}` },
  { id: "cute-cloud", name: "Nube Minimal", category: "aesthetic", transform: (t) => `☁︎ ${mapText(t, MAPS.smallCaps)} ☁︎` },
  { id: "spaced-minimal", name: "Minimalista Espaciado", category: "aesthetic", transform: (t) => Array.from(mapText(t, MAPS.smallCaps)).join(" ") },
  { id: "butterfly", name: "Mariposa Soft", category: "aesthetic", transform: (t) => `ʚїɞ ${mapText(t, MAPS.scriptBold)} ʚїɞ` },
  { id: "ribbon", name: "Lazo Coquette", category: "aesthetic", transform: (t) => `୨୧ ${mapText(t, MAPS.script)} ୨୧` },

  // Especiales
  { id: "circled", name: "Burbujas Claras", category: "especiales", transform: (t) => mapText(t, MAPS.circled) },
  { id: "circled-dark", name: "Burbujas Oscuras", category: "especiales", transform: (t) => mapText(t, MAPS.circledDark) },
  { id: "squared", name: "Cuadrados Claros", category: "especiales", transform: (t) => mapText(t, MAPS.squared) },
  { id: "squared-dark", name: "Cuadrados Oscuros", category: "especiales", transform: (t) => mapText(t, MAPS.squaredDark) },
  { id: "monospace", name: "Máquina de Escribir", category: "especiales", transform: (t) => mapText(t, MAPS.monospace) },
  { id: "superscript", name: "Mini Superíndice", category: "especiales", transform: (t) => mapText(t, MAPS.superscript) },
  { id: "runic", name: "Estilo Rúnico", category: "especiales", transform: (t) => mapText(t, MAPS.runic) },
  { id: "greek-vibe", name: "Toque Griego", category: "especiales", transform: (t) => mapText(t, MAPS.greekStyle) },
  { id: "asian-vibe", name: "Estilo Oriental", category: "especiales", transform: (t) => mapText(t, MAPS.cuteAsia) },
  { id: "strikethrough", name: "Tachado", category: "especiales", transform: (t) => combineEachChar(t, "\u0336") },
  { id: "underline", name: "Subrayado", category: "especiales", transform: (t) => combineEachChar(t, "\u0332") },
  { id: "slash", name: "Barras Diagonales", category: "especiales", transform: (t) => combineEachChar(t, "\u0338") },
  { id: "upside-down", name: "Texto Invertido", category: "especiales", transform: (t) => flipText(t) }
];

const RANDOM_NAMES = [
  "Sofía", "Valentina", "Mateo", "Ángel", "Lucía", "Sebastián",
  "Camila", "Diego", "Isabella", "Emiliano", "Sombra", "Fénix",
  "Leyenda", "Estrella", "Luna", "Titán", "Valkiria", "Dragón"
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { FONT_STYLES, DECORATORS, RANDOM_NAMES, mapText };
}
