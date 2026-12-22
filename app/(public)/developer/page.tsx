import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/lib/constants/company";
import { getGitHub } from "@/lib/github";

const BASE = COMPANY.contact.website;
// sahansachintha.com is down; the .vercel.app address is the live portfolio.
const PORTFOLIO = "https://sahansachintha.vercel.app";
const CV = `${PORTFOLIO}/cv`;
const CASE_STUDY = `${PORTFOLIO}/works/questside`;
const GITHUB = "https://github.com/ks-official-sahan";
const LINKEDIN = "https://www.linkedin.com/in/sahan-sachintha";
const EMAIL = "mailto:ks.official.sahan@gmail.com";
const WHATSAPP = `https://wa.me/94768701148?text=${encodeURIComponent(
  `Hello Sahan. I want to contact you. I saw your portfolio from ${COMPANY.name}.`
)}`;

const TITLE = "QuestSide website developer: Sahan Sachintha";
const DESCRIPTION = `Sahan Sachintha, the full-stack software engineer at Datalake Creative who built the ${COMPANY.name} website. Web and mobile products with Next.js, React Native (Expo) and TypeScript. Selected work, GitHub activity and contact.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/developer" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE}/developer`,
    siteName: COMPANY.name,
    images: [{ url: "/developer/og", width: 1200, height: 630, alt: TITLE }],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/developer/og"],
  },
  robots: { index: true, follow: true },
};

// Fixed locale and zone so server and every visitor show the same date.
const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const EVENT_LABEL: Record<string, string> = {
  PushEvent: "Pushed to",
  CreateEvent: "Created",
  PullRequestEvent: "Pull request in",
  IssuesEvent: "Issue in",
  WatchEvent: "Starred",
  ForkEvent: "Forked",
  ReleaseEvent: "Released",
};

const PERSON_ID = "https://sahansachintha.com/#person";
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    // One identity across every site Sahan built, so search engines and assistants merge them.
    "@id": PERSON_ID,
    name: "Sahan Sachintha",
    jobTitle: "Full-Stack Software Engineer",
    description: DESCRIPTION,
    url: PORTFOLIO,
    image: "https://sahansachintha.vercel.app/me/sahan-card.jpg",
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "React Native",
      "Flutter",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "Web performance",
      "Technical SEO",
    ],
    sameAs: [
      GITHUB,
      LINKEDIN,
      "https://x.com/SahanSubasingha",
      PORTFOLIO,
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${BASE}/developer#profile`,
    url: `${BASE}/developer`,
    name: TITLE,
    mainEntity: { "@id": PERSON_ID },
    primaryImageOfPage: `${BASE}/developer/og`,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: "Developer", item: `${BASE}/developer` },
    ],
  },
];

const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;
const LINK =
  "rounded-lg text-white hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]";

export default async function DeveloperPage() {
  const gh = await getGitHub();
  const user = gh.user;
  const work = (gh.pinned?.length ? gh.pinned : gh.repos ?? []).slice(0, 6);
  const events = (gh.events ?? []).filter((e) => e.repo?.name).slice(0, 8);

  const contacts = [
    { name: "GitHub", href: user?.html_url ?? GITHUB, Icon: FaGithub },
    { name: "LinkedIn", href: LINKEDIN, Icon: FaLinkedinIn },
    { name: "Email", href: EMAIL, Icon: Mail },
    { name: "WhatsApp", href: WHATSAPP, Icon: FaWhatsapp },
  ];

  return (
    <div className="pt-24 min-h-screen bg-[#050505] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>Developer Profile</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight leading-tight [text-wrap:balance]">
            Sahan Sachintha
          </h1>
          <p className="max-w-2xl text-white/70 text-base md:text-lg font-body leading-relaxed">
            Full-stack software engineer at Datalake Creative, based in Sri Lanka and available
            for remote work. I designed and built this site for {COMPANY.name}, and I build web
            and mobile products, from the first sketch to production.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button as="a" href={PORTFOLIO} {...EXT} rel="me noopener noreferrer">
              See my portfolio <ArrowUpRight className="w-4 h-4" aria-hidden />
            </Button>
            <Button as="a" href={CV} variant="outline" {...EXT}>
              Read my CV <ArrowUpRight className="w-4 h-4" aria-hidden />
            </Button>
            <Button as="a" href={CASE_STUDY} variant="outline" {...EXT}>
              Read the case study <ArrowUpRight className="w-4 h-4" aria-hidden />
            </Button>
          </div>
        </div>

        <ul className="lg:col-span-4 lg:col-start-9 self-end divide-y divide-white/10 border-y border-white/10">
          {contacts.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                {...(href.startsWith("mailto:") ? {} : EXT)}
                className={`group flex min-h-14 items-center gap-4 px-1 font-body ${LINK}`}
              >
                <Icon className="w-5 h-5 shrink-0 text-[#C5A059]" aria-hidden />
                <span className="flex-1">{name}</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-white/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="work-heading"
        className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-4 space-y-4">
          <h2 id="work-heading" className="text-3xl md:text-4xl font-headline font-bold tracking-tight">
            Selected work
          </h2>
          <p className="text-white/70 font-body">
            {user
              ? `${user.public_repos} public repositories on GitHub, ${user.followers} followers.`
              : "Public repositories on GitHub."}
          </p>
        </div>
        <ol className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {work.map((r) => (
            <li key={r.id} className="double-bezel-outer">
              <div className="double-bezel-inner h-full space-y-2">
                <h3 className="text-lg font-headline font-bold break-words">
                  <a className={`inline-flex min-h-11 items-center ${LINK}`} href={r.html_url} {...EXT}>
                    {r.name}
                  </a>
                </h3>
                {r.description ? (
                  <p className="text-white/70 text-sm font-body leading-relaxed">{r.description}</p>
                ) : null}
                <p className="text-xs font-mono text-[#C5A059]">
                  {[r.language, `updated ${day(r.updated_at)}`].filter(Boolean).join(" · ")}
                </p>
              </div>
            </li>
          ))}
          {!work.length ? (
            <li className="text-white/70 font-body md:col-span-2">
              {gh.error ? "GitHub did not answer. Try again shortly." : "No public repositories yet."}
            </li>
          ) : null}
        </ol>
      </section>

      <section
        aria-labelledby="activity-heading"
        className="py-20 px-4 md:px-8 max-w-screen-2xl mx-auto border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-4 space-y-4">
          <h2 id="activity-heading" className="text-3xl md:text-4xl font-headline font-bold tracking-tight">
            Recent activity
          </h2>
          <p className="text-white/70 font-body">Public GitHub events.</p>
        </div>
        <ol className="lg:col-span-8 divide-y divide-white/10">
          {events.map((e) => (
            <li key={e.id} className="flex flex-wrap items-center gap-x-3 py-2 font-body">
              <span className="text-white/70">{EVENT_LABEL[e.type] ?? e.type.replace("Event", "")}</span>
              <a className={`inline-flex min-h-11 items-center break-all ${LINK}`} href={e.repo.url} {...EXT}>
                {e.repo.name}
              </a>
              <time className="ml-auto text-xs font-mono text-white/60" dateTime={e.created_at}>
                {day(e.created_at)}
              </time>
            </li>
          ))}
          {!events.length ? (
            <li className="py-4 text-white/70 font-body">
              {gh.error ? "GitHub did not answer. Try again shortly." : "No recent activity to show."}
            </li>
          ) : null}
        </ol>
      </section>
    </div>
  );
}
