import type { Metadata } from "next";
import Link from "next/link";
import ToyGlossary from "@/components/ToyGlossary";
import { glossaryEntries, glossarySources } from "@/lib/toy-glossary";
import styles from "@/components/ToyGlossary.module.css";
const description = "슬라임·크런치·말랑이·슬랑이·왁뿌볼부터 키캡과 스위치까지. 장난감 종류, 소리와 촉감, 재료, 놀이, 관리, 거래 용어를 검색하고 비교하는 렛팡 용어사전.";
export const metadata: Metadata = {title:"장난감·ASMR 용어사전 — 슬라임·말랑이·왁뿌볼",description,alternates:{canonical:"https://www.letpang.com/glossary"},openGraph:{title:"장난감과 소리를 이해하는 용어사전",description,url:"https://www.letpang.com/glossary",locale:"ko_KR",images:["/screens/wakppop/og.jpg"]},twitter:{card:"summary_large_image",title:"렛팡 장난감·ASMR 용어사전",description,images:["/screens/wakppop/og.jpg"]}};
export default function GlossaryPage(){return <div className={styles.page}>
<nav className={styles.breadcrumb} aria-label="현재 위치"><Link href="/">Letpang Studio</Link><span>/</span><Link href="/games/wakppop">왁뿌팝</Link><span>/</span><span>용어사전</span></nav>
<header className={styles.hero}><p className={styles.eyebrow}>THE TOY & SOUND DICTIONARY</p><h1>장난감과 소리,<br/>말부터 알아볼까요?<span className={styles.count}>{glossaryEntries.length}개 용어</span></h1><p>말랑이와 슬라임은 어떻게 다를까요? 크런치는 소리일까요, 종류일까요? 처음 만나는 이름부터 커뮤니티의 줄임말까지, 궁금한 단어를 하나씩 찾아보세요.</p></header>
<div className={styles.guide} aria-label="자주 헷갈리는 용어"><Link href="/glossary/squishy">말랑이와 슬라임<span>눌러서 돌아오는 장난감과 늘려 노는 반죽</span></Link><Link href="/glossary/crunchy">크런치는 무엇일까?<span>장난감 종류와 소리 표현을 구분해요</span></Link><Link href="/glossary/wax-ball">왁뿌볼은 어떤 구조일까?<span>깨지는 코팅과 눌리는 속재료</span></Link></div>
<ToyGlossary entries={glossaryEntries}/>
<section id="glossary-about" className={styles.about}><h2>이 사전은 이렇게 만들었어요</h2><p>제조사·제작자의 재료 및 질감 안내, 과학 교육 자료, 국내 판매·커뮤니티 용례를 비교해 렛팡 스튜디오가 설명을 새로 작성했습니다. 항목별 자세한 페이지에서 참고 자료를 확인할 수 있습니다. 특정 쇼핑몰의 상품명과 커뮤니티 은어는 표준 규격이 아니며 지역과 판매처에 따라 뜻이 달라질 수 있어요.</p><p>소리를 옮긴 말과 일반 거래 표현에는 ‘비교·풀이’를 표시했습니다. 영문은 검색을 돕는 대응 표현이며, 한국어 은어의 공식 번역을 뜻하지 않습니다. 실물의 소재와 관리법은 제조자의 표시를 먼저 확인해 주세요. 앱에 등장하는 디지털 장난감은 실물과 재료·동작이 다를 수 있습니다.</p><details><summary>참고 자료 모아보기</summary><ul className={styles.sourceList}>{Object.entries(glossarySources).map(([id,source])=><li key={id}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul></details><p>내용 확인: 2026년 12월 3일 · <a href="/support">틀린 설명이나 빠진 용어 알려주기</a></p><div className={styles.cta}><Link href="/games/wakppop">왁뿌팝 구경하기</Link><Link href="/games/wakppop#community">이런 장난감도 만들어 주세요</Link></div></section>
</div>}
