import edgeLeft from './edge-left.webp';
import edgeRight from './edge-right.webp';
import a640 from './portrait-640.avif';
import a900 from './portrait-900.avif';
import a1254 from './portrait-1254.avif';
import w640 from './portrait-640.webp';
import w900 from './portrait-900.webp';
import w1254 from './portrait-1254.webp';

const set = (a, b, c) => `${a} 640w, ${b} 900w, ${c} 1254w`;
const SIZES = '(max-aspect-ratio: 1/1) 100vw, 56vw';
const Light = ({ side, src }) => <span className={`light light--${side}`} style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }} />;

export default function Portrait() {
  return (
    <div className="figure">
      <picture>
        <source type="image/avif" srcSet={set(a640, a900, a1254)} sizes={SIZES} />
        <img src={w900} srcSet={set(w640, w900, w1254)} sizes={SIZES} width="1254" height="1254" alt="Sohaib, software engineer" fetchPriority="high" />
      </picture>
      <Light side="l" src={edgeLeft} /><Light side="r" src={edgeRight} />
    </div>
  );
}
