"use client";
import Link from "next/link";
import { useState } from "react";
import { glossaryCategories, type GlossaryCategory, type GlossaryEntry } from "@/lib/toy-glossary";
import styles from "./ToyGlossary.module.css";
const initials = ["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ","A–Z"];
function initial(term: string) { const code = term.charCodeAt(0) - 0xac00; return code >= 0 && code <= 11171 ? ["ㄱ","ㄱ","ㄴ","ㄷ","ㄷ","ㄹ","ㅁ","ㅂ","ㅂ","ㅅ","ㅅ","ㅇ","ㅈ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"][Math.floor(code / 588)] : "A–Z"; }
const normalize = (value: string) => value.normalize("NFKC").toLocaleLowerCase().replace(/\s/g, "");
export default function ToyGlossary({ entries }: {entries: GlossaryEntry[]}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GlossaryCategory | "all">("all");
  const [letter, setLetter] = useState("");
  const search = normalize(query);
  const results = entries.filter(entry => (category === "all" || entry.category === category) && (!letter || initial(entry.term) === letter) && (!search || normalize([entry.term,entry.english,...entry.aliases,entry.summary,entry.detail].join(" ")).includes(search)));
  function reset() { setQuery(""); setCategory("all"); setLetter(""); }
  return <>
    <section className={styles.finder} aria-label="용어 찾기">
      <label htmlFor="glossary-search">어떤 말이 궁금한가요?</label>
      <div className={styles.searchRow}><input id="glossary-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="예: 크런치, 슬랑이, squishy, 갈축" /><button type="button" onClick={reset}>초기화</button></div>
      <fieldset className={styles.filters}><legend>분류</legend><button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>전체 <span>{entries.length}</span></button>{Object.entries(glossaryCategories).map(([key,label]) => <button type="button" key={key} aria-pressed={category === key} onClick={() => setCategory(key as GlossaryCategory)}>{label} <span>{entries.filter(entry => entry.category === key).length}</span></button>)}</fieldset>
      <fieldset className={styles.letters}><legend>첫 글자</legend><button type="button" onClick={() => setLetter("")} aria-pressed={!letter}>모두</button>{initials.map(item => <button type="button" key={item} onClick={() => setLetter(item)} aria-pressed={letter === item}>{item}</button>)}</fieldset>
    </section>
    <div className={styles.resultBar}><p role="status" aria-live="polite">{results.length}개 용어 {query ? `· “${query}” 검색 결과` : "· 가나다순"}</p><a href="#glossary-about">사전과 출처 안내</a></div>
    <div className={styles.grid}>{results.map(entry => <article key={entry.id} id={entry.id} className={styles.card}><div className={styles.cardTop}><span>{glossaryCategories[entry.category]}</span>{entry.kind === "community" ? <span>커뮤니티 용어</span> : entry.kind === "editorial" ? <span>비교·풀이</span> : null}</div><h2><Link href={`/glossary/${entry.id}`}>{entry.term}</Link></h2><p className={styles.english} lang="en">{entry.english}</p><p className={styles.summary}>{entry.summary}</p>{entry.aliases.length ? <p className={styles.aliases}>함께 찾는 말 · {entry.aliases.join(" / ")}</p> : null}<Link className={styles.more} href={`/glossary/${entry.id}`}>뜻과 차이 자세히 보기</Link></article>)}</div>
    {results.length === 0 ? <div className={styles.empty}><h2>맞는 용어를 찾지 못했어요</h2><p>다른 이름이나 영문으로 검색하거나, 분류와 첫 글자 조건을 풀어보세요.</p><button type="button" onClick={reset}>전체 용어 보기</button></div> : null}
  </>;
}
