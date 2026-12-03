import { LifeBuoy } from 'lucide-react';

export function HelpButton({ onClick }: { onClick: () => void }) {
  return <button className="help-float" onClick={onClick} aria-label="Open Help Center">
    <LifeBuoy size={18} />
    <span>Help</span>
  </button>;
}
