// import {stories} from '../testStories'
import { Link, useRouteLoaderData } from 'react-router'
import { Sparkles, ArrowRight, BookOpen } from "lucide-react";
import { StoryCard } from '~/storyCard';
import type { Route } from './+types/home';
import type { loader as layoutLoader } from "./layout";

export async function loader() {
  // return  {stories} 
}

export default function Home({
  loaderData,
  actionData,
  params,
  matches,
}: Route.ComponentProps) {
  const data = useRouteLoaderData<typeof layoutLoader>('app-layout')
  const stories = data ? data.stories : []
  const featured = stories.filter((story) => story.featured);
  console.log('Loader Data: ', JSON.stringify(loaderData))
  console.log('Action Data: ', JSON.stringify(actionData))
  console.log('Route Params: ', JSON.stringify(params))
  console.log('Matched Routes: ', JSON.stringify(matches))
  return (
    <div className="app-shell">
      <main>
        <section className="welcome-hero">
          <div className="welcome-image" />
          <div className="welcome-shade" />
          <div className="welcome-copy">
            <p className="eyebrow">THE PRIVATE COLLECTION</p>
            <h1>Welcome back,<br /><em>Reader.</em></h1>
            <p>Wander through imagined worlds,<br />quiet mysteries, and forgotten moments.</p>
            <Link to="/library" className="button button-outline">Browse the Library <ArrowRight size={15} /></Link>
          </div> 
          <div className="hero-note"><Sparkles size={15} /> A little wonder is waiting inside.</div>
        </section>
        <section className="content-section featured-section">
          <div className="section-heading">
            <div><p className="eyebrow">HAND-PICKED FOR YOU</p><h2>Featured <em>Works</em></h2></div>
            <Link to="/library" className="text-link">View all works <ArrowRight size={15} /></Link>
          </div>
          <div className="story-grid featured-grid">{featured.map((story) => <StoryCard key={story.slug} story={story} />)}</div>
        </section>
        <section className="quote-band" id="collections">
          <span className="quote-mark">“</span>
          <p>There are worlds hidden in the smallest of stories.</p>
          <span className="quote-credit">A NOTE FROM THE LIBRARIAN</span>
        </section>
        <section className="content-section recent-section">
          <div className="section-heading"><div><p className="eyebrow">FRESHLY SHELVED</p><h2>Recently <em>Added</em></h2></div><Link to="/library" className="text-link">Explore archive <ArrowRight size={15} /></Link></div>
          <div className="recent-list">{stories.slice(4).map((story) => <Link to={`/story/${story.slug}`} className="recent-row" key={story.slug}><span className={`recent-swatch ${story.cover}`}><BookOpen size={18} /></span><span className="recent-title">{story.title}<small>{story.subtitle}</small></span><span className="recent-genre">{story.genre}</span><span className="recent-date">{story.date}</span><ArrowRight size={15} /></Link>)}</div>
        </section>
      </main>
    </div>
  );
}