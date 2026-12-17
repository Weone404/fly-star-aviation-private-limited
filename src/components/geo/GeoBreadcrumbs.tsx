import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export function GeoBreadcrumbs({
  locationName,
}: {
  locationName: string;
}) {
  return (
    <div className="bg-muted/30 py-4">
      <div className="container">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm flex-wrap">
          <Link to="/" className="text-muted-foreground hover:text-primary">Home</Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <Link to="/locations" className="text-muted-foreground hover:text-primary">Locations</Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground font-medium" aria-current="page">{locationName}</span>
        </nav>
      </div>
    </div>
  );
}
