import Image from "next/image";
import Link from "next/link";
import {Mail,BriefcaseBusiness} from "lucide-react";
import {SITE} from "@/lib/site";
type Locale="ko"|"en"|"ja";
const copy={
ko:{title:"고객지원",lead:"게임 이용 중 궁금하거나 불편한 점이 있다면 알려주세요.",email:"게임 이용 문의",business:"협업·비즈니스 제안",bizLead:"함께 만들고 싶은 이야기를 들려주세요.",response:"보통 영업일 기준 2–3일 내 답변드립니다.",games:"게임을 선택해 문의하기",details:"문의할 때 함께 알려주세요",setup:"기기 모델, 운영체제와 앱 버전",situation:"문제가 생긴 화면, 하던 동작과 나타난 증상",capture:"가능하다면 스크린샷이나 짧은 영상",subject:"문의",body:"기기 모델:\n운영체제 / 앱 버전:\n\n어떤 상황에서 문제가 생겼나요?\n",faq:"자주 묻는 질문",questions:["게임은 어디에서 내려받나요?","언제 답변을 받을 수 있나요?","오류가 아닌 의견도 보낼 수 있나요?"],answers:["게임 소개에서 App Store 또는 Google Play 버튼을 선택해 주세요.","보통 영업일 기준 2–3일 내 답변드립니다. 기기와 문제 상황을 함께 보내주시면 확인에 도움이 됩니다.","좋았던 점, 불편했던 점, 다음에 만나고 싶은 기능도 편하게 알려주세요."],browse:"게임 소개 보기"},
en:{title:"Support",lead:"Have a question or a problem with one of our games? Let us know.",email:"Game support",business:"Business & collaboration",bizLead:"Tell us what you would like to create together.",response:"We usually reply within 2–3 business days.",games:"Choose a game to contact us",details:"Helpful details to include",setup:"Device model, operating system and app version",situation:"The screen, your action and what went wrong",capture:"A screenshot or short video, if available",subject:"Support",body:"Device model:\nOS / app version:\n\nWhat happened?\n",faq:"Frequently asked questions",questions:["Where can I download the games?","When will I hear back?","Can I send feedback instead of a bug report?"],answers:["Choose App Store or Google Play on the game’s introduction page.","We usually reply within 2–3 business days. Include your device and a short description to help us investigate.","Of course. Share what you enjoyed, what could improve, or what you would like to see next."],browse:"Explore our games"},
ja:{title:"サポート",lead:"アプリの使い方や不具合など、気になることをお知らせください。",email:"ゲームのお問い合わせ",business:"ビジネス・コラボのご提案",bizLead:"一緒に作りたいアイデアをお聞かせください。",response:"通常、営業日で2〜3日以内に返信します。",games:"ゲームを選んで問い合わせる",details:"お問い合わせに添えてください",setup:"端末名、OS、アプリのバージョン",situation:"問題が起きた画面、操作と症状",capture:"可能であればスクリーンショットや短い動画",subject:"お問い合わせ",body:"端末名：\nOS / アプリのバージョン：\n\n問題が起きたときの操作と症状：\n",faq:"よくある質問",questions:["どこからダウンロードできますか？","いつ返信が届きますか？","不具合ではなく感想も送れますか？"],answers:["ゲームの紹介ページからApp StoreまたはGoogle Playを選んでください。","通常は営業日で2〜3日以内に返信します。端末と問題の説明があると確認がスムーズです。","もちろんです。気に入った点や改善してほしい点、次に欲しい機能もお聞かせください。"],browse:"ゲーム・アプリを見る"}
};
const games=[
 {game:SITE.games.hangulPop,en:"Hangul Pop",ja:"ハングルポップ"},
 {game:SITE.games.japanesePop,en:"Japanese Pop",ja:"ジャパニーズポップ"},
 {game:SITE.games.hangulPopTravel,en:"Hangul Pop Travel",ja:"ハングルポップ トラベル"},
 {game:SITE.games.hanja,en:"Hanja Pop",ja:"漢字ポップ"},
 {game:SITE.games.wakppop,en:"Wakppop",ja:"ワップポップ"},
 {game:SITE.games.gachaPop,en:"Gacha Pop",ja:"ガチャポップ"},
 {game:SITE.games.colorSense,en:"Color Sense",ja:"カラーセンス"},
 {game:SITE.games.younggwibang,en:"Younggwibang",ja:"映画クイズ Younggwibang"},
];
export default function StudioSupport({locale="ko"}:{locale?:Locale}){const t=copy[locale];const base=locale==="ko"?"":`/${locale}`;return <section id="support" className="about-support" aria-labelledby="support-heading">
 <div className="subsection-heading"><p className="eyebrow">CONTACT & SUPPORT</p><h2 id="support-heading">{t.title}</h2><p>{t.lead}</p></div>
 <div className="support-contact-grid"><a href={`mailto:${SITE.email}`} className="support-contact"><Mail aria-hidden="true"/><div><h3>{t.email}</h3><strong>{SITE.email}</strong><p>{t.response}</p></div></a><a href="mailto:biz@letpang.com" className="support-contact"><BriefcaseBusiness aria-hidden="true"/><div><h3>{t.business}</h3><strong>biz@letpang.com</strong><p>{t.bizLead}</p></div></a></div>
 <details className="support-game-picker"><summary>{t.games}</summary><div className="support-game-grid">{games.map(({game,en,ja})=>{const name=locale==="ko"?game.titleKr:locale==="ja"?ja:en;return <a key={game.id} className="support-game" href={`mailto:${SITE.email}?subject=${encodeURIComponent(`[${name}] ${t.subject}`)}&body=${encodeURIComponent(t.body)}`}><Image src={game.iconUrl} alt="" width={48} height={48}/><span>{name}</span></a>})}</div></details>
 <div className="support-details"><h3>{t.details}</h3><ul><li>{t.setup}</li><li>{t.situation}</li><li>{t.capture}</li></ul></div>
 <div className="support-faq"><h3>{t.faq}</h3>{t.questions.map((q,i)=><details key={q}><summary>{q}</summary><p>{t.answers[i]}{i===0?<> <Link href={`${base}/#games`}>{t.browse}</Link></>:null}</p></details>)}</div>
 </section>}
