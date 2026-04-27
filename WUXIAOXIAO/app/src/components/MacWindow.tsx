import type { ReactNode } from 'react';

interface MacWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export default function MacWindow({ title, children, className = '' }: MacWindowProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-[0_8px_32px_rgba(139,119,101,0.08),0_2px_8px_rgba(139,119,101,0.04)] border border-[#d4c5b0]/50 overflow-hidden ${className}`}
    >
      {/* macOS Title Bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#f5efe6]/80 border-b border-[#e8ddd0]/60">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e0443e]/30" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#d89e24]/30" />
          <span className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1ea823]/30" />
        </div>
        <span className="flex-1 text-center font-mono text-[11px] text-gray-400 select-none pr-16">
          {title}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 md:p-6">{children}</div>
    </div>
  );
}
