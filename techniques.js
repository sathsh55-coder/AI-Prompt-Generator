'use strict';

const catalog = [
  {
    name: 'Zero-shot', purpose: 'Ask directly without supplying examples.',
    when: 'Straightforward drafting, classification, or transformation.',
    usage: 'State the task and add a clear output requirement if the shape matters.',
    field: 'Output format', directive: 'Use this output format', hint: 'For example, a 5-item bullet list.',
    examples: [
      ['Summarize meeting notes', 'Summarize these meeting notes: Launch moved to May 8. Priya owns QA. Omar will update customers by Friday.', 'Three bullets covering decision, owner, and deadline.'],
      ['Draft an absence email', 'Write a brief email letting my team know I will be away Friday afternoon and back Monday.', 'Subject line plus a friendly message under 70 words.'],
      ['Label support tickets', 'Categorize these messages: “I was charged twice” and “I forgot my password.”', 'A two-row table with ticket and category.'],
      ['Convert a recipe', 'Halve a recipe that uses 240 g flour, 180 ml milk, and 2 eggs.', 'A compact ingredient list in metric units.'],
      ['Explain a term', 'Explain what a password manager does to someone who has never used one.', 'Two short paragraphs with one everyday analogy.']
    ]
  },
  {
    name: 'One-shot', purpose: 'Guide the output with one worked example.',
    when: 'A short pattern or writing style is easier to show than describe.',
    usage: 'Supply one representative input and output, then clearly identify the new input.',
    field: 'Worked example', directive: 'Follow the pattern in this example', hint: 'Show one input and its desired output.',
    examples: [
      ['Write a feature headline', 'Write a matching headline for “Automatically send meeting reminders.”', 'Input: Export reports in seconds. Output: Reports ready when you are.'],
      ['Normalize a contact', 'Normalize “  DANA Wu ; DANA@EXAMPLE.COM  ”.', 'Input: “ Mark Li ; MARK@EXAMPLE.COM ”. Output: Mark Li | mark@example.com.'],
      ['Rewrite an error message', 'Rewrite “ERR_409_ACCOUNT_EXISTS” for a sign-up screen.', 'Input: ERR_401_INVALID_PASSWORD. Output: That password didn’t match. Try again or reset it.'],
      ['Turn a note into a task', 'Turn “Ask Mia to send the updated budget by Tuesday” into a task entry.', 'Input: Leo should book the room by Friday. Output: Task: Book room | Owner: Leo | Due: Friday.'],
      ['Make an accessible label', 'Create a screen reader label for a button that downloads the June report as a PDF.', 'Input: an icon button that opens app settings. Output: Open settings.']
    ]
  },
  {
    name: 'Few-shot', purpose: 'Teach a pattern with several examples.',
    when: 'The task has multiple labels, tones, or edge cases.',
    usage: 'Give several varied input-output pairs, including boundary cases, then add the new input.',
    field: 'Worked examples', directive: 'Follow the patterns in these examples', hint: 'Provide at least two input-output pairs.',
    examples: [
      ['Triage customer feedback', 'Label “The search box is missing on mobile.”', '“Add dark mode” → Feature request; “It crashes on save” → Bug; “This is easy to use” → Praise.'],
      ['Standardize calendar events', 'Standardize “review Q3 plan with Kim / wed 2 pm.”', '“lunch with Lee fri noon” → Fri 12:00 | Lunch with Lee; “mon 9 standup” → Mon 09:00 | Standup.'],
      ['Route inbound emails', 'Route “Please change the shipping address on my order.”', '“Where is my refund?” → Billing; “I cannot sign in” → Account; “Track my parcel” → Orders.'],
      ['Classify reading difficulty', 'Label the difficulty of “A prism separates light into different wavelengths.”', '“The dog ran.” → Basic; “Ice melts when warmed.” → Intermediate; “Enzymes catalyze reactions.” → Advanced.'],
      ['Tag a bug report', 'Assign a priority to “Search fails for all signed-in users.”', '“Checkout down for everyone” → P0; “Export fails for some users” → P1; “Icon slightly misaligned” → P2.']
    ]
  },
  {
    name: 'Role prompting', purpose: 'Frame the answer from a particular professional perspective.',
    when: 'Audience, tone, or the type of critique matters.',
    usage: 'Name a relevant role and specify the task, audience, and intended deliverable.',
    field: 'Role', directive: 'Take on this role', hint: 'For example, a patient math tutor for middle school.',
    examples: [
      ['Tutor fractions', 'Teach me why one-half plus one-third equals five-sixths, then give me one practice question.', 'A patient middle-school math tutor who uses visual analogies.'],
      ['Review a résumé bullet', 'Improve “Helped with reports” without inventing metrics or achievements.', 'A hiring editor who makes experience concrete and verifiable.'],
      ['Review onboarding copy', 'Critique “Enable preferences to get started” and offer three friendlier rewrites.', 'A UX writer focused on clear, actionable microcopy.'],
      ['Plan a workshop', 'Plan a 40-minute workshop on giving useful peer feedback to new managers.', 'A facilitator who balances instruction with hands-on practice.'],
      ['Edit a museum label', 'Write a 70-word gallery label about a hand-thrown clay bowl using only the facts supplied.', 'A museum educator writing for families with children.']
    ]
  },
  {
    name: 'Contextual prompting', purpose: 'Ground the response in relevant background or source material.',
    when: 'Recommendations depend on circumstances or known facts.',
    usage: 'Supply relevant facts, identify assumptions, and ask the model to flag missing information.',
    field: 'Background or source material', directive: 'Use this background and flag important gaps', hint: 'Paste relevant facts, notes, or source excerpts.',
    examples: [
      ['Plan a volunteer shift', 'Create a coverage plan and flag any uncovered tasks.', 'Four volunteers, two-hour event, sign-in and refreshments each need one person. Jo leaves 30 minutes early.'],
      ['Write a launch announcement', 'Draft a customer announcement from the release facts.', 'The May 8 update adds calendar export for all customers. Nothing changes about billing.'],
      ['Make a study schedule', 'Build a two-week study plan for the exam.', 'I have 30 minutes on weekdays, no time Fridays, and need extra practice with algebra.'],
      ['Create a team agenda', 'Draft a 25-minute agenda and list desired decisions.', 'A dependency is one week late. The launch date can move. QA needs three full days.'],
      ['Answer a policy question', 'Answer whether an unopened lamp bought 24 days ago qualifies for a return.', 'Store policy: Unopened items can be returned within 30 days with a receipt. Final-sale items are excluded.']
    ]
  },
  {
    name: 'Constraint-based prompting', purpose: 'Define the boundaries the response must respect.',
    when: 'The result needs to fit space, time, budget, or style limits.',
    usage: 'List measurable limits and indicate which constraints take priority if they conflict.',
    field: 'Constraints', directive: 'Respect these constraints', hint: 'List limits on length, budget, tone, or materials.',
    examples: [
      ['Write a short product blurb', 'Write a blurb for a reusable stainless-steel bottle.', 'At most 35 words, no superlatives, and mention the 500 mL capacity.'],
      ['Plan a quick dinner', 'Suggest three dinners for two people.', 'Under 25 minutes each, vegetarian, and use no oven.'],
      ['Draft a push notification', 'Announce free delivery for orders placed Saturday.', 'At most 90 characters, no emoji, and include Saturday.'],
      ['Design a desk stretch break', 'Suggest a short desk break routine.', 'Under 5 minutes, no equipment, and offer seated options.'],
      ['Plan a team lunch', 'Propose three lunch formats for a group of 10.', 'Stay under $150 total, include vegan options, and allow 45 minutes.']
    ]
  },
  {
    name: 'Structured output', purpose: 'Make the response fit a predictable schema.',
    when: 'You need data for a spreadsheet, parser, or reusable template.',
    usage: 'Specify keys or columns, accepted values, missing-data handling, and extra-text rules.',
    field: 'Schema', directive: 'Return data in exactly this structure', hint: 'Define keys, types, and missing-value rules.',
    examples: [
      ['Extract invoice fields', 'Extract fields from “Invoice 104, Bright Paper, due 2026-05-12, total $42.50.”', 'Return one JSON object with invoice_id (string), vendor (string), due_date (ISO date), total (number). Use null for missing values.'],
      ['Create an issue report', 'Structure this report: On iOS, the save button disappears after editing my name.', 'Use Markdown headings Summary, Environment, Observed behavior, and Missing details.'],
      ['Turn notes into a CSV', 'Convert “Mia owns design by Monday; Theo owns QA, due date unknown.”', 'Only CSV with header owner,task,due. Leave unknown dates empty.'],
      ['Build a book catalogue entry', 'Catalog The Hobbit by J.R.R. Tolkien, first published in 1937.', 'Return JSON with title, author, and first_published_year as an integer.'],
      ['Format a packing list', 'Make a packing list for a two-day work trip with one overnight stay.', 'Markdown table with item, quantity, and category columns. Category must be Work, Clothing, or Toiletries.']
    ]
  },
  {
    name: 'Task decomposition', purpose: 'Break complex work into manageable deliverables.',
    when: 'Several steps depend on each other or require different skills.',
    usage: 'List the subtasks in dependency order and define a brief deliverable for each.',
    field: 'Subtasks', directive: 'Work through these subtasks in order and report the deliverable for each', hint: 'List the milestones or intermediate deliverables.',
    examples: [
      ['Plan a website migration', 'Create a migration plan for a small brochure website.', 'Inventory pages, map redirects, prepare acceptance checks, and outline rollback.'],
      ['Organize a community event', 'Plan a 30-person weekend book swap.', 'Define logistics, create a volunteer roster, draft promotion, and outline cleanup.'],
      ['Prepare a presentation', 'Help me prepare a 10-minute talk about reducing meeting overload.', 'Define one takeaway, outline the talk, draft slide headlines, and suggest a rehearsal plan.'],
      ['Start a team newsletter', 'Plan a monthly internal newsletter for 40 employees.', 'Choose sections, assign contributors, create an editorial calendar, and define a review process.'],
      ['Clean a contact list', 'Plan the cleanup of a 2,000-row contacts spreadsheet.', 'Identify invalid records, define duplicate rules, review ambiguous merges, and specify final checks.']
    ]
  },
  {
    name: 'Reasoning with explanation', purpose: 'Request a concise explanation that readers can verify.',
    when: 'Users need to understand a calculation, recommendation, or diagnosis.',
    usage: 'Ask for the conclusion, relevant assumptions, and concise evidence or checkable calculations.',
    field: 'Explanation to include', directive: 'Support the answer with this concise, verifiable explanation', hint: 'For example, show the formula and units.',
    examples: [
      ['Compare subscription costs', 'Compare $18 monthly with $180 annually over 12 months.', 'Show the annual totals and the dollar and percentage savings.'],
      ['Estimate paint needs', 'Estimate paint for 32 square meters of wall, with two coats and coverage of 10 square meters per liter.', 'State assumptions, show the calculation with units, and round up to whole liters.'],
      ['Explain a spreadsheet error', 'Explain why a lookup for 0123 fails when the source stores 123 as a number.', 'Identify the type mismatch and show two ways to make the values comparable.'],
      ['Check a discount calculation', 'Calculate the final price of an $80 item after a 20% discount and then 5% sales tax.', 'Show each subtotal and specify where tax is applied.'],
      ['Compare commuting options', 'Compare a 30-minute train with a 22-minute drive plus 12 minutes of parking and walking.', 'Show door-to-door times and explain which uncertainty could change the result.']
    ]
  },
  {
    name: 'Tree of thoughts', purpose: 'Explore multiple approaches before recommending one.',
    when: 'A problem has competing priorities and several plausible solutions.',
    usage: 'Request distinct alternatives, evaluate each against the same criteria, and ask for a brief recommendation.',
    field: 'Options and criteria', directive: 'Compare distinct alternatives against these criteria and recommend one with a brief rationale', hint: 'List options or ask for three, then specify tradeoffs.',
    examples: [
      ['Choose a workshop format', 'Recommend a format for training 24 hybrid teammates in 45 minutes.', 'Compare a demo, paired practice, and breakout scenarios by engagement, accessibility, and setup time.'],
      ['Design a help center', 'Propose a navigation structure for 80 help articles.', 'Compare topic-based, task-based, and audience-based navigation by findability and maintenance effort.'],
      ['Pick a project schedule', 'Recommend a schedule for a small project with a Friday deadline.', 'Compare daily checkpoints, two milestones, and parallel work by coordination cost and deadline risk.'],
      ['Reduce meeting overload', 'Propose a change for a team with six weekly recurring meetings.', 'Compare asynchronous updates, combining meetings, and redesigning agendas by time saved and visibility.'],
      ['Plan a rainy-day outing', 'Recommend a backup plan for a 12-person picnic.', 'Compare library room, café, and home gathering by price, accessibility, and ease of booking.']
    ]
  },
  {
    name: 'Critique and refine', purpose: 'Improve a draft against explicit criteria.',
    when: 'You have a draft and want a targeted revision.',
    usage: 'Provide the draft and review criteria, then ask for specific issues and revised copy.',
    field: 'Draft and review criteria', directive: 'Identify material issues using these criteria, then provide a revised version', hint: 'Paste the draft and name the qualities to improve.',
    examples: [
      ['Improve a meeting invitation', 'Review and rewrite my invitation.', 'Draft: “Let’s sync soon to talk about the thing.” Criteria: state the decision to make, preparation, and duration.'],
      ['Edit instructions', 'Review and rewrite these setup instructions.', 'Draft: “Connect it, then click the button.” Criteria: name the cable, identify the button, and specify the success indicator. Flag missing facts.'],
      ['Refine an FAQ answer', 'Revise my shipping FAQ answer.', 'Draft: “It usually gets there fast.” Criteria: give a clear range using 3–5 business days and explain when timing starts.'],
      ['Strengthen a proposal', 'Improve the request for a shared design review slot.', 'Draft: “A review meeting would be good.” Criteria: identify the problem, propose a 20-minute weekly slot, and name a success measure.'],
      ['Polish a survey question', 'Improve my employee survey question.', 'Draft: “How much do you love our flexible and productive meetings?” Criteria: neutral wording and one topic per question.']
    ]
  },
  {
    name: 'Self-consistency', purpose: 'Cross-check a result using independent methods.',
    when: 'A checkable task benefits from a second pass.',
    usage: 'Ask for two independent solution methods, compare their results, and flag unresolved disagreement.',
    field: 'Cross-check methods', directive: 'Cross-check the result using these independent methods and explain any disagreement', hint: 'For example, arithmetic and reversing the calculation.',
    examples: [
      ['Verify a conversion', 'Convert 2.75 hours to minutes.', 'Multiply by 60, then independently convert the whole hours and fractional hour and add them.'],
      ['Check a shared bill', 'Split a $72 bill with a 20% tip among three people.', 'Calculate from the total first, then calculate the tipped cost per person and multiply back.'],
      ['Check an average', 'Compute the mean of 12, 16, 20, and 24.', 'Use sum divided by count, then verify by pairing values symmetrically.'],
      ['Verify a box count', 'How many boxes hold 97 mugs if each box holds at most 12?', 'Use division with remainder, then check that one fewer box cannot fit all mugs.'],
      ['Reconcile a stock count', 'Find remaining stock when starting with 120 units, selling 34, receiving 22, and discarding 5.', 'Apply movements in order, then calculate the net change separately and compare.']
    ]
  }
];
