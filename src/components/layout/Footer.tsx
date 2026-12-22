import Link from "next/link";

import { footerNavigation } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="khana-footer">

      <div className="khana-container">

        <div className="khana-footer-main">

          <div className="khana-footer-brand">

            <h2 className="font-display">
              GOOD FOOD BELONGS
              <br />
              AT YOUR TABLE.
            </h2>

            <Link
              href="/menu"
              className="khana-button khana-button-primary"
            >
              Explore Menu
            </Link>

          </div>

          <div className="khana-footer-navigation">

            <div className="khana-footer-column">

              <h3>Explore</h3>

              {footerNavigation.explore.map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                )
              )}

            </div>

            <div className="khana-footer-column">

              <h3>Support</h3>

              {footerNavigation.support.map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                )
              )}

            </div>

            <div className="khana-footer-column">

              <h3>Information</h3>

              {footerNavigation.legal.map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                )
              )}

            </div>

          </div>

        </div>

        <div className="khana-footer-bottom">

          <p>
            © KHANA. All rights reserved.
          </p>

          <p>
            From our kitchen to your door.
          </p>

        </div>

      </div>

      <div
        className="khana-footer-wordmark"
        aria-hidden="true"
      >
        KHANA
      </div>

    </footer>
  );
}
