import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  addCustomSkillItem,
  addDistSysDesign,
  addGoalArtifact,
  addSystemsBuild,
  adjustSystemsLabs,
  analyzeVault,
  applyGoalCheckIn,
  compute5KPaceZones,
  computeGoalProgress,
  computeRepMax1RM,
  computeStrengthZones,
  cycleDistSysDesignStatus,
  cycleSystemsBuildStatus,
  formatDistSysDesignsText,
  formatIndianRupees,
  formatPatternBucketsText,
  formatSecondsToTime,
  formatSystemsBuildsText,
  getDsaTierLabel,
  logContestCheckIn,
  logDistSysDrill,
  logDistSysPostmortem,
  logDsaPractice,
  logStrengthSet,
  normalizeVault,
  parseDistSysDesignsText,
  parseDurationToSeconds,
  parsePatternBucketsText,
  parseSystemsBuildsText,
  removeGoalArtifact,
  resolveUpsolveItem,
  syncGoalDerivedFields,
  toggleSkillCheck,
  undoDsaSolve,
  updateAthleticsTelemetry,
} from '../src/lib/ambition.ts';
import {
  getDomainBadgeLabel,
  renderDomainCardCockpit,
  renderProgrammingFlagshipBanner,
} from '../src/lib/cardVisuals.ts';
import {
  computeSkillTreeSummary,
  renderSkillTreeInspectorHtml,
  renderSkillTreeWorldHtml,
} from '../src/lib/skillTreeCanvas.ts';
import { SKILL_TREE_BY_ID, SKILL_TREE_NODES } from '../src/lib/skillTreeData.ts';

const seed = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'src/data/goals.json'), 'utf8')
);

describe('Ambition Vault — Personalized Tracking & Analysis Engine', () => {
  it('1. All 29 seeded goals have explicit tracking modes, checkable milestones, and synced baselines', () => {
    const goals = seed.categories.flatMap(c => c.goals);
    assert.strictEqual(goals.length, 29);

    for (const g of goals) {
      assert.ok(g.trackingMode, `Goal ${g.id} must define trackingMode`);
      assert.ok(Array.isArray(g.tasks) && g.tasks.length >= 2, `Goal ${g.id} must have concrete checkable tasks`);
    }

    const deadlift = goals.find(g => g.id === 'deadlift');
    assert.strictEqual(deadlift.baselineValue, 150);
    assert.strictEqual(deadlift.targetValue, 160);

    const bench = goals.find(g => g.id === 'bench');
    assert.strictEqual(bench.baselineValue, 75);
    assert.strictEqual(bench.targetValue, 100);

    const fiveK = goals.find(g => g.id === 'five-k');
    assert.strictEqual(fiveK.trackingMode, 'time_lower');
    assert.strictEqual(fiveK.baselineValue, 1425); // 23:45
    assert.strictEqual(fiveK.targetValue, 1080);   // 18:00
  });

  it('2. Time-lower PR calculation handles 5 km reduction accurately', () => {
    assert.strictEqual(parseDurationToSeconds('23:45'), 1425);
    assert.strictEqual(formatSecondsToTime(1080), '18:00');

    const freshVault = normalizeVault(seed, seed);
    const fiveK = freshVault.categories.flatMap(c => c.goals).find(g => g.id === 'five-k');

    assert.strictEqual(computeGoalProgress(fiveK).progress, 0);

    // Log 20:52 (~halfway between 23:45 and 18:00)
    applyGoalCheckIn(fiveK, { numericValue: 1252, date: '2026-12-03' });
    const half = computeGoalProgress(fiveK).progress;
    assert.ok(half >= 48 && half <= 52, `Expected ~50% progress at 20:52, got ${half}`);
    assert.strictEqual(fiveK.status, 'In progress');

    // Hit stretch target 17:00
    applyGoalCheckIn(fiveK, { numericValue: 1020, date: '2027-06-01' });
    const res = computeGoalProgress(fiveK);
    assert.strictEqual(res.progress, 100);
    assert.strictEqual(res.stretchReached, true);
    assert.strictEqual(fiveK.status, 'Done');
  });

  it('3. Strength PR & counter & Indian currency logging update derived displays and logs', () => {
    const vault = normalizeVault(seed, seed);
    const deadlift = vault.categories.flatMap(c => c.goals).find(g => g.id === 'deadlift');
    applyGoalCheckIn(deadlift, { delta: 5, date: '2026-12-03' }); // 150 -> 155 of 160
    assert.strictEqual(deadlift.currentValue, 155);
    assert.strictEqual(deadlift.progress, 50);
    assert.strictEqual(deadlift.current, '155 kg');
    assert.strictEqual(deadlift.logs?.length, 1);

    const dsa = vault.categories.flatMap(c => c.goals).find(g => g.id === 'dsa');
    applyGoalCheckIn(dsa, { delta: 90, date: '2026-12-03' }); // 90 / 450 (65% weight -> 13%)
    assert.strictEqual(dsa.currentValue, 90);
    assert.strictEqual(dsa.progress, 13);
    assert.strictEqual(dsa.current, '90 / 450 problems · Unrated');

    logContestCheckIn(dsa, { rating: 1900, solved: 4, contestsCount: 15, date: '2027-06-01' });
    assert.strictEqual(getDsaTierLabel(1900), 'Knight');
    assert.strictEqual(dsa.current, '90 / 450 problems · 1900 Knight');
    assert.ok(dsa.progress >= 38, `Expected blended problem + contest progress >= 38, got ${dsa.progress}`);

    const earnings = vault.categories.flatMap(c => c.goals).find(g => g.id === 'earnings');
    applyGoalCheckIn(earnings, { delta: 25000, date: '2026-12-03' });
    assert.strictEqual(formatIndianRupees(25000), '₹25,000');
    assert.strictEqual(earnings.progress, 25);
    assert.strictEqual(earnings.current, '₹25,000 / ₹1,00,000');
  });

  it('4. Composite GATE 2028 scorecard blends syllabus tasks and mock score', () => {
    const vault = normalizeVault(seed, seed);
    const gate = vault.categories.flatMap(c => c.goals).find(g => g.id === 'gate-air');
    assert.strictEqual(computeGoalProgress(gate).progress, 0);

    // Complete half of tasks weight and score 50/75 mocks
    gate.tasks.slice(0, 6).forEach(t => { t.done = true; });
    applyGoalCheckIn(gate, { numericValue: 50, date: '2027-08-01' });
    const progress = computeGoalProgress(gate).progress;
    assert.ok(progress >= 50 && progress <= 60, `Expected composite progress ~55%, got ${progress}`);
  });

  it('5. Legacy v1 saved JSON migrates safely without losing custom notes, status, or custom goals', () => {
    const legacyV1 = {
      northStar: seed.northStar,
      deadline: '2027-12-31',
      categories: [
        {
          id: 'programming',
          title: 'Programming',
          eyebrow: 'Craft the technical edge',
          goals: [
            {
              id: 'python',
              title: 'Python foundations',
              target: 'Write production-grade Python',
              current: '1 project',
              deadline: '2026-06-30',
              status: 'Done',
              progress: 100,
              notes: 'Built my automation tool',
              tasks: ['Complete one structured course', 'Ship 3 small utilities'],
            },
            {
              id: 'custom-zig',
              title: 'Explore Zig',
              target: '1 CLI experiment',
              current: 'Not started',
              deadline: '2027-05-01',
              status: 'In progress',
              progress: 40,
              notes: 'Custom user goal',
              tasks: ['Read docs', 'Build parser'],
            },
          ],
        },
      ],
      weeklyMetrics: [
        { id: 'dsa', label: 'DSA problems', unit: 'problems', value: 6, history: [2, 4, 5, 3] },
      ],
    };

    const migrated = normalizeVault(legacyV1, seed);
    const py = migrated.categories[0].goals.find(g => g.id === 'python');
    assert.strictEqual(py.status, 'Done');
    assert.strictEqual(py.notes, 'Built my automation tool');
    assert.strictEqual(py.trackingMode, 'milestones');
    assert.ok(py.tasks.every(t => t.done), 'Legacy Done status marks string tasks complete');

    const zig = migrated.categories[0].goals.find(g => g.id === 'custom-zig');
    assert.strictEqual(zig.title, 'Explore Zig');
    assert.strictEqual(zig.tasks.length, 2);
    assert.strictEqual(migrated.weeklyMetrics[0].value, 6);
  });

  it('6. Vault intelligence detects calibrated 2027 programming baselines, due-soon items & leverage', () => {
    const vault = normalizeVault(seed, seed);
    vault.categories.forEach(c => c.goals.forEach(g => syncGoalDerivedFields(g)));

    const dec3 = new Date('2026-12-03T12:00:00').getTime();
    const analysis = analyzeVault(vault, dec3);

    assert.strictEqual(analysis.totalGoals, 29);
    assert.strictEqual(analysis.overdueCount, 0, 'python stale 2026-06-30 overdue deadline should be resolved');
    assert.strictEqual(analysis.dueSoonCount, 1, 'fullstack (2026-12-31) should be due within 90 days');
    assert.ok(analysis.byGoalId['dsa'].unblocksCount >= 2, 'DSA should register downstream goals unblocked');
    assert.ok(analysis.byGoalId['typescript'].progress === 50, 'TypeScript should reflect 2 verified baseline milestones');
    assert.strictEqual(analysis.recommendations.length, 4);
    assert.strictEqual(analysis.recommendations[0].kind, 'urgent');
  });

  it('7. DSA pattern logging updates difficulty split, upsolve queue, weekly metric sync & resolves cold', () => {
    const vault = normalizeVault(seed, seed);
    const updated = logDsaPractice(vault, {
      count: 2,
      patternId: 'graphs',
      difficulty: 'hard',
      problemName: 'Word Ladder II',
      needsUpsolve: true,
      syncWeekly: true,
      date: '2026-12-03',
    });

    assert.ok(updated);
    assert.strictEqual(updated.currentValue, 2);
    assert.strictEqual(updated.dsaMeta.difficulty.hard, 2);
    assert.strictEqual(updated.dsaMeta.patterns.find(p => p.id === 'graphs').done, 2);
    assert.strictEqual(updated.dsaMeta.upsolveQueue.length, 1);
    assert.strictEqual(updated.dsaMeta.upsolveQueue[0].problem, 'Word Ladder II');

    const weeklyDsa = vault.weeklyMetrics.find(m => m.id === 'dsa');
    assert.strictEqual(weeklyDsa.value, 2, 'Weekly DSA metric should increment in sync');

    resolveUpsolveItem(updated, updated.dsaMeta.upsolveQueue[0].id, '2026-12-10');
    assert.strictEqual(updated.dsaMeta.upsolveQueue.length, 0);
  });

  it('8. Programming Command Deck tracks artifacts, 4 engineering tracks & bottleneck downstream impact', () => {
    const vault = normalizeVault(seed, seed);
    const systems = vault.categories[0].goals.find(g => g.id === 'systems');
    addGoalArtifact(systems, {
      title: 'Postmortem: Knight Capital',
      kind: 'incident',
      url: '/incidents/',
      metric: 'Config Error study',
      date: '2026-12-03',
    });
    assert.strictEqual(systems.artifacts.length, 1);

    const dec3 = new Date('2026-12-03T12:00:00').getTime();
    const analysis = analyzeVault(vault, dec3);

    assert.strictEqual(analysis.programming.tracks.length, 4);
    assert.ok(analysis.programming.artifactCount >= 3, 'Includes seeded TS/Sec proofs plus attached incident study');
    assert.ok(analysis.programming.bottleneck, 'Identifies a high-leverage Programming bottleneck');
    assert.ok(analysis.programming.bottleneck.unblocksTitles.length >= 2);

    removeGoalArtifact(systems, systems.artifacts[0].id);
    assert.strictEqual(systems.artifacts.length, 0);
  });

  it('9. Version 3 migration upgrades untouched old programming goals into Elite 9 (craft replaces stale python)', () => {
    const staleV2 = {
      version: 2,
      northStar: seed.northStar,
      deadline: '2027-12-31',
      categories: [
        {
          id: 'programming',
          title: 'Programming',
          eyebrow: 'Craft the technical edge',
          goals: [
            {
              id: 'python',
              title: 'Python foundations',
              target: 'Old python target',
              current: '0/4 stages',
              deadline: '2026-06-30',
              status: 'Not started',
              progress: 0,
              notes: '',
              tasks: [{ id: 'py-1', label: 'Old', done: false }],
            },
            {
              id: 'dsa',
              title: 'DSA in C++',
              trackingMode: 'counter',
              unit: 'problems',
              currentValue: 42,
              targetValue: 400,
              target: '400 solved',
              current: '42 / 400',
              deadline: '2027-12-31',
              status: 'In progress',
              progress: 11,
              notes: 'Keep my solved DSA count',
              tasks: [],
              logs: [{ date: '2026-12-01', value: 42 }],
            },
          ],
        },
      ],
      weeklyMetrics: [],
    };

    const migrated = normalizeVault(staleV2, seed);
    const prog = migrated.categories.find(c => c.id === 'programming');
    assert.ok(prog);
    assert.strictEqual(prog.goals.find(g => g.id === 'python'), undefined, 'Untouched stale python should be replaced cleanly');
    assert.ok(prog.goals.find(g => g.id === 'craft'), 'Software design, testing & debugging craft should be added');
    assert.strictEqual(prog.goals.find(g => g.id === 'dsa').currentValue, 42, 'Touched DSA progress must be preserved');
  });

  it('10. Version 4 migration upgrades screenshot state cleanly (keeps DSA 10 solved, refreshes stale TS/Security & canonical order)', () => {
    const screenshotSnapshot = {
      version: 3,
      northStar: seed.northStar,
      deadline: '2027-12-31',
      categories: [
        {
          id: 'programming',
          title: 'Programming',
          eyebrow: 'Craft the technical edge',
          goals: [
            {
              id: 'dsa',
              title: 'DSA in C++',
              trackingMode: 'counter',
              unit: 'problems',
              currentValue: 10,
              targetValue: 400,
              quickSteps: [1, 5, 10],
              target: '400 solved problems',
              current: '10 / 400 problems',
              deadline: '2027-12-31',
              status: 'In progress',
              progress: 3,
              notes: '',
              tasks: [
                { id: 'old-1', label: 'Basics', done: true },
                { id: 'old-2', label: 'Trees', done: false },
                { id: 'old-3', label: 'DP', done: false },
              ],
            },
            {
              id: 'leetcode',
              title: 'Timed contest rating',
              trackingMode: 'rating',
              currentValue: 1620,
              targetValue: 1900,
              status: 'In progress',
              progress: 44,
              notes: '',
              tasks: [],
              logs: [{ date: '2026-12-02', value: 1620, display: '1620 rating' }],
            },
            {
              id: 'typescript',
              title: 'TypeScript',
              trackingMode: 'milestones',
              target: 'Ship a typed full-stack app',
              current: '0 apps',
              deadline: '2026-12-31',
              status: 'Not started',
              progress: 0,
              notes: '',
              artifacts: [{ id: 'art-rc-ts', title: 'Raj Corner', kind: 'live', url: 'https://raj-corner.vercel.app', date: '2026-12-03' }],
              tasks: [
                { id: 't1', label: 'Type system fundamentals', done: false },
                { id: 't2', label: 'App', done: false },
              ],
            },
            {
              id: 'security',
              title: 'Security & the internet',
              trackingMode: 'milestones',
              target: 'Understand web and network fundamentals',
              current: 'Foundation pending',
              deadline: '2027-03-31',
              status: 'Not started',
              progress: 0,
              notes: '',
              artifacts: [{ id: 'art-rc-sec', title: 'RBAC', kind: 'doc', url: '/incidents/', date: '2026-12-03' }],
              tasks: [
                { id: 's1', label: 'Networking basics', done: false },
                { id: 's2', label: 'Labs', done: false },
              ],
            },
            {
              id: 'craft',
              title: 'Software design, testing & debugging craft',
              status: 'Not started',
              progress: 0,
              tasks: [],
            },
          ],
        },
      ],
      weeklyMetrics: [],
    };

    const migrated = normalizeVault(screenshotSnapshot, seed);
    const prog = migrated.categories.find(c => c.id === 'programming');
    assert.ok(prog);

    const dsa = prog.goals.find(g => g.id === 'dsa');
    assert.strictEqual(dsa.title, 'Algorithms, DSA & contest mastery (C++)');
    assert.strictEqual(dsa.currentValue, 10, 'Solved count 10 must be preserved');
    assert.strictEqual(dsa.targetValue, 450, 'Target upgrades cleanly to 450');
    assert.strictEqual(dsa.dsaMeta.patterns[0].done, 10);
    assert.strictEqual(dsa.dsaMeta.contestRating, 1620, 'Any prior contest rating merges into unified DSA card');
    assert.strictEqual(prog.goals.find(g => g.id === 'leetcode'), undefined, 'Standalone leetcode card is merged into dsa');

    const ts = prog.goals.find(g => g.id === 'typescript');
    assert.strictEqual(ts.progress, 50);
    assert.strictEqual(ts.deadline, '2027-04-30');

    const sec = prog.goals.find(g => g.id === 'security');
    assert.strictEqual(sec.progress, 25);

    const dec3 = new Date('2026-12-03T12:00:00').getTime();
    const analysis = analyzeVault(migrated, dec3);
    assert.notStrictEqual(analysis.byGoalId['dsa'].health, 'at_risk', 'DSA started Dec 2026 with 10 problems must not flash BEHIND PACE on Dec 3');

    const idsInOrder = prog.goals.map(g => g.id);
    assert.strictEqual(idsInOrder.indexOf('craft'), 4, 'craft should sit cleanly at index 4 (card #5) right after typescript');
  });

  it('11. Unconditional duplicate leetcode cleanup works even on same version & supports custom DSA patterns + undo', () => {
    const staleSameVer = {
      version: seed.version,
      northStar: seed.northStar,
      deadline: '2027-12-31',
      categories: [
        {
          id: 'programming',
          title: 'Programming',
          eyebrow: 'Craft the technical edge',
          goals: [
            { id: 'dsa', title: 'DSA', trackingMode: 'counter', currentValue: 15, targetValue: 450, tasks: [] },
            { id: 'leetcode', title: 'Competitive programming', trackingMode: 'rating', currentValue: 1710, tasks: [] },
          ],
        },
      ],
      weeklyMetrics: [{ id: 'dsa', label: 'DSA problems', unit: 'problems', value: 0, history: [0, 0, 0, 0] }],
    };

    const cleaned = normalizeVault(staleSameVer, seed);
    const prog = cleaned.categories.find(c => c.id === 'programming');
    assert.strictEqual(prog.goals.find(g => g.id === 'leetcode'), undefined, 'Duplicate Competitive programming card must be removed unconditionally');
    const dsa = prog.goals.find(g => g.id === 'dsa');
    assert.strictEqual(dsa.dsaMeta.contestRating, 1710, 'Rating merges into unified DSA card');

    // Custom pattern buckets parse/format roundtrip
    const customPatterns = parsePatternBucketsText('Sliding Window | 12 / 80\nSegment Trees & Tries | 3 / 40', dsa.dsaMeta.patterns);
    assert.strictEqual(customPatterns.length, 2);
    assert.strictEqual(customPatterns[1].label, 'Segment Trees & Tries');
    assert.strictEqual(customPatterns[1].done, 3);
    assert.strictEqual(customPatterns[1].target, 40);
    assert.ok(formatPatternBucketsText(customPatterns).includes('Segment Trees & Tries | 3 / 40'));

    // Solve + Undo roundtrip
    dsa.dsaMeta.patterns = customPatterns;
    logDsaPractice(cleaned, { count: 2, patternId: customPatterns[1].id, difficulty: 'hard', syncWeekly: true });
    assert.strictEqual(dsa.currentValue, 17);
    assert.strictEqual(dsa.dsaMeta.patterns[1].done, 5);
    assert.strictEqual(cleaned.weeklyMetrics[0].value, 2);

    undoDsaSolve(cleaned, true);
    assert.strictEqual(dsa.currentValue, 15);
    assert.strictEqual(dsa.dsaMeta.patterns[1].done, 3);
    assert.strictEqual(cleaned.weeklyMetrics[0].value, 0);
  });

  it('12. Low-level systems card supports builds lifecycle, Linux labs, benchmarks & custom parser', () => {
    const vault = normalizeVault(seed, seed);
    const rust = vault.categories[0].goals.find(g => g.id === 'rust');
    assert.ok(rust?.systemsMeta);
    assert.strictEqual(rust.systemsMeta.builds.length, 2);
    assert.strictEqual(rust.progress, 0);

    // Log 4 Linux/OS labs + cycle first build planned -> building -> shipped
    adjustSystemsLabs(rust, 4, '2026-12-03');
    assert.strictEqual(rust.systemsMeta.labsDone, 4);

    cycleSystemsBuildStatus(rust, rust.systemsMeta.builds[0].id, '2026-12-03'); // planned -> building
    assert.strictEqual(rust.systemsMeta.builds[0].status, 'building');
    assert.ok(rust.progress >= 20, `Expected labs + WIP build progress >= 20%, got ${rust.progress}`);

    cycleSystemsBuildStatus(rust, rust.systemsMeta.builds[0].id, '2026-12-10'); // building -> shipped
    assert.strictEqual(rust.systemsMeta.builds[0].status, 'shipped');
    assert.strictEqual(rust.current, '1/2 builds shipped · 4/8 OS labs');

    // Add a custom benchmarked build & verify parser roundtrip
    addSystemsBuild(rust, {
      name: 'PistaOS Slab Allocator',
      stack: 'C++20',
      status: 'shipped',
      benchmark: '0 ASan leaks · 18ns alloc',
      date: '2026-12-15',
    });
    assert.strictEqual(rust.systemsMeta.peakMetric, '0 ASan leaks · 18ns alloc');
    const serialized = formatSystemsBuildsText(rust.systemsMeta.builds);
    const parsed = parseSystemsBuildsText(serialized, rust.systemsMeta.builds);
    assert.strictEqual(parsed.length, 3);
    assert.strictEqual(parsed[2].status, 'shipped');
    assert.strictEqual(parsed[2].benchmark, '0 ASan leaks · 18ns alloc');
  });

  it('13. Databases & Distributed Systems card tracks drills, incident postmortems, load-tested designs & parser', () => {
    const vault = normalizeVault(seed, seed);
    const systems = vault.categories[0].goals.find(g => g.id === 'systems');
    assert.ok(systems?.distSysMeta);
    assert.strictEqual(systems.distSysMeta.topics.length, 4);
    assert.strictEqual(systems.distSysMeta.designs.length, 2);
    assert.strictEqual(systems.progress, 0);

    logDistSysDrill(systems, 'sql-btree', 5, '2026-12-03');
    logDistSysPostmortem(systems, 'Knight Capital Outage', 1, '2026-12-03');
    assert.strictEqual(systems.distSysMeta.postmortemsDone, 1);
    assert.strictEqual(systems.artifacts.length, 1);

    cycleDistSysDesignStatus(systems, systems.distSysMeta.designs[0].id, '2026-12-03'); // planned -> designing
    cycleDistSysDesignStatus(systems, systems.distSysMeta.designs[0].id, '2026-12-10'); // designing -> load_tested
    assert.strictEqual(systems.distSysMeta.designs[0].status, 'load_tested');
    assert.strictEqual(systems.current, '5/24 drills · 1/10 incidents · 1/2 load-tested');
    assert.ok(systems.progress >= 20, `Expected combined DistSys progress >= 20%, got ${systems.progress}`);

    addDistSysDesign(systems, {
      name: 'Distributed Rate Limiter',
      components: 'Redis Lua · Postgres',
      status: 'load_tested',
      benchmark: 'p99 9ms @ 5k rps',
    });
    assert.strictEqual(systems.distSysMeta.peakBenchmark, 'p99 9ms @ 5k rps');
    const serialized = formatDistSysDesignsText(systems.distSysMeta.designs);
    const parsed = parseDistSysDesignsText(serialized, systems.distSysMeta.designs);
    assert.strictEqual(parsed.length, 3);
    assert.strictEqual(parsed[2].status, 'load_tested');
    assert.strictEqual(parsed[2].benchmark, 'p99 9ms @ 5k rps');
  });

  it('14. Personalized Athletics cards compute strength 1RM, pace zones, composite skill/swim telemetry & v9 migration', () => {
    const vault = normalizeVault(seed, seed);
    const ath = vault.categories.find(c => c.id === 'athletics');
    assert.ok(ath && ath.goals.length === 7, 'Athletics should contain all 7 sport goals');

    const sports = new Set(ath.goals.map(g => g.athleticsMeta?.sport));
    assert.strictEqual(sports.size, 7, 'Each of the 7 athletics goals should have its own distinct sport type');

    // Strength calculators & Epley Est 1RM
    const est = computeRepMax1RM(75, 5); // 75 * (1 + 5/30) = 87.5 kg
    assert.strictEqual(est, 87.5);
    const zones = computeStrengthZones(100);
    assert.strictEqual(zones.hypertrophy75, 75);
    assert.strictEqual(zones.heavy85, 85);
    assert.strictEqual(zones.peak925, 92.5);
    assert.strictEqual(zones.platesPerSide, '25+15/side');

    const bench = ath.goals.find(g => g.id === 'bench');
    logStrengthSet(bench, { weightKg: 75, reps: 5, date: '2026-12-03' });
    assert.strictEqual(bench.currentValue, 87.5);
    assert.strictEqual(bench.progress, 50); // (87.5 - 75) / (100 - 75)

    // 5K VDOT pace zones
    const paces = compute5KPaceZones(1425); // 23:45 = 4:45/km
    assert.strictEqual(paces.currentPacePerKm, '4:45/km');
    assert.strictEqual(paces.nextMilestoneLabel, 'Sub-22:00');
    assert.strictEqual(paces.nextMilestoneSplit, '4:24/km');

    // Calisthenics dual-skill composite (40% HS + 40% Pull-ups + 20% tasks)
    const cal = ath.goals.find(g => g.id === 'calisthenics');
    updateAthleticsTelemetry(cal, { handstandSec: 15, pullupsMax: 12 }, '15s HS + 12 C2B', '2026-12-03');
    assert.strictEqual(cal.progress, 80); // 40% + 40% + 0% tasks
    assert.ok(cal.current.includes('15s HS'));
    assert.ok(cal.current.includes('12/12 pull-ups'));

    // Swimming distance + pool sessions composite (50% meters + 25% sessions + 25% tasks)
    const swim = ath.goals.find(g => g.id === 'swimming');
    updateAthleticsTelemetry(swim, { continuousMeters: 200, poolSessions: 12 }, '200m unbroken', '2026-12-03');
    assert.strictEqual(swim.progress, 38); // 25% + 12.5% -> rounds to 38
    assert.ok(swim.current.includes('200m / 400m'));

    // v8 -> v9 untouched athletics migration updates swimming/ultra deadlines & injects athleticsMeta
    const legacyV8 = {
      version: 8,
      northStar: seed.northStar,
      deadline: seed.deadline,
      categories: [
        seed.categories[0],
        {
          id: 'athletics',
          title: 'Athletics',
          eyebrow: 'Build an engine',
          goals: [
            { id: 'swimming', title: 'Swimming', trackingMode: 'milestones', target: 'Swim freestyle', current: '0/4 stages complete', deadline: '2026-12-31', status: 'Not started', progress: 0, tasks: [] },
            { id: 'ultra', title: 'Ultra running', trackingMode: 'benchmark', unit: 'km', baselineValue: 15, currentValue: 15, targetValue: 50, deadline: '2028-12-31', status: 'Not started', progress: 0, tasks: [] },
          ],
        },
      ],
      weeklyMetrics: seed.weeklyMetrics,
    };
    const migrated = normalizeVault(legacyV8, seed);
    const migAth = migrated.categories.find(c => c.id === 'athletics');
    const migSwim = migAth?.goals.find(g => g.id === 'swimming');
    const migUltra = migAth?.goals.find(g => g.id === 'ultra');
    assert.strictEqual(migSwim?.deadline, '2027-05-31');
    assert.strictEqual(migSwim?.athleticsMeta?.sport, 'swimming');
    assert.strictEqual(migUltra?.deadline, '2027-12-31');
    assert.strictEqual(migUltra?.athleticsMeta?.sport, 'run_ultra');
  });

  it('15. All 22 non-Athletics goals (Programming, GATE, Skills, Projects, Life) render animated domain stages', () => {
    const vault = normalizeVault(seed, seed);
    assert.strictEqual(vault.version, 10);
    const analysis = analyzeVault(vault);

    const nonAthGoals = vault.categories
      .filter(c => c.id !== 'athletics')
      .flatMap(c => c.goals);
    assert.strictEqual(nonAthGoals.length, 22);

    const flagshipIds = new Set(['dsa', 'rust', 'systems']);
    for (const g of nonAthGoals) {
      const a = analysis.byGoalId[g.id];
      assert.ok(a, `Missing analysis for ${g.id}`);
      if (flagshipIds.has(g.id)) {
        const banner = renderProgrammingFlagshipBanner(g, a);
        assert.ok(banner.includes('<svg') && banner.includes('vault-vis-stage'), `Expected animated banner for ${g.id}`);
      } else {
        assert.ok(getDomainBadgeLabel(g.id), `Expected distinct badge label for ${g.id}`);
        const cockpit = renderDomainCardCockpit(g, a);
        assert.ok(cockpit.includes('<svg') && cockpit.includes('vault-vis-cockpit'), `Expected animated cockpit SVG for ${g.id}`);
      }
    }

    // Custom user goals also receive animated fallback telemetry stage
    const customGoal = {
      id: 'custom-book',
      title: 'Write systems handbook',
      trackingMode: 'counter',
      unit: 'chapters',
      baselineValue: 0,
      currentValue: 3,
      targetValue: 10,
      target: '10 chapters',
      current: '3 / 10 chapters',
      deadline: '2027-12-31',
      status: 'In progress',
      progress: 30,
      tasks: [],
    };
    const customSvg = renderDomainCardCockpit(customGoal, { ...analysis.byGoalId['communication'], progress: 30 });
    assert.ok(customSvg.includes('<svg') && customSvg.includes('30%'));
  });

  it('16. Connected Skill Tree covers all 29 goals with non-overlapping coords, detailed checklists & persistence', () => {
    const vault = normalizeVault(seed, seed);
    const seedGoalIds = new Set(vault.categories.flatMap(c => c.goals.map(g => g.id)));
    assert.strictEqual(SKILL_TREE_NODES.length, 29);

    for (const node of SKILL_TREE_NODES) {
      assert.ok(seedGoalIds.has(node.id), `Skill Tree node ${node.id} should match a seeded goal`);
      assert.ok(node.tiers.length === 4, `${node.id} should have 4 structured Mastery Tiers`);
      const itemCount = node.tiers.reduce((s, t) => s + t.items.length, 0);
      assert.ok(itemCount >= 10, `${node.id} should have >= 10 granular checkboxes (got ${itemCount})`);
      for (const pid of node.parents) {
        assert.ok(SKILL_TREE_BY_ID[pid], `Parent ${pid} on ${node.id} must exist in graph`);
      }
    }

    // Ensure no overlapping node cards on canvas
    for (let i = 0; i < SKILL_TREE_NODES.length; i++) {
      for (let j = i + 1; j < SKILL_TREE_NODES.length; j++) {
        const a = SKILL_TREE_NODES[i];
        const b = SKILL_TREE_NODES[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        assert.ok(dist >= 150, `Nodes ${a.id} and ${b.id} are too close on canvas (${dist.toFixed(1)}px)`);
      }
    }

    // Toggle built-in & custom weekly skills + round-trip via normalizeVault
    const firstItemId = SKILL_TREE_BY_ID['dsa'].tiers[0].items[0].id;
    assert.strictEqual(toggleSkillCheck(vault, firstItemId, '2026-12-03'), true);
    const added = addCustomSkillItem(vault, 'dsa', 'Your Added Weekly Steps', 'Solve 3 prefix sum problems blind');
    assert.ok(added);
    assert.strictEqual(toggleSkillCheck(vault, added.id, '2026-12-03'), true);

    const analysis = analyzeVault(vault);
    const goalLookup = new Map(vault.categories.flatMap(c => c.goals.map(g => [g.id, g])));
    const nowDec3 = new Date('2026-12-03T18:30:00').getTime();
    const summary = computeSkillTreeSummary(vault, analysis.byGoalId, nowDec3);

    assert.strictEqual(summary.totalChecked, 2);
    assert.strictEqual(summary.weeklyChecked, 2);
    assert.ok(summary.totalItems >= 380, `Expected >= 380 total micro-skills across tree, got ${summary.totalItems}`);

    const worldHtml = renderSkillTreeWorldHtml({ vault, summary, selectedId: 'dsa', filterCat: 'all' });
    assert.ok(worldHtml.includes('skilltree-edges') && worldHtml.includes('data-st-node="dsa"'));

    const inspectorHtml = renderSkillTreeInspectorHtml({
      vault,
      goalLookup,
      summary,
      selectedId: 'dsa',
      filterMode: 'all',
      query: '',
    });
    assert.ok(inspectorHtml.includes('Solve 3 prefix sum problems blind'));
    assert.ok(inspectorHtml.includes('✓ 12-03'));

    // Round-trip through JSON export/import normalization preserves ticks & custom items
    const restored = normalizeVault(JSON.parse(JSON.stringify(vault)), seed);
    assert.strictEqual(restored.skillChecks?.[firstItemId], '2026-12-03');
    assert.strictEqual(restored.customSkillItems?.['dsa']?.length, 1);
  });
});
