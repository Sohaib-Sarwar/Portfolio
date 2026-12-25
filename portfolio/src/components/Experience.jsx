import { personalInfo as me, roles } from '../data/portfolio';
import { Facts, Title } from './ui';

/* First and last column of each role's bar, newest first */
const SPAN = [[8, 20], [4, 8], [1, 4]];
export const Experience = () => (
  <>
    <Title side={<span className="aside">99 Technologies, Islamabad</span>}>Promoted twice in seven months</Title>
    <ol className="bars">
      {roles.map((r, i) => (
        <li key={r.role}>
          <div className="bars__bar" style={{ '--from': SPAN[i][0], '--to': SPAN[i][1] }}><b>{r.role}</b><span>{r.period}</span></div>
          <div className="bars__info" style={{ '--from': SPAN[i][0] }}><Facts items={r.impact} /></div>
        </li>
      )).reverse()}
    </ol>
  </>
);

export const Quote = () => (
  <blockquote className="quote"><p>{me.philosophy}</p><span className="script">Sohaib</span></blockquote>
);
