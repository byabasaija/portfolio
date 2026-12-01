import TimelineItem, { type TimelineItemProps } from "./timeline-item";

interface TimelineListProps {
  items: TimelineItemProps[];
}

function TimelineList({ items }: TimelineListProps) {
  return (
    <ol className="space-y-12">
      {items.map((item) => (
        <TimelineItem key={`${item.company}-${item.role}`} {...item} />
      ))}
    </ol>
  );
}

export default TimelineList;
