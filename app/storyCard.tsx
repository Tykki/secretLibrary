import {type Story} from './testStories' 
import { Link } from 'react-router'
import { Bookmark } from "lucide-react";

export function StoryCard({ story, compact = false }: { story: Story; compact?: boolean }) {
  return (
    <Link to={`/story/${story.slug}`} className={`story-card${compact ? " story-card-compact" : ""}`}>
      <div className={`book-cover ${story.cover}`}>
        {/* <span className="cover-topline">THE SECRET LIBRARY · NO. {String(stories.indexOf(story) + 1).padStart(2, "0")}</span> */}
        <span className="cover-art">{story.cover === "cover-letter" ? "✉" : story.cover === "cover-clock" ? "◷" : story.cover === "cover-rose" ? "✿" : story.cover === "cover-moon" ? "☾" : story.cover === "cover-house" ? "⌂" : "✧"}</span>
        <span className="cover-title">{story.title}</span>
        <span className="cover-subtitle">{story.subtitle}</span>
        <span className="cover-ornament">✦ ───── ✦</span>
      </div>
      <div className="story-card-info">
        <div className="story-card-title-row"><h3>{story.title}</h3><Bookmark size={14} /></div>
        <p>{story.genre} <span>·</span> {story.minutes} min read</p>
      </div>
    </Link>
  );
}