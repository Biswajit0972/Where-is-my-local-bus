// Fixed bottom information panel that sits over a full-screen map.
export default function BottomSheet({ children, className = '' }) {
  return (
    <div className={`absolute inset-x-0 bottom-0 z-20 rounded-t-3xl bg-white pb-safe shadow-[0_-8px_30px_rgba(15,23,42,0.12)] ${className}`}>
      <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-slate-200" />
      <div className="px-5 pt-3">{children}</div>
    </div>
  )
}
