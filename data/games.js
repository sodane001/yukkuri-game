/* =========================================================
   ゆっくり一本釣り — ゲームのデータ
   単発動画(1本で完結する動画)におすすめのゲームを足していきます。足し方は「ゲームの足し方.md」を見てください。
   ========================================================= */

/* ---------- ジャンル ----------
   ジャンルは各ゲームの genres に書いた Steam のタグ(ストアに出ている順)をそのまま使います。
   ジャンルの一覧は、入っているゲームのタグから自動で作られます。 */

/* ---------- 実況向けのタグ(さがす画面の絞り込みに出ます) ---------- */
window.TAGS = [
  "ツッコミどころ多め", "選択肢・分岐あり", "マルチエンド", "考察しがい",
  "びっくり系", "じわじわ怖い", "操作かんたん", "セリフ少なめ",
  "グロ控えめ", "1本で完結", "クリアまで短い", "無料"
];

/* ---------- 遊ぶ時間の区切り ---------- */
window.TIME_BANDS = [
  { id: "t15",  label: "〜15分",      max: 15,  icon: "⚡", note: "ほぼノーカットで1本にできる" },
  { id: "t30",  label: "15〜30分",    max: 30,  icon: "⏱️", note: "少し切るだけで1本にまとまる" },
  { id: "t60",  label: "30分〜1時間", max: 60,  icon: "🕐", note: "見どころをしぼれば1本に" },
  { id: "t120", label: "1〜2時間",    max: 120, icon: "🕑", note: "思いきって編集すれば1本に" },
  { id: "tmax", label: "2時間〜",     max: Infinity, icon: "🌙", note: "長めの1本・総集編向け" }
];


/* =========================================================
   ゲームの一覧
   1つ足すときは、下の「書き方の手本」を GAMES の [ ] の中にコピーして書きかえます。

   書き方の手本:
  {
    id: "yoru-no-kousha",          // 半角英数字とハイフンで、ほかと重ならない名前
    steam: 1234567,                // Steam の番号(画像と Steam ボタンが自動で出る)
    title: "ゲーム名",
    catch: "ひとこと紹介",
    developer: "作った人・会社",
    released: "2025-08-01",
    genres: ["ホラー", "脱出"],    // Steam のタグをストアの順にそのまま
    minutes: 30,                   // クリアまでのおおよその分数
    videoLength: "10〜15分",        // 1本の動画にしたときの長さの目安
    recommend: 5,                  // 単発動画へのおすすめ度 1〜5(ランキングの順番)
    highlight: "いちばんの見せ場",
    price: 0,                      // 円。無料なら 0
    platforms: ["PC"],
    demo: 1234568,                 // 体験版の Steam 番号。なければ false
    japanese: "字幕",              // 日本語: "字幕" / "音声" / false
    earlyAccess: false,            // 早期アクセスなら true
    coop: "",                      // 協力プレイ。例 "最大4人"。なければ ""
    controller: true,              // コントローラー対応なら true
    tags: ["びっくり系", "1本で完結"],
    yukkuri: 5,                    // ゆっくり実況との相性 1〜5
    scores: { tsukkomi: 3, scare: 4, story: 2, ease: 5 },
    points: ["おすすめの理由1", "おすすめの理由2"],
    cautions: [],
    guideline: "要確認",           // "あり" / "なし" / "要確認"
    guidelineUrl: "",
    links: [],
    talk: [["a", "左の人のセリフ"], ["b", "右の人のセリフ"]],
    added: "2026-12-13"
  },
   ========================================================= */
window.GAMES = [
  {
    id: "atomic-bomb-garden",
    steam: 3700980,
    title: "How to Make an Atomic Bomb in Your Garden",
    catch: "日曜の朝、裏庭で原子爆弾を作りたくなった。ご近所と国にバレずに完成させろ。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3700980/a2306eea8ab7e5186042fb4803bd8fdde45d0ff5/header.jpg",
    developer: "karahan",
    released: "2026-06-09",
    genres: ["インディー", "シミュレーション", "アドベンチャー", "クラフト", "カジュアル", "毒のあるユーモア", "建設", "ファーストパーソン", "3D", "ダークコメディ", "パロディ", "リラックス", "管理", "没入シミュレーション", "リニア", "シングルプレイヤー", "リアル", "時間管理", "人生シミュレーション", "マルチプレイヤー"],   // Steam のタグ
    minutes: 90,
    timeNote: "ストアに「30〜180分」と書いてある",
    videoLength: "15〜20分",
    recommend: 5,
    highlight: "家庭用品から材料を取り出し、ついに爆弾を組み立てる場面",
    price: 920,
    platforms: ["PC"],
    demo: 3761970,               // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: false,
    tags: ["ツッコミどころ多め", "1本で完結", "クリアまで短い"],
    yukkuri: 5,
    scores: { tsukkomi: 5, scare: 1, story: 2, ease: 4 },
    points: [
      "タイトルだけで「何してるの！？」とツッコめる、つかみの強いゲーム",
      "爆弾作りは3つの段階に分かれていて、動画の章立てにそのまま使える",
      "怪しい通販・ご近所・税務署など、掛け合いのネタになる場面が多い",
      "日本語に対応している"
    ],
    cautions: [
      "題材が題材なので、サムネイルとタイトルの言葉選びに気をつける",
      "プレイ時間に幅がある(30〜180分)ので、長くなったら思いきって切る"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["a", "日曜の朝に思いつくことじゃないでしょ……。"],
      ["b", "思いついちゃったんだから仕方ないぜ。まずは資金集めからだ！"]
    ],
    added: "2026-12-13"
  },
  {
    id: "pukey-goddess-shot-trick",
    steam: 4150720,
    title: "PUKEY GODDESS SHOT TRICK",
    catch: "殺したいほど愛してくる悪魔と、ショットグラスでロシアンルーレット。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4150720/fb0f0f178d83fba603c7ace2964ab74f88a41ee2/header_japanese.jpg",
    developer: "Alliance Arts / WHO YOU",
    released: "2026-12-08",
    genres: ["ギャンブル", "アニメ", "悪魔", "マルチエンディング", "インディー", "変態", "ローグライト", "精神的恐怖", "ダーク", "性的表現", "カジュアル", "2.5D", "かわいい", "雰囲気", "ホラー", "サイケ", "カートゥーン風", "テーブルトップ", "暴力", "超現実的"],   // Steam のタグ
    minutes: 90,
    timeNote: "見立て(ワンナイトを生き延びれば終わり)",
    videoLength: "15〜25分",
    recommend: 5,
    highlight: "酔ってルールを破る「酩酊トリック」で、悪魔を酔い潰す逆転の場面",
    price: 666,
    platforms: ["PC"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: "音声",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["ツッコミどころ多め", "マルチエンド", "1本で完結"],
    yukkuri: 4,
    scores: { tsukkomi: 5, scare: 2, story: 3, ease: 4 },
    points: [
      "悪魔のキャラクターが濃く、フル音声(日本語)なので掛け合いにしやすい",
      "1回のワンナイトで区切りがつき、1本の動画にまとまる",
      "7種類以上の「破滅」(バッドエンド)があり、負けても撮れ高になる",
      "666円という値段もネタになる"
    ],
    cautions: [
      "お酒を大量に飲む・吐く描写がある",
      "2026年12月8日に出たばかりで、遊ぶ時間は見立て"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["b", "ショットグラスでロシアンルーレット？ 楽勝だぜ！"],
      ["a", "飲むたびに酔うのよ。あなたが先に吐くでしょ。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "every-last-grain",
    title: "Every Last Grain",
    catch: "砂漠の砂を、一粒残らず片づける。最初は一粒ずつ手で運ぶところから。",
    image: "https://mana.gs/game/every-last-grain/opengraph-image-1rvwiq/card?c39e841727d37c70",
    developer: "",
    released: "",
    genres: ["インクリメンタル", "協力プレイ"],   // Steam のタグ
    minutes: 75,
    timeNote: "ページに「クリアまで60〜90分」と書いてある",
    videoLength: "15〜20分",
    recommend: 4,
    highlight: "砂が減って、埋まっていた神殿が姿を見せる場面",
    price: 0,
    platforms: ["ブラウザ"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: false,           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "最大4人",                  // 協力プレイ。なければ ""
    controller: false,
    tags: ["1本で完結", "クリアまで短い", "操作かんたん", "無料"],
    yukkuri: 4,
    scores: { tsukkomi: 3, scare: 2, story: 2, ease: 5 },
    points: [
      "ブラウザで無料で遊べるので、紹介した動画を見た人もすぐ遊べる",
      "ティースプーン → スコップ → 一輪車 → 掃除機 → 巨大マシンと、道具が変わっていく流れがわかりやすい",
      "砂の下からお宝や神殿が出てきて、後半に見せ場がある",
      "最大4人で協力プレイもできる"
    ],
    cautions: [
      "英語のゲーム(日本語には対応していないようです)",
      "砂の深いところでは「何か」が動き出す",
      "パソコンによっては読み込みが重いという声がある"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [{ label: "Mana で遊ぶ", url: "https://mana.gs/game/every-last-grain" }],
    talk: [
      ["b", "砂漠の砂をぜんぶ？ しかも一粒ずつ？"],
      ["a", "ティースプーンが買えるまでの辛抱よ。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "round-and-round-inc",
    steam: 5455960,
    title: "Round and Round Inc.",
    catch: "回転ドア1つから始めて、全人類をお店に入れる白黒のインクリメンタル。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5455960/ac6c111b70e15b1ed457cd3094f0132d01f29775/header.jpg",
    developer: "Murbong",
    released: "2026-11-12",
    genres: ["シミュレーション", "カジュアル", "インクリメンタル", "放置", "ミニマリスト", "アイソメトリック", "スタイライズド", "リラックス", "コメディ", "管理", "インディー", "経済", "笑える", "自動化", "家族向け", "資本主義", "シングルプレイヤー", "物理", "人工知能"],   // Steam のタグ
    minutes: 150,
    timeNote: "見立て(全人類が入るとエンディング)",
    videoLength: "15〜20分",
    recommend: 4,
    highlight: "回しすぎて人がヒュンヒュン飛んでいく「ヒュンコンボ」",
    price: 705,
    platforms: ["PC"],
    demo: 5520370,               // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["ツッコミどころ多め", "操作かんたん", "セリフ少なめ", "1本で完結"],
    yukkuri: 4,
    scores: { tsukkomi: 4, scare: 1, story: 1, ease: 5 },
    points: [
      "終わりのあるインクリメンタルで、エンディングまで撮れば1本にまとまる",
      "小さなドアが百貨店、タワー、巨大ポンプへと変わり、成長が絵でわかる",
      "最大100万人の群衆が吸い込まれる画面は、早送りでも見ごたえがある",
      "マウスだけで遊べる"
    ],
    cautions: [
      "白黒の画面なので、サムネイルは文字や色で目立たせる工夫を"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["a", "回転ドアを回すだけのゲーム……？"],
      ["b", "目標は全人類の入場だぜ！ もっと速く回すんだぜ！"]
    ],
    added: "2026-12-13"
  },
  {
    id: "jutan-wo-arau-game",
    steam: 4634560,
    title: "絨毯を洗うゲーム",
    catch: "こすって、流して、かき集める。隕石で時間が巻き戻るまで絨毯を洗い続けろ。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4634560/902befb2def4b32b481877db10af72dbd679aa82/header_japanese.jpg",
    developer: "daimaGAME",
    released: "2026-07-12",
    genres: ["シミュレーション", "インクリメンタル", "インディー", "没入シミュレーション", "リアル", "3D", "ポイント＆クリック", "ファーストパーソン", "雰囲気", "シングルプレイヤー", "経済", "物理", "自動化", "選択型進行", "リラックス", "タイムトラベル", "人工知能", "掃除"],   // Steam のタグ
    minutes: 120,
    timeNote: "見立て",
    videoLength: "10〜15分",
    recommend: 4,
    highlight: "隕石が落ちて時間が巻き戻る瞬間と、強化後に一気に洗えるようになる場面",
    price: 700,
    platforms: ["PC", "Mac"],
    demo: 4798550,               // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["操作かんたん", "セリフ少なめ", "グロ控えめ", "1本で完結"],
    yukkuri: 4,
    scores: { tsukkomi: 3, scare: 1, story: 1, ease: 5 },
    points: [
      "汚れが落ちて泡が流れていく気持ちよさが、見ている人にも伝わる",
      "「隕石で巻き戻る」という謎の設定に、掛け合いでツッコめる",
      "配信のガイドラインがはっきりしていて、許可なしで収益化もできる",
      "日本のゲームで、もちろん日本語"
    ],
    cautions: [
      "同じ作業がくり返しになるので、編集で早送りをうまく使う",
      "概要欄に Steam ページのリンクをのせてほしい、とガイドラインに書いてある"
    ],
    guideline: "あり",
    guidelineUrl: "https://store.steampowered.com/app/4634560/",
    links: [],
    talk: [
      ["a", "絨毯を洗うだけで、どうして隕石が落ちてくるのよ。"],
      ["b", "細かいことはいいんだぜ。こするんだぜ！"]
    ],
    added: "2026-12-13"
  },
  {
    id: "potato-please",
    steam: 5266240,
    title: "Potato Please",
    catch: "国家の命令だ、同志。軍のためにジャガイモの皮をむき続けろ。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5266240/e289442aa6b3756109bc65b427556ea538efb849/header.jpg",
    developer: "Golden Horn Studios",
    released: "2026-11-03",
    genres: ["シミュレーション", "インクリメンタル", "カジュアル", "ファーストパーソン", "リラックス", "職業シミュレーション", "物理", "冷戦", "3D", "毒のあるユーモア", "インディー", "雰囲気", "ディストピア", "掃除", "シングルプレイヤー", "歴史", "サンドボックス", "料理", "自動化", "リアル"],   // Steam のタグ
    minutes: 150,
    timeNote: "見立て(ジャガイモの山がなくなるまで)",
    videoLength: "15〜20分",
    recommend: 3,
    highlight: "手むきから始まって、機械でジャガイモが一気に処理されていく場面",
    price: 1400,
    platforms: ["PC"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["ツッコミどころ多め", "操作かんたん", "セリフ少なめ"],
    yukkuri: 4,
    scores: { tsukkomi: 4, scare: 1, story: 1, ease: 4 },
    points: [
      "「同志」「国家の任務」というノリに、掛け合いで乗っかりやすい",
      "本物の物理演算で皮をむくので、うまい・へたがそのまま笑いになる",
      "日本語に対応している"
    ],
    cautions: [
      "遊ぶ時間は見立て。長くなりそうなら「山を片づけるまで」で区切る"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["b", "ジャガイモの皮むきなら任せろだぜ！"],
      ["a", "薄くむきなさいよ。無駄にしたら国家に怒られるわよ。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "scrapscrap",
    steam: 5279840,
    title: "SCRAPSCRAP",
    catch: "人類が去った地球で、ひとり残されたロボットがゴミを全部片づける。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5279840/7886a33cfc29a2bddedd92c45a8057affe54044e/header.jpg",
    developer: "Maison Bap",
    released: "2026-12-01",
    genres: ["シミュレーション", "インクリメンタル", "探検", "アクションアドベンチャー", "3D", "ファーストパーソン", "ポストアポカリプス", "未来的", "自動化", "物理", "シングルプレイヤー", "コントローラ", "掃除", "収集ゲーム", "職業シミュレーション", "雰囲気", "没入シミュレーション", "協力プレイ", "人工知能", "ディストピア"],   // Steam のタグ
    minutes: 240,
    timeNote: "見立て",
    videoLength: "20〜25分",
    recommend: 3,
    highlight: "車や戦車を物理演算でバラバラに壊し、ゴミの塔がぐんぐん高くなる場面",
    price: 1150,
    platforms: ["PC", "Mac"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "最大3人(オンライン)",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["操作かんたん", "セリフ少なめ", "グロ控えめ"],
    yukkuri: 3,
    scores: { tsukkomi: 3, scare: 1, story: 2, ease: 4 },
    points: [
      "壊す・積むの気持ちよさが画面で伝わる",
      "100種類以上のアップグレードで、序盤と終盤の差が大きい",
      "最大3人の協力プレイもできる",
      "日本語に対応している"
    ],
    cautions: [
      "遊ぶ時間は見立てで、長めになりそう。「塔を○m積むまで」など区切りを決めて撮るのがおすすめ",
      "値段はふだん1,150円(2026年12月13日はセール中)"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["a", "人類、ゴミだけ置いて出ていったのね……。"],
      ["b", "ロボット一人で全部？ ブラックすぎるぜ。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "moon-sweepers",
    steam: 5335510,
    title: "Moon Sweepers",
    catch: "掃除するのは月まるごと。最初の道具は歯ブラシ1本。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5335510/41e1e802dfc069cc245b91043e451a2f9ffa80e3/header.jpg",
    developer: "DragDrop Games",
    released: "2026-10-23",
    genres: ["自動化", "インクリメンタル", "協力プレイ", "人工知能", "インディー", "職業シミュレーション", "シミュレーション", "掃除", "基地建設", "マルチプレイヤー", "リラックス", "宇宙", "オープンワールド", "探検", "ドライブ", "物理", "ファーストパーソン", "3D", "宇宙シミュレーション", "ストラテジー"],   // Steam のタグ
    minutes: 180,
    timeNote: "見立て",
    videoLength: "15〜20分",
    recommend: 3,
    highlight: "歯ブラシ1本から、清掃車両で月面を一気にきれいにするまでの成長",
    price: 1150,
    platforms: ["PC", "Mac"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "最大16人(オンライン)",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["ツッコミどころ多め", "操作かんたん", "グロ控えめ"],
    yukkuri: 3,
    scores: { tsukkomi: 4, scare: 1, story: 1, ease: 4 },
    points: [
      "「月面管理局(略してLSD)」「予算は歯ブラシ1本」と、設定がツッコミどころだらけ",
      "道具が強くなるほど掃除の跡がはっきり見えて、成長がわかりやすい",
      "最大16人の協力プレイができるので、コラボ回にも向く",
      "日本語に対応している"
    ],
    cautions: [
      "終わりがはっきりしないので、「最初の車両を買うまで」など区切りを決めて撮る"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["b", "月をまるごと掃除？ 道具は？"],
      ["a", "歯ブラシ1本よ。予算がないんですって。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "find-the-needle",
    steam: 5160800,
    title: "Find The Needle",
    catch: "山のような干し草の中から24本の針を探せ。素手から始めて、最後は工場で。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5160800/9ad39ef753543a194a7546ee8a17dc4b821cd021/header.jpg",
    developer: "Needless Games",
    released: "2026-11-06",
    genres: ["早期アクセス", "シミュレーション", "自動化", "インクリメンタル", "物理", "基地建設", "管理", "カジュアル", "農業", "資源管理", "ファーストパーソン", "経済", "インディー", "シングルプレイヤー", "サンドボックス", "農場シミュレーション", "建設", "放置", "リアル", "笑える"],   // Steam のタグ
    minutes: 360,
    timeNote: "見立て(早期アクセス・工場づくりで長め)",
    videoLength: "20〜30分",
    recommend: 3,
    highlight: "干し草の山から1本目の針が出てくる瞬間",
    price: 2100,
    platforms: ["PC"],
    demo: 5165210,               // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: true,
    coop: "",                  // 協力プレイ。なければ ""
    controller: false,
    tags: ["ツッコミどころ多め", "考察しがい"],
    yukkuri: 4,
    scores: { tsukkomi: 4, scare: 1, story: 2, ease: 3 },
    points: [
      "「干し草の中の針を探す」ということわざをそのままゲームにした、つかみの強さ",
      "高さ5mの山から「干し草エベレスト(76m・10億本)」まで、山の大きさを選べる",
      "「24本見つけたら何が起きる？」という謎で、視聴者を引っぱれる",
      "日本語に対応している"
    ],
    cautions: [
      "早期アクセスで、工場づくりまでやると長い。単発なら「小さい山で1本目の針を見つけるまで」がおすすめ",
      "失礼なエモート(中指など)は、最初は切ってある。設定で入れないように注意"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["a", "干し草の山から針を探せ、って……ことわざじゃないの。"],
      ["b", "素手でいくぜ！ 1本目までは撮るんだぜ！"]
    ],
    added: "2026-12-13"
  },
  {
    id: "aqua-factory-simulator",
    steam: 5044940,
    title: "Aqua Factory Simulator",
    catch: "魚を育て、海を探り、ベルトコンベアで水産工場を自動化する。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5044940/b0ed86bbd5626775a58f0bb0147dd8418039e74b/header.jpg",
    developer: "Bewolba Studios",
    released: "2026-12-17",
    genres: ["早期アクセス", "自動化", "職業シミュレーション", "オンライン協力プレイ", "農場", "サンドボックス", "カジュアル", "ショップキーパー", "シミュレーション", "インディー", "シングルプレイヤー", "マルチプレイヤー", "時間管理", "リラックス", "3D", "リアル", "ファーストパーソン", "資本主義", "自然", "チュートリアル"],   // Steam のタグ
    minutes: 300,
    timeNote: "見立て(発売前・早期アクセス)",
    videoLength: "20〜25分",
    recommend: 2,
    highlight: "ドローンとコンベアがつながって、工場が自動で動き出す瞬間",
    price: null,
    platforms: ["PC"],
    demo: 5288080,               // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: true,
    coop: "あり(オンライン)",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["考察しがい"],
    yukkuri: 3,
    scores: { tsukkomi: 2, scare: 1, story: 1, ease: 3 },
    points: [
      "養殖・漁・加工・お店と、やることが目に見えて広がっていく",
      "オンラインの協力プレイができるので、コラボ回にも向く",
      "日本語に対応している"
    ],
    cautions: [
      "2026年12月17日発売予定(早期アクセス)。値段もまだ出ていない",
      "終わりのない工場づくりなので、「最初のラインが自動で回るまで」など区切りを決めて撮る"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["b", "魚の工場だぜ！ 全部自動にしてやるぜ！"],
      ["a", "その前に、まず1匹育てなさいよ。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "cookie-clicker",
    steam: 1454400,
    title: "Cookie Clicker",
    catch: "クッキーを1枚焼くところから、宇宙をクッキーで埋めつくすまで。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1454400/header.jpg",
    developer: "Orteil / DashNet",
    released: "2021-09-01",
    genres: ["インクリメンタル", "放置", "カジュアル", "インディー", "ドット絵", "管理", "経済", "収集ゲーム", "笑える", "2D", "資源管理", "ミーム", "ストラテジー", "シミュレーション", "コメディ", "シングルプレイヤー", "建設", "カラフル", "タッチフレンドリー", "変態"],   // Steam のタグ
    minutes: 180,
    timeNote: "見立て(終わりのない放置ゲーム。区切りを決めて撮る)",
    videoLength: "10〜15分",
    recommend: 3,
    highlight: "おばあちゃんを増やしすぎて、画面の様子がだんだんおかしくなっていく場面",
    price: 580,
    platforms: ["PC"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: "音声",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: false,
    tags: ["ツッコミどころ多め", "操作かんたん", "セリフ少なめ"],
    yukkuri: 4,
    scores: { tsukkomi: 4, scare: 2, story: 1, ease: 5 },
    points: [
      "放置ゲームの定番で、名前を知っている人が多い",
      "数字の桁がどんどん増えていくので、早送りでも伸びがわかる",
      "おばあちゃん・工場・時間マシンなど、建物の説明文がツッコミのネタになる",
      "クリックだけで遊べる"
    ],
    cautions: [
      "エンディングがないので、「1兆枚まで」など区切りを決めて撮る",
      "放置の時間が長いので、編集で大きく切る前提で"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["a", "クッキーを押すだけで何が面白いのよ。"],
      ["b", "気づいたら朝になってるんだぜ……。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "one-million-coins",
    steam: 5258340,
    title: "One Million Coins",
    catch: "100万枚のコインが眠る金庫を、ツルハシ1本で掘りつくせ。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/5258340/11ce91f7fb2c45add1b4607a0ba1c26b1c0fcd31/header.jpg",
    developer: "OYU Games",
    released: "2026-10-13",
    genres: ["カジュアル", "インクリメンタル", "探検", "3D", "ローグライクアクション", "自動化", "ファーストパーソン", "カートゥーン風", "シングルプレイヤー", "インディー", "資源管理", "スタイライズド", "建設", "心地よい", "カピバラ", "マルチプレイヤー", "人工知能", "シミュレーション", "協力プレイ"],   // Steam のタグ
    minutes: 90,
    timeNote: "見立て(ストアに「短い」と書いてある。100万枚を集めきれば終わり)",
    videoLength: "15〜20分",
    recommend: 5,
    highlight: "道具がそろって、コインの山が一気に崩れていく場面",
    price: 350,
    platforms: ["PC"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["操作かんたん", "セリフ少なめ", "1本で完結", "クリアまで短い"],
    yukkuri: 4,
    scores: { tsukkomi: 3, scare: 1, story: 1, ease: 5 },
    points: [
      "終わりのある短いインクリメンタルで、1本の動画にまとめやすい",
      "残りのコインの数が目に見えて減っていくので、進み具合がわかりやすい",
      "道具を買うたびに掘る速さが上がり、気持ちいい場面が多い",
      "350円と安い"
    ],
    cautions: [
      "お話はほとんどないので、掛け合いで盛り上げる"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["b", "100万枚ぜんぶオレのものだぜ！"],
      ["a", "掘るのはいいけど、ちゃんと預けなさいよ。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "shisho-no-oshigoto",
    steam: 4197610,
    title: "司書のお仕事：魔導図書館を片付けろ！",
    catch: "魔導図書館に散らばった3,072冊を、ぜんぶ元の棚へ戻せ。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4197610/2162be8e12b6bcbf696e508a4b6297c378c33bda/header.jpg",
    developer: "ArtRising",
    released: "2026-04-30",
    genres: ["リラックス", "整理整頓", "収集ゲーム", "人工知能", "シングルプレイヤー", "パズル", "カジュアル", "探し物", "シミュレーション", "魔法", "3D", "ファンタジー", "笑える", "雰囲気", "没入シミュレーション", "インディー", "リアル", "戦術", "スコアアタック", "ミーム"],   // Steam のタグ
    minutes: 180,
    timeNote: "見立て(3,072冊を片付けきれば終わり)",
    videoLength: "15〜20分",
    recommend: 4,
    highlight: "アビリティがそろって、本がまとめて棚へ戻っていく場面",
    price: 700,
    platforms: ["PC"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["操作かんたん", "セリフ少なめ", "1本で完結"],
    yukkuri: 4,
    scores: { tsukkomi: 3, scare: 1, story: 1, ease: 4 },
    points: [
      "「3,072冊」というゴールがはっきりしていて、1本の動画の目標にしやすい",
      "散らかった図書館がきれいになっていくので、ビフォーアフターが絵になる",
      "アビリティで作業が速くなり、後半ほど気持ちよくなる",
      "日本語に対応している"
    ],
    cautions: [
      "同じ作業がつづくので、早送りと区切りを多めに"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["a", "3,072冊……誰がこんなに散らかしたのよ。"],
      ["b", "魔法でパパッと片付けるぜ！"]
    ],
    added: "2026-12-13"
  },
  {
    id: "bakery-simulator-online",
    steam: 4826100,
    title: "Bakery Simulator Online",
    catch: "生地をこねて、焼いて、並べて。自分だけのパン屋を切り盛りしよう。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4826100/e64916d3df5f691f347ef4d60f930e96c9b08114/header.jpg",
    developer: "Ripen Games",
    released: "2026-12-15",
    genres: ["シミュレーション", "料理", "ショップキーパー", "オンライン協力プレイ", "時間管理", "マルチプレイヤー", "資源管理", "クラフト", "経済", "管理", "カジュアル", "シングルプレイヤー", "3D", "ファーストパーソン", "リアル", "カラフル"],   // Steam のタグ
    minutes: 120,
    timeNote: "見立て(終わりのない経営ゲーム。区切りを決めて撮る)",
    videoLength: "15〜20分",
    recommend: 3,
    highlight: "お客さんが押し寄せて、焼くのも並べるのも間に合わなくなる場面",
    price: null,
    platforms: ["PC"],
    demo: 5362540,               // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "最大4人(オンライン)",                  // 協力プレイ。なければ ""
    controller: false,
    tags: ["操作かんたん", "セリフ少なめ"],
    yukkuri: 3,
    scores: { tsukkomi: 3, scare: 1, story: 1, ease: 4 },
    points: [
      "パンを焼く・並べる・売るの流れがわかりやすい",
      "最大4人のオンライン協力プレイができるので、コラボ回にも向く",
      "体験版があるので、買う前にためせる",
      "日本語に対応している"
    ],
    cautions: [
      "2026年12月15日発売予定。値段もまだ出ていない",
      "終わりのない経営ゲームなので、「お店を広げるまで」など区切りを決めて撮る"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["b", "焼きたてのパン、ぜんぶ味見してやるぜ！"],
      ["a", "売り物を食べるんじゃないわよ。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "aquarium-wa-odoranai-se",
    steam: 3675470,
    title: "アクアリウムは踊らない Special Edition",
    catch: "恐怖の世界になった水族館で、いなくなった親友を探すホラーアドベンチャー。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3675470/47f7b744a2b42eafe748dc2fadf3e44faa055286/header_japanese.jpg",
    developer: "橙々 / Gotcha Gotcha Games",
    released: "2025-07-31",
    genres: ["女性主人公", "ホラー", "精神的恐怖", "マルチエンディング", "インディー", "RPG", "かわいい", "アドベンチャー", "物語性", "シングルプレイヤー", "デザイン＆イラストレーション", "ドット絵", "2D", "雰囲気", "ダーク", "ビジュアルノベル", "探検", "アニメ", "2Dプラットフォーム", "カートゥーン風"],   // Steam のタグ
    minutes: 360,
    timeNote: "見立て",
    videoLength: "20〜30分",
    recommend: 3,
    highlight: "水族館に隠された謎の正体がわかる場面",
    price: 2200,
    platforms: ["PC"],
    demo: 3813230,               // 体験版: Steam の番号。なければ false
    japanese: "音声",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["選択肢・分岐あり", "マルチエンド", "考察しがい", "じわじわ怖い", "グロ控えめ"],
    yukkuri: 4,
    scores: { tsukkomi: 2, scare: 3, story: 5, ease: 3 },
    points: [
      "ストアに「ホラー要素は弱め」とあり、怖いのが苦手な視聴者にも見せやすい",
      "マルチエンドで、選択によって結末が変わる",
      "個性的な少女たちが登場し、お話の考察で盛り上がれる",
      "体験版がある"
    ],
    cautions: [
      "お話が長めなので、1本にするなら前半だけ・総集編などの形に",
      "ストアに「大人向けコンテンツ全般」の注意書きがある",
      "謎解きのネタバレに気をつける"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["a", "夜の水族館って、それだけでちょっと怖いわね……。"],
      ["b", "あの魚、こっち見てないか……？"]
    ],
    added: "2026-12-13"
  },
  {
    id: "getting-over-it",
    steam: 240720,
    title: "Getting Over It with Bennett Foddy",
    catch: "壺に入った男が、ハンマー1本で山を登る。落ちたら、ぜんぶやり直し。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/240720/header.jpg",
    developer: "Bennett Foddy",
    released: "2017-12-06",
    genres: ["精神的恐怖", "高難易度", "シングルプレイヤー", "物理", "哲学的", "ホラー", "笑える", "プラットフォーム", "インディー", "毒のあるユーモア", "カジュアル", "サバイバルホラー", "リプレイ性", "アドベンチャー", "コメディ", "アクション", "物語性", "良質サントラ", "ストラテジー", "サードパーソン"],   // Steam のタグ
    minutes: 300,
    timeNote: "見立て(うまさで大きく変わる。数時間〜何十時間)",
    videoLength: "15〜25分",
    recommend: 4,
    highlight: "あと少しのところから、いちばん下まで落ちる場面",
    price: 820,
    platforms: ["PC"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["ツッコミどころ多め", "セリフ少なめ", "グロ控えめ"],
    yukkuri: 5,
    scores: { tsukkomi: 5, scare: 1, story: 2, ease: 1 },
    points: [
      "落ちたときのくやしさが、そのまま撮れ高になる",
      "作者のナレーションが入り、落ちるたびにツッコミどころが生まれる",
      "実況の定番で、知っている人が多い",
      "操作はマウスだけ(でもむずかしい)"
    ],
    cautions: [
      "クリアまでの時間が読めない。「どこまで登れるか」で1本にする手もある",
      "イライラする場面が長くなりがちなので、編集で切る"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["b", "あと少しで……あっ。"],
      ["a", "……いちばん下まで戻ったわね。"]
    ],
    added: "2026-12-13"
  },
  {
    id: "buckshot-roulette",
    steam: 2835570,
    title: "Buckshot Roulette",
    catch: "ディーラーと、散弾銃で命がけのロシアンルーレット。",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2835570/header.jpg",
    developer: "Mike Klubnika",
    released: "2024-04-04",
    genres: ["マルチプレイヤー", "ダーク", "ギャンブル", "ホラー", "ファーストパーソン", "ストラテジー", "シングルプレイヤー", "インディー", "心理的", "3D", "血", "精神的恐怖", "パズル", "アクション", "実験的", "ローグライク", "シミュレーション", "超現実的", "FPS", "ローグライト"],   // Steam のタグ
    minutes: 60,
    timeNote: "見立て(本編は1時間ほど)",
    videoLength: "15〜20分",
    recommend: 5,
    highlight: "残り1発、実弾か空砲かを読んで引き金を引く場面",
    price: 350,
    platforms: ["PC"],
    demo: false,                 // 体験版: Steam の番号。なければ false
    japanese: "字幕",           // 日本語: "字幕" / "音声" / false
    earlyAccess: false,
    coop: "",                  // 協力プレイ。なければ ""
    controller: true,
    tags: ["びっくり系", "考察しがい", "セリフ少なめ", "1本で完結", "クリアまで短い"],
    yukkuri: 5,
    scores: { tsukkomi: 4, scare: 4, story: 2, ease: 4 },
    points: [
      "1回の勝負がすぐ終わり、緊張と結果が短い間にくり返される",
      "アイテムで弾を読む駆け引きがあり、掛け合いで作戦会議ができる",
      "本編が1時間ほどで、1本の動画にまとめやすい",
      "最大4人の対戦モードもある(協力ではなく対戦)"
    ],
    cautions: [
      "銃で撃たれる場面と血の表現がある",
      "大きな音でびっくりする場面がある"
    ],
    guideline: "要確認",
    guidelineUrl: "",
    links: [],
    talk: [
      ["a", "これ、実弾なの？ 空砲なの？"],
      ["b", "……自分に撃つぜ。"]
    ],
    added: "2026-12-13"
  }

];
