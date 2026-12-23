import { useState, useMemo } from "react";
import {stories} from '~/testStories'
import { ChevronDown, Filter, LibraryBig, Search } from "lucide-react";
import { StoryCard } from "~/storyCard";

export default function Library() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All genres");
  const [sort, setSort] = useState("Newest first");
  const genres = ["All genres", ...Array.from(new Set(stories.map((s) => s.genre)))];
  const visibleStories = useMemo(() => {
    const filtered = stories.filter((story) => {
      const matchesQuery = `${story.title} ${story.subtitle} ${story.genre}`.toLowerCase().includes(query.toLowerCase());
      return matchesQuery && (genre === "All genres" || story.genre === genre);
    });
    return sort === "Title A–Z" ? [...filtered].sort((a, b) => a.title.localeCompare(b.title)) : [...filtered].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [query, genre, sort]);

  return (
    <div className="app-shell">

      <main className="library-page content-section">
        <div className="page-intro">
          <p className="eyebrow">THE COMPLETE COLLECTION</p>
          <h1>The <em>Library</em></h1>
          <p>A growing collection of stories, dreams, and curiosities.</p>
        </div>
        <div className="library-toolbar">
          <label className="search-box"><Search size={17} /><input aria-label="Search stories" placeholder="Search titles, themes, genres..." value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>⌘ K</kbd></label>
          <label className="select-wrap"><Filter size={15} /><select aria-label="Filter by genre" value={genre} onChange={(e) => setGenre(e.target.value)}>{genres.map((g) => <option key={g}>{g}</option>)}</select><ChevronDown size={14} /></label>
          <label className="select-wrap"><select aria-label="Sort stories" value={sort} onChange={(e) => setSort(e.target.value)}><option>Newest first</option><option>Title A–Z</option></select><ChevronDown size={14} /></label>
        </div>
        <div className="library-count"><span>{visibleStories.length} works in the collection</span><span>✦ CURATED WITH CARE</span></div>
        {visibleStories.length ? <div className="story-grid library-grid">{visibleStories.map((story) => <StoryCard key={story.slug} story={story} />)}</div> : <div className="empty-state"><LibraryBig size={34} /><h2>No stories found</h2><p>Try another title or remove a filter.</p><button className="button button-outline" onClick={() => { setQuery(""); setGenre("All genres"); }}>Clear filters</button></div>}
      </main>

    </div>
  );
}