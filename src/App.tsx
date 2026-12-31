import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FILTERS, NOISE, RAW, RAW_REST, SIGNAL, type SignalItem } from "./data";
import { Button, Chip, EmptyState, SearchInput, SkeletonCard, Tag } from "./components/ui";

type View = "signal" | "raw" | "components";

export default function App() {
  const [view, setView] = useState<View>("signal");
  const [items, setItems] = useState<SignalItem[]>(SIGNAL);
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState<number | null>(null);
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [later, setLater] = useState<SignalItem[]>([]);
  const [done, setDone] = useState<SignalItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [showRest, setShowRest] = useState(false);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const visible = useMemo(
    () =>
      items.filter(
        (it) =>
          (filter === "All" || it.source === filter) &&
          `${it.title} ${it.body} ${it.source}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [items, filter, query],
  );
  const safeActive = Math.min(active, Math.max(visible.length - 1, 0));
  const open = items.find((x) => x.id === openId) ?? null;
  const progress = 8 + ((SIGNAL.length - items.length) / SIGNAL.length) * 92;

  const clearItem = useCallback((id: number) => {
    if (leaving !== null) return;
    setLeaving(id);
    window.setTimeout(() => {
      setItems((prev) => {
        const it = prev.find((x) => x.id === id);
        if (it) setDone((d) => [...d, it]);
        return prev.filter((x) => x.id !== id);
      });
      setLeaving(null);
      setOpenId((cur) => (cur === id ? null : cur));
      setActive((a) => Math.max(a - 1, 0));
    }, 260);
  }, [leaving]);

  const deferItem = useCallback((it: SignalItem) => {
    if (leaving !== null) return;
    setLeaving(it.id);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((x) => x.id !== it.id));
      setLater((prev) => [...prev, it]);
      setLeaving(null);
      setOpenId((cur) => (cur === it.id ? null : cur));
    }, 260);
  }, [leaving]);

  const dismissItem = (id: number) => {
    if (leaving !== null) return;
    setLeaving(id);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((x) => x.id !== id));
      setLeaving(null);
      setOpenId((cur) => (cur === id ? null : cur));
    }, 260);
  };

  const bringBack = (it: SignalItem) => {
    setLater((prev) => prev.filter((x) => x.id !== it.id));
    setItems((prev) => [...prev, it]);
  };

  const reset = useCallback(() => {
    setItems(SIGNAL);
    setActive(0);
    setView("signal");
    setQuery("");
    setFilter("All");
    setOpenId(null);
    setSaved(new Set());
    setLater([]);
    setDone([]);
    setShowRest(false);
    setLoading(false);
    setLeaving(null);
  }, []);

  const toggleSave = (id: number) => {
    if (leaving !== null) return;
    if (saved.has(id)) {
      setSaved((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      return;
    }
    setLeaving(id);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((x) => x.id !== id));
      setSaved((prev) => new Set(prev).add(id));
      setLeaving(null);
      setOpenId((cur) => (cur === id ? null : cur));
    }, 260);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement)?.id === "search") return;
      if (e.key === "r") setView((v) => (v === "signal" ? "raw" : "signal"));
      if (view !== "signal" || !visible.length) return;
      if (e.key === "j") {
        const next = Math.min(safeActive + 1, visible.length - 1);
        setActive(next);
        cardRefs.current[next]?.focus();
      }
      if (e.key === "k") {
        const next = Math.max(safeActive - 1, 0);
        setActive(next);
        cardRefs.current[next]?.focus();
      }
      if (e.key === "d") clearItem(visible[safeActive].id);
      if (e.key === "l") deferItem(visible[safeActive]);
      if (e.key === "s") toggleSave(visible[safeActive].id);
      if (e.key === "x") dismissItem(visible[safeActive].id);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [view, visible, safeActive, clearItem]);

  const replay = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1100);
  };

  return (
    <div className="wrap">
      <header>
        <div>
          <p className="eyebrow">A frontend study · sample data</p>
          <h1>Clarity</h1>
          <p className="lede">
            Forty-eight things arrived this morning. Four of them need a person.
            This is the same stream, with the noise tucked away and the reasons left in.
          </p>
        </div>
        <p className="byline">
          Built by <strong>Hirko Joba</strong>
          <br />
          React · TypeScript
        </p>
      </header>

      <section className="app" aria-label="Clarity demo">
        <div className="toolbar">
          <div className="seg" role="group" aria-label="View">
            <button aria-pressed={view === "signal"} onClick={() => setView("signal")}>
              Signal · {items.length}
            </button>
            <button aria-pressed={view === "raw"} onClick={() => setView("raw")}>
              Raw stream · 48
            </button>
            <button aria-pressed={view === "components"} onClick={() => setView("components")}>
              Components
            </button>
          </div>
          <div className="tools">
            <SearchInput
              id="search"
              placeholder="Search the stream"
              aria-label="Search the stream"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (view !== "signal") setView("signal");
              }}
            />
            <Button onClick={replay}>Replay loading</Button>
            <Button onClick={reset}>Reset</Button>
          </div>
        </div>

        <div className="grid">
          <aside>
            <h2>This morning</h2>
            <div className="stat">
              <b>{items.length}</b>
              <span>need you</span>
            </div>
            <div className="stat">
              <b>44</b>
              <span>handled quietly</span>
            </div>
            <div className="bar" aria-hidden="true">
              <i style={{ width: `${progress}%` }} />
            </div>
            <p className="keys">
              <kbd>j</kbd> <kbd>k</kbd> move &nbsp; <kbd>d</kbd> done &nbsp; <kbd>l</kbd> later &nbsp; <kbd>s</kbd> save &nbsp; <kbd>x</kbd> dismiss &nbsp; <kbd>r</kbd> raw / signal
              <br />
              <br />
              Everything here is sample data. Nothing leaves your browser.
            </p>
          </aside>

          <main aria-live="polite">
            {loading ? (
              <>
                <div className="section-label">
                  <h2>Reading the stream…</h2>
                  <span>one moment</span>
                </div>
                {[82, 64, 74].map((w) => (
                  <SkeletonCard key={w} widths={[26, w, 52]} />
                ))}
              </>
            ) : view === "raw" ? (
              <>
                <div className="section-label">
                  <h2>Everything, in arrival order</h2>
                  <span>48 items</span>
                </div>
                <div className="raw">
                  {RAW.map(([title, time]) => (
                    <div key={`${title}-${time}`}>
                      <span>{title}</span>
                      <small>{time}</small>
                    </div>
                  ))}
                  {showRest &&
                    RAW_REST.map(([title, time]) => (
                      <div key={`${title}-${time}`}>
                        <span>{title}</span>
                        <small>{time}</small>
                      </div>
                    ))}
                  <button
                    className="raw-more"
                    onClick={() => setShowRest((v) => !v)}
                    aria-expanded={showRest}
                  >
                    <span>
                      {showRest ? "Show less" : "…and 27 more like the rest"}
                    </span>
                    <small>{showRest ? "48 shown" : "show all 48"}</small>
                  </button>
                </div>
                <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 18 }}>
                  This is the honest version of most inboxes: complete, chronological,
                  and quietly exhausting. Switch back to Signal.
                </p>
              </>
            ) : view === "components" ? (
              <ComponentsView />
            ) : items.length === 0 && done.length === 0 && later.length === 0 && saved.size === 0 ? (
              <EmptyState
                title="That is everything."
                action={<Button onClick={reset}>Run it again</Button>}
              >
                Four things needed you. Forty-four did not. Go make matcha :)
              </EmptyState>
            ) : visible.length === 0 && items.length > 0 ? (
              <EmptyState
                title="Nothing matches that."
                action={
                  <Button
                    onClick={() => {
                      setQuery("");
                      setFilter("All");
                    }}
                  >
                    Clear search and filters
                  </Button>
                }
              >
                The stream is still here, it just has nothing to say about “
                {query || filter}”.
              </EmptyState>
            ) : (
              <>
                {items.length === 0 && (
                  <EmptyState
                    title="That is everything."
                    action={<Button onClick={reset}>Run it again</Button>}
                  >
                    Four things needed you. Forty-four did not. Go make matcha :)
                  </EmptyState>
                )}
                {items.length > 0 && (
                  <>
                <div className="section-label">
                  <h2>Needs you</h2>
                  <span>{visible.length} of 48</span>
                </div>
                <div className="chips">
                  {FILTERS.map((f) => (
                    <Chip key={f} pressed={filter === f} onClick={() => setFilter(f)}>
                      {f}
                    </Chip>
                  ))}
                </div>
                  </>
                )}

                {open && (
                  <div className="detail">
                    <div className="meta">
                      <Tag warm={open.warm}>{open.tag}</Tag>
                      <span>
                        {open.source} · {open.time}
                      </span>
                    </div>
                    <h3>{open.title}</h3>
                    <p>{open.detail}</p>
                    <div className="why">
                      <strong>Why this surfaced:</strong> {open.why}
                    </div>
                    <div className="actions">
                      <Button variant="primary" onClick={() => clearItem(open.id)}>
                        Done
                      </Button>
                      <Button onClick={() => deferItem(open)}>Later today</Button>
                      <Button onClick={() => toggleSave(open.id)}>Save</Button>
                      <Button onClick={() => dismissItem(open.id)}>Dismiss</Button>
                      <Button onClick={() => setOpenId(null)}>Close</Button>
                    </div>
                  </div>
                )}

                <div className="cards">
                  {visible.map((it, i) => (
                    <article
                      key={it.id}
                      ref={(el) => {
                        cardRefs.current[i] = el;
                      }}
                      className={`card${i === safeActive ? " active" : ""}${
                        leaving === it.id ? " leaving" : ""
                      }`}
                      tabIndex={0}
                      aria-label={it.title}
                      onClick={() => {
                        setActive(i);
                        setOpenId(it.id);
                      }}
                    >
                      <div className="meta">
                        <Tag warm={it.warm}>{it.tag}</Tag>
                        <span>
                          {it.source} · {it.time}
                        </span>
                      </div>
                      <h3>{it.title}</h3>
                      <p>{it.body}</p>
                      <div className="why">
                        <strong>Why this surfaced:</strong> {it.why}
                      </div>
                      <div className="actions">
                        <Button
                          variant="primary"
                          onClick={(e) => {
                            e.stopPropagation();
                            clearItem(it.id);
                          }}
                        >
                          Done
                        </Button>
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            deferItem(it);
                          }}
                        >
                          Later today
                        </Button>
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSave(it.id);
                          }}
                        >
                          {saved.has(it.id) ? "Saved" : "Save"}
                        </Button>
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            dismissItem(it.id);
                          }}
                        >
                          Dismiss
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>

                {done.length > 0 && (
                  <details className="noise">
                    <summary className="section-label" style={{ cursor: "pointer" }}>
                      <h2>Done</h2>
                      <span>{done.length} handled by you</span>
                    </summary>
                    {done.map((it) => (
                      <div className="row-item" key={it.id}>
                        <span>
                          <b>{it.title}</b> <small>{it.time}</small>
                        </span>
                        <Chip
                          onClick={() =>
                            setDone((prev) => prev.filter((x) => x.id !== it.id))
                          }
                        >
                          Dismiss
                        </Chip>
                      </div>
                    ))}
                  </details>
                )}

                {later.length > 0 && (
                  <details className="noise">
                    <summary className="section-label" style={{ cursor: "pointer" }}>
                      <h2>Later today</h2>
                      <span>{later.length} waiting</span>
                    </summary>
                    {later.map((it) => (
                      <div className="row-item" key={it.id}>
                        <span>
                          <b>{it.title}</b> <small>{it.time}</small>
                        </span>
                        <span className="row-actions">
                          <Chip onClick={() => bringBack(it)}>
                            Bring back
                          </Chip>
                          <Chip
                            onClick={() => {
                              setLater((prev) => prev.filter((x) => x.id !== it.id));
                              setDone((prev) => [...prev, it]);
                            }}
                          >
                            Done
                          </Chip>
                          <Chip
                            onClick={() =>
                              setLater((prev) => prev.filter((x) => x.id !== it.id))
                            }
                          >
                            Dismiss
                          </Chip>
                        </span>
                      </div>
                    ))}
                  </details>
                )}

                {saved.size > 0 && (
                  <details className="noise">
                    <summary className="section-label" style={{ cursor: "pointer" }}>
                      <h2>Saved</h2>
                      <span>{saved.size} kept</span>
                    </summary>
                    {[...saved].map((id) => {
                      const it = SIGNAL.find((x) => x.id === id);
                      if (!it) return null;
                      const unsave = () =>
                        setSaved((prev) => {
                          const next = new Set(prev);
                          next.delete(it.id);
                          return next;
                        });
                      return (
                        <div className="row-item" key={id}>
                          <span>
                            <b>{it.title}</b> <small>{it.source}</small>
                          </span>
                          <span className="row-actions">
                            <Chip
                              onClick={() => {
                                unsave();
                                setDone((prev) => [...prev, it]);
                              }}
                            >
                              Done
                            </Chip>
                            <Chip onClick={unsave}>
                              Dismiss
                            </Chip>
                          </span>
                        </div>
                      );
                    })}
                  </details>
                )}

                <div className="noise">
                  <div className="section-label">
                    <h2>Handled quietly</h2>
                    <span>44 items, grouped</span>
                  </div>
                  {NOISE.map(([title, count, reason]) => (
                    <details key={title}>
                      <summary>
                        <span>
                          <b>{title}</b>
                        </span>
                        <span>{count}</span>
                      </summary>
                      <p>{reason}</p>
                    </details>
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </section>

      <footer>
        <span>
          Why this exists: a busy stream should still feel fast, clear, and quiet. The
          small details are what make that happen, from how things are spaced and how
          they move, to what you see while things load and when there's nothing left.
        </span>
        <span>
          <a href="https://hirko-joba-s-portfolio-production.up.railway.app/">Portfolio</a>
          {" · "}
          <a href="https://www.linkedin.com/in/hirko-joba/">LinkedIn</a>
        </span>
      </footer>
    </div>
  );
}

function ComponentsView() {
  return (
    <>
      <div className="section-label">
        <h2>The components underneath</h2>
        <span>one small system, used everywhere</span>
      </div>
      <p style={{ color: "var(--muted)", fontSize: 14.5, margin: "0 2px 16px" }}>
        Everything on the Signal screen is built from these pieces, so a second product
        built with them would feel familiar right away. Nothing here is just for display,
        either. Every piece is actually used in the demo.
      </p>
      <div className="comp-grid">
        <div className="comp">
          <h3>Buttons</h3>
          <div className="row">
            <Button variant="primary">Primary</Button>
            <Button>Secondary</Button>
          </div>
        </div>
        <div className="comp">
          <h3>Status</h3>
          <div className="row">
            <Tag warm>Needs a reply</Tag>
            <Tag>Today</Tag>
            <Tag>Saved</Tag>
          </div>
        </div>
        <div className="comp">
          <h3>Search and filters</h3>
          <div className="row">
            <SearchInput placeholder="Search the stream" aria-label="Search example" />
            <Chip pressed>All</Chip>
            <Chip>Email</Chip>
          </div>
        </div>
        <div className="comp">
          <h3>Loading</h3>
          <SkeletonCard widths={[34, 78]} />
        </div>
        <div className="comp">
          <h3>Empty</h3>
          <p style={{ color: "var(--muted)", fontSize: 14, margin: 0 }}>
            <b style={{ color: "var(--ink)" }}>That is everything.</b>
            <br />
            Four things needed you. Forty-four did not.
          </p>
        </div>
      </div>
    </>
  );
}
