import Link from "next/link";
export default function EmptyCart() { return <div className="khana-empty-state"><h2>Nothing here yet.</h2><Link className="khana-button khana-button-primary" href="/menu">START ORDERING</Link></div>; }
