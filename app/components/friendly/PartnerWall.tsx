import Image from "next/image";
import styles from "./PartnerWall.module.css";

const partners = [
  { name: "澳玩客・I DO 電梯主題民宿", logo: "aus", work: "建置雙館官網與線上訂房入口。" },
  { name: "宜蘭觀光民宿行銷協會", logo: "ythma", project: "宜蘭旅遊通", href: "https://yilanpass.com", work: "開發宜蘭旅遊通 LINE 領券服務。" },
  { name: "宜蘭縣冬山河溫泉產業暨觀光發展協會", logo: "dongshan", project: "冬山河漫遊護照", href: "https://dsrpass.vercel.app", work: "開發冬山河漫遊護照與定位集章。" },
  { name: "衿日林民宿", logo: "jinbnb", project: "衿日林民宿", href: "https://jinbnb.com", work: "自營民宿官網，整合訂房與 LINE 洽詢。" },
  { name: "宜蘭縣台灣地理永續再生發展協會", logo: "yilan-geography-association", work: "建置濕地專案平台。" },
  { name: "雲朵朵民宿", logo: "yunduo", work: "建置早餐預訂後台，讓住客預訂入住隔天的早餐。" },
];

export default function PartnerWall() {
  return (
    <section id="partners" aria-labelledby="partners-heading" className="scroll-mt-20">
      <h2 id="partners-heading" className="text-3xl font-bold text-slate-900 md:text-4xl">
        合作案例
      </h2>
      <ul className={styles.wall}>
        {partners.map(({ name, logo, work, href, project }) => (
          <li key={logo} className={styles.partner}>
            <div className={styles.mark}>
              <Image
                src={`/images/studio/partners/${logo}.webp`}
                alt=""
                fill
                sizes="(max-width: 680px) 76px, 164px"
                className="object-contain"
              />
            </div>
            <h3 className={styles.name}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                  {name}<span className="sr-only">，前往{project}（另開新視窗）</span>
                </a>
              ) : name}
            </h3>
            <p className={styles.work}>{work}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
