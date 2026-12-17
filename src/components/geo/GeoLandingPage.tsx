import { motion } from "framer-motion";
import { Building2, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import type { GeoLocationRecord } from "@/data/geo/locationRecords";
import { CitableAnswer } from "@/components/CitableAnswer";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { GeoBreadcrumbs } from "./GeoBreadcrumbs";
import { GeoFAQ } from "./GeoFAQ";
import { GeoInternalLinks } from "./GeoInternalLinks";

const PHONE = "+919953536199";
const PHONE_DISPLAY = "+91 99535 36199";

export function GeoLandingPage({ record }: { record: GeoLocationRecord }) {
  const phase23Target = ["delhi", "mumbai", "hyderabad"].includes(record.slug);
  const ownCentre = record.slug === "delhi" && record.presence === "own-centre";
  const noLocalCentre = record.presence === "no-local-centre";
  const PresenceIcon = ownCentre ? Building2 : MapPin;
  const presenceLabel = ownCentre
    ? "Physical centre — Dwarka"
    : record.slug === "india"
      ? "National guide — one centre in Dwarka"
      : record.slug === "usa"
        ? "No FlyStar centre in the USA"
        : "No local FlyStar centre";

  return (
    <Layout>
      <GeoBreadcrumbs locationName={record.name} />

      <section className="relative py-20 md:py-24 text-primary-foreground overflow-hidden">
        {record.image && (
          <div className="absolute inset-0 z-0">
            <img
              src={record.image}
              alt={`${record.h1 || record.name} — Flying Star Aviator`}
              className="w-full h-full object-cover"
              width={1600}
              height={900}
            />
            <div className="absolute inset-0 bg-primary/75" />
          </div>
        )}
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 text-sm font-semibold bg-white/15 px-3 py-1.5 rounded-full">
                <PresenceIcon className="h-4 w-4 text-accent" />
                {presenceLabel}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
              {record.h1 || record.name}
            </h1>
          </motion.div>
        </div>
      </section>

      {record.introduction && (
        <CitableAnswer
          heading={
            phase23Target
              ? ownCentre
                ? "What does FlyStar offer at its Dwarka centre?"
                : `Can candidates in ${record.name} enrol with FlyStar?`
              : record.slug === "india"
                ? "How does pilot training in India work?"
                : record.slug === "usa"
                  ? "What does FlyStar offer candidates considering training in the USA?"
                  : `Does FlyStar have a physical training centre in ${record.name}?`
          }
          answer={record.introduction}
          lastUpdated={record.lastUpdated}
        />
      )}

      <section className="py-14 bg-background">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {phase23Target
              ? ownCentre
                ? "Training and support at the Dwarka centre"
                : `Options for ${record.name} candidates`
              : "What we do for candidates here"}
          </h2>
          {record.whatWeDo && <p className="text-muted-foreground leading-relaxed">{record.whatWeDo}</p>}

          {record.relevantServices.length > 0 && (
            <>
              <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">
                {phase23Target && noLocalCentre
                  ? "FlyStar services available to candidates"
                  : "Services available"}
              </h2>
              <ul className="space-y-3 list-disc pl-5">
                {record.relevantServices.map((service) => (
                  <li key={service} className="text-muted-foreground leading-relaxed">{service}</li>
                ))}
              </ul>
            </>
          )}

          {record.context.length > 0 && (
            <>
              <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">Worth knowing</h2>
              <ul className="space-y-3 list-disc pl-5">
                {record.context.map((item) => (
                  <li key={item} className="text-muted-foreground leading-relaxed">{item}</li>
                ))}
              </ul>
            </>
          )}

          {record.trainingDelivery && (
            <>
              <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4">How training is delivered</h2>
              <p className="text-muted-foreground leading-relaxed">{record.trainingDelivery}</p>
            </>
          )}

          <div className="mt-10 p-5 rounded-xl border border-border bg-muted/30">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              Physical training centre
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Flying Star Aviator Private Limited, C705, Sector 7, Block C,
              Palam Extension, Dwarka, New Delhi 110077.{" "}
              {ownCentre
                ? "This is FlyStar's confirmed physical training centre."
                : record.slug === "india"
                  ? "This is FlyStar's only confirmed physical training centre, in Dwarka, New Delhi."
                  : record.slug === "usa"
                    ? "FlyStar has no physical training centre in the USA; this Dwarka address is its only confirmed centre."
                    : `FlyStar has no physical training centre in ${record.name}; this Dwarka address is its only confirmed centre.`}
            </p>
          </div>
        </div>
      </section>

      <GeoInternalLinks links={record.internalLinks} />
      <GeoFAQ faqs={record.faqs} />

      <section className="py-14 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ask before you enrol anywhere</h2>
            <p className="text-muted-foreground mb-8">
              Tell us where you are and what you have completed so far, and we will tell you what the next step actually is.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="aviation" size="lg" asChild>
                <Link to="/contact">Contact us</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={`tel:${PHONE}`}>
                  <Phone className="h-4 w-4 mr-2" />
                  {PHONE_DISPLAY}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
