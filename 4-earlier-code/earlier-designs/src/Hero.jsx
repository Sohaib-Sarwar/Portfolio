import { personalInfo as me } from '../../src/data/portfolio';
import Portrait from './Portrait';
import Word from './Word';
import { proof } from './content';
import { Facts, Icon, Out } from './ui';
import { useBacklight } from './useBacklight';

export default function Hero() {
  const ref = useBacklight();
  return (
    <div className="hero hero--name" ref={ref}>
      <div className="hero__top"><p className="script">Hello, I’m</p><p className="open"><Icon name="laptop" size={24} />Remote or hybrid</p></div>
      <Word text="SOHAIB" />
      <Portrait />
      <div className="hero__info">
        <div className="hero__left">
          <h1><span className="sr">Sohaib, </span>AI and full‑stack engineer</h1>
          <div className="actions"><a className="btn btn--solid" href="#products">See my work</a><Out className="btn" href={me.resume}>Résumé</Out></div>
        </div>
        <div className="hero__right"><Facts items={proof} /></div>
      </div>
    </div>
  );
}
