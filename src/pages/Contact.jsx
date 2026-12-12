import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import PixelArt from '../brand/PixelArt';
import { iceFloe } from '../brand/scenery';
import { contact } from '../data/content';
import Mascot from '../components/Mascot';
import styles from './Contact.module.css';

const floe = iceFloe(96, 20);

// pose = what Sealius does while this row is pointed at or focused
const ROWS = [
  { label: 'WhatsApp', value: contact.phone, href: contact.whatsapp, Icon: Phone, pose: 'wave' },
  { label: 'GitHub', value: 'Infinite-cpu-ai', href: contact.github, Icon: Github, pose: 'game' },
  { label: 'LinkedIn', value: 'Hanzelius', href: contact.linkedin, Icon: Linkedin, pose: 'proud' },
];

const Contact = () => {
  const [pose, setPose] = useState('idle');
  const [copy, setCopy] = useState('ready');
  const emailRef = useRef(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopy('done');
    } catch {
      // No clipboard access: select the address so it can be copied by hand.
      window.getSelection().selectAllChildren(emailRef.current);
      setCopy('manual');
    }
    timer.current = setTimeout(() => setCopy('ready'), 2400);
  };

  const reacts = (next) => ({
    onPointerEnter: () => setPose(next),
    onPointerLeave: () => setPose('idle'),
    onFocus: () => setPose(next),
    onBlur: () => setPose('idle'),
  });

  return (
    <div className={styles.layout}>
      <section>
        <h1>Get in Touch</h1>
        <p className="lead">
          I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
        </p>

        <ul className={styles.list}>
          <li className={`panel ${styles.row}`} {...reacts('mail')}>
            <span className={styles.icon}>
              <Mail />
            </span>
            <span className={styles.text}>
              <strong>Email</strong>
              <a ref={emailRef} href={`mailto:${contact.email}`}>
                {contact.email.split('@')[0]}
                <wbr />@{contact.email.split('@')[1]}
              </a>
            </span>
            <button type="button" className={styles.copy} onClick={copyEmail} aria-label="Copy email address">
              {copy === 'done' ? <Check size={20} /> : <Copy size={20} />}
            </button>
          </li>
          {ROWS.map(({ label, value, href, Icon, pose: rowPose }) => (
            <li key={label} {...reacts(rowPose)}>
              <a className={`panel ${styles.row} ${styles.link}`} href={href} target="_blank" rel="noreferrer">
                <span className={styles.icon}>
                  <Icon size={22} />
                </span>
                <span className={styles.text}>
                  <strong>{label}</strong>
                  <span>{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.where}>
          <MapPin size={20} aria-hidden="true" /> {contact.location}
        </p>
        <p className={styles.status} role="status">
          {copy === 'done' && 'Email copied.'}
          {copy === 'manual' && 'Email selected. Press Ctrl+C or Cmd+C to copy it.'}
        </p>
      </section>

      <div className={styles.stage}>
        <div className={styles.buddy}>
          <Mascot pose={copy === 'done' ? 'cheer' : pose} interactive />
        </div>
        <PixelArt art={floe} className={styles.floe} />
      </div>
    </div>
  );
};

export default Contact;
