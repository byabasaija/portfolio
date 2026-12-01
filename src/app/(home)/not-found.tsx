import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/page-header";
import config from "@/config";
import { EMAIL } from "@/lib/constants";

const { title } = config;

export const metadata: Metadata = {
  title: `Not Found | ${title}`,
};

function NotFound() {
  return (
    <div className="shell pb-32">
      <PageHeader
        header="Page not found"
        intro="The page you are looking for does not exist or has moved."
      />
      <div className="flex flex-wrap items-center gap-6">
        <Link href="/" className="btn">
          Go home
        </Link>
        <a href={`mailto:${EMAIL}`} className="text-link font-mono text-sm">
          Tell me about a broken link
        </a>
      </div>
    </div>
  );
}

export default NotFound;
