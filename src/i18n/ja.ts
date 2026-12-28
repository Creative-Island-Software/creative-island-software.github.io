import type { Dictionary } from "./types"

export const ja: Dictionary = {
  meta: {
    title: "Creative Island Software · アカウント不要のシンプルなアプリ",
    description:
      "Creative Island Software:アカウント不要で、シンプルで美しいモバイルアプリ。チリの Bastián Berríos が開発した Kaizen、Toki、Danjiki、Kakeibo。",
  },
  nav: { label: "メイン", about: "概要", projects: "アプリ", contact: "お問い合わせ", collabs: "プロジェクト" },
  hero: {
    eyebrow: "個人開発 · チリ",
    titleLine1: "シンプルで、",
    titleLine2: "美しく、アカウント不要。",
    ctaProjects: "アプリを見る",
    ctaContact: "お問い合わせ",
    iconsLabel: "私のアプリ",
  },
  about: {
    title: "概要",
    paragraphs: [
      "チリ出身の情報工学エンジニア(Ingeniero Civil Informático)、Bastián Berríos です。ソフトウェアとゲーム開発で5年以上の経験があります。Creative Island Software は私の個人スタジオで、シンプルで美しく、プライバシーを大切にするアプリを作る小さな島です。",
      "要件定義、設計、プログラミング、テスト、保守まで、製品開発の全工程に携わってきました。アプリは React、TypeScript、Tauri で作られており、アカウントは不要で、データは端末の中だけに保存されます。",
      "Creative Island Software という名前は、大学1年のとき、授業で架空の会社を作った際に生まれました。プロジェクトを実現するには名前と苗字が必要だと、ずっと考えてきました。近いうちに、これを本当の会社にすることが目標です。",
    ],
    values: [
      { title: "アカウント不要", text: "アプリを開けばすぐ使えます。登録もパスワードも不要です。" },
      { title: "データは端末の中に", text: "すべてローカルに保存。独自のサーバーはありません。" },
      { title: "心を込めて", text: "丁寧で分かりやすく、気が散らないデザイン。" },
    ],
  },
  projects: {
    title: "アプリ",
    intro: "React、TypeScript、Tauri で作ったアプリ。Android ではネイティブ層も使っています。",
    published: "公開中",
    development: "開発中",
    play: "Google Play で見る",
    allOnPlay: "Google Play ですべてのアプリを見る",
    zoom: "拡大:{alt}",
    close: "閉じる",
    chipsLabel: "プラットフォームと技術",
    shotAlt: "{app}:スクリーンショット {n}",
  },
  collabs: {
    title: "プロジェクト",
    intro: "プログラマーとして携わったゲーム、インタラクティブ作品、ソフトウェアです。",
    visit: "プロジェクトを見る",
    credit: "ゲームの公式画像。© 各権利者。",
    creditCapture: "プロジェクトの動画から切り出した画像です。",
    independent: "個人プロジェクト",
    items: {
      "empresa-agricola": {
        role: "制作・開発",
        description:
          "農業会社の従業員台帳を管理するデスクトップアプリ。何千もの Word 契約書に散らばっていたデータを、1人につき1件の記録に整理します。氏名や RUT（チリの身分番号）での検索、CSV の読み込みと書き出し、自動バックアップに対応。インターネットなしで動作します。",
        credit: "画面はスペイン語です。スクリーンショットに写っている人物は架空です。",
      },
      "under-roots": {
        role: "開発（Godot）",
        description:
          "アクションとステルスの要素を持つ3Dコレクタソンのプラットフォーマー。レトロな雰囲気とモダンな動きが特徴です。プラットフォームの挙動と物理、状態管理つきのチェックポイントシステム、インタラクションとプレイヤー操作の仕組みを開発しました。",
      },
      "tormented-souls": {
        role: "ゲームプログラマー",
        description:
          "ジャンルの名作に着想を得た、固定カメラのサバイバルホラーアドベンチャー。Steam で配信中です。プログラミングを担当しました。",
      },
      "revenant-souls": {
        role: "リードプログラマー／ゲームデザイン",
        description:
          "2Dオープンワールドのサバイバル＆探索ゲーム。永久死と、犠牲と引き換えの復活が特徴です。開発をリードし、ゲームデザインドキュメント（GDD）の作成、チームミーティングの運営、計画の支援、新しいメカニクスの設計を担当しました。",
      },
      "museo-corbeta-esmeralda": {
        role: "チームリーダー兼プログラマー（Unity）",
        description:
          "コルベタ・エスメラルダ博物館向けのインタラクティブ展示。チリの海と港をテーマにしたアニメーション、地図、アクティビティで構成されています。少人数のチームを率い、クライアントと打ち合わせて範囲を定めました。",
      },
      "toro-de-piedra": {
        role: "チームリーダー兼プログラマー（Unity）",
        description:
          "ワイン「Toro de Piedra」向けの Kinect を使った体験型アクティビティ。参加者は画面の前でブドウを踏んで楽しみました。少人数のチームを率い、クライアントと打ち合わせて範囲を定めました。",
      },
      "dr-panda-school": {
        role: "プログラマー（移植）",
        description:
          "Dr. Panda の子ども向けゲームのウェブ版。Unity（C#）から Cocos Creator（TypeScript）への移植に参加しました。",
      },
    },
  },
  contact: {
    title: "お問い合わせ",
    introGithub: "GitHub で他の作品もご覧いただけます。",
    introEmail: "アプリについてのご質問やご意見はこちらへ。",
    github: "GitHub · bbastiann",
  },
  footer: { country: "チリ", privacy: "プライバシーポリシー" },
  apps: {
    motivzen: {
      tagline: "毎日ひとつ、ストア派の言葉",
      description:
        "ストア哲学に着想を得た短く力強い言葉を、毎日アプリとホーム画面ウィジェットでお届け。マルクス・アウレリウス、セネカ、エピクテトスなどの引用、オリジナルの格言、毎日のリマインダー（任意）、8言語対応。",
    },
    aguita: {
      tagline: "水分補給を忘れないためのアプリ",
      description:
        "コップ1杯をワンタップで記録し、1日の目標までの進み具合を確認できます。履歴、連続記録、毎日の水分補給の豆知識つき。指定した時間帯のやさしいリマインダーと、ホーム画面ウィジェットつき。",
    },
    kaizen: {
      tagline: "毎日、少しずつ良くなる",
      description:
        "ミニマルで居心地のいい習慣トラッカー。毎日のリストをチェックし、連続記録を伸ばし、週・月・年ごとの進捗を確認できます。やめたい習慣、色分けカテゴリ、ホーム画面ウィジェットにも対応。",
    },
    toki: {
      tagline: "落ち着いて勉強できるポモドーロ",
      description:
        "くつろげる雰囲気の集中タイマー。ポモドーロ、カウントダウン、ストップウォッチに対応し、デジタル・リング・アナログの時計、ライト/ダークテーマ、集中セッションの統計を備えています。",
    },
    danjiki: {
      tagline: "間欠的断食の記録アプリ",
      description:
        "タイマーと 16-8 や 18-6 などのプランで断食を記録。断食中に体が通る11の段階を知り、体重を記録して推移を確認できます。ウィジェットと、段階が変わるときの通知付き。8言語に対応。",
    },
    "bolsillo-claro": {
      tagline: "支出とカードをすっきり管理",
      description:
        "クレジットカードの利用可能額と日々の小さな出費を管理。締め日と支払日、月間目標、定期的な支出、分割払い、ファイルへのバックアップに対応。8言語対応。",
    },
  },
}
