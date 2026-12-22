import { seasonings } from "@/data/seasonings";
export default function SeasoningStation() { return <div className="seasoning-picker">{seasonings.map((seasoning) => <span key={seasoning.id}>{seasoning.emoji} {seasoning.name}</span>)}</div>; }
