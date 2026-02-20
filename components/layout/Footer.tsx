import Link from 'next/link';

export function Footer(): React.ReactElement {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Khawat</h3>
            <p className="text-text-secondary text-sm">
              Empowering multicultural professionals through community and connection.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/deals" className="text-text-secondary hover:text-primary">
                  Browse Deals
                </Link>
              </li>
              <li>
                <Link href="/businesses" className="text-text-secondary hover:text-primary">
                  Business Directory
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-text-secondary hover:text-primary">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a
                  href="https://www.khawatnetwork.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  khawatnetwork.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/khawatnetwork"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  @khawatnetwork
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-text-secondary">
          <p>&copy; {new Date().getFullYear()} Khawat Network. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
