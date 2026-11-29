import { localized, type Language, type SiteContent } from "@/lib/sanity";
import styles from "./about-sections.module.css";

const glyphs: Record<string, string> = {
  "Fillimet": "M3 6l6-2 6 3 6-2v14l-6 2-6-3-6 2z M9 4v14m6-11v14",
  "Zhvillimi profesional": "M3 18l6-9 4 5 3-4 5 8H3z M12 6l2-2m3 3h3",
  "Inovacioni teknologjik": "M7 7h10v10H7z M10 10h4v4h-4z M10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4",
  "Shkenca dhe edukimi": "M2 8l10-5 10 5-10 5z M6 11v5q6 6 12 0v-5m3-2v7",
  "Vizioni për të ardhmen": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M16.5 7.5l-3 6-6 3 3-6z",
  "Inovacioni": "M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8z M9 20h6m-5 2h4m-2-5v-5l3-3",
  "Saktësia": "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M12 1v6m0 10v6M1 12h6m10 0h6 M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  "Integriteti": "M12 2l8 3v6c0 5-4 8-8 11-4-3-8-6-8-11V5z M8 11l3 3 5-6",
  "Bashkëpunimi": "M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M5 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M19 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M10 9l-4 6m8-6 4 6m-10 3h8",
  "Zhvillimi i vazhdueshëm": "M3 11a9 9 0 0 1 16-5l2 2m0-5v5h-5 M21 13a9 9 0 0 1-16 5l-2-2m0 5v-5h5 M9 13l4-4m-3 0h3v3",
  "Qëndrueshmëria": "M4 15C3 6 12 7 20 3c1 10-3 17-11 15 M3 21c3-5 8-9 13-12",
};

export default function AboutSections({ about, lang }: { about: SiteContent["about"]; lang: Language }) {
  return (["history", "values"] as const).map(section => {
    const items = about?.[section];
    if (!items?.length) return null;
    const history = section === "history";
    const title = history
      ? (lang === "sq" ? "Historia jonë" : "Our history")
      : (lang === "sq" ? "Vlerat tona" : "Our values");
    const List = history ? "ol" : "ul";
    return (
      <section key={section} className={history ? "section" : "section soft"} aria-labelledby={section}>
        <div className="container">
          <h2 id={section}>{title}</h2>
          <List className={history ? styles.route : styles.values}>
            {items.map(item => (
              <li key={item._key}>
                <span className={styles.icon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={glyphs[item.titleSq?.trim() || ""] || "M12 2l9 10-9 10-9-10z M12 9l3 3-3 3-3-3z"}/>
                  </svg>
                </span>
                {history && <svg className={styles.segment} viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 4 C55 4 45 36 100 36" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
                </svg>}
                <div className={styles.copy}>
                  <h3>{localized(item, "title", lang)}</h3>
                  <p>{localized(item, "description", lang)}</p>
                </div>
              </li>
            ))}
          </List>
        </div>
      </section>
    );
  });
}
