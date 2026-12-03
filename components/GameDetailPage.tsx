import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { ArrowIcon } from "./StudioIcon";
import { gamePageStructuredData, type GamePage } from "@/lib/gamePages";
import shared from "./WakppopPage.module.css";
import styles from "./GameDetailPage.module.css";

export default function GameDetailPage({ page }: { page: GamePage }) {
  const id = page.slug;
  const wide = page.screen.width > page.screen.height;
  const themeStyle = { "--game-bg": page.theme.bg, "--game-ink": page.theme.ink, "--game-soft": page.theme.soft } as CSSProperties;
  const buttons = <div className={shared.actions}>
    {page.appStoreUrl && <a href={page.appStoreUrl} className="button button-dark" target="_blank" rel="noopener noreferrer" aria-label={`${page.name} App Store에서 다운로드`}><FaApple className={shared.storeIcon} aria-hidden="true" />App Store<span className="button-arrow"><ArrowIcon diagonal /></span></a>}
    {page.playStoreUrl && <a href={page.playStoreUrl} className={page.appStoreUrl ? `button ${shared.lightButton}` : "button button-dark"} target="_blank" rel="noopener noreferrer" aria-label={`${page.name} Google Play에서 다운로드`}><FaGooglePlay className={shared.storeIcon} aria-hidden="true" />Google Play<span className="button-arrow"><ArrowIcon diagonal /></span></a>}
    {page.webUrl && <a href={page.webUrl} className={`button ${shared.lightButton}`} aria-label={`${page.name} 웹에서 바로 하기`}>웹에서 바로 하기<span className="button-arrow"><ArrowIcon /></span></a>}
  </div>;
  return <div className={shared.page} lang="ko" style={themeStyle}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gamePageStructuredData(page)).replace(/</g, "\\u003c") }} />
    <nav className={shared.breadcrumb} aria-label="현재 위치"><Link href="/">Letpang Studio</Link><span aria-hidden="true">/</span><Link href="/#games">게임</Link><span aria-hidden="true">/</span><span>{page.name}</span></nav>
    <section className={shared.hero} aria-labelledby={`${id}-title`}>
      <div className={shared.heroCopy}>
        <p className="eyebrow"><span className="status-dot" /> {page.eyebrow}</p>
        <div className={shared.appIdentity}><Image src={page.icon} alt={`${page.name} 앱 아이콘`} width={52} height={52} priority /><p>{page.name}<span>BY LETPANG STUDIO</span></p></div>
        <h1 id={`${id}-title`}><span className={styles.srOnly}>{page.name} — </span>{page.headline[0]}<br /><span>{page.headline[1]}</span></h1>
        <p className={shared.lead}>{page.lead}</p>
        {buttons}<p className={shared.fineprint}>{page.fineprint}</p>
      </div>
      <figure className={styles.heroArt}>
        <span className={styles.heroWord} aria-hidden="true">{page.theme.word}</span>
        <Image src={page.screen.src} alt={page.screen.alt} width={page.screen.width} height={page.screen.height} sizes={wide ? "(max-width: 760px) 90vw, 520px" : "(max-width: 480px) 60vw, 250px"} priority className={wide ? styles.wideShot : styles.phone} />
        <figcaption>앱 화면 예시 · {page.genre}</figcaption>
      </figure>
    </section>
    {page.release && <aside className={styles.release} aria-label="최신 Android 업데이트"><div><strong>{page.release.platform} {page.release.version} 업데이트</strong><time dateTime={page.release.date}>{page.release.date.replaceAll("-", ". ")}</time></div><ul>{page.release.notes.map(note => <li key={note}>{note}</li>)}</ul><a href={page.playStoreUrl} target="_blank" rel="noopener noreferrer">Google Play에서 확인 <ArrowIcon diagonal /></a></aside>}
    <section className={shared.intro} aria-labelledby={`${id}-intro`}>
      <div><p className="eyebrow">HELLO, {page.englishName.toUpperCase()}</p><h2 id={`${id}-intro`}>{page.name},<br />이런 앱이에요.</h2></div>
      <div><p>{page.faq[0].a}</p><dl className={shared.facts}>{page.facts.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}</dl></div>
    </section>
    {page.extraArt && <figure className={styles.banner}><Image src={page.extraArt.src} alt={page.extraArt.alt} width={page.extraArt.width} height={page.extraArt.height} sizes="(max-width: 760px) 100vw, 1100px" /></figure>}
    <section aria-labelledby={`${id}-features`}>
      <div className="section-heading"><div><p className="eyebrow">01 / WHAT YOU CAN DO</p><h2 id={`${id}-features`} className={shared.sectionTitle}>{page.featuresTitle[0]}<br /><span>{page.featuresTitle[1]}</span></h2></div></div>
      <div className={styles.features}>{page.features.map((f, i) => <article key={f.title}><span className={styles.featureNumber}>0{i + 1}</span><h3>{f.title}</h3><p>{f.text}</p></article>)}</div>
    </section>
    <section className={shared.faq} aria-labelledby={`${id}-faq`}>
      <div><p className="eyebrow">BEFORE YOU START</p><h2 id={`${id}-faq`}>시작하기 전,<br />궁금한 점부터.</h2><p>렛팡이 직접 안내해 드려요.</p></div>
      <div className="support-faq">{page.faq.map(({ q, a }) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <section className={`${shared.download} ${styles.download}`} aria-labelledby={`${id}-download`}>
      <Image src={page.icon} alt="" width={80} height={80} />
      <p className="eyebrow">MEET {page.englishName.toUpperCase()}</p>
      <h2 id={`${id}-download`}>{page.downloadTitle}</h2>
      <p>{page.storeName}</p>
      {buttons}<p className={shared.fineprint}>{page.fineprint}</p>
    </section>
    <div className={shared.bottomLinks}><Link href="/privacy">개인정보처리방침<ArrowIcon diagonal /></Link><Link href="/support">도움말·문의<ArrowIcon diagonal /></Link><Link href="/#games">다른 게임 보기<ArrowIcon /></Link></div>
  </div>;
}
