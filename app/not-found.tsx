import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section frame" style={{ display: "grid", placeContent: "center", gap: 20, textAlign: "center" }}>
      <h1>This page could not be found</h1>
      <p>Return to the retreat and continue exploring.</p>
      <Link className="button button-dark" href="/" style={{ justifySelf: "center" }}>Back to BeingSattvaa</Link>
    </main>
  );
}
