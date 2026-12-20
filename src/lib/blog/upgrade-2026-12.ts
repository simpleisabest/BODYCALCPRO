import type { BlogPost, Block } from "./types";

/**
 * 2026-12-15 구형 글 업그레이드(6차) — 12월 13일 발행분 4편을 1,200단어 이상으로 보강한다.
 * 기존 본문은 그대로 두고, FAQ 앞에 새 섹션(계산 예시·재계산 주기·측정 프로토콜)을 덧붙인다.
 * 모든 수치는 공개된 방정식(Mifflin-St Jeor, ADAG, WHO, ACSM)으로 다시 계산한 값이며,
 * 추정임을 표의 caption·note에 밝힌다.
 */
export const UPGRADE: Record<string, Block[]> = {
  "tdee-vs-bmr": [
    { kind: "h2", text: "Recalculate every 4–5 kg, not when the scale stalls" },
    {
      kind: "p",
      text: "The Mifflin-St Jeor equation carries weight as a coefficient of 10, so the resting figure moves about 10 kcal for every kilogram of body mass. A five-kilogram loss therefore lowers BMR by roughly 50 kcal, and at an activity factor of 1.55 it lowers TDEE by about 78 kcal. That is not a rounding error when your deficit is 400 kcal: it is a fifth of the plan disappearing without a single change in behaviour.",
    },
    {
      kind: "table",
      head: ["Stage", "Body weight", "BMR (Mifflin)", "TDEE at 1.55", "Intake at a 500 kcal deficit"],
      rows: [
        ["Start", "80 kg", "1,743 kcal", "2,702 kcal", "2,202 kcal"],
        ["After 5 kg", "75 kg", "1,693 kcal", "2,623 kcal", "2,123 kcal"],
        ["After 10 kg", "70 kg", "1,643 kcal", "2,546 kcal", "2,046 kcal"],
      ],
      caption:
        "Man of 178 cm and 35 years old, Mifflin-St Jeor with a 1.55 activity factor. The 10 kcal per kilogram rule is visible in the BMR column.",
      note:
        "Holding the original 2,202 kcal intake at 70 kg turns a 500 kcal deficit into a 344 kcal one — about 0.15 kg a week slower, which reads as a plateau on a bathroom scale.",
    },
    { kind: "h2", text: "Adaptive thermogenesis: the part the equation cannot see" },
    {
      kind: "p",
      text: "Two people at the same weight and the same measured intake can burn different amounts. Sustained deficits lower resting expenditure by more than the lost tissue explains — studies of long-term weight loss report resting metabolic rate 5–10% below what the equation predicts — and they also cut spontaneous movement, the largest variable part of daily burn. Fidgeting, standing, walking to the shop and taking the stairs all shrink quietly when you are dieting.",
    },
    {
      kind: "p",
      text: "Practically, plan on 100–150 kcal of drift for every 5 kg lost rather than treating the arithmetic as exact. If the scale has been flat for three weeks while your logged intake has not changed, subtract 100–150 kcal or add about 1,500 steps a day. Do not cut 500 kcal on the first flat week: most flat weeks are water, salt or a logging gap, not fat.",
    },
    { kind: "h2", text: "Which body weight to enter" },
    {
      kind: "p",
      text: "Enter the weight you are now, measured in the morning before eating. Not the goal weight, not the weight on your licence. Mifflin-St Jeor was validated across BMI ranges, and every downstream number inherits whichever weight you typed: put in a hopeful 70 kg and the calculator will hand you a maintenance figure 80 kcal too low, then call the result a plateau when it is arithmetic.",
    },
    {
      kind: "p",
      text: "At a BMI above 30 the equation slightly over-predicts resting expenditure because adipose tissue is less metabolically active than the average the formula assumes. Some clinicians use the average of actual and adjusted body weight for that range. The correction is smaller than the activity-factor error, so do not spend a week on it — measure for two weeks instead.",
    },
    {
      kind: "callout",
      label: "One rule",
      text: "Re-run both numbers every 4–5 kg. The equation does not follow your progress on its own, and an old TDEE is the most common reason a working plan stops working.",
    },
    {
      kind: "ul",
      items: [
        "Weigh in the morning, after the bathroom, before food — same conditions every time.",
        "Compare seven-day averages, never two single days.",
        "Keep the same activity factor for two weeks before changing it; change intake first.",
        "Log the weekend, which is where most of the untracked intake lives.",
      ],
    },
    { kind: "calc", slug: "bmr", label: "See the resting figure on its own", note: "The number everything else is built from." },
    {
      kind: "embed",
      label: "Try it while you read",
      note: "Convert the weights in this article (kg to lb) or take a two-minute break with a memory game.",
      tool: { src: "https://neostools.com/en/converter/unit", title: "Unit converter — weight and height" },
      game: { src: "https://challenzia.com/logic?embed=1", title: "Logic puzzle — about two minutes" },
    },
  ],

  "a1c-average-glucose": [
    { kind: "h2", text: "Check the formula against your own meter" },
    {
      kind: "p",
      text: "The ADAG relationship runs both ways. Forward: eAG in mg/dL = 28.7 × A1C − 46.8. Backward, from an average of your own readings: A1C ≈ (average mg/dL + 46.8) ÷ 28.7. If you test twice a day for four weeks, that back-conversion should land within a few tenths of a percent of the lab result. When it does not, one of the two numbers is measuring something else.",
    },
    {
      kind: "table",
      head: ["A1C", "eAG (mg/dL)", "eAG (mmol/L)", "What the band means"],
      rows: [
        ["5.7%", "117", "6.5", "Top of normal — the prediabetes threshold"],
        ["6.0%", "125", "7.0", "Prediabetes, lower half"],
        ["6.5%", "140", "7.8", "Diabetes threshold on a standardised assay"],
        ["7.0%", "154", "8.6", "A common treatment target for adults"],
        ["8.0%", "183", "10.2", "Above target; the pattern, not the day, needs attention"],
      ],
      caption: "ADAG equation (Nathan et al., 2008), mmol/L converted at 18.0 mg/dL per mmol/L.",
      note: "Round numbers only. A single reading within 0.2 points of a threshold should be repeated rather than acted on.",
    },
    {
      kind: "p",
      text: "A gap of more than about 30 mg/dL between meter average and lab eAG points at one of three things: meter accuracy (ISO 15197 allows ±15% against a reference), the timing of your tests (a meter that only sees fasting values will read low against a 24-hour average), or a condition that changes red-cell lifespan. Anaemia, recent blood loss, pregnancy, some haemoglobin variants and kidney disease all shift A1C away from the true average.",
    },
    { kind: "h2", text: "Why one number hides 90 days" },
    {
      kind: "p",
      text: "Red cells live about 120 days, and they are replaced continuously, so the reading is a weighted average in which the last four weeks carry roughly half the weight and the oldest weeks very little. Two consequences follow. A good month cannot undo two bad ones — improvement is visible but partial at four weeks and largely complete at twelve. And a bad week cannot ruin a good quarter, which is why one high reading before a test is not a reason to change medication.",
    },
    {
      kind: "p",
      text: "Use that lag deliberately. Change one thing — a ten-minute walk after the largest meal, protein at breakfast, a fixed sleep time — then retest at six weeks, not at two. Testing at two weeks mostly measures impatience, and the disappointment leads people to abandon a change that was working.",
    },
    { kind: "h2", text: "A1C, fasting, and post-meal: pick the one that answers your question" },
    {
      kind: "table",
      head: ["Measure", "Question it answers", "Where it misleads"],
      rows: [
        ["A1C", "Average over 2–3 months", "Anaemia, haemoglobin variants, transfusion, pregnancy"],
        ["Fasting glucose", "Overnight control", "One snapshot; blind to post-meal peaks"],
        ["Post-meal at 1–2 hours", "Response to a specific meal", "Depends entirely on what was eaten"],
        ["Time in range (CGM)", "The shape of the day", "Cost, and the alarm fatigue it can create"],
      ],
      caption: "A diagnosis needs a laboratory result, not a home device; the table is for tracking a known pattern.",
    },
    {
      kind: "ul",
      items: [
        "Pick one measure and one cadence, and stay with them for twelve weeks.",
        "Record the meal that preceded any post-meal reading — the meal is the variable.",
        "Note sleep and stress next to fasting readings; cortisol moves that number without food.",
        "Repeat any result that sits within 0.2 points of a threshold before acting on it.",
      ],
    },
    { kind: "calc", slug: "glycemic-load", label: "Check a meal's load, not just its index" },
    {
      kind: "embed",
      label: "Two tools while you read",
      note: "Work out a percentage change (for example, a 12% drop in your average) and take a short break with a logic puzzle.",
      tool: { src: "https://neostools.com/en/calculator/percentage", title: "Percentage calculator" },
      game: { src: "https://challenzia.com/logic?embed=1", title: "Logic puzzle — about two minutes" },
    },
  ],

  "sleep-cycle-timing": [
    { kind: "h2", text: "Sleep debt is a balance, not a verdict" },
    {
      kind: "p",
      text: "Keep a seven-day running total in hours of actual sleep, not hours in bed. The floor for most adults is 49 hours; the comfortable band is 56 to 63. Two six-hour nights plus one nine-hour night add up to the same 21 hours as three seven-hour nights, and on paper they look identical — but they are not the same night's work. Recovery from short sleep is not linear: alertness comes back faster than glucose handling and reaction time, which is why the third night still feels wrong.",
    },
    {
      kind: "p",
      text: "The practical use of the arithmetic is a floor, not a target to game. If the week ends at 46 hours, one long Saturday repairs part of the deficit and the following week still starts from a hole. Plan the week to 56 hours rather than planning to catch up.",
    },
    { kind: "calc", slug: "sleep-debt", label: "Add up your own week" },
    { kind: "h2", text: "The four-hour anchor for shift work" },
    {
      kind: "p",
      text: "When the schedule cannot be fixed — rotating shifts, night feeds, on-call weeks — protect one four-hour block at the same clock time every day. A body clock can hold an anchor even when the rest of the sleep moves around it. Most people choose the block that contains 04:00 to 08:00, because it overlaps the part of the night the circadian system protects most strongly.",
    },
    {
      kind: "p",
      text: "Light supports the anchor: ten minutes outdoors within an hour of waking from the anchor block, and dim light for the two hours before the main sleep. Without the light signal the anchor is just a scheduling habit, and it will drift.",
    },
    { kind: "h2", text: "What waking from deep sleep actually feels like" },
    {
      kind: "p",
      text: "Sleep inertia — the fifteen to thirty minutes of fog after waking — is worst when the alarm lands in the first third of the night, where deep sleep is concentrated. That is the real reason a 90-minute multiple sometimes produces a bad morning: the arithmetic is fine, but the cycle you landed in is not. A 20-minute nap avoids the problem because it never reaches deep sleep; a 90-minute nap has to be timed or it produces the same fog.",
    },
    {
      kind: "ul",
      items: [
        "Fix the wake time first; bedtime follows within a week.",
        "Count back from the alarm in 90-minute blocks, minus 15 minutes to fall asleep.",
        "Treat a bad morning as information about the cycle, not a verdict on the night.",
        "If snoring, gasping or daytime sleepiness survives seven hours in bed, see a clinician before optimising anything else.",
      ],
    },
    {
      kind: "embed",
      label: "Two minutes while you read",
      note: "A logic puzzle for a quick break, and a unit converter if you are comparing sleep-tracker exports.",
      tool: { src: "https://neostools.com/en/converter/unit", title: "Unit converter" },
      game: { src: "https://challenzia.com/logic?embed=1", title: "Logic puzzle — about two minutes" },
    },
  ],

  "body-fat-vs-bmi": [
    { kind: "h2", text: "BMI thresholds are not the same in every population" },
    {
      kind: "p",
      text: "The WHO international cut-offs are 25 for overweight and 30 for obesity. The WHO Asia-Pacific recommendation moves them down to 23 and 25, because metabolic risk rises at a lower BMI in East and South Asian populations at the same age. Korea and Japan use the 23/25 pair in clinical guidance. A 24 is therefore 'normal' under one table and 'overweight' under the other — and neither table knows where your fat sits.",
    },
    {
      kind: "table",
      head: ["BMI", "WHO international", "WHO Asia-Pacific / Korea", "What the tape adds"],
      rows: [
        ["22", "Normal", "Normal", "Waist-to-height under 0.5 is the stronger signal"],
        ["24", "Normal", "Overweight", "Central fat decides whether the label matters"],
        ["26", "Overweight", "Overweight", "Risk climbs with waist, not with the index alone"],
        ["30", "Obese class I", "Obese", "Waist above 102 cm (men) / 88 cm (women) is high risk"],
      ],
      caption: "Height-squared correction is a population tool; the waist thresholds are the ones that move with the individual.",
      note: "Waist thresholds above are the WHO high-risk cut-offs for men and women of European descent; Asian-population guidance uses 90 cm and 80 cm.",
    },
    { kind: "h2", text: "A measurement protocol that survives month to month" },
    {
      kind: "p",
      text: "Waist circumference moves 1–2 cm with a meal, a salty dinner and hydration, which is larger than a month of real fat change. A single reading is therefore almost useless for tracking. Three readings taken back to back and averaged remove most of that noise, and doing it at the same time of day removes the rest.",
    },
    {
      kind: "ul",
      items: [
        "Morning, before eating, after the bathroom — always the same conditions.",
        "Stand relaxed, tape level, breathe out normally, do not pull it tight.",
        "Men at the navel; women at the narrowest point between ribs and hip bone.",
        "Read to 0.1 cm, take three readings, record the median.",
        "Compare months to months, never week to week.",
      ],
    },
    { kind: "h2", text: "What 2 kg of muscle does to two numbers" },
    {
      kind: "p",
      text: "Take a 75 kg man at 20% body fat: 15 kg of fat and 60 kg of lean mass. Swap 2 kg of fat for 2 kg of muscle and the scale does not move, so BMI does not move either. Body fat falls from 20% to about 17.3%, and waist circumference usually follows within a centimetre or two. Two numbers, one real change, and the cruder one reports nothing happened.",
    },
    {
      kind: "p",
      text: "That is the argument for tracking three things rather than one: the scale for direction, the tape for risk, and the fat estimate for composition. When they disagree, believe the tape for health risk and the strength numbers for progress — a body that lifts more at the same weight is not the same body, whatever the index says.",
    },
    { kind: "calc", slug: "lean-body-mass", label: "Work out lean mass from your fat estimate" },
    {
      kind: "embed",
      label: "While you read",
      note: "Convert inches and centimetres for the Navy formula, then a short logic puzzle if you want a break.",
      tool: { src: "https://neostools.com/en/converter/unit", title: "Unit converter — cm and inches" },
      game: { src: "https://challenzia.com/logic?embed=1", title: "Logic puzzle — about two minutes" },
    },
  ],
};

/** FAQ 블록 앞에 보강 섹션을 끼워 넣고 갱신일·읽기 시간을 다시 매긴다. */
export function applyBlogUpgrade(list: BlogPost[]): BlogPost[] {
  return list.map((post) => {
    const extra = UPGRADE[post.slug];
    if (!extra) return post;
    const body: Block[] = [...post.body];
    const faqIndex = body.findIndex((block) => block.kind === "faq");
    if (faqIndex >= 0) body.splice(faqIndex, 0, ...extra);
    else body.push(...extra);
    return { ...post, body, updated: "2026-12-15", readingMinutes: post.readingMinutes + 3 };
  });
}
