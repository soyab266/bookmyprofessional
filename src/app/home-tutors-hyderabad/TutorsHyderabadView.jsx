import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ikImage } from "@/lib/imagekit";
import { formatMoney } from "@/lib/money";
import {
  ChevronRight,
  ShieldCheck,
  CreditCard,
  MapPin,
  Calendar,
  Star,
  GraduationCap,
  Search,
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

const CITY = "Hyderabad";

export default function TutorsHyderabadView({ directory, social = {} }) {
  const tutors = directory.rows;
  const count = directory.total ?? tutors.length;
  const prices = tutors.map((tutor) => tutor.price).filter((price) => price > 0);
  const lowestPrice = prices.length ? Math.min(...prices) : null;

  const faqs = [
    {
      q: "How many tutors are listed in Hyderabad?",
      a: `The list on this page shows every tutor on BookMyProfessional who has chosen Hyderabad as an area they serve. BookMyProfessional is new in Hyderabad, so the list is short while tutors are onboarded. Check back, or browse all tutors on the platform.`,
    },
    {
      q: "How much does a tutor in Hyderabad charge?",
      a: lowestPrice
        ? `Each tutor sets their own price, and it is shown on their profile before you book. The lowest hourly price among the tutors listed here is ${formatMoney(lowestPrice, 0)}.`
        : "Each tutor sets their own price, and it is shown on their profile before you book.",
    },
    {
      q: "Can the tutor come to my home, or do they teach online?",
      a: "That depends on the tutor. After you book, confirm with the tutor whether they teach at your home or online, and which parts of Hyderabad they cover.",
    },
    {
      q: "How do I book a tutor?",
      a: "Open a tutor's profile, check the subject, session length and price, then pick a time from the slots the tutor has published. You pay through BookMyProfessional and the booking shows in your dashboard.",
    },
    {
      q: "I teach in Hyderabad. How do I get listed on this page?",
      a: "Create a professional account, add your subjects, experience and price, and upload your documents for verification. Verified profiles appear in the directory and on city pages like this one.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-dark-800">
      <Navbar />

      {/* BREADCRUMBS */}
      <div className="bg-surface border-b border-border py-3">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-dark-500 font-medium">
            <Link href="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-dark-400" />
            <Link href="/professionals" className="hover:text-primary-600 transition-colors">
              Find a Professional
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-dark-400" />
            <span className="text-dark-900 font-semibold">Home Tutors in Hyderabad</span>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {/* HERO */}
        <section className="bg-surface border-b border-border">
          <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 pt-8 pb-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
                <GraduationCap className="w-3.5 h-3.5" />
                Tutors
              </span>
              <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-dark-900 tracking-tight mt-3">
                Home Tutors in Hyderabad
              </h1>
              <p className="text-sm sm:text-base text-dark-600 mt-3 leading-relaxed">
                Looking for a tutor in Hyderabad? This page lists the tutors on BookMyProfessional
                who have chosen Hyderabad as an area they serve. Each profile shows the subject,
                the experience and the hourly price, so you can compare before you book.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="#tutors"
                className="inline-flex items-center gap-2 rounded-button bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-button transition-colors hover:bg-primary-600"
              >
                <Search className="h-4 w-4" />
                See tutors in Hyderabad
              </Link>
              <Link
                href="/professionals?category=Tutors"
                className="inline-flex items-center gap-2 rounded-button border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-dark-800 transition-colors hover:bg-dark-50"
              >
                All tutors on BookMyProfessional
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-7 pt-5 border-t border-border/80">
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-heading text-xs font-bold text-dark-900">Verification status shown</p>
                  <p className="text-[11px] text-dark-500 mt-0.5 leading-snug">Every card shows the tutor&apos;s verification badge</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-heading text-xs font-bold text-dark-900">Upfront pricing</p>
                  <p className="text-[11px] text-dark-500 mt-0.5 leading-snug">The hourly price is on the profile before you book</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-heading text-xs font-bold text-dark-900">Book online</p>
                  <p className="text-[11px] text-dark-500 mt-0.5 leading-snug">Pick a published slot and pay through the site</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-purple-50 text-purple-600 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-heading text-xs font-bold text-dark-900">Hyderabad coverage</p>
                  <p className="text-[11px] text-dark-500 mt-0.5 leading-snug">Tutors who picked Hyderabad as an area they serve</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TUTOR LIST */}
        <section id="tutors" className="scroll-mt-20">
          <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
                  Tutors serving Hyderabad
                </h2>
                <p className="text-xs sm:text-sm text-dark-600 mt-1.5">
                  {directory.status === "ready"
                    ? `${count} ${count === 1 ? "tutor" : "tutors"} currently listed`
                    : "The tutor list is loading information from the directory"}
                </p>
              </div>
              <Link
                href="/professionals"
                className="text-xs font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1"
              >
                Browse the full directory
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {directory.status !== "ready" ? (
              <p role="status" className="py-12 text-center text-sm text-dark-600">
                The tutor list could not be loaded right now. Please try again shortly.
              </p>
            ) : tutors.length === 0 ? (
              <div className="bg-surface rounded-2xl border border-dashed border-border p-10 sm:p-12 text-center my-6">
                <div className="mx-auto w-14 h-14 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center mb-3">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-dark-900 mb-1">
                  No tutors are listed in Hyderabad yet
                </h3>
                <p className="text-xs sm:text-sm text-dark-600 max-w-md mx-auto mb-4">
                  Tutors who register and choose Hyderabad as an area they serve appear on this
                  page. In the meantime you can browse the professionals already on the platform.
                </p>
                <Link
                  href="/professionals"
                  className="inline-flex items-center gap-2 rounded-button bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-button transition-colors hover:bg-primary-600"
                >
                  Browse all professionals
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 mt-6">
                {tutors.map((tutor) => (
                  <div
                    key={tutor.id}
                    className="group relative flex flex-col justify-between bg-surface rounded-2xl border border-border/90 hover:border-primary-300 shadow-card hover:shadow-soft transition-all duration-200 overflow-hidden hover:-translate-y-1"
                  >
                    <div className="relative">
                      <div className="w-full h-44 sm:h-48 overflow-hidden bg-dark-100">
                        {tutor.image ? (
                          <img
                            src={ikImage(tutor.image)}
                            alt={tutor.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-heading font-bold text-4xl text-dark-400">
                            {tutor.name?.charAt(0) || "T"}
                          </div>
                        )}
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                      {tutor.verificationStatus === "approved" && (
                        <div className="absolute top-3 left-3 inline-flex items-center gap-1 bg-surface/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-emerald-700 shadow-sm border border-emerald-200/80">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Verified Pro</span>
                        </div>
                      )}

                      <div className="absolute bottom-3 left-3">
                        <span className="inline-block bg-dark-900/85 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded-md uppercase tracking-wider">
                          {tutor.subcategory ? `${tutor.category} · ${tutor.subcategory}` : tutor.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5 text-xs">
                          <div className="flex items-center gap-1">
                            {tutor.reviewCount > 0 ? (
                              <>
                                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                <span className="font-bold text-dark-900">{tutor.rating}</span>
                                <span className="text-dark-500 font-normal">({tutor.reviewCount})</span>
                              </>
                            ) : (
                              <span className="text-[11px] font-semibold text-primary-700 bg-primary-50 px-2 py-0.5 rounded-full">
                                New
                              </span>
                            )}
                          </div>
                          {tutor.experienceYears > 0 && (
                            <span className="text-[11px] font-medium text-dark-600 bg-dark-50 px-2 py-0.5 rounded-full">
                              {tutor.experienceYears}+ yrs exp
                            </span>
                          )}
                        </div>

                        <h3 className="font-heading text-base font-bold text-dark-900 line-clamp-1 group-hover:text-primary-600 transition-colors">
                          {tutor.name}
                        </h3>
                        <p className="text-xs text-primary-700 font-medium line-clamp-1 mt-0.5">
                          {tutor.role}
                        </p>

                        <div className="flex items-center gap-1 text-xs text-dark-500 mt-1.5 flex-wrap">
                          <MapPin className="h-3.5 w-3.5 text-dark-400 shrink-0" />
                          <span className="truncate">{tutor.location}</span>
                          {tutor.serviceAreas.some((area) => area.toLowerCase() === CITY.toLowerCase()) && (
                            <span className="shrink-0 font-semibold text-emerald-600">· Serves {CITY}</span>
                          )}
                        </div>

                        {tutor.bio && (
                          <p className="text-xs text-dark-600 line-clamp-2 mt-2 leading-relaxed">
                            {tutor.bio}
                          </p>
                        )}

                        {tutor.sessions.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {tutor.sessions.slice(0, 3).map((session) => (
                              <span
                                key={session.id}
                                className="text-[10px] font-medium text-dark-600 bg-dark-50 px-2 py-0.5 rounded-md"
                              >
                                {session.title || "Session"}
                                {session.duration ? ` · ${session.duration}` : ""}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-border/80">
                        <div className="flex items-baseline justify-between mb-3">
                          <div>
                            <span className="text-[10px] text-dark-400 uppercase font-semibold block">
                              Starting at
                            </span>
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-heading text-lg font-bold text-dark-900">
                                {formatMoney(tutor.price, 0)}
                              </span>
                              <span className="text-[11px] text-dark-500">/{tutor.unit}</span>
                            </div>
                          </div>
                          <span className="text-[11px] font-medium text-primary-700 bg-primary-50 px-2 py-1 rounded-md">
                            {tutor.sessions.length} {tutor.sessions.length === 1 ? "Service" : "Services"}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <Link
                            href={`/professionals/${tutor.id}`}
                            className="py-2 px-2.5 rounded-lg border border-border bg-surface hover:bg-dark-50 text-xs font-semibold text-dark-800 transition-colors text-center inline-flex items-center justify-center"
                          >
                            View Profile
                          </Link>
                          <Link
                            href={`/book/${tutor.id}`}
                            className="py-2 px-2.5 rounded-lg text-xs font-semibold justify-center shadow-button bg-primary-500 hover:bg-primary-600 text-white transition-colors inline-flex items-center"
                          >
                            <Calendar className="h-3.5 w-3.5 mr-1 shrink-0" />
                            Book Now
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* HOW BOOKING WORKS */}
        <section className="bg-surface border-y border-border">
          <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
              How booking a tutor works
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  title: "Find a tutor",
                  body: "Start from the list on this page, or search the directory by subject and location.",
                },
                {
                  title: "Compare the profile",
                  body: "Each profile shows the subject, the experience, the session length and the hourly price before you book.",
                },
                {
                  title: "Book and pay online",
                  body: "Pick a time from the slots the tutor has published, pay through the site, and follow the booking in your dashboard.",
                },
              ].map((step, index) => (
                <div key={step.title} className="p-5 rounded-2xl bg-dark-50/70 border border-border/80 space-y-2">
                  <div className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center font-heading text-sm font-bold">
                    {index + 1}
                  </div>
                  <h3 className="font-heading text-sm font-bold text-dark-900">{step.title}</h3>
                  <p className="text-xs text-dark-600 leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-dark-900 tracking-tight">
            Questions about tutors in Hyderabad
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-5 rounded-2xl bg-surface border border-border/80 space-y-2">
                <h3 className="font-heading text-sm font-bold text-dark-900">{faq.q}</h3>
                <p className="text-xs text-dark-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TUTOR CTA */}
        <section className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 pb-14">
          <div className="rounded-2xl bg-gradient-to-br from-[#031726] to-[#0b3a5c] text-white p-7 sm:p-9">
            <div className="max-w-2xl">
              <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white">
                Do you teach in Hyderabad?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed">
                Create a free professional account, add your subjects, experience and price, and
                upload your documents for verification. Once your profile is verified it appears in
                the directory and on pages like this one.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/register?role=professional"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-500 hover:bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-button transition-colors"
                >
                  List your tutoring services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  Contact support
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#031726] text-white pt-12 pb-8 border-t border-[#0d2a44]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
            <div>
              <div className="flex flex-col">
                <Link href="/" className="font-heading text-xl font-bold tracking-tight text-white">
                  <span>Book</span>
                  <span className="text-[#0070F3]">My</span>
                  <span>Professional</span>
                </Link>
                <span className="text-[11px] text-white/70 mt-0.5">
                  Skilled People. Better Living.
                </span>
              </div>
              <p className="mt-3 text-xs text-white/70 max-w-xs leading-relaxed">
                Connecting you with verified professionals for high-quality, dependable services.
              </p>
            </div>

            <div>
              <h3 className="font-heading text-sm font-bold text-white mb-3">Company</h3>
              <ul className="space-y-2 text-xs text-white/70">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/professionals" className="hover:text-white transition-colors">
                    Find Experts
                  </Link>
                </li>
                <li>
                  <Link href="/home-tutors-hyderabad" className="hover:text-white transition-colors">
                    Home Tutors in Hyderabad
                  </Link>
                </li>
                <li>
                  <Link href="/vendor" className="hover:text-white transition-colors">
                    Vendor Portal
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-sm font-bold text-white mb-3">Legal & Safety</h3>
              <ul className="space-y-2 text-xs text-white/70">
                <li>
                  <Link href="/terms" className="hover:text-white transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/refund" className="hover:text-white transition-colors">
                    Refund & Cancellation
                  </Link>
                </li>
                <li>
                  <Link href="/terms#payments-escrow-protection" className="hover:text-white transition-colors">
                    Payment Protection
                  </Link>
                </li>
                <li>
                  <Link href="/terms#professional-verification" className="hover:text-white transition-colors">
                    Verification Standard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-sm font-bold text-white mb-3">Support</h3>
              <p className="text-xs text-white/70 mb-2">
                Have a question or need assistance with a booking?
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center text-xs font-semibold text-primary-400 hover:text-primary-300"
              >
                Contact Support Desk →
              </Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-3">
            <p>© {new Date().getFullYear()} BookMyProfessional. All rights reserved.</p>
            <div className="flex items-center gap-4">
              {[
                { key: "facebook", Icon: Facebook, label: "Facebook" },
                { key: "instagram", Icon: Instagram, label: "Instagram" },
                { key: "linkedin", Icon: Linkedin, label: "LinkedIn" },
                { key: "youtube", Icon: Youtube, label: "YouTube" },
              ]
                .filter(({ key }) => social[key])
                .map(({ key, Icon, label }) => (
                  <a
                    key={key}
                    href={social[key]}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="hover:text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
            </div>
          </div>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </div>
  );
}
