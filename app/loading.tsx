export default function Loading() {
  return (
    <div className="fixed inset-0 bg-void flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-4">
        <span className="font-display font-[200] text-[32px] text-paper tracking-widest uppercase">
          BRUTUS
        </span>
        <div className="w-24 h-px bg-ash overflow-hidden">
          <div className="h-full bg-sand animate-[loading_1.2s_ease-in-out_infinite]" />
        </div>
      </div>
      <style>{`
        @keyframes loading {
          0% { width: 0%; margin-left: 0%; }
          50% { width: 60%; margin-left: 20%; }
          100% { width: 0%; margin-left: 100%; }
        }
      `}</style>
    </div>
  );
}
