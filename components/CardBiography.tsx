'use client';

import { useId, useState } from 'react';
import type { Media } from '../content/types';
import Modal from './Modal';

/*
 * "Read biography" on a person card: opens the full biography in a pop-up over the page,
 * with the person's photo, name and role. The text is in the page from the start, so it is still indexed.
 */
export default function CardBiography({ name, role, image, summary, paragraphs }: {
  name: string;
  role?: string;
  image?: Media;
  summary: string;
  paragraphs: string[];
}) {
  const [open, setOpen] = useState(false);
  const headingId = useId();

  return <div className="bi-card-more">
    <button type="button" className="bi-card-more-button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
      {summary}<span className="bi-visually-hidden">: {name}</span>
    </button>
    <Modal open={open} onClose={() => setOpen(false)} labelledBy={headingId} className="bi-dialog-biography">
      <div className="bi-biography">
        {image && <img className="bi-biography-photo" src={image.src} alt={image.alt} style={image.focalPoint ? { objectPosition: image.focalPoint } : undefined} loading="lazy"/>}
        <div className="bi-biography-head">
          {role && <p className="bi-label">{role}</p>}
          <h2 className="bi-heading" id={headingId}>{name}</h2>
        </div>
      </div>
      <div className="bi-biography-text">{paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
    </Modal>
  </div>;
}
