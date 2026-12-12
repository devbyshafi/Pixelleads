export default function RouteSkeleton(){
  return <div className="pl-page max-w-7xl" role="status">
    <span className="sr-only">Loading page…</span>
    <div className="motion-safe:animate-pulse" aria-hidden="true">
      <div className="mb-5 h-10 w-2/3 max-w-lg rounded-xl bg-[var(--pl-tint)]"/>
      <div className="mb-8 h-4 w-1/3 rounded-lg bg-[var(--pl-tint)]"/>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[1,2,3].map(i=>
        <div key={i} className="pl-panel space-y-5">
          {[75,100,60,45].map(v=><div key={v} className="h-5 rounded-md bg-[var(--pl-tint)]" style={{width:v+"%"}}/>)}
        </div>)}</div>
    </div>
  </div>;
}
