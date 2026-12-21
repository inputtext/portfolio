import { useState, useEffect } from "react";
import { Github, ArrowUpRight } from "lucide-react";
type Day = { date: string; count: number };
const pretty = (s: string) =>
  new Date(s + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
export default function Activity() {
  const [days, set] = useState<Day[]>([]),
    [period, change] = useState(30),
    [index, inspect] = useState(-1),
    [failed, fail] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    fetch("https://github-contributions-api.jogruber.de/v4/inputtext?y=last", {
      signal: controller.signal,
    })
      .then((r) => r.json())
      .then((data) => {
        const sorted: Day[] = data.contributions
          .filter(
            (d: Day) =>
              Number.isFinite(d.count) &&
              d.date <= new Date().toISOString().slice(0, 10),
          )
          .sort((a: Day, b: Day) => a.date.localeCompare(b.date));
        if (!sorted.length) throw Error();
        set(sorted);
      })
      .catch(() => fail(true))
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  const rows = days.slice(-period),
    total = rows.reduce((n, d) => n + d.count, 0),
    peak = Math.max(1, ...rows.map((d) => d.count));
  const x = (i: number) => (i * 900) / Math.max(1, rows.length - 1),
    y = (n: number) => 180 - (n * 165) / peak;
  const line = rows.map((d, i) => x(i) + "," + y(d.count)).join(" ");
  const focus = rows[index] || rows.at(-1);
  return (
    <section id="GitHub">
      <h2>GitHub</h2>
      <a className="text-xs" href="https://github.com/inputtext">
        <Github /> Daily contributions · @inputtext <ArrowUpRight />
      </a>
      {!focus ? (
        <p className="my-5">
          {failed
            ? "Activity unavailable. Open @inputtext above to view contributions on GitHub."
            : "Loading activity…"}
        </p>
      ) : (
        <>
          <div className="flex items-center flex-wrap gap-3 my-3">
            <h3 className="mr-auto">{total.toLocaleString()} contributions</h3>
            {[30, 90, 180, 365].map((n, i) => (
              <button
                key={n}
                aria-pressed={n === period}
                onClick={() => {
                  change(n);
                  inspect(-1);
                }}
              >
                {["1M", "3M", "6M", "1Y"][i]}
              </button>
            ))}
          </div>
          <div
            className="chart"
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              inspect(
                Math.round(
                  ((e.clientX - rect.left) / rect.width) * (rows.length - 1),
                ),
              );
            }}
            onPointerLeave={() => inspect(-1)}
          >
            <svg
              viewBox="0 0 900 185"
              preserveAspectRatio="none"
              width="100%"
              height="180"
              aria-label="Daily GitHub contributions"
              role="img"
            >
              <defs>
                <linearGradient id="fill" x2="0" y2="1">
                  <stop stopColor="var(--purple)" stopOpacity=".26" />
                  <stop
                    offset="1"
                    stopColor="var(--purple)"
                    stopOpacity=".02"
                  />
                </linearGradient>
              </defs>
              <polygon
                points={"0,180 " + line + " 900,180"}
                fill="url(#fill)"
              />
              <polyline
                points={line}
                fill="none"
                stroke="var(--purple)"
                vectorEffect="non-scaling-stroke"
                strokeWidth="1.4"
              />
            </svg>
            <input
              aria-label="Inspect daily contributions"
              aria-valuetext={focus.date + " • " + focus.count}
              type="range"
              min="0"
              max={rows.length - 1}
              value={index < 0 ? rows.length - 1 : index}
              onChange={(e) => inspect(+e.target.value)}
            />
            <i
              style={{
                left: x(rows.indexOf(focus)) / 9 + "%",
                top: y(focus.count) / 1.85 + "%",
              }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <small>{pretty(rows[0].date)}</small>
            <small>
              {pretty(focus.date)} · {focus.count} contributions
            </small>
            <small>{pretty(rows.at(-1)!.date)}</small>
          </div>
          <div className="stats">
            {[
              ["Latest day", rows.at(-1)!.count],
              ["Peak day", Math.max(...rows.map((d) => d.count))],
              ["Daily avg", (total / rows.length).toFixed(1)],
              ["Active days", rows.filter((d) => d.count > 0).length],
            ].map(([name, value]) => (
              <div key={name}>
                <small>{name}</small>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
