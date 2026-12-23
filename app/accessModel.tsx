import { useState, type FormEvent } from "react";
import { ArrowRight, BookOpen, KeyRound, LockKeyhole, LogIn, X } from "lucide-react";


export function AccessModal({ onClose, onEnter }: { onClose: () => void; onEnter: () => void }) {
  const [tab, setTab] = useState<"login" | "invite">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [invite, setInvite] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (tab === "login") {
      if (!email.trim() || !password.trim()) {
        setMessage("Enter an email address and password to continue.");
        return;
      }
      setMessage("Demo access granted. Authentication will be connected later.");
      window.setTimeout(onEnter, 450);
    } else {
      if (!invite.trim()) {
        setMessage("Enter your invitation code to continue.");
        return;
      }
      // Demo-only acceptance. Replace this check with a server-validated invite.
      if (["LIBRARY-2026", "MIDNIGHT", "PEACH"].includes(invite.trim().toUpperCase())) {
        setMessage("Your invitation is recognized. Welcome in.");
        window.setTimeout(onEnter, 450);
      } else {
        setMessage("That code wasn't recognized. Try LIBRARY-2026 for this UI demo.");
      }
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="access-modal" role="dialog" aria-modal="true" aria-labelledby="access-title">
        <button className="modal-close icon-button" onClick={onClose} aria-label="Close access window"><X size={19} /></button>
        <div className="modal-emblem"><BookOpen size={27} strokeWidth={1.2} /></div>
        <p className="eyebrow">A PRIVATE COLLECTION</p>
        <h2 id="access-title">The door is open.</h2>
        <p className="modal-intro">A quiet place for stories worth keeping.</p>
        <div className="access-tabs" role="tablist">
          <button className={tab === "login" ? "active" : ""} onClick={() => { setTab("login"); setMessage(""); }}>Member login</button>
          <button className={tab === "invite" ? "active" : ""} onClick={() => { setTab("invite"); setMessage(""); }}>Invitation</button>
        </div>
        <form onSubmit={submit}>
          {tab === "login" ? (
            <>
              <label className="field-label" htmlFor="email">Email address</label>
              <div className="input-wrap"><LogIn size={16} /><input id="email" type="email" placeholder="reader@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              <label className="field-label" htmlFor="password">Password</label>
              <div className="input-wrap"><LockKeyhole size={16} /><input id="password" type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
            </>
          ) : (
            <>
              <label className="field-label" htmlFor="invite">Your invitation code</label>
              <div className="input-wrap"><KeyRound size={16} /><input id="invite" placeholder="Enter your private code" value={invite} onChange={(e) => setInvite(e.target.value)} /></div>
              <p className="field-hint">An invitation is required to join this private collection.</p>
            </>
          )}
          {message && <p className="form-message" role="status">{message}</p>}
          <button className="button button-gold button-full" type="submit">{tab === "login" ? "Enter the Library" : "Accept Invitation"} <ArrowRight size={16} /></button>
        </form>
        <p className="modal-footnote"><LockKeyhole size={12} /> Entry is reserved for invited readers.</p>
      </section>
    </div>
  );
}