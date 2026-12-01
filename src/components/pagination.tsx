import { ProgressBarLink } from "@/components/progress-bar";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  selectedTag: string;
  basePath: string;
}

function Pagination({
  currentPage,
  totalPages,
  selectedTag,
  basePath,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-10 flex justify-center gap-2">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
        <ProgressBarLink
          key={pageNum}
          href={{
            pathname: basePath,
            query: { tag: selectedTag, page: pageNum.toString() },
          }}
          aria-current={pageNum === currentPage ? "page" : undefined}
          className={`flex size-10 items-center justify-center rounded-full border font-mono text-sm transition-colors ${
            pageNum === currentPage
              ? "border-ink bg-ink text-bg"
              : "border-line hover:border-ink"
          }`}
        >
          {pageNum}
        </ProgressBarLink>
      ))}
    </nav>
  );
}

export default Pagination;
