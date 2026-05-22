import { LucideIcon, HelpCircle } from 'lucide-react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export default function EmptyState({
  icon: Icon = HelpCircle,
  title,
  description,
  actionText,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-stone-850 bg-stone-900/10 p-12 text-center" id="empty-state-card">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-stone-800 bg-stone-950 text-stone-500 shadow-sm mb-4">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-sm font-semibold tracking-wide text-stone-200">{title}</h3>
      <p className="mt-1.5 max-w-sm text-xs text-stone-400 leading-relaxed">{description}</p>
      
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="mt-5 rounded-lg bg-stone-100 text-stone-950 px-4 py-2 text-xs font-semibold tracking-wide hover:bg-white active:scale-95 transition-all shadow cursor-pointer"
          id="btn-empty-state-action"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}
