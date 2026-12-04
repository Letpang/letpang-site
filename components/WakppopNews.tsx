import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { wakppopPaths, type WakppopLocale } from "@/lib/wakppop";
import { newsLabels, newsPath, wakppopNews } from "@/lib/wakppop-news";
import { SITE } from "@/lib/site";
import styles from "./WakppopNews.module.css";
const origin = "https://www.letpang.com";
export function newsMetadata(locale: WakppopLocale, slug?: string): Metadata {
 const post = wakppopNews.find(p => p.slug === slug);
 const t = newsLabels[locale]; const title = post ? post[locale].title : t.name;
 const description = post ? post[locale].summary : t.lead;
 const path = `${newsPath(locale)}${post ? `/${post.slug}` : ""}`;
 const languages = Object.fromEntries((["ko","en","ja"] as const).map(l => [l, `${newsPath(l)}${post ? `/${post.slug}` : ""}`]));
 return {title,description,alternates:{canonical:path,languages:{...languages,"x-default":languages.en}},openGraph:{title,description,url:path,type:post?"article":"website",images:["/screens/wakppop/og.jpg"],...(post?{publishedTime:`${post.date}T11:00:00+09:00`}: {})},twitter:{card:"summary_large_image",title,description,images:["/screens/wakppop/og.jpg"]}};
}
export default function WakppopNews({locale,slug}:{locale:WakppopLocale;slug?:string}){
 const t=newsLabels[locale]; const post=wakppopNews.find(p=>p.slug===slug); const latest=wakppopNews[0]; const base=wakppopPaths[locale];
 const tiles=<div className={styles.tiles}>{[[`${base}#wax-gallery-title`,t.toys,t.toysBody],["/glossary",t.glossary,t.glossaryBody],[`${base}#request-form`,t.requests,t.requestsBody]].map(([href,title,body])=><Link key={href} href={href}><h2>{title}</h2><p>{body}</p></Link>)}</div>;
 return <div className={styles.page} lang={locale}>
 <nav className={styles.crumb} aria-label={locale==="ko"?"현재 위치":"Breadcrumb"}><Link href={locale==="ko"?"/":`/${locale}`}>Letpang Studio</Link><span>/</span><Link href={base}>{t.app}</Link><span>/</span><Link href={newsPath(locale)}>{t.name}</Link></nav>
 <nav className={styles.meta} aria-label="Language">{(["ko","en","ja"] as const).map((l,i)=><Link key={l} href={`${newsPath(l)}${slug?`/${slug}`:""}`} hrefLang={l} lang={l} aria-current={l===locale?"page":undefined}>{["한국어","English","日本語"][i]}</Link>)}</nav>
 {post ? <article className={styles.article}>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting",headline:post[locale].title,description:post[locale].summary,datePublished:`${post.date}T11:00:00+09:00`,dateModified:`${post.date}T11:00:00+09:00`,inLanguage:locale,author:{"@type":"Organization",name:"Letpang Studio",url:origin},publisher:{"@type":"Organization",name:"Letpang Studio"},image:`${origin}/screens/wakppop/og.jpg`,mainEntityOfPage:`${origin}${newsPath(locale)}/${post.slug}`}).replace(/</g,"\\u003c")}}/>
 <header><p className={styles.eyebrow}>{t.latest}</p><div className={styles.meta}><time dateTime={post.date}>{post.date}</time><span className={styles.badge}>iOS · Android {post.version}</span></div><h1>{post[locale].title}</h1><p className={styles.intro}>{post[locale].intro}</p></header>
 <Image className={styles.articleImage} src="/screens/wakppop/og.jpg" alt={t.app} width={1200} height={630} priority sizes="(max-width:760px) 100vw,760px"/>
 {post[locale].sections.map(section=><section key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}
 <Link className={styles.button} href={`${base}#request-form`}>{t.requests}</Link>
 <aside className={styles.download}><h2>{t.download}</h2><p>{t.store}</p><div className={styles.stores}><a className={styles.button} href={SITE.games.wakppop.appStoreUrl} target="_blank" rel="noopener noreferrer">App Store</a><a className={styles.button} href={SITE.games.wakppop.playStoreUrl} target="_blank" rel="noopener noreferrer">Google Play</a></div></aside>
 <p className={styles.sources}>{t.source}: <a href={SITE.games.wakppop.appStoreUrl}>App Store</a><a href={SITE.games.wakppop.playStoreUrl}>Google Play</a></p><Link className={styles.button} href={newsPath(locale)}>{t.back}</Link>
 </article> : <>
 <header className={styles.hero}><div><p className={styles.eyebrow}>{t.eyebrow}</p><h1>{t.title}</h1><p>{t.lead}</p></div><div className={styles.art}><Image src="/icons/wakppop.jpg" alt="" width={300} height={300} priority/></div></header>
 <section aria-label={t.latest} className={styles.feature}><Link className={styles.featureImage} href={`${newsPath(locale)}/${latest.slug}`} aria-label={latest[locale].title}><Image src="/screens/wakppop/og.jpg" alt={t.app} width={1200} height={630} sizes="(max-width:640px) 100vw,550px"/></Link><div className={styles.featureCopy}><div className={styles.meta}><span className={styles.badge}>{t.latest}</span><time dateTime={latest.date}>{latest.date}</time></div><h2>{latest[locale].title}</h2><p>{latest[locale].summary}</p><Link className={styles.button} href={`${newsPath(locale)}/${latest.slug}`}>{t.read}</Link></div></section>
 {tiles}<section className={styles.archive}><h2>{t.all}</h2>{wakppopNews.map(p=><Link key={p.slug} href={`${newsPath(locale)}/${p.slug}`}><time dateTime={p.date}>{p.date}</time><strong>{p[locale].title}</strong></Link>)}<p>{t.archive}</p></section>
 </>}
 </div>;
}
