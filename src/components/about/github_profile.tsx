'use client'

import { useEffect, useRef, useState } from 'react';
import GitHubCalendar from 'react-github-calendar';

/** Contribution calendar that follows the active theme. */
export default function GitHubActivity({ username }: { username: string }) {
  const [scheme, setScheme] = useState<'light' | 'dark'>('light');
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setScheme(root.dataset.theme === 'light' ? 'light' : 'dark');
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (calendarRef.current) {
      calendarRef.current.scrollLeft = calendarRef.current.scrollWidth;
    }
  }, []);

  return (
    <div ref={calendarRef} className="overflow-x-auto rounded-md border border-line bg-surface p-5">
      <GitHubCalendar
        username={username}
        blockSize={10}
        blockMargin={4}
        colorScheme={scheme}
        blockRadius={2}
        fontSize={13}
        style={{ minWidth: '560px' }}
      />
    </div>
  );
}
