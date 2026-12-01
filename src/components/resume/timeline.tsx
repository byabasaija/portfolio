import TimelineList from "./timeline-list";
import type { ProfessionalExperience, Education } from "@/types/resume";

interface TimeLineProps {
  data: ProfessionalExperience | Education;
}

function TimeLine({ data }: TimeLineProps) {
  const { title, items } = data;

  return (
    <section className="border-t border-line py-12">
      <h2 className="mb-10 text-3xl font-bold tracking-tight">{title}</h2>
      <TimelineList items={items} />
    </section>
  );
}

export default TimeLine;
