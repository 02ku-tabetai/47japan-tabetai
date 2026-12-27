// ==========================================
// サイト設定・企画データ
// ==========================================

const SITE_CONFIG = {
  title: "竹辺と一緒に47都道府県 〜美味しいもの見つけよう・食べよう〜",
  subtitle: "Vtuber「竹辺莉央」が毎月ルーレットで決まった都道府県のお土産を「見つけよう」で選び、「食べよう」で実食！\nここは経過と商品を検索できる非公式アーカイブサイトです。",
  playlistId: "PLdS9Xt67FhZc37zpTZ0pQCYrDocpaWdEh",
  contactFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeM_lG8y4OJxtwZsSVOc7gHTz_RqnGcbG76ImLir-kyEwbD0w/viewform?usp=header", // ★ すでにGoogleフォームURLがある場合はここに貼り直してください
  disclaimer: "※当サイトはファンによる非公式アーカイブサイトであり、ご本人様および所属事務所様とは一切関係ありません。",

  sheetItemsCsvUrl: "https://docs.google.com/spreadsheets/d/193yK4RAnHHKavlZMwAaC0JX5S_Xrdd2PRhkdFqh-jq8/edit?gid=1644215093#gid=1644215093",
  sheetEpisodesCsvUrl: "https://docs.google.com/spreadsheets/d/193yK4RAnHHKavlZMwAaC0JX5S_Xrdd2PRhkdFqh-jq8/edit?gid=1483599386#gid=1483599386"
};

const PROFILE_CONFIG = {
  name: "竹辺 莉央",
  ruby: "Takebe Rio",
  catchcopy: "お料理大好き栄養士VTuber",
  bio: `「今日も1日、すまいり～お！」
LinoRium production所属、お料理大好き栄養士VTuber

夢・モットー： 自分のレシピを書籍化すること！料理を身近に楽しんでもらい、美味しいごはんで笑顔になってほしい！
主な配信： お料理動画・歌・ゲーム・麻雀・作業配信など
企画： 毎月ルーレットで決まった都道府県の定番〜地元民イチオシグルメまで、自分で選んで実食レポする『#47都道府県美味見っけ』を開催中！

「是非ご来店を心よりお待ちしております✨」`,
  tags: ["お料理大好き栄養士VTuber", "海風堂ch.", "LinoRium production", "#47都道府県美味見っけ"],
  illustCaption: ""
};

const EPISODES = [
  { no: 1,  pref: "北海道", selectUrl: "https://www.youtube.com/watch?v=KHX0WJtYmOg" },
  { no: 2,  pref: "徳島",   selectUrl: "https://www.youtube.com/watch?v=kDFdZ0NVVZE" },
  { no: 3,  pref: "山形",   selectUrl: "https://www.youtube.com/watch?v=YCLCJEAW5YA" },
  { no: 4,  pref: "岩手",   selectUrl: "https://www.youtube.com/watch?v=8oDF10kt1W8" },
  { no: 5,  pref: "高知",   selectUrl: "https://www.youtube.com/watch?v=VThc7nZek9c" },
  { no: 6,  pref: "山口",   selectUrl: "https://www.youtube.com/watch?v=PGHGZeUiMyk" },
  { no: 7,  pref: "香川",   selectUrl: "https://www.youtube.com/watch?v=GVSqMI22ooM" },
  { no: 8,  pref: "青森",   selectUrl: "https://www.youtube.com/watch?v=3abvtsl5OsE" },
  { no: 9,  pref: "愛媛",   selectUrl: "https://www.youtube.com/watch?v=Ly47exNfgEw" },
  { no: 10, pref: "山梨",   selectUrl: "https://www.youtube.com/watch?v=7U1_GnB-ddY" },
  { no: 11, pref: "宮崎",   selectUrl: "https://www.youtube.com/watch?v=IUK2AF85v3g" },
  { no: 12, pref: "宮城",   selectUrl: "https://www.youtube.com/watch?v=z7rE7lqEBxs" },
  { no: 13, pref: "佐賀",   selectUrl: "https://www.youtube.com/watch?v=449-frgYr3k" },
  { no: 14, pref: "千葉",   selectUrl: "https://www.youtube.com/watch?v=KS1LPc5-B2M" },
  { no: 15, pref: "福岡",   selectUrl: "https://www.youtube.com/watch?v=-n-rRzwOaKs" }
];

const RAW_CSV_DATA = `
北海道,あんバタサン,https://www.youtube.com/watch?v=4HQJKF_QzjI&t=567s,スイーツ・スナック
北海道,よいとまけ,https://www.youtube.com/watch?v=4HQJKF_QzjI&t=1111s,スイーツ・スナック
北海道,札幌農学校クッキー,https://www.youtube.com/watch?v=4HQJKF_QzjI&t=1989s,スイーツ・スナック
北海道,ねこんぶだし,https://www.youtube.com/watch?v=4HQJKF_QzjI&t=2646s,調味料・ご飯のお供
北海道,ジンギスカンたれ,https://www.youtube.com/watch?v=4HQJKF_QzjI&t=3225s,調味料・ご飯のお供
北海道,ジンギスカンキャラメル,https://www.youtube.com/watch?v=4HQJKF_QzjI&t=3878s,スイーツ・スナック
徳島,すだち鯛塩ラーメン,https://www.youtube.com/watch?v=MvH6SsRhQjQ&t=180s,麺・ごはん
徳島,ぶどう饅頭,https://www.youtube.com/watch?v=MvH6SsRhQjQ&t=876s,スイーツ・スナック
徳島,竹ちくわ,https://www.youtube.com/watch?v=MvH6SsRhQjQ&t=1455s,おつまみ・惣菜
徳島,みまから,https://www.youtube.com/watch?v=MvH6SsRhQjQ&t=1984s,調味料・ご飯のお供
山形,ほわいとぱりろーる　さくらんぼ,https://www.youtube.com/watch?v=T1UGYRkNPHY&t=418s,スイーツ・スナック
山形,のし梅,https://www.youtube.com/watch?v=T1UGYRkNPHY&t=948s,スイーツ・スナック
山形,クラゲドリーム館オリジナル　からから煎餅,https://www.youtube.com/watch?v=T1UGYRkNPHY&t=1608s,スイーツ・スナック
山形,うまいたれ,https://www.youtube.com/watch?v=T1UGYRkNPHY&t=2128s,調味料・ご飯のお供
山形,ハナブサ醤油のしょうゆの実,https://www.youtube.com/watch?v=T1UGYRkNPHY&t=2515s,調味料・ご飯のお供
岩手,名代　三色せんべい(南部せんべい),https://www.youtube.com/watch?v=Hl7MH5qnKw8&t=441s,スイーツ・スナック
岩手,奥州ポテト,https://www.youtube.com/watch?v=Hl7MH5qnKw8&t=1318s,スイーツ・スナック
岩手,ごま摺り団子,https://www.youtube.com/watch?v=Hl7MH5qnKw8&t=1910s,スイーツ・スナック
岩手,弁慶のほろほろ漬け,https://www.youtube.com/watch?v=Hl7MH5qnKw8&t=2440s,調味料・ご飯のお供
岩手,ダイナマイトソース,https://www.youtube.com/watch?v=Hl7MH5qnKw8&t=3028s,調味料・ご飯のお供
高知,南国製菓　塩けんぴ,https://www.youtube.com/watch?v=N26D3dWkmwU&t=163s,スイーツ・スナック
高知,4連パック芋けんぴ,https://www.youtube.com/watch?v=N26D3dWkmwU&t=424s,スイーツ・スナック
高知,まるかじり　しょうが,https://www.youtube.com/watch?v=N26D3dWkmwU&t=716s,おつまみ・惣菜
高知,姫かつおスティック(ゆず),https://www.youtube.com/watch?v=N26D3dWkmwU&t=716s,おつまみ・惣菜
高知,姫かつおスティック(しょうゆ),https://www.youtube.com/watch?v=N26D3dWkmwU&t=716s,おつまみ・惣菜
高知,かんざし,https://www.youtube.com/watch?v=N26D3dWkmwU&t=1560s,スイーツ・スナック
高知,野根まんじゅう,https://www.youtube.com/watch?v=N26D3dWkmwU&t=1897s,スイーツ・スナック
高知,旨塩ぽん酢,https://www.youtube.com/watch?v=N26D3dWkmwU&t=2295s,調味料・ご飯のお供
高知,にんにくと鰹のうま煮,https://www.youtube.com/watch?v=N26D3dWkmwU&t=2679s,調味料・ご飯のお供
山口,三浦製麺　瓦そば,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=232s,麺・ごはん
山口,徳山ふくセンター　とらふく刺身,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=776s,おつまみ・惣菜
山口,かまぼこ　白銀,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=1261s,おつまみ・惣菜
山口,本多屋の外郎,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=1806s,スイーツ・スナック
山口,国産天然おつまみ　ふぐ,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=2366s,おつまみ・惣菜
山口,ふぐ煎餅,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=2427s,スイーツ・スナック
山口,鶏卵せんべい,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=2793s,スイーツ・スナック
山口,月でひろった卵,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=3150s,スイーツ・スナック
山口,幸ふくまんじゅう,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=3539s,スイーツ・スナック
山口,なみなみとらふくPOTATO（のり塩味）,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=3714s,スイーツ・スナック
山口,ヤマカ醤油　ふぐだしポン酢,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=3894s,調味料・ご飯のお供
山口,井上商店　しそわかめ,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=4369s,調味料・ご飯のお供
山口,うに甚　味噌うに,https://www.youtube.com/watch?v=fRqvl-OJtoY&t=4844s,調味料・ご飯のお供
香川,桜かまど,https://www.youtube.com/watch?v=d4gprjNNxRw&t=617s,スイーツ・スナック
香川,讃岐うどん風味棒,https://www.youtube.com/watch?v=d4gprjNNxRw&t=930s,スイーツ・スナック
香川,オリーブサイダー,https://www.youtube.com/watch?v=d4gprjNNxRw&t=1399s,飲み物
香川,さぬき骨付鶏,https://www.youtube.com/watch?v=d4gprjNNxRw&t=1689s,おつまみ・惣菜
香川,UDON　AGETANーさぬき和風カレーー ,https://www.youtube.com/watch?v=d4gprjNNxRw&t=2204s,スイーツ・スナック
香川,クアトロえびチーズ,https://www.youtube.com/watch?v=d4gprjNNxRw&t=2568s,スイーツ・スナック
香川,共栄食糧　食べるオリーブオイル,https://www.youtube.com/watch?v=d4gprjNNxRw&t=3463s,調味料・ご飯のお供
香川,小豆島づくり さわやかオリーブドレッシング,https://www.youtube.com/watch?v=d4gprjNNxRw&t=3824s,調味料・ご飯のお供
香川,黒川のしょうゆ豆,https://www.youtube.com/watch?v=d4gprjNNxRw&t=4053s,おつまみ・惣菜
青森,パティシエのりんごスティック,https://www.youtube.com/watch?v=OGL0_T00JIc&t=245s,スイーツ・スナック
青森,らぷる,https://www.youtube.com/watch?v=OGL0_T00JIc&t=676s,スイーツ・スナック
青森,干し餅 角（塩味）,https://www.youtube.com/watch?v=OGL0_T00JIc&t=1076s,スイーツ・スナック
青森,甘精堂 昆布羊羹,https://www.youtube.com/watch?v=OGL0_T00JIc&t=1641s,スイーツ・スナック
青森,味の加久の屋 いちご煮パック,https://www.youtube.com/watch?v=OGL0_T00JIc&t=1973s,スープ
青森,バルサミィアップル,https://www.youtube.com/watch?v=OGL0_T00JIc&t=2595s,調味料・ご飯のお供
青森,八方汁（万能だし）,https://www.youtube.com/watch?v=OGL0_T00JIc&t=3076s,調味料・ご飯のお供
青森,食べるスタミナ源たれ,https://www.youtube.com/watch?v=OGL0_T00JIc&t=3517s,調味料・ご飯のお供
愛媛,山田屋まんじゅう,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=828s,スイーツ・スナック
愛媛,あいさと 愛媛鯛めしパック,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=1039s,麺・ごはん
愛媛,手押しじゃこ天,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=1334s,おつまみ・惣菜
愛媛,ベビー母恵夢 愛媛のみかん,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=1801s,スイーツ・スナック
愛媛,生母恵夢 瀬戸内レモン,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=2043s,スイーツ・スナック
愛媛,一六名物しょうゆ餅,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=2353s,スイーツ・スナック
愛媛,坊っちゃん団子,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=2666s,スイーツ・スナック
愛媛,ひとくち生志ぐれ,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=2905s,スイーツ・スナック
愛媛,旬のちゅうちゅうゼリー せとか,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=3194s,スイーツ・スナック
愛媛,かどやの宇和島鯛めしのタレ,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=3660s,調味料・ご飯のお供
愛媛,塩みかん　完熟,https://www.youtube.com/watch?v=CfF_FDoUp5E&t=4161s,調味料・ご飯のお供
山梨,プレミアム桔梗信玄餅アイス,https://www.youtube.com/watch?v=-4mSAZG4zc4&t=389s,スイーツ・スナック
山梨,はまなし,https://www.youtube.com/watch?v=-4mSAZG4zc4&t=671s,スイーツ・スナック
山梨,くろ玉,https://www.youtube.com/watch?v=-4mSAZG4zc4&t=1087s,スイーツ・スナック
山梨,時のなる木 ソフトタイプ,https://www.youtube.com/watch?v=-4mSAZG4zc4&t=1524s,スイーツ・スナック
山梨,時のなる木 ハードタイプ,https://www.youtube.com/watch?v=-4mSAZG4zc4&t=2023s,スイーツ・スナック
山梨,横内製麺 吉田のうどん,https://www.youtube.com/watch?v=-4mSAZG4zc4&t=2374s,麺・ごはん
山梨,すりだね,https://www.youtube.com/watch?v=-4mSAZG4zc4&t=3225s,調味料・ご飯のお供
宮崎,へべす地サイダー,https://www.youtube.com/watch?v=Qqy58qMurdA&t=480s,飲み物
宮崎,飲むマンゴープリン,https://www.youtube.com/watch?v=Qqy58qMurdA&t=682s,飲み物
宮崎,宮崎マンゴー大福,https://www.youtube.com/watch?v=Qqy58qMurdA&t=1015s,スイーツ・スナック
宮崎,おひさまチーズまんじゅう,https://www.youtube.com/watch?v=Qqy58qMurdA&t=1371s,スイーツ・スナック
宮崎,肉巻きおにぎり,https://www.youtube.com/watch?v=Qqy58qMurdA&t=1758s,麺・ごはん
宮崎,宮崎キャビア1983,https://www.youtube.com/watch?v=Qqy58qMurdA&t=2413s,おつまみ・惣菜
宮崎,J.CAVIARウォッカ,https://www.youtube.com/watch?v=Qqy58qMurdA&t=2731s,飲み物
宮崎,おび天,https://www.youtube.com/watch?v=Qqy58qMurdA&t=3085s,おつまみ・惣菜
宮崎,洋風チーズ饅頭,https://www.youtube.com/watch?v=Qqy58qMurdA&t=3454s,スイーツ・スナック
宮崎,チーズ饅頭塩キャラメル,https://www.youtube.com/watch?v=Qqy58qMurdA&t=3708s,スイーツ・スナック
宮崎,宮崎レモンケーキ,https://www.youtube.com/watch?v=Qqy58qMurdA&t=4190s,スイーツ・スナック
宮崎,極上スパイス「喜」,https://www.youtube.com/watch?v=Qqy58qMurdA&t=4977s,調味料・ご飯のお供
宮崎,チキン南蛮たれ,https://www.youtube.com/watch?v=Qqy58qMurdA&t=5281s,調味料・ご飯のお供
宮崎,これまでにない卵かけご飯が食べられるようになる醤油,https://www.youtube.com/watch?v=Qqy58qMurdA&t=5552s,調味料・ご飯のお供
宮城,ずんだシェイク,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=468s,飲み物
宮城,ずんだ餅,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=777s,スイーツ・スナック
宮城,ふかひれ濃縮スープ,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=1192s,スープ
宮城,喜久福（ずんだ生クリーム）,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=1625s,スイーツ・スナック
宮城,喜久福（抹茶生クリーム）,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=1871s,スイーツ・スナック
宮城,喜久福（ほうじ茶生クリーム）,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=2021s,スイーツ・スナック
宮城,笹かまぼこ（馬上かまぼこ店）,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=2416s,おつまみ・惣菜
宮城,チーズボール ,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=2669s,おつまみ・惣菜
宮城,浦上和子のしそ巻き,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=2992s,調味料・ご飯のお供
宮城,くるみゆべし,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=3589s,スイーツ・スナック
宮城,ほや味付,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=3981s,おつまみ・惣菜
宮城,萩の月,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=4571s,スイーツ・スナック
宮城,牛タン仙台ラー油,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=4872s,調味料・ご飯のお供
宮城,よっちゃんなんばん,https://www.youtube.com/watch?v=zA-mOM6ubu4&t=5400s,調味料・ご飯のお供
佐賀,ドライブイン鳥 鳥スープ,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=361s,スープ
佐賀,いかチーズボール,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=658s,おつまみ・惣菜
佐賀,白玉饅頭,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=1046s,スイーツ・スナック
佐賀,逸口香,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=1684s,スイーツ・スナック
佐賀,ポリポリむつごろう,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=2157s,おつまみ・惣菜
佐賀,いかしゅうまい,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=2545s,おつまみ・惣菜
佐賀,わらすぼ醤油煮,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=3017s,おつまみ・惣菜
佐賀,さが錦,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=3523s,スイーツ・スナック
佐賀,ドライブイン鳥 鳥めしの素,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=4075s,麺・ごはん
佐賀,ドライブイン鳥 うまいたれ,https://www.youtube.com/watch?v=FGFLPF_rTMA&t=4453s,調味料・ご飯のお供
千葉,マックスコーヒー,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=842s,飲み物
千葉,ピーナツキング,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=842s,スイーツ・スナック
千葉,スマイルピーナツキングジュニア,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=1636s,スイーツ・スナック
千葉,ピーナツクイーン,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=2164s,スイーツ・スナック
千葉,なごみるく,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=2599s,スイーツ・スナック
千葉,ピーナツ王子 塩レモン,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=2960s,スイーツ・スナック
千葉,ふたいろ羹 林檎,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=3393s,スイーツ・スナック
千葉,ピーナッツみそまんじゅう,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=3959s,スイーツ・スナック
千葉,ぴーなっつ最中,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=4453s,スイーツ・スナック
千葉,殻付き塩ゆでおおまさり,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=5022s,おつまみ・惣菜
千葉,ピーナツペーストドレッシング,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=5657s,調味料・ご飯のお供
千葉,ネギイチバン,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=6001s,調味料・ご飯のお供
千葉,マッシュルームイチバン,https://www.youtube.com/watch?v=EoXbENJ48Hw&t=6377s,調味料・ご飯のお供
福岡,水たき卵スープ,https://www.youtube.com/watch?v=zlSrsDsElVA&t=274s,スープ
福岡,旬海王(有明海苔),https://www.youtube.com/watch?v=zlSrsDsElVA&t=1216s,調味料・ご飯のお供
福岡,博多めんたい玉子焼,https://www.youtube.com/watch?v=zlSrsDsElVA&t=1862s,おつまみ・惣菜
福岡,チロリアン,https://www.youtube.com/watch?v=zlSrsDsElVA&t=2449s,スイーツ・スナック
福岡,めんべい プレーン,https://www.youtube.com/watch?v=zlSrsDsElVA&t=3079s,スイーツ・スナック
福岡,ふくやラスク シュガーめんたい味,https://www.youtube.com/watch?v=zlSrsDsElVA&t=3871s,スイーツ・スナック
福岡,ふくやラスク ガーリックめんたい味,https://www.youtube.com/watch?v=zlSrsDsElVA&t=4536s,スイーツ・スナック
福岡,にわかせんぺい,https://www.youtube.com/watch?v=zlSrsDsElVA&t=4871s,スイーツ・スナック
福岡,梅の香ひじき,https://www.youtube.com/watch?v=zlSrsDsElVA&t=5343s,調味料・ご飯のお供
福岡,あごだし入り白だし,https://www.youtube.com/watch?v=zlSrsDsElVA&t=5867s,調味料・ご飯のお供
福岡,からかもん,https://www.youtube.com/watch?v=zlSrsDsElVA&t=6482s,調味料・ご飯のお供
福岡,小倉百年蔵のソース 合馬たけのこ ごまとわさび,https://www.youtube.com/watch?v=zlSrsDsElVA&t=7181s,調味料・ご飯のお供
`;

// ==========================================
// バックアップ用：第1〜15回 実食レビューデータ
// （スプレッドシートG〜J列にデータがある場合はそちらを優先）
// ==========================================
const REVIEW_META = {
  pick:    { label: "🌟 推し枠",     cls: "rank-pick" },
  scene:   { label: "🎁 シーン別",   cls: "rank-scene" },
  spicy:   { label: "🌶️ 辛さあり",   cls: "rank-spicy" },
  quirky:  { label: "✨ ギャップ系", cls: "rank-quirky" },
  caution: { label: "⚡ 好み分かれ", cls: "rank-caution" }
};

const REVIEW_DATA = [
  { pref:"北海道", title:"札幌農学校クッキー", aliases:["札幌農学校クッキー（開拓の詩）","開拓の詩"], rankTag:"pick", scenes:["お土産"], hook:"王道の北海道土産ながら、味わいの完成度が光る一枚。", note:"3枚重ねのため食べ方には少しコツが必要" },
  { pref:"北海道", title:"あんバタサン", aliases:[], rankTag:"scene", scenes:["お土産"], hook:"個包装＆常温保存できて、会社などへのばらまき土産に大活躍。", note:"配りやすさ重視の鉄板" },
  { pref:"北海道", title:"ねこんぶだし", aliases:[], rankTag:"pick", scenes:["日常・料理"], hook:"日常の料理にすっとなじむ旨味で、毎日のキッチンに常備したくなる一本。", note:"白だし好きも注目のだし" },
  { pref:"北海道", title:"よいとまけ", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"甘みと果実感がしっかりあり、切り分けて楽しむ自宅・家族向けのお菓子。", note:"個包装ではないためおうち時間向き" },
  { pref:"北海道", title:"ジンギスカンたれ", aliases:[], rankTag:"scene", scenes:["日常・料理"], hook:"お肉や炒め物を一気に北海道気分にしてくれるコクのあるタレ。" },
  { pref:"北海道", title:"ジンギスカンキャラメル", aliases:[], rankTag:"caution", scenes:["お土産"], hook:"北海道らしさ全開のインパクト。パーティーで話題にしたい個性派キャラメル。", note:"かなり独特な風味のためリアクションは本編で" },

  { pref:"徳島", title:"すだち鯛塩ラーメン", aliases:[], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"すだち果汁を加えた瞬間に香りが引き立ち、魚介の旨味がクリアに広がる一杯。" },
  { pref:"徳島", title:"竹ちくわ", aliases:[], rankTag:"scene", scenes:["晩酌・おつまみ","自宅・ご褒美"], hook:"身近なちくわのイメージが一段上がる、弾力と風味が楽しめる一本。" },
  { pref:"徳島", title:"みまから", aliases:[], rankTag:"spicy", scenes:["日常・料理","晩酌・おつまみ"], hook:"旨味の奥に鋭い辛さが潜む、辛いもの好き注目の徳島薬味。", note:"激辛仕様のため少しずつ試すのがおすすめ" },
  { pref:"徳島", title:"ぶどう饅頭", aliases:[], rankTag:"scene", scenes:["お土産"], hook:"ほんのり優しい甘さで、落ち着いたお茶請けに合う素朴な和菓子。" },

  { pref:"山形", title:"ほわいとぱりろーる　さくらんぼ", aliases:["ほわいとぱりろーる（さくらんぼ味）","ほわいとぱりろーる"], rankTag:"pick", scenes:["自宅・ご褒美","お土産"], hook:"ふわふわスポンジとクリームの口どけが際立つロールケーキ。", note:"さくらんぼ感は控えめなのでクリーム好きに◎" },
  { pref:"山形", title:"うまいたれ", aliases:[], rankTag:"pick", scenes:["日常・料理"], hook:"鰹の旨味がしっかり効いていて、和食全般に頼れる万能だし醤油。" },
  { pref:"山形", title:"クラゲドリーム館オリジナル　からから煎餅", aliases:["からから煎餅"], rankTag:"quirky", scenes:["お土産"], hook:"黒糖の香ばしさに加えて、中から“おもちゃ”が出てくる楽しい仕掛け付き。" },
  { pref:"山形", title:"のし梅", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"少しずつ味わいたい、上品で大人っぽい梅の伝統菓子。" },
  { pref:"山形", title:"ハナブサ醤油のしょうゆの実", aliases:["しょうゆの実"], rankTag:"caution", scenes:["日常・料理"], hook:"麹の風味に独特の個性があり、合わせる料理を工夫したくなる発酵調味料。" },

  { pref:"岩手", title:"ダイナマイトソース", aliases:[], rankTag:"pick", scenes:["日常・料理","晩酌・おつまみ","spicy"], hook:"名前通りの刺激がありつつ、それ以上に圧倒的な旨味が押し寄せる一本。", note:"ピリ辛×濃厚なコクで食が進む" },
  { pref:"岩手", title:"ごま摺り団子", aliases:[], rankTag:"pick", scenes:["自宅・ご褒美","お土産"], hook:"もっちり生地の中から黒ごま蜜がとろけ出す、ご褒美感たっぷりの和スイーツ。" },
  { pref:"岩手", title:"名代　三色せんべい(南部せんべい)", aliases:["南部せんべい","三色せんべい"], rankTag:"scene", scenes:["お土産"], hook:"クッキーのような軽やかさで食べやすい定番土産。ナッツ・ごまの食べ比べも楽しい。" },
  { pref:"岩手", title:"奥州ポテト", aliases:[], rankTag:"quirky", scenes:["お土産","自宅・ご褒美"], hook:"スイートポテトの見た目ながら、カスタードを思わせるクリーミーなギャップが魅力。" },
  { pref:"岩手", title:"弁慶のほろほろ漬け", aliases:[], rankTag:"spicy", scenes:["日常・料理","晩酌・おつまみ"], hook:"もろみの風味としっかりした辛さが効いた、ご飯やお酒に少量添えたいお供。" },

  { pref:"高知", title:"南国製菓　塩けんぴ", aliases:["塩けんぴ"], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"芋けんぴの常識を覆す、絶妙な塩気と止まらない軽やかさ。" },
  { pref:"高知", title:"姫かつおスティック(ゆず)", aliases:["姫かつおスティック","かつおスティック"], rankTag:"pick", scenes:["晩酌・おつまみ","日常・料理"], hook:"完成度の高さに思わずストックしたくなる、ゆず香るお手軽かつおスティック。" },
  { pref:"高知", title:"姫かつおスティック(しょうゆ)", aliases:["姫かつおスティック","かつおスティック"], rankTag:"pick", scenes:["晩酌・おつまみ","日常・料理"], hook:"醤油の旨味が染みた、小腹満たしにも晩酌にもぴったりの一本。" },
  { pref:"高知", title:"まるかじり　しょうが", aliases:[], rankTag:"scene", scenes:["晩酌・おつまみ","日常・料理"], hook:"そのままかじれる手軽さと爽やかな風味で、おつまみや箸休めに活躍。" },
  { pref:"高知", title:"旨塩ぽん酢", aliases:[], rankTag:"pick", scenes:["日常・料理"], hook:"5種の柑橘が爽やかに香り、さっぱり感と旨味のバランスが心地よいぽん酢。" },
  { pref:"高知", title:"野根まんじゅう", aliases:[], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"餡・皮・ほんのり香る日本酒の調和が見事な、小ぶりで上品な一口まんじゅう。" },
  { pref:"高知", title:"かんざし", aliases:[], rankTag:"scene", scenes:["お土産"], hook:"しっとりした食感と安定の美味しさで、高知土産として渡しやすい焼き菓子。" },
  { pref:"高知", title:"にんにくと鰹のうま煮", aliases:[], rankTag:"scene", scenes:["日常・料理","晩酌・おつまみ"], hook:"ご飯にも料理のアレンジにも幅広く馴染む、旨味たっぷりの万能お供。" },
  { pref:"高知", title:"4連パック芋けんぴ", aliases:["芋けんぴ"], rankTag:"scene", scenes:["お土産"], hook:"小分け4連で配りやすい定番の甘み。（塩けんぴとの食べ比べもおすすめ）" },

  { pref:"山口", title:"井上商店　しそわかめ", aliases:["しそわかめ"], rankTag:"pick", scenes:["日常・料理"], hook:"ご飯のお供としての実力が光る、しそ香るしっとり食感のふりかけ。" },
  { pref:"山口", title:"三浦製麺　瓦そば", aliases:["瓦そば"], rankTag:"pick", scenes:["自宅・ご褒美"], hook:"茶そばの香ばしさとつゆの相性が抜群で、自宅で定期リピートしたくなる一皿。" },
  { pref:"山口", title:"本多屋の外郎", aliases:["ういろう","ういろう（黒糖・桜）"], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"もっちり繊細な口あたりに思わず感動する和菓子（黒糖・桜の食べ比べも◎）。" },
  { pref:"山口", title:"かまぼこ　白銀", aliases:["かまぼこ「白銀」"], rankTag:"pick", scenes:["晩酌・おつまみ","自宅・ご褒美"], hook:"料亭のお吸い物を思わせる上品な弾力で、かまぼこの印象が変わる味わい。" },
  { pref:"山口", title:"ふぐ煎餅", aliases:[], rankTag:"scene", scenes:["お土産"], hook:"小分け・価格・味のバランスが良く、職場や友人へのばらまき土産に優秀。" },
  { pref:"山口", title:"月でひろった卵", aliases:[], rankTag:"scene", scenes:["お土産"], hook:"ふんわり生地と優しいクリームで、もらって嬉しい鉄板の山口スイーツ。" },
  { pref:"山口", title:"徳山ふくセンター　とらふく刺身", aliases:["ふぐ刺し"], rankTag:"scene", scenes:["晩酌・おつまみ","自宅・ご褒美"], hook:"ポン酢ともみじおろしで、コリコリとした歯ごたえをじっくり楽しめる贅沢おつまみ。" },
  { pref:"山口", title:"ヤマカ醤油　ふぐだしポン酢", aliases:["ふぐだしポン酢"], rankTag:"scene", scenes:["日常・料理"], hook:"酸味が穏やかでふぐの風味を感じやすい、優しい口あたりのポン酢。" },
  { pref:"山口", title:"幸ふくまんじゅう", aliases:[], rankTag:"scene", scenes:["お土産"], hook:"クセがなく食べやすい、落ち着いた白あんのおまんじゅう。" },
  { pref:"山口", title:"鶏卵せんべい", aliases:[], rankTag:"caution", scenes:["自宅・ご褒美"], hook:"卵の香りと風味がかなり濃厚。卵スイーツ好きにはたまらない個性派。", note:"卵の香りが強めなため好みが分かれる場合も" },
  { pref:"山口", title:"なみなみとらふくPOTATO（のり塩味）", aliases:["とらふくPOTATO"], rankTag:"scene", scenes:["お土産"], hook:"親しみやすいのり塩フレーバーでサクッと食べられるご当地ポテト。" },
  { pref:"山口", title:"うに甚　味噌うに", aliases:["味噌うに"], rankTag:"caution", scenes:["晩酌・おつまみ","日常・料理"], hook:"濃厚なコクを持つ大人の珍味。生食よりご飯や料理のアクセント向き。", note:"独特の風味が強く大人向け" },
  { pref:"山口", title:"国産天然おつまみ　ふぐ", aliases:["おつまみふぐ"], rankTag:"scene", scenes:["晩酌・おつまみ"], hook:"手軽にふぐの旨味を楽しめるおつまみ枠。", note:"配信当日は満腹のため実食見送り" },

  { pref:"香川", title:"讃岐うどん風味棒", aliases:[], rankTag:"pick", scenes:["お土産"], hook:"うどんの出汁感とサクサク食感がクセになる、お土産に狙いたい一本。", note:"パッケージ違いの食べ比べも楽しい" },
  { pref:"香川", title:"クアトロえびチーズ", aliases:[], rankTag:"pick", scenes:["晩酌・おつまみ","お土産"], hook:"ワインに合わせたくなる華やかな高級おやつ。フレーバーごとの個性が楽しい。" },
  { pref:"香川", title:"桜かまど", aliases:["かまど（桜）"], rankTag:"scene", scenes:["お土産","自宅・ご褒美"], hook:"桜の香りがふんわり広がり、緑茶のお茶請けにぴったりな和菓子。" },
  { pref:"香川", title:"共栄食糧　食べるオリーブオイル", aliases:["食べるオリーブオイル"], rankTag:"scene", scenes:["日常・料理","spicy"], hook:"ややピリッとしたアクセントがあり、パスタやパンに合わせると映える一品。" },
  { pref:"香川", title:"UDON　AGETANーさぬき和風カレーー", aliases:["UDON AGETAN"], rankTag:"scene", scenes:["お土産"], hook:"まろやかな和風カレー味がしっかり絡んだ、食べやすい揚げスナック。" },
  { pref:"香川", title:"小豆島づくり さわやかオリーブドレッシング", aliases:["さわやかオリーブ"], rankTag:"scene", scenes:["日常・料理"], hook:"ほんのり甘めで落ち着いた味わいの、大人向けサラダドレッシング。" },
  { pref:"香川", title:"さぬき骨付鶏", aliases:["骨付き鶏"], rankTag:"spicy", scenes:["晩酌・おつまみ","自宅・ご褒美"], hook:"ジューシーな鶏の旨味と同時にしっかりしたスパイスが効いた、辛口おつまみ。", note:"かなりスパイシーな辛さのため注意" },
  { pref:"香川", title:"黒川のしょうゆ豆", aliases:["醤油豆"], rankTag:"caution", scenes:["晩酌・おつまみ"], hook:"甘辛い醤油の味付けは魅力的だが、そら豆特有のホクホク・ドライな食感が個性派。" },
  { pref:"香川", title:"オリーブサイダー", aliases:[], rankTag:"caution", scenes:["お土産"], hook:"オリーブ由来の青々しい香りがダイレクトに広がる、チャレンジャー向けの珍味ドリンク。", note:"独特な風味の感じ方には個人差があります" },

  { pref:"青森", title:"らぷる", aliases:[], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"りんごの爽やかさと生地の一体感が抜群な、りんごスイーツ好き必食の一品。" },
  { pref:"青森", title:"パティシエのりんごスティック", aliases:[], rankTag:"pick", scenes:["お土産"], hook:"しっとりパイの中にシャキッとしたりんごが詰まった、鉄板の青森土産。" },
  { pref:"青森", title:"八方汁（万能だし）", aliases:["万能だし 八方汁"], rankTag:"pick", scenes:["日常・料理"], hook:"出汁醤油として非常に扱いやすく、料理の味がスッと決まる頼れる調味料。" },
  { pref:"青森", title:"味の加久の屋 いちご煮パック", aliases:["いちご煮"], rankTag:"pick", scenes:["自宅・ご褒美"], hook:"ウニとアワビの旨味が溶け込んだ、高級料亭を思わせる上品な潮汁。" },
  { pref:"青森", title:"食べるスタミナ源たれ", aliases:["たべるスタミナ源たれ"], rankTag:"scene", scenes:["日常・料理"], hook:"具材感がゴロゴロあり、白米やお肉にのせるだけで満足感が高い食べるタレ。" },
  { pref:"青森", title:"バルサミィアップル", aliases:["バルサミアップル"], rankTag:"scene", scenes:["日常・料理"], hook:"りんごのフルーティーさで角が取れた、初心者にも取り入れやすいマイルドな酢。" },
  { pref:"青森", title:"甘精堂 昆布羊羹", aliases:["昆布羊羹"], rankTag:"quirky", scenes:["お土産"], hook:"ひと口目は昆布、後から甘い羊羹が追いかけてくる二段階のギャップが面白い。", note:"話のタネになるお土産向き" },
  { pref:"青森", title:"干し餅 角（塩味）", aliases:["干し餅（塩味）"], rankTag:"caution", scenes:["自宅・ご褒美"], hook:"水分が抜けた素朴でボソッとした伝統食ならではの食感。", note:"食べ方やアレンジ向きの個性派" },

  { pref:"愛媛", title:"生母恵夢 瀬戸内レモン", aliases:[], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"お土産センスが光る、爽やかな瀬戸内レモンの香りと生食感のしっとり焼き菓子。" },
  { pref:"愛媛", title:"旬のちゅうちゅうゼリー せとか", aliases:[], rankTag:"pick", scenes:["自宅・ご褒美","お土産"], hook:"柑橘の王様「せとか」の濃厚な果汁感をそのまま味わえる贅沢ゼリー。" },
  { pref:"愛媛", title:"あいさと 愛媛鯛めしパック", aliases:["鯛めし"], rankTag:"pick", scenes:["自宅・ご褒美"], hook:"パウチとは思えないふっくらとした鯛の旨味と完成度で、食事枠として光る一品。" },
  { pref:"愛媛", title:"ベビー母恵夢 愛媛のみかん", aliases:["ベビー母恵夢 みかん"], rankTag:"scene", scenes:["お土産"], hook:"本物のみかんの香りがしっかり感じられ、季節感も添えられる小分けスイーツ。" },
  { pref:"愛媛", title:"山田屋まんじゅう", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美","お土産"], hook:"皮の存在を忘れるほどなめらかで上品な、小ぶりサイズのこしあん玉。" },
  { pref:"愛媛", title:"坊っちゃん団子", aliases:[], rankTag:"scene", scenes:["お土産"], hook:"彩り豊かで職場にも配りやすい3色団子（特に抹茶の風味が心地よい）。" },
  { pref:"愛媛", title:"ひとくち生志ぐれ", aliases:["生志ぐれ"], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"しっかりした甘さともっちり食感が楽しめる、お茶に合う和菓子。" },
  { pref:"愛媛", title:"一六名物しょうゆ餅", aliases:["しょうゆ餅"], rankTag:"quirky", scenes:["お土産"], hook:"お餅なのにどこか“生姜焼き”を連想させる、予想外のギャップが楽しい一品。" },
  { pref:"愛媛", title:"手押しじゃこ天", aliases:["じゃこ天"], rankTag:"caution", scenes:["晩酌・おつまみ"], hook:"魚の旨味が濃いが、小骨ならではのジャリッとした食感は好みが分かれるところ。" },
  { pref:"愛媛", title:"かどやの宇和島鯛めしのタレ", aliases:["宇和島鯛めしのタレ"], rankTag:"scene", scenes:["日常・料理"], hook:"優しい味わいなので、しっかり新鮮な鯛のお刺身と卵を用意して使うのが前提。" },
  { pref:"愛媛", title:"塩みかん　完熟", aliases:["塩みかん"], rankTag:"quirky", scenes:["日常・料理"], hook:"ひと舐めで衝撃が走る強烈な塩気！料理の隠し味として真価を問われる珍味調味料。", note:"配信内で“宇宙”と評されたインパクト枠" },

  { pref:"山梨", title:"時のなる木 ソフトタイプ", aliases:["時のなる木 ソフト"], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"大切な人へのギフトや引き出物に選びたくなるほど、しっとり上品な味わい。" },
  { pref:"山梨", title:"時のなる木 ハードタイプ", aliases:["時のなる木 ハード"], rankTag:"pick", scenes:["自宅・ご褒美","お土産"], hook:"バームクーヘンの枠を超えた香ばしい焼き菓子として楽しめる実力派。" },
  { pref:"山梨", title:"プレミアム桔梗信玄餅アイス", aliases:["桔梗信玄餅アイス"], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"きなこアイス・お餅・黒蜜のバランスが心地よく、食後のデザートにぴったり。" },
  { pref:"山梨", title:"横内製麺 吉田のうどん", aliases:["吉田のうどん"], rankTag:"quirky", scenes:["自宅・ご褒美"], hook:"強いコシと赤味噌系スープの組み合わせが新鮮な、印象に残るご当地麺。" },
  { pref:"山梨", title:"くろ玉", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美","お土産"], hook:"黒糖羊羹でうぐいす餡を包んだ、上品な甘さの山梨伝統和菓子。" },
  { pref:"山梨", title:"はまなし", aliases:["はまなす（はまなし）"], rankTag:"caution", scenes:["自宅・ご褒美"], hook:"洋酒の香りがかなりしっかり効いた、お酒好き・大人向けの華やかゼリー。" },
  { pref:"山梨", title:"すりだね", aliases:[], rankTag:"spicy", scenes:["日常・料理"], hook:"風味自体は美味しいものの、少量でも火を噴くような激辛仕様の薬味。", note:"辛さ耐性に自信がある方向け" },

  { pref:"宮崎", title:"おび天", aliases:[], rankTag:"pick", scenes:["晩酌・おつまみ","自宅・ご褒美"], hook:"ほんのり甘くふわふわした食感で、練り物の概念が一段引き上がる絶品おつまみ。" },
  { pref:"宮崎", title:"洋風チーズ饅頭", aliases:[], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"サクッとした生地とチーズの甘じょっぱさが完璧な、宮崎で外せない王道お土産。" },
  { pref:"宮崎", title:"極上スパイス「喜」", aliases:[], rankTag:"pick", scenes:["日常・料理","晩酌・おつまみ"], hook:"和風の出汁感とスパイスが調和し、お肉や普段の料理を格上げする万能調味料。" },
  { pref:"宮崎", title:"宮崎レモンケーキ", aliases:[], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"レモンの爽やかさとケーキのコクが際立つ、柑橘系スイーツ好き推しの逸品。" },
  { pref:"宮崎", title:"飲むマンゴープリン", aliases:[], rankTag:"scene", scenes:["お土産","自宅・ご褒美"], hook:"クセがなくトロトロの口あたり。贈り物にしても話題になるリッチなドリンク。" },
  { pref:"宮崎", title:"ゴボチ", aliases:[], rankTag:"pick", scenes:["晩酌・おつまみ","お土産"], hook:"ごぼうの香ばしさと食感がダイレクトに活きた、まとめ買いしたくなるスナック。" },
  { pref:"宮崎", title:"おひさまチーズまんじゅう", aliases:[], rankTag:"scene", scenes:["晩酌・おつまみ"], hook:"甘さ控えめのお食事系寄りで、ワインなどのお酒とも相性が良いチーズ饅頭。" },
  { pref:"宮崎", title:"チーズ饅頭塩キャラメル", aliases:["チーズ饅頭 塩キャラメル"], rankTag:"quirky", scenes:["お土産"], hook:"王道のチーズ饅頭とはひと味違う、キャラメル風味の変わり種スイーツ。" },
  { pref:"宮崎", title:"へべす地サイダー", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"角のないまろやかな柑橘の酸味で、ゴクゴク飲めるさっぱり系サイダー。" },
  { pref:"宮崎", title:"宮崎キャビア1983", aliases:["キャビア＆ウォッカ"], rankTag:"scene", scenes:["晩酌・おつまみ","自宅・ご褒美"], hook:"生臭さが少なく、トロサーモンとイクラを合わせたような濃厚な旨味を体験できる贅沢品。" },
  { pref:"宮崎", title:"J.CAVIARウォッカ", aliases:["キャビア＆ウォッカ"], rankTag:"scene", scenes:["晩酌・おつまみ"], hook:"フルーティーな香りで飲みやすく、キャビアと合わせて特別な晩酌に。" },
  { pref:"宮崎", title:"肉巻きおにぎり", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"脂っこさ控えめであっさり食べられ、噛みごたえのあるお肉が特徴。" },
  { pref:"宮崎", title:"チキン南蛮たれ", aliases:[], rankTag:"scene", scenes:["日常・料理","spicy"], hook:"甘みしっかり（甘め寄り）にわずかなピリ辛が効いた、家庭で使いやすいタレ。" },
  { pref:"宮崎", title:"宮崎マンゴー大福", aliases:[], rankTag:"caution", scenes:["お土産"], hook:"和のあんこと南国マンゴーを合わせた意欲作。味の相性は好みが分かれるところ。" },
  { pref:"宮崎", title:"これまでにない卵かけご飯が食べられるようになる醤油", aliases:["卵かけご飯醤油"], rankTag:"quirky", scenes:["日常・料理"], hook:"名前のイメージとは異なり、さっぱりしたポン酢寄りの酸味が特徴的な一本。" },

  { pref:"宮城", title:"牛タン仙台ラー油", aliases:["仙台牛タンラー油","仙台牛タンラー油（陣中）"], rankTag:"pick", scenes:["日常・料理","晩酌・おつまみ"], hook:"お肉のゴロゴロ感と旨味が段違いで、食卓にあると毎日のご飯が楽しみになる名品。" },
  { pref:"宮城", title:"ずんだシェイク", aliases:[], rankTag:"pick", scenes:["自宅・ご褒美"], hook:"ずんだの甘さと爽やかな飲み口が心地よく、冷凍庫にストックしたくなる美味しさ。" },
  { pref:"宮城", title:"チーズボール", aliases:[], rankTag:"pick", scenes:["晩酌・おつまみ"], hook:"はんぺんのようにふんわりしたかまぼこと、とろけるチーズが最高のおつまみ。" },
  { pref:"宮城", title:"喜久福（ずんだ生クリーム）", aliases:["喜久福"], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"やわらかなお餅・餡・クリームが一体となった大福。（ずんだ・抹茶・ほうじ茶の食べ比べも◎）" },
  { pref:"宮城", title:"喜久福（抹茶生クリーム）", aliases:["喜久福"], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"ほろ苦い抹茶クリームと餡が上品に溶け合う和洋スイーツ。" },
  { pref:"宮城", title:"喜久福（ほうじ茶生クリーム）", aliases:["喜久福"], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"香り高いほうじ茶の風味が特に際立つ、お茶好きにはたまらない一品。" },
  { pref:"宮城", title:"萩の月", aliases:["萩の月（本物）"], rankTag:"scene", scenes:["お土産"], hook:"ふんわり生地となめらかカスタードが安定の美味しさを誇る、鉄板中の鉄板土産。" },
  { pref:"宮城", title:"ふかひれ濃縮スープ", aliases:["ふかひれスープ"], rankTag:"scene", scenes:["自宅・ご褒美","日常・料理"], hook:"おうちで手軽に中華コースの雰囲気を味わえる、とろみと旨味豊かなスープ。" },
  { pref:"宮城", title:"ずんだ餅", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"枝豆の青臭さが抑えられ、お餅の柔らかさと優しい甘さが楽しめる伝統菓子。" },
  { pref:"宮城", title:"くるみゆべし", aliases:[], rankTag:"scene", scenes:["お土産"], hook:"くるみの香ばしさとモチモチ生地の安定感で、落ち着いたお土産にぴったり。" },
  { pref:"宮城", title:"笹かまぼこ（馬上かまぼこ店）", aliases:["笹かまぼこ"], rankTag:"scene", scenes:["晩酌・おつまみ"], hook:"プリプリした弾力と魚の旨味が楽しめる、王道のご当地かまぼこ。" },
  { pref:"宮城", title:"浦上和子のしそ巻き", aliases:["しそ巻き"], rankTag:"spicy", scenes:["日常・料理","晩酌・おつまみ"], hook:"味噌のコクは美味しいものの、七味の辛さが喉にしっかり来る大人向けのお供。", note:"ピリッと辛い七味仕立て" },
  { pref:"宮城", title:"よっちゃんなんばん", aliases:["よっちゃんなんばん"], rankTag:"spicy", scenes:["日常・料理"], hook:"かなり辛口なので、豚肉やホイル焼きなどの料理のアクセントとして活躍。", note:"辛味が強いため少量ずつが◎" },
  { pref:"宮城", title:"ほや味付", aliases:["味付きほや"], rankTag:"caution", scenes:["晩酌・おつまみ"], hook:"海の珍味ならではの非常に個性的な風味が強く、お酒好きな玄人向け。", note:"独特のクセが強いため好みを選びます" },

  { pref:"佐賀", title:"いかしゅうまい", aliases:["いかしゅうまい（萬坊）"], rankTag:"pick", scenes:["自宅・ご褒美","晩酌・おつまみ"], hook:"イカの旨味とふんわり食感が際立ち、迷ったらまず手に取ってほしい名物。" },
  { pref:"佐賀", title:"さが錦", aliases:[], rankTag:"pick", scenes:["お土産"], hook:"山芋入り浮島とバウムクーヘンの調和が美しく、お土産としての風格ある銘菓。" },
  { pref:"佐賀", title:"ドライブイン鳥 うまいたれ", aliases:[], rankTag:"pick", scenes:["日常・料理"], hook:"コクとキレが抜群で、焼いたお肉や野菜にそのままかけたくなる絶品タレ。" },
  { pref:"佐賀", title:"ドライブイン鳥 鳥スープ", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"フリーズドライとは思えない優しい鶏の旨味が染み渡り、深夜の作業中にも◎。" },
  { pref:"佐賀", title:"ドライブイン鳥 鳥めしの素", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美","日常・料理"], hook:"鶏油の甘みとしっかりした具材感が楽しめる、満足度の高い炊き込みご飯の素。" },
  { pref:"佐賀", title:"白玉饅頭", aliases:[], rankTag:"quirky", scenes:["自宅・ご褒美"], hook:"冷たいままよりレンジで少し温めると、食感と甘みが一気に引き立つ化け方注目の一品。" },
  { pref:"佐賀", title:"いかチーズボール", aliases:[], rankTag:"scene", scenes:["晩酌・おつまみ"], hook:"イカの弾力ある食感とチーズの塩気がマッチした、おつまみ向きの味わい。" },
  { pref:"佐賀", title:"逸口香", aliases:[], rankTag:"quirky", scenes:["自宅・ご褒美"], hook:"中は空洞なのに黒糖の風味がふわっと香り、なぜか後を引く素朴な伝統菓子。" },
  { pref:"佐賀", title:"ポリポリむつごろう", aliases:[], rankTag:"quirky", scenes:["晩酌・おつまみ"], hook:"見た目のインパクト抜群！ほんのり苦味があり、お酒のお供に話題になる珍味。" },
  { pref:"佐賀", title:"わらすぼ醤油煮", aliases:["わらすぼの醤油煮"], rankTag:"caution", scenes:["晩酌・おつまみ"], hook:"珍魚ならではのワイルドなほろ苦さと小骨感があり、ディープな珍味好き向け。" },

  { pref:"千葉", title:"ピーナツキング", aliases:["ピーナッツキング"], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"甘じょっぱさと香ばしさのバランスが秀逸な、千葉の落花生スイーツ代表格。" },
  { pref:"千葉", title:"マッシュルームイチバン", aliases:[], rankTag:"pick", scenes:["日常・料理","晩酌・おつまみ"], hook:"洋風のアヒージョやエスカルゴを思わせる濃厚な旨味で、バゲットにも合う万能瓶詰め。" },
  { pref:"千葉", title:"ぴーなっつ最中", aliases:[], rankTag:"pick", scenes:["お土産"], hook:"落花生の形も可愛く、餡のコクが世代を問わず喜ばれる定番の千葉土産。" },
  { pref:"千葉", title:"なごみるく", aliases:["なごみみるく"], rankTag:"scene", scenes:["お土産","自宅・ご褒美"], hook:"とてもミルキーで優しい甘さが広がる、和洋折衷の隠れた注目スイーツ。" },
  { pref:"千葉", title:"ピーナツ王子 塩レモン", aliases:["ピーナッツ王子（塩レモン）","ピーナッツ王子"], rankTag:"quirky", scenes:["晩酌・おつまみ","お土産"], hook:"香りは控えめなのに口に入れた瞬間爽やかなレモンが広がる、お酒に合うスナック。" },
  { pref:"千葉", title:"ふたいろ羹 林檎", aliases:[], rankTag:"quirky", scenes:["お土産","自宅・ご褒美"], hook:"見た目は羊羹なのに、食べるとまるでアップルパイのような味わいの面白い一品。" },
  { pref:"千葉", title:"ピーナツクイーン", aliases:["ピーナッツクイーン"], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"くるみの風味も効いた、濃厚でしっかり甘い洋菓子系パイ。" },
  { pref:"千葉", title:"ネギイチバン", aliases:[], rankTag:"scene", scenes:["日常・料理","spicy"], hook:"ほどよいピリ辛とネギの旨味がたっぷり詰まった、コスパ優秀な万能調味料。" },
  { pref:"千葉", title:"スマイルピーナツキングジュニア", aliases:["スマイルピーナッツキングジュニア"], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"味は絶品ながら、かなり大きめ＆ザクッと硬めなのでおうちでじっくり食べるのが◎。" },
  { pref:"千葉", title:"ピーナッツみそまんじゅう", aliases:[], rankTag:"quirky", scenes:["お土産"], hook:"千葉の定番「みそピー」を思わせる、甘じょっぱさがクセになるおまんじゅう。" },
  { pref:"千葉", title:"マックスコーヒー", aliases:[], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"練乳がしっかり効いた、昔から変わらないインパクト大の濃厚甘口コーヒー。" },
  { pref:"千葉", title:"ピーナツペーストドレッシング", aliases:["ピーナッツペーストドレッシング"], rankTag:"caution", scenes:["日常・料理"], hook:"ピーナッツ感よりも酸味がしっかり効いた、さっぱりごまドレ風の味わい。" },
  { pref:"千葉", title:"殻付き塩ゆでおおまさり", aliases:["ゆでらっかせい","おおまさり"], rankTag:"caution", scenes:["晩酌・おつまみ"], hook:"大粒の塩ゆで落花生ならではの土の香りとシャキシャキ食感は、好みが分かれる玄人向け。" },

  { pref:"福岡", title:"チロリアン", aliases:[], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"サクッと香ばしいロールクッキーと滑らかクリームの完成度が光る定番福岡菓子。" },
  { pref:"福岡", title:"小倉百年蔵のソース 合馬たけのこ ごまとわさび", aliases:["合馬たけのこ ごまとわさび"], rankTag:"pick", scenes:["日常・料理"], hook:"たけのこの食感とごま・わさびの風味が調和した、食卓に常備したくなる推し調味料。" },
  { pref:"福岡", title:"梅の香ひじき", aliases:[], rankTag:"pick", scenes:["日常・料理","お土産"], hook:"ひじきのふっくらシャキシャキ食感と梅の爽やかさが抜群な、センスの光るご飯のお供。" },
  { pref:"福岡", title:"あごだし入り白だし", aliases:[], rankTag:"scene", scenes:["日常・料理"], hook:"一般的な白だしより深みとコクがあり、日々のうどんや煮物に重宝する一本。" },
  { pref:"福岡", title:"博多めんたい玉子焼", aliases:["出し巻き明太子","明太卵焼き"], rankTag:"scene", scenes:["自宅・ご褒美","晩酌・おつまみ"], hook:"切ると出汁がじゅわっと溢れ出す、自宅土産や晩酌のおかずにぴったりの玉子焼き。" },
  { pref:"福岡", title:"にわかせんぺい", aliases:[], rankTag:"scene", scenes:["お土産"], hook:"優しい卵の甘さとサクッと食感に加え、お面付きで盛り上がる博多の定番土産。" },
  { pref:"福岡", title:"旬海王(有明海苔)", aliases:["旬海王 有明海苔"], rankTag:"pick", scenes:["日常・料理","自宅・ご褒美"], hook:"口どけと磯の香りが格別で、高級料亭の一皿を思わせる贅沢な有明海苔。" },
  { pref:"福岡", title:"水たき卵スープ", aliases:["華味鳥 水たき卵スープ"], rankTag:"scene", scenes:["自宅・ご褒美"], hook:"丁寧に引いた鶏出汁の旨味がじんわり広がる、優しい味わいの卵スープ。" },
  { pref:"福岡", title:"からかもん", aliases:["辛子高菜"], rankTag:"spicy", scenes:["日常・料理","晩酌・おつまみ"], hook:"高菜のシャキシャキ食感とキレのある辛さが心地よい、ご飯や麺に合う辛子高菜。" },
  { pref:"福岡", title:"めんべい プレーン", aliases:[], rankTag:"spicy", scenes:["お土産","晩酌・おつまみ"], hook:"魚介の旨味は濃いものの、後味にしっかりとした辛味が残る大人のおせんべい。", note:"見た目より辛さが後から来るタイプ" },
  { pref:"福岡", title:"ふくやラスク ガーリックめんたい味", aliases:[], rankTag:"spicy", scenes:["晩酌・おつまみ"], hook:"ガーリックと明太の風味でお酒が進むお食事系ラスク（後味はやや辛め）。" },
  { pref:"福岡", title:"ふくやラスク シュガーめんたい味", aliases:[], rankTag:"quirky", scenes:["お土産"], hook:"シュガーの甘さと明太子の辛さが同時に押し寄せる、脳が驚く不思議な辛甘味！", note:"未体験のギャップをぜひ動画で" },

  { pref:"奈良", title:"柿バター", aliases:["柿バター（柿の専門）","柿の専門 柿バター"], rankTag:"pick", scenes:["日常・料理","自宅・ご褒美","お土産"], hook:"本物の柿以上に濃い果実味とバターの芳醇さが広がる、感動レベルの一瓶。そのままでも完成されたリッチな美味しさ！", note:"甘い系のお供として特に絶賛された一品" },
  { pref:"奈良", title:"まほろば大仏プリン", aliases:["まほろば大仏プリン（大・小）","大仏プリン","まほろば大仏プリン 大","まほろば大仏プリン 小"], rankTag:"pick", scenes:["お土産","自宅・ご褒美"], hook:"「大」は卵感しっかりのレトロ系、「小」は生クリーム感たっぷりのトロトロ系！ほろ苦カラメルとの相性も抜群。", note:"大小で食感がガラッと変わるので食べ比べも◎" },
  { pref:"奈良", title:"御城之口餅", aliases:["御城之口餅（おしろのくちもち）","おしろのくちもち"], rankTag:"pick", scenes:["自宅・ご褒美","お土産"], hook:"お餅がしっかり伸びて柔らかく、青大豆入り餡が軽やかで一口サイズで食べやすい和菓子。", note:"個包装ではないため自宅用・ご家族向けにおすすめ" },
  { pref:"奈良", title:"柿の葉寿司", aliases:["柿の葉寿司（冷凍・5種入り）","冷凍柿の葉寿司"], rankTag:"pick", scenes:["自宅・ご褒美","お土産"], hook:"臭みがまったくなく、具入りの酢飯が美味しい名物。特にサバの美味しさが圧倒的で、柿の葉茶との相性も抜群！", note:"海老はちらし寿司を思わせる上品な味わい" },
  { pref:"奈良", title:"秋桜（コスモス）ドレッシング", aliases:["秋桜ドレッシング","コスモスドレッシング","サンドイッチ食堂Tororii 秋桜","秋桜（コスモス）ドレッシング（藤原京彩りめぐり）"], rankTag:"pick", scenes:["日常・料理","お土産"], hook:"可愛いボトル入りで、人参の泥臭さがない爽やか＆甘めの味わい。葉物野菜やサンドイッチ、鶏肉にもよく合います。", note:"100mlの使い切りやすいサイズ感も魅力" },
  { pref:"奈良", title:"柿の葉茶", aliases:["柿の葉茶（柿の専門）","柿の専門 柿の葉茶"], rankTag:"quirky", scenes:["日常・料理","自宅・ご褒美"], hook:"単体だと薬草やトクホ系のような不思議な風味ですが、柿の葉寿司や和菓子と合わせた瞬間に「必須アイテム」になる名脇役！", note:"お財布に優しい手頃な価格もポイント" },
  { pref:"奈良", title:"柿もなか", aliases:["柿最中"], rankTag:"quirky", scenes:["お土産"], hook:"餡子ではなく水飴でまとめられたフルーティーな中身が新鮮！柿の甘さというより柚子の爽やかな香りが印象的。", note:"皮が薄く割れやすいため、持ち運びや配り用は注意" },
  { pref:"奈良", title:"わらび餅", aliases:["わらび餅（千壽庵吉宗）","千壽庵吉宗 わらび餅","生わらび餅"], rankTag:"caution", scenes:["自宅・ご褒美"], hook:"レンジで温めた「ぷるんぷるん」食感はユニークながら、米酢の酸味や抹茶の風味が個性派な大人向けの味わい。", note:"定番の甘さを求める方や配り土産には少し好みを選びます" },
  { pref:"奈良", title:"きざみごった奈良漬け", aliases:["きざみ奈良漬け","奈良漬け","ごった奈良漬け"], rankTag:"caution", scenes:["日常・料理","晩酌・おつまみ"], hook:"酒粕のアルコール感がしっかり強めの玄人向け。刻まれているためクリームチーズと合わせたり、炒め物やカレーの隠し味に便利！", note:"お酒が苦手な方はご注意を（料理アレンジ向き）" }
];
