import type { BlogPost } from "./types";

/**
 * 2026-12-20 — 77th pre-draft batch (not registered in index.ts yet).
 * General information and arithmetic on the assumptions in the text — not a diagnosis or medical advice.
 */

export const zone2HeartRateKarvonen: BlogPost = {
  "slug": "zone-2-heart-rate-karvonen-talk-test",
  "title": "Zone 2 is a heart-rate range and a talk test — the Karvonen arithmetic",
  "description": "Zone 2 starts at about 60 to 70 percent of heart-rate reserve. Here is the Karvonen formula, a worked range, and the talk test that overrides a watch number.",
  "lede": "A smartwatch draws a zone 2 band and calls it science. The band comes from a formula; the talk test is what tells you whether the formula fits your body today.",
  "verdict": [
    "Karvonen: target heart rate = (maximum heart rate minus resting heart rate) times the zone percentage, plus resting heart rate. Zone 2 is commonly 60 to 70 percent of that reserve.",
    "For a 45-year-old with a resting rate of 60, Tanaka maximum (208 minus 0.7 times age) gives 176.5, a reserve of 116.5 and a zone 2 band of about 130 to 142 beats a minute.",
    "The talk test overrides the watch: full sentences and just-audible breathing mean zone 2; singing means go harder; only a few words means you are above it."
  ],
  "category": "Calories",
  "published": "2026-12-20",
  "updated": "2026-12-20",
  "readingMinutes": 9,
  "keywords": [
    "zone 2 heart rate",
    "karvonen formula",
    "heart rate reserve",
    "zone 2 talk test",
    "target heart rate calculator"
  ],
  "body": [
    {
      "kind": "p",
      "text": "Two 45-year-olds run side by side on the same path. One watch shows zone 2 at 128 to 139 beats a minute, the other at 134 to 147. Neither watch is broken. They use different resting heart rates, different maximum estimates or different zone definitions — and that is before considering that one of the two has been sleeping badly all week."
    },
    {
      "kind": "p",
      "text": "The short version: zone 2 is usually defined as 60 to 70 percent of heart-rate reserve, the Karvonen method. Reserve is maximum minus resting heart rate, so the same age can have a different band on different days. Use the formula to get a starting range, then let the talk test confirm it within the first five minutes of the session."
    },
    {
      "kind": "h2",
      "text": "Heart-rate reserve: the number behind the zones"
    },
    {
      "kind": "p",
      "text": "Resting heart rate is the pulse measured after waking, before coffee, averaged over two or three mornings. Maximum heart rate is the fastest the heart beats during all-out effort. Their difference is the heart-rate reserve: the range the heart can actually use. Karvonen's formula sits the target inside that range: (maximum minus resting) times the zone percentage, plus resting."
    },
    {
      "kind": "p",
      "text": "Using reserve rather than the percent-of-maximum method matters. A 45-year-old with a resting pulse of 48 has a reserve of about 128 beats; the same person with a resting pulse of 70 has a reserve of 106. Percent of maximum would give both the same zones; reserve gives them different zones, which matches what their hearts are doing."
    },
    {
      "kind": "h2",
      "text": "Estimating the maximum without a lab"
    },
    {
      "kind": "p",
      "text": "The simplest estimate is 220 minus age, but it has a standard deviation of roughly 10 to 12 beats, so it can miss by a whole zone. The Tanaka formula, 208 minus 0.7 times age, is slightly more accurate on average across adults. Neither is a measurement. A measured maximum from a supervised field test is the only individual number, and it is not for everyone — anyone with heart symptoms or a cardiac history should get a clinician's clearance first."
    },
    {
      "kind": "table",
      "caption": "Zone 2 by age and resting heart rate — Tanaka maximum, 60 to 70 percent of heart-rate reserve",
      "head": [
        "Age",
        "Estimated maximum (208 − 0.7 × age)",
        "Resting 50",
        "Resting 60",
        "Resting 70"
      ],
      "rows": [
        [
          "30",
          "187.0",
          "132–146",
          "136–149",
          "140–152"
        ],
        [
          "40",
          "180.0",
          "128–141",
          "132–144",
          "136–147"
        ],
        [
          "45",
          "176.5",
          "126–139",
          "130–142",
          "134–145"
        ],
        [
          "50",
          "173.0",
          "124–136",
          "128–139",
          "132–142"
        ],
        [
          "60",
          "166.0",
          "120–131",
          "124–134",
          "128–137"
        ]
      ],
      "note": "Beat ranges are rounded to the nearest beat. Zone definitions differ: some coaches use 55 to 75 percent of reserve. The table is a starting range, not a measurement."
    },
    {
      "kind": "h2",
      "text": "Putting the formula to work"
    },
    {
      "kind": "p",
      "text": "Take a 45-year-old with a resting pulse of 60. Tanaka gives a maximum of 208 minus 31.5, which is 176.5. Subtracting the resting rate gives a reserve of 116.5. Sixty percent of the reserve is 69.9; adding the resting 60 gives 129.9. Seventy percent is 81.6; plus 60 gives 141.6. The zone 2 band is about 130 to 142 beats a minute. The older 220-minus-age estimate gives 175, a reserve of 115 and a band of 129 to 141 — almost the same."
    },
    {
      "kind": "p",
      "text": "Two details change the range more than the choice of formula. Resting heart rate moves with sleep, heat, dehydration, alcohol and illness, so a band calculated on a rested morning is not the band on a bad day. And a watch uses its own resting estimate, which is often measured while the wearer is awake. Enter a real morning pulse into the calculator instead of trusting the default."
    },
    {
      "kind": "calc",
      "slug": "heart-rate-zones",
      "label": "Calculate your five zones from age and resting heart rate",
      "note": "Use an averaged, rested morning pulse for the resting rate."
    },
    {
      "kind": "h2",
      "text": "The talk test that overrides the number"
    },
    {
      "kind": "p",
      "text": "Zone 2 is a moderate-effort state. In practice that means a person can speak in full sentences and can just hear their own breathing. It is the old, reliable test that does not need a battery. Use the watch range as a candidate, then check the talk test at the five-minute mark, when heart rate has caught up to the effort."
    },
    {
      "kind": "ul",
      "items": [
        "Can sing or hold a long conversation with no effort: below zone 2, add pace or incline.",
        "Speaks in full sentences, breathing audible but controlled: zone 2, hold this effort.",
        "Sentences take effort, only short phrases comfortable: top of zone 2 or low zone 3.",
        "Only a few words at a time: above zone 2, slow down.",
        "Rate of perceived exertion (Borg CR10) of 3 to 4 out of 10 is the same moderate zone."
      ]
    },
    {
      "kind": "h2",
      "text": "How much zone 2 a week"
    },
    {
      "kind": "p",
      "text": "The Physical Activity Guidelines for Americans and the World Health Organization recommend 150 to 300 minutes a week of moderate-intensity activity, or 75 to 150 minutes of vigorous activity. Zone 2 minutes count toward the moderate total. Thirty minutes on five days is 150, and it can be broken into ten-minute pieces without losing the benefit. Two strength sessions a week belong on the calendar with it."
    },
    {
      "kind": "p",
      "text": "The most common mistake is calling a hard run zone 2. Most people who believe they train in zone 2 are actually in zone 3, breathing too heavily to hold a conversation. Moving down to a pace that passes the talk test often feels too easy at first and is the point: the pace that feels easy is the one that can be repeated five days a week."
    },
    {
      "kind": "p",
      "text": "A second mistake is trusting 220 minus age to the decimal. The estimate describes an average person, not this person. A third is ignoring medication: beta blockers lower both resting and exercise heart rate, and pacemakers and some heart conditions make the age formula unreliable. In those cases, ask a clinician for a target range or use the talk test and perceived exertion as the guide."
    },
    {
      "kind": "callout",
      "label": "Not medical advice",
      "text": "Stop exercising and seek medical attention for chest pain, severe breathlessness, dizziness or a racing irregular pulse. If you take heart medication, have a heart condition or are returning after illness, agree a target range with a clinician before training to it."
    },
    {
      "kind": "h2",
      "text": "A five-step checklist"
    },
    {
      "kind": "ol",
      "items": [
        "Measure your resting pulse on three mornings before getting up and average the three readings.",
        "Estimate the maximum with Tanaka (208 minus 0.7 times age), or use a measured maximum if you have one.",
        "Subtract the resting rate from the maximum to get your reserve.",
        "Multiply the reserve by 0.60 and by 0.70, then add the resting rate to each to get the zone 2 band.",
        "At the five-minute mark of a session, check the talk test and adjust the pace until full sentences are comfortable."
      ]
    },
    {
      "kind": "h2",
      "text": "Frequently asked questions"
    },
    {
      "kind": "faq",
      "items": [
        {
          "q": "What is zone 2 heart rate for a 45-year-old?",
          "a": "With a resting pulse of 60 and the Tanaka maximum of 176.5, the 60 to 70 percent reserve band is about 130 to 142 beats a minute. With a resting pulse of 50 it is about 126 to 139, and with 70 it is about 134 to 145."
        },
        {
          "q": "Is zone 2 a percentage of maximum or of reserve?",
          "a": "In the Karvonen method zone 2 is usually given as 60 to 70 percent of heart-rate reserve — the range between resting and maximum — not a percentage of maximum. Percent of maximum produces lower numbers for the same person."
        },
        {
          "q": "What is the Karvonen formula?",
          "a": "Target heart rate equals maximum heart rate minus resting heart rate, multiplied by the zone percentage, plus resting heart rate. It uses the heart-rate reserve instead of a flat percentage of maximum."
        },
        {
          "q": "Can I just use 220 minus age?",
          "a": "As a quick estimate, yes. It has a standard deviation of about 10 to 12 beats, so it can put you a whole zone off. Tanaka (208 minus 0.7 times age) is slightly better on average, and a measured maximum is the only individual number."
        },
        {
          "q": "What if I take a beta blocker?",
          "a": "Beta blockers lower resting and exercise heart rate, so the age formula can be far off. Ask the prescribing clinician for a target range or use the talk test and perceived exertion of 3 to 4 out of 10."
        },
        {
          "q": "How long should a zone 2 session be?",
          "a": "Most plans use 30 to 60 minutes per session and 150 to 300 minutes a week in total. Short sessions count: three ten-minute bouts on the same day add up to the same moderate minutes."
        }
      ]
    },
    {
      "kind": "p",
      "text": "The watch is a useful starting point and a poor final authority. Compute the range once, then spend the first five minutes of each session listening to whether the talk test agrees."
    }
  ]
};
