/** Trial-window notes on the homepage. Not a day-by-day outcome sequence. */
export const expectationStages = [
  {
    label: "Days 1–3",
    body: "The 1996 pilot dosed MT-2 and saline on alternating weekdays over 2 weeks. Days 1–3 sit inside that 2-week window. Pigmentation was assessed 1 week after dosing ended.",
  },
  {
    label: "Days 4–10",
    body: "Days 4–10 remain inside the same 2-week dosing window. The published assessment is the week 3 check, 1 week after dosing ended.",
  },
  {
    label: "Weeks 2–3",
    body: "Week 2 completes the 2-week dosing window. At the week 3 check, 2 of 3 volunteers showed increased pigmentation.",
  },
  {
    label: "Week 4 onward",
    body: "The abstract reports the assessment at week 3. Observations after week 4 sit outside that published 3-week window.",
  },
] as const;

export const stagesClosing =
  "These notes follow the published 2-week dosing window and the week 3 assessment. They are not a day-by-day outcome sequence.";
