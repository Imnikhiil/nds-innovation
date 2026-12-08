// Har page change par ye dobara mount hota hai => halka fade/slide-in (purane site ka page transition).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}