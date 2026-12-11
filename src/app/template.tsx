import { ViewTransition } from "react";

// Har page change par naya page halka slide-up + fade ke saath aata hai, purana tezi se fade-out hota hai
// (React <ViewTransition> + browser ka View Transitions API). Jis browser mein support nahi, wahan purana
// .page-enter fade chalta hai (transitions.css dekho). CSS: src/app/transitions.css
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="page-enter">{children}</div>
    </ViewTransition>
  );
}