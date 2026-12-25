import { useState } from 'react';
import { formatTime, HOME, PLACES, useDisplayedTime } from '../lib/worldTime';
import Clock from './Clock';
import Globe from './Globe';
import { Title } from './ui';

const useCity = () => {
  const [pick, setPick] = useState({ place: HOME, key: 0 });
  return { pick, choose: (place) => setPick((p) => ({ place, key: p.key + 1 })), time: useDisplayedTime() };
};
const Cities = ({ pick, choose, time }) => (
  <div className="cities">
    {PLACES.map((p) => <button key={p.code} type="button" aria-pressed={p === pick.place} onClick={() => choose(p)}><span>{p.city}</span><b>{time ? formatTime(time, p.tz) : ''}</b></button>)}
  </div>
);
export default function Time() {
  const city = useCity();
  return (
    <>
      <Title>Working across time zones</Title>
      <div className="dials"><div className="dial dial--clock"><Clock place={city.pick.place} /></div><div className="dial"><Globe place={city.pick.place} focusKey={city.pick.key} /></div></div>
      <Cities {...city} />
    </>
  );
}
