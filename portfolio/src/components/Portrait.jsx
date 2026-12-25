/* photos/ also holds a second portrait, turned-*. To use it, change `front` to `turned` in the pattern and in ID. */
const files = import.meta.glob('../assets/photos/front-*.{avif,webp}', { eager: true, import: 'default' });
const ID = 'front';
const file = (name) => files[`../assets/photos/${ID}-${name}`];
const set = (type) => [640, 900, 1254].map((w) => `${file(`${w}.${type}`)} ${w}w`).join(', ');
const SIZES = '(max-aspect-ratio: 1/1) 100vw, 56vw';
const Light = ({ side, src }) => <span className={`light light--${side}`} style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }} />;

export default function Portrait() {
  return (
    <div className="figure">
      <picture>
        <source type="image/avif" srcSet={set('avif')} sizes={SIZES} />
        <img src={file('900.webp')} srcSet={set('webp')} sizes={SIZES} width="1254" height="1254" alt="Sohaib, software engineer" fetchPriority="high" />
      </picture>
      <Light side="l" src={file('left.webp')} /><Light side="r" src={file('right.webp')} />
    </div>
  );
}
