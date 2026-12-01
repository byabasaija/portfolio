import { ProgressBarLink } from "@/components/progress-bar";

interface FilterListProps {
  path: string;
  selectedTag: string;
  blogTags: string[];
}

function FilterList({ path, selectedTag, blogTags }: FilterListProps) {
  return (
    <ul className="mb-8 flex flex-wrap gap-x-6 gap-y-3 font-mono text-sm">
      {blogTags.map((tag) => (
        <li key={tag}>
          <ProgressBarLink
            href={`/${path}?tag=${encodeURIComponent(tag)}`}
            aria-current={selectedTag === tag ? "true" : undefined}
            className={`border-b pb-1 transition-colors hover:text-accent ${
              selectedTag === tag
                ? "border-current text-ink"
                : "border-transparent text-muted"
            }`}
          >
            {tag}
          </ProgressBarLink>
        </li>
      ))}
    </ul>
  );
}

export default FilterList;
