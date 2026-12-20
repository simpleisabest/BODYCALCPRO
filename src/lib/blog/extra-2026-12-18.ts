import type { BlogPost } from "./types";

/**
 * 2026-12-18 — sleep debt, Asian BMI cutoffs, A1C arithmetic.
 * Every number is either arithmetic on the example printed in the text or a
 * published threshold (AASM 7+ hours, WHO 2004 Asian BMI cutoffs, IDF waist
 * cutoffs, ADA A1C ranges, ADAG eAG equation). Nothing here is a diagnosis.
 */
export const sleepDebtWeekend: BlogPost = {
  slug: "sleep-debt-weekend-repayment",
  title: "Sleep debt is a loan with a repayment schedule — what a weekend can and cannot fix",
  description:
    "Five six-hour nights leave a ten-hour balance on an eight-hour target. The arithmetic of that balance, what a weekend repays, and why Sunday sleep-in hurts Monday.",
  lede: "A weekend is two nights, not a reset button. The useful question is how many hours you owe, and how much of it two nights can actually pay back.",
  verdict: [
    "On an eight-hour target, five six-hour nights leave a ten-hour balance. Two weekend nights of ten hours repay four of those hours, not ten.",
    "Repayment works in the days after, not in one long morning: one extra hour a night for ten nights clears a ten-hour balance; two extra hours a night does it in five.",
    "Sleeping in past the usual wake time by more than about an hour moves the body clock and makes Monday harder, so the repayments are better added at the front of the night than at the back of the morning.",
  ],
  category: "Sleep",
  published: "2026-12-18",
  updated: "2026-12-18",
  readingMinutes: 9,
  keywords: [
    "sleep debt calculator",
    "can you catch up on sleep",
    "weekend sleep recovery",
    "six hours sleep deficit",
    "sleep debt hours",
  ],
  body: [
    {
      kind: "p",
      text: "Sleep debt sounds like a metaphor until you write the week down as a ledger. A target, a set of actual nights, and a balance. Once it is in that form, two questions become answerable: how much is owed, and how many nights of what length will clear it.",
    },
    {
      kind: "p",
      text: "The answer is less generous than the phrase catch up on sleep suggests. A weekend is two nights. If you owe ten hours, two nights of ordinary sleep repay nothing at all, because ordinary sleep only maintains the target. The repayment has to come from hours above the target, and that is a much smaller number than most people assume.",
    },
    { kind: "h2", text: "First, pick the target you are measuring against" },
    {
      kind: "p",
      text: "Debt only exists relative to a target. The American Academy of Sleep Medicine and the Sleep Research Society advise seven or more hours a night for adults; the National Sleep Foundation gives a range of seven to nine. Pick one number and keep it for a month, because switching targets between weeks makes the ledger meaningless.",
    },
    {
      kind: "p",
      text: "Eight hours is the easiest target to do arithmetic with, and it is close enough to both recommendations. If you consistently sleep seven and feel fine, use seven as the target and accept that your balance is smaller. What matters is that the target is a fixed number rather than whatever you happened to sleep last night.",
    },
    {
      kind: "ul",
      items: [
        "Write the target once, at the top of the page: seven, seven and a half, or eight hours.",
        "Record actual sleep in half-hour steps. Minutes of precision give a false sense of accuracy.",
        "Count a night from the time you fell asleep, not the time you got into bed.",
        "Keep the week as Monday to Sunday, so that the weekend appears as two rows rather than as a separate plan.",
      ],
    },
    { kind: "h2", text: "The arithmetic of a five-night week" },
    {
      kind: "p",
      text: "Take a common pattern. A target of eight hours, five work nights at six hours, and a weekend that is hoped to fix everything. Five nights at six hours is thirty hours. Five nights at eight would be forty. The balance is ten hours before the weekend begins.",
    },
    {
      kind: "p",
      text: "Now the weekend. Two nights at ten hours is twenty hours against a sixteen-hour requirement, so the surplus is four hours. The balance falls from ten to six. That is a real improvement, and it is also less than half the debt. The remaining six hours have to come from somewhere in the following week.",
    },
    {
      kind: "table",
      head: ["Night", "Actual", "Target", "Running balance"],
      rows: [
        ["Monday", "6.0 h", "8.0 h", "2.0 h owed"],
        ["Tuesday", "6.0 h", "8.0 h", "4.0 h owed"],
        ["Wednesday", "6.0 h", "8.0 h", "6.0 h owed"],
        ["Thursday", "6.0 h", "8.0 h", "8.0 h owed"],
        ["Friday", "6.0 h", "8.0 h", "10.0 h owed"],
        ["Saturday", "10.0 h", "8.0 h", "8.0 h owed"],
        ["Sunday", "10.0 h", "8.0 h", "6.0 h owed"],
      ],
      caption: "An eight-hour target, five short nights and a ten-hour weekend. The weekend removes four hours of a ten-hour balance.",
      note: "Half-hour rounding. The ledger is a planning tool, not a measurement of sleep stages.",
    },
    { kind: "h2", text: "How many nights a given balance needs" },
    {
      kind: "p",
      text: "The repayment rate is the extra hours you add to a night. One extra hour a night clears ten hours in ten nights, which is two weeks of ordinary life with a slightly earlier bedtime. Two extra hours a night clears the same balance in five nights, which is easier to arrange but harder to sustain if the reason for the short nights has not changed.",
    },
    {
      kind: "table",
      head: ["Balance owed", "At +1 h a night", "At +1.5 h a night", "At +2 h a night"],
      rows: [
        ["4 hours", "4 nights", "3 nights", "2 nights"],
        ["6 hours", "6 nights", "4 nights", "3 nights"],
        ["10 hours", "10 nights", "7 nights", "5 nights"],
        ["15 hours", "15 nights", "10 nights", "8 nights"],
      ],
      caption: "Nights rounded up. The rate is what you add above the target, not the total length of the night.",
    },
    {
      kind: "p",
      text: "Two things break this arithmetic in practice. The first is that a very long night is not a proportional repayment: ten hours in bed rarely produces ten hours of sleep, and the last hour tends to be light, broken sleep. The second is that the debt is often a symptom rather than a cause. If the five short nights exist because of a shift pattern, a small child or a second job, adding hours to the weekend does not change next week.",
    },
    { kind: "calc", slug: "sleep-debt", label: "Calculate your own balance", note: "Uses the target and actual hours you enter, in the same half-hour steps as the table above." },
    { kind: "h2", text: "What recovery does restore, and what it does not" },
    {
      kind: "p",
      text: "Laboratory studies of restricted sleep show two consistent findings. Attention and reaction time get worse across consecutive short nights, and people rate their own alertness as closer to normal than their test performance suggests. In one widely cited fourteen-day study, participants on six-hour nights accumulated attention lapses comparable to going a night or two without sleep, while their self-ratings barely moved.",
    },
    {
      kind: "p",
      text: "Recovery studies point in a more encouraging direction: after several short nights, a long night improves alertness and mood, and some metabolic measures move back toward baseline. What does not reliably return in a single night is the accumulated attention cost of a long stretch, which is why the ledger is more useful as a warning than as a cure.",
    },
    {
      kind: "p",
      text: "The practical reading is simple. Recovery sleep is worth arranging, and it is not a substitute for not going into debt. If you need the weekend to function, the weekday nights are the problem to solve, and the ledger shows exactly how big the problem is.",
    },
    { kind: "h2", text: "A weekend that does not wreck Monday" },
    {
      kind: "p",
      text: "The body clock responds to light and to the timing of sleep, not only to duration. Sleeping until eleven on Sunday after waking at six all week shifts the clock later by several hours, which is why Sunday night can be sleepless and Monday morning brutal. The repayment and the clock are two separate problems, and one solution cannot fix both.",
    },
    {
      kind: "ol",
      items: [
        "Keep the wake time within about an hour of the weekday time, including at the weekend.",
        "Add the extra hours at the front of the night rather than the back of the morning: go to bed earlier, get up at the usual time.",
        "If you do sleep in, cap it at one hour and take a twenty-minute nap in the early afternoon instead.",
        "Get outside within an hour of waking on both weekend days. Light is the strongest signal for the clock.",
        "On Sunday night, dim the room an hour before bed and keep the same bedtime as the rest of the week.",
      ],
    },
    {
      kind: "callout",
      label: "The confusing part",
      text: "A ten-hour Saturday feels like repayment and often produces a headache, a later clock and a worse Sunday night. Two nights of nine hours, with the same wake time, usually leave you more functional on Monday than one ten-hour morning.",
    },
    { kind: "h2", text: "When the balance will not clear" },
    {
      kind: "p",
      text: "If you sleep eight hours in bed but wake unrefreshed, or if you snore loudly, wake gasping, or fall asleep during the day while driving or reading, the arithmetic is not the issue. Those signs point to something a ledger cannot fix, and they are worth raising with a clinician rather than with a bedtime adjustment.",
    },
    {
      kind: "p",
      text: "The same applies to a balance that keeps rebuilding after two weeks of repayment. A debt that returns every week is a schedule problem, and the honest move is to change the schedule rather than to keep borrowing against the weekend.",
    },
    {
      kind: "faq",
      items: [
        {
          q: "Can you really catch up on sleep at the weekend?",
          a: "Partly. Two long nights repay the surplus above your target, so a ten-hour balance falls by about four hours in a weekend with two ten-hour nights. The rest has to come from the following week, one or two extra hours a night.",
        },
        {
          q: "Is one long night better than two medium ones?",
          a: "Usually not. To restore the same hours, two nights of nine or ten hours keep the wake time closer to normal and produce less of a Monday shift. One very long night also spends more time in light, broken sleep at the end.",
        },
        {
          q: "Does sleeping in on Sunday cause insomnia on Sunday night?",
          a: "It can. A late wake time shifts the clock and reduces sleep pressure at bedtime. Keeping the wake time within an hour of the weekday and adding the hours in the evening avoids most of it.",
        },
        {
          q: "I sleep six hours and feel fine. Do I still have debt?",
          a: "Self-ratings of alertness are a poor measure after several short nights; performance tests usually show more impairment than people report. If six hours is a permanent arrangement, test it on a boring task in the late afternoon rather than on how you feel at breakfast.",
        },
      ],
    },
  ],
};

export const bmiAsianCutoffs: BlogPost = {
  slug: "bmi-asian-cutoffs-waist",
  title: "The same BMI means different risk at 23 — why Asian cutoffs sit lower",
  description:
    "A BMI of 24 is normal on the standard scale and above the Asian cutoff. Where the two scales come from, what they mean at 160–180 cm, and why waist matters.",
  lede: "BMI is one number built from two, and the line where risk starts is not the same for every population. At 23 the two scales disagree, and that disagreement is the useful part.",
  verdict: [
    "The standard scale calls 25 the start of overweight; the 2004 WHO Asian cutoffs put increased risk at 23 and high risk at 27.5.",
    "At 170 cm, BMI 23 is 66.5 kg and BMI 27.5 is 79.5 kg. The gap between the two scales at that height is about 5.8 kg.",
    "BMI cannot tell muscle from fat or fat from where it sits, so waist circumference is the second number to record, with Asian cutoffs of about 90 cm for men and 80 cm for women.",
  ],
  category: "Body composition",
  published: "2026-12-18",
  updated: "2026-12-18",
  readingMinutes: 8,
  keywords: [
    "asian bmi cutoff",
    "bmi 23 overweight",
    "bmi calculator asian",
    "waist circumference risk",
    "bmi 27.5",
  ],
  body: [
    {
      kind: "p",
      text: "BMI is weight in kilograms divided by height in metres squared. It is a screening number, not a diagnosis, and it was never meant to be read the same way in every population. The thresholds most calculators use come from a scale built on largely Western cohorts, and a 2004 WHO expert consultation concluded that Asian populations carry higher risk at lower BMI values.",
    },
    {
      kind: "p",
      text: "That conclusion produced a second set of lines: increased risk from 23, high risk from 27.5, with the 25 and 30 lines kept for international comparison. Two people with the same BMI can therefore be on different sides of a threshold depending on which scale is applied, and the difference is not cosmetic.",
    },
    { kind: "h2", text: "Where the two scales disagree" },
    {
      kind: "table",
      head: ["BMI", "Standard label", "Asian cutoff label"],
      rows: [
        ["18.5 to 22.9", "Normal", "Normal"],
        ["23.0 to 24.9", "Normal", "Increased risk"],
        ["25.0 to 27.4", "Overweight", "Increased risk"],
        ["27.5 to 29.9", "Overweight", "High risk"],
        ["30.0 and above", "Obese", "High risk"],
      ],
      caption: "WHO 2004 Asian population cutoffs alongside the standard scale. Both are screening bands, not diagnoses.",
    },
    {
      kind: "p",
      text: "The disagreement band is narrow and common. A BMI of 24 sits inside normal on the standard scale and above the Asian cutoff, which means a calculator that uses only the first set will tell a large share of readers that nothing needs attention. The Asian cutoffs were proposed precisely because risk rises earlier in populations with more visceral fat at the same BMI.",
    },
    {
      kind: "p",
      text: "Two cautions belong here. The cutoffs are population-level guidance, not individual predictions, and some Asian populations differ from each other enough that the WHO stopped short of a single global Asian line. The second caution is that being below 23 is not a clean bill of health; waist and metabolic measures still matter.",
    },
    { kind: "h2", text: "What the numbers look like at real heights" },
    {
      kind: "p",
      text: "Weights make the gap concrete. At 160 cm, one BMI point is 2.56 kg; at 170 cm it is 2.89 kg; at 180 cm it is 3.24 kg. That single figure explains why the same weight change produces different BMI changes in different people, and why comparing weight loss in kilograms between two people of different heights is misleading.",
    },
    {
      kind: "table",
      head: ["Height", "BMI 23", "BMI 25", "BMI 27.5", "1 BMI point"],
      rows: [
        ["160 cm", "58.9 kg", "64.0 kg", "70.4 kg", "2.56 kg"],
        ["165 cm", "62.6 kg", "68.1 kg", "74.9 kg", "2.72 kg"],
        ["170 cm", "66.5 kg", "72.3 kg", "79.5 kg", "2.89 kg"],
        ["175 cm", "70.4 kg", "76.6 kg", "84.2 kg", "3.06 kg"],
        ["180 cm", "74.5 kg", "81.0 kg", "89.1 kg", "3.24 kg"],
      ],
      caption: "Weights rounded to 0.1 kg from the BMI formula. One BMI point is height in metres squared.",
    },
    {
      kind: "p",
      text: "Read the 170 cm row as an example. Moving from 72.3 kg to 79.5 kg is 7.2 kg, and it takes BMI from the overweight line to the high-risk line on the Asian scale. On the standard scale those same 7.2 kg stay inside the overweight band, which is why the label changes more slowly than the number.",
    },
    { kind: "calc", slug: "body-fat-navy", label: "Check body fat as well as BMI", note: "BMI uses height and weight; this one uses tape measurements of waist, neck and hip." },
    { kind: "h2", text: "The number BMI cannot see" },
    {
      kind: "p",
      text: "BMI has two known blind spots. It cannot separate muscle from fat, so a trained person can sit in the overweight band with a low fat mass. It also cannot say where the fat is, and visceral fat around the organs carries more risk than fat under the skin at the same total.",
    },
    {
      kind: "p",
      text: "Waist circumference covers the second blind spot cheaply. The IDF Asian cutoffs are about 90 cm for men and 80 cm for women, measured at the midpoint between the lowest rib and the top of the hip bone, at the end of a normal breath out. WHO's general lines sit higher, at 94 and 80 cm for increased risk.",
    },
    {
      kind: "ul",
      items: [
        "Measure standing, tape level and snug but not compressing the skin.",
        "Use the same spot each time; two fingers below the navel is a common but different landmark.",
        "Measure in the morning before eating, and record the number with the date.",
        "A waist above the cutoff adds risk even when BMI is below 23.",
      ],
    },
    {
      kind: "callout",
      label: "The useful pair",
      text: "Record BMI and waist together, once a month, in the same conditions. A BMI of 24 with a waist of 84 cm and a BMI of 24 with a waist of 96 cm are not the same situation, and one number cannot tell them apart.",
    },
    { kind: "h2", text: "What to do with a number above the line" },
    {
      kind: "p",
      text: "A screening number above a cutoff is a reason to look further, not a verdict. The next steps are cheap: a waist measurement, a blood pressure reading, and a conversation about fasting glucose or A1C if other risk factors are present. None of those require a decision about diet today.",
    },
    {
      kind: "p",
      text: "If the goal is to move from the high-risk band back under 23, the weight is arithmetic. At 170 cm, 79.5 kg to 66.5 kg is 13 kg. Spread over a year, that is about 0.25 kg a week, which is roughly a 250 to 300 kcal daily deficit for a typical adult. A deficit that size is easier to hold than a dramatic one, and the table above shows how small each BMI point is at that height.",
    },
    {
      kind: "p",
      text: "The last thing to keep in mind is that these bands describe populations. Two people at the same BMI can have different body composition, different waist measurements and different family histories. The bands are worth knowing because they set where the conversation starts, not because they decide the answer.",
    },
    {
      kind: "h2",
      text: "Measuring the same way each time",
    },
    {
      kind: "p",
      text: "A screening number is only useful if it is comparable with the last one. That means weighing at the same time of day, on the same scale, in similar clothing. Morning before eating is the usual recommendation, because a day of meals, salt and activity can move the number by a kilogram or more, which is a third of a BMI point at 170 cm.",
    },
    {
      kind: "p",
      text: "Height is the other half of the equation and it is usually entered once and forgotten. It is worth measuring again with a wall mark rather than standing against a doorframe and guessing, because a 2 cm error at 170 cm moves BMI by about 0.6 points. That is most of the distance between the two cutoffs discussed above, so a careless height can decide which band you are shown.",
    },
    {
      kind: "p",
      text: "Finally, record the number with the date and the waist measurement beside it. A single column of weights tells you very little six months later; a row with a date, a weight and a waist tells you whether the change is real and where it happened."
    },
    {
      kind: "faq",
      items: [
        {
          q: "Which BMI scale should I use?",
          a: "If you are of Asian descent, use the 23 and 27.5 lines for your own reading and keep 25 and 30 only for comparing with international figures. The lower lines were proposed because risk rises earlier in these populations.",
        },
        {
          q: "Is BMI 23.1 something to worry about?",
          a: "It is a screening flag, not a diagnosis. The next steps are a waist measurement and a check of blood pressure and glucose if other risk factors exist. One point over a line is a prompt to measure, not a reason to change everything.",
        },
        {
          q: "Why does my BMI disagree with my body fat?",
          a: "BMI only knows height and weight. Muscle is denser than fat, so a muscular person can have a high BMI with low fat mass, and a person with low muscle can have a normal BMI with a high fat percentage. That is what the waist and body fat measures are for.",
        },
        {
          q: "Does waist size really matter at a normal BMI?",
          a: "Yes. Central fat is associated with metabolic risk independently of BMI, and the Asian waist cutoffs are around 90 cm for men and 80 cm for women. A normal BMI with a high waist is a common combination worth checking.",
        },
      ],
    },
  ],
};

export const a1cEagMath: BlogPost = {
  slug: "a1c-eag-arithmetic",
  title: "A1C to average glucose: the 28.7 and 46.7 behind the number",
  description:
    "An A1C of 6.5 is an average glucose near 140 mg/dL, and the conversion is a straight line. See the equation, a 5.0–9.0 table, and when it misleads.",
  lede: "The percentage on the lab sheet is not a glucose reading. It is a two-to-three month average, and it converts to milligrams per decilitre with two constants.",
  verdict: [
    "Average glucose in mg/dL is 28.7 times A1C minus 46.7, the equation produced by the ADAG study. An A1C of 6.5 converts to about 140 mg/dL.",
    "The number reflects roughly the life of a red blood cell, so a change in habits shows up over two to three months, not overnight.",
    "Anaemia, recent blood loss, pregnancy and some haemoglobin variants move A1C away from true average glucose, which is why a single reading is never the whole picture.",
  ],
  category: "Blood sugar",
  published: "2026-12-18",
  updated: "2026-12-18",
  readingMinutes: 8,
  keywords: [
    "a1c to average glucose",
    "eag calculator",
    "a1c 6.5 average glucose",
    "28.7 a1c 46.7",
    "a1c prediabetes range",
  ],
  body: [
    {
      kind: "p",
      text: "A1C measures the share of haemoglobin that has glucose attached to it. Because red blood cells live around four months and the measurement is weighted toward the most recent weeks, the result describes a broad average rather than a moment. That is the point of the test, and it is also the source of most confusion about it.",
    },
    {
      kind: "p",
      text: "The conversion to average glucose came from a study that kept people with diabetes in continuous monitoring for months and compared the resulting averages with their A1C. The fitted line is simple: average glucose in mg/dL equals 28.7 times A1C minus 46.7. Divide by 18 to get millimoles per litre.",
    },
    { kind: "h2", text: "The table most people want" },
    {
      kind: "table",
      head: ["A1C", "Average glucose (mg/dL)", "Average glucose (mmol/L)", "ADA band"],
      rows: [
        ["5.0", "96.8", "5.4", "Normal"],
        ["5.7", "116.9", "6.5", "Prediabetes begins"],
        ["6.0", "125.5", "7.0", "Prediabetes"],
        ["6.4", "137.0", "7.6", "Prediabetes"],
        ["6.5", "139.9", "7.8", "Diabetes range"],
        ["7.0", "154.2", "8.6", "Diabetes range"],
        ["8.0", "182.9", "10.2", "Diabetes range"],
        ["9.0", "211.6", "11.8", "Diabetes range"],
      ],
      caption: "Converted with average glucose = 28.7 x A1C - 46.7, rounded to one decimal. Bands follow the American Diabetes Association screening ranges.",
      note: "Screening ranges are not a diagnosis. Diagnosis needs a lab result read with your history.",
    },
    {
      kind: "p",
      text: "Two details in that table surprise people. The first is how small the steps are: moving from 5.7 to 6.4, the whole prediabetes band, is a change of about 20 mg/dL in average glucose. The second is that the relation is linear, so each additional point of A1C is about 28.7 mg/dL, and the difference between 6.0 and 7.0 is larger in glucose terms than the numbers suggest.",
    },
    { kind: "calc", slug: "a1c-eag", label: "Convert your own A1C", note: "Enter the percentage from the lab sheet; the calculator returns mg/dL and mmol/L on the same equation." },
    { kind: "h2", text: "Why the number lags" },
    {
      kind: "p",
      text: "If you change what you eat on Monday, A1C will barely move by Friday. The test is weighted toward the previous four to twelve weeks, so a real change shows up over months. That lag cuts both ways: a good three months is not visible immediately, and a bad fortnight before the test does not erase a good quarter.",
    },
    {
      kind: "p",
      text: "The practical consequence is that testing more often than every three months adds cost without adding information, while testing once a year in someone at average risk may miss a trend. The ADA suggests testing at least annually and every three to six months when values are near a threshold or treatment has changed.",
    },
    {
      kind: "p",
      text: "It also means that a single surprising result deserves a repeat rather than a reaction. Lab variation, a recent illness, and how the sample was handled can each move the number by a few tenths, which is why the trend across three or four tests carries more weight than any one of them.",
    },
    { kind: "h2", text: "When A1C and reality disagree" },
    {
      kind: "p",
      text: "A1C is an average built on red blood cells, so anything that changes those cells changes the number. Iron deficiency anaemia can raise it without a change in glucose. Recent blood loss or treatment with erythropoietin can lower it. Pregnancy dilutes the picture. Some haemoglobin variants, more common in parts of Asia and Africa, make certain assays read falsely low.",
    },
    {
      kind: "p",
      text: "When the A1C does not match what is happening day to day, the alternatives are a fasting glucose, an oral glucose tolerance test, or a period of continuous monitoring. Those measure something different, and the disagreement itself is information.",
    },
    {
      kind: "ul",
      items: [
        "Ask whether the lab used an assay validated for your haemoglobin type if results look inconsistent.",
        "Compare A1C with any home meter averages rather than with single readings.",
        "Note recent illness, blood donation, pregnancy or iron treatment when discussing the result.",
        "Keep the same lab where possible; comparing results across methods adds noise.",
      ],
    },
    {
      kind: "callout",
      label: "Reading it correctly",
      text: "An A1C of 6.5 is not a glucose reading of 140 at this moment. It is an average of roughly the last two to three months, and 140 is what that average works out to. The distinction matters when a single high morning reading seems to contradict the lab.",
    },
    { kind: "h2", text: "What a single point of A1C is worth" },
    {
      kind: "p",
      text: "Each point is about 28.7 mg/dL of average glucose, and averages are made of days. Spreading the difference over 90 days gives about 0.3 mg/dL per day of average change, which sounds trivial and is not: it is the aggregate of every meal and every night. That is why small, boring changes that hold for months move the number more than an extreme week.",
    },
    {
      kind: "p",
      text: "The most useful way to use the conversion is in the other direction. If a clinician sets a target of 7.0, the corresponding average is about 154 mg/dL, and that number can be compared with what a home meter shows over a week. If the two stories disagree, the conversation has a concrete question in it instead of a vague one.",
    },
    {
      kind: "p",
      text: "None of this replaces a diagnosis, and the equation describes populations, not individuals. It is still the most useful arithmetic in the folder: two constants, one line, and a number that can be discussed in the units people actually see on a meter.",
    },
    {
      kind: "h2",
      text: "Comparing A1C with a meter average",
    },
    {
      kind: "p",
      text: "Home meters report single moments, and that is exactly why they seem to disagree with A1C. To compare the two, you need an average built the same way: several readings a day across two weeks, including after meals, added up and divided. A fasting reading of 120 in the morning is compatible with an A1C of 6.5 if the hours after dinner run higher.",
    },
    {
      kind: "p",
      text: "The comparison is worth doing once, because it tells you where the average is coming from. If the meter average sits well below the converted figure, the post-meal hours are doing the damage. If it sits above, the fasting side is the driver. Each points to a different conversation, and neither is visible from a single percentage.",
    },
    {
      kind: "p",
      text: "Do not adjust treatment on that comparison alone. It is a way to prepare for an appointment with the right question, not a way to replace the appointment."
    },
    {
      kind: "faq",
      items: [
        {
          q: "Is A1C 5.7 prediabetes?",
          a: "Under ADA screening ranges, 5.7 to 6.4 percent is called prediabetes and 6.5 or above is in the diabetes range. These are screening bands; a diagnosis requires a confirmatory lab result and a clinician's reading of your history.",
        },
        {
          q: "Why is my A1C high when my fasting glucose is normal?",
          a: "A fasting value samples one moment; A1C averages months, including the hours after meals. High after-meal excursions can lift an average while fasting numbers look fine. A two-hour glucose test or monitoring answers the question more directly.",
        },
        {
          q: "How accurate is the conversion?",
          a: "The equation comes from a large study and holds well on average, but individual variation is real: two people with the same A1C can differ in average glucose by a meaningful margin. Use it as a translation, not a measurement.",
        },
        {
          q: "Can I lower A1C in two weeks?",
          a: "Only slightly, because the test weights the previous months. Two weeks of change can move it by a few tenths, and the effect grows over the following two months. Testing immediately after a short effort is a poor use of a test.",
        },
      ],
    },
  ],
};
