export interface SignalItem {
  id: number;
  source: string;
  time: string;
  tag: string;
  warm?: boolean;
  title: string;
  body: string;
  why: string;
  detail: string;
}

export const SIGNAL: SignalItem[] = [
  {
    id: 1, source: "Email", time: "07:12", tag: "Needs a reply", warm: true,
    title: "A founder replied to your application",
    body: "Short message, one real question about your frontend work, and a link to book a 30-minute chat.",
    why: "A person is waiting on you, and the next step is a single click.",
    detail: "The full message, the question he asked, and the booking link, all in one place. Nothing else from that thread needs you today.",
  },
  {
    id: 2, source: "Calendar", time: "08:00", tag: "Today",
    title: "Design review moved to 10:30",
    body: "Same room, same people. The agenda gained one item: the new loading states.",
    why: "It changes when you need to be somewhere, so it surfaces. The other three calendar pings did not.",
    detail: "Who is coming, what changed on the agenda, and the one item you might want to prepare for. The room change was handled for you.",
  },
  {
    id: 3, source: "GitHub", time: "08:41", tag: "Your code",
    title: "Review requested on the component system",
    body: "Two comments, both about spacing tokens. No failing checks.",
    why: "It is your work and someone is blocked on it. Forty-one other notifications were not.",
    detail: "Both comments in context, with the files they touch. Reply, push the fix, and this clears itself.",
  },
  {
    id: 4, source: "Job alerts", time: "09:03", tag: "One match",
    title: "One role fits your preferences and dealbreakers",
    body: "Remote, frontend, React and TypeScript. The other seventeen alerts missed on location, level, or stack.",
    why: "Preferences plus dealbreakers, applied quietly. You see the match and the reason, not the pile.",
    detail: "Why this role matched, which dealbreakers it passed, and the seventeen that did not, each with its reason.",
  },
];

export const NOISE: Array<[string, number, string]> = [
  ["Newsletters and digests", 14, "Kept for later reading. None of them expire today, so none of them interrupt you."],
  ["Job alerts that miss your dealbreakers", 17, "Wrong location, wrong level, or the wrong stack. Grouped with the reason, in case you want to check the filter."],
  ["Automated updates", 9, "Builds passed, receipts filed, syncs completed. Good news that needs no audience."],
  ["FYI threads", 4, "You were copied, not asked. They stay one click away and zero clicks in your face."],
];

export const RAW: Array<[string, string]> = [
  ["Newsletter: 12 links you will never open", "06:02"],
  ["Job alert: Senior role, on-site, another country", "06:05"],
  ["Build passed on main", "06:11"],
  ["Receipt for your subscription", "06:14"],
  ["Job alert: 5+ years required", "06:19"],
  ["Digest: yesterday in tech", "06:23"],
  ["Calendar: room booked", "06:31"],
  ["FYI thread: quarterly planning", "06:37"],
  ["Job alert: wrong stack entirely", "06:44"],
  ["Sync completed", "06:52"],
  ["A founder replied to your application", "07:12"],
  ["Newsletter: growth tactics, part 9", "07:18"],
  ["Job alert: hybrid, three time zones away", "07:26"],
  ["Build passed on main", "07:33"],
  ["Design review moved to 10:30", "08:00"],
  ["Digest: product launches", "08:07"],
  ["Job alert: contract, no rate listed", "08:15"],
  ["FYI thread: office snacks", "08:22"],
  ["Review requested on the component system", "08:41"],
  ["Newsletter: design systems weekly", "08:47"],
  ["One role fits your preferences and dealbreakers", "09:03"],
  ["…and 27 more like the rest", "—"],
];

export const RAW_REST: Array<[string, string]> = [
  ["Newsletter: founder lessons, issue 41", "09:11"],
  ["Job alert: staff level, 8+ years", "09:14"],
  ["Build passed on main", "09:18"],
  ["Digest: funding announcements", "09:21"],
  ["FYI thread: holiday schedule", "09:25"],
  ["Job alert: on-site, another province", "09:29"],
  ["Receipt for your domain renewal", "09:33"],
  ["Newsletter: productivity systems", "09:37"],
  ["Sync completed", "09:41"],
  ["Job alert: wrong stack entirely", "09:45"],
  ["Digest: design tools roundup", "09:49"],
  ["Calendar: focus block ended", "09:52"],
  ["Job alert: contract, no rate listed", "09:56"],
  ["Newsletter: growth tactics, part 10", "10:00"],
  ["FYI thread: all-hands notes", "10:04"],
  ["Job alert: hybrid, three time zones away", "10:08"],
  ["Build passed on main", "10:12"],
  ["Digest: yesterday in tech, again", "10:16"],
  ["Job alert: 5+ years required", "10:20"],
  ["Newsletter: 12 more links", "10:24"],
  ["Sync completed", "10:28"],
  ["FYI thread: office snacks, update", "10:32"],
  ["Job alert: senior role, another country", "10:36"],
  ["Digest: product launches, weekly", "10:40"],
  ["Newsletter: founder lessons, issue 42", "10:44"],
  ["Job alert: wrong level entirely", "10:48"],
  ["Build passed on main", "10:52"],
];

export const FILTERS = ["All", "Email", "Calendar", "GitHub", "Job alerts"];
