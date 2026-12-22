import type { ReactNode } from "react";
export default function KitchenTooltip({ children, label }: { children: ReactNode; label: string }) { return <span className="kitchen-tooltip" title={label}>{children}</span>; }
