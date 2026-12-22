import type { ReactNode } from "react";
export default function Dialog({ open, children }: { open: boolean; children: ReactNode }) { if (!open) return null; return <div className="khana-dialog-backdrop" role="dialog" aria-modal="true"><div className="khana-dialog">{children}</div></div>; }
