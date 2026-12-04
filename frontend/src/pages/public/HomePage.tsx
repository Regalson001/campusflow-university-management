
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Globe2,
  Menu,
  Microscope,
  Play,
  ShieldCheck,
  Sparkles,
  X,
  Users,
  CalendarDays,
  Laptop,
  Library,
  Mail,
  MapPin,
  Phone,
  Quote,
  Facebook,
  Instagram,
  Linkedin,
  Youtube
} from "lucide-react";

import { Link } from "react-router-dom";

const programs = [
  {
    category: "SCHOOL OF TECHNOLOGY",
    title: "Computer Science",
    description:
      "Develop the technical expertise to build intelligent software, solve complex problems and shape the future of technology.",
    duration: "4 Years",
    level: "Undergraduate",
    icon: Laptop,
    color: "blue"
  },
  {
    category: "SCHOOL OF BUSINESS",
    title: "Business Administration",
    description:
      "Build leadership, strategic thinking and entrepreneurial capabilities for the evolving global business environment.",
    duration: "4 Years",
    level: "Undergraduate",
    icon: Building2,
    color: "purple"
  },
  {
    category: "SCHOOL OF SCIENCE",
    title: "Applied Sciences",
    description:
      "Explore scientific discovery through practical research, innovation and interdisciplinary learning.",
    duration: "4 Years",
    level: "Undergraduate",
    icon: Microscope,
    color: "green"
  }
];

const facilities = [
  {
    title: "Modern Learning Spaces",
    description:
      "Collaborative classrooms designed to encourage creativity, critical thinking and meaningful learning.",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Advanced Research Labs",
    description:
      "Practical research environments equipped to support experimentation and innovation.",
    image:
      "https://images.unsplash.com/photo-1581093458791-9d15482442f4?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Knowledge and Discovery",
    description:
      "Inspiring library spaces that bring together knowledge, technology and academic collaboration.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85"
  }
];

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Admissions", href: "#admissions" },
  { label: "Campus Life", href: "#campus" },
  { label: "Contact", href: "#contact" }
];

function Brand() {
  return (
    <a
      href="#home"
      className="flex items-center gap-3 shrink-0"
      aria-label="CampusFlow home"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue text-white shadow-lg shadow-blue-900/15">
        <GraduationCap size={26} strokeWidth={2.2} />
      </span>

      <span className="flex flex-col leading-none">
        <span className="text-[21px] font-extrabold tracking-tight text-brand-navy">
          CAMPUS<span className="text-brand-blue">FLOW</span>
        </span>

        <span className="mt-1 text-[9px] font-bold tracking-[0.2em] text-slate-500">
          UNIVERSITY PLATFORM
        </span>
      </span>
    </a>
  );
}

function SectionLabel({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
      {children}
    </span>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">
      <div className="container-main flex h-[76px] items-center justify-between gap-5">
        <Brand />

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] font-semibold text-slate-600 transition-colors hover:text-brand-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/login"
            className="rounded-lg px-4 py-3 text-sm font-semibold text-brand-navy transition hover:bg-slate-50"
          >
            Student Portal
          </Link>

          <a
            href="#admissions"
            className="btn-primary"
          >
            Apply Now
            <ArrowUpRight size={17} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-brand-navy lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-brand-blue"
              >
                {item.label}
              </a>
            ))}

            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-lg border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-brand-navy"
            >
              Student Portal
            </Link>

            <a
              href="#admissions"
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-2"
            >
              Apply Now
              <ArrowRight size={17} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#101B35] text-white"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2000&q=90"
          alt="Modern university campus architecture"
          className="h-full w-full object-cover object-center opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101B35] via-[#101B35]/90 to-[#101B35]/35" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/80 via-transparent to-transparent" />
      </div>

      <div className="container-main relative grid min-h-[660px] items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div className="animate-fade-in max-w-2xl">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-100 backdrop-blur-md">
            <Sparkles size={14} className="text-amber-300" />
            A NEW STANDARD IN HIGHER EDUCATION
          </span>

          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
            Your future
            <br />
            begins with
            <br />
            <span className="text-blue-300">
              possibility.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-blue-100/85 sm:text-lg">
            Discover an environment where ambitious minds
            meet exceptional learning, meaningful research
            and opportunities that shape tomorrow.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#admissions"
              className="btn-primary min-h-14 px-7"
            >
              Start Your Journey
              <ArrowRight size={18} />
            </a>

            <a
              href="#programs"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Explore Programs
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-8">
            <div>
              <div className="text-2xl font-extrabold">Excellence</div>
              <div className="mt-1 text-xs text-blue-200">
                In every classroom
              </div>
            </div>

            <div className="h-10 w-px bg-white/20" />

            <div>
              <div className="text-2xl font-extrabold">Innovation</div>
              <div className="mt-1 text-xs text-blue-200">
                Beyond boundaries
              </div>
            </div>

            <div className="h-10 w-px bg-white/20" />

            <div>
              <div className="text-2xl font-extrabold">Community</div>
              <div className="mt-1 text-xs text-blue-200">
                Built for tomorrow
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden min-h-[470px] items-center justify-center lg:flex">
          <div className="absolute right-0 top-3 h-[420px] w-[390px] overflow-hidden rounded-[32px] border border-white/20 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1100&q=90"
              alt="University students celebrating graduation"
              className="h-full w-full object-cover"
              loading="eager"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">
              <span className="text-xs font-bold tracking-widest text-blue-200">
                THE CAMPUSFLOW EXPERIENCE
              </span>

              <p className="mt-2 text-2xl font-bold text-white">
                Learn with purpose.
                <br />
                Lead with confidence.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-1 -left-3 z-10 max-w-[235px] rounded-2xl border border-white/30 bg-white p-5 text-brand-navy shadow-2xl animate-float">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-brand-blue">
                <GraduationCap size={24} />
              </span>

              <div>
                <div className="text-sm font-bold">
                  Your next chapter
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Starts right here
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-600">
              <CheckCircle2 size={15} />
              Discover your potential
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { icon: ShieldCheck, label: "Student-focused learning" },
    { icon: Globe2, label: "Global perspectives" },
    { icon: Award, label: "Academic excellence" },
    { icon: Users, label: "Collaborative community" }
  ];

  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="container-main grid grid-cols-2 gap-5 py-8 md:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-3"
          >
            <Icon size={21} className="shrink-0 text-brand-blue" />

            <span className="text-xs font-semibold text-slate-600 sm:text-sm">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="section-padding bg-white"
    >
      <div className="container-main grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <div className="overflow-hidden rounded-[28px]">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85"
              alt="Students collaborating on an academic project"
              className="h-[430px] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="absolute -bottom-7 right-5 max-w-[260px] rounded-2xl border border-slate-100 bg-white p-5 shadow-elevated sm:right-[-20px]">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-brand-blue">
                <BookOpen size={24} />
              </span>

              <div>
                <div className="font-bold text-brand-navy">
                  Learning that matters
                </div>

                <div className="mt-1 text-xs text-slate-500">
                  Knowledge meets opportunity
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5 lg:pl-8">
          <SectionLabel>Discover CampusFlow</SectionLabel>

          <h2 className="section-heading mt-5">
            Education that
            <span className="text-brand-blue">
              {" "}moves you forward.
            </span>
          </h2>

          <p className="section-description mt-6">
            CampusFlow represents a modern vision of higher
            education: one built around curiosity, collaboration,
            practical knowledge and meaningful impact.
          </p>

          <p className="section-description mt-4">
            Our proposed university experience brings academic
            excellence, modern learning environments and
            technology-enabled services together in one
            connected community.
          </p>

          <div className="mt-7 space-y-4">
            {[
              "Student-centered academic experiences",
              "Research and innovation opportunities",
              "Modern digital learning infrastructure",
              "A community built around lifelong growth"
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-emerald-600"
                />

                <span className="text-sm font-medium text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#campus"
            className="mt-9 inline-flex items-center gap-2 font-bold text-brand-blue hover:gap-4"
          >
            Explore our university
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProgramsSection() {
  return (
    <section
      id="programs"
      className="section-padding bg-[#F5F7FC]"
    >
      <div className="container-main">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>Academic opportunities</SectionLabel>

            <h2 className="section-heading mt-5">
              Find your field.
              <br />
              <span className="text-brand-blue">
                Shape your future.
              </span>
            </h2>

            <p className="section-description mt-5 max-w-xl">
              Discover academic pathways designed to help
              you develop relevant knowledge, practical skills
              and the confidence to make a difference.
            </p>
          </div>

          <a
            href="#admissions"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue"
          >
            Explore admissions
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <article
                key={program.title}
                className="group flex flex-col rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-elevated"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                      program.color === "blue"
                        ? "bg-blue-50 text-brand-blue"
                        : program.color === "purple"
                          ? "bg-purple-50 text-purple-600"
                          : "bg-emerald-50 text-emerald-600"
                    }`}
                  >
                    <Icon size={27} />
                  </span>

                  <ArrowUpRight
                    size={21}
                    className="text-slate-300 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-blue"
                  />
                </div>

                <span className="mt-7 text-[10px] font-extrabold tracking-[0.14em] text-brand-blue">
                  {program.category}
                </span>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-navy">
                  {program.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-500">
                  {program.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-xs font-semibold text-slate-500">
                    {program.duration}
                  </span>

                  <span className="text-xs font-semibold text-slate-500">
                    {program.level}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StatisticsSection() {
  const statistics = [
    { value: "01", label: "A connected learning experience" },
    { value: "02", label: "A community of discovery" },
    { value: "03", label: "A commitment to innovation" },
    { value: "04", label: "A vision for the future" }
  ];

  return (
    <section className="bg-brand-navy py-16 text-white">
      <div className="container-main">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.value}
              className="border-l border-white/20 pl-5"
            >
              <div className="text-4xl font-extrabold tracking-tight text-blue-300">
                {item.value}
              </div>

              <p className="mt-3 max-w-[200px] text-sm leading-6 text-blue-100/75">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-9 border-t border-white/15 pt-5 text-xs text-blue-200/70">
          Illustrative brand statements, not verified university performance statistics.
        </p>
      </div>
    </section>
  );
}

function CampusSection() {
  return (
    <section
      id="campus"
      className="section-padding bg-white"
    >
      <div className="container-main">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>Life beyond the classroom</SectionLabel>

          <h2 className="section-heading mt-5">
            An environment
            <br />
            <span className="text-brand-blue">
              designed to inspire.
            </span>
          </h2>

          <p className="section-description mt-5">
            Explore the spaces, facilities and experiences
            that bring learning to life.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility, index) => (
            <article
              key={facility.title}
              className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-brand-blue shadow">
                  0{index + 1}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-brand-navy">
                  {facility.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {facility.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function InnovationSection() {
  return (
    <section className="section-padding overflow-hidden bg-[#F5F7FC]">
      <div className="container-main grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionLabel>Research and innovation</SectionLabel>

          <h2 className="section-heading mt-5">
            Think beyond
            <span className="text-brand-blue">
              {" "}the possible.
            </span>
          </h2>

          <p className="section-description mt-6">
            Meaningful research begins with curiosity.
            We envision an academic environment that
            encourages experimentation, interdisciplinary
            collaboration and technology-driven solutions.
          </p>

          <div className="mt-8 space-y-5">
            {[
              {
                icon: Microscope,
                title: "Research-driven learning",
                description: "Connect academic knowledge with practical discovery."
              },
              {
                icon: Laptop,
                title: "Technology and innovation",
                description: "Explore emerging technologies and digital transformation."
              },
              {
                icon: Globe2,
                title: "Global perspectives",
                description: "Engage with ideas and challenges beyond boundaries."
              }
            ].map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-blue shadow-sm">
                  <Icon size={22} />
                </span>

                <div>
                  <h3 className="font-bold text-brand-navy">
                    {title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[28px]">
            <img
              src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85"
              alt="Scientific research and laboratory innovation"
              loading="lazy"
              className="h-[470px] w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-5 -left-4 rounded-2xl bg-brand-navy p-6 text-white shadow-xl sm:left-6">
            <Sparkles className="mb-3 text-amber-300" size={24} />

            <p className="text-lg font-bold">
              Ideas into impact.
            </p>

            <p className="mt-1 text-xs text-blue-100">
              Knowledge with purpose.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdmissionsSection() {
  const steps = [
    {
      number: "01",
      title: "Explore programs",
      description: "Discover the academic pathway that matches your interests."
    },
    {
      number: "02",
      title: "Review requirements",
      description: "Understand the admission criteria and documents required."
    },
    {
      number: "03",
      title: "Submit application",
      description: "Complete the application process through the admissions system."
    },
    {
      number: "04",
      title: "Track your progress",
      description: "Follow your application status and receive updates."
    }
  ];

  return (
    <section
      id="admissions"
      className="section-padding bg-white"
    >
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionLabel>Your journey starts here</SectionLabel>

            <h2 className="section-heading mt-5">
              Take the
              <br />
              <span className="text-brand-blue">
                next step.
              </span>
            </h2>

            <p className="section-description mt-5">
              Your academic future starts with a decision.
              Discover the opportunities available and
              prepare to begin your application journey.
            </p>

            <a
              href="mailto:admissions@campusflow.example"
              className="btn-primary mt-8"
            >
              Contact Admissions
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="space-y-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex gap-5 rounded-2xl border border-slate-100 p-5 transition hover:border-blue-200 hover:bg-blue-50/50 sm:p-6"
              >
                <span className="text-xl font-extrabold text-brand-blue">
                  {step.number}
                </span>

                <div>
                  <h3 className="font-bold text-brand-navy">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#F5F7FC] py-16"
    >
      <div className="container-main">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <SectionLabel>Get in touch</SectionLabel>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy">
              Let's start a conversation.
            </h2>
          </div>

          <div className="flex items-start gap-4">
            <MapPin className="mt-1 text-brand-blue" />

            <div>
              <h3 className="font-bold text-brand-navy">
                Visit our campus
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                University location to be configured by the institution.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="mt-1 text-brand-blue" />

            <div>
              <h3 className="font-bold text-brand-navy">
                Email enquiries
              </h3>

              <a
                href="mailto:info@campusflow.example"
                className="mt-2 block text-sm text-slate-500 hover:text-brand-blue"
              >
                info@campusflow.example
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#101B35] text-white">
      <div className="container-main py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue">
                <GraduationCap size={25} />
              </span>

              <span className="text-xl font-extrabold tracking-tight">
                CAMPUSFLOW
              </span>
            </div>

            <p className="mt-6 max-w-xs text-sm leading-7 text-blue-100/70">
              Intelligent education management.
              Connected academic experiences.
              One university community.
            </p>

            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, index) => (
                <span
                  key={index}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-blue-100/70"
                  aria-hidden="true"
                >
                  <Icon size={17} />
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold">Explore</h3>

            <div className="mt-6 flex flex-col gap-4 text-sm text-blue-100/70">
              <a href="#about" className="hover:text-white">About the University</a>
              <a href="#programs" className="hover:text-white">Academic Programs</a>
              <a href="#campus" className="hover:text-white">Campus Life</a>
              <a href="#admissions" className="hover:text-white">Admissions</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Resources</h3>

            <div className="mt-6 flex flex-col gap-4 text-sm text-blue-100/70">
              <Link to="/login" className="hover:text-white">Student Portal</Link>
              <a href="#contact" className="hover:text-white">Contact Support</a>
              <a href="#admissions" className="hover:text-white">Application Information</a>
              <a href="#home" className="hover:text-white">Back to Top</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Stay connected</h3>

            <p className="mt-6 text-sm leading-7 text-blue-100/70">
              Contact the university for information
              about academic opportunities and admissions.
            </p>

            <a
              href="mailto:info@campusflow.example"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white"
            >
              <Mail size={16} />
              Email our team
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-white/15 pt-7 text-xs text-blue-100/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} CampusFlow. All rights reserved.
          </p>

          <p>
            One campus. Every possibility.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <TrustStrip />
        <AboutSection />
        <ProgramsSection />
        <StatisticsSection />
        <CampusSection />
        <InnovationSection />
        <AdmissionsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
