export interface SkillChecklistTier {
  id: string;
  title: string;
  items: Array<{ id: string; label: string }>;
}

export interface SkillTreeNodeSpec {
  id: string; // matches GoalItem.id
  categoryId: string;
  shortLabel: string;
  x: number;
  y: number;
  parents: string[]; // incoming graph connections (prerequisites / foundations)
  unlockHint?: string;
  tiers: SkillChecklistTier[];
}

export const SKILL_TREE_WORLD = {
  width: 1840,
  height: 1240,
};

function t(nodeId: string, tierIdx: number, title: string, labels: string[]): SkillChecklistTier {
  return {
    id: `${nodeId}-t${tierIdx}`,
    title,
    items: labels.map((label, idx) => ({
      id: `${nodeId}-t${tierIdx}-${idx + 1}`,
      label,
    })),
  };
}

export const SKILL_TREE_NODES: SkillTreeNodeSpec[] = [
  // ───────── PROGRAMMING PILLAR ─────────
  {
    id: 'dsa',
    categoryId: 'programming',
    shortLabel: 'DSA & C++ Contests',
    x: 200,
    y: 170,
    parents: [],
    tiers: [
      t('dsa', 1, 'Tier 1 · C++ STL, Arrays & Window Patterns', [
        'Master C++ vector, unordered_map, set/multiset, priority_queue & custom comparators',
        'Prefix sums, 2D prefix sums & difference array range updates',
        'Two-pointer inward & fast/slow invariants on sorted arrays',
        'Fixed & variable sliding window (exact-K via atMost(K) - atMost(K-1))',
        'Binary search lower_bound/upper_bound without off-by-one bugs',
        'Binary search on monotonic answer space (capacity, speed, kth element)',
      ]),
      t('dsa', 2, 'Tier 2 · Recursion, Trees, Heaps & Tries', [
        'Draw recursion call stack & clean base/inductive state transitions',
        'Backtracking subsets, combinations, permutations & N-Queens pruning',
        'Monotonic stack (next greater, histogram area, trap rain water)',
        'Monotonic deque sliding window maximum & Kadane variants',
        'Iterative + recursive DFS & BFS level-order / zigzag traversals',
        'BST validate/insert/delete, LCA (binary lifting), serialize & Trie prefix search',
      ]),
      t('dsa', 3, 'Tier 3 · Graphs, Shortest Paths & DSU', [
        'Grid/graph DFS & BFS (multi-source BFS, 0-1 BFS, shortest bridge)',
        'Cycle detection in directed (3-color) & undirected graphs + bipartite check',
        'Topological sort (Kahn BFS in-degree) & critical path ordering',
        'Disjoint Set Union (path compression + union by rank) & Kruskal MST',
        'Dijkstra with min-heap + reconstruct shortest paths',
        'Bellman-Ford negative cycle detection & Floyd-Warshall all-pairs',
      ]),
      t('dsa', 4, 'Tier 4 · Dynamic Programming, Range Queries & Contest Speed', [
        '1D DP: House Robber, Decode Ways, Coin Change & Jump Game states',
        '0/1 & Unbounded Knapsack + Subset Sum space-optimized 1D rolling array',
        'String DP: LCS, Edit Distance & Palindromic Substrings',
        'LIS in O(n log n) patience sorting & Interval/Buy-Sell Stock state machine DP',
        'Tree DP (rerooting/diameter) & Bitmask DP over small subsets',
        'Segment Tree / Fenwick BIT point update + range query template',
        'Complete 15+ timed rated contests with 48h Q3/Q4 cold upsolve log',
      ]),
    ],
  },
  {
    id: 'craft',
    categoryId: 'programming',
    shortLabel: 'Design, Tests & Debugging Craft',
    x: 500,
    y: 120,
    parents: [],
    tiers: [
      t('craft', 1, 'Tier 1 · Reading Production Codebases', [
        'Map entrypoints, request lifecycle & persistence layer of OSS repo #1 (e.g. SQLite/Astro)',
        'Map data structures & event loop of OSS repo #2 (e.g. Redis/Express/Tokio)',
        'Trace a non-trivial bug fix in git log to study design invariants',
        'Identify tight coupling vs clean boundary interfaces in an existing module',
      ]),
      t('craft', 2, 'Tier 2 · Automated Test Pyramid', [
        'Write fast, isolated deterministic unit tests with zero shared state',
        'Build boundary/integration tests covering storage, serialization & migrations',
        'Inject faults (timeouts, corrupt JSON, disk failure, race order) into tests',
        'Enforce pure domain logic separated cleanly from I/O adapters',
      ]),
      t('craft', 3, 'Tier 3 · Refactoring & Profiling Discipline', [
        'Eliminate duplicated state machines into parameterized table-driven helpers',
        'Profile CPU/memory bottleneck before tuning (measure, optimize, re-measure)',
        'Execute a multi-file subsystem refactor with 0 behavioral regressions',
        'Enforce strict static typing / lint rules with zero ignored errors',
      ]),
      t('craft', 4, 'Tier 4 · Observability & Root-Cause Debugging', [
        'Write structured logs carrying request IDs, durations & failure context',
        'Follow scientific debugging: reproduce -> bisect/narrow -> isolate root cause',
        'Write post-bug regression tests & one-page operational debug runbook',
        'Track error budgets & tail latency instead of averages alone',
      ]),
    ],
  },
  {
    id: 'rust',
    categoryId: 'programming',
    shortLabel: 'Low-Level Systems (C++/Rust)',
    x: 200,
    y: 410,
    parents: ['dsa'],
    tiers: [
      t('rust', 1, 'Tier 1 · Memory, Ownership & Pointers', [
        'Explain stack frames, heap allocation, padding, alignment & cache lines',
        'Master C++ RAII, smart pointers (unique/shared_ptr), move semantics & span',
        'Master Rust ownership, borrowing lifetimes, Result/Option & zero-cost abstractions',
        'Debug use-after-free & buffer overflows using AddressSanitizer & UndefinedBehaviorSanitizer',
        'Verify 0 bytes lost across complex loops under Valgrind / Leaks',
      ]),
      t('rust', 2, 'Tier 2 · POSIX, Concurrency & Async I/O', [
        'Write raw POSIX fork/exec/waitpid, dup2 pipes & signal handlers safely',
        'Understand virtual memory, page faults, mmap & zero-copy file I/O',
        'Build deadlock-free mutex, condvar, rwlock & bounded MPMC ring buffer queue',
        'Compare OS threads vs non-blocking epoll/kqueue event loop & Tokio futures',
      ]),
      t('rust', 3, 'Tier 3 · Build #1 & #2 From Scratch', [
        'Ship Unix Shell (pipelines, I/O redirection, background jobs, clean signals) OR custom bump/freelist allocator',
        'Pass full stress & leak test suite under ASan/Valgrind on Build #1',
        'Implement raw TCP socket framing + HTTP/1.1 parser & response encoder',
        'Ship concurrent async TCP/HTTP proxy or KV engine supporting keep-alive',
      ]),
      t('rust', 4, 'Tier 4 · Flamegraphs & Throughput Tuning', [
        'Capture CPU flamegraphs (perf / Instruments) under sustained wrk load',
        'Eliminate unnecessary heap allocations on hot request paths',
        'Hit 50k+ req/s with measured p50/p95/p99 latency published in repo README',
        'Inspect packet flow cleanly via tcpdump / Wireshark',
      ]),
    ],
  },
  {
    id: 'systems',
    categoryId: 'programming',
    shortLabel: 'Databases & DistSys (DDIA)',
    x: 500,
    y: 350,
    parents: ['dsa', 'rust'],
    tiers: [
      t('systems', 1, 'Tier 1 · SQL & Storage Engine Internals', [
        'Write fluent CTEs, window functions (ROW_NUMBER, LAG, SUM OVER) & lateral joins',
        'Read Postgres EXPLAIN (ANALYZE, BUFFERS): spot Seq Scan vs Index Scan vs Nested Loop',
        'Design composite B-Tree indexes matching leftmost-prefix + sort order',
        'Compare B-Tree vs LSM-Tree write amplification, compaction & read latency',
      ]),
      t('systems', 2, 'Tier 2 · Transactions, MVCC & Concurrency', [
        'Contrast Read Committed, Repeatable Read (Snapshot) & SERIALIZABLE anomalies',
        'Reproduce write skew & phantom reads locally and fix with SELECT FOR UPDATE / Serializable',
        'Trace Write-Ahead Logging (WAL), fsync checkpoints & crash recovery guarantees',
        'Solve classic Galvin concurrency problems without deadlock or starvation',
      ]),
      t('systems', 3, 'Tier 3 · Caching, Queues, Consensus & /incidents/', [
        'Implement Token Bucket / Sliding Window rate limiter in Redis Lua atomically',
        'Design Transactional Outbox + Idempotency Keys + Dead-Letter Queue retries',
        'Understand leader-follower replication lag, quorum reads/writes & Raft leader election',
        'Study 5 database/infra failures from /incidents/ (deadlocks, thundering herd, split-brain)',
        'Complete all 10 /incidents/ architecture teardowns with written mitigations',
      ]),
      t('systems', 4, 'Tier 4 · Stateful Backend Builds & Chaos Load Tests', [
        'Ship Backend #1: Rate-Limited API + Redis Cache + Outbox Worker DLQ',
        'Ship Backend #2: Idempotent ACID Double-Entry Ledger under concurrent contention',
        'Run k6/wrk load tests recording p99 latency, throughput & zero lost writes',
        'Inject node/Redis kill mid-flight and prove deterministic recovery',
      ]),
    ],
  },
  {
    id: 'typescript',
    categoryId: 'programming',
    shortLabel: 'Full-Stack TS & UI',
    x: 800,
    y: 130,
    parents: ['craft'],
    tiers: [
      t('typescript', 1, 'Tier 1 · Strict Type Contracts & Modeling', [
        'Enforce strict TypeScript (no implicit any, strictNullChecks, discriminated unions)',
        'Validate all external API payloads at runtime with schema guards',
        'Eliminate illegal states via explicit finite state types',
        'Keep 0 type errors across Astro check / tsc --noEmit on CI',
      ]),
      t('typescript', 2, 'Tier 2 · SSR, Signed Auth & Durable Storage', [
        'Build clean SSR/API routes returning structured HTTP codes & JSON errors',
        'Persist multi-user or single-owner state cleanly with conflict-safe migrations',
        'Implement signed cookie / session verification cleanly across SSR & Edge',
        'Separate shared pure business logic (src/lib) cleanly from view components',
      ]),
      t('typescript', 3, 'Tier 3 · Interactive UI, Optimistic State & A11y', [
        'Build zero-jank interactive controls (search, filter, inline mutations, undo)',
        'Support keyboard navigation, semantic landmarks, focus outlines & aria-live states',
        'Stream progressive responses cleanly (SSE / fetch stream) with abort handling',
        'Respect prefers-reduced-motion across every transition and keyframe',
      ]),
      t('typescript', 4, 'Tier 4 · Latency Budget & Zero-Flake E2E', [
        'Audit bundle size & eliminate unused client JS bloat',
        'Keep LCP fast (< 1.5s) and layout shift (CLS) at 0',
        'Add automated integration + E2E tests covering core user flows without timing flakes',
        'Verify Lighthouse Accessibility & Best Practices >= 95 in production',
      ]),
    ],
  },
  {
    id: 'security',
    categoryId: 'programming',
    shortLabel: 'Security, Auth & Net',
    x: 800,
    y: 340,
    parents: ['systems', 'typescript'],
    tiers: [
      t('security', 1, 'Tier 1 · Network, DNS & TLS Internals', [
        'Trace DNS lookup -> TCP 3-way handshake -> TLS 1.3 key exchange via curl -v & openssl',
        'Distinguish symmetric vs asymmetric crypto, HMAC signatures & SHA-256 hashing',
        'Configure strict HSTS, Content-Security-Policy, X-Frame-Options & SameSite cookies',
        'Explain SNI, ALPN, HTTP/2 multiplexing & connection pooling',
      ]),
      t('security', 2, 'Tier 2 · Auth, Sessions, OAuth & RBAC', [
        'Enforce HttpOnly + Secure + SameSite cookies alongside CSRF protection',
        'Implement OAuth 2.0 + PKCE login flow end-to-end safely',
        'Enforce fine-grained object-level RBAC on every private API route & file stream',
        'Use constant-time comparison for signatures, tokens & API keys',
      ]),
      t('security', 3, 'Tier 3 · Hands-On OWASP Top 10 Exploitation Labs', [
        'Lab: Stored & Reflected XSS -> mitigate with contextual escaping & strict CSP',
        'Lab: SQL Injection & NoSQL Injection -> lock down parameterized queries',
        'Lab: IDOR / Broken Access Control -> enforce server-side ownership checks everywhere',
        'Lab: SSRF & Path Traversal -> canonicalize paths & block internal metadata CIDRs',
      ]),
      t('security', 4, 'Tier 4 · Threat Modeling & Live Security Audit', [
        'Map trust boundaries, attacker capabilities & blast radius via STRIDE',
        'Audit secret hygiene across git history, .env handling & CI logs',
        'Run dependency vulnerability & header scan across live deployed domain',
        'Publish written Threat Model & Access Control architecture teardown',
      ]),
    ],
  },
  {
    id: 'ai-engineering',
    categoryId: 'programming',
    shortLabel: 'AI Systems & Evals',
    x: 1080,
    y: 160,
    parents: ['systems', 'typescript'],
    tiers: [
      t('ai-engineering', 1, 'Tier 1 · Production Python & Typed LLM Services', [
        'Master uv, pytest, ruff & strict async FastAPI + Pydantic v2 models',
        'Build idempotent LLM client wrappers with exponential backoff, timeouts & token metering',
        'Enforce deterministic JSON / schema-validated structured outputs with repair fallbacks',
        'Stream token/event updates cleanly to frontend over SSE',
      ]),
      t('ai-engineering', 2, 'Tier 2 · Hybrid RAG Pipeline', [
        'Design structure-aware chunking preserving headings, code blocks & metadata filters',
        'Combine dense vector similarity + sparse BM25 lexical search via Reciprocal Rank Fusion',
        'Add cross-encoder reranking stage on top-25 candidates down to top-5 context',
        'Enforce clickable inline source citations & abstain when retrieval confidence is low',
      ]),
      t('ai-engineering', 3, 'Tier 3 · MCP Tools & Bounded Agent Loops', [
        'Build a custom Model Context Protocol (MCP) server exposing typed tools & resources',
        'Enforce strict loop step caps, tool validation & injection defenses in agent orchestration',
        'Persist readable execution traces for every reasoning step and tool call',
        'Support human-in-the-loop confirmation before destructive side effects',
      ]),
      t('ai-engineering', 4, 'Tier 4 · Quantitative Golden Eval Harness', [
        'Curate 50+ real edge-case golden queries (clean hits, tricky multi-hop & unanswerables)',
        'Measure Retrieval Recall@5, MRR, Answer Faithfulness & Citation Accuracy automatically',
        'Gate prompt/chunking changes behind eval CI comparing latency (p95) & token cost',
        'Log real production failure clusters into regression eval cases weekly',
      ]),
    ],
  },
  {
    id: 'certs',
    categoryId: 'programming',
    shortLabel: 'OSS PRs & Prod Ops',
    x: 500,
    y: 540,
    parents: ['rust', 'systems'],
    tiers: [
      t('certs', 1, 'Tier 1 · Linux & Production Diagnostics', [
        'Navigate logs cleanly with journalctl, jq, awk, rg & tail -F pipelines',
        'Diagnose processes, open sockets & hung syscalls via ss, lsof, strace & htop',
        'Automate recurring maintenance cleanly with systemd timers / cron + alerts',
        'Harden SSH, ufw firewall rules & least-privilege service accounts',
      ]),
      t('certs', 2, 'Tier 2 · Containers, Reverse Proxy & CI/CD', [
        'Write minimal multi-stage Dockerfiles (non-root user, clean layer caching)',
        'Orchestrate multi-service Compose stack (App + DB + Redis + Caddy/Nginx TLS)',
        'Enforce lint, typecheck & full unit/integration tests on GitHub Actions PR gate',
        'Automate encrypted backups & test a cold restore from scratch',
      ]),
      t('certs', 3, 'Tier 3 · External Open-Source Reading & PR #1', [
        'Clone a real active OSS repo, build from source & run its full test suite locally',
        'Reproduce an open issue cleanly with a minimal failing test case',
        'Open PR #1 solving the root cause, iterate crisply on maintainer feedback & get merged',
      ]),
      t('certs', 4, 'Tier 4 · Second Merged PR & Production Runbook', [
        'Ship Merged PR #2 (feature, perf win, or bugfix with benchmarks/tests)',
        'Wire live health checks, error alerting & uptime probes for your production host',
        'Publish 1-page Incident & Recovery Runbook alongside deployment config',
      ]),
    ],
  },

  // ───────── GATE PILLAR ─────────
  {
    id: 'gate-air',
    categoryId: 'gate',
    shortLabel: 'GATE 2028 AIR < 100',
    x: 1100,
    y: 410,
    parents: ['dsa', 'systems', 'rust'],
    tiers: [
      t('gate-air', 1, 'Tier 1 · Mathematical Foundations (25+ marks core)', [
        'Discrete Math: Propositional/Predicate Logic, Sets, Relations & Posets/Lattices',
        'Combinatorics: Pigeonhole, Inclusion-Exclusion, Recurrences & Generating Functions',
        'Graph Theory: Planarity, Euler/Hamilton, Connectivity, Matching & Coloring',
        'Linear Algebra: Rank, Eigenvalues, System Consistency & Matrix Decompositions',
        'Calculus & Probability: Bayes Theorem, Distributions (Binomial/Poisson/Normal), Variance',
        'Digital Logic: K-Maps, Combinational Mux/Adders, Flip-Flops, Counters & IEEE-754',
      ]),
      t('gate-air', 2, 'Tier 2 · Core Systems (COA, OS, DBMS, CN)', [
        'COA: Pipelining Hazards, Cache Mapping/Miss Penalty, Virtual Address Translation',
        'OS: CPU Scheduling, Semaphores/Deadlocks (Banker), Paging/TLB/Thrashing & Disk Scheduling',
        'DBMS: ER-to-Relational, Functional Dependencies, BCNF/3NF, RA/SQL, B+Trees & Lock/Timestamp Serializability',
        'Computer Networks: IPv4/CIDR Subnetting, Sliding Window/Stop-Wait, TCP Congestion/Flow, Routing & ARP/DNS',
      ]),
      t('gate-air', 3, 'Tier 3 · C/DS, Algorithms, TOC & Compiler', [
        'C Pointers, Recursion Tracing, Arrays, Linked Lists, Stacks/Queues & Binary Heaps',
        'Asymptotics, Recurrence Master Theorem, Divide & Conquer, Greedy & Shortest Paths/MST',
        'TOC: DFA/NFA Minimization, Pumping Lemma, CFG, PDA & Decidability/Undecidability',
        'Compiler: Lexical Analysis, LL(1)/LR(0)/SLR/LALR Parsing, SDT & Three-Address Liveness/DAG',
        'General Aptitude + 15-Year GATE CS PYQ First Full Pass with Error Notebook',
      ]),
      t('gate-air', 4, 'Tier 4 · Timed Mock Engine & Rank Calibration', [
        'Complete Subject-wise Tests across all 11 subjects targeting >= 75% accuracy',
        'Eliminate silly calculation / virtual-calculator errors via error log tags',
        'Complete Full Mocks #1–#5 (analyze every wrong + skipped question within 24h)',
        'Complete Full Mocks #6–#10 hitting >= 75 marks consistently (stretch 85+)',
      ]),
    ],
  },

  // ───────── PROJECTS & LIFE PILLAR ─────────
  {
    id: 'fullstack',
    categoryId: 'projects',
    shortLabel: 'Signature Full-Stack App',
    x: 1360,
    y: 160,
    parents: ['typescript', 'systems', 'security'],
    tiers: [
      t('fullstack', 1, 'Tier 1 · Problem Spec & Relational Schema', [
        'Pick one clear, urgent problem worth solving deeply in public',
        'Design normalized Postgres / SQLite schema + explicit indexes & foreign keys',
        'Sketch 3 core screens with crisp empty, loading, populated & error states',
      ]),
      t('fullstack', 2, 'Tier 2 · Core Backend, Auth & Mutations', [
        'Implement authenticated multi-route API with input validation & RBAC checks',
        'Add optimistic client feedback + server persistence + clean undo/delete paths',
        'Write integration tests protecting auth, permissions & critical write flows',
      ]),
      t('fullstack', 3, 'Tier 3 · Live Deployment & Observability', [
        'Deploy custom domain with HTTPS, automated backups & structured error logging',
        'Run real Lighthouse & E2E smoke test pass against live URL',
        'Publish concise architecture + schema walkthrough README',
      ]),
      t('fullstack', 4, 'Tier 4 · Strangers Using It Weekly', [
        'Onboard 10+ non-friend users and record where they hesitate or drop off',
        'Fix top 5 UX friction points discovered in real sessions',
        'Verify sustained multi-week active usage telemetry',
      ]),
    ],
  },
  {
    id: 'ai-project',
    categoryId: 'projects',
    shortLabel: 'Benchmarked AI Product',
    x: 1360,
    y: 360,
    parents: ['ai-engineering'],
    tiers: [
      t('ai-project', 1, 'Tier 1 · Workflow Validation Before Models', [
        'Interview 5+ real target users to pinpoint tedious high-value cognitive pain',
        'Confirm AI adds genuine 10x leverage over static scripts/templates',
        'Define clear accuracy, latency & unit-cost targets up front',
      ]),
      t('ai-project', 2, 'Tier 2 · Core Retrieval / Agent Engine v1', [
        'Implement end-to-end ingestion, hybrid search + tool calls cleanly',
        'Add source citations, confidence indicators & inspectable trace view',
        'Gracefully handle rate limits, context overflow & partial failures',
      ]),
      t('ai-project', 3, 'Tier 3 · Evals & Production Instrumentation', [
        'Attach 40+ case golden eval benchmark proving accuracy beats baseline',
        'Track per-request latency, token cost & thumb-up/correction rate live',
        'Set spend caps + abuse rate limiting on public deployment',
      ]),
      t('ai-project', 4, 'Tier 4 · Real Retention & Failure-Driven Fixes', [
        'Launch publicly and convert first weekly returning power users',
        'Turn real user failure logs directly into new eval regression cases',
        'Publish reproducible benchmark scorecard alongside live product',
      ]),
    ],
  },
  {
    id: 'real-users',
    categoryId: 'projects',
    shortLabel: '5–10 Real-User Wins',
    x: 1620,
    y: 240,
    parents: ['fullstack', 'ai-project'],
    tiers: [
      t('real-users', 1, 'Tier 1 · Shadowing & Friction Hunting', [
        'Observe 5 real people (students, doctors, shop owners, founders) doing tedious tasks',
        'Observe 5 more workflows without pitching anything — write down exact time/money wasted',
        'Score pain urgency x willingness to adopt immediately',
      ]),
      t('real-users', 2, 'Tier 2 · First 3 Delivered Solutions', [
        'Solve Problem #1 end-to-end and verify user uses it unprompted next week',
        'Solve Problem #2 eliminating manual spreadsheet/copy-paste drudgery',
        'Solve Problem #3 and collect concrete hours or rupees saved',
      ]),
      t('real-users', 3, 'Tier 3 · Scaling Proof (Problems #4–#5)', [
        'Deliver Solution #4 with zero-touch onboarding docs',
        'Deliver Solution #5 verified by a repeat stranger/customer',
        'Document measurable before/after outcomes on /ambition/',
      ]),
      t('real-users', 4, 'Tier 4 · Stretch toward 10 Verified Wins', [
        'Ask every helped user: "What is the next ugliest problem on your desk?"',
        'Cross 7+ verified solutions shipped',
        'Cross 10 documented real-world impact wins',
      ]),
    ],
  },
  {
    id: 'internships',
    categoryId: 'projects',
    shortLabel: 'High-Bar Internships',
    x: 1360,
    y: 570,
    parents: ['dsa', 'fullstack', 'security'],
    tiers: [
      t('internships', 1, 'Tier 1 · Proof-of-Work Portfolio & Resume', [
        'Craft 1-page ATS-clean LaTeX resume leading with quantified engineering metrics',
        'Include live URLs, load-test benchmarks & clean GitHub repos for top 3 projects',
        'Get resume torn apart & refined by 3+ working senior engineers',
      ]),
      t('internships', 2, 'Tier 2 · Targeted Outreach & Referrals', [
        'Curate 40 high-bar engineering teams (startups + top product orgs)',
        'Send 15 tailored cold notes mentioning a genuine technical observation/PR/bug',
        'Send 15 more warm/alumni referral requests attaching proof-of-work links',
      ]),
      t('internships', 3, 'Tier 3 · Technical Interview Calibration', [
        'Clear 3 timed C++ DSA mock interviews thinking aloud cleanly',
        'Defend architecture, DB choices & failure modes of own systems in 2 mocks',
        'Prep tight STAR stories covering hardest bugs & ownership moments',
      ]),
      t('internships', 4, 'Tier 4 · Offer & High-Ownership Delivery', [
        'Land engineering internship offer through merit & proof',
        'Ship meaningful production code in first 14 days on the team',
        'Earn glowing manager review & pre-placement leverage',
      ]),
    ],
  },
  {
    id: 'startups',
    categoryId: 'projects',
    shortLabel: '6 Venture Experiments',
    x: 1620,
    y: 470,
    parents: ['real-users', 'ai-project'],
    tiers: [
      t('startups', 1, 'Tier 1 · Opportunity Pipeline & Hypothesis Kit', [
        'Log 25 painful market niches in a live opportunity notebook',
        'Define 2-week test rubric: ICP, channel, crisp landing page & activation signal',
      ]),
      t('startups', 2, 'Tier 2 · Experiments #1–#3 (Ship Fast, Learn Real)', [
        'Experiment #1: build landing/prototype in <= 7 days, put in front of 20 ICPs, log honest verdict',
        'Experiment #2: test distinct pricing/workflow bet with direct DM/community launch',
        'Experiment #3: test distribution channel first before writing heavy backend',
      ]),
      t('startups', 3, 'Tier 3 · Experiments #4–#6 (Sharper Signal)', [
        'Experiment #4: double down on repeatable willingness-to-pay signal',
        'Experiment #5: run concierge manual MVP validating retention over 14 days',
        'Experiment #6: sharpen positioning based on prior 5 postmortems',
      ]),
      t('startups', 4, 'Tier 4 · Pull Signal -> Double Down', [
        'Kill dead experiments ruthlessly without sunk-cost bias',
        'Identify clear #1 traction bet with organic user pull & retention cohort',
        'Build focused 90-day roadmap around the winning wedge',
      ]),
    ],
  },
  {
    id: 'shipped',
    categoryId: 'life',
    shortLabel: '2 Public Products Shipped',
    x: 1620,
    y: 710,
    parents: ['fullstack', 'startups'],
    tiers: [
      t('shipped', 1, 'Tier 1 · Product #1 From Repo to Public URL', [
        'Scope tightly -> cut nice-to-haves -> polish core loop in <= 3 weeks',
        'Write clear landing headline, GIF/video demo & 30-second onboarding',
        'Launch publicly (HN/X/Reddit/communities) with open feedback form',
      ]),
      t('shipped', 2, 'Tier 2 · Real Usage & Iteration on #1', [
        'Cross 20+ real external users outside personal network',
        'Ship 2 rapid release cycles fixing top 5 reported friction points',
        'Instrument basic retention / daily utility metrics cleanly',
      ]),
      t('shipped', 3, 'Tier 3 · Product #2 Launch', [
        'Apply distribution lessons from #1 up front for Product #2',
        'Launch #2 with durable SEO/share loop & documented pricing/value',
      ]),
      t('shipped', 4, 'Tier 4 · Compounding Portfolio Proof', [
        'Maintain live uptime & public changelog across both products',
        'Convert real-world users across both tools into testimonials / revenue',
      ]),
    ],
  },
  {
    id: 'offer',
    categoryId: 'life',
    shortLabel: 'Career Offer 30–50 LPA',
    x: 1360,
    y: 800,
    parents: ['dsa', 'systems', 'internships'],
    tiers: [
      t('offer', 1, 'Tier 1 · Technical Signal Stack', [
        'Pass 300+ calibrated DSA benchmark + consistent timed contest rating',
        'Have 2 flagship deployed systems/AI builds with benchmark numbers on CV',
        'Complete high-ownership internship / verified real-user traction proof',
      ]),
      t('offer', 2, 'Tier 2 · Systems Design & Architecture Rounds', [
        'Master HLD rounds: URL shortener, rate limiter, chat, feed & payment ledger',
        'Master LLD rounds: clean SOLID class APIs, state machines & concurrency safety',
        'Complete 10+ timed system design + coding mock interviews with crisp feedback',
      ]),
      t('offer', 3, 'Tier 3 · Pipeline, Execution & Loops', [
        'Run focused interview sprints across top-bar engineering companies',
        'Debrief every round immediately and patch identified weak patterns within 48h',
      ]),
      t('offer', 4, 'Tier 4 · Competing Offers & Negotiation', [
        'Generate competing offers instead of optimizing prematurely for one',
        'Negotiate calmly using benchmarks, market data & shipped leverage (>= 30 LPA -> 50 LPA stretch)',
      ]),
    ],
  },
  {
    id: 'earnings',
    categoryId: 'life',
    shortLabel: 'Independent Earnings ₹1L',
    x: 1620,
    y: 960,
    parents: ['real-users', 'shipped'],
    tiers: [
      t('earnings', 1, 'Tier 1 · Clear Paid Offer & Pricing', [
        'Package a high-value micro-product, automation tool, or engineering sprint offer',
        'Publish transparent pricing, deliverables & Stripe/Razorpay/UPI invoice link',
      ]),
      t('earnings', 2, 'Tier 2 · First ₹10,000 From Strangers', [
        'Close First Paid Customer (#1) solving a concrete pain point cleanly',
        'Deliver fast enough that the client refers another customer',
        'Cross ₹10,000 verified independent earnings',
      ]),
      t('earnings', 3, 'Tier 3 · Cross ₹50,000 Milestone', [
        'Standardize onboarding templates/code to raise effective hourly margin',
        'Cross ₹25,000 -> raise rates 25% on next client cohort',
        'Cross ₹50,000 cumulative independent revenue',
      ]),
      t('earnings', 4, 'Tier 4 · ₹1,00,000 Compounding Engine', [
        'Build recurring retainer or paid product tier alongside project revenue',
        'Cross ₹1,00,000 total verified independent earnings cleanly',
      ]),
    ],
  },

  // ───────── ATHLETICS PILLAR ─────────
  {
    id: 'pushups',
    categoryId: 'athletics',
    shortLabel: '100 Unbroken Push-Ups',
    x: 170,
    y: 720,
    parents: [],
    tiers: [
      t('pushups', 1, 'Tier 1 · Strict Form & Elbow Alignment', [
        'Lock hollow-body plank tension (no sagging hips) for 60s clean',
        'Film set verifying 45-deg elbow tuck + full chest touch to floor + full lockout',
        'Do 2x/wk band facepulls / external rotations so shoulders balance pressing',
        'Hit 25 unbroken strict chest-to-floor reps',
      ]),
      t('pushups', 2, 'Tier 2 · Grease the Groove (GtG) Daily Engine', [
        'Run 5–6 crisp sub-max sets/day at ~45% max reps never near failure',
        'Hit a 120+ rep daily total volume week without tendon soreness',
        'Hit 50 continuous crisp reps in a single fresh test',
      ]),
      t('pushups', 3, 'Tier 3 · Lactate Tolerance & Pacing', [
        'Run EMOM ladders (e.g. 12 reps every minute x 10 min = 120 quality reps)',
        'Test deficit push-ups to increase bottom-range pressing power',
        'Cross 75 unbroken strict push-ups',
      ]),
      t('pushups', 4, 'Tier 4 · 100 Unbroken Peak Test', [
        'Taper daily GtG volume for 4 days ahead of test day',
        'Manage breathing rhythm cleanly from rep 60 onward (fast concentric, brief top reset)',
        'Lock 100 unbroken clean full-ROM push-ups on video',
      ]),
    ],
  },
  {
    id: 'bench',
    categoryId: 'athletics',
    shortLabel: 'Bench Press 100 kg',
    x: 420,
    y: 670,
    parents: ['pushups'],
    tiers: [
      t('bench', 1, 'Tier 1 · Competition Arch, Leg Drive & Pause', [
        'Set repeatable eye-under-bar grip width & depress/retract scapulae into bench',
        'Maintain heels planted & steady leg drive toward head without lifting glutes',
        'Use deliberate 1-second chest pause on top working sets (kill bounce)',
        'Clear 80 kg clean 1-second paused single',
      ]),
      t('bench', 2, 'Tier 2 · Hypertrophy Volume (75%–82.5%)', [
        'Run consistent 2x–3x/week bench frequency + 2 heavy triceps/upper-back accessories',
        'Build clean 5-rep volume baseline: hit 75 kg x 5 -> 80 kg x 5',
        'Hit 82.5 kg x 5 clean competition grip (Est ~96 kg 1RM!)',
      ]),
      t('bench', 3, 'Tier 3 · Heavy Neural Singles (85 kg → 95 kg)', [
        'Introduce Spoto press / Pin press at sticking point 2 inches off chest',
        'Use micro-plates (+2.5 kg jumps) cleanly instead of greedy 5–10 kg leaps',
        'Lock out 90 kg clean single with confident bar speed',
        'Lock out 95 kg heavy neural single under safeties',
      ]),
      t('bench', 4, 'Tier 4 · Two-Plate 100 kg Milestone', [
        'Deload fatigue cleanly 5–7 days before max attempt',
        'Eat calorie/protein maintenance+, sleep 8h & enlist trustworthy spotter',
        'Lock out clean 100 kg (25+15 or 20+20 per side) two-plate bench PR',
      ]),
    ],
  },
  {
    id: 'deadlift',
    categoryId: 'athletics',
    shortLabel: 'Deadlift 160–180 kg',
    x: 680,
    y: 670,
    parents: [],
    tiers: [
      t('deadlift', 1, 'Tier 1 · Wedge, Slack Pull & Bracing', [
        'Set mid-foot bar alignment consistently (~1 inch from shins at stand)',
        'Master 360-degree Valsalva abdominal brace + lats tucked before floor break',
        'Eliminate grip-and-rip slack snap — pull audible click out of bar pre-lift',
        'Solidify 140 kg x 3 clean reset reps with flat lumbar spine',
      ]),
      t('deadlift', 2, 'Tier 2 · Closing the 150 → 160 kg Gap', [
        'Train paused deadlifts 1-inch off floor & RDLs (100–120 kg) for posterior chain',
        'Strengthen double-overhand / hook / mixed grip cleanly on heavy top singles',
        'Pull 155 kg cleanly off floor with crisp knee/hip lockout',
        'Lock out 160 kg primary deadlift target PR cleanly',
      ]),
      t('deadlift', 3, 'Tier 3 · CNS Management & Volume Blocks', [
        'Keep heavy pulling to 1x–2x/week with RIR 1–2 backoff triples',
        'Track lower-back recovery, sleep & hamstrings mobility carefully',
        'Pull 165 kg -> 170 kg smooth singles',
      ]),
      t('deadlift', 4, 'Tier 4 · Four-Plate 180 kg Stretch', [
        'Hit 155 kg x 3–5 rep base in peaking block',
        'Lock out 180 kg four-plate stretch pull cleanly',
      ]),
    ],
  },
  {
    id: 'calisthenics',
    categoryId: 'athletics',
    shortLabel: 'Handstand & Muscle-Up',
    x: 170,
    y: 960,
    parents: ['pushups'],
    tiers: [
      t('calisthenics', 1, 'Tier 1 · Wrists, Scapula & Wall Handstand', [
        'Do 8-min wrist prep + shoulder flexion overhead mobility every practice session',
        'Hold 60s chest-to-wall hollow-body handstand with ribs tucked & pointed toes',
        'Master safe pirouette bail cleanly before away-from-wall kicks',
        'Practice heel-pulls / toe-pulls off wall using finger camber pressure',
      ]),
      t('calisthenics', 2, 'Tier 2 · Freestanding Equilibrium (0s → 15s)', [
        'Log 10 clean 3–5s freestanding handstand balances from gentle scissor/tuck entry',
        'Hold 10s clean freestanding handstand repeatedly across multiple sets',
        'Hold 15s steady freestanding line without banana-back arch',
      ]),
      t('calisthenics', 3, 'Tier 3 · Strict C2B Pulling Power', [
        'Complete 10 strict dead-hang pull-ups -> build to 12 strict chest-to-bar reps',
        'Add weighted pull-ups (+10 -> +20 kg x 5) for explosive bar clearance speed',
        'Master false-grip hang stamina + deep straight-bar dips below nipple line',
      ]),
      t('calisthenics', 4, 'Tier 4 · Strict Bar Muscle-Up Unlock', [
        'Drill banded slow negative bar muscle-ups controlling false-grip turnover',
        'Pull explosively in slight C-arc from dead hang toward lower ribs',
        'Complete 1 clean strict bar muscle-up without excessive kipping',
      ]),
    ],
  },
  {
    id: 'five-k',
    categoryId: 'athletics',
    shortLabel: '5 km Sub-18:00',
    x: 420,
    y: 900,
    parents: [],
    tiers: [
      t('five-k', 1, 'Tier 1 · Aerobic Base & Sub-22:00 (23:45 Baseline)', [
        'Run 3–4 days/week keeping 80% mileage conversational Zone 2 (6:00–6:20 /km)',
        'Add 4x80m relaxed neuromuscular strides after 2 easy runs weekly',
        'Build steady weekly volume safely from ~15 km -> 30+ km/week',
        'Run 5 km race effort under 22:00 (4:24 /km)',
      ]),
      t('five-k', 2, 'Tier 2 · Lactate Threshold & Sub-20:00', [
        'Run weekly 20–25 min threshold tempo (~4:10–4:25 /km comfortably hard)',
        'Run 4–5x1000m intervals @ target pace with 90s jog recovery',
        'Do calf/Achilles eccentric raises + single-leg hops 2x/wk for tendon stiffness',
        'Break 20:00 (4:00 /km) on track or certified flat course',
      ]),
      t('five-k', 3, 'Tier 3 · VO2max Economy & Sub-19:00', [
        'Increase aerobic mileage sustainably to 40–50 km/week',
        'Run 5x1km @ 3:45/km & 8x400m @ 3:25/km speed sessions cleanly',
        'Master negative-split pacing (never blow up in km 1–2)',
        'Break 19:00 (3:48 /km)',
      ]),
      t('five-k', 4, 'Tier 4 · Sub-18:00 Peak Block (17:00 Stretch)', [
        'Complete peak 5-day mini-taper before fast cooler-morning race',
        'Lock 3:36/km metronome splits across km 1–4 and kick hard last 1k',
        'Break 18:00 officially (3:36 /km) — chase 17:00 stretch',
      ]),
    ],
  },
  {
    id: 'ultra',
    categoryId: 'athletics',
    shortLabel: '50 km Ultra Distance',
    x: 680,
    y: 900,
    parents: ['five-k'],
    tiers: [
      t('ultra', 1, 'Tier 1 · Tendon Durability & Half Marathon (21.1 km)', [
        'Maintain 35–45 km consistent weekly volume on mixed road/trail surfaces',
        'Nail long-run shoe rotation, anti-chafe routine & hydration belt fit',
        'Complete 21.1 km Half Marathon comfortably at aerobic Zone 2 effort',
      ]),
      t('ultra', 2, 'Tier 2 · Gut Fueling & 32 km Dress Rehearsal', [
        'Train gut absorption every long run: hit 60g carbs/hr + 500mg sodium/L',
        'Complete back-to-back weekend long runs (e.g. 22 km Sat + 14 km Sun on tired legs)',
        'Run 32 km test cleanly without hitting an energy bonk at km 28',
      ]),
      t('ultra', 3, 'Tier 3 · Full Marathon (42.2 km)', [
        'Peak weekly mileage at 60–75 km across healthy build cycles',
        'Execute disciplined slow first half during 42.2 km run',
        'Finish full 42.2 km Marathon strong on your feet',
      ]),
      t('ultra', 4, 'Tier 4 · 50 km Single Ultra Completion', [
        'Taper volume 14 days pre-ultra keeping brief crisp shakeouts',
        'Set checkpoint fueling/salt alarms every 25 minutes from minute 20',
        'Cross 50 km single continuous ultra distance healthy & proud',
      ]),
    ],
  },
  {
    id: 'swimming',
    categoryId: 'athletics',
    shortLabel: '400m Deep Freestyle',
    x: 420,
    y: 1110,
    parents: [],
    tiers: [
      t('swimming', 1, 'Tier 1 · Coach Setup & Water Comfort (Sessions 1–6)', [
        'Enroll with qualified swim coach & lock consistent 2x/week pool schedule',
        'Master relaxed face-in-water steady bubble exhales (zero breath-holding panic)',
        'Master effortless back-float & streamlined push-off glide from wall',
        'Complete 2-minute calm water treading in chest/deep water',
      ]),
      t('swimming', 2, 'Tier 2 · Alignment, Kick & Bilateral Breathing', [
        'Learn compact flutter kick from hips (not stiff cycling knees)',
        'Rotate torso side-to-side on axis cleanly rather than swimming flat',
        'Learn low single-goggle-in-water side breath (every 2 or 3 strokes smoothly)',
        'Complete catch-up drill cleanly for 25m lengths',
      ]),
      t('swimming', 3, 'Tier 3 · Continuous 100m Clean Freestyle', [
        'Swim 25m without touching floor or pausing at effortless tempo',
        'Link 50m relaxed continuous freestyle managing heart rate calmly',
        'Complete 100m (4x25m or 2x50m) continuous freestyle cleanly in deep end',
      ]),
      t('swimming', 4, 'Tier 4 · 400m Confident Deep-Water Endurance', [
        'Log 15+ total coached sessions building smooth stroke length per breath',
        'Swim 200m non-stop cleanly pacing smooth controlled exhale',
        'Reach 24 pool sessions & swim 400m continuous freestyle comfortably in deep water',
      ]),
    ],
  },

  // ───────── SKILLS PILLAR ─────────
  {
    id: 'humanities',
    categoryId: 'skills',
    shortLabel: 'History & Psych Books',
    x: 940,
    y: 660,
    parents: [],
    tiers: [
      t('humanities', 1, 'Tier 1 · Lock Canon & Active Reading Habit', [
        'Finalise balanced 12-book canon across History, Psychology, Philosophy & Strategy',
        'Finish active book #1 (The 7 Habits) capturing core Circle-of-Control mental models',
        'Lock daily 25-min undistracted reading ritual with margin annotations',
        'Set consistent synthesis template (Core Thesis · Evidence · Objections · Action Rule)',
      ]),
      t('humanities', 2, 'Tier 2 · First 6 Books & Written Syntheses', [
        'Publish written Book Synthesis #1 and #2 in /interests/',
        'Publish written Book Synthesis #3 and #4 extracting behavioral incentives',
        'Publish written Book Synthesis #5 and #6 linking historical cycles to modern builders',
      ]),
      t('humanities', 3, 'Tier 3 · Second Wave (Books #7–#10)', [
        'Read & synthesize Book #7 and #8 on cognitive biases & decision making',
        'Read & synthesize Book #9 on institutional rise/decline or geopolitics',
        'Read & synthesize Book #10 connecting philosophy directly to engineering ethics',
      ]),
      t('humanities', 4, 'Tier 4 · 12-Book Cross-Linked Lattice', [
        'Complete Book #11 and Book #12 written syntheses cleanly',
        'Audit 3 mental models applied in real life over past 6 months',
        'Publish master "12 Books & Operating Principles" index essay on Raj\'s Corner',
      ]),
    ],
  },
  {
    id: 'communication',
    categoryId: 'skills',
    shortLabel: 'Essays & Camera Talks',
    x: 940,
    y: 870,
    parents: ['humanities'],
    tiers: [
      t('communication', 1, 'Tier 1 · Clear Written Argumentation', [
        'Apply BLUF (Bottom Line Up Front) + zero-fluff sentence editing pass',
        'Publish Technical Essays / Architecture Notes #1–#4 on Raj\'s Corner',
        'Publish Essays #5–#8 earning constructive critique from sharp peers',
      ]),
      t('communication', 2, 'Tier 2 · Camera Clarity & Delivery Audit', [
        'Record 5-min unscripted technical explainers #1–#4 on camera',
        'Re-watch recordings counting filler words ("um/like"), eye contact & pausing',
        'Record Talks #5–#8 refining pacing, vocal projection & crisp whiteboard/diagram flow',
      ]),
      t('communication', 3, 'Tier 3 · Depth & Storytelling (Outputs #17–#24)', [
        'Publish Essays #9–#12 including deep incident/project postmortems',
        'Record Talks #9–#12 explaining complex CS concepts cleanly in under 5 minutes',
        'Draw clean architecture visuals on screen without reading slides verbatim',
      ]),
      t('communication', 4, 'Tier 4 · Live Demo / Public Presentation', [
        'Rehearse 10-minute live talk twice end-to-end with timer & Q&A stress-test',
        'Present live project/technical talk at meetup, college demo, or engineering review',
        'Collect honest audience questions & document follow-up reflections',
      ]),
    ],
  },
  {
    id: 'networking',
    categoryId: 'skills',
    shortLabel: '36 Builder Conversations',
    x: 1180,
    y: 960,
    parents: ['communication', 'internships'],
    tiers: [
      t('networking', 1, 'Tier 1 · Curation & Authentic Outreach Craft', [
        'Curate list of 36+ builders, OSS maintainers, alumni & founders worth learning from',
        'Write concise high-respect outreach notes leading with genuine work/specific questions (no vague "pick your brain")',
        'Publish interesting work on public site so cold messages carry instant credibility',
      ]),
      t('networking', 2, 'Tier 2 · First 12 Conversations & Follow-Ups', [
        'Complete Chats #1–#6 taking crisp 3-bullet notes on lessons learned',
        'Complete Chats #7–#12 and send thoughtful thank-you notes',
        'Execute 1 concrete suggestion from a mentor chat and report back the outcome',
      ]),
      t('networking', 3, 'Tier 3 · Community Events & Chats #13–#24', [
        'Attend 3+ technical meetups, hackathons, or builder dinners in person',
        'Complete Chats #13–#18 expanding across systems, AI & startup circles',
        'Complete Chats #19–#24 building warm peer relationships (not just seniors)',
      ]),
      t('networking', 4, 'Tier 4 · Long-Term Compounding Circle (25 → 36)', [
        'Send genuine 90-day progress updates sharing what you actually shipped',
        'Connect two helpful peers together whenever genuinely relevant',
        'Cross 36 sustained meaningful builder/founder relationships',
      ]),
    ],
  },
  {
    id: 'guitar',
    categoryId: 'skills',
    shortLabel: 'Guitar 10 Songs Clean',
    x: 940,
    y: 1090,
    parents: [],
    tiers: [
      t('guitar', 1, 'Tier 1 · Fretboard Mechanics & Timing', [
        'Switch all open major/minor chords (C, A, G, E, D, Am, Em, Dm) cleanly on beat',
        'Execute clean F-major & B-minor barre chords with zero muted buzz',
        'Lock 3 distinct strumming & fingerpicking patterns to a 70–100 BPM metronome',
        'Keep 15-min daily callus & clean finger-arch warmups',
      ]),
      t('guitar', 2, 'Tier 2 · First 5 Full Songs End-to-End', [
        'Learn & memorize Song #1 and Song #2 cleanly end-to-end',
        'Learn Song #3 and Song #4 adding smooth dynamics (soft verse / full chorus)',
        'Complete Song #5 on tempo without glancing at chord charts',
      ]),
      t('guitar', 3, 'Tier 3 · Expanding Repertoire (Songs #6–#8)', [
        'Add fingerstyle / arpeggio song #6 training independent picking thumb/fingers',
        'Memorize Songs #7–#8 smoothly including bridge transitions',
        'Play cleanly through mistakes without stopping tempo when transitioning chords',
      ]),
      t('guitar', 4, 'Tier 4 · 10-Song Clean Performance Test', [
        'Master final Songs #9 and #10 with full vocal/hum timing alignment',
        'Record 1 full clean run-through per song (10/10 verified playable live)',
      ]),
    ],
  },
  {
    id: 'languages',
    categoryId: 'skills',
    shortLabel: 'Urdu · Sanskrit · French',
    x: 1180,
    y: 670,
    parents: [],
    tiers: [
      t('languages', 1, 'Tier 1 · Language #1 Focus Lock & Daily Audio', [
        'Pick strictly 1 active language to start (avoid splitting brain 3 ways)',
        'Lock daily 20-min audio shadowing + spaced-repetition vocabulary loop',
        'Master script / Devanagari / Nastaliq / French phonetics cleanly',
      ]),
      t('languages', 2, 'Tier 2 · Core 500 Words & Sentence Frames', [
        'Master top 250 high-frequency words in context (verbs, connectors, time)',
        'Master 500 high-frequency words + present/past/future everyday frames',
        'Read short graded dialogues/poems aloud daily focusing on cadence',
      ]),
      t('languages', 3, 'Tier 3 · Language #1 10-Minute Conversation', [
        'Record weekly 2-min self-monologues describing your day in Language #1',
        'Hold first 3-min voice chat with tutor/native speaker in Language #1',
        'Hold a smooth 10-minute natural conversation in Language #1 -> unlock Language #2',
      ]),
      t('languages', 4, 'Tier 4 · Sequence Language #2 & #3 Foundations', [
        'Complete Language #2 script, daily audio loop & reach conversational A2/B1 basics',
        'Begin Language #3 core script, phonetics & foundational reading/speaking',
        'Read one favorite classic poem or essay across studied scripts',
      ]),
    ],
  },
];

export const SKILL_TREE_BY_ID: Record<string, SkillTreeNodeSpec> = Object.fromEntries(
  SKILL_TREE_NODES.map(n => [n.id, n])
);
