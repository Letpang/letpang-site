import Image from "next/image";
import Link from "next/link";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { ArrowIcon, ClayIcon } from "./StudioIcon";
import { SITE } from "@/lib/site";
import { wakppopDescriptions, wakppopFaq, wakppopNames, wakppopPaths, wakppopStructuredData, type WakppopLocale } from "@/lib/wakppop";
import WakppopCommunity from "./WakppopCommunity";
import styles from "./WakppopPage.module.css";

const media = "/screens/wakppop/";
const game = SITE.games.wakppop;

export default function WakppopPage({ locale }: { locale: WakppopLocale }) {
  const en = locale === "en";
  const base = en ? "/en" : "";
  const languageLinks = <div className={styles.languageLinks}>{Object.entries({ ko: "한국어", en: "English", ja: "日本語" }).map(([code, label]) => {
    const language = code as WakppopLocale;
    return <Link key={language} href={wakppopPaths[language]} hrefLang={language} lang={language} aria-current={language === locale ? "page" : undefined} className="text-link">{label}</Link>;
  })}</div>;
  const toys = [
    { image: "ice.webp", title: en ? "A little squish" : "꾹 누르는 말랑이", description: en ? "Press an ice cube, marshmallow, or pudding-shaped toy. Watch it squish and spring back." : "얼음·마시멜로·푸딩 모양을 꾹. 눌렸다가 돌아오는 움직임을 즐겨요.", alt: en ? "Real gameplay: an ice-shaped squishy toy" : "얼음 모양 말랑이를 누르는 실제 플레이 화면", theme: "ice" },
    { image: "slime.webp", title: en ? "A satisfying stretch" : "쭉 늘리는 슬라임", description: en ? "Stretch and gather slime with two fingers. Pick a soda or melon-inspired color and shape." : "소다나 멜론처럼 마음에 드는 슬라임을 골라 두 손가락으로 늘리고 모아봐요.", alt: en ? "Real gameplay: soda slime being stretched" : "소다 슬라임을 늘리는 실제 플레이 화면", theme: "slime" },
    { image: "macaron.png", title: en ? "A tiny keycap click" : "톡톡 누르는 키캡", description: en ? "Tap food-shaped keys, from macarons to sushi, and enjoy each little click and movement." : "마카롱부터 초밥까지. 음식 모양 키캡을 누르며 클릭 소리와 움직임을 즐겨요.", alt: en ? "Lavender macaron keycap artwork used in the app" : "앱에서 사용하는 라벤더 마카롱 키캡 이미지", theme: "key" },
  ];
  const miniGames = en ? ["Wakppop Merge", "Wakppop Bubble", "Keycap Rhythm", "Wakppop Run", "Wakppop Fly", "Wakppop Sky", "Squishy Drag Merge", "Squishy Order Shop"] : ["왁뿌 머지", "왁뿌 버블", "키캡 리듬", "왁뿌 런", "왁뿌 플라이", "왁뿌 스카이", "말랑 드래그 머지", "말랑 주문소"];
  const downloadButtons = <div className={styles.actions}>
    <a href={en ? "https://apps.apple.com/us/app/id6755481318" : game.appStoreUrl} className="button button-dark" target="_blank" rel="noopener noreferrer" aria-label={en ? "Download Wakppop on the App Store" : "왁뿌팝 App Store에서 다운로드"}><FaApple className={styles.storeIcon} aria-hidden="true" />App Store<span className="button-arrow"><ArrowIcon diagonal /></span></a>
    <a href={game.playStoreUrl} className={`button ${styles.lightButton}`} target="_blank" rel="noopener noreferrer" aria-label={en ? "Get Wakppop on Google Play" : "왁뿌팝 Google Play에서 다운로드"}><FaGooglePlay className={styles.storeIcon} aria-hidden="true" />Google Play<span className="button-arrow"><ArrowIcon diagonal /></span></a>
  </div>;

  const galleryCopy = {
    ko: { title: "마음에 드는 왁뿌볼을 골라보세요", description: "분홍빛 하트, 오로라 조개, 노란 별. 왁뿌팝에서 모양과 배경이 다른 왁뿌볼을 만나요.", captions: ["딸기 하트", "오로라 조개", "별빛 레몬"], note: "한국어 버전의 실제 플레이 화면입니다. 설치 버전에 따라 화면이 다를 수 있어요.", install: "왁뿌팝 다운로드" },
    en: { title: "Find your favorite wax ball", description: "A pink heart, an aurora shell, or a yellow star: explore wax balls with different shapes and backgrounds in Wakppop.", captions: ["Strawberry Heart", "Aurora Shell", "Starlight Lemon"], note: "Actual gameplay from the Korean version. Screens may vary by app version.", install: "Download Wakppop" },
    ja: { title: "お気に入りのワックスボールを見つけよう", description: "ピンクのハート、オーロラの貝、黄色い星。形や背景の違うワックスボールをワップポップで楽しめます。", captions: ["いちごハート", "オーロラシェル", "星明かりレモン"], note: "韓国語版の実際のプレイ画面です。アプリのバージョンにより画面が異なる場合があります。", install: "ワップポップをダウンロード" },
  }[locale];
  const screenshotGallery = <section aria-labelledby="wax-gallery-title"><h2 id="wax-gallery-title">{galleryCopy.title}</h2><p className={styles.collectionNote}>{galleryCopy.description}</p><div className={styles.screenshotGallery}>{["wax-heart.png", "wax-shell.png", "wax-star.png"].map((file, index) => <figure key={file}><a href={`${media}${file}`} target="_blank" rel="noopener noreferrer"><Image src={`${media}${file}`} alt={`${wakppopNames[locale]} — ${galleryCopy.captions[index]}`} width={582} height={1260} sizes="(max-width: 600px) 75vw, 280px" /></a><figcaption>{galleryCopy.captions[index]}</figcaption></figure>)}</div><p className={styles.caption}>{galleryCopy.note}</p><div className={styles.actions} aria-label={galleryCopy.install}><a className="button button-dark" href={locale === "ja" ? "https://apps.apple.com/jp/app/id6755481318" : en ? "https://apps.apple.com/us/app/id6755481318" : game.appStoreUrl} target="_blank" rel="noopener noreferrer"><FaApple className={styles.storeIcon} aria-hidden="true" />App Store</a><a className={`button ${styles.lightButton}`} href={`${game.playStoreUrl}&hl=${locale}`} target="_blank" rel="noopener noreferrer"><FaGooglePlay className={styles.storeIcon} aria-hidden="true" />Google Play</a></div></section>;

  const sectionNav = <nav className={styles.sectionNav} aria-label={en ? "Page sections" : locale === "ja" ? "ページ内メニュー" : "페이지 안내"}><a href="#wax-gallery-title">{en ? "Toys" : locale === "ja" ? "おもちゃ" : "장난감"}</a><Link href="/glossary">{en ? "Toy glossary (KO)" : locale === "ja" ? "用語辞典（韓国語）" : "장난감·소리 사전"}</Link><a href="#community">{en ? "Stories & requests" : locale === "ja" ? "お知らせ・リクエスト" : "소식·장난감 요청"}</a></nav>;

  if (locale === "ja") return <div className={styles.page} lang="ja">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(wakppopStructuredData(locale)).replace(/</g, "\\u003c") }} />
    <nav className={styles.breadcrumb} aria-label="パンくずリスト"><Link href="/ja">Letpang Studio</Link><span aria-hidden="true">/</span><span>{wakppopNames.ja}</span></nav>
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <div className={styles.appIdentity}><Image src={game.iconUrl} alt="" width={52} height={52} priority /><p>ワップポップ<span>BY LETPANG STUDIO</span></p></div>
        <h1>ワックスボール・スクイーズ<br /><span>ASMRゲーム</span></h1>
        <p className={styles.lead}>{wakppopDescriptions.ja}</p>
        <div className={styles.actions}>
          <a href="https://apps.apple.com/jp/app/id6755481318" className="button button-dark"><FaApple className={styles.storeIcon} aria-hidden="true" />App Store</a>
          <a href={`${game.playStoreUrl}&hl=ja`} className={`button ${styles.lightButton}`}><FaGooglePlay className={styles.storeIcon} aria-hidden="true" />Google Play</a>
        </div>
        {languageLinks}
        <p className={styles.fineprint}>無料ダウンロード · 広告と任意のアプリ内課金あり</p>
      </div>
      <figure className={styles.heroArt}>
        <div className={styles.screenPair}><Image className={styles.phoneLeft} src={`${media}ice.webp`} alt="氷の形のスクイーズ" width={480} height={854} priority /><Image className={styles.phoneRight} src={`${media}slime.webp`} alt="スライムを伸ばすプレイ画面" width={480} height={854} priority /></div>
        <figcaption>実際のプレイ画面</figcaption>
      </figure>
    </section>
    <section className={styles.intro}><h2>パリッ、ぷにっ、トントン。</h2><p>ワックスボールの殻を割ったり、スライムを指で伸ばしたり。食べ物の形をしたキーキャップをタップして音を楽しめます。デザートを合体させるゲームや、ウサギのジャンプなど、8種類のミニゲームもあります。</p></section>
    {sectionNav}
    {screenshotGallery}
    <section className={styles.intro}><div><h2>ワックスボールの遊び方</h2></div><div><p>パリッとした殻を割るワックスボールの遊びを、スマートフォンのタッチ操作とASMRの音で楽しめます。ワックスや工作の材料を用意する必要はありません。</p><ol><li>図鑑から好きなワックスボールを選びます。</li><li>画面上で回して形や色を眺め、押して殻を割ります。</li><li>設定で音量や振動を調整し、別のおもちゃも試してみましょう。</li></ol><h3>スクイーズ・スライム・キーキャップとの違い</h3><p>殻を割る音を楽しむならワックスボール、押して戻る動きを眺めるならスクイーズ。スライムは2本の指で伸ばし、キーキャップはタップして音を楽しめます。気分を変えたいときは、ビー玉集めやミニゲームにも挑戦できます。</p><p className={styles.caption}>実物のおもちゃではなく、アプリ内で遊ぶデジタルトイです。振動の対応状況は端末によって異なります。</p></div></section>
    <section className={styles.watch}><div><h2>実際のプレイを動画で見る</h2><p>ワックスボールやスクイーズ、スライムの遊び方を確認できます。</p></div><div className={styles.videoLinks}><a href="https://youtu.be/FUXaZHbbfpU" target="_blank" rel="noopener noreferrer"><span>YOUTUBE · ASMR</span><strong>アプリの音を聴く</strong><ArrowIcon diagonal /></a></div></section>
    <WakppopCommunity locale={locale} />
    <section className={styles.faq}><h2>よくある質問</h2><div className="support-faq">{wakppopFaq.ja.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <div className={styles.bottomLinks}><Link href="/#games" className="text-link">レットパンスタジオのゲーム</Link><Link href="/en/privacy" className="text-link">プライバシーポリシー（英語）</Link><Link href="/en/support" className="text-link">サポート（英語）</Link></div>
  </div>;

  return <div className={styles.page} lang={locale}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(wakppopStructuredData(locale)).replace(/</g, "\\u003c") }} />
    <nav className={styles.breadcrumb} aria-label={en ? "Breadcrumb" : "현재 위치"}><Link href={base || "/"}>Letpang Studio</Link><span aria-hidden="true">/</span><span>{en ? "Wakppop" : "왁뿌팝"}</span></nav>

    <section className={styles.hero} aria-labelledby="wakppop-title">
      <div className={styles.heroCopy}>
        <p className="eyebrow"><span className="status-dot" /> {en ? "WHAT’S NEW · VERSION 2.6.0" : "새로운 업데이트 · 2.6.0"}</p>
        <div className={styles.appIdentity}><Image src={game.iconUrl} alt="" width={52} height={52} priority /><p>{en ? "Wakppop" : "왁뿌팝"}<span>BY LETPANG STUDIO</span></p></div>
        <h1 id="wakppop-title">{en ? <>Wax ball ASMR.<br /><span>Squish, stretch &amp; play.</span></> : <>왁뿌볼 게임, 왁뿌팝.<br /><span>깨고, 누르고,<br />소리로 즐겨요.</span></>}</h1>
        <p className={styles.lead}>{en ? "Crack wax balls, squeeze squishies, stretch slime, and tap keycaps. A little touch, a sound you love." : "바삭한 왁뿌볼, 말랑한 장난감, 쭉 늘어나는 슬라임. 마음에 드는 모양과 소리부터 골라보세요."}</p>

        {downloadButtons}{languageLinks}<p className={styles.fineprint}>{en ? "Check your store for update availability. Free download with ads and optional in-app purchases." : "업데이트 제공 여부는 스토어에서 확인해 주세요. 무료 다운로드 · 광고 및 선택형 인앱 구매 포함"}</p>
      </div>
      <figure className={styles.heroArt}>
        <span className={styles.heroWord} aria-hidden="true">squish!</span>
        <div className={styles.screenPair}><Image className={styles.phoneLeft} src={`${media}collection-260-${locale}.webp`} alt={en ? "The expanded toy collection in Wakppop" : "왁뿌팝에서 장난감을 고르는 도감 화면"} width={480} height={853} priority sizes="(max-width: 600px) 35vw, 220px" /><Image className={styles.phoneRight} src={`${media}orders-260-${locale}.webp`} alt={en ? "Matching squishies to fill orders in the Squishy Order Shop" : "말랑이를 합쳐 손님 주문을 완성하는 말랑 주문소 화면"} width={480} height={853} priority sizes="(max-width: 600px) 35vw, 220px" /></div>
        <figcaption><span className="status-dot" />{en ? "VERSION 2.6.0 · TOY COLLECTION & ORDER SHOP" : "2.6.0 업데이트 화면 · 장난감 도감과 말랑 주문소"}</figcaption>
      </figure>
    </section>

    <section className={styles.intro} aria-labelledby="what-is-wakppop"><div><p className="eyebrow">HELLO, WAKPPOP</p><h2 id="what-is-wakppop">{en ? <>What is <br />Wakppop?</> : <>왁뿌팝은 <br />어떤 앱인가요?</>}</h2></div><div><p>{en ? "Wakppop is a mobile playground by Letpang Studio. Version 2.6.0 has 60 wax balls, 60 squishies, 60 slimes and 40 keycaps. You can also collect marbles and try eight mini-games." : "왁뿌팝(Wakppop)은 렛팡 스튜디오가 만든 모바일 놀이 앱입니다. 2.6.0에서는 왁뿌볼·말랑이·슬라임 각 60종과 키캡 40종을 만날 수 있어요. 구슬을 모으고 8가지 미니게임에도 도전해 보세요."}</p><dl className={styles.facts}><div><dt>{en ? "TOYS" : "장난감 놀이"}</dt><dd>{en ? "220 toys across 4 categories" : "4가지 카테고리 · 220종"}</dd></div><div><dt>{en ? "MINI-GAMES" : "한 판씩 골라요"}</dt><dd>{en ? "8 little adventures" : "8가지 미니게임"}</dd></div><div><dt>{en ? "PLATFORMS" : "만날 수 있어요"}</dt><dd>iOS + Android</dd></div></dl></div></section>

    {sectionNav}
    {screenshotGallery}
    <section className={styles.intro} aria-labelledby="wax-guide-heading"><div><p className="eyebrow">WAX BALL ASMR</p><h2 id="wax-guide-heading">{en ? "How to play with wax balls" : "휴대전화로 즐기는 왁뿌볼 깨기"}</h2></div><div><p>{en ? "A wax ball toy is about the contrast between a crisp shell and a soft center. Wakppop turns that idea into a digital ASMR game: choose a toy on your phone, turn it around, and press its shell to enjoy the cracking sound. You do not need wax, craft supplies, or a physical toy." : "왁뿌볼은 겉의 바삭한 껍질과 안쪽의 말랑한 느낌을 함께 즐기는 장난감이에요. 왁뿌팝에서는 그 놀이를 휴대전화 화면과 ASMR 소리로 만날 수 있어요. 왁스나 만들기 재료를 준비하지 않고도, 장난감을 고르고 돌려 보며 껍질을 깨는 놀이를 즐겨요."}</p><ol><li>{en ? "Choose a wax ball from the toy collection." : "장난감 도감에서 마음에 드는 왁뿌볼을 골라요."}</li><li>{en ? "Rotate it to look at its shape and color, then press to crack the shell." : "화면에서 돌려 모양과 색을 살펴보고, 꾹 눌러 껍질을 깨보세요."}</li><li>{en ? "Adjust the sound and vibration in settings, or switch to another kind of toy." : "설정에서 소리와 진동을 조절하거나, 다른 장난감으로 놀이를 바꿔보세요."}</li></ol><h3>{en ? "Wax balls, squishies, slime, or keycaps?" : "왁뿌볼·말랑이·슬라임·키캡, 어떻게 다를까요?"}</h3><p>{en ? "Try wax balls for cracking sounds, squishies for pressing and spring-back movement, slime for two-finger stretching, and keycaps for rhythmic tapping. Pick the touch and sound you enjoy, then explore the marble collection and mini-games when you want a change of pace." : "바삭하게 깨는 소리가 좋다면 왁뿌볼, 눌렸다가 돌아오는 움직임이 좋다면 말랑이를 골라보세요. 슬라임은 두 손가락으로 늘리고 모으며, 키캡은 톡톡 누르는 소리를 즐겨요. 마음에 드는 촉감 놀이를 골라 즐기다가, 구슬 수집이나 미니게임으로 전환할 수도 있어요."}</p><p className={styles.caption}>{en ? "Wakppop is a digital toy app. The images and sounds represent in-app play, and vibration support varies by device." : "왁뿌팝은 디지털 장난감 앱이에요. 화면과 소리는 앱 안의 놀이를 표현하며, 진동 지원은 기기에 따라 달라요."}</p></div></section>

    <section aria-labelledby="toy-heading"><div className="section-heading"><div><p className="eyebrow">01 / TOUCH & SOUND</p><h2 id="toy-heading" className={styles.sectionTitle}>{en ? <>A little tap.<br /><span>A different kind of play.</span></> : <>오늘은 어떤 손놀이?<br /><span>움직임도, 소리도 다르게.</span></>}</h2></div><p className="section-note">{en ? <>Press, stretch, and click.<br />Try a new toy whenever you feel like it.</> : <>꾹 누르고, 쭉 늘리고, 톡톡.<br />마음에 드는 장난감부터 시작해요.</>}</p></div><div className={styles.toyGrid}>{toys.map((toy,index) => <article className={`${styles.toy} ${styles[toy.theme]}`} key={toy.image}><div className={styles.toyVisual}><span aria-hidden="true">0{index+1}</span><Image src={`${media}${toy.image}`} alt={toy.alt} width={480} height={toy.theme === "key" ? 480 : 854} sizes="(max-width: 600px) 80vw, 320px" /></div><div className={styles.toyCopy}><h3>{toy.title}</h3><p>{toy.description}</p></div></article>)}</div>
      <div className={styles.waxRow}><Image src={`${media}wax.webp`} alt={en ? "Wax ball play image with a cloud background" : "구름 배경의 왁뿌볼 플레이 이미지"} width={640} height={360} sizes="(max-width: 600px) 90vw, 420px" /><div><p className="eyebrow">A LITTLE CRUNCH, TOO.</p><h3>{en ? "Turn, press, and crack a wax ball." : "왁뿌볼은 돌려 보고, 바삭하게."}</h3><p>{en ? "Pick a shape and color you like, turn the ball, and press to crack its shell. Sound and vibration can be adjusted in settings." : "좋아하는 색과 모양을 골라 돌려 보고, 꾹 눌러 깨뜨려 보세요. 소리 크기와 진동은 설정에서 조절할 수 있어요."}</p></div></div><p className={styles.caption}>{en ? "Images from local app gameplay and app artwork. Interface may vary by version. Vibration depends on your device." : "실제 플레이 예시와 앱 내 이미지를 사용했습니다. 설치 버전에 따라 화면이 다를 수 있으며, 진동은 기기에 따라 지원됩니다."}</p>
    </section>

    <section aria-labelledby="game-heading"><div className="section-heading"><div><p className="eyebrow">02 / ONE MORE ROUND</p><h2 id="game-heading" className={styles.sectionTitle}>{en ? <>A change of pace.<br /><span>One more little round.</span></> : <>만지다가, 한 판 더.<br /><span>놀이를 바꿔도 즐거워요.</span></>}</h2></div><ClayIcon kind="play" /></div><div className={styles.games}><article className={styles.merge}><Image src={`${media}merge.webp`} alt={en ? "Real dessert merge gameplay" : "디저트를 쏘고 합치는 왁뿌 머지 실제 플레이"} width={480} height={854} sizes="(max-width: 600px) 34vw, 170px" /><div><p className="eyebrow">SHOOT & MERGE</p><h3>{en ? "A sweet little match." : "같은 디저트끼리, 합체!"}</h3><p>{en ? "Aim, shoot, and merge matching desserts in Wakppop Merge. Where will your next one land?" : "같은 디저트를 쏘고 합치는 왁뿌 머지. 다음 디저트를 어디로 보낼지 골라보세요."}</p><a className="text-link" href="https://clip.naver.com/@letpang_studio" target="_blank" rel="noopener noreferrer">{en ? "Watch gameplay" : "실제 플레이 보기"}<ArrowIcon diagonal /></a></div></article><article className={styles.rabbit}><Image src={`${media}rabbit.webp`} alt={en ? "Real rabbit run gameplay" : "토끼가 별을 모으며 뛰는 왁뿌 런 실제 플레이"} width={480} height={854} sizes="(max-width: 600px) 34vw, 170px" /><div><p className="eyebrow">TAP & JUMP</p><h3>{en ? "Hop along, little rabbit." : "톡 두 번이면, 이단 점프!"}</h3><p>{en ? "Collect stars and jump between platforms in Wakppop Run. Tap once to jump, then again for a double jump." : "별을 모으며 발판 사이를 폴짝. 왁뿌 런에서 한 번 누르면 점프, 한 번 더 누르면 이단 점프예요."}</p><a className="text-link" href="https://clip.naver.com/@letpang_studio" target="_blank" rel="noopener noreferrer">{en ? "Watch gameplay" : "실제 플레이 보기"}<ArrowIcon diagonal /></a></div></article></div><div className={styles.gameList}><p>{en ? "Eight ways to play" : "8가지 게임을 골라 즐겨요"}</p><ul>{miniGames.map(name => <li key={name}>{name}</li>)}</ul></div><p className={styles.collectionNote}>{en ? "There is more to discover: collect marbles, decorate, earn achievements, and see your game rankings." : "구슬을 모아 도감에서 확인하고 꾸며보세요. 업적과 게임별 랭킹에서도 나만의 기록을 남길 수 있어요."}</p></section>

    <section className={styles.watch} aria-labelledby="watch-heading"><div><p className="eyebrow">03 / WATCH FIRST</p><h2 id="watch-heading">{en ? "See how it feels." : "어떤 느낌인지, 먼저 보세요."}</h2><p>{en ? "Choose a quick gameplay clip or settle in for app sounds without background music." : "짧은 플레이부터, 배경음악 없이 앱 소리만 담은 긴 영상까지."}</p></div><div className={styles.videoLinks}><a href="https://naver.me/GxrGiX9P" target="_blank" rel="noopener noreferrer"><span>NAVER CLIP · 20s</span><strong>{en ? "Ice, slime & pudding" : "얼음 말랑이·슬라임·푸딩"}</strong><ArrowIcon diagonal /></a><a href="https://youtu.be/FUXaZHbbfpU" target="_blank" rel="noopener noreferrer"><span>YOUTUBE · 12min ASMR</span><strong>{en ? "Just the sounds of play" : "말없이, 앱 소리만"}</strong><ArrowIcon diagonal /></a></div></section>

    <WakppopCommunity locale={locale} />
    <section className={styles.faq} aria-labelledby="faq-heading"><div><p className="eyebrow">BEFORE YOU PLAY</p><h2 id="faq-heading">{en ? <>A few things <br />you might wonder.</> : <>궁금한 점을 <br />먼저 확인하세요.</>}</h2><p>{en ? "Clear answers from Letpang Studio." : "렛팡이 직접 안내해 드려요."}</p></div><div className="support-faq">{wakppopFaq[locale].map(({q,a}) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>

    <aside className={styles.purchaseNote}><h3>{en ? "Ads and optional purchases" : "광고와 선택형 구매 안내"}</h3><p>{en ? "Banner ads and interstitial ads may appear between game screens. Interstitials are not shown during gameplay. Rewarded ads for extra coins and rubies are optional. Permanent ad removal removes banners and regular interstitials; rewarded ads remain available. Non-consumable purchases support restoration. Pack probabilities are shown in the app." : "하단 배너와 게임 사이 화면 전환에 광고가 표시될 수 있으며, 게임 플레이 중에는 전면 광고를 표시하지 않습니다. 추가 코인·루비 보상 광고는 선택해서 시청합니다. 광고 영구 제거는 배너와 일반 전면 광고를 제거하며, 선택형 보상 광고는 계속 이용할 수 있습니다. 비소모성 구매는 복원을 지원하고, 팩별 획득 확률은 앱에서 확인할 수 있습니다."}</p><p className={styles.caption}>{en ? "Based on public store descriptions checked on October 24, 2026. Features and terms may change with updates. Check your store for current information." : "2026년 10월 24일 공개 스토어 설명 기준입니다. 기능과 이용 조건은 업데이트에 따라 바뀔 수 있으니 스토어의 최신 안내를 확인해 주세요."}</p></aside>

    <section className={styles.download} aria-labelledby="download-heading"><Image src={game.iconUrl} alt="" width={82} height={82} sizes="82px" /><p className="eyebrow">YOUR NEXT LITTLE HAPPY MOMENT.</p><h2 id="download-heading">{en ? "A little play, your way." : "오늘의 놀이는, 왁뿌팝에서."}</h2><p>{en ? "Find Wakppop on the App Store and Google Play." : "앱스토어·구글플레이에서 ‘왁뿌팝’을 검색해도 찾을 수 있어요."}</p>{downloadButtons}<p className={styles.fineprint}>{en ? "Free download · Ads & optional in-app purchases" : "무료 다운로드 · 광고 및 선택형 인앱 구매 포함"}</p></section>
    <div className={styles.bottomLinks}><Link href={`${base}/#games`} className="text-link">← {en ? "All our games" : "렛팡의 다른 게임"}</Link><Link href={`${base}/privacy`} className="text-link">{en ? "Privacy policy" : "개인정보 처리방침"}</Link><Link href={`${base}/support`} className="text-link">{en ? "Support" : "고객지원"}</Link></div>
  </div>;
}
