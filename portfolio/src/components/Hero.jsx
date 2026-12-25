import Portrait from './Portrait';
import Word from './Word';
import { heroProof, personalInfo as me } from '../data/portfolio';
import { Icon, Out, Ring } from './ui';
import { useBacklight } from '../lib/useBacklight';

/* The letters stand behind him, his name sits over them */
export default function Hero() {
  const ref = useBacklight();
  return (
    <div className="hero poster" ref={ref}>
      <div className="poster__top"><p><b>AI products</b>Business platforms</p><p className="poster__open">Remote or hybrid<Icon name="laptop" size={22} /></p></div>
      <Word text="ENGINEER" ratio={0.42} />
      <Portrait />
      <div className="poster__name">
        <p className="script">Hello, I’m</p>
        <h1>Sohaib</h1>
        <p className="poster__role">AI &amp; full‑stack engineer</p>
        <p className="poster__bio">I build AI that listens and talks back, and the platforms US companies run on. From first idea to live release, I own it all.</p>
        <div className="poster__links">
          <Out href={me.linkedin} aria-label="LinkedIn"><Icon name="linkedin" size={42} /></Out>
          <Out href={me.github} aria-label="GitHub"><Icon name="github" size={42} /></Out>
          <Out href={me.resume}><Icon name="file" size={38} />Résumé</Out>
        </div>
      </div>
      <div className="poster__motto"><Ring name="code" /><p>Turning ideas<br />into working<br />AI products.</p></div>
      <dl className="poster__proof">{heroProof.map((m) => <div key={m.label}><dd>{m.value}</dd><dt>{m.label}</dt></div>)}</dl>
    </div>
  );
}
