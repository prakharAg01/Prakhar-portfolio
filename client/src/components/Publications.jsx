import { FiFileText, FiExternalLink, FiMapPin, FiCalendar, FiUsers, FiMic } from 'react-icons/fi';
import { useId, useState } from 'react';
import { PUBLICATIONS_DATA } from '../constants/Constants';

/**
 * Expected shape of each item in PUBLICATIONS_DATA.
 * Only `title` is required; everything else is optional and the card
 * hides whatever is missing instead of crashing or rendering empty icons.
 *
 * {
 *   id: 'ieee-2025-pla',            // stable key (DOI or slug)
 *   title: '...',
 *   authors: ['A B', 'C D'],
 *   highlightAuthor: 'A B',         // optional per-paper override
 *   publisher: 'IEEE',              // badge text, e.g. 'IEEE', 'Springer', 'arXiv'
 *   role: 'Co-authored',            // or 'First author'
 *   presentedAt: 'ICXYZ 2025',      // string (shown) or true (badge only)
 *   conference: '...',
 *   location: '...',
 *   date: '...',
 *   abstract: '...',
 *   tags: ['...'],
 *   paperUrl: 'https://...',
 *   linkLabel: 'View on IEEE Xplore' // defaults to 'View paper'
 * }
 */

const normalize = (s) => String(s).trim().replace(/\s+/g, ' ').toLowerCase();

function AuthorList({ authors, highlightAuthor }) {
  if (!authors?.length) return null;
  const target = highlightAuthor ? normalize(highlightAuthor) : null;

  return (
    <div className="flex flex-wrap items-center gap-1 text-sm text-body">
      <FiUsers size={14} className="text-accent mr-1 shrink-0" aria-hidden="true" />
      <span className="sr-only">Authors: </span>
      {authors.map((author, i) => (
        <span key={`${author}-${i}`}>
          <span
            className={
              target && normalize(author) === target
                ? 'font-bold text-accent'
                : 'text-body'
            }
          >
            {author}
          </span>
          {i < authors.length - 1 && (
            <span className="text-body/50">,&nbsp;</span>
          )}
        </span>
      ))}
    </div>
  );
}

function PublicationCard({ pub, highlightAuthor }) {
  const [showAbstract, setShowAbstract] = useState(false);
  const abstractId = useId();

  const presented = Boolean(pub.presentedAt);
  const hasMeta = pub.location || pub.date || typeof pub.presentedAt === 'string';

  return (
    <article className="rounded-2xl bg-card border border-body/10 overflow-hidden">
      {/* Top accent bar (theme-driven, no hardcoded palette) */}
      <div
        className="h-1 w-full bg-gradient-to-r from-accent via-accent/70 to-accent/30"
        aria-hidden="true"
      />

      <div className="p-6 md:p-8">
        {/* Badges: only render what the data actually says */}
        {(pub.publisher || presented || pub.role) && (
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {pub.publisher && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.18l6.5 3.64v7.36L12 18.82l-6.5-3.64V7.82L12 4.18z" />
                </svg>
                {pub.publisher}
              </span>
            )}
            {presented && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
                <FiMic size={12} aria-hidden="true" />
                Presented
              </span>
            )}
            {pub.role && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-body/5 text-body/80">
                {pub.role}
              </span>
            )}
          </div>
        )}

        {/* Title (not styled as interactive, since the card itself isn't) */}
        <h3 className="font-display text-lg md:text-xl font-bold text-heading leading-snug mb-4">
          {pub.title}
        </h3>

        <AuthorList
          authors={pub.authors}
          highlightAuthor={pub.highlightAuthor ?? highlightAuthor}
        />

        {/* Conference & meta */}
        {(pub.conference || hasMeta) && (
          <div className="mt-4 space-y-2">
            {pub.conference && (
              <div className="flex items-start gap-2 text-sm">
                <FiFileText size={14} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-body/80 leading-snug">{pub.conference}</span>
              </div>
            )}
            {hasMeta && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-body/75">
                {pub.location && (
                  <span className="inline-flex items-center gap-1">
                    <FiMapPin size={12} className="text-accent/80" aria-hidden="true" />
                    {pub.location}
                  </span>
                )}
                {pub.date && (
                  <span className="inline-flex items-center gap-1">
                    <FiCalendar size={12} className="text-accent/80" aria-hidden="true" />
                    {pub.date}
                  </span>
                )}
                {typeof pub.presentedAt === 'string' && (
                  <span className="inline-flex items-center gap-1">
                    <FiMic size={12} className="text-accent/80" aria-hidden="true" />
                    Presented at {pub.presentedAt}
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* Abstract toggle */}
        {pub.abstract && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setShowAbstract((v) => !v)}
              aria-expanded={showAbstract}
              aria-controls={abstractId}
              className="text-xs font-mono font-medium text-accent hover:text-accent-hover transition-colors flex items-center gap-1.5 cursor-pointer rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span aria-hidden="true">{showAbstract ? '▾' : '▸'}</span>
              <span>{showAbstract ? 'Hide' : 'Show'} abstract</span>
            </button>

            {/* grid-rows 0fr -> 1fr animates to the content's real height,
                so long abstracts are never clipped */}
            <div
              id={abstractId}
              aria-hidden={!showAbstract}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out motion-reduce:transition-none ${
                showAbstract
                  ? 'grid-rows-[1fr] opacity-100 mt-3'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden min-h-0">
                <p className="text-sm text-body/80 leading-relaxed border-l-2 border-accent/30 pl-4">
                  {pub.abstract}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tags (static labels, so no hover effect implying they're clickable) */}
        {pub.tags?.length > 0 && (
          <ul className="flex flex-wrap gap-2 mt-5" aria-label="Topics">
            {pub.tags.map((tag) => (
              <li
                key={tag}
                className="px-2.5 py-1 text-xs font-mono rounded-md bg-body/5 text-body/80 border border-body/10"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        {/* Paper link */}
        {pub.paperUrl && (
          <a
            href={pub.paperUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-mono font-medium text-accent hover:text-accent-hover transition-colors group/link rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <FiExternalLink
              size={14}
              aria-hidden="true"
              className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform motion-reduce:transition-none"
            />
            {pub.linkLabel ?? 'View paper'}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function Publications({ highlightAuthor }) {
  const items = PUBLICATIONS_DATA ?? [];
  if (items.length === 0) return null;

  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="px-6 md:px-12 lg:px-24 py-24 relative overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-6xl w-full">
        {/* Section heading */}
        <div className="flex items-center gap-4 mb-4 animate-fade-up motion-reduce:animate-none">
          <h2
            id="publications-heading"
            className="font-display text-4xl md:text-5xl font-black text-heading"
          >
            Publications
          </h2>
          <div className="h-px bg-body/20 flex-grow ml-4" aria-hidden="true" />
        </div>

        <p
          className="text-body/75 text-sm md:text-base max-w-2xl mb-12 animate-fade-up motion-reduce:animate-none"
          style={{ animationDelay: '100ms' }}
        >
          Research papers I've contributed to and presented.
        </p>

        {/* Publication cards */}
        <div
          className="grid gap-8 animate-fade-up motion-reduce:animate-none"
          style={{ animationDelay: '200ms' }}
        >
          {items.map((pub, i) => (
            <PublicationCard
              key={pub.id ?? `${pub.title}-${i}`}
              pub={pub}
              highlightAuthor={highlightAuthor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}