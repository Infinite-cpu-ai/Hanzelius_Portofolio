import { useRef } from 'react';
import { X } from 'lucide-react';
import styles from './Certificate.module.css';

const RIBBONS = {
  1: { label: '1ST', face: '#f7bf43', edge: '#f78b24' },
  2: { label: '2ND', face: '#bfccf7', edge: '#8590d3' },
};

/** Shown until the real certificate is added. Plain bars stand in for the text. */
const Placeholder = ({ place }) => {
  const ribbon = RIBBONS[place] ?? RIBBONS[2];
  return (
    <svg className={styles.paper} viewBox="0 0 141 100" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <rect width="141" height="100" fill="#fefeff" />
      <path fill="#bfccf7" d="M4 4h133v92H4zM7 7v86h127V7z" />
      <path fill="#8590d3" d="M4 4h7v7H4zM130 4h7v7h-7zM4 89h7v7H4zM130 89h7v7h-7z" />
      <image href="/favicon.svg" x="56" y="10" width="29" height="29" />
      <path fill="#1c2059" d="M36 44h69v6H36z" />
      <path fill="#bfccf7" d="M24 57h93v3H24zM34 65h73v3H34zM24 81h36v2H24z" />
      <path fill={ribbon.edge} d="M101 76h8v17l-4-3-4 3zM113 76h8v17l-4-3-4 3z" />
      <path fill={ribbon.edge} d="M105 60h12v3h4v4h3v12h-3v4h-4v3h-12v-3h-4v-4h-3V67h3v-4h4z" />
      <path fill={ribbon.face} d="M105 64h12v3h3v12h-3v3h-12v-3h-3V67h3z" />
      <text x="111" y="76.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#1c2059">
        {ribbon.label}
      </text>
    </svg>
  );
};

/** A framed certificate. With an image it opens full size; without one it shows the placeholder. */
export default function Certificate({ title, image, place }) {
  const dialog = useRef(null);

  if (!image) {
    return (
      <div className={styles.frame}>
        <Placeholder place={place} />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        className={`${styles.frame} ${styles.clickable}`}
        onClick={() => dialog.current.showModal()}
        aria-label={`View certificate: ${title}`}
      >
        <img className={styles.paper} src={image} alt="" loading="lazy" />
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={`Certificate: ${title}`}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <div className={styles.inner}>
          <button type="button" className={styles.close} onClick={() => dialog.current.close()} aria-label="Close">
            <X />
          </button>
          <img src={image} alt={`Certificate for ${title}`} />
        </div>
      </dialog>
    </>
  );
}
