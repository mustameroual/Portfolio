const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-sm text-muted-foreground">
          &lt;Dev /&gt; © {new Date().getFullYear()}
        </span>
        <span className="text-xs text-muted-foreground">
          Built with React & Tailwind CSS
        </span>
      </div>
    </footer>
  );
};

export default Footer;
