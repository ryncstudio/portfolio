import { NextResponse } from "next/server";

export interface ContributionDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
  week: number;
  dayOfWeek: number;
}

export interface GitHubContributionsPayload {
  username: string;
  totalContributions: number | null;
  weeks: ContributionDay[][];
  from: string | null;
  to: string | null;
  fetchedAt: string;
}

const USERNAME = "ryncstudio";
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

let cachedData: { expiresAt: number; payload: GitHubContributionsPayload } | null = null;

function parseContributionsHtml(html: string): GitHubContributionsPayload {
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
  const totalContributions = totalMatch ? Number(totalMatch[1].replace(/,/g, "")) : null;

  const fromMatch = html.match(/data-from="([^"]+)"/i);
  const toMatch = html.match(/data-to="([^"]+)"/i);

  const tooltips = new Map<string, string>();
  const tooltipRegex = /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let tooltipMatch: RegExpExecArray | null;
  while ((tooltipMatch = tooltipRegex.exec(html)) !== null) {
    tooltips.set(tooltipMatch[1], tooltipMatch[2].replace(/\s+/g, " ").trim());
  }

  const days: ContributionDay[] = [];
  const tdRegex = /<td\b[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/gi;
  let tdMatch: RegExpExecArray | null;

  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/\bdata-level="([0-4])"/);
    const idMatch = tag.match(/\bid="([^"]+)"/);
    if (!dateMatch || !levelMatch) continue;

    const id = idMatch?.[1] ?? "";
    const gridPos = id.match(/contribution-day-component-(\d+)-(\d+)/);
    const dayOfWeek = gridPos ? Number(gridPos[1]) : new Date(`${dateMatch[1]}T00:00:00Z`).getUTCDay();
    const week = gridPos ? Number(gridPos[2]) : Math.floor(days.length / 7);

    days.push({
      date: dateMatch[1],
      level: Number(levelMatch[1]) as 0 | 1 | 2 | 3 | 4,
      label: tooltips.get(id) ?? `${dateMatch[1]}`,
      week,
      dayOfWeek,
    });
  }

  const weeksMap = new Map<number, ContributionDay[]>();
  for (const day of days) {
    const list = weeksMap.get(day.week) ?? [];
    list.push(day);
    weeksMap.set(day.week, list);
  }

  const weeks = Array.from(weeksMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([, list]) => list.sort((a, b) => a.dayOfWeek - b.dayOfWeek));

  return {
    username: USERNAME,
    totalContributions,
    weeks,
    from: fromMatch?.[1] ?? null,
    to: toMatch?.[1] ?? null,
    fetchedAt: new Date().toISOString(),
  };
}

export async function GET() {
  if (cachedData && Date.now() < cachedData.expiresAt) {
    return NextResponse.json(cachedData.payload);
  }

  try {
    const response = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
      headers: {
        "User-Agent": "portfolio-site",
        Accept: "text/html",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`GitHub responded with ${response.status}`);
    }

    const html = await response.text();
    const payload = parseContributionsHtml(html);

    if (payload.weeks.length > 0) {
      cachedData = {
        expiresAt: Date.now() + CACHE_TTL_MS,
        payload,
      };
    }

    return NextResponse.json(payload);
  } catch {
    if (cachedData) {
      return NextResponse.json(cachedData.payload);
    }

    return NextResponse.json(
      {
        username: USERNAME,
        totalContributions: null,
        weeks: [],
        from: null,
        to: null,
        fetchedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  }
}
