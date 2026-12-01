interface PageHeaderProps {
  header: string;
  intro?: string;
}

function PageHeader({ header, intro }: PageHeaderProps) {
  return (
    <header className="page-head">
      <h1 className="page-title lines">
        <span className="ln">
          <span>{header}</span>
        </span>
      </h1>
      {intro && <p className="page-intro reveal">{intro}</p>}
    </header>
  );
}

export default PageHeader;
