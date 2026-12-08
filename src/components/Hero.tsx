import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowDownRight } from 'lucide-react';
import { PLAYER_INFO } from '../data/raphinha';
import type { Lang } from '../i18n/translations';
import { ClubBadge } from './VisualAssets';

const WIDTH = 480;
const HEIGHT = 640;
const COLUMNS = 8;
const LAST_FRAME = 47;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

function phase(progress: number, from: number, to: number) {
  const t = clamp((progress - from) / (to - from));
  return t * t * (3 - 2 * t);
}

export function Hero({ lang, prioritizePortrait }: { lang: Lang; prioritizePortrait: boolean }) {
  const es = lang === 'es';
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = section.current!;
    const stage = hero.querySelector<HTMLElement>('.hero-stage')!;
    const intro = stage.querySelector<HTMLElement>('.hero-title')!;
    const portrait = stage.querySelector<HTMLElement>('.hero-portrait')!;
    const number = stage.querySelector<HTMLElement>('.hero-number')!;
    const beat = stage.querySelector<HTMLElement>('.hero-beat')!;
    const finale = stage.querySelector<HTMLElement>('.hero-finale')!;
    const finish = new Image(4606, 3071);
    finish.alt = '';
    finale.prepend(finish);
    const cut = stage.querySelector<HTMLElement>('.hero-cut')!;
    const meter = stage.querySelector<HTMLElement>('.hero-progress')!;
    const player = stage.querySelector('canvas')!;
    const context = player.getContext('2d');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const frames = new Image();
    let request = 0;
    let origin = 0;
    let distance = 1;
    let previous = -1;
    let nearby = prioritizePortrait;
    let ready = false;
    let photoReady = false;
    let lastProgress = -1;

    function paint() {
      request = 0;
      const p = motion.matches ? 0 : clamp((window.scrollY - origin) / distance);
      if (p === lastProgress) return;
      lastProgress = p;
      const enter = phase(p, 0, .26);
      const exit = phase(p, .71, .89);
      const finalScene = p >= .8 && photoReady;
      const middleScene = p >= .2 && !finalScene;
      const sweep = p < .5 ? phase(p, .13, .27) : phase(p, .73, .87);
      cut.style.transform = `translate3d(${(1 - sweep * 2) * 110}%, 0, 0) skewX(-13deg)`;
      const action = clamp((p - .22) / .54);
      const caption = phase(p, .21, .33) * (1 - phase(p, .69, .79));
      intro.style.opacity = String(1 - phase(p, .02, .17));
      intro.style.transform = `translate3d(0, ${-55 * enter}px, 0)`;
      intro.inert = p >= .16;
      number.style.transform = `translate3d(${-95 * enter}%, 0, 0) scale(${1 + .16 * enter})`;
      portrait.style.opacity = middleScene && ready || finalScene ? '0' : '1';
      portrait.style.transform = `translate3d(${-26 * enter}%, 0, 0) scale(${1 + .13 * enter})`;
      beat.style.opacity = String(caption);
      beat.style.transform = `translate3d(0, ${(1 - caption) * 32}px, 0)`;
      finale.style.opacity = finalScene ? '1' : '0';
      finish.style.transform = `scale(${1.24 - .24 * phase(p, .69, 1)})`;
      meter.style.transform = `scaleX(${p})`;
      if (!ready || !context) return;
      player.style.opacity = middleScene ? '1' : '0';
      player.style.transform = `translate3d(${(1 - enter) * 36 - action * 19 + exit * 23}%, 0, 0) scale(${1 + action * .09})`;
      const frame = Math.round(action * LAST_FRAME);
      if (previous === frame) return;
      context.clearRect(0, 0, WIDTH, HEIGHT);
      context.drawImage(frames, frame % COLUMNS * WIDTH, Math.floor(frame / COLUMNS) * HEIGHT,
        WIDTH, HEIGHT, 0, 0, WIDTH, HEIGHT);
      previous = frame;
    }

    function schedule() {
      if (!request) request = requestAnimationFrame(paint);
    }
    function measure() {
      origin = hero.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(hero).scrollMarginTop);
      distance = Math.max(1, hero.offsetHeight - stage.offsetHeight);
      if (nearby && !motion.matches) {
        if (context && !frames.src) frames.src = '/media/raphinha-celebration-frames.webp';
        if (!finish.src) finish.src = '/media/raphinha-wings.webp';
      }
      lastProgress = -1;
      schedule();
    }
    frames.onload = () => { ready = true; measure(); };
    finish.onload = () => { photoReady = true; measure(); };
    const resize = new ResizeObserver(measure);
    resize.observe(hero);
    resize.observe(stage);
    const proximity = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      nearby = true;
      proximity.disconnect();
      measure();
    }, { rootMargin: '300px' });
    if (!nearby) proximity.observe(hero);
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    motion.addEventListener('change', measure);
    return () => {
      frames.onload = finish.onload = null;
      finish.remove();
      cancelAnimationFrame(request);
      resize.disconnect();
      proximity.disconnect();
      window.removeEventListener('scroll', schedule);
      motion.removeEventListener('change', measure);
    };
  }, [prioritizePortrait]);

  return (
    <section id="top" className="site-hero" ref={section} aria-label="Raphinha">
      <div className="hero-stage">
        <div className="shell hero-layout">
          <span className="hero-number" aria-hidden="true">11</span>
          <div className="hero-portrait">
            <img src="/media/raphinha-portrait.webp" alt="Raphinha" width="1920" height="1080"
              loading={prioritizePortrait ? 'eager' : 'lazy'} fetchPriority={prioritizePortrait ? 'high' : 'auto'} />
          </div>
          <div className="hero-title">
            <p className="hero-club"><ClubBadge club="FC Barcelona" size="sm" /> FC Barcelona <span>/</span> {es ? 'Brasil' : 'Brazil'}</p>
            <h1>Raphinha<span>.</span></h1>
            <p className="hero-name">{PLAYER_INFO.name}</p>
            <p className="hero-intro">{es ? 'De Porto Alegre al Camp Nou. La historia del extremo brasileño a través de sus partidos y sus números.' : 'From Porto Alegre to Camp Nou. The story of the Brazilian winger through his matches and numbers.'}</p>
            <div className="actions">
              <a className="button button-primary" href="#matches">{es ? 'Explorar partidos' : 'Explore matches'}<ArrowDownRight size={18} /></a>
              <a className="button button-outline" href="#stats">{es ? 'Estadísticas' : 'Statistics'}</a>
            </div>
          </div>
          <canvas width={WIDTH} height={HEIGHT} aria-hidden="true" />
          <div className="hero-beat" aria-hidden="true">
            <p>FC Barcelona &nbsp; / &nbsp; 2024–25</p>
            <strong>{es ? '34 goles' : '34 goals'}<span>.</span></strong>
            <p>{es ? '57 partidos oficiales' : '57 official matches'}</p>
          </div>
        </div>
        <div className="hero-finale" aria-hidden="true">
          <div className="shell"><p>{es ? 'El capitán' : 'The captain'}</p><strong>Raphinha<span>.</span></strong></div>
        </div>
        <div className="hero-cut" aria-hidden="true">11</div>
        <div className="shell hero-guide" aria-hidden="true">
          <ArrowDown size={16} /><span>{es ? 'Desliza para explorar' : 'Scroll to explore'}</span>
          <div><i className="hero-progress" /></div><span>11</span>
        </div>
      </div>
    </section>
  );
}
