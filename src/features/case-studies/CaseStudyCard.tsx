import { Link } from 'react-router-dom';
import { ExternalLink, Layers } from 'lucide-react';
import {
  getCaseStudyPath,
  getTechnologyById,
} from '@/lib/portfolio';
import type { CaseStudy, CaseStudyLink } from '@/types/portfolio';
import { usePortfolio } from '@/hooks/usePortfolio';
import { TechLogo } from '@/components/tech/TechLogo';
import githubLight from '@/assets/tech/github-light.svg';
import githubDark from '@/assets/tech/github-dark.svg';
import { Reveal } from '@/components/shared/Reveal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type CaseStudyCardProps = {
  study: CaseStudy;
  index?: number;
  className?: string;
};

const CARD_ARCHITECTURE_MAX_LENGTH = 140;
const CARD_OUTCOME_LIMIT = 3;
const CARD_TECH_LIMIT = 4;

const HEX_POINTS = [
  '78,8 86,12.6 86,21.8 78,26.4 70,21.8 70,12.6',
  '94,17 102,21.6 102,30.8 94,35.4 86,30.8 86,21.6',
  '110,8 118,12.6 118,21.8 110,26.4 102,21.8 102,12.6',
  '126,17 134,21.6 134,30.8 126,35.4 118,30.8 118,21.6',
  '78,26.4 86,31 86,40.2 78,44.8 70,40.2 70,31',
  '94,35.4 102,40 102,49.2 94,53.8 86,49.2 86,40',
  '110,26.4 118,31 118,40.2 110,44.8 102,40.2 102,31',
  '126,35.4 134,40 134,49.2 126,53.8 118,49.2 118,40',
  '142,8 150,12.6 150,21.8 142,26.4 134,21.8 134,12.6',
  '142,26.4 150,31 150,40.2 142,44.8 134,40.2 134,31',
];

function firstSentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  const match = trimmed.match(/^.+?[.!?](?:\s|$)/);
  const sentence = (match?.[0] ?? trimmed).trim();
  if (sentence.length <= CARD_ARCHITECTURE_MAX_LENGTH) return sentence;
  const sliced = sentence.slice(0, CARD_ARCHITECTURE_MAX_LENGTH);
  const wordBoundary = sliced.lastIndexOf(' ');
  const shortened =
    wordBoundary > 80 ? sliced.slice(0, wordBoundary) : sliced;
  return `${shortened.trimEnd()}...`;
}

function cardArchitectureLine(study: CaseStudy): string {
  const custom = study.cardArchitecture?.trim();
  if (custom) return custom;
  return firstSentence(study.architecture);
}

function cardOutcomes(study: CaseStudy): string[] {
  const custom = (study.keyOutcomes ?? [])
    .map((item) => item.trim())
    .filter(Boolean);
  const source = custom.length > 0 ? custom : study.learnings;
  return source
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, CARD_OUTCOME_LIMIT);
}

function isGithubUrl(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, '');
    return hostname === 'github.com';
  } catch {
    return false;
  }
}

function cardActionLinks(links: CaseStudyLink[] | undefined): {
  github?: CaseStudyLink;
  live?: CaseStudyLink;
} {
  const httpLinks = (links ?? []).filter((link) =>
    /^https?:\/\//i.test(link.url.trim())
  );
  const github = httpLinks.find((link) => isGithubUrl(link.url));
  const live = httpLinks.find((link) => link !== github);
  return { github, live };
}

function HexMotif() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 62"
      className="pointer-events-none absolute top-2 right-2 h-12 w-24 text-primary/25 sm:top-3 sm:right-3 sm:h-16 sm:w-36"
    >
      {HEX_POINTS.map((points) => (
        <polygon
          key={points}
          points={points}
          fill="currentColor"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

function CardMark({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary/10 text-primary sm:size-12">
      {src ? (
        <img
          src={src}
          alt={alt}
          width={32}
          height={32}
          loading="lazy"
          className="size-7 object-contain sm:size-8"
        />
      ) : (
        <Layers className="size-5" aria-hidden="true" />
      )}
    </div>
  );
}

export function CaseStudyCard({
  study,
  index = 0,
  className,
}: CaseStudyCardProps) {
  const { technologies, siteConfig } = usePortfolio();
  const href = getCaseStudyPath(study, siteConfig);
  const imageSrc = study.logo ?? study.coverImage;
  const imageAlt = study.logoAlt ?? study.coverImageAlt ?? `${study.name} logo`;
  const architectureLine = cardArchitectureLine(study);
  const outcomes = cardOutcomes(study);
  const { github, live } = cardActionLinks(study.links);
  const techIds = study.technologyIds ?? [];
  const resolvableTechItems = techIds
    .map((id) => getTechnologyById(technologies, id))
    .filter((technology): technology is NonNullable<typeof technology> =>
      Boolean(technology)
    );
  const techItems = resolvableTechItems.slice(0, CARD_TECH_LIMIT);
  const overflowCount = resolvableTechItems.length - techItems.length;
  const titleId = `case-study-card-${study.slug}`;

  return (
    <Reveal delay={index * 0.05} className={cn('flex h-full min-w-0 max-w-full', className)}>
      <article className="relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-none transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-md active:border-primary/60 active:shadow-sm sm:p-6">
        <HexMotif />
        <div className="relative z-10 flex items-start justify-between gap-3">
          <CardMark src={imageSrc} alt={imageAlt} />
          <div className="flex items-center gap-2">
            {github ? (
              <Button asChild variant="ghost" size="icon" className="size-11">
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${study.name} on GitHub`}
                >
                  <TechLogo
                    technologyId="github"
                    logo={githubLight}
                    logoDark={githubDark}
                    name="GitHub"
                    className="size-4"
                  />
                </a>
              </Button>
            ) : null}
            {live ? (
              <Button asChild variant="ghost" size="icon" className="size-11">
                <a
                  href={live.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={live.label || `${study.name} live site`}
                >
                  <ExternalLink />
                </a>
              </Button>
            ) : null}
          </div>
        </div>

        <Link
          to={href}
          aria-labelledby={titleId}
          className="relative z-10 mt-5 flex min-w-0 flex-1 flex-col gap-4 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <div className="flex flex-col gap-2">
            <h3
              id={titleId}
              className="font-display text-xl font-semibold tracking-tight text-primary sm:text-2xl"
            >
              {study.name}
            </h3>
            <p className="text-base leading-relaxed text-pretty text-muted-foreground">
              {study.summary}
            </p>
          </div>

          {architectureLine ? (
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium text-muted-foreground">
                Architecture
              </p>
              <p className="text-base leading-relaxed text-foreground">
                {architectureLine}
              </p>
            </div>
          ) : null}

          {outcomes.length > 0 ? (
            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium text-muted-foreground">
                Key outcomes
              </p>
              <ul className="flex flex-col gap-1.5">
                {outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex gap-2 text-base leading-relaxed text-foreground"
                  >
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {techItems.length > 0 ? (
            <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {techItems.map((technology) => (
                  <Badge key={technology.id} variant="secondary">
                    {technology.name}
                  </Badge>
                ))}
                {overflowCount > 0 ? (
                  <Badge variant="secondary" title={`${overflowCount} more`}>
                    +{overflowCount}
                  </Badge>
                ) : null}
              </div>
            </div>
          ) : null}
        </Link>
      </article>
    </Reveal>
  );
}
