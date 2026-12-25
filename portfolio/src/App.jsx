import Contact from './components/Contact';
import { Experience, Quote } from './components/Experience';
import Hero from './components/Hero';
import Nav from './components/Nav';
import { Certs, Skills } from './components/Skills';
import Time from './components/Time';
import { Clients, Products } from './components/Work';

export default function App() {
  return (
    <div className="site">
      <Nav />
      <main>
        <section id="hero"><Hero /></section>
        <section id="products"><Products /></section>
        <section id="clients"><Clients /></section>
        <section id="experience"><Experience /></section>
        <section id="quote"><Quote /></section>
        <section id="skills"><Skills /></section>
        <section id="certs"><Certs /></section>
        <section id="time"><Time /></section>
        <section id="contact"><Contact /></section>
      </main>
      <footer>Muhammad Sohaib Sarwar, Islamabad</footer>
    </div>
  );
}
