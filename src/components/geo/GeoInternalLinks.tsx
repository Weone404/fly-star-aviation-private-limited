import { Link } from "react-router-dom";

const INTERNAL_LINK_LABELS: Record<string, string> = {
  "/courses/cpl": "CPL course and ground preparation",
  "/courses/atpl": "ATPL course and ground preparation",
  "/dgca/ground-classes": "DGCA CPL and ATPL ground classes",
  "/dgca/computer-number": "Getting your DGCA computer number",
  "/blog/how-to-choose-a-flying-school-in-india": "How to choose a flying school in India",
  "/pilot-training/guide-to-conversion": "DGCA foreign-licence conversion guide",
  "/contact": "Contact FlyStar",
};

export function GeoInternalLinks({ links }: { links: string[] }) {
  if (links.length === 0) return null;

  return (
    <section className="py-14 bg-background">
      <div className="container max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Related reading</h2>
        <ul className="space-y-2 list-disc pl-5">
          {links.map((href) => (
            <li key={href}>
              <Link to={href} className="underline hover:text-primary">
                {INTERNAL_LINK_LABELS[href] || href}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
