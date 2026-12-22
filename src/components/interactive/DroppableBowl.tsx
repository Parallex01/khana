import type { ReactNode } from "react";
export default function DroppableBowl({ children, onDrop }: { children: ReactNode; onDrop: (id: string) => void }) { return <div className="bowl-dropzone" onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); onDrop(event.dataTransfer.getData("text/plain")); }}>{children}</div>; }
