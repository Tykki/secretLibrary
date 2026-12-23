import { useState } from "react";
import { useNavigate } from "react-router";
import { AccessModal } from "~/accessModel";
import { Brand } from '~/brand';

export function meta() {
  return [{title: 'Secret Library'}]
}


export default function Entrance() {
  const [spanks, setSpanks] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();

  function spank() {
    const next = spanks + 1;
    setSpanks(next);
    if (next >= 3) setModalOpen(true);
  }

  return (
    <main className="entrance-page">
      <div className="entrance-grain" />
      <header className="entrance-header"><Brand /><span className="private-label"><span /> PRIVATE ARCHIVE</span></header>
      <section className="entrance-content">
        <div className="entrance-copy">
          <p className="eyebrow">A PLACE BETWEEN THE PAGES</p>
          <h1>The Secret<br /><em>Library.</em></h1>
          <p className="entrance-tagline">Some stories are meant<br />to be discovered.</p>
          <div className="entrance-rule"><span /> ✦ <span /></div>
          <p className="entrance-instruction">Give the peach a good spank<br />to unlock the library.</p>
          <p className="entrance-counter">{spanks > 0 ? `${Math.min(spanks, 3)} / 3 taps · the lock is stirring` : "A little mischief opens many doors."}</p>
        </div>
        <div className="peach-stage">
          <div className="peach-halo" />
          <div className="velvet-pillow" />
          <button className={`peach-button${spanks > 0 ? " peach-hit" : ""}`} onClick={spank} aria-label="Spank the peach to open the library">
            <span className="peach-leaf" />
            <span className="peach-fruit"><span className="peach-cleft" /></span>
            <span className="peach-shine" />
            {spanks > 0 && <span className="peach-pulse" key={spanks} />}
          </button>
          <p className="peach-caption">{spanks >= 2 ? "One more..." : "Tap to unlock"}</p>
        </div>
      </section>
      <footer className="entrance-footer"><span>EST. MMXXVI</span><span>✦</span><span>FOR THOSE WHO SEEK MORE</span></footer>
      {modalOpen && <AccessModal onClose={() => setModalOpen(false)} onEnter={() => navigate("/home")} />}
    </main>
  );
}