import { cellAt, getSite } from "@/lib/site";
import type { Support } from "@/lib/types";

function supportLabel(status: Support): string {
  switch (status) {
    case "yes":
      return "Yes";
    case "partial":
      return "Partial";
    case "no":
      return "No";
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function AnchorLink({ id, label }: { id: string; label: string }) {
  return (
    <a
      href={`#${id}`}
      aria-label={`Link to ${label}`}
      className="ml-2 font-normal text-neutral-400 hover:text-neutral-700"
    >
      #
    </a>
  );
}

export default function Home() {
  const site = getSite();
  const barWidth = `${Math.round(site.score.ratio * 100)}%`;

  return (
    <div className="mx-auto max-w-screen-2xl px-6 py-16">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight">
          Is MCP good yet?
        </h1>
        <p className="mt-6 text-6xl font-semibold tracking-tight">
          {site.good ? "Yes" : "No"}
        </p>
        <p className="mt-6 text-lg text-neutral-700">
          {site.percent} of the scoreboard.
        </p>
        <div
          className="mt-4 h-3 w-full border border-neutral-900"
          aria-hidden="true"
        >
          <div className="h-full bg-neutral-900" style={{ width: barWidth }} />
        </div>
        <p className="mt-8 text-base text-neutral-700">
          Codex, Cursor, Claude Code, Grok, OpenCode, and Factory Droid.
          Partial means opt-in, a subset, or experimental. Click a cell for the
          source.
        </p>
      </header>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Scoreboard</h2>
        <div className="mt-6 overflow-x-auto min-[1328px]:overflow-visible">
          <table className="w-full min-w-[80rem] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-36 sm:w-52" />
              {site.clients.map((client) => (
                <col key={client.id} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <th className="sticky top-0 left-0 z-20 bg-white py-3 pr-4 font-semibold shadow-[inset_0_-1px_0_var(--color-neutral-900)] sm:pr-6">
                  Feature
                </th>
                {site.clients.map((client) => (
                  <th
                    key={client.id}
                    className="sticky top-0 z-10 bg-white py-3 px-4 font-semibold shadow-[inset_0_-1px_0_var(--color-neutral-900)]"
                  >
                    <a href={client.docsUrl} className="underline">
                      {client.name}
                    </a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {site.features.map((feature) => (
                <tr key={feature.id} id={feature.id} className="scroll-mt-16">
                  <th className="sticky left-0 z-10 border-b border-neutral-200 bg-white py-5 pr-4 align-top sm:pr-6 font-semibold">
                    {feature.specUrl ? (
                      <a href={feature.specUrl} className="underline">
                        {feature.name}
                      </a>
                    ) : (
                      feature.name
                    )}
                    <AnchorLink id={feature.id} label={feature.name} />
                    <p className="mt-2 text-sm leading-6 font-normal text-neutral-600">
                      {feature.summary}
                    </p>
                  </th>
                  {site.clients.map((client) => {
                    const cell = cellAt(feature.id, client.id);
                    const label = supportLabel(cell.status);
                    return (
                      <td
                        key={client.id}
                        className="border-b border-neutral-200 py-5 px-4 align-top"
                      >
                        <p className="font-semibold">
                          {cell.evidenceUrl ? (
                            <a href={cell.evidenceUrl} className="underline">
                              {label}
                            </a>
                          ) : (
                            label
                          )}
                        </p>
                        {cell.notes ? (
                          <p className="mt-2 text-[13px] leading-5 break-words text-neutral-600">
                            {cell.notes}
                          </p>
                        ) : null}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16 max-w-2xl">
        <h2 className="sticky top-0 z-10 bg-white py-3 text-2xl font-semibold tracking-tight shadow-[inset_0_-1px_0_var(--color-neutral-200)]">Timeline</h2>
        <ol className="mt-4">
          {site.timeline.map((event) => {
            const id = `${event.date}-${slugify(event.title)}`;
            return (
              <li key={id} id={id} className="mt-4 scroll-mt-16 first:mt-0">
                <h3 className="text-base font-semibold">
                  {event.href ? (
                    <a href={event.href} className="underline">
                      {event.title}
                    </a>
                  ) : (
                    event.title
                  )}
                  <AnchorLink id={id} label={event.title} />
                </h3>
                <p className="mt-1 text-neutral-600">{event.date}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-16 max-w-2xl">
        <h2 className="sticky top-0 z-10 bg-white py-3 text-2xl font-semibold tracking-tight shadow-[inset_0_-1px_0_var(--color-neutral-200)]">News</h2>
        <ol className="mt-4">
          {site.news.map((item) => (
            <li key={item.slug} id={item.slug} className="mt-8 scroll-mt-16 first:mt-0">
              <h3 className="text-xl font-semibold tracking-tight">
                <a href={item.sourceUrl} className="underline">
                  {item.title}
                </a>
                <AnchorLink id={item.slug} label={item.title} />
              </h3>
              <p className="mt-1 text-neutral-600">
                {item.publishedAt} · {item.sourceName}
              </p>
              <p className="mt-2 text-neutral-700">{item.summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-20 flex items-start justify-between gap-4 border-t border-neutral-200 pt-6 text-sm text-neutral-600">
        <p>
          ismcpgoodyet.com. Labs under neon-solutions. Cells cite docs or source.
        </p>
        <a
          href="https://github.com/neon-solutions/ismcpgoodyet/"
          aria-label="Contribute on GitHub"
          title="Contribute on GitHub"
          className="shrink-0 text-neutral-400 hover:text-neutral-700"
        >
          <svg
            viewBox="0 0 16 16"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
          </svg>
        </a>
      </footer>
    </div>
  );
}
