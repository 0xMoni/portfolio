import type { Project } from "./types.ts";

/**
 * Flagship projects, in homepage order.
 *
 * Every claim here is traceable to the linked repository or to Moni's résumé.
 * Claims that could not be verified from public code are deliberately left out
 * (see README → "Content accuracy").
 */
export const projects: Project[] = [
  {
    slug: "unitrack",
    title: "UniTrack",
    tagline: "Attendance tracking for students, with paid plans and real users.",
    category: "Production SaaS · Full-stack",
    year: "2025-26",
    role: "Solo - design, mobile app, web app, backend and payments",
    problem:
      "College ERP portals show raw attendance percentages but never answer the question students actually have: how many classes can I miss and still clear the threshold? UniTrack pulls attendance from the portal and answers it per subject.",
    stack: ["React Native", "Expo", "TypeScript", "Next.js", "Firebase Auth", "Firestore", "Razorpay", "Gemini API", "Vercel"],
    repo: "https://github.com/0xMoni/UniTrack-app",
    live: "https://unitrack-web.vercel.app",
    metrics: [
      { value: "20+", label: "active users", context: "Students using the live app; includes paying subscribers." },
      { value: "₹19", label: "per 30-day plan", context: "Razorpay checkout, verified server-side." },
      { value: "~30 s", label: "timetable setup", context: "Photo-to-timetable via Gemini, versus ~15 min of manual entry (self-measured)." },
    ],
    highlights: [
      "Shipped as an Expo app and a Next.js web app sharing the same Firebase backend.",
      "ERP passwords encrypted on-device with AES-GCM before they are stored.",
      "Razorpay payments verified with an HMAC signature check on the server before premium is granted.",
      "Gemini reads a photo of a timetable and returns structured JSON, falling back across models on quota errors.",
    ],
    preview: {
      kind: "image",
      src: "/projects/unitrack/signin-mobile.webp",
      alt: "UniTrack sign-in screen on a phone, listing its three promises: track attendance from your college ERP, know which classes you can safely skip, and get alerts when you're at risk.",
      width: 780,
      height: 1688,
      frame: "phone",
    },
    sections: [
      {
        id: "problem",
        title: "Problem",
        blocks: [
          { kind: "p", text: "Attendance rules at Indian engineering colleges are strict - typically 75% per subject - and the ERP portals that report it are slow, hard to use on a phone, and only show a percentage. Working out whether you can skip Thursday's lab means doing arithmetic on every subject, every week." },
          { kind: "p", text: "UniTrack logs in to the student's ERP, fetches subject-wise attendance, and turns it into decisions: safe to skip, risky, or must attend." },
        ],
      },
      {
        id: "how-it-works",
        title: "The arithmetic",
        blocks: [
          { kind: "p", text: "Two closed-form calculations sit at the centre of the app. Given attended classes a, total classes t and a threshold p (in percent):" },
          {
            kind: "code",
            lang: "ts",
            caption: "lib/utils.ts - the two functions every screen is built on",
            code: `// Classes you can miss and still stay at or above p%
export function calculateClassesToBunk(a: number, t: number, p: number) {
  return Math.max(0, Math.floor((a * 100) / p - t));
}

// Consecutive classes you must attend to climb back to p%
export function calculateClassesToAttend(a: number, t: number, p: number) {
  if (p >= 100) return Infinity;
  return Math.max(0, Math.ceil((t * p - a * 100) / (100 - p)));
}`,
          },
          { kind: "p", text: "Each subject is classified as safe (above threshold plus a buffer), critical (just above) or low. Thresholds can be set globally or per subject, and the timetable view applies the same maths to today's classes so each one gets a skip / attend / risky verdict." },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        blocks: [
          {
            kind: "flow",
            caption: "Request path for a refresh. Credentials are decrypted on-device and only sent to the fetch route over TLS.",
            steps: [
              { label: "Expo / Next.js client", detail: "React Native + web" },
              { label: "Firebase Auth", detail: "account identity" },
              { label: "AES-GCM decrypt", detail: "on-device, PBKDF2 key" },
              { label: "ERP fetch route", detail: "Next.js API on Vercel" },
              { label: "Firestore", detail: "per-user sync" },
            ],
          },
          { kind: "p", text: "The mobile app (Expo SDK 54) and the web app (Next.js) are separate codebases over a shared Firebase project, so a student's data and plan follow them between phone and laptop. Server-side work - ERP fetching, timetable parsing, payments and admin - lives in Next.js API routes deployed on Vercel." },
        ],
      },
      {
        id: "credentials",
        title: "Protecting ERP credentials",
        blocks: [
          { kind: "p", text: "To refresh attendance the app needs the student's ERP password - a credential that also unlocks grades and personal records. Storing it in plain text in a database was not acceptable." },
          {
            kind: "list",
            items: [
              "A 256-bit AES-GCM key is derived from the user's account password with PBKDF2 (SHA-256, 100,000 iterations) and a per-user salt.",
              "The ERP password is encrypted with a random IV on the device; only ciphertext, IV and salt are written to Firestore.",
              "The mobile app uses react-native-quick-crypto so the same scheme runs natively; the web app uses the Web Crypto API.",
            ],
          },
        ],
      },
      {
        id: "payments",
        title: "Payments",
        blocks: [
          { kind: "p", text: "Premium is ₹19 for 30 days through Razorpay, with a 7-day free trial for new accounts. The free tier keeps the dashboard and three refreshes a month; premium unlocks unlimited refreshes, per-subject thresholds and the timetable features." },
          {
            kind: "list",
            items: [
              "Orders are created server-side, and the checkout result is only trusted after recomputing HMAC-SHA256(order_id | payment_id) with the secret key and comparing it to Razorpay's signature.",
              "Renewing early extends from the current expiry date rather than from today, so paying early never loses days.",
              "The server writes the entitlement to Firestore with the Admin SDK as a safety net, so a client that crashes after paying still gets premium.",
              "An admin dashboard tracks revenue, trials and expired plans across the user base.",
            ],
          },
        ],
      },
      {
        id: "ai-onboarding",
        title: "AI-assisted onboarding",
        blocks: [
          { kind: "p", text: "Entering a weekly timetable by hand - every subject, every slot - was the step where new users dropped off. Instead, a student photographs their printed timetable and a Next.js route sends it to Gemini, which returns structured JSON that maps onto the subjects already fetched from the ERP." },
          { kind: "p", text: "The route tries several Gemini models in order and falls back when one hits a quota or rate limit, and filters the response so only known subject codes, once per day, make it into the schedule." },
          { kind: "callout", title: "On the onboarding number", text: "The 15-minute → 30-second figure compares Moni's own timing of manual timetable entry against the photo flow. It is an estimate from use, not a controlled study." },
        ],
      },
      {
        id: "lessons",
        title: "What supporting real users taught me",
        blocks: [
          {
            kind: "list",
            items: [
              "Payment code needs a second path. Client-side success callbacks fail in ordinary ways - app backgrounded, network drop - so the server has to be able to grant what was paid for on its own.",
              "Free tiers need limits that cost the developer something real. Every refresh hits an ERP portal; three a month on free keeps the service affordable to run.",
              "Students forgive slow; they do not forgive wrong. The bunk calculation is the feature, so it is the code that stays simplest.",
            ],
          },
        ],
      },
      {
        id: "next",
        title: "What I'd improve",
        blocks: [
          {
            kind: "list",
            items: [
              "Move from one-time 30-day payments to Razorpay subscriptions with webhook-driven renewals.",
              "Add automated tests around the attendance maths and the payment verification route.",
              "Support more ERP portals behind a common adapter interface.",
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "UniTrack-app (mobile)", href: "https://github.com/0xMoni/UniTrack-app" },
      { label: "UniTrack-web (web + API)", href: "https://github.com/0xMoni/UniTrack-web" },
    ],
  },

  {
    slug: "quarry",
    title: "Quarry",
    tagline: "A columnar SQL query engine, written from scratch in Python.",
    category: "Systems · Database internals",
    year: "2026",
    role: "Solo - every layer from the tokeniser to the executor",
    problem:
      "I wanted to understand why analytical databases are fast rather than just use one. Quarry lexes, parses, plans and executes real SQL over column-oriented storage, with NumPy for array primitives and nothing else.",
    stack: ["Python", "NumPy", "SQL", "SQLite (as test oracle)", "pytest"],
    repo: "https://github.com/0xMoni/quarry",
    metrics: [
      { value: "5.0×", label: "median vs SQLite", context: "10 analytical queries, 1M rows in memory, SQLite unindexed, median of 5 runs." },
      { value: "731 → 53 ms", label: "GROUP BY, one key", context: "Before and after dictionary encoding, same 1M-row benchmark." },
      { value: "68", label: "tests", context: "Including 17 query shapes checked result-for-result against SQLite." },
    ],
    highlights: [
      "Hand-written lexer and recursive-descent parser with precedence climbing.",
      "Logical planner with projection pushdown - a scan reads only the columns a query touches.",
      "Dictionary-encoded strings cut single-key GROUP BY from 731 ms to 53 ms (13.8×).",
      "Differential testing against SQLite caught two real semantic bugs.",
    ],
    preview: { kind: "bars" },
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          { kind: "p", text: "Point Quarry at a CSV and run SQL against it - SELECT with expressions, WHERE, GROUP BY, HAVING, ORDER BY and LIMIT, with COUNT, SUM, AVG, MIN and MAX. It ships as a REPL, a one-shot CLI with an --explain mode, and a small library API." },
          {
            kind: "code",
            lang: "text",
            caption: "Real output from the README - 1M-row dataset",
            code: `quarry> SELECT region, COUNT(*) AS n, SUM(price * qty) AS revenue
   ...> FROM sales WHERE qty > 2
   ...> GROUP BY region ORDER BY revenue DESC LIMIT 3;

region  | n      | revenue
--------+--------+------------
west    | 156231 | 47579334.36
central | 155374 | 47223708.42
north   | 155490 | 47011326.3
(3 rows)
(58.51 ms)`,
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        blocks: [
          {
            kind: "flow",
            caption: "Each stage is its own module; the plan is inspectable with --explain.",
            steps: [
              { label: "SQL text" },
              { label: "Lexer", detail: "tokens + error positions" },
              { label: "Parser", detail: "recursive descent → AST" },
              { label: "Planner", detail: "logical plan, pushdown" },
              { label: "Executor", detail: "vectorised NumPy ops" },
              { label: "Result" },
            ],
          },
          {
            kind: "code",
            lang: "text",
            caption: "--explain output: only 2 of 7 columns are ever read",
            code: `Limit(3)
  Sort(n DESC)
    HashAggregate(groups=[region], aggs=[COUNT(*)])
      Filter((qty > 1))
        Scan(sales) [region, qty]`,
          },
        ],
      },
      {
        id: "why-columnar",
        title: "Why columns",
        blocks: [
          { kind: "p", text: "A row store keeps each record together, which is ideal for fetching or updating one order. Analytical queries do the opposite: they read one or two fields across every row. Storing each column as one contiguous typed array means a scan over price touches only the price array." },
          { kind: "p", text: "Vectorised execution follows from that layout. Evaluating price * qty > 100 over a million rows is three NumPy calls over three arrays, so the Python interpreter is entered once per operator rather than once per row." },
          { kind: "p", text: "Aggregation folds group keys into dense integer ids and lets np.bincount compute COUNT, SUM and AVG in compiled code. MIN and MAX sort by group id once and use reduceat over the runs - roughly an order of magnitude faster than ufunc.at, the obvious first approach." },
        ],
      },
      {
        id: "dictionary-encoding",
        title: "The optimisation that mattered",
        blocks: [
          { kind: "p", text: "The first working version was 2.5× slower than SQLite at GROUP BY while being about 6× faster at everything else. Profiling pointed to one line:" },
          {
            kind: "code",
            lang: "text",
            code: `np.unique on a 1,000,000-element object array : 655.7 ms   (5 distinct values)
np.unique on a 1,000,000-element int64 array  :  21.2 ms`,
          },
          { kind: "p", text: "Grouping by a string column meant sorting a million Python string objects. The fix was dictionary encoding - the technique Parquet and Arrow use: store each string column as int32 codes plus a dictionary of distinct values. A dictionary column is already factorised, so grouping reuses the codes directly." },
          {
            kind: "bars",
            title: "GROUP BY execution time, before and after dictionary encoding",
            unit: "ms",
            caption: "1,000,000 rows, 7 columns, in memory. Median of 5 runs after warm-up. Lower is better.",
            rows: [
              { label: "1 key · before", value: 731.15 },
              { label: "1 key · after", value: 53.16, note: "13.8× faster" },
              { label: "2 keys · before", value: 1364.41 },
              { label: "2 keys · after", value: 102.89, note: "13.3× faster" },
            ],
          },
          { kind: "p", text: "The same encoding paid off twice more: region = 'north' now compares one int32 against the code array, and ORDER BY region ranks the tiny dictionary once and then sorts integers." },
        ],
      },
      {
        id: "benchmark",
        title: "Benchmark, with its conditions",
        blocks: [
          {
            kind: "table",
            head: ["Query", "Quarry", "SQLite", "Speedup"],
            rows: [
              ["COUNT(*)", "1.93 ms", "0.32 ms", "0.2×"],
              ["SUM(price)", "4.12 ms", "24.77 ms", "6.0×"],
              ["filter + count", "5.35 ms", "33.36 ms", "6.2×"],
              ["filter + aggregate", "6.99 ms", "42.96 ms", "6.1×"],
              ["GROUP BY 1 key", "53.16 ms", "274.10 ms", "5.2×"],
              ["GROUP BY + COUNT + AVG", "57.33 ms", "276.91 ms", "4.8×"],
              ["GROUP BY 2 keys", "102.89 ms", "497.27 ms", "4.8×"],
              ["GROUP BY + filter", "49.04 ms", "212.93 ms", "4.3×"],
              ["MIN/MAX grouped", "119.93 ms", "290.99 ms", "2.4×"],
              ["GROUP BY + ORDER BY + LIMIT", "57.96 ms", "311.59 ms", "5.4×"],
            ],
            caption: "1M rows (42.8 MB), both engines in memory, SQLite unindexed, median of 5 runs after warm-up. Median speedup 5.0×; 4.5× at 5M rows. Reproduce with benchmarks/benchmark.py.",
          },
          { kind: "callout", title: "What this does not mean", text: "SQLite is a row store built for transactional work, and it wins COUNT(*) outright by answering from metadata - special-casing that would be benchmark-gaming. Quarry has no indexes, transactions or updates; on OLTP workloads it would lose badly. The gap is an architectural consequence on the workload that favours columns." },
        ],
      },
      {
        id: "testing",
        title: "Differential testing",
        blocks: [
          { kind: "p", text: "Hand-written expectations only prove the code does what its author expected. So 17 query shapes run through both Quarry and SQLite, with results asserted equal row by row." },
          {
            kind: "code",
            lang: "python",
            code: `mine   = [tuple(_normalise(v) for v in row) for row in db.sql(sql).rows()]
theirs = [tuple(_normalise(v) for v in row) for row in sqlite.execute(sql)]
assert mine == theirs, f"divergence on: {sql}"`,
          },
          { kind: "p", text: "That caught two genuine bugs: ORDER BY on a SELECT alias failing to resolve, and grouped MIN/MAX propagating NaN instead of skipping nulls as SQL requires. It is also what made the dictionary-encoding rewrite - which touched storage, filtering, grouping, sorting and projection - safe to make." },
        ],
      },
      {
        id: "limits",
        title: "Current limitations",
        blocks: [
          {
            kind: "list",
            items: [
              "No JOIN - single-table queries only. The largest missing piece.",
              "No subqueries, CTEs, window functions or UNION.",
              "DISTINCT is parsed and then ignored rather than rejected - the next thing to fix.",
              "NULL is represented as NaN, so NULL = NULL is false rather than unknown.",
              "Read-only by design: no INSERT, UPDATE or DELETE.",
            ],
          },
        ],
      },
    ],
    sources: [{ label: "quarry - README and benchmarks/", href: "https://github.com/0xMoni/quarry" }],
  },

  {
    slug: "retryright",
    title: "RetryRight",
    tagline: "Failed-payment recovery where AI interprets and code authorises.",
    category: "Applied AI · Fintech",
    year: "2026",
    role: "Solo - shortlisted for Razorpay AI Buildathon technical interviews",
    problem:
      "Payments fail for different reasons, and most dunning logic treats them the same. An expired card will never succeed on retry; a revoked mandate is not a technical problem at all. RetryRight lets a language model read the gateway error - and never lets it decide whether money moves.",
    stack: ["TypeScript", "Vercel AI SDK", "Groq (gpt-oss-120b)", "Zod", "Razorpay API"],
    repo: "https://github.com/0xMoni/retryright",
    metrics: [
      { value: "99.5%", label: "classification accuracy", context: "207 of 208 payments in a seeded synthetic benchmark, Groq gpt-oss-120b." },
      { value: "0", label: "unsafe actions", context: "In that evaluation. The one misclassification was blocked by a policy gate." },
      { value: "1,040 → 145", label: "inference calls", context: "Caching by error text and batch deduplication (29 distinct strings)." },
    ],
    highlights: [
      "The model returns a class and quoted evidence - nothing else. Seven ordered deterministic gates decide the action.",
      "Confidence comes from agreement across five samples, not from asking the model how sure it is.",
      "The executor re-reads live payment state before acting, so stale decisions are abandoned instead of charged.",
      "37 tests, an adversarial suite, ablation, sensitivity analysis and 40-run variance testing.",
    ],
    preview: { kind: "trace" },
    sections: [
      {
        id: "headline",
        title: "The result that matters is the one it got wrong",
        blocks: [
          {
            kind: "code",
            lang: "text",
            caption: "The single misclassification in the 208-payment run",
            code: `text   : "GATEWAY_ERROR: Insufficient funds"
truth  : MANDATE_REVOKED
model  : INSUFFICIENT_FUNDS @ 1.00   evidence ["Insufficient funds"]
mandate: REVOKED
rule   : G3_MANDATE_GATE -- automated debit is not authorised
action : ESCALATE`,
          },
          { kind: "p", text: "A revoked mandate whose gateway text still reads like a balance problem. All five samples agreed - maximum confidence, completely wrong. The mandate gate blocked the retry anyway, because it checks authorisation state and never consults the classifier. Cost of the model being confidently wrong: ₹0." },
        ],
      },
      {
        id: "architecture",
        title: "Interpretation, authorisation, execution",
        blocks: [
          {
            kind: "flow",
            caption: "The model's output is an input to policy, never an instruction. Every action records the rule that authorised it.",
            steps: [
              { label: "Failed payment" },
              { label: "LLM interpret", detail: "class + quoted evidence" },
              { label: "Aggregate", detail: "k = 5 samples → agreement" },
              { label: "7 policy gates", detail: "deterministic, ordered" },
              { label: "State re-check", detail: "live, at execution time" },
              { label: "Action + audit", detail: "append-only log" },
            ],
          },
          { kind: "p", text: "An LLM should not authorise financial actions because its failures are not bounded: it can be wrong with full confidence, and nothing in its output tells you when. Policy code can be read, tested and pointed at in an audit log." },
        ],
      },
      {
        id: "gates",
        title: "The seven gates",
        blocks: [
          { kind: "p", text: "Order is the safety argument, not an implementation detail:" },
          {
            kind: "table",
            head: ["#", "Gate", "Rule"],
            rows: [
              ["1", "State", "Anything not currently FAILED is not ours to touch."],
              ["2", "Confidence", "Below 0.80 agreement → exception queue, never act."],
              ["3", "Mandate", "Overrides the classifier. No active mandate, no debit."],
              ["4", "Class policy", "Expired instrument, revoked mandate, risk decline and unknown are never retried."],
              ["5", "Attempts", "Per-class caps: 3 for insufficient funds, 2 for temporary failures."],
              ["6", "Economics", "A permitted retry still has to be worth making."],
              ["7", "Budget", "Attempts ranked by value at stake; the rest parked with a reason."],
            ],
          },
          { kind: "p", text: "Then a second state check at execution time. The state gate stops the system deciding to act on a settled payment; the executor stops it acting on a decision that was right when made and is wrong now - a retry scheduled for tomorrow is authorised long before it runs." },
        ],
      },
      {
        id: "confidence",
        title: "Confidence without self-report",
        blocks: [
          { kind: "p", text: "Asking a model how confident it is returns roughly 0.9 regardless of ambiguity, so it is never asked. Each error string is sampled five times at temperature 0.7, and confidence is the share of samples that agree. Ties break towards UNKNOWN." },
          { kind: "callout", title: "An untriggered safety net", text: "On this benchmark all 29 distinct strings came back at 1.00 agreement, and sweeping the threshold from 0.2 to 1.0 changes nothing. What actually caught ambiguity was the UNKNOWN class and gate ordering. The voting layer stays as a fallback for weaker models, but it is not claimed as a validated mechanism." },
        ],
      },
      {
        id: "evaluation",
        title: "How it was evaluated",
        blocks: [
          {
            kind: "list",
            items: [
              "Dataset: 208 failed payments generated from a seeded PRNG with known ground truth, so every decision can be scored counterfactually.",
              "Adversarial suite: four hostile cases that must all pass.",
              "Ablation: ranking purely by amount at stake captures nearly all of the advantage over arrival order - most of the gain is not the model.",
              "Variance: across 40 independently generated batches, the expected-value layer straddles zero at the 5th percentile, so no effect is claimed for it.",
              "Sensitivity: perturbing recovery priors by ±30% uniformly and ±50% per class moves the result by at most 3 points.",
            ],
          },
          { kind: "p", text: "The original hypothesis - a cost-aware policy keeps more revenue - turned out to be false under an unconstrained budget. The wrong version is recorded in FINDINGS.md and the claim was narrowed rather than tuned until it held." },
        ],
      },
      {
        id: "limits",
        title: "Limits",
        blocks: [
          {
            kind: "list",
            items: [
              "Data is synthetic, not a real merchant's book.",
              "Execution is simulated. The Razorpay client reads live state but refuses any key that is not rzp_test_.",
              "One model has been fully scored. Model choice should be a benchmark result, and only one data point exists.",
              "Not built: post-payment leak detection, multi-currency, real scheduling.",
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "retryright - README", href: "https://github.com/0xMoni/retryright" },
      { label: "FINDINGS.md - full research log", href: "https://github.com/0xMoni/retryright/blob/main/FINDINGS.md" },
    ],
  },

  {
    slug: "debug-squad",
    title: "Debug Squad",
    tagline: "Four AI agents that review Python code - and prove their fixes with real tests.",
    category: "Agentic AI · RAG · Developer tools",
    year: "2026",
    role: "Solo",
    problem:
      "LLM code review tends to sound confident whether or not the fix works. Debug Squad splits review across specialised agents and only calls a fix verified when generated tests actually ran in a sandbox and actually passed.",
    stack: ["Python", "LangChain", "LCEL", "ChromaDB", "Groq", "Ollama", "Pydantic", "pytest", "Docker", "Streamlit"],
    repo: "https://github.com/0xMoni/agentic-ai-code-debug",
    metrics: [
      { value: "4", label: "specialised agents", context: "Bug-Finder, Style/Lint, Fixer, Test-Writer - plus an Explainer." },
      { value: "≤ 3", label: "reflection attempts", context: "Fixer revises from real pytest output; hard-capped." },
      { value: "51", label: "indexed chunks", context: "Six original knowledge documents, 384-dim MiniLM embeddings in ChromaDB." },
    ],
    highlights: [
      "Intent router picks the workflow; only the selected agents are constructed.",
      "Retrieval is conditional, set by an (intent, agent) policy - and skipped retrievals log a reason.",
      "Every LLM call is an LCEL pipeline ending in a Pydantic parser that repairs malformed JSON.",
      "Generated tests run in Docker or a macOS seatbelt sandbox with no network.",
    ],
    preview: {
      kind: "flow",
      steps: [
        { label: "Code + request" },
        { label: "Intent router" },
        { label: "Agents" },
        { label: "Sandbox pytest" },
        { label: "Verified / Failed" },
      ],
    },
    sections: [
      {
        id: "agents",
        title: "The squad",
        blocks: [
          {
            kind: "table",
            head: ["Agent", "Job", "Tools"],
            rows: [
              ["Bug-Finder", "Logical errors, runtime risks, missing edge cases", "ast.parse, few-shot prompt"],
              ["Style/Lint", "Readability and maintainability", "Real Ruff output + retrieved style notes"],
              ["Fixer", "Corrected code; revises when tests fail", "Real pytest output"],
              ["Test-Writer", "pytest cases from the original code's intent", "Sandboxed test runner"],
            ],
          },
          { kind: "p", text: "Agents talk to each other through Pydantic models, never loose dicts or free text. That is what makes it a pipeline rather than four unrelated chat calls." },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        blocks: [
          {
            kind: "flow",
            caption: "Failed tests send the Fixer back with the actual pytest output - at most three times.",
            loop: { from: 5, to: 3, label: "tests fail → Fixer revises, at most 3 attempts" },
            steps: [
              { label: "User code", detail: "+ request" },
              { label: "Intent router", detail: "zero-shot, keyword fallback" },
              { label: "Selected agents", detail: "Bug-Finder, Style/Lint + conditional RAG" },
              { label: "Fixer", detail: "corrected code + diff" },
              { label: "Test-Writer", detail: "tests from original intent" },
              { label: "Sandbox pytest", detail: "no network, confined FS" },
              { label: "Report", detail: "Verified / Failed / Not yet verified" },
            ],
          },
          {
            kind: "table",
            head: ["Request", "Intent", "Agents that run"],
            rows: [
              ["“Find the bug in this code”", "Debugging", "Bug-Finder → Fixer"],
              ["“Improve readability”", "Style improvement", "Style/Lint → Fixer"],
              ["“Explain this code”", "Code explanation", "Explainer only"],
              ["“Generate edge-case tests”", "Test generation", "Test-Writer"],
              ["“Review and fix everything”", "Full review", "All four"],
            ],
            caption: "Intent is classified zero-shot through an LCEL chain, with a deterministic keyword matcher as fallback when the model is unavailable or returns something unparseable.",
          },
        ],
      },
      {
        id: "rag",
        title: "Conditional retrieval",
        blocks: [
          { kind: "p", text: "Retrieval is decided by a policy table keyed on (intent, agent) - not by the model. Style review pulls Python style notes; debugging pulls exception and edge-case notes; test generation pulls testing principles. Code explanation and the Fixer skip retrieval, because the code or the findings are already the whole input." },
          {
            kind: "list",
            items: [
              "Six original knowledge documents (~23 KB), chunked on heading boundaries with overlap into 51 chunks.",
              "Embedded locally with ChromaDB's ONNX all-MiniLM-L6-v2 (384 dimensions, no API key).",
              "Stored in a persistent collection with source, title, section and chunk-index metadata; searched by cosine distance, top 3.",
              "Skipped retrievals carry a reason, and the prompt inspector shows retrieved passages inside the real prompt - or their absence.",
            ],
          },
        ],
      },
      {
        id: "lcel",
        title: "LCEL and structured output",
        blocks: [
          {
            kind: "code",
            lang: "python",
            caption: "chains/lcel_chains.py - every LLM call goes through this shape",
            code: `self.prompt = ChatPromptTemplate.from_messages([
    SystemMessagePromptTemplate.from_template(system_prompt),
    HumanMessagePromptTemplate.from_template(user_template),
])
self.parser = RepairingPydanticParser(pydantic_object=output_model)

self.chain = self.prompt | self.model | self.parser`,
          },
          { kind: "p", text: "RepairingPydanticParser subclasses LangChain's PydanticOutputParser and overrides parse_result - not parse - because parse_result is what a Runnable actually calls inside a chain. That puts JSON salvage genuinely inside the pipeline instead of wrapped around it, which matters on small local models that frequently emit malformed JSON." },
        ],
      },
      {
        id: "verification",
        title: "Honest verification",
        blocks: [
          {
            kind: "list",
            items: [
              "Tests are written from the original code's intent, not from the Fixer's output - tests derived from the code under test would only confirm it.",
              "The same tests re-run on each revision; regenerating them would make a later pass meaningless.",
              "Verified only when tests executed and passed. Failed after three attempts. Not yet verified when the sandbox could not run - not a pass, and not a failure.",
            ],
          },
        ],
      },
      {
        id: "sandbox",
        title: "Running untrusted code",
        blocks: [
          { kind: "p", text: "Submitted code never runs inside the Streamlit process. The sandbox backend is chosen strongest-first:" },
          {
            kind: "list",
            items: [
              "Docker: --network none, read-only root filesystem, memory and CPU caps, noexec tmpfs, pids limit, all capabilities dropped, non-root user.",
              "macOS seatbelt (sandbox-exec): a per-run (deny default) profile with network denied and writes confined to one temp directory.",
              "Plain subprocess: limits and a timeout only. Never auto-selected, and every result it produces is labelled.",
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "agentic-ai-code-debug", href: "https://github.com/0xMoni/agentic-ai-code-debug" },
      { label: "GUIDE.md - full documentation", href: "https://github.com/0xMoni/agentic-ai-code-debug/blob/main/debug-squad/docs/GUIDE.md" },
    ],
  },

  {
    slug: "goirl",
    title: "goIRL",
    tagline: "Tech events across India, pulled from six sources every six hours.",
    category: "Data pipelines · Full-stack",
    year: "2025-26",
    role: "Solo - schema, ingestion, app and deployment",
    problem:
      "Hackathons and meetups in India are scattered across MLH, Lu.ma, Devfolio, Unstop, Meetup and Commudle, each with its own format. goIRL pulls them into one Postgres table on a schedule and makes them searchable by topic, city and date - and on a map.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "MapLibre GL", "GitHub Actions", "Vercel"],
    repo: "https://github.com/0xMoni/goIRL",
    live: "https://goirl-tau.vercel.app",
    metrics: [
      { value: "6", label: "sources ingested", context: "MLH, Lu.ma, Devfolio, Unstop, Meetup and Commudle, every six hours by a scheduled GitHub Actions workflow." },
      { value: "430", label: "events in the archive", context: "Upcoming + past events on the live site, November 2026." },
    ],
    highlights: [
      "Scheduled workflow runs six ingesters every six hours, geocodes new venues and archives dead links.",
      "Upserts on a (source, source_id) unique key keep re-runs idempotent.",
      "Geocoding cached in Postgres to stay inside Nominatim's 1 request/second limit.",
      "Magic-link auth, RSVPs, user submissions with admin moderation, and .ics calendar export.",
    ],
    preview: {
      kind: "image",
      src: "/projects/goirl/home.webp",
      alt: "goIRL's homepage: \"Log off. Show up.\", a button to see what's on this week, 230 upcoming events in 26 cities from six sources, and a collage of this week's event posters.",
      width: 2000,
      height: 1111,
      frame: "browser",
    },
    sections: [
      {
        id: "pipeline",
        title: "The ingestion pipeline",
        blocks: [
          {
            kind: "flow",
            caption: "Each step is a separate script, run in order by .github/workflows/ingest.yml. A failing source doesn't block the others.",
            steps: [
              { label: "MLH · Lu.ma · Devfolio · Unstop · Meetup · Commudle", detail: "six sources" },
              { label: "Scheduled ingest", detail: "GitHub Actions cron" },
              { label: "Normalise", detail: "cities, dates, online flag" },
              { label: "Upsert", detail: "unique (source, source_id)" },
              { label: "Geocode", detail: "cached, rate-limited" },
              { label: "Verify links", detail: "3-strike archive" },
              { label: "Search + filters", detail: "Next.js server components" },
            ],
          },
        ],
      },
      {
        id: "messy-data",
        title: "Handling inconsistent sources",
        blocks: [
          {
            kind: "list",
            items: [
              "Normalisation: each source spells cities differently and some only give free-text locations, so city names are normalised per source and online events are flagged rather than geocoded.",
              "Deduplication: Lu.ma is queried city by city and the same event can appear in several, so results are de-duplicated by id before writing.",
              "Idempotency: every source writes through an upsert on a (source, source_id) unique constraint, so re-running a day's ingest updates rows instead of duplicating them.",
              "Geocoding: venues without coordinates go through Nominatim at its 1 req/s limit, with results cached in a geocode_cache table keyed by a normalised query.",
              "Link rot: a cleanup step re-checks registration URLs and archives an event only after three consecutive failures, with an allow-list for large organisers.",
              "Isolation: each step runs with continue-on-error, so one source changing its API doesn't stop the rest.",
            ],
          },
        ],
      },
      {
        id: "product",
        title: "The product",
        blocks: [
          {
            kind: "image",
            src: "/projects/goirl/home.webp",
            alt: "goIRL's homepage: \"Log off. Show up.\", a button to see what's on this week, 230 upcoming events in 26 cities from six sources, and a collage of this week's event posters.",
            width: 2000,
            height: 1111,
            frame: "browser",
            caption: "The homepage, captured from the live site in December 2026.",
          },
          {
            kind: "list",
            items: [
              "Text search across title, description and organiser, combined with topic, city, mode and vibe filters held in the URL.",
              "Urgency signals - happening today, this weekend, closing soon - computed from start dates and deadlines.",
              "An interactive MapLibre GL map of in-person events with city shortcuts.",
              "Supabase magic-link auth, RSVPs, followed topics for a personalised feed, user-submitted events with admin moderation, and .ics export.",
            ],
          },
        ],
      },
      {
        id: "next",
        title: "What I'd improve",
        blocks: [
          {
            kind: "list",
            items: [
              "Move search into Postgres full-text search with a tsvector index as the archive grows.",
              "Cross-source deduplication - the same hackathon listed on both Devfolio and Lu.ma is currently two rows.",
              "Alerting when an ingest step fails or the schedule stops firing, rather than relying on continue-on-error.",
            ],
          },
        ],
      },
    ],
    sources: [{ label: "goIRL - scripts/, supabase/migrations/, .github/workflows/", href: "https://github.com/0xMoni/goIRL" }],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
