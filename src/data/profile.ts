export const profile = {
  name: "干川 未来",
  nameEn: "Mirai Hoshikawa",
  // \n で改行、{ } で囲んだ語句は途中で折り返さない（BioText）
  bio: "{高専で}{電子メディア工学を}{学んだのち}{筑波大学に編入。}\n{現在は}{同大学院で}{サイバニクス研究室に}{所属。}\n{マルチモーダル生体情報を}{用いた}{支援ロボットの}{研究を}{行いながら、}{インタラクティブアートや}{ライブ演出など、}{研究と表現を}{横断する}{制作を}{続けている。}",
  university: "筑波大学大学院 知能機能システム学位プログラム 2年",
  labs: [
    "サイバニクス研究室（システム情報系）",
    "日本財団HUMAIプログラム GS枠採択（Sメンバー）",
    "富山文化財団 第8期奨学生",
  ],
  email: "hoshikawa.cps@gmail.com",
  hometown: "群馬県草津町",
  hobbies: ["アニメ鑑賞", "カメラ", "旅行", "物作り"],
  axes: [
    {
      label: "Research / 研究",
      description: "マルチモーダル生体情報 × ロボット、QOL向上",
    },
    {
      label: "Entertainment / エンタメ",
      description: "インタラクティブアート、ライブ演出、XR体験",
    },
    {
      label: "Implementation / 実装",
      description: "配信・演出統合システム、現場運用",
    },
  ],
  /**
   * 会社・組織との関わり。Affiliation ブロック内に小さく併記する。
   * detail は About 詳細ページ（/about）でのみ表示する活動内容。
   */
  experiences: [
    {
      company: "株式会社Abstract Engine - Rhizomatiks",
      role: "R&D アルバイト",
      detail:
        "メディアアートやライブ演出のR&D補助として、プロダクトの組み立て・回路製作から、イベントの設営・運営までを担当。",
    },
    {
      company: "CYBERDYNE株式会社",
      role: "R&D アルバイト",
      detail:
        "ロボットを中心としたR&D補助として、CAD設計・回路設計から開発環境の構築までを担当。",
    },
    {
      company: "株式会社しびっくぱわー",
      role: "配信テクニカル（長期インターン）",
      detail:
        "つくば拠点のイベント企画・ハイブリッド配信会社で、配信現場のテクニカルを担当。映像・音響・照明をまとめて受け持ち、スタートアップ系イベントの配信運用を継続的に支えている。",
    },
    {
      company: "戦略的イノベーション創造プログラム（SIP）",
      role: "HCPS融合システム化基礎技術開発 リサーチアシスタント",
      detail: "",
    },
  ],
  /** 所属企業（About詳細ページにロゴ入りリンクカードで表示） */
  companies: [
    {
      name: "Rhizomatiks",
      role: "R&D アルバイト",
      url: "https://rhizomatiks.com/",
      image: "/images/companies/rhizomatiks.png",
    },
    {
      name: "CYBERDYNE",
      role: "R&D アルバイト",
      url: "https://www.cyberdyne.jp/",
      image: "/images/companies/cyberdyne.png",
    },
    {
      name: "しびっくぱわー",
      role: "配信テクニカル（長期インターン）",
      url: "https://civicpower.jp/",
      image: "/images/companies/civicpower-logo.png",
    },
  ],
  /**
   * カテゴリ別の経歴・実績。
   */
  history: {
    // 学歴（日付なし・新→旧）
    education: [
      "筑波大学大学院 知能機能システム学位プログラム 在学",
      "筑波大学 工学システム学類 卒業（工学）",
      "筑波大学 工学システム学類 編入学",
      "群馬工業高等専門学校 電子メディア工学科 卒業",
    ],
    // 受賞・奨学・採択（新→旧）
    honors: [
      {
        date: "2026.11",
        text: "HAI '26 Best Poster Award（BAKEBAKE: Making Ambiguous Experiences Visible through Generative Yōkai、共著）",
        url: "https://doi.org/10.1145/3841580.3845680",
      },
      {
        date: "2026.07",
        text: "アート＆テクノロジー東北 2026 最優秀賞（Relational Coral）",
      },
      {
        date: "2026.07",
        text: "アート＆テクノロジー東北 2026 優秀賞（Augmented Hanahuda）",
      },
      {
        date: "2026–",
        text: "富山文化財団 第8期奨学生 採択",
      },
      {
        date: "2026.06–",
        text: "日本財団 HUMAIプログラム GS枠（Giant Step）Sメンバー",
        url: "https://zen.ac.jp/humai",
      },
      {
        date: "2019–2021",
        text: "公益財団法人 川村育英会 奨学生 採択",
        url: "https://kawamura-ikueikai.or.jp/",
      },
    ],
    // 研究発表（引用形式・任意でリンク）
    publications: [
      {
        date: "2027.02",
        text: "Mirai Hoshikawa, Riri Ikebe, Hiroki Ichikura, Kosuke Shimizu, “Bakebake XR: Returning Archived Yokai Legends to the Body,” IEEE VR 2027 XR Gallery, 2027. (Accepted)",
        url: "https://bakebake.org/activities/ieee-vr-2027.html",
      },
      {
        date: "2027.01",
        text: "Mirai Hoshikawa, Akira Uehara, Yoshiyuki Sankai, Hiroaki Kawamoto, “Development of Cybernic Master-Remote System Controlled by Multimodal Vital Information,” Proceedings of the 2027 IEEE/SICE International Symposium on System Integrations (SII), 2027. (Accepted)",
      },
      {
        date: "2026.12",
        text: "Kosuke Shimizu, Riri Ikebe, Hiroki Ichikura, Mirai Hoshikawa, “Naming the Inexplicable: A Generative Apparatus for Rehearsing Yōkai-Making in Compressed Communal Time,” SIGGRAPH Asia 2026 Art Papers, 2026年12月.",
        url: "https://doi.org/10.1145/3829215.3843681",
      },
      {
        date: "2026.11",
        text: "Kosuke Shimizu, Riri Ikebe, Hiroki Ichikura, Mirai Hoshikawa, “BAKEBAKE: Making Ambiguous Experiences Visible through Generative Yōkai,” Proceedings of the 14th International Conference on Human-Agent Interaction (HAI '26), ACM, 2026年11月. (Best Poster Award)",
        url: "https://doi.org/10.1145/3841580.3845680",
      },
      {
        date: "2026.11",
        text: "池辺莉々, 一倉弘毅, 干川未来, 清水紘輔, “デジタルアーカイブを基盤とした不可解な体験の記述に向けた妖怪生成システムの開発：生成AIと妖怪・怪異データベースを用いた実践と課題,” デジタルアーカイブ学会誌, Vol. 10, No. s2, pp. s59–s62, 2026年11月.",
        url: "https://doi.org/10.24506/jsda.10.s2_s59",
      },
      {
        date: "2026.08",
        text: "Kosuke Shimizu, Hiroki Ichikura, Riri Ikebe, Mirai Hoshikawa, “From Point Anchors to Geospatial Support: A Resolution-Aware Representation of Toponymic and Non-Toponymic Place Evidence in a Japanese Yokai Archive,” Int. Arch. Photogramm. Remote Sens. Spatial Inf. Sci., L-4/W1-2026, pp. 283–290, 2026年8月.",
        url: "https://doi.org/10.5194/isprs-archives-L-4-W1-2026-283-2026",
      },
      {
        date: "2025.12",
        text: "一倉弘毅, 清水紘輔, 干川未来, 池辺莉々, “没入型技術とAIを活用した妖怪のインタラクティブなデジタルプラットフォーム『ばけばけXR』の取り組み,” デジタルアーカイブ学会誌, 9巻, 2025.",
        url: "https://www.jstage.jst.go.jp/article/jsda/9/s2/9_s226/_article/-char/ja",
      },
      {
        date: "2025.09",
        text: "干川未来, 上原皓, “少人数体制での配信操作を支援する演出統合インターフェースの開発と評価,” 第30回 日本バーチャルリアリティ学会大会, 2025年9月.",
        url: "https://conference.vrsj.org/ac2025/program/doc/2B2-07.pdf",
      },
      {
        date: "2025.01",
        text: "Akira Uehara, Mirai Hoshikawa, Kazutomo Baba, Andrey Mikhailov, Hiroaki Kawamoto, Yoshiyuki Sankai, “Study on Robotic Cell Culture Systems for Autonomous Cultivation of Fibroblast Cells,” Proceedings of the 2025 IEEE/SICE International Symposium on System Integrations (SII), pp.259–264, 2025.",
        url: "https://ieeexplore.ieee.org/document/10870591",
      },
    ],
    // 展示（新→旧）
    exhibitions: [
      {
        date: "2026.07",
        text: "アート＆テクノロジー東北 2026（Relational Coral・最優秀賞）",
      },
      {
        date: "2026.07",
        text: "アート＆テクノロジー東北 2026（Augmented Hanahuda・優秀賞）",
      },
      {
        date: "2026.02",
        text: "妖怪EXPO 2026（ばけばけXR）",
        url: "https://www.yokaiexpo.com/#booth",
      },
      { date: "2025.12", text: "XR Kaigi 2025（ばけばけXR）" },
      { date: "2025.11", text: "XR meet up aichi（ばけばけXR）" },
      { date: "2025.08", text: "TOKYO NODE XRハッカソン（ばけばけXR）" },
      { date: "2025.08", text: "Tsukuba connect #79（Vital Room / ばけばけXR）" },
      {
        date: "2023.10",
        text: "干川未来「音浮」J-WAVE INNOVATION WORLD FESTA 2023",
        url: "https://www.j-wave.co.jp/iwf2023/",
      },
    ],
    // 配信・現場運用
    operations: {
      summaryCount: "180+",
      summaryNote: "配信現場数（2026/06/19時点）",
      // 継続・定期で運用している配信現場
      venues: [
        { text: "毎週水曜 つくばスタートアップパーク イベント", url: "https://tsukuba-stapa.jp/" },
        { text: "毎週木曜 Venture Café Tokyo Thursday Gathering", url: "https://venturecafetokyo.org/programs/thursday-gathering/" },
        { text: "産総研 オープンイノベーションの社会実装戦略", url: "https://www.aist-solutions.co.jp/events_webinars/page000196/" },
        { text: "防災科研（NIED）セミナー配信" },
        { text: "GTIE イベント配信 @CiC Tokyo" },
        { text: "水夜サイエンスカフェ 2024", url: "https://co-en.space/co-event/1689/" },
        { text: "Business Challenge Program（県北BCP）", url: "https://civicpower.jp/bcp/" },
        { text: "県北 Business Start School（県北BSS）" },
      ],
      // 自作の配信システムを運用した主なイベント（新→旧）
      highlights: [
        { date: "2025.12", text: "Business Challenge Program（県北BCP）最終発表" },
        { date: "2025.10", text: "Hello, Business Summit 2025 Autumn" },
        { date: "2025.05", text: "ROCKET PITCH NIGHT ULTIMATE", url: "https://prtimes.jp/main/html/rd/p/000000045.000060032.html" },
        { date: "2025.03", text: "NEP事業ピッチイベント「NEP-Lab（ねぷらぼ）2025」", url: "https://www.nedo.go.jp/events/CA_100288.html" },
        { date: "2025.01", text: "ROCKET PITCH NIGHT IBARAKI 2025", url: "https://prtimes.jp/main/html/rd/p/000000039.000060032.html" },
        { date: "2025.01", text: "Business Challenge Program（県北BCP）最終発表" },
      ],
    },
  },
};
