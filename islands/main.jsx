/*! UI animation components: React Bits (reactbits.dev), Copyright (c) 2026 David Haz, MIT + Commons Clause. Full licence: licenses/react-bits.txt */
// Компоненты React Bits на статичной странице: каждый живёт в своём контейнере, остальное — обычный HTML.
import { useEffect, useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import SplitText from './react-bits/SplitText.jsx';
import StickerPeel from './react-bits/StickerPeel.jsx';
import CurvedLoop from './react-bits/CurvedLoop.jsx';
import BounceCards from './react-bits/BounceCards.jsx';
import Magnet from './react-bits/Magnet.jsx';

const $ = s => document.querySelector(s);
const put = (el, node) => el && createRoot(el).render(node);
const useWidth = () => {
  const [w, set] = useState(document.documentElement.clientWidth);
  useEffect(() => {
    let t;
    const on = () => { clearTimeout(t); t = setTimeout(() => set(document.documentElement.clientWidth), 180); };
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, []);
  return w;
};

/* наклейка с лицом лежит поверх второй «O»; отклеил — под ней буква */
const Sticker = () => {
  const w = useWidth();
  const [at, set] = useState(null);
  useLayoutEffect(() => {
    let on = true;
    document.fonts.ready.then(() => {
      if (!on) return;
      const o = $('#oh').getBoundingClientRect(), p = $('#sticker').getBoundingClientRect();
      set({ w, x: o.left + o.width / 2 - p.left - p.width / 2, y: o.top + o.height / 2 - p.top - p.height / 2, size: o.width * 1.26 });
    });
    return () => { on = false; };
  }, [w]);
  if (!at) return null;
  return (
    <StickerPeel key={at.w} imageSrc="media/art/face.png" width={at.size} initialPosition={{ x: at.x, y: at.y }} rotate={-3}
      backColor="#17a35f" finish="matte" peelBackHoverPct={22} peelBackActivePct={34} curlRadius={Math.max(5, at.size * 0.05)} shadowIntensity={0.55} lightingIntensity={0.25} swing={0.8} />
  );
};

const Cards = ({ items: every, onOpen }) => {
  const w = useWidth(), items = every.slice(0, w < 700 ? 3 : w < 1024 ? 5 : every.length), n = items.length;
  const wide = Math.min(w - 48, 1180), size = Math.round(w < 700 ? wide * 0.43 : Math.min(270, wide * (w < 1024 ? 0.3 : 0.26)));
  return (
    <BounceCards key={n} images={items.map(i => ({ src: i.src, alt: i.alt }))} containerWidth="100%" containerHeight={Math.round(size * 1.38)} cardSize={size}
      spread={(wide - size * 1.1) / (n - 1)} rotation={7} arc={size * 0.07} radius={0} borderWidth={Math.round(size * 0.045)} borderColor="#fafbf9" bounciness={0.35} hoverScale={1.08}
      pushDistance={size * 0.18} animationDelay={0.05} onCardClick={i => onOpen(items[i])} />
  );
};

window.RB = {
  hero() {
    const h = $('#word');
    if (h) put(h, <SplitText text="PORTFOLIO" tag="span" splitType="chars" delay={38} duration={0.8} ease="expo.out" trigger="load" from={{ yPercent: 105 }} to={{ yPercent: 0 }} textAlign="left" className="split" />);
    put($('#sticker'), <Sticker />);
    put($('#loop'), <CurvedLoop marqueeText="Danylo Korobko" separator={'\u2002/\u2002'} separatorColor="#1fcf7c" shape="wave" curveAmount={26} speed={0.45} fontSize={168} fontWeight={900} letterSpacing={-4} interactive />);
  },
  magnets() {
    document.querySelectorAll('[data-magnet]').forEach(a => {
      const box = document.createElement('span');
      a.replaceWith(box);
      put(box, <Magnet padding={36} magnetStrength={7} maxOffset={9}><span ref={el => { if (el && a.parentNode !== el) el.appendChild(a); }} /></Magnet>);
    });
  },
  cards(items, onOpen) {
    const el = $('#polaroids');
    new IntersectionObserver((e, io) => { if (e[0].isIntersecting) { io.disconnect(); put(el, <Cards items={items} onOpen={onOpen} />); } }, { rootMargin: '-60px' }).observe(el);
  }
};
