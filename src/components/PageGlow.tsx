export default function PageGlow() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-50 via-white to-royal-50" />
      <div className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-royal-200/50 via-sky-200/50 to-cyan-200/50 blur-3xl" />
      <div className="absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl" />
      <div className="absolute top-2/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-royal-300/25 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-80 w-[40rem] rounded-full bg-cyan-200/30 blur-3xl" />
    </div>
  );
}
