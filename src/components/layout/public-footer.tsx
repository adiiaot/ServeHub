import Link from "next/link";
import { Compass } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="site-footer shell">
      <Link aria-label="ServeHub home" className="brand footer-brand" href="/">
        <span className="brand-mark" aria-hidden="true"><Compass size={18} strokeWidth={2.2} /></span>
        <span>servehub</span>
      </Link>
      <span className="footer-note">A configurable marketplace demonstration by L2 Signals Services.</span>
      <Link className="footer-guide" href="/guide">Demo guide</Link>
      <span className="footer-demo">Demo environment <span /></span>
    </footer>
  );
}
