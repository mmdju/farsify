import { Link } from "react-router-dom";
import { ui } from "@/data/site";

/** shown for an address that is not one of the site's pages */
export function NotFoundPage() {
  return (
    <div className="px-4">
      <p className="text-secondary pt-4 text-sm">{ui.notFound.code}</p>
      <h1 className="text-primary pt-2 text-2xl font-bold tracking-normal md:text-4xl">
        {ui.notFound.title}
      </h1>
      <p className="text-secondary max-w-lg pt-4 text-sm md:text-base">{ui.notFound.body}</p>
      <Link
        to="/"
        className="text-primary mt-8 inline-flex items-center rounded-md border border-neutral-200 px-3 py-1.5 text-sm transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
      >
        {ui.notFound.home}
      </Link>
    </div>
  );
}
