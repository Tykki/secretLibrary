import { useParams, Link, useNavigate } from "react-router";
import { useState } from "react";
import { stories } from "~/testStories";
import { ArrowLeft, Check, ArrowRight, Bookmark } from "lucide-react";

export default function Reader() {
  const { slug } = useParams();
  const story = stories.find((item) => item.slug === slug);
  const [fontLarge, setFontLarge] = useState(false);
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();
  if (!story) return <div className="not-found"><h1>That story is misplaced.</h1><Link to="/library">Return to the library</Link></div>;
  const currentIndex = stories.findIndex((s) => s.slug === story.slug);
  const previous = stories[(currentIndex - 1 + stories.length) % stories.length];
  const next = stories[(currentIndex + 1) % stories.length];

  return (
    <div className="app-shell reader-shell">
     
      <main className="reader-page">
        <div className="reader-toolbar">
          <Link to="/library" className="back-link"><ArrowLeft size={15} /> Back to Library</Link>
          <div><button className={fontLarge ? "active-tool icon-button" : "icon-button"} onClick={() => setFontLarge(!fontLarge)} aria-label="Toggle larger text">Aa</button><button className={saved ? "active-tool icon-button" : "icon-button"} onClick={() => setSaved(!saved)} aria-label="Bookmark story"><Bookmark size={17} /></button></div>
        </div>
        <article className="reader-article">
          <div className={`reader-copy${fontLarge ? " reader-copy-large" : ""}`}>
            <p className="eyebrow">{story.genre.toUpperCase()} · {story.minutes} MIN READ</p>
            <h1>{story.title}</h1>
            <p className="reader-subtitle">{story.subtitle}</p>
            <div className="reader-flourish">✦ ───────── ✦</div>
            {story.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            <div className="reader-endmark">✧</div>
            <p className="reader-endnote">You have reached the end of this story.</p>
            {saved && <p className="saved-note"><Check size={14} /> Saved to your reading list (demo).</p>}
          </div>
        </article>
        <div className="reader-pagination"><button className="button button-outline" onClick={() => navigate(`/story/${previous.slug}`)}><ArrowLeft size={15} /> Previous</button><button className="button button-gold" onClick={() => navigate(`/story/${next.slug}`)}>Next story <ArrowRight size={15} /></button></div>
      </main>

    </div>
  );
}