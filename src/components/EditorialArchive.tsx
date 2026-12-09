import { CLUB_SEASON_SOURCE, UEFA_SEASON_SOURCE, UEFA_RECORD_SOURCE } from '../data/raphinha';
import type { Lang } from '../i18n/translations';

const records = [
  { value: '13', title: { es: 'Récord brasileño en una Champions', en: 'Brazilian record in a Champions League season' },
    detail: { es: 'Goles en 2024/25. Compartió el liderato goleador con Serhou Guirassy.', en: 'Goals in 2024/25. He shared the scoring lead with Serhou Guirassy.' }, source: UEFA_RECORD_SOURCE, publisher: 'UEFA' },
  { value: '9', title: { es: 'Líder de asistencias en Europa', en: 'European assists leader' },
    detail: { es: 'Asistencias en la Champions League 2024/25, en 14 partidos.', en: 'Assists in the 2024/25 Champions League, across 14 matches.' }, source: UEFA_SEASON_SOURCE, publisher: 'UEFA' },
  { value: '34', title: { es: 'Su curso de 34 goles', en: 'His 34-goal season' },
    detail: { es: 'Goles en 57 partidos oficiales con el Barça en 2024/25.', en: 'Goals in 57 official appearances for Barça in 2024/25.' }, source: CLUB_SEASON_SOURCE, publisher: 'FC Barcelona' },
];
const facts = [
  [{ es: 'Ronaldinho, amigo de la familia', en: 'Ronaldinho, a family friend' },
    { es: 'Los dos nacieron en Porto Alegre. Mucho antes de que Raphinha llegara al Barça, su padre ya era amigo de Ronaldinho.', en: 'Both were born in Porto Alegre. Long before Raphinha joined Barça, his father was already friends with Ronaldinho.' }],
  [{ es: 'El ritmo viene de casa', en: 'Rhythm runs in the family' },
    { es: 'Su padre, Maninho, toca la percusión en el grupo brasileño Samba Tri. Ronaldinho apoyó a la banda cuando empezaba.', en: 'His father, Maninho, plays percussion in the Brazilian band Samba Tri. Ronaldinho supported the band in its early days.' }],
  [{ es: 'Antes del 11 llevó el 22', en: 'Before 11, he wore 22' },
    { es: 'En su primera temporada en Barcelona, la 2022/23, Raphinha ganó la Liga con el dorsal 22.', en: 'Raphinha won the league wearing number 22 in his first Barcelona season, 2022/23.' }],
  [{ es: 'Tres goles para el partido 100', en: 'Three goals in game 100' },
    { es: 'El día que alcanzó los cien partidos con el Barça, marcó un triplete al Bayern de Múnich en la Champions.', en: 'He marked his 100th appearance for Barça with a Champions League hat-trick against Bayern Munich.' }],
];
const magazine = 'https://www.fcbarcelona.com/fcbarcelona/document/2026/02/03/2ad268d4-94e8-4981-83d4-e179d61537f3/FCB113_CAS.pdf#page=24';

export function EditorialArchive({ lang }: { lang: Lang }) {
  const es = lang === 'es';

  return (
    <>
      <section id="records" className="section records-section" aria-labelledby="records-heading">
        <div className="shell">
          <div className="section-heading"><div>
            <h2 id="records-heading">{es ? 'Récords y marcas' : 'Records and milestones'}<span>.</span></h2>
            <p>{es ? 'La temporada 2024/25, en tres cifras documentadas.' : 'Three documented numbers from the 2024/25 season.'}</p>
          </div></div>
          <ol className="records-grid">
            {records.map((record) => (
              <li key={record.value}>
                <strong className="record-value">{record.value}</strong>
                <h3 className="subheading">{record.title[lang]}</h3>
                <p>{record.detail[lang]}</p>
                <a className="text-link" href={record.source}>{record.publisher}</a>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="facts" className="section" aria-labelledby="facts-heading">
        <div className="shell facts-layout">
          <img src={`${import.meta.env.BASE_URL}media/raphinha-badge.webp`} alt={es ? 'Raphinha mira el escudo del Barça' : 'Raphinha looking at the Barça crest'} loading="lazy" width="3000" height="2000" />
          <div>
            <div className="section-heading"><h2 id="facts-heading">{es ? 'Datos curiosos' : 'Fun facts'}<span>.</span></h2></div>
            <ol>
              {facts.map(([title, detail], index) => (
                <li key={title.es}>
                  <span className="meta" aria-hidden="true">0{index + 1}</span>
                  <div><h3 className="subheading">{title[lang]}</h3><p>{detail[lang]}</p></div>
                </li>
              ))}
            </ol>
            <div className="actions">
              <a className="text-link" href={magazine}>Revista Barça · 113</a>
              <a className="text-link" href="https://www.fcbarcelona.com/en/news/4313015/three-years-since-raphinhas-presentation/amp">{es ? 'El dorsal 22' : 'Number 22'}</a>
              <a className="text-link" href="https://www.fcbarcelona.com/en/news/4154368/century-hat-trick-for-raphinha">{es ? 'Partido 100' : 'Game 100'}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
