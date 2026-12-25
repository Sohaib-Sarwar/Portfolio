import { useState } from 'react';
import { personalInfo as me } from '../../src/data/portfolio';
import Word from './Word';
import { Icon, Out, Ring } from './ui';

/* Opens the visitor's own email app with the message ready to send */
const send = (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.currentTarget));
  const body = `${f.message}\n\n${f.name}\n${f.email}`;
  window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(`Message from ${f.name}`)}&body=${encodeURIComponent(body)}`;
};
export const Form = () => (
  <form className="form" onSubmit={send}>
    <label>Your name<input name="name" autoComplete="name" required /></label>
    <label>Your email<input name="email" type="email" autoComplete="email" required /></label>
    <label className="form__wide">Message<textarea name="message" rows="3" required /></label>
    <button type="submit" className="btn btn--solid send">Send message <Icon name="send" size={18} /></button>
  </form>
);

export function Rows() {
  const [copied, setCopied] = useState(false);
  // Copying needs a secure page; anywhere else the email app opens instead
  const copy = async () => {
    try { await navigator.clipboard.writeText(me.email); } catch { window.location.href = `mailto:${me.email}`; return; }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <ul className="crows">
      <li><button type="button" onClick={copy}><Ring name="mail" /><span aria-live="polite">{copied ? 'Email copied' : 'Copy my email'}</span></button></li>
      <li><Out href={me.linkedin}><Ring name="linkedin" />LinkedIn</Out></li>
      <li><Out href={me.github}><Ring name="github" />GitHub</Out></li>
      <li><Out href={me.resume}><Ring name="file" />Résumé</Out></li>
      <li><p><Ring name="place" />Islamabad, Pakistan</p></li>
    </ul>
  );
}

export default function Contact() {
  return (
    <>
      <Word text="LET’S TALK" ratio={0.25} />
      <h2 className="sr">Contact</h2>
      <div className="contact">
        <div><p className="contact__lead">Tell me what you need built.</p><Rows /></div>
        <Form />
      </div>
    </>
  );
}
