import { motion } from "framer-motion";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { CitableAnswer } from "@/components/CitableAnswer";
import { GeoLandingPage } from "@/components/geo/GeoLandingPage";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { getPublishedGeoLocations, resolveGeoLocationPath } from "@/lib/geo/geoRoutes";
import NotFound from "./NotFound";

export default function LocationsPage() {
  const { location } = useParams();
  const currentLocation = location ? resolveGeoLocationPath(`/locations/${location}`) : null;

  if (location) {
    return currentLocation ? <GeoLandingPage record={currentLocation} /> : <NotFound />;
  }

  const allLocations = getPublishedGeoLocations();

  return (
    <Layout>
      <section className="relative py-20 md:py-24 aviation-gradient text-primary-foreground">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
              Where Flying Star Aviator Trains, and Where It Does Not
            </h1>
            <p className="text-lg text-primary-foreground/80">
              One centre, in Dwarka, New Delhi. Everywhere else is a service area
              or partner relationship for the flying phase — and this page says which is which.
            </p>
          </motion.div>
        </div>
      </section>

      <CitableAnswer
        heading="Where does Flying Star Aviator operate?"
        answer="Flying Star Aviator Private Limited has one confirmed physical training centre at C705, Sector 7, Block C, Palam Extension, Dwarka, New Delhi 110077, where it conducts CPL and ATPL ground classes. FlyStar Aviation provides pilot career counselling and flying-school selection guidance, helping aspiring pilots explore aircraft flight-training opportunities through its flying-school network. Aircraft flight training is separate from these ground classes; consult DGCA and the relevant provider for current requirements and approval information."
        lastUpdated="2026-12-17"
      />

      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allLocations.map((record, index) => (
              <motion.div
                key={record.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={`/locations/${record.slug}`} className="block group">
                  <div className="relative h-56 rounded-2xl overflow-hidden mb-4">
                    {record.image && (
                      <img
                        src={record.image}
                        alt={record.h1 || record.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        width={800}
                        height={600}
                        loading="lazy"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
                      {record.slug === "delhi" && record.presence === "own-centre" ? (
                        <>
                          <Building2 className="h-3 w-3" />
                          <span>Our centre</span>
                        </>
                      ) : record.slug === "india" ? (
                        <>
                          <MapPin className="h-3 w-3" />
                          <span>National guide · one centre in Dwarka</span>
                        </>
                      ) : (
                        <>
                          <MapPin className="h-3 w-3" />
                          <span>No local centre</span>
                        </>
                      )}
                    </div>
                  </div>

                  <h2 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                    {record.h1 || record.name}
                  </h2>
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {record.introduction}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-5">
              Not sure which route fits you?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Ground training first or flying first, India or abroad — the right
              order depends on your papers, your medical and your budget. Tell us
              where you are and we will map it out.
            </p>
            <Button variant="aviation" size="lg" asChild>
              <Link to="/contact">
                Talk to us
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
