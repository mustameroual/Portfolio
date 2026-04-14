const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-sm text-muted-foreground">
          &lt;MRL/&gt; © {new Date().getFullYear()} All Rights Reserved.
        </span>
        <span className="text-xs text-muted-foreground">
          Developed by MRL
        </span>
      </div>
    </footer>
  );
};

export default Footer;
