'use client';

import { useEffect, useState } from 'react';

const KEY = 'jb-age-confirmed';

// Shown on every page until the visitor confirms. The confirmation is
// remembered in this browser so it doesn't reappear on every click.
export default function AgeGate() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === 'yes') setShow(false);
    } catch {
      /* storage blocked: keep asking */
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = show ? 'hidden' : '';
  }, [show]);

  if (!show) return null;

  const confirm = () => {
    try {
      localStorage.setItem(KEY, 'yes');
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  return (
    <div className="age" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="panel">
        <div className="eyebrow">Jessie Bell Fiction</div>
        <h2 id="age-title">For adult readers</h2>
        <p>
          This author website features mature fiction, complicated relationships, and adult themes.
          Please confirm you are 18 or older to continue.
        </p>
        <div className="buttons">
          <button className="btn" onClick={confirm}>I am 18 or older</button>
          <a className="btn secondary" href="https://www.google.com/">Exit</a>
        </div>
      </div>
    </div>
  );
}
