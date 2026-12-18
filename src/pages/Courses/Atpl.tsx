import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Breadcrumb } from "@/components/ui/breadcrumb-nav";
import { CitableAnswer } from "@/components/CitableAnswer";
import { SocialShareButtons } from "@/components/SocialShareButtons";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
    Plane,
    GraduationCap,
    BookOpen,
    DollarSign,
    Briefcase,
    TrendingUp,
    ArrowRight,
    ChevronRight,
    CheckCircle,
    Globe,
    Star,
    Shield,
    Award,
} from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

/* ─── DATA ──────────────────────────────────────────────────────── */

const atplServices = [
    {
        icon: Plane,
        title: "ATPL Overview",
        description:
            "The highest pilot certification, mandatory for all airline captains flying multi-crew commercial aircraft in India.",
        href: "/contact",
    },
    {
        icon: BookOpen,
        title: "Ground Theory Classes",
        description:
            "Comprehensive DGCA ground training covering Air Navigation, Meteorology, Air Regulations, Radio Aids & Instruments.",
        href: "/contact",
    },
    {
        icon: DollarSign,
        title: "ATPL Course Fees",
        description:
            "Detailed breakdown of registration, flight training, simulator, and accommodation costs for ATPL in India.",
        href: "/contact",
    },
    {
        icon: TrendingUp,
        title: "Career After ATPL",
        description:
            "Explore career paths as Airline Captain, Cargo Pilot, Charter Pilot, Corporate Pilot, and international roles.",
        href: "/contact",
    },
];

const trainingSteps = [
    {
        step: 1,
        title: "Obtain Valid CPL",
        description:
            "Complete your Commercial Pilot Licence with multi-engine rating — the mandatory foundation for ATPL eligibility.",
    },
    {
        step: 2,
        title: "ATPL Ground School",
        description:
            "Attend theoretical knowledge classes covering all DGCA ATPL subjects: meteorology, navigation, regulations and more.",
    },
    {
        step: 3,
        title: "Frozen ATPL (FATPL)",
        description:
            "Pass all ATPL theory exams to receive your Frozen ATPL — it activates once flying-hour requirements are met.",
    },
    {
        step: 4,
        title: "Accumulate Flight Hours",
        description:
            "Check the current flight-experience requirements and component hours with DGCA and the provider whose approved syllabus applies.",
    },
    {
        step: 5,
        title: "Practical Skill Test",
        description:
            "Pass the ATPL skill test conducted by a DGCA-authorised examiner on a multi-engine, multi-crew aircraft.",
    },
    {
        step: 6,
        title: "ATPL Issued",
        description:
            "Receive your full ATPL and take command as Captain for domestic or international airline operations.",
    },
];

const courseOverview = [
    { label: "Course Name", value: "Airline Transport Pilot License (ATPL)" },
    { label: "Course Type", value: "Advanced Professional Pilot Certification" },
    { label: "Training Mode", value: "Ground Theory + Instrument + Multi-Engine Flying" },
    { label: "Prerequisite", value: "Verify current licence and rating prerequisites with DGCA" },
    { label: "Minimum Age", value: "Check current DGCA requirements" },
    { label: "Flight Experience", value: "Check current DGCA requirements" },
    { label: "Duration", value: "Varies by provider and candidate" },
    { label: "Career Outcome", value: "Airline Captain / Pilot-in-Command" },
];

const theorySubjects = [
    { name: "Aviation Meteorology", pass: "Verify current DGCA requirements", papers: "Verify current paper structure" },
    { name: "Air Regulation & Navigation", pass: "Verify current DGCA requirements", papers: "Verify current paper structure" },
    { name: "Basic Flight Instruments", pass: "Verify current DGCA requirements", papers: "Verify current paper structure" },
    { name: "Radio Aids & VOR Navigation", pass: "Verify current DGCA requirements", papers: "Verify current paper structure" },
    { name: "Flight Physiology & Aeromedical", pass: "Verify current DGCA requirements", papers: "Verify current paper structure" },
    { name: "Oral Communications", pass: "Verify current DGCA requirements", papers: "Verify current paper structure" },
];

const practicalTopics = [
    "Manoeuvring — Solo & Dual Flights",
    "Forces Acting on the Airplane (Thrust, Drag, Lift, Weight)",
    "Stability and Control — Go-around Factors",
    "Normal & Crosswind Take-off, Approach and Landing",
    "Power-off Stalls & Eight-on Pylons",
    "Airframe Systems & Structural Knowledge",
    "VOR Navigation & Instrument Approaches",
    "Emergency Procedures & Crew Resource Management",
];

const feesBreakdown = [
    { component: "Ground-class fee", amount: "Request a written quotation" },
    { component: "Aircraft and flight-training fees", amount: "Request a separate FTO quotation" },
    { component: "Simulator and instructor charges", amount: "Confirm inclusions and extra charges" },
    { component: "Accommodation and transport", amount: "Confirm only if applicable" },
    { component: "Examination and licence charges", amount: "Verify current official charges" },
];

const feesIncludes = [
    "Ground theory classes & DGCA exam preparation",
    "Multi-engine aircraft flying hours",
    "Flight Simulator (FFS / FTD) sessions",
    "Licensing and examination fees",
    "Study materials and digital resources",
    "Class-1 Medical Assessment",
];

const careerOptions = [
    { title: "Airline Captain (PIC)", icon: Plane, desc: "Command wide-body jets on domestic & international routes." },
    { title: "Government & PSU Airlines", icon: Shield, desc: "Fly for public-sector carriers with structured pay & benefits." },
    { title: "Cargo & Freight Pilot", icon: Briefcase, desc: "Operate freighter aircraft for logistics and express companies." },
    { title: "International Airlines", icon: Globe, desc: "Captain roles with carriers in the US, UK, Australia & Gulf." },
    { title: "Corporate Aviation", icon: Star, desc: "Fly private and business jets for corporations and HNWIs." },
    { title: "Charter Pilot", icon: Plane, desc: "On-demand charter flights offering flexibility and route variety." },
];

const salaryGrowth = [
    { stage: "Entry Roles", level: "Compensation depends on the employer, fleet, role and current contract", icon: DollarSign },
    { stage: "Experienced Roles", level: "Compensation depends on experience, aircraft type and employer terms", icon: TrendingUp },
    { stage: "International Roles", level: "Terms vary by employer and licensing or work-authorisation requirements", icon: Award },
];

const keyAdvantages = [
    "Strong career growth in aviation",
    "Opportunity to travel globally",
    "High earning potential",
    "Respected & prestigious profession",
    "Exciting & dynamic work environment",
    "Multi-crew command authority",
];

const eligibilityCriteria = [
    "Check the current minimum age and licence prerequisites with DGCA",
    "Verify the current CPL, rating and medical requirements",
    "Check current total and component flight-experience requirements",
    "Confirm the current Class 1 medical process with DGCA",
    "Verify the current ATPL subject and examination structure",
    "Do not assume one provider's course scope is the DGCA licensing requirement",
];

const skillsRequired = [
    "Strong communication & command authority with crew and ATC",
    "Advanced problem-solving, observation, and depth-perception",
    "Proficiency in aircraft computer and navigation systems",
    "Exceptional mental fortitude and calmness under pressure",
    "Written English proficiency for aviation report writing",
    "Technical competence & ability to inspire crew confidence",
];

const admissionSteps = [
    "Verify current licence and rating prerequisites",
    "Confirm current medical and flight-experience requirements",
    "Check the current DGCA ATPL subject and examination structure",
    "Complete qualifying aircraft training through an appropriately verified provider",
    "Confirm the current skill-test and licence-application process",
];

const faqs = [
    {
        question: "What is an Airline Transport Pilot License (ATPL)?",
        answer:
            "The ATPL is the highest level of pilot certification, allowing the holder to act as Pilot-in-Command (Captain) of commercial airlines. It is required to fly multi-crew aircraft on scheduled passenger services in India and internationally.",
    },
    {
        question: "What are the minimum hours required for ATPL in India?",
        answer:
            "Current flight-experience requirements and component hours must be checked against the latest DGCA Civil Aviation Requirements and notices before planning.",
    },
    {
        question: "What is a Frozen ATPL (FATPL)?",
        answer:
            "\"Frozen ATPL\" is industry terminology for an ATPL theory stage and is not a substitute for confirming the current licence-issue requirements with DGCA.",
    },
    {
        question: "How long does the Integrated ATPL course take?",
        answer:
            "Course duration varies by provider, candidate progress and aircraft availability. Request a current written schedule and do not assume an integrated programme format.",
    },
    {
        question: "What is the cost of ATPL training in India?",
        answer:
            "Ground classes, aircraft flight training, medicals, examinations and accommodation are separate cost items. Request itemised written quotations from each provider and verify official charges through DGCA.",
    },
    {
        question: "What career opportunities are available after ATPL?",
        answer:
            "Possible roles depend on licence privileges, ratings, experience, medical status and employer criteria. Selection and compensation are set by employers and are not guaranteed.",
    },
];

/* ─── COMPONENT ─────────────────────────────────────────────────── */

export default function ATPLCoursePage() {
    return (
        <Layout>
            <Breadcrumb items={[{ label: "ATPL Training" }]} />

            {/* ── Hero ───────────────────────────────────────────────── */}
            <section className="relative py-24 aviation-gradient text-primary-foreground overflow-hidden">
                {/* subtle grid overlay */}
                <div
                    className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                        backgroundSize: "48px 48px",
                    }}
                />
                {/* radial glow */}
                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: "radial-gradient(circle at 80% 30%, hsl(145 50% 35% / .25) 0%, transparent 60%)" }}
                />

                <div className="container relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <span className="inline-block text-sm font-semibold bg-white/20 px-4 py-2 rounded-full mb-4">
                            ✈ Airline Transport Pilot License (ATPL) in India — Complete Guide to Pilot Certification & Career
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Airline Transport Pilot License (ATPL) - The Pinnacle of Aviation Careers
                        </h1>
                        <p className="text-xl text-primary-foreground/80 mb-8">
                            The Airline Transport Pilot License is the highest pilot certification. Fly Commercial Airline Aircraft as Pilot-in-Command with our most comprehensive guide to eligibility, syllabus, fees, and prospects. Your journey to becoming an Airline Captain begins here.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button variant="gold" size="lg" asChild>
                                <Link to="/apply">
                                    Apply Now
                                    <ArrowRight className="h-4 w-4 ml-2" />
                                </Link>
                            </Button>
                            <Button variant="outline-white" size="lg" asChild>
                                <Link to="/atpl/brochure">Get ATPL Course Fees</Link>
                            </Button>
                            <Button variant="outline-white" size="lg" asChild>
                                <Link to="/contact">Talk to Counselor</Link>
                            </Button>
                        </div>
                        <div className="mt-6">
                            <SocialShareButtons
                                title="Airline Transport Pilot License (ATPL) - The Pinnacle of Aviation Careers"
                                label="Share this course"
                                theme="dark"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            <CitableAnswer
                heading="What is an ATPL and how is it different from a CPL in India?"
                answer="An Airline Transport Pilot Licence (ATPL) is an advanced licence grade governed by current DGCA requirements. Eligibility, licence privileges, experience and skill-test requirements must be checked against the latest official Civil Aviation Requirements and notices. Flying Star Aviator provides ATPL ground-class preparation in Dwarka, Delhi; aircraft flight training is separate and must be arranged through an appropriately approved provider. CPL ground classes, DGCA ground classes and ATPL ground classes cover academic theory preparation; they are not aircraft flight training."
                faqs={[
                    { q: "How many flying hours are required for an ATPL in India?", a: "Check the current DGCA requirements for total, component and Pilot-in-Command experience before planning. Do not rely on an older summary or provider policy." },
                    { q: "What is the minimum age for an ATPL?", a: "Check the current DGCA licence requirements directly in the latest official regulations and notices." },
                ]}
                sources={[
                    { title: "DGCA — Civil Aviation Requirements", href: "https://www.dgca.gov.in/digigov-portal/" },
                    { title: "DGCA Pariksha — Flight Crew FAQ", href: "https://pariksha.dgca.gov.in/Form/PLT_FAQs" }
                ]}
                lastUpdated="2026-12-18"
            />

            {/* ── Stats Strip ────────────────────────────────────────── */}
            <section className="py-0 bg-card border-t-4 border-accent shadow-hover overflow-x-clip md:overflow-x-visible">
                <div className="container">
                    <div className="grid grid-cols-2 md:grid-cols-4">
                        {[
                            { num: "Verify", label: "Current DGCA Rules" },
                            { num: "Verify", label: "Licence Prerequisites" },
                            { num: "Verify", label: "Flight Experience" },
                            { num: "Separate", label: "Ground vs Flight Training" },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center py-8 px-4 border-r border-border last:border-r-0 hover:bg-muted/50 transition-colors"
                            >
                                <div className="text-3xl font-bold text-primary mb-1">{stat.num}</div>
                                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── What is ATPL ───────────────────────────────────────── */}
            <section className="py-20 bg-background" id="overview">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">Introduction</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Understanding the Airline Transport Pilot License (ATPL)
                        </h2>
                        <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
                            The most advanced aircraft pilot certification — enabling holders to serve as Pilot-in-Command of
                            commercial airlines worldwide.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl border border-border bg-card"
                        >
                            <p className="text-muted-foreground mb-4">
                                The Airline Transport Pilot License (ATPL) is the highest form of license that a pilot of an aircraft can acquire, referred to as an ATP Certificate in the US. This license gives a pilot the authority to take command of an airplane.
                            </p>
                            <p className="text-muted-foreground mb-4">
                                ATPL preparation combines academic theory study with separate aircraft and licensing stages. Industry descriptions use terms such as "Frozen ATPL", but the controlling eligibility, experience and licence-issue requirements must be verified in the latest DGCA regulations and notices.
                            </p>
                            <p className="text-muted-foreground">
                                ATPLs are <em>not</em> issued for single-engine aircraft; a valid DGCA CPL with a multi-engine endorsement, as well as a Class-1 medical assessment, is a prerequisite for acquiring this license.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="grid grid-cols-2 gap-4">
                                {atplServices.map((service) => (
                                    <Link to={service.href} key={service.title} className="block group">
                                        <div className="h-full p-5 rounded-2xl border border-border bg-card hover:border-primary/50 hover:shadow-hover transition-all">
                                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                <service.icon className="h-5 w-5" />
                                            </div>
                                            <h3 className="text-sm font-bold mb-1">{service.title}</h3>
                                            <p className="text-xs text-muted-foreground mb-2">{service.description}</p>
                                            <div className="flex items-center text-primary text-xs font-semibold mt-2">
                                                Learn More <ChevronRight className="h-3 w-3 ml-1" />
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Benefits ───────────────────────────────────────────── */}
            <section className="py-20 bg-muted/30">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">Why ATPL</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Benefits of Becoming an ATPL Pilot</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Career options depend on licence privileges, experience and employer criteria. Pay varies by role and
                            employer.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {keyAdvantages.map((advantage, index) => (
                            <motion.div
                                key={advantage}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-3 p-5 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-hover transition-all"
                            >
                                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                                <span className="font-medium">{advantage}</span>
                            </motion.div>
                        ))}
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center text-muted-foreground mt-8"
                    >
                        Completing ATPL ground classes is theory preparation; it does not itself confer a licence or guarantee
                        employment or command.
                    </motion.p>
                </div>
            </section>

            {/* ── Eligibility ────────────────────────────────────────── */}
            <section className="py-20 bg-background" id="eligibility">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">Requirements</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">ATPL Course Eligibility & Requirements</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Candidates must meet DGCA-mandated academic, medical, and flying-hour criteria before applying for the
                            Airline Transport Pilot License.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl border border-border bg-card"
                        >
                            <h3 className="text-xl font-bold mb-6">Core Eligibility Criteria</h3>
                            <ul className="space-y-4">
                                {eligibilityCriteria.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl border border-border bg-card"
                        >
                            <h3 className="text-xl font-bold mb-6">Key Skills Required</h3>
                            <ul className="space-y-4">
                                {skillsRequired.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Training Structure ─────────────────────────────────── */}
            <section className="py-20 bg-muted/30 overflow-x-clip md:overflow-x-visible">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">Curriculum</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Structure of ATPL Training</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            ATPL training in India includes intensive classroom learning and practical multi-engine flying. A
                            professional ATPL programme ensures students are trained in all aspects of commercial aviation command.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">
                        {/* Training includes */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl border border-border bg-card"
                        >
                            <h3 className="text-xl font-bold mb-6">Training Includes</h3>
                            <ul className="space-y-4">
                                {[
                                    "Ground theory classes & DGCA exam preparation",
                                    "Multi-engine flight simulator (FFS / FTD) training",
                                    "Multi-engine aircraft flying hours",
                                    "Emergency procedures & Crew Resource Management",
                                    "Instrument & VOR navigation exercises",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-sm text-muted-foreground mt-6">
                                This complete ATPL training structure helps students gain command authority, technical knowledge, and
                                real-world flying confidence.
                            </p>
                        </motion.div>

                        {/* Theory subjects table */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="w-full min-w-0"
                        >
                            <h3 className="text-xl font-bold mb-6">Theory Examination Subjects</h3>
                            <p className="text-muted-foreground mb-6">
                                The ATPL syllabus is designed per DGCA Civil Aviation Requirements to prepare students for
                                real-world airline command operations.
                            </p>
                            <div className="rounded-2xl border border-border overflow-x-auto">
                                <table className="w-full">
                                    <thead className="aviation-gradient text-primary-foreground">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold text-sm">Subject</th>
                                            <th className="px-4 py-3 text-center font-semibold text-sm">Papers</th>
                                            <th className="px-4 py-3 text-center font-semibold text-sm">Pass %</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {theorySubjects.map((subject, index) => (
                                            <tr
                                                key={subject.name}
                                                className={index % 2 === 0 ? "bg-card" : "bg-muted/30"}
                                            >
                                                <td className="px-4 py-3 text-sm">{subject.name}</td>
                                                <td className="px-4 py-3 text-center text-sm">{subject.papers}</td>
                                                <td className="px-4 py-3 text-center">
                                                    <span className="inline-flex items-center gap-1 text-primary font-medium text-sm">
                                                        <CheckCircle className="h-3 w-3" />
                                                        {subject.pass}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="mt-6 p-5 rounded-xl border border-border bg-card">
                                <h4 className="font-bold text-sm mb-3">Practical & Flight Training Topics</h4>
                                <ul className="space-y-2">
                                    {practicalTopics.map((topic, i) => (
                                        <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                                            <CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
                                            {topic}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Admission Process ──────────────────────────────────── */}
            <section className="py-20 bg-background">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">Process</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Step-by-Step Admission Guide</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            The ATPL Admission Process is structured around DGCA requirements. Candidates must meet academic, medical,
                            and flight-hour prerequisites before applying.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
                        {admissionSteps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-hover transition-all"
                            >
                                <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full aviation-gradient text-primary-foreground flex items-center justify-center font-bold shadow-card">
                                    {index + 1}
                                </div>
                                <p className="text-sm text-muted-foreground pt-2">{step}</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center text-muted-foreground"
                    >
                        This structured process ensures candidates are fully prepared for professional ATPL pilot training.
                    </motion.p>
                </div>
            </section>

            {/* ── ATPL Fees ──────────────────────────────────────────── */}
            <section className="py-20 bg-muted/30 overflow-x-clip md:overflow-x-visible" id="fees">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">Investment</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">ATPL Course Fees in India</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            The total ATPL licence cost depends on flying hours, aircraft type, and training facilities. Below is a
                            representative breakdown from a DGCA-approved Flying Training Organisation.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl border border-border bg-card min-w-0"
                        >
                            <h3 className="text-xl font-bold mb-6">Fee Structure Breakdown</h3>
                            <div className="rounded-xl border border-border overflow-x-auto">
                                <table className="w-full">
                                    <thead className="aviation-gradient text-primary-foreground">
                                        <tr>
                                            <th className="px-4 py-3 text-left font-semibold text-sm">Component</th>
                                            <th className="px-4 py-3 text-right font-semibold text-sm">Amount (INR)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {feesBreakdown.map((row, index) => (
                                            <tr key={row.component} className={index % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                                                <td className="px-4 py-3 text-sm">{row.component}</td>
                                                <td className="px-4 py-3 text-sm text-right font-medium text-primary">{row.amount}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-xs text-muted-foreground mt-4">
                                Fee arrangements vary by provider and scope. Request a written quotation and confirm all inclusions and exclusions.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col gap-6 min-w-0"
                        >
                            <div className="p-8 rounded-2xl border border-border bg-card flex-1">
                                <h3 className="text-xl font-bold mb-6">Total ATPL Cost Includes</h3>
                                <ul className="space-y-4">
                                    {feesIncludes.map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-muted-foreground">
                                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col justify-center">
                                <p className="text-muted-foreground mb-4 text-sm">
                                    Compensation is set by employers and depends on role, experience, aircraft type and current employment terms.
                                    <strong className="text-foreground"> No salary is guaranteed by ATPL theory preparation.</strong>
                                </p>
                                <Button variant="gold" size="lg" asChild className="w-full">
                                    <Link to="/contact">
                                        Get Detailed Fee Breakdown
                                        <ArrowRight className="h-4 w-4 ml-2" />
                                    </Link>
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Training Journey Steps ─────────────────────────────── */}
            <section className="py-20 bg-background">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">Training Journey</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Step-by-Step ATPL Training Path</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            This structured ATPL training path helps candidates gradually build theoretical knowledge, flying skills,
                            and the command confidence required to lead a commercial flight crew.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {trainingSteps.map((item, index) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-hover transition-all"
                            >
                                <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full aviation-gradient text-primary-foreground flex items-center justify-center font-bold shadow-card">
                                    {item.step}
                                </div>
                                <h3 className="font-bold text-lg mb-2 pt-2">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Course Overview Table ──────────────────────────────── */}
            <section className="py-20 bg-muted/30">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Quick Course Overview</h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto"
                    >
                        <div className="rounded-2xl border border-border overflow-x-auto">
                            <table className="w-full">
                                <thead className="aviation-gradient text-primary-foreground">
                                    <tr>
                                        <th className="px-6 py-4 text-left font-semibold">Field</th>
                                        <th className="px-6 py-4 text-left font-semibold">Details</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {courseOverview.map((row, index) => (
                                        <tr key={row.label} className={index % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                                            <td className="px-6 py-4 font-semibold text-sm">{row.label}</td>
                                            <td className="px-6 py-4 text-muted-foreground text-sm">{row.value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Career Opportunities ───────────────────────────────── */}
            <section className="py-20 bg-background" id="career">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">Career Prospects</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Jobs After ATPL Training</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            After obtaining an Airline Transport Pilot License in India, pilots can explore the highest-tier career
                            paths in domestic and international aviation. An ATPL holder can grow into a senior captain role with
                            experience and additional type ratings.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                        {careerOptions.map((career, index) => (
                            <motion.div
                                key={career.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-hover transition-all group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <career.icon className="h-6 w-6" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">{career.title}</h3>
                                <p className="text-sm text-muted-foreground">{career.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Salary Growth */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Salary After ATPL Training</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Pay depends on the employer, fleet, role, experience and current contract. Verify employment and
                            compensation terms directly with the employer; this page does not publish an unsupported salary estimate.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
                        {salaryGrowth.map((item, index) => (
                            <motion.div
                                key={item.stage}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative p-6 rounded-xl bg-card border border-border text-center hover:border-primary/50 hover:shadow-hover transition-all"
                            >
                                <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full aviation-gradient text-primary-foreground flex items-center justify-center font-bold shadow-card">
                                    {index + 1}
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                                    <item.icon className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="font-bold mb-2">{item.stage}</h3>
                                <p className="text-sm text-muted-foreground">{item.level}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Perks callout */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto p-6 rounded-2xl bg-primary/5 border border-primary/20 text-center"
                    >
                        <p className="text-muted-foreground">
                            Additional perks include{" "}
                            <strong className="text-foreground">
                                contributory provident fund, gratuity, housing allowance, medical facilities,
                            </strong>{" "}
                            out-of-town allowances, and complimentary or heavily discounted air passes for the pilot and direct
                            dependants.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── Why Right Training Matters ─────────────────────────── */}
            <section className="py-20 bg-muted/30">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">Guidance</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Importance of the Right ATPL Training Programme
                        </h2>
                        <p className="text-muted-foreground text-lg mb-4">
                            The right ATPL training programme is of utmost importance in creating a successful aviation career. The right training programme would offer proper guidance, instructors, DGCA simulators, and flying facilities.
                        </p>
                        <p className="text-muted-foreground text-lg">
                            The right foundation in the study of ATPL would help the student pass all the examinations conducted by the DGCA, gain the required flying hours, and get a job in the capacity of a captain in the aviation industry.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── FAQ ────────────────────────────────────────────────── */}
            <section className="py-20 bg-background" id="faq">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-primary block mb-2">FAQs</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Common questions about the Airline Transport Pilot License course and ATPL training in India.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto"
                    >
                        <Accordion type="single" collapsible className="space-y-4">
                            {faqs.map((faq, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`faq-${index}`}
                                    className="bg-card rounded-xl border border-border px-6"
                                >
                                    <AccordionTrigger className="text-left font-semibold hover:no-underline">
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </motion.div>
                </div>
            </section>

            {/* ── Final CTA ──────────────────────────────────────────── */}
            <section className="py-20 aviation-gradient text-primary-foreground">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Achieve the Highest Pilot Certification in Aviation
                        </h2>
                        <p className="text-primary-foreground/80 text-lg mb-4">
                            The Airline Transport Pilot License is more than just an education – it is your key to flying commercial aircraft, leading flight crews, and pursuing an illustrious international flying career. With its structured ATPL training, adherence to the DGCA syllabus, as well as actual training in flying multi-engine aircraft, the ATPL course is your recipe for success as an airline captain.
                        </p>
                        <p className="text-primary-foreground/80 text-lg mb-8">
                            If you are an aviation enthusiast who wants to fly for a living as an airline captain, then joining an ATPL course in India is the definitive key to achieving your dream. With the right training, commitment, and mentorship, you will be well on your way to becoming a confident and certified airline captain.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button variant="gold" size="lg" asChild>
                                <Link to="/apply">
                                    Apply Now
                                    <ArrowRight className="h-4 w-4 ml-2" />
                                </Link>
                            </Button>
                            <Button variant="outline-white" size="lg" asChild>
                                <Link to="/atpl/brochure">Get ATPL Course Fees</Link>
                            </Button>
                            <Button variant="outline-white" size="lg" asChild>
                                <a href="tel:+919953536199">Talk to Counselor</a>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

        </Layout>
    );
}