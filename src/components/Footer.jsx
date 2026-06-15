const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10 mt-10">

      <aside>
        <h2 className="text-2xl font-bold">
          📚 BookVerse
        </h2>

        <p className="max-w-md">
          Discover millions of books from around the world.
          Search, explore, and build your personal reading collection.
        </p>

        <p className="text-sm opacity-70">
          © 2026 BookVerse. All Rights Reserved.
        </p>
      </aside>

      <nav>
        <div className="grid grid-flow-col gap-4">

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="link link-hover"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="link link-hover"
          >
            LinkedIn
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="link link-hover"
          >
            Twitter
          </a>

        </div>
      </nav>

    </footer>
  );
};

export default Footer;