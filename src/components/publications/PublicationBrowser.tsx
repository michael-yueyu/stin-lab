import { useMemo, useRef, useState } from 'react';

import type { Lang } from '../../i18n/routing';
import { ui } from '../../i18n/ui';
import type { BibEntry } from '../../utils/bibtex';
import {
  getAuthors,
  getBoolField,
  getCleanBibtex,
  getTitle,
  getVenue,
  getYear,
} from '../../utils/bibtex';

export interface DirectionOption {
  id: string;
  number: string;
  title: string;
  description: string;
}

interface Props {
  entries: BibEntry[];
  heading: string;
  directions: DirectionOption[];
  abstracts?: Record<string, string>;
  detailBase: string;
  pdfDir?: string;
  selfName?: string;
  lang: Lang;
}

const MAX_AUTHORS = 8;

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7"></circle>
      <path d="m20 20-3.6-3.6"></path>
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14"></path>
      <path d="m13 6 6 6-6 6"></path>
    </svg>
  );
}

export function PublicationBrowser({
  entries,
  heading,
  directions,
  abstracts = {},
  detailBase,
  pdfDir = '/assets/pdf/',
  selfName = '',
  lang,
}: Props) {
  const t = ui[lang].publications;
  const selfNames = new Set([selfName, selfName === 'Yue Yu' ? '余跃' : ''].filter(Boolean));
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('all');
  const [openAbstracts, setOpenAbstracts] = useState<Set<string>>(new Set());
  const [openBibtex, setOpenBibtex] = useState<Set<string>>(new Set());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const sorted = useMemo(
    () =>
      [...entries].sort((a, b) => {
        const yearDiff = getYear(b) - getYear(a);
        if (yearDiff !== 0) return yearDiff;
        return entries.indexOf(a) - entries.indexOf(b);
      }),
    [entries],
  );

  const years = useMemo(
    () =>
      [...new Set(sorted.map((entry) => getYear(entry)).filter((value) => value > 0))].sort(
        (a, b) => b - a,
      ),
    [sorted],
  );

  const hasFilter = query.trim().length > 0 || year !== 'all';
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const grouped = useMemo(
    () =>
      directions
        .map((direction) => {
          const allInDirection = sorted
            .filter((entry) => (entry.fields.direction ?? 'physics') === direction.id)
            .map((entry, index, list) => ({ entry, number: list.length - index }));
          const visible = allInDirection.filter(({ entry }) => {
            if (year !== 'all' && String(getYear(entry)) !== year) return false;
            if (words.length === 0) return true;
            const haystack = [
              getTitle(entry),
              getAuthors(entry),
              getVenue(entry),
              String(getYear(entry)),
              abstracts[entry.key] ?? entry.fields.abstract ?? '',
            ]
              .join(' ')
              .toLowerCase();
            return words.every((word) => haystack.includes(word));
          });
          const byYear = new Map<number, typeof visible>();
          for (const item of visible) {
            const entryYear = getYear(item.entry);
            const list = byYear.get(entryYear) ?? [];
            list.push(item);
            byYear.set(entryYear, list);
          }
          return {
            direction,
            total: allInDirection.length,
            visibleCount: visible.length,
            byYear: [...byYear.entries()].sort((a, b) => b[0] - a[0]),
          };
        })
        .filter((group) => group.visibleCount > 0),
    [abstracts, directions, sorted, words, year],
  );

  const shownCount = grouped.reduce((sum, group) => sum + group.visibleCount, 0);

  const toggle = (setter: typeof setOpenAbstracts, key: string) => {
    setter((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const copyBibtex = async (key: string, value: string) => {
    const markCopied = () => {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 1600);
    };
    try {
      await navigator.clipboard.writeText(value);
      markCopied();
    } catch {
      const area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      if (ok) markCopied();
    }
  };

  return (
    <div className="pub-browser">
      <div className="pub-toolbar">
        <h1 className="pub-heading">{heading}</h1>
        <div className="pub-controls">
          <select
            className="pub-select"
            aria-label={t.yearFilterAria}
            value={year}
            onChange={(event) => setYear(event.target.value)}
          >
            <option value="all">{t.allYears}</option>
            {years.map((value) => (
              <option key={value} value={String(value)}>
                {value}
              </option>
            ))}
          </select>
          <div className="pub-search">
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchAria}
            />
            <button
              type="button"
              aria-label={t.searchAria}
              onClick={() => inputRef.current?.focus()}
            >
              <SearchIcon />
            </button>
          </div>
        </div>
      </div>

      {hasFilter && (
        <p className="pub-count" role="status">
          {t.count(entries.length, shownCount)}
        </p>
      )}

      {grouped.length === 0 ? (
        <p className="pub-empty">{t.noResults}</p>
      ) : (
        <div className="pub-directions">
          {grouped.map(({ direction, total, byYear }) => (
            <section
              className="pub-direction"
              id={`direction-${direction.id}`}
              key={direction.id}
              aria-labelledby={`direction-title-${direction.id}`}
            >
              <header className="pub-direction-head">
                <span className="pub-direction-index" aria-hidden="true">
                  {direction.number}
                </span>
                <div className="pub-direction-copy">
                  <div className="pub-direction-title-row">
                    <h2 id={`direction-title-${direction.id}`}>{direction.title}</h2>
                    <span className="pub-direction-count">{t.papersCount(total)}</span>
                  </div>
                  <p>{direction.description}</p>
                </div>
              </header>

              {byYear.map(([entryYear, items]) => (
                <div className="pub-year-group" key={entryYear}>
                  <h3 className="pub-year-heading">{entryYear}</h3>
                  <ol className="pub-list">
                    {items.map(({ entry, number }) => {
                      const key = entry.key;
                      const title = getTitle(entry);
                      const authors = getAuthors(entry);
                      const venue = getVenue(entry);
                      const abstract = abstracts[key] ?? entry.fields.abstract ?? '';
                      const bibtex = getCleanBibtex(entry);
                      const pdfPath = entry.fields.pdf ?? '';
                      const pdfHref = pdfPath
                        ? pdfPath.startsWith('http')
                          ? pdfPath
                          : `${pdfDir}${pdfPath}`
                        : '';
                      const html = entry.fields.html ?? '';
                      const website = entry.fields.website ?? '';
                      const url = entry.fields.url ?? '';
                      const doi = entry.fields.doi ?? '';
                      const sourceHref =
                        html || website || url || (doi ? `https://doi.org/${doi}` : '');
                      const showBibtex = getBoolField(entry, 'bibtex_show');
                      const abstractOpen = openAbstracts.has(key);
                      const bibtexOpen = openBibtex.has(key);
                      const detailHref = `${detailBase}/publications/${key}/`;
                      const authorList = authors.split(', ').filter(Boolean);
                      const visibleAuthors = authorList.slice(0, MAX_AUTHORS);
                      const truncated = authorList.length > MAX_AUTHORS;

                      return (
                        <li className="pub-item" key={key} id={key}>
                          <span className="pub-number" aria-hidden="true">
                            [{String(number).padStart(2, '0')}]
                          </span>
                          <div className="pub-content">
                            <h4 className="pub-title">
                              <a href={detailHref}>{title}</a>
                            </h4>
                            {venue && (
                              <p className="pub-venue">
                                <em>{venue}</em>
                              </p>
                            )}
                            {authorList.length > 0 && (
                              <p className="pub-authors" title={authors}>
                                {visibleAuthors.map((author, index) => (
                                  <span key={`${author}-${index}`}>
                                    {selfNames.has(author) ? (
                                      <span className="is-self">{author}</span>
                                    ) : (
                                      author
                                    )}
                                    {index < visibleAuthors.length - 1 ? ', ' : ''}
                                  </span>
                                ))}
                                {truncated ? ' et al.' : ''}
                              </p>
                            )}

                            <div className="pub-actions">
                              {abstract && (
                                <button
                                  type="button"
                                  className="pub-btn pub-btn--solid"
                                  aria-expanded={abstractOpen}
                                  onClick={() => toggle(setOpenAbstracts, key)}
                                >
                                  {t.abstract}
                                </button>
                              )}
                              {showBibtex && (
                                <button
                                  type="button"
                                  className="pub-btn"
                                  aria-expanded={bibtexOpen}
                                  onClick={() => toggle(setOpenBibtex, key)}
                                >
                                  {t.bibtex}
                                </button>
                              )}
                              {pdfHref && (
                                <a
                                  className="pub-btn"
                                  href={pdfHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  PDF
                                </a>
                              )}
                              {sourceHref && (
                                <a
                                  className="pub-btn"
                                  href={sourceHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {t.source}
                                </a>
                              )}
                              <a className="pub-btn" href={detailHref}>
                                {t.detail} <ArrowIcon />
                              </a>
                            </div>

                            {abstractOpen && abstract && (
                              <div className="pub-panel">{abstract}</div>
                            )}

                            {bibtexOpen && (
                              <div className="pub-panel">
                                <div className="pub-panel-head">
                                  <span>BibTeX</span>
                                  <button
                                    type="button"
                                    className="pub-copy"
                                    onClick={() => copyBibtex(key, bibtex)}
                                  >
                                    {copiedKey === key ? t.copied : t.copyCitation}
                                  </button>
                                </div>
                                <pre>{bibtex}</pre>
                              </div>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
