import Link from "next/link";

export default function NotFound() {
  return (
    <main
      className="khana-not-found"
    >
      <div className="khana-not-found-content">

        <h1>404</h1>

        <h2>
          THIS DISH IS OFF THE MENU.
        </h2>

        <p>
          The page you are looking for
          could not be found.
        </p>

        <Link
          href="/"
          className="khana-button khana-button-primary"
        >
          Back to Home
        </Link>

      </div>
    </main>
  );
}