import { Link } from 'react-router'
import { BookOpen } from "lucide-react";

export function Brand() {
  return (
    <Link to="/home" className="brand" aria-label="The Secret Library home">
      <span className="brand-icon"><BookOpen size={21} strokeWidth={1.35} /></span>
      <span>The Secret Library</span>
    </Link>
  );
}