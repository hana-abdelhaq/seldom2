import Link from "next/link";
export default function Intro() {
  return (
    <div className="min-h-screen grid place-content-center justify-items-center gap-3.5 bg-white text-center">
      <div className="stage">
        <div className="ck">🍪</div><div className="sauce" />
        <div className="steam"><i /><i /><i /></div>
        <div className="cup"><div className="cof" /></div>
      </div>
      <h1 className="late" style={{ fontSize: 72 }}>Seldom</h1>
      <p className="late">The Premium Destination</p>
      <Link href="/home" className="btn late">Enter the bakery</Link>
    </div>
  );
}
