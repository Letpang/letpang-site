import Image from "next/image";
import { FaGooglePlay } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";

export default function YounggwibangBanner() {
  const game = SITE.games.younggwibang;
  return (
    <article className="new-release-banner" aria-labelledby="new-release-title">
      <a className="new-release-art" href={game.playStoreUrl} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        <Image src="/art/younggwibang-sofa.webp" alt="" width={1600} height={800} sizes="(max-width: 760px) 100vw, 1100px" />
      </a>
      <div className="new-release-bar">
        <span className="new-release-badge">NEW</span>
        <div className="new-release-copy">
          <h3 id="new-release-title">포포와 코니의 영화방이 열렸어요</h3>
          <p>소파에 앉아 팝콘 한 줌, 이모지 세 개로 오늘의 영화를 맞혀 보세요.</p>
        </div>
        <div className="store-links new-release-store">
          <a href={game.playStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={`${game.titleKr} Google Play에서 다운로드`}><FaGooglePlay className="store-brand-icon" aria-hidden="true" /> Google Play에서 받기 <span><ArrowUpRight aria-hidden="true" /></span></a>
        </div>
      </div>
    </article>
  );
}
