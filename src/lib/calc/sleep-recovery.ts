import type { Calc } from "./types";
import { num, str, r0, r1, clamp, toMinutes, toClock, clock12 } from "./helpers";
import { sex, age } from "./common";

export const sleepCalculators: Calc[] = [
  {
    slug: "sleep-cycle",
    category: "sleep-recovery",
    name: "Sleep Cycle Calculator",
    tab: "Sleep cycles",
    icon: "moon",
    hook: "Wake at the end of a cycle, not in the middle of one.",
    summary:
      "Work out bedtimes or wake times that finish on a 90-minute sleep cycle, allowing 15 minutes to fall asleep.",
    keywords: ["sleep cycle calculator", "what time should i go to bed", "90 minute sleep cycle", "sleep calculator"],
    fields: [
      {
        kind: "select",
        key: "mode",
        label: "I know my",
        options: [
          { value: "wake", label: "Wake-up time — show bedtimes" },
          { value: "bed", label: "Bedtime — show wake-up times" },
        ],
        defaultValue: "wake",
      },
      { kind: "time", key: "time", label: "Time", defaultValue: "06:30" },
      {
        kind: "select",
        key: "latency",
        label: "Minutes to fall asleep",
        options: [
          { value: "5", label: "5 — I drop off fast" },
          { value: "15", label: "15 — typical" },
          { value: "25", label: "25 — I take a while" },
        ],
        defaultValue: "15",
      },
    ],
    compute: (v) => {
      const mode = str(v, "mode", "wake");
      const t = toMinutes(str(v, "time", "06:30")) ?? 390;
      const latency = Number(str(v, "latency", "15"));
      const cycles = [6, 5, 4];
      const options = cycles.map((c) => {
        const minutes = c * 90 + latency;
        return { cycles: c, time: mode === "wake" ? t - minutes : t + minutes, sleepHours: (c * 90) / 60 };
      });
      const best = options[1]!;
      return {
        primary:
          mode === "wake"
            ? { label: "Go to bed at", value: clock12(best.time), hint: `for 5 cycles · ${r1(best.sleepHours)} h of sleep before ${clock12(t)}` }
            : { label: "Wake up at", value: clock12(best.time), hint: `5 cycles after ${clock12(t)} · ${r1(best.sleepHours)} h of sleep` },
        secondary: options.map((o) => ({ label: `${o.cycles} cycles (${r1(o.sleepHours)} h)`, value: clock12(o.time) })),
        rows: options.map((o) => ({
          label: `${o.cycles} cycles · ${r1(o.sleepHours)} h sleep`,
          value: clock12(o.time),
          note: o.cycles === 6 ? "Long night" : o.cycles === 5 ? "Recommended" : "Short night",
        })),
        band: {
          tone: best.sleepHours >= 7.5 ? "good" : "watch",
          title: best.sleepHours >= 7.5 ? "Five cycles lands in the healthy range" : "Five cycles is on the short side",
          detail:
            "Adults need 7–9 hours. Five 90-minute cycles plus 15 minutes to fall asleep gives about 7.5 hours in bed. Six cycles suits people who need more; four is a short night for occasional use.",
        },
        note: "Cycles are roughly 90 minutes but vary between 70 and 120. Waking naturally at the end of a cycle is easier than being pulled out of deep sleep.",
      };
    },
    what: [
      "Sleep runs in cycles of roughly 90 minutes, moving through light sleep, deep sleep and REM. Waking in the middle of deep sleep produces the groggy feeling known as sleep inertia; waking at the end of a cycle usually feels far better.",
      "This calculator counts backwards from your alarm. It adds the time you take to fall asleep, then stacks 90-minute cycles before the alarm. The result is a set of bedtimes that should land you at the end of a cycle rather than the middle.",
      "The 90-minute figure is an average. If you wake naturally after 7.5 hours, use that as your own cycle length. Wearables that track sleep stages can give you a personal average, though their stage detection is approximate.",
    ],
    how: [
      "Take your wake time and subtract 15 minutes to fall asleep.",
      "Subtract 90 minutes per cycle for four, five and six cycles.",
      "Choose the bedtime that gives you 7–9 hours and fits your evening.",
    ],
    faqs: [
      {
        q: "Is the 90-minute cycle exact?",
        a: "No. Individual cycles run 70–120 minutes and lengthen across the night. The calculator is a planning aid, not a measurement.",
      },
      {
        q: "Should I set an alarm at the end of a cycle?",
        a: "If you must use an alarm, timing it near a cycle end reduces grogginess. A regular wake time matters more than perfect cycle timing.",
      },
      {
        q: "Why do I wake up tired even with 8 hours?",
        a: "Sleep quality, alcohol, caffeine, room temperature and sleep apnoea all matter. If it persists despite good habits, ask a doctor about a sleep study.",
      },
      {
        q: "Does the calculator work for naps?",
        a: "Use our nap calculator. For naps, 20 minutes or a full 90-minute cycle are the two useful lengths.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep-training program sold by a third party. Optional; the timing above is free and works without it.",
  },
  {
    slug: "sleep-debt",
    category: "sleep-recovery",
    name: "Sleep Debt Calculator",
    tab: "Sleep debt",
    icon: "calendar-minus",
    hook: "The hours you owe — and how many nights it takes to repay them.",
    summary:
      "Add up the sleep you have missed against your target and get a realistic recovery plan.",
    keywords: ["sleep debt calculator", "how much sleep do i owe", "sleep deficit", "catch up on sleep"],
    fields: [
      { kind: "number", key: "target", label: "Sleep target", unit: "hours/night", min: 6, max: 10, step: 0.5, defaultValue: 8 },
      { kind: "number", key: "actual", label: "Average sleep last week", unit: "hours/night", min: 3, max: 12, step: 0.1, defaultValue: 6.5 },
      {
        kind: "select",
        key: "days",
        label: "Period",
        options: [
          { value: "7", label: "Last 7 days" },
          { value: "14", label: "Last 14 days" },
        ],
        defaultValue: "7",
      },
    ],
    compute: (v) => {
      const target = clamp(num(v, "target", 8), 5, 11);
      const actual = clamp(num(v, "actual", 6.5), 2, 12);
      const days = Number(str(v, "days", "7"));
      const nightly = Math.max(target - actual, 0);
      const debt = nightly * days;
      const nights = debt > 0 ? Math.ceil(debt / 1) : 0;
      return {
        primary:
          debt > 0
            ? { label: "Sleep debt", value: `${r1(debt)} h`, hint: `across ${days} nights · ${r1(nightly)} h short each night` }
            : { label: "No sleep debt", value: "0 h", hint: "You are meeting your target on average" },
        secondary: [
          { label: "Nightly gap", value: `${r1(nightly)} h` },
          { label: "Recovery nights", value: nights ? `${nights}` : "0" },
          { label: "Extra per night", value: nights ? "1–2 h" : "—" },
        ],
        rows: [
          { label: "Target", value: `${r1(target)} h a night` },
          { label: "Average actual", value: `${r1(actual)} h a night` },
          { label: "Weekly total", value: `${r1(actual * days)} h vs ${r1(target * days)} h` },
          { label: "Debt", value: `${r1(debt)} h`, note: "Not repaid in a single long lie-in" },
        ],
        band: {
          tone: debt > 10 ? "high" : debt > 5 ? "watch" : debt > 1 ? "watch" : "good",
          title: debt > 10 ? "A large accumulated debt" : debt > 5 ? "A meaningful debt" : debt > 1 ? "A small debt" : "No meaningful debt",
          detail:
            debt > 5
              ? "Chronic short sleep impairs glucose control, mood and reaction time. Add 1–2 hours a night for a week or two, and bring bedtime earlier by 30 minutes at a time rather than sleeping in at weekends."
              : "Small debts are repaid quickly. A 60–90 minute longer night for two or three nights is enough.",
        },
        note: "A weekend lie-in does not fully repay a weekday debt, and it shifts your body clock later. Earlier bedtimes are more effective than later wake-ups.",
      };
    },
    what: [
      "Sleep debt is the running difference between the sleep you need and the sleep you get. It accumulates night by night, and the effects — slower reaction time, worse mood, higher appetite — build with it.",
      "A common target is 7–9 hours for adults. If you sleep 6.5 hours on weekdays and 8 on weekends, you are still short by roughly 2.5 hours a week, and the weekend shift does not fully erase it.",
      "The recovery plan is boring on purpose: go to bed earlier rather than sleeping in later, add an hour at a time, and keep the wake time fixed. Sleeping in shifts the body clock and makes Monday harder.",
    ],
    how: [
      "Subtract your average sleep from your target to get the nightly gap.",
      "Multiply by the number of nights.",
      "Divide the debt by one extra hour per night to estimate recovery time.",
    ],
    faqs: [
      {
        q: "Can I repay sleep debt?",
        a: "Partially. Recovery sleep restores alertness and mood fairly quickly, but some metabolic effects of chronic short sleep take longer.",
      },
      {
        q: "Does a long weekend sleep fix it?",
        a: "It helps short-term but shifts your circadian rhythm. A few nights of 1–2 extra hours with a stable wake time works better.",
      },
      {
        q: "How much sleep do I need?",
        a: "Most adults do best at 7–9 hours. The right number is the one that lets you wake without an alarm and stay alert through the afternoon.",
      },
      {
        q: "Is napping good for sleep debt?",
        a: "A 20-minute nap helps alertness. Long or late naps reduce sleep pressure and make it harder to fall asleep at night.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep program sold by a third party. Optional; fixed wake times and earlier bedtimes do most of the work.",
  },
  {
    slug: "caffeine-half-life",
    category: "sleep-recovery",
    name: "Caffeine Cutoff Calculator",
    tab: "Caffeine",
    icon: "coffee",
    hook: "How much caffeine is still in your blood at bedtime — and when to stop.",
    summary:
      "Model caffeine clearance with its half-life and find the last cup time that leaves a low dose at bedtime.",
    keywords: ["caffeine half life", "caffeine cutoff calculator", "caffeine before bed", "coffee sleep"],
    fields: [
      { kind: "number", key: "dose", label: "Caffeine dose", unit: "mg", min: 10, max: 800, step: 5, defaultValue: 200, hint: "Coffee ≈ 95 mg per 240 ml; espresso ≈ 63 mg per shot" },
      { kind: "time", key: "time", label: "Time you drink it", defaultValue: "14:00" },
      {
        kind: "select",
        key: "halfLife",
        label: "Caffeine clearance",
        options: [
          { value: "3", label: "Fast — 3 h" },
          { value: "5", label: "Typical — 5 h" },
          { value: "7", label: "Slow — 7 h" },
        ],
        defaultValue: "5",
      },
      { kind: "time", key: "bed", label: "Bedtime", defaultValue: "23:00" },
    ],
    compute: (v) => {
      const dose = clamp(num(v, "dose", 200), 5, 1000);
      const drink = toMinutes(str(v, "time", "14:00")) ?? 840;
      const half = Number(str(v, "halfLife", "5"));
      const bed = toMinutes(str(v, "bed", "23:00")) ?? 1380;
      let gap = bed - drink;
      if (gap < 0) gap += 1440;
      const hours = gap / 60;
      const remaining = dose * Math.pow(0.5, hours / half);
      const hoursTo50 = half * Math.log2(dose / 50);
      const cutoff = bed - hoursTo50 * 60;
      return {
        primary: { label: "At bedtime", value: `${r0(remaining)} mg`, hint: `still in your system ${r1(hours)} h after ${clock12(drink)}` },
        secondary: [
          { label: "Last cup for 50 mg", value: clock12(cutoff) },
          { label: "Percent left", value: `${r0((remaining / dose) * 100)}%` },
          { label: "Half-life", value: `${half} h` },
        ],
        rows: [
          { label: "Dose", value: `${r0(dose)} mg` },
          { label: "Hours to bedtime", value: `${r1(hours)} h` },
          { label: "Remaining at bedtime", value: `${r0(remaining)} mg` },
          { label: "Remaining 6 h after drinking", value: `${r0(dose * Math.pow(0.5, 6 / half))} mg` },
          { label: "Cutoff for ≤ 50 mg at bed", value: clock12(cutoff) },
        ],
        band: {
          tone: remaining > 100 ? "high" : remaining > 50 ? "watch" : "good",
          title: remaining > 100 ? "A large dose is still active at bedtime" : remaining > 50 ? "Some caffeine remains at bedtime" : "Low residual caffeine",
          detail:
            remaining > 50
              ? "Even 50 mg at bedtime can lengthen the time it takes to fall asleep and reduce deep sleep. Move the last cup earlier or reduce the dose."
              : "This is unlikely to disturb sleep on its own. Sensitivity varies widely — some people notice 25 mg.",
        },
        note: "Caffeine blocks adenosine, the chemical that builds sleep pressure. It does not remove the need for sleep; it hides it.",
      };
    },
    what: [
      "Caffeine has a half-life of about five hours in a typical adult: half of the dose is cleared in five hours, half of the rest in the next five. Smokers clear it faster, pregnant women and some liver enzyme variants much more slowly.",
      "That means a 200 mg coffee at 2 pm still leaves roughly 100 mg at 7 pm and 50 mg at midnight. Even when you feel 'used to it', caffeine reduces deep sleep and total sleep time.",
      "The practical rule is to stop caffeine 8–10 hours before bed. This calculator gives a more personal cutoff based on the dose and how fast you clear it.",
    ],
    how: [
      "Count hours between the drink and bedtime.",
      "Halve the dose for every half-life that passes.",
      "Work backwards from bedtime to find when the dose falls to 50 mg.",
    ],
    faqs: [
      {
        q: "How much caffeine is in a coffee?",
        a: "About 95 mg in a 240 ml brewed coffee, 63 mg in a single espresso, 30–50 mg in black tea and 35–40 mg in a cola. Cold brew and filter coffee can be much higher.",
      },
      {
        q: "Does decaf matter?",
        a: "Decaf has 2–15 mg per cup — small but not zero. It will not usually affect sleep.",
      },
      {
        q: "Why does caffeine affect me more than my partner?",
        a: "Genetics, liver enzymes, pregnancy, oral contraceptives and smoking all change clearance. Half-life ranges from 2 to 12 hours.",
      },
      {
        q: "Can I drink coffee after dinner if I fall asleep fine?",
        a: "You may fall asleep, but sleep architecture can still change. If you wake at 3 am or feel unrested, try an earlier cutoff for two weeks.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep program sold by a third party. Optional; moving the last cup earlier costs nothing.",
  },
  {
    slug: "circadian-anchor",
    category: "sleep-recovery",
    name: "Circadian Rhythm Anchor Calculator",
    tab: "Circadian anchor",
    icon: "sun",
    hook: "Fix your wake time and the rest of the clock follows.",
    summary:
      "Build a daily schedule around one fixed wake time: morning light, caffeine cutoff, meals, wind-down and bedtime.",
    keywords: ["circadian rhythm calculator", "body clock", "morning light", "sleep schedule"],
    fields: [
      { kind: "time", key: "wake", label: "Wake-up time", defaultValue: "06:30" },
      {
        kind: "select",
        key: "chronotype",
        label: "Natural tendency",
        options: [
          { value: "early", label: "Early bird" },
          { value: "middle", label: "Neither" },
          { value: "late", label: "Night owl" },
        ],
        defaultValue: "middle",
      },
    ],
    compute: (v) => {
      const wake = toMinutes(str(v, "wake", "06:30")) ?? 390;
      const type = str(v, "chronotype", "middle");
      const offset = type === "early" ? -45 : type === "late" ? 60 : 0;
      const bed = wake + 16 * 60 + offset;
      const light = wake + 30;
      const caffeine = bed - 9 * 60;
      const lastMeal = bed - 3 * 60;
      const windDown = bed - 60;
      const latestNap = bed - 7 * 60;
      return {
        primary: { label: "Target bedtime", value: clock12(bed), hint: `16 hours after waking, adjusted for a ${type === "late" ? "night-owl" : type === "early" ? "early-bird" : "neutral"} tendency` },
        secondary: [
          { label: "Morning light", value: `${clock12(light)}` },
          { label: "Caffeine cutoff", value: `${clock12(caffeine)}` },
          { label: "Wind-down", value: `${clock12(windDown)}` },
        ],
        rows: [
          { label: "Wake", value: clock12(wake), note: "Same time every day, including weekends" },
          { label: "Outdoor light", value: `${clock12(light)}`, note: "10–20 minutes, no sunglasses" },
          { label: "Last caffeine", value: clock12(caffeine) },
          { label: "Last full meal", value: clock12(lastMeal) },
          { label: "Screens down", value: clock12(windDown) },
          { label: "Latest nap ends", value: clock12(latestNap) },
        ],
        band: {
          tone: "good",
          title: "One anchor, five downstream times",
          detail:
            "Morning light is the strongest signal for the body clock. Getting 10–20 minutes of outdoor light within an hour of waking moves bedtime earlier more reliably than going to bed earlier on purpose.",
        },
        note: "Night owls often need two to three weeks of a fixed wake time before bedtime shifts. Weekend lie-ins undo much of the progress.",
      };
    },
    what: [
      "The circadian rhythm is an internal clock that times hormones, body temperature and alertness across roughly 24 hours. It is set mainly by light exposure, especially in the morning, and by the consistency of sleep and meal times.",
      "Anchoring the wake time is the most effective lever. When you wake at the same time every day and get bright light early, melatonin production shifts earlier and sleepiness arrives at a predictable hour.",
      "The schedule here works backwards from waking: light within the first hour, caffeine in the window before it can interfere with sleep, a last meal three hours before bed, and a screen-free wind-down.",
    ],
    how: [
      "Set a fixed wake time, including at weekends.",
      "Add 16 hours of wakefulness for bedtime, adjusted ±45–60 minutes by chronotype.",
      "Place light, caffeine cutoff, meals and wind-down relative to that bedtime.",
    ],
    faqs: [
      {
        q: "What if I cannot get outside in the morning?",
        a: "Use a bright light box at 10,000 lux for 20–30 minutes, or sit near a large window. Outdoor light is stronger even on a cloudy day.",
      },
      {
        q: "Does weekend sleeping in break the rhythm?",
        a: "Yes. More than an hour of extra sleep shifts the clock later, producing the Monday-morning grogginess known as social jet lag.",
      },
      {
        q: "How long does it take to shift?",
        a: "About one day per hour of shift, sometimes longer. Consistency matters more than intensity.",
      },
      {
        q: "Should I eat right after waking?",
        a: "Meals are a secondary clock signal. Keeping them at regular times helps; intermittent fasting can work as long as the window is consistent.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep-training program sold by a third party. Optional; light and consistency are the core of it.",
  },
  {
    slug: "nap-optimizer",
    category: "sleep-recovery",
    name: "Nap Duration Optimizer",
    tab: "Naps",
    icon: "bed",
    hook: "Twenty minutes or ninety — anything in between is a mistake.",
    summary:
      "Choose a nap length and start time that fits your bedtime, with the grogginess risk of each option.",
    keywords: ["nap calculator", "how long should i nap", "power nap", "nap duration"],
    fields: [
      { kind: "time", key: "now", label: "Time you can nap", defaultValue: "14:00" },
      { kind: "time", key: "bed", label: "Bedtime tonight", defaultValue: "23:00" },
      {
        kind: "select",
        key: "sleep",
        label: "Sleep last night",
        options: [
          { value: "good", label: "Enough — 7–9 hours" },
          { value: "short", label: "Short — 5–6 hours" },
          { value: "veryShort", label: "Very short — under 5 hours" },
        ],
        defaultValue: "short",
      },
    ],
    compute: (v) => {
      const now = toMinutes(str(v, "now", "14:00")) ?? 840;
      const bed = toMinutes(str(v, "bed", "23:00")) ?? 1380;
      let toBed = bed - now;
      if (toBed < 0) toBed += 1440;
      const sleep = str(v, "sleep", "short");
      const tooLate = toBed < 6 * 60;
      const length = sleep === "veryShort" ? 90 : sleep === "short" ? 20 : 20;
      const end = now + length;
      const caffeine = end + 15;
      return {
        primary: {
          label: tooLate ? "Skip the nap" : `${length}-minute nap`,
          value: tooLate ? "≤ 6 h to bed" : clock12(end),
          hint: tooLate ? "Napping now would eat into tonight's sleep pressure" : `wake by ${clock12(end)}, ${r1(toBed / 60)} h before bedtime`,
        },
        secondary: [
          { label: "Start", value: clock12(now) },
          { label: "Set alarm for", value: clock12(end) },
          { label: "Coffee after", value: clock12(caffeine) },
        ],
        rows: [
          { label: "Power nap", value: "10–20 min", note: "Light sleep only, low grogginess" },
          { label: "Full cycle", value: "90 min", note: "Completes deep and REM; allow 15 min to settle" },
          { label: "Awkward zone", value: "30–60 min", note: "Wakes you mid-cycle, worst inertia" },
          { label: "Time to bedtime", value: `${r1(toBed / 60)} h` },
        ],
        band: {
          tone: tooLate ? "high" : length === 20 ? "good" : "watch",
          title: tooLate ? "Too close to bedtime" : length === 20 ? "A power nap" : "A full-cycle nap",
          detail: tooLate
            ? "A late nap removes sleep pressure and makes it harder to fall asleep at your usual time. If you are exhausted, a 10-minute eyes-closed rest is the safer choice."
            : length === 20
              ? "Twenty minutes keeps you in light sleep: alertness improves without grogginess. Set an alarm — 30 minutes becomes 45 and you wake in deep sleep."
              : "Ninety minutes completes a full cycle. Use it for a short night, not as a daily habit if it delays bedtime.",
        },
        note: "Most people feel a temporary dip 15–30 minutes after a short nap. Coffee right before a 20-minute nap — a 'coffee nap' — can offset it.",
      };
    },
    what: [
      "Naps work or backfire depending on length and timing. Ten to twenty minutes improves alertness without entering deep sleep. Ninety minutes completes a full cycle. Anywhere in between often means waking from deep sleep with heavy grogginess.",
      "Timing matters as much as length. Early afternoon, when the circadian alerting signal dips, is the easiest time to fall asleep. Naps within six hours of bedtime reduce sleep pressure and can push bedtime later.",
      "If sleep is chronically short, a 20-minute nap is a tool, not a fix. The longer answer is an earlier bedtime and a consistent wake time.",
    ],
    how: [
      "Check how many hours remain before bedtime.",
      "Choose 20 minutes for alertness or 90 for a full cycle.",
      "Set an alarm and avoid the 30–60 minute range.",
    ],
    faqs: [
      {
        q: "Why do I feel worse after napping?",
        a: "You probably woke from deep sleep. Sleep inertia usually clears in 15–30 minutes; a shorter nap avoids it.",
      },
      {
        q: "Is a 30-minute nap bad?",
        a: "It is not dangerous, just less efficient. If you wake groggy, set the alarm for 20 minutes instead.",
      },
      {
        q: "Can napping replace lost sleep?",
        a: "It restores alertness but not all the metabolic and memory benefits of a full night. Use it as a bridge.",
      },
      {
        q: "When is the best time to nap?",
        a: "Between about 1 pm and 3 pm for most people, or roughly seven hours after waking.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep program sold by a third party. Optional; nap length is arithmetic, not a purchase.",
  },
  {
    slug: "hrv-readiness",
    category: "sleep-recovery",
    name: "HRV Readiness Score",
    tab: "Readiness",
    icon: "heart-pulse",
    hook: "One number for whether to train hard or take it easy today.",
    summary:
      "Combine HRV, resting heart rate and sleep into a 0–100 readiness score compared with your own baseline.",
    keywords: ["hrv readiness", "readiness score calculator", "hrv vs baseline", "should i train today"],
    fields: [
      { kind: "number", key: "hrv", label: "HRV this morning", unit: "ms", min: 5, max: 200, step: 1, defaultValue: 55 },
      { kind: "number", key: "hrvBase", label: "Your 30-day HRV average", unit: "ms", min: 5, max: 200, step: 1, defaultValue: 60 },
      { kind: "number", key: "rhr", label: "Resting heart rate", unit: "bpm", min: 30, max: 120, step: 1, defaultValue: 58 },
      { kind: "number", key: "rhrBase", label: "Your usual resting heart rate", unit: "bpm", min: 30, max: 120, step: 1, defaultValue: 54 },
      { kind: "number", key: "sleep", label: "Sleep last night", unit: "hours", min: 0, max: 14, step: 0.1, defaultValue: 6.5 },
    ],
    compute: (v) => {
      const hrv = num(v, "hrv", 55);
      const hrvBase = Math.max(num(v, "hrvBase", 60), 1);
      const rhr = num(v, "rhr", 58);
      const rhrBase = Math.max(num(v, "rhrBase", 54), 1);
      const sleep = clamp(num(v, "sleep", 6.5), 0, 14);
      const hrvScore = clamp((hrv / hrvBase - 1) * 120, -30, 30);
      const rhrScore = clamp((1 - rhr / rhrBase) * 120, -25, 20);
      const sleepScore = clamp((sleep - 7.5) * 9, -25, 12);
      const score = clamp(Math.round(65 + hrvScore + rhrScore + sleepScore), 0, 100);
      const band =
        score >= 80
          ? { label: "Primed", tone: "good" as const, detail: "Green light for a hard session. Push intensity or volume if the plan calls for it." }
          : score >= 60
            ? { label: "Normal", tone: "good" as const, detail: "Train as planned. This is your baseline day — no need to chase a hero session." }
            : score >= 40
              ? { label: "Compromised", tone: "watch" as const, detail: "Keep the session easy: zone 2, technique work, or a walk. Skip maximal lifts." }
              : { label: "Take it easy", tone: "high" as const, detail: "Rest or move gently. A high resting heart rate with low HRV often precedes illness." };
      return {
        primary: { label: "Readiness", value: `${score}`, hint: `out of 100 · ${band.label}` },
        secondary: [
          { label: "HRV vs baseline", value: `${hrv >= hrvBase ? "+" : ""}${r0((hrv / hrvBase - 1) * 100)}%` },
          { label: "RHR vs baseline", value: `${rhr >= rhrBase ? "+" : ""}${r0(rhr - rhrBase)} bpm` },
          { label: "Sleep", value: `${r1(sleep)} h` },
        ],
        bars: [
          { label: "HRV", value: `${hrv} ms`, ratio: clamp(hrv / hrvBase / 1.5, 0, 1) },
          { label: "Resting HR", value: `${rhr} bpm`, ratio: clamp(rhr / 100, 0, 1) },
          { label: "Sleep", value: `${r1(sleep)} h`, ratio: clamp(sleep / 9, 0, 1) },
        ],
        rows: [
          { label: "HRV contribution", value: `${hrvScore > 0 ? "+" : ""}${r0(hrvScore)}` },
          { label: "Resting HR contribution", value: `${rhrScore > 0 ? "+" : ""}${r0(rhrScore)}` },
          { label: "Sleep contribution", value: `${sleepScore > 0 ? "+" : ""}${r0(sleepScore)}` },
          { label: "Score", value: `${score}/100` },
        ],
        band: { tone: band.tone, title: band.label, detail: band.detail },
        note: "Compare morning readings taken under the same conditions. A single low day means little; three days of low HRV with a raised resting heart rate is worth acting on.",
      };
    },
    what: [
      "Heart rate variability is the variation between beats. Higher HRV generally means the parasympathetic nervous system is dominant and the body is recovered; lower means stress, poor sleep or illness.",
      "Absolute HRV varies enormously between people — 30 ms can be normal for one person and low for another. That is why this score compares today with your own 30-day average rather than with a population chart.",
      "Resting heart rate adds context. A rise of 5–7 bpm above your usual, combined with low HRV, usually means train easy. The score is a guide for the day, not a diagnosis.",
    ],
    how: [
      "Compare today's HRV and resting heart rate with your own baseline.",
      "Add a sleep adjustment around a 7.5-hour reference.",
      "Combine into a 0–100 score with 65 as neutral.",
    ],
    faqs: [
      {
        q: "How accurate are wearable HRV readings?",
        a: "Chest straps are most accurate; optical wrist sensors are decent at rest. Take the reading at the same time each morning.",
      },
      {
        q: "Should I skip training when readiness is low?",
        a: "Rarely skip entirely. Reduce intensity and volume, and keep the habit. Repeated low scores over several days are the real signal.",
      },
      {
        q: "What raises HRV?",
        a: "Sleep, aerobic fitness, slow breathing, less alcohol and managing stress. It is a marker, not a target to chase directly.",
      },
      {
        q: "Why is my HRV lower than my friend's?",
        a: "Age, genetics, fitness and device all matter. Only your own trend is meaningful.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep program sold by a third party. Optional; HRV improves most from sleep and aerobic training.",
  },
  {
    slug: "screen-curfew",
    category: "sleep-recovery",
    name: "Screen Curfew Calculator",
    tab: "Screen curfew",
    icon: "smartphone",
    hook: "The last hour before bed is doing more damage than you think.",
    summary:
      "Set a screen curfew and wind-down schedule from your bedtime, with the evidence on blue light and arousal.",
    keywords: ["screen curfew", "blue light before bed", "screen time sleep", "wind down routine"],
    fields: [
      { kind: "time", key: "bed", label: "Bedtime", defaultValue: "23:00" },
      {
        kind: "select",
        key: "curfew",
        label: "Curfew length",
        options: [
          { value: "30", label: "30 minutes" },
          { value: "60", label: "60 minutes — recommended" },
          { value: "90", label: "90 minutes" },
        ],
        defaultValue: "60",
      },
    ],
    compute: (v) => {
      const bed = toMinutes(str(v, "bed", "23:00")) ?? 1380;
      const curfew = Number(str(v, "curfew", "60"));
      const off = bed - curfew;
      const bath = bed - 90;
      const dim = bed - 120;
      return {
        primary: { label: "Screens off", value: clock12(off), hint: `${curfew} minutes before ${clock12(bed)}` },
        secondary: [
          { label: "Dim lights", value: clock12(dim) },
          { label: "Warm shower", value: clock12(bath) },
          { label: "Lights out", value: clock12(bed) },
        ],
        rows: [
          { label: "Dim the room", value: clock12(dim), note: "Warm, low light; overhead lights off" },
          { label: "Screens off", value: clock12(off), note: "Phone charging outside the bedroom" },
          { label: "Wind-down", value: `${curfew} min`, note: "Shower, reading, stretching, breathing" },
          { label: "Bed", value: clock12(bed) },
        ],
        band: {
          tone: "good",
          title: "A predictable wind-down is the point",
          detail:
            "Bright light delays melatonin, but the bigger effect of late screens is mental arousal — news, messages and video keep the brain alert. A curfew works because it removes both.",
        },
        note: "If you must use a screen, lower brightness, use night mode and keep content boring. A paper book is easier to stop.",
      };
    },
    what: [
      "Screens affect sleep in two ways: light and arousal. Bright blue-rich light in the evening suppresses melatonin and shifts the body clock later. Stimulating content — news, arguments, short videos — raises alertness right when it should fall.",
      "The evidence on blue-light glasses is mixed, but the evidence on late, engaging screen use is consistent: later bedtimes, longer time to fall asleep and less sleep overall.",
      "A curfew is a behavioural fix rather than an optical one. Sixty minutes is a reasonable start: dim the room, stop feeds, charge the phone away from the bed and do something calm.",
    ],
    how: [
      "Take your bedtime minus 60 minutes for the curfew.",
      "Dim lights two hours before bed and take a warm shower 90 minutes before.",
      "Keep the phone out of reach so the alarm does not put it back in your hand.",
    ],
    faqs: [
      {
        q: "Do blue-light glasses work?",
        a: "They reduce melatonin suppression in laboratory studies, but real-world effects on sleep are small. Behaviour around screens matters more.",
      },
      {
        q: "Is reading on a Kindle bad?",
        a: "Front-lit e-readers at low brightness are much closer to paper than a phone. Avoid backlit tablets if you are sensitive.",
      },
      {
        q: "What if I need my phone as an alarm?",
        a: "Use a cheap alarm clock, or put the phone on airplane mode across the room. The friction is the feature.",
      },
      {
        q: "Does night mode help?",
        a: "Slightly. It removes some blue light but does not address brightness or mental arousal.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep program sold by a third party. Optional; a phone charger outside the bedroom is free.",
  },
  {
    slug: "jet-lag",
    category: "sleep-recovery",
    name: "Jet Lag Adjustment Calculator",
    tab: "Jet lag",
    icon: "plane",
    hook: "East or west changes the plan — and the number of days you need.",
    summary:
      "Estimate how long your body clock needs to adjust to a new time zone, with a light and sleep plan for each direction.",
    keywords: ["jet lag calculator", "jet lag recovery", "time zone adjustment", "light exposure jet lag"],
    fields: [
      { kind: "number", key: "zones", label: "Time zones crossed", unit: "hours", min: 1, max: 12, step: 1, defaultValue: 6 },
      {
        kind: "select",
        key: "direction",
        label: "Direction",
        options: [
          { value: "east", label: "East — clock moves forward" },
          { value: "west", label: "West — clock moves back" },
        ],
        defaultValue: "east",
      },
      { kind: "time", key: "bed", label: "Target bedtime at destination", defaultValue: "22:30" },
    ],
    compute: (v) => {
      const zones = clamp(num(v, "zones", 6), 1, 12);
      const east = str(v, "direction", "east") === "east";
      const rate = east ? 1 : 1.5;
      const days = Math.ceil(zones / rate);
      const bed = toMinutes(str(v, "bed", "22:30")) ?? 1350;
      const light = east ? bed + 8 * 60 : bed + 9 * 60;
      return {
        primary: { label: "Adjustment time", value: `${days} days`, hint: `${zones} zones ${east ? "east" : "west"} · body clock shifts about ${rate} h a day` },
        secondary: [
          { label: "Light exposure", value: clock12(light) },
          { label: "Bedtime", value: clock12(bed) },
          { label: "Daily shift", value: `${r1(rate)} h` },
        ],
        rows: [
          { label: "Direction", value: east ? "East (phase advance)" : "West (phase delay)" },
          { label: "Zones crossed", value: `${zones} h` },
          { label: "Light window", value: east ? "Morning light, avoid evening light" : "Evening light, avoid early morning light" },
          { label: "Melatonin", value: east ? "Take at destination bedtime" : "Not usually needed" },
          { label: "Recovery", value: `${days} days to feel normal` },
        ],
        band: {
          tone: days > 7 ? "watch" : "good",
          title: days > 7 ? "More than a week to adjust" : "Within a normal adjustment window",
          detail: east
            ? "Travelling east shortens the day and is harder: the body clock shifts about one hour a day. Morning light at the destination and avoiding late screens help."
            : "Travelling west lengthens the day and is easier: the clock shifts about 1.5 hours a day. Seek evening light and avoid bright mornings for the first few days.",
        },
        note: "Children, older adults and shift workers adjust differently. If you take medication on a schedule, ask a pharmacist how to shift the timing.",
      };
    },
    what: [
      "Jet lag is a mismatch between your body clock and local time. It produces fatigue, poor sleep, digestive discomfort and slower thinking until the clock shifts.",
      "The direction matters. Travelling east advances the clock and is harder — most people manage about one hour a day. Travelling west delays the clock and is easier, around 1.5 hours a day.",
      "Light is the main tool. Eastbound, get bright light in the morning and avoid it in the evening. Westbound, do the opposite. Melatonin at the destination bedtime can help eastbound trips.",
    ],
    how: [
      "Count the time zones crossed.",
      "Divide by the daily shift rate — about 1 hour east, 1.5 hours west.",
      "Place light exposure and bedtime relative to the destination schedule.",
    ],
    faqs: [
      {
        q: "Does melatonin help?",
        a: "A low dose (0.5–3 mg) taken at the destination bedtime can shorten jet lag, especially travelling east. It is not a sleeping pill.",
      },
      {
        q: "Should I sleep on the plane?",
        a: "Depends on the arrival time. If you land in the morning, try to sleep on the flight; if you land at night, stay awake and sleep on local time.",
      },
      {
        q: "Why is east worse?",
        a: "The human clock naturally runs slightly longer than 24 hours, so delaying (west) is easier than advancing (east).",
      },
      {
        q: "Can I pre-adjust before flying?",
        a: "Yes. Shifting bedtime 30–60 minutes earlier for three nights before an eastbound trip reduces the lag.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep program sold by a third party. Optional; light timing does the real work.",
  },
  {
    slug: "melatonin-timing",
    category: "sleep-recovery",
    name: "Melatonin Timing Guide",
    tab: "Melatonin",
    icon: "pill",
    hook: "Melatonin is a timing signal, not a sleeping pill.",
    summary:
      "Find when to take melatonin for phase advance or easier sleep onset, with dose and safety notes.",
    keywords: ["melatonin dosage timing", "when to take melatonin", "melatonin for sleep", "phase advance"],
    fields: [
      { kind: "time", key: "bed", label: "Target bedtime", defaultValue: "23:00" },
      {
        kind: "select",
        key: "goal",
        label: "Goal",
        options: [
          { value: "onset", label: "Fall asleep more easily tonight" },
          { value: "earlier", label: "Shift bedtime earlier over several nights" },
          { value: "travel", label: "Adjust after eastward travel" },
        ],
        defaultValue: "onset",
      },
      {
        kind: "select",
        key: "dose",
        label: "Dose",
        options: [
          { value: "0.5", label: "0.5 mg — low" },
          { value: "1", label: "1 mg" },
          { value: "3", label: "3 mg" },
          { value: "5", label: "5 mg — high" },
        ],
        defaultValue: "1",
      },
    ],
    compute: (v) => {
      const bed = toMinutes(str(v, "bed", "23:00")) ?? 1380;
      const goal = str(v, "goal", "onset");
      const dose = Number(str(v, "dose", "1"));
      const hoursBefore = goal === "onset" ? 1 : goal === "earlier" ? 4 : 5;
      const take = bed - hoursBefore * 60;
      return {
        primary: { label: "Take at", value: clock12(take), hint: `${hoursBefore} hours before ${clock12(bed)} · ${dose} mg` },
        secondary: [
          { label: "Bedtime", value: clock12(bed) },
          { label: "Dose", value: `${dose} mg` },
          { label: "Duration", value: goal === "onset" ? "1–3 nights" : "3–7 nights" },
        ],
        rows: [
          { label: "Purpose", value: goal === "onset" ? "Sleep onset" : goal === "earlier" ? "Phase advance" : "Jet lag recovery" },
          { label: "Time", value: clock12(take) },
          { label: "Dose", value: `${dose} mg`, note: dose > 3 ? "Higher doses are not more effective and can cause grogginess" : "Low doses work as well as high ones" },
          { label: "Light", value: "Dim lights after taking it", note: "Bright light cancels the signal" },
          { label: "Stop", value: goal === "onset" ? "After a few nights" : "Once the new bedtime holds" },
        ],
        band: {
          tone: "good",
          title: "Timing carries more of the effect than dose",
          detail:
            "Melatonin tells the brain it is night. Taken at the right hour, it advances sleep; taken at the wrong hour, it shifts the clock the wrong way. Low doses (0.5–3 mg) are as effective as high ones for most people.",
        },
        note: "Melatonin is a supplement, not a regulated drug in most countries. It can interact with blood thinners, epilepsy medication and immunosuppressants — check with a pharmacist.",
      };
    },
    what: [
      "Melatonin is a hormone the pineal gland releases in the evening when light fades. It signals night to the rest of the body; it does not sedate you.",
      "Because it works as a timing signal, the hour you take it matters more than the amount. For difficulty falling asleep, 0.5–3 mg about an hour before bed is the usual approach. For shifting the clock earlier, a low dose four to five hours before the target bedtime is more effective.",
      "It is not a treatment for insomnia on its own. Cognitive behavioural therapy for insomnia remains the first-line treatment. Melatonin helps most with jet lag, shift work and delayed sleep phase.",
    ],
    how: [
      "Choose the goal: sleep onset, earlier bedtime, or travel.",
      "Count backwards from the target bedtime — one hour for onset, four to five hours for phase advance.",
      "Take a low dose and dim the lights afterwards.",
    ],
    faqs: [
      {
        q: "What dose should I take?",
        a: "0.5–3 mg. Higher doses do not work better for sleep and can leave you groggy. Some products contain 5–10 mg, far above the studied range.",
      },
      {
        q: "Is melatonin safe long term?",
        a: "Short-term use appears safe for most adults. Long-term data are limited, and it is not recommended during pregnancy without medical advice.",
      },
      {
        q: "Why did it not work for me?",
        a: "Timing, light exposure or the cause of the insomnia. If bright light or a late screen follows the dose, the signal is cancelled.",
      },
      {
        q: "Can children take it?",
        a: "Only under medical supervision. Doses and safety differ, and behavioural approaches come first.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep-training program sold by a third party. It is not melatonin and does not replace medical advice.",
  },
  {
    slug: "deep-sleep-target",
    category: "sleep-recovery",
    name: "Deep Sleep Target Calculator",
    tab: "Deep sleep",
    icon: "waves",
    hook: "How much slow-wave sleep you need — and why it falls with age.",
    summary:
      "Estimate a deep-sleep target from age and total sleep, and see what a normal share looks like across life stages.",
    keywords: ["deep sleep calculator", "slow wave sleep", "how much deep sleep", "sleep stages"],
    fields: [
      age(35),
      { kind: "number", key: "sleep", label: "Total sleep", unit: "hours/night", min: 4, max: 11, step: 0.1, defaultValue: 7.5 },
      { kind: "number", key: "deep", label: "Deep sleep from your tracker (optional)", unit: "minutes", min: 0, max: 300, step: 1, defaultValue: 0, hint: "Leave at 0 if you do not have a reading" },
    ],
    compute: (v) => {
      const years = clamp(num(v, "age", 35), 18, 100);
      const sleep = clamp(num(v, "sleep", 7.5), 3, 12);
      const pct =
        years < 25 ? 0.2 : years < 35 ? 0.17 : years < 45 ? 0.15 : years < 55 ? 0.13 : years < 65 ? 0.11 : years < 75 ? 0.09 : 0.07;
      const target = sleep * 60 * pct;
      const low = sleep * 60 * (pct - 0.04);
      const high = sleep * 60 * (pct + 0.04);
      const deep = clamp(num(v, "deep", 0), 0, 600);
      return {
        primary: { label: "Deep sleep target", value: `${r0(low)}–${r0(high)} min`, hint: `about ${r0(pct * 100)}% of ${r1(sleep)} h · midpoint ${r0(target)} min` },
        secondary: [
          { label: "Share of sleep", value: `${r0(pct * 100)}%` },
          { label: "Midpoint", value: `${r0(target)} min` },
          ...(deep > 0 ? [{ label: "Your reading", value: `${r0(deep)} min` }] : []),
        ],
        rows: [
          { label: "Age 18–25", value: "18–22%", note: "Highest slow-wave share" },
          { label: "Age 26–45", value: "13–18%" },
          { label: "Age 46–65", value: "9–14%" },
          { label: "Age 65+", value: "5–10%" },
          ...(deep > 0
            ? [{ label: "Your tracker", value: `${r0(deep)} min (${r0((deep / (sleep * 60)) * 100)}%)`, note: deep < low ? "Below the typical band" : deep > high ? "Above the typical band" : "Inside the typical band" }]
            : []),
        ],
        band: {
          tone: deep > 0 && deep < low ? "watch" : "good",
          title: deep > 0 && deep < low ? "Below the typical deep-sleep band" : "A normal deep-sleep expectation",
          detail:
            "Slow-wave sleep falls steadily with age — from about 20% in early adulthood to under 10% after 65. It is not a number to maximise: consistency, avoiding alcohol and treating sleep apnoea matter more than any tracker target.",
        },
        note: "Wearable sleep-stage estimates are approximate. A single low night is meaningless; a month of low readings alongside daytime fatigue is worth a doctor's visit.",
      };
    },
    what: [
      "Deep sleep, or slow-wave sleep, is the stage with the slowest brain waves. It is when growth hormone peaks, tissue repair happens and memories are consolidated. It dominates the first half of the night.",
      "The share of deep sleep falls with age: roughly 20% in your twenties, 13–15% in midlife, and under 10% after 65. A tracker reading that looks low against a generic target may be normal for your age.",
      "Chasing deep sleep with gadgets tends to backfire. Alcohol, late heavy meals, a warm room and irregular bedtimes all reduce it; consistent sleep, daytime exercise and a cool dark room improve it.",
    ],
    how: [
      "Estimate the typical deep-sleep share for your age.",
      "Multiply by total sleep time in minutes.",
      "Compare a tracker reading only against that age band, not against a friend's.",
    ],
    faqs: [
      {
        q: "How much deep sleep is normal?",
        a: "About 13–23% of total sleep for young adults, falling to 5–10% after 65. For 8 hours, that is roughly 60–110 minutes when young.",
      },
      {
        q: "Can I increase deep sleep?",
        a: "Modestly. Regular aerobic exercise, avoiding alcohol, keeping the room cool and treating sleep apnoea are the reliable levers.",
      },
      {
        q: "Is more deep sleep better?",
        a: "Not necessarily. Sleep need is about total duration and quality. Extreme tracker numbers do not predict better health.",
      },
      {
        q: "Why does my tracker disagree with my partner's?",
        a: "Different algorithms and sensors. Stage estimates are approximations; trends within one device are more useful than comparisons across devices.",
      },
    ],
    offer: "sleep-hacking",
    offerLine: "A sleep program sold by a third party. Optional; deep sleep reacts most to consistency and alcohol.",
  },
];
