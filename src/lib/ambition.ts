export type TrackingMode =
  | 'counter'
  | 'benchmark'
  | 'time_lower'
  | 'currency'
  | 'rating'
  | 'milestones'
  | 'composite';

export type GoalStatus = 'Not started' | 'In progress' | 'Done';

export type GoalHealth =
  | 'done'
  | 'ahead'
  | 'on_track'
  | 'at_risk'
  | 'overdue'
  | 'not_started';

export type ProgrammingTrack = 'dsa' | 'fullstack' | 'ai' | 'systems';
export type ArtifactKind = 'repo' | 'live' | 'doc' | 'incident' | 'contest';
export type DsaDifficulty = 'easy' | 'medium' | 'hard';

export interface GoalArtifact {
  id: string;
  title: string;
  kind: ArtifactKind;
  url: string;
  metric?: string;
  date: string;
}

export interface DsaDifficultyBreakdown {
  easy: number;
  medium: number;
  hard: number;
}

export interface DsaPatternBucket {
  id: string;
  label: string;
  done: number;
  target: number;
}

export interface UpsolveItem {
  id: string;
  problem: string;
  pattern: string;
  difficulty: DsaDifficulty;
  addedAt: string;
  note?: string;
}

export interface DsaTelemetry {
  difficulty: DsaDifficultyBreakdown;
  patterns: DsaPatternBucket[];
  upsolveQueue: UpsolveItem[];
  contestRating?: number;
  contestBaseline?: number;
  contestTarget?: number;
  contestStretch?: number;
  contestsCompleted?: number;
}

export interface ProgrammingRepoSummary {
  name: string;
  url: string;
  language?: string;
  stars?: number;
  description?: string;
}

export interface ProgrammingProfile {
  githubHandle?: string;
  leetcodeHandle?: string;
  lastSyncedAt?: string;
  githubRepos?: number;
  githubFollowers?: number;
  leetcodeTotalSolved?: number;
  leetcodeEasy?: number;
  leetcodeMedium?: number;
  leetcodeHard?: number;
  leetcodeRating?: number;
  leetcodeContests?: number;
  recentRepos?: ProgrammingRepoSummary[];
}

export type SystemsBuildStatus = 'planned' | 'building' | 'shipped';

export interface SystemsBuildItem {
  id: string;
  name: string;
  stack: string;
  status: SystemsBuildStatus;
  benchmark?: string;
  url?: string;
}

export interface SystemsTelemetry {
  primaryStack?: string;
  focusTools?: string[];
  buildsTarget?: number;
  labsDone?: number;
  labsTarget?: number;
  peakMetric?: string;
  builds: SystemsBuildItem[];
}

export type DistSysDesignStatus = 'planned' | 'designing' | 'load_tested';

export interface DistSysTopic {
  id: string;
  label: string;
  done: number;
  target: number;
}

export interface DistSysDesignItem {
  id: string;
  name: string;
  components: string;
  status: DistSysDesignStatus;
  benchmark?: string;
}

export interface DistSysTelemetry {
  topics: DistSysTopic[];
  postmortemsDone: number;
  postmortemsTarget: number;
  designsTarget: number;
  peakBenchmark?: string;
  designs: DistSysDesignItem[];
}

export type AthleticsSport =
  | 'strength_bench'
  | 'strength_deadlift'
  | 'run_5k'
  | 'run_ultra'
  | 'pushups'
  | 'calisthenics'
  | 'swimming';

export interface AthleticsTelemetry {
  sport: AthleticsSport;
  bodyweightKg?: number;
  fastest1kSec?: number;
  weeklyKmDone?: number;
  weeklyKmTarget?: number;
  cumulativeKm?: number;
  fuelingNotes?: string;
  dailyVolumeReps?: number;
  dailyVolumeTarget?: number;
  handstandSec?: number;
  handstandTargetSec?: number;
  pullupsMax?: number;
  pullupsTarget?: number;
  continuousMeters?: number;
  targetMeters?: number;
  poolSessions?: number;
  targetSessions?: number;
}

export interface GoalTask {
  id: string;
  label: string;
  done: boolean;
  weight?: number;
}

export interface GoalLogEntry {
  date: string; // YYYY-MM-DD or ISO timestamp
  value?: number;
  display?: string;
  note?: string;
}

export interface GoalItem {
  id: string;
  title: string;
  target: string;
  current: string;
  deadline: string;
  status: GoalStatus;
  progress: number;
  notes: string;
  tasks: GoalTask[];

  // Personalized measurement configuration
  trackingMode?: TrackingMode;
  track?: ProgrammingTrack;
  unit?: string;
  baselineValue?: number;
  currentValue?: number;
  targetValue?: number;
  stretchValue?: number;
  step?: number;
  quickSteps?: number[];
  scoreWeight?: number; // For composite goals (0..1 weight of numeric score vs milestones)
  startDate?: string;
  dependsOn?: string[];
  priority?: 'core' | 'high' | 'stretch';
  logs?: GoalLogEntry[];
  artifacts?: GoalArtifact[];
  dsaMeta?: DsaTelemetry;
  systemsMeta?: SystemsTelemetry;
  distSysMeta?: DistSysTelemetry;
  athleticsMeta?: AthleticsTelemetry;
}

export interface GoalCategory {
  id: string;
  title: string;
  eyebrow: string;
  goals: GoalItem[];
}

export interface WeeklyMetric {
  id: string;
  label: string;
  unit: string;
  value: number;
  target?: number;
  feedsCategory?: string;
  history: number[];
}

export interface CustomSkillCheckItem {
  id: string;
  tier: string;
  label: string;
}

export interface AmbitionVaultData {
  version?: number;
  northStar: string;
  deadline: string;
  categories: GoalCategory[];
  weeklyMetrics: WeeklyMetric[];
  programmingProfile?: ProgrammingProfile;
  skillChecks?: Record<string, string>;
  customSkillItems?: Record<string, CustomSkillCheckItem[]>;
}

export interface GoalAnalysis {
  id: string;
  categoryId: string;
  categoryTitle: string;
  mode: TrackingMode;
  track?: ProgrammingTrack;
  progress: number;
  stretchReached: boolean;
  tasksDone: number;
  tasksTotal: number;
  artifactCount: number;
  currentDisplay: string;
  targetDisplay: string;
  baselineDisplay: string;
  gapDisplay: string;
  paceDisplay: string;
  daysRemaining: number | null;
  health: GoalHealth;
  healthLabel: string;
  nextTask: GoalTask | null;
  blockedBy: string[];
  unblocksCount: number;
}

export interface CategorySummary {
  id: string;
  title: string;
  eyebrow: string;
  count: number;
  completed: number;
  inProgress: number;
  urgentCount: number;
  avgProgress: number;
}

export interface VaultRecommendation {
  kind: 'urgent' | 'quick_win' | 'unblocker' | 'focus';
  badge: string;
  goalId: string;
  goalTitle: string;
  categoryTitle: string;
  reason: string;
  actionLabel: string;
}

export interface ProgrammingTrackSummary {
  id: ProgrammingTrack;
  title: string;
  subtitle: string;
  avgProgress: number;
  goalCount: number;
  doneCount: number;
  artifactCount: number;
}

export interface ProgrammingBottleneck {
  goalId: string;
  title: string;
  progress: number;
  unblocksTitles: string[];
  reason: string;
}

export interface ProgrammingAnalysis {
  avgProgress: number;
  tracks: ProgrammingTrackSummary[];
  artifactCount: number;
  goalsWithProofCount: number;
  programmingGoalCount: number;
  verifiedPct: number;
  bottleneck: ProgrammingBottleneck | null;
  dsaTotal: number;
  dsaTarget: number;
  dsaDifficulty: DsaDifficultyBreakdown;
  dsaPatterns: DsaPatternBucket[];
  upsolveQueue: UpsolveItem[];
}

export interface VaultAnalysis {
  overallProgress: number;
  totalGoals: number;
  completedCount: number;
  inProgressCount: number;
  notStartedCount: number;
  overdueCount: number;
  dueSoonCount: number;
  totalCheckIns: number;
  byGoalId: Record<string, GoalAnalysis>;
  categories: CategorySummary[];
  urgentGoals: GoalAnalysis[];
  closestWins: GoalAnalysis[];
  recommendations: VaultRecommendation[];
  weeklyTotalTargetRatio: number;
  programming: ProgrammingAnalysis;
}

const MS_PER_DAY = 86400000;

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function parseDurationToSeconds(input: string | number | undefined | null): number {
  if (input === undefined || input === null || input === '') return NaN;
  if (typeof input === 'number') return Number.isFinite(input) ? input : NaN;
  const raw = String(input).trim();
  if (!raw) return NaN;
  if (!raw.includes(':')) {
    const n = Number(raw);
    return Number.isFinite(n) ? n : NaN;
  }
  const parts = raw.split(':').map(p => Number(p.trim()));
  if (parts.some(n => !Number.isFinite(n) || n < 0)) return NaN;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return NaN;
}

export function formatSecondsToTime(totalSeconds: number | undefined | null): string {
  if (totalSeconds === undefined || totalSeconds === null || !Number.isFinite(totalSeconds) || totalSeconds <= 0) {
    return '—';
  }
  const rounded = Math.round(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const mins = Math.floor((rounded % 3600) / 60);
  const secs = rounded % 60;
  if (hours > 0) {
    return `${hours}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function formatIndianRupees(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  const rounded = Math.round(amount);
  return '₹' + rounded.toLocaleString('en-IN');
}

export function formatMetricValue(value: number | undefined, unit: string = '', mode: TrackingMode = 'counter'): string {
  if (value === undefined || !Number.isFinite(value)) return '—';
  if (mode === 'time_lower') {
    return formatSecondsToTime(value);
  }
  if (mode === 'currency' || unit === '₹') {
    return formatIndianRupees(value);
  }
  if (mode === 'rating' && value <= 0) {
    return 'Unrated';
  }
  const cleanNum = Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, '');
  return unit ? `${cleanNum} ${unit}` : cleanNum;
}

export function normalizeTasks(rawTasks: unknown): GoalTask[] {
  if (!Array.isArray(rawTasks)) return [];
  return rawTasks
    .map((item, idx) => {
      if (typeof item === 'string') {
        const label = item.trim();
        return label ? { id: `t-${idx + 1}`, label, done: false } : null;
      }
      if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;
        const label = String(obj.label || '').trim();
        if (!label) return null;
        return {
          id: String(obj.id || `t-${idx + 1}`),
          label,
          done: Boolean(obj.done),
          weight: typeof obj.weight === 'number' && Number.isFinite(obj.weight) ? obj.weight : undefined,
        } satisfies GoalTask;
      }
      return null;
    })
    .filter((t): t is GoalTask => t !== null);
}

/**
 * Safely merges saved localStorage / imported JSON with the canonical seed so
 * upgrades add new personalized fields (trackingMode, baselineValue, tasks, etc.)
 * without losing user progress, logs, notes, or custom goals.
 */
export function normalizeVault(rawInput: unknown, seed: AmbitionVaultData): AmbitionVaultData {
  const seedClone: AmbitionVaultData = JSON.parse(JSON.stringify(seed));
  if (!rawInput || typeof rawInput !== 'object') {
    return normalizeVault(seedClone, seedClone);
  }

  const raw = rawInput as Record<string, unknown>;
  const rawCategories = Array.isArray(raw.categories) ? (raw.categories as Record<string, unknown>[]) : [];

  // Index seed goals by id so we can enrich legacy v1 goals smoothly
  const seedGoalMap = new Map<string, GoalItem>();
  for (const cat of seedClone.categories) {
    for (const g of cat.goals) {
      seedGoalMap.set(g.id, g);
    }
  }

  const normalizeGoal = (gRaw: Record<string, unknown>): GoalItem => {
    const id = String(gRaw.id || `goal-${Date.now()}`);
    const seedGoal = seedGoalMap.get(id);

    const statusRaw = String(gRaw.status || seedGoal?.status || 'Not started');
    const status: GoalStatus =
      statusRaw === 'Done' || statusRaw === 'In progress' ? statusRaw : 'Not started';

    const tasks = normalizeTasks(gRaw.tasks !== undefined ? gRaw.tasks : seedGoal?.tasks || []);
    // If legacy tasks were plain strings and status is Done, mark tasks done
    if (status === 'Done' && tasks.length > 0 && tasks.every(t => !t.done)) {
      tasks.forEach(t => {
        t.done = true;
      });
    }

    const mode = (gRaw.trackingMode as TrackingMode) || seedGoal?.trackingMode || (tasks.length > 0 ? 'milestones' : 'counter');

    const rawArtifacts = Array.isArray(gRaw.artifacts)
      ? (gRaw.artifacts as GoalArtifact[])
      : seedGoal?.artifacts;

    const rawDsaMeta = (gRaw.dsaMeta && typeof gRaw.dsaMeta === 'object'
      ? (gRaw.dsaMeta as DsaTelemetry)
      : seedGoal?.dsaMeta);

    let dsaMeta: DsaTelemetry | undefined;
    if (rawDsaMeta) {
      const diff = rawDsaMeta.difficulty || { easy: 0, medium: 0, hard: 0 };
      const patterns = Array.isArray(rawDsaMeta.patterns) && rawDsaMeta.patterns.length > 0
        ? rawDsaMeta.patterns.map(p => ({
            id: String(p.id),
            label: String(p.label),
            done: Math.max(0, Number(p.done) || 0),
            target: Math.max(1, Number(p.target) || 100),
          }))
        : (seedGoal?.dsaMeta?.patterns ? seedGoal.dsaMeta.patterns.map(p => ({ ...p })) : []);
      dsaMeta = {
        difficulty: {
          easy: Math.max(0, Number(diff.easy) || 0),
          medium: Math.max(0, Number(diff.medium) || 0),
          hard: Math.max(0, Number(diff.hard) || 0),
        },
        patterns,
        upsolveQueue: Array.isArray(rawDsaMeta.upsolveQueue) ? rawDsaMeta.upsolveQueue.map(u => ({ ...u })) : [],
        contestRating: typeof rawDsaMeta.contestRating === 'number' ? rawDsaMeta.contestRating : (seedGoal?.dsaMeta?.contestRating ?? 0),
        contestBaseline: typeof rawDsaMeta.contestBaseline === 'number' ? rawDsaMeta.contestBaseline : seedGoal?.dsaMeta?.contestBaseline,
        contestTarget: typeof rawDsaMeta.contestTarget === 'number' ? rawDsaMeta.contestTarget : seedGoal?.dsaMeta?.contestTarget,
        contestStretch: typeof rawDsaMeta.contestStretch === 'number' ? rawDsaMeta.contestStretch : seedGoal?.dsaMeta?.contestStretch,
        contestsCompleted: typeof rawDsaMeta.contestsCompleted === 'number' ? rawDsaMeta.contestsCompleted : (seedGoal?.dsaMeta?.contestsCompleted ?? 0),
      };
    }

    const rawSysMeta = (gRaw.systemsMeta && typeof gRaw.systemsMeta === 'object'
      ? (gRaw.systemsMeta as SystemsTelemetry)
      : seedGoal?.systemsMeta);
    let systemsMeta: SystemsTelemetry | undefined;
    if (rawSysMeta) {
      const buildsSource = Array.isArray(rawSysMeta.builds) ? rawSysMeta.builds : (seedGoal?.systemsMeta?.builds || []);
      systemsMeta = {
        primaryStack: rawSysMeta.primaryStack || seedGoal?.systemsMeta?.primaryStack || 'C++20 & Rust',
        focusTools: Array.isArray(rawSysMeta.focusTools)
          ? rawSysMeta.focusTools.map(String)
          : (seedGoal?.systemsMeta?.focusTools ? [...seedGoal.systemsMeta.focusTools] : []),
        buildsTarget: Math.max(1, Number(rawSysMeta.buildsTarget ?? seedGoal?.systemsMeta?.buildsTarget ?? 2)),
        labsDone: Math.max(0, Number(rawSysMeta.labsDone ?? seedGoal?.systemsMeta?.labsDone ?? 0)),
        labsTarget: Math.max(1, Number(rawSysMeta.labsTarget ?? seedGoal?.systemsMeta?.labsTarget ?? 8)),
        peakMetric: rawSysMeta.peakMetric || seedGoal?.systemsMeta?.peakMetric,
        builds: buildsSource.map((b, bi) => ({
          id: String(b.id || `sysb-${bi + 1}`),
          name: String(b.name || 'Systems Tool'),
          stack: String(b.stack || 'C++ / Rust'),
          status: (b.status === 'building' || b.status === 'shipped' ? b.status : 'planned') as SystemsBuildStatus,
          benchmark: b.benchmark ? String(b.benchmark) : undefined,
          url: b.url ? String(b.url) : undefined,
        })),
      };
    }

    const rawDistMeta = (gRaw.distSysMeta && typeof gRaw.distSysMeta === 'object'
      ? (gRaw.distSysMeta as DistSysTelemetry)
      : seedGoal?.distSysMeta);
    let distSysMeta: DistSysTelemetry | undefined;
    if (rawDistMeta) {
      const topicsSrc = Array.isArray(rawDistMeta.topics) ? rawDistMeta.topics : (seedGoal?.distSysMeta?.topics || []);
      const designsSrc = Array.isArray(rawDistMeta.designs) ? rawDistMeta.designs : (seedGoal?.distSysMeta?.designs || []);
      distSysMeta = {
        topics: topicsSrc.map((t, ti) => ({
          id: String(t.id || `dst-${ti + 1}`),
          label: String(t.label || 'Topic'),
          done: Math.max(0, Number(t.done) || 0),
          target: Math.max(1, Number(t.target) || 5),
        })),
        postmortemsDone: Math.max(0, Number(rawDistMeta.postmortemsDone ?? seedGoal?.distSysMeta?.postmortemsDone ?? 0)),
        postmortemsTarget: Math.max(1, Number(rawDistMeta.postmortemsTarget ?? seedGoal?.distSysMeta?.postmortemsTarget ?? 10)),
        designsTarget: Math.max(1, Number(rawDistMeta.designsTarget ?? seedGoal?.distSysMeta?.designsTarget ?? 2)),
        peakBenchmark: rawDistMeta.peakBenchmark || seedGoal?.distSysMeta?.peakBenchmark,
        designs: designsSrc.map((d, di) => ({
          id: String(d.id || `dsd-${di + 1}`),
          name: String(d.name || 'System Design'),
          components: String(d.components || 'Postgres · Redis'),
          status: (d.status === 'designing' || d.status === 'load_tested' ? d.status : 'planned') as DistSysDesignStatus,
          benchmark: d.benchmark ? String(d.benchmark) : undefined,
        })),
      };
    }

    const merged: GoalItem = {
      id,
      title: String(gRaw.title || seedGoal?.title || 'Untitled Goal'),
      target: String(gRaw.target ?? seedGoal?.target ?? ''),
      current: String(gRaw.current ?? seedGoal?.current ?? ''),
      deadline: String(gRaw.deadline ?? seedGoal?.deadline ?? ''),
      status,
      progress: clampPercent(Number(gRaw.progress ?? seedGoal?.progress ?? 0)),
      notes: String(gRaw.notes ?? seedGoal?.notes ?? ''),
      tasks,
      trackingMode: mode,
      track: (gRaw.track as ProgrammingTrack | undefined) ?? seedGoal?.track,
      unit: (gRaw.unit as string | undefined) ?? seedGoal?.unit,
      baselineValue: typeof gRaw.baselineValue === 'number' ? gRaw.baselineValue : seedGoal?.baselineValue,
      currentValue: typeof gRaw.currentValue === 'number' ? gRaw.currentValue : seedGoal?.currentValue,
      targetValue: typeof gRaw.targetValue === 'number' ? gRaw.targetValue : seedGoal?.targetValue,
      stretchValue: typeof gRaw.stretchValue === 'number' ? gRaw.stretchValue : seedGoal?.stretchValue,
      step: typeof gRaw.step === 'number' ? gRaw.step : seedGoal?.step,
      quickSteps: Array.isArray(gRaw.quickSteps) ? (gRaw.quickSteps as number[]) : seedGoal?.quickSteps,
      scoreWeight: typeof gRaw.scoreWeight === 'number' ? gRaw.scoreWeight : seedGoal?.scoreWeight,
      startDate: (gRaw.startDate as string | undefined) ?? seedGoal?.startDate,
      dependsOn: Array.isArray(gRaw.dependsOn) ? (gRaw.dependsOn as string[]) : seedGoal?.dependsOn,
      priority: (gRaw.priority as GoalItem['priority']) ?? seedGoal?.priority,
      logs: Array.isArray(gRaw.logs) ? (gRaw.logs as GoalLogEntry[]) : seedGoal?.logs || [],
      artifacts: rawArtifacts ? rawArtifacts.map(a => ({ ...a })) : [],
      dsaMeta,
      systemsMeta,
      distSysMeta,
      athleticsMeta: (gRaw.athleticsMeta && typeof gRaw.athleticsMeta === 'object'
        ? { ...(seedGoal?.athleticsMeta || {}), ...(gRaw.athleticsMeta as AthleticsTelemetry) }
        : seedGoal?.athleticsMeta ? { ...seedGoal.athleticsMeta } : undefined),
    };

    return merged;
  };

  const rawVersion = Number(raw.version || 1);
  const seedVersion = Number(seedClone.version || 5);

  const isUntouchedGoal = (g: Record<string, unknown>): boolean => {
    const status = String(g.status || 'Not started');
    const prog = Number(g.progress || 0);
    const curVal = Number(g.currentValue || 0);
    const baseVal = Number(g.baselineValue || 0);
    const logsLen = Array.isArray(g.logs) ? g.logs.length : 0;
    const customArts = Array.isArray(g.artifacts)
      ? g.artifacts.filter((a: any) => !String(a?.id || '').startsWith('art-rc-'))
      : [];
    const hasDoneTask = Array.isArray(g.tasks) && g.tasks.some((t: any) => t && typeof t === 'object' && t.done);
    return status === 'Not started' && prog === 0 && curVal <= baseVal && logsLen === 0 && customArts.length === 0 && !hasDoneTask;
  };

  const canUpgradeEmptyLegacySchema = (g: Record<string, unknown>): boolean => {
    const prog = Number(g.progress || 0);
    const curVal = Number(g.currentValue || 0);
    const baseVal = Number(g.baselineValue || 0);
    const customArts = Array.isArray(g.artifacts)
      ? g.artifacts.filter((a: any) => !String(a?.id || '').startsWith('art-rc-'))
      : [];
    const hasDoneTask = Array.isArray(g.tasks) && g.tasks.some((t: any) => t && typeof t === 'object' && t.done);
    return prog === 0 && curVal <= baseVal && customArts.length === 0 && !hasDoneTask;
  };

  const categories: GoalCategory[] = rawCategories.map((cRaw, idx) => {
    const id = String(cRaw.id || `cat-${idx + 1}`);
    const seedCat = seedClone.categories.find(sc => sc.id === id);
    const goalsRaw = Array.isArray(cRaw.goals) ? (cRaw.goals as Record<string, unknown>[]) : [];

    // Always clean up merged legacy duplicates (e.g. standalone `leetcode` / `Competitive programming`) even if `rawVersion` matches
    const isMergedContestDuplicate = (gRaw: Record<string, unknown>): boolean => {
      if (id !== 'programming' || seedGoalMap.has('leetcode')) return false;
      const gId = String(gRaw.id || '');
      if (gId === 'leetcode') return true;
      const gTitle = String(gRaw.title || '').trim().toLowerCase();
      return (gTitle === 'competitive programming' || gTitle === 'timed contest rating') && !seedGoalMap.has(gId);
    };

    // Pull any old standalone LeetCode rating before folding it into the unified DSA card
    const oldLeetcodeGoal = id === 'programming' ? goalsRaw.find(isMergedContestDuplicate) : undefined;
    const oldLeetcodeRating = Number(oldLeetcodeGoal?.currentValue || 0);
    const oldLeetcodeLogs = Array.isArray(oldLeetcodeGoal?.logs) ? (oldLeetcodeGoal?.logs as GoalLogEntry[]) : [];

    const goals = goalsRaw
      .filter(gRaw => !(rawVersion < seedVersion && id === 'programming' && gRaw.id === 'python' && !seedGoalMap.has('python') && isUntouchedGoal(gRaw)))
      .filter(gRaw => !isMergedContestDuplicate(gRaw))
      .map(gRaw => {
        const gId = String(gRaw.id || '');
        const seedGoal = seedGoalMap.get(gId);
        if (rawVersion < seedVersion && seedGoal) {
          if (isUntouchedGoal(gRaw) || ((id === 'programming' || id === 'athletics') && canUpgradeEmptyLegacySchema(gRaw))) {
            return JSON.parse(JSON.stringify(seedGoal)) as GoalItem;
          }
          // Preserve user's solved count, custom patterns, E/M/H & logs on DSA while upgrading schema
          const rawMeta = gRaw.dsaMeta as DsaTelemetry | undefined;
          if (gId === 'dsa' && seedGoal.dsaMeta && (!rawMeta || !rawMeta.contestTarget || Number(gRaw.targetValue || 0) < (seedGoal.targetValue || 450))) {
            const upgraded = JSON.parse(JSON.stringify(seedGoal)) as GoalItem;
            const prevSolved = Math.max(0, Number(gRaw.currentValue || 0));
            upgraded.currentValue = prevSolved;
            upgraded.logs = [
              ...(Array.isArray(gRaw.logs) ? (gRaw.logs as GoalLogEntry[]) : []),
              ...oldLeetcodeLogs,
            ].slice(0, 30);
            upgraded.artifacts = Array.isArray(gRaw.artifacts) ? (gRaw.artifacts as GoalArtifact[]) : [];
            if (typeof gRaw.notes === 'string' && gRaw.notes.trim() && !gRaw.notes.includes('reusable patterns')) {
              upgraded.notes = gRaw.notes;
            }
            if (upgraded.dsaMeta) {
              if (rawMeta?.difficulty) {
                upgraded.dsaMeta.difficulty = { ...rawMeta.difficulty };
              }
              if (Array.isArray(rawMeta?.patterns) && rawMeta.patterns.length > 0) {
                upgraded.dsaMeta.patterns = rawMeta.patterns.map((p, idxP) => ({
                  id: String(p.id || `pat-${idxP + 1}`),
                  label: String(p.label || upgraded.dsaMeta!.patterns[idxP]?.label || 'Pattern'),
                  done: Math.max(0, Number(p.done) || 0),
                  target: Math.max(1, Number(p.target) || upgraded.dsaMeta!.patterns[idxP]?.target || 100),
                }));
              } else if (prevSolved > 0) {
                upgraded.dsaMeta.patterns[0].done = Math.max(upgraded.dsaMeta.patterns[0].done, prevSolved);
              }
              if (Array.isArray(rawMeta?.upsolveQueue)) {
                upgraded.dsaMeta.upsolveQueue = rawMeta.upsolveQueue.map(u => ({ ...u }));
              }
              if (oldLeetcodeRating > 0) {
                upgraded.dsaMeta.contestRating = Math.max(upgraded.dsaMeta.contestRating || 0, oldLeetcodeRating);
              }
            }
            return syncGoalDerivedFields(upgraded);
          }
        }
        const normalized = normalizeGoal(gRaw);
        if (normalized.id === 'dsa' && normalized.dsaMeta && oldLeetcodeRating > 0) {
          normalized.dsaMeta.contestRating = Math.max(normalized.dsaMeta.contestRating || 0, oldLeetcodeRating);
          return syncGoalDerivedFields(normalized);
        }
        return normalized;
      });

    // Inject newly introduced canonical goals (such as `craft`) on version upgrades if raw already has seed siblings
    if (rawVersion < seedVersion && seedCat && goals.some(g => seedGoalMap.has(g.id))) {
      for (const sg of seedCat.goals) {
        if (!goals.some(g => g.id === sg.id) && !(sg.id === 'craft' && goals.some(g => g.id === 'python'))) {
          goals.push(JSON.parse(JSON.stringify(sg)) as GoalItem);
        }
      }
      // Align canonical seed goal ordering while preserving custom user goals at the end
      if (id === 'programming') {
        const seedOrder = new Map(seedCat.goals.map((sg, i) => [sg.id, i]));
        goals.sort((a, b) => (seedOrder.get(a.id) ?? 999) - (seedOrder.get(b.id) ?? 999));
      }
    }

    return {
      id,
      title: String(cRaw.title || seedCat?.title || 'Custom'),
      eyebrow: String(cRaw.eyebrow || seedCat?.eyebrow || ''),
      goals,
    };
  });

  const weeklyRaw = Array.isArray(raw.weeklyMetrics) ? (raw.weeklyMetrics as Record<string, unknown>[]) : [];
  const weeklyMetrics: WeeklyMetric[] = (weeklyRaw.length ? weeklyRaw : seedClone.weeklyMetrics).map((mRaw: any) => {
    const seedMetric = seedClone.weeklyMetrics.find(sm => sm.id === mRaw.id);
    return {
      id: String(mRaw.id || `metric-${Date.now()}`),
      label: String(mRaw.label || seedMetric?.label || 'Metric'),
      unit: String(mRaw.unit || seedMetric?.unit || 'units'),
      value: Math.max(0, Number(mRaw.value) || 0),
      target: rawVersion < seedVersion && seedMetric?.target ? seedMetric.target : (typeof mRaw.target === 'number' ? mRaw.target : seedMetric?.target),
      feedsCategory: mRaw.feedsCategory || seedMetric?.feedsCategory,
      history: Array.isArray(mRaw.history) ? mRaw.history.map((n: unknown) => Math.max(0, Number(n) || 0)) : (seedMetric?.history || [0, 0, 0, 0]),
    };
  });

  const programmingProfile: ProgrammingProfile | undefined =
    raw.programmingProfile && typeof raw.programmingProfile === 'object'
      ? { ...(raw.programmingProfile as ProgrammingProfile) }
      : seedClone.programmingProfile;

  const skillChecks: Record<string, string> = {};
  if (raw.skillChecks && typeof raw.skillChecks === 'object') {
    for (const [k, v] of Object.entries(raw.skillChecks as Record<string, unknown>)) {
      if (k && typeof v === 'string' && v) skillChecks[k] = v;
    }
  }

  const customSkillItems: Record<string, CustomSkillCheckItem[]> = {};
  if (raw.customSkillItems && typeof raw.customSkillItems === 'object') {
    for (const [goalId, list] of Object.entries(raw.customSkillItems as Record<string, unknown>)) {
      if (Array.isArray(list) && goalId) {
        customSkillItems[goalId] = list
          .filter((item: any) => item && typeof item.label === 'string' && item.label.trim())
          .map((item: any, idx: number) => ({
            id: String(item.id || `${goalId}-custom-${idx}`),
            tier: String(item.tier || 'Custom Weekly Reps'),
            label: String(item.label).trim(),
          }));
      }
    }
  }

  return {
    version: seedVersion,
    northStar: String(raw.northStar || seedClone.northStar),
    deadline: String(raw.deadline || seedClone.deadline),
    categories: categories.length > 0 ? categories : seedClone.categories,
    weeklyMetrics,
    programmingProfile,
    skillChecks,
    customSkillItems,
  };
}

export function toggleSkillCheck(vault: AmbitionVaultData, itemId: string, dateStr?: string): boolean {
  if (!itemId) return false;
  if (!vault.skillChecks || typeof vault.skillChecks !== 'object') vault.skillChecks = {};
  if (vault.skillChecks[itemId]) {
    delete vault.skillChecks[itemId];
    return false;
  }
  vault.skillChecks[itemId] = dateStr || new Date().toISOString().slice(0, 10);
  return true;
}

export function addCustomSkillItem(
  vault: AmbitionVaultData,
  goalId: string,
  tier: string,
  label: string
): CustomSkillCheckItem | null {
  const cleanLabel = label.trim();
  if (!goalId || !cleanLabel) return null;
  if (!vault.customSkillItems || typeof vault.customSkillItems !== 'object') vault.customSkillItems = {};
  const list = vault.customSkillItems[goalId] || [];
  const item: CustomSkillCheckItem = {
    id: `csk-${goalId}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    tier: tier.trim() || 'Personal Weekly Focus',
    label: cleanLabel,
  };
  list.push(item);
  vault.customSkillItems[goalId] = list;
  return item;
}

export function computeTaskProgress(tasks: GoalTask[]): { done: number; total: number; percent: number } {
  const total = tasks.length;
  if (total === 0) return { done: 0, total: 0, percent: 0 };
  const doneCount = tasks.filter(t => t.done).length;
  const totalWeight = tasks.reduce((acc, t) => acc + (t.weight && t.weight > 0 ? t.weight : 1), 0);
  const doneWeight = tasks.reduce((acc, t) => acc + (t.done ? (t.weight && t.weight > 0 ? t.weight : 1) : 0), 0);
  return {
    done: doneCount,
    total,
    percent: totalWeight > 0 ? clampPercent((doneWeight / totalWeight) * 100) : 0,
  };
}

export function computeGoalProgress(goal: GoalItem): {
  progress: number;
  stretchReached: boolean;
} {
  const mode: TrackingMode = goal.trackingMode || (goal.tasks.length > 0 ? 'milestones' : 'counter');
  const taskStats = computeTaskProgress(goal.tasks);

  if (goal.status === 'Done') {
    const val = goal.currentValue;
    const stretch = goal.stretchValue;
    const stretchReached = Boolean(
      stretch !== undefined &&
      val !== undefined &&
      (mode === 'time_lower' ? val <= stretch : val >= stretch)
    );
    return { progress: 100, stretchReached };
  }

  if (mode === 'time_lower') {
    const base = goal.baselineValue;
    const cur = goal.currentValue;
    const target = goal.targetValue;
    if (base !== undefined && cur !== undefined && target !== undefined && base > target) {
      const pct = ((base - cur) / (base - target)) * 100;
      return {
        progress: clampPercent(pct),
        stretchReached: Boolean(goal.stretchValue !== undefined && cur <= goal.stretchValue),
      };
    }
    return { progress: clampPercent(goal.progress), stretchReached: false };
  }

  if (goal.id === 'dsa' && goal.dsaMeta?.contestTarget) {
    const base = goal.baselineValue ?? 0;
    const cur = goal.currentValue ?? 0;
    const target = goal.targetValue ?? 450;
    const volumePct = target > base ? Math.min(100, Math.max(0, ((cur - base) / (target - base)) * 100)) : 0;

    const cBase = goal.dsaMeta.contestBaseline ?? 1400;
    const cTarget = goal.dsaMeta.contestTarget ?? 1900;
    const cCur = goal.dsaMeta.contestRating ?? 0;
    const contestPct = cCur > cBase
      ? Math.min(100, ((cCur - cBase) / (cTarget - cBase)) * 100)
      : cCur > 0 ? 5 : 0;

    const combined = volumePct * 0.65 + contestPct * 0.25 + taskStats.percent * 0.10;
    const stretchReached = Boolean(
      cur >= (goal.stretchValue ?? 550) &&
      cCur >= (goal.dsaMeta.contestStretch ?? 2050) &&
      taskStats.percent === 100
    );
    return { progress: clampPercent(combined), stretchReached };
  }

  if (goal.id === 'rust' && goal.systemsMeta) {
    const sm = goal.systemsMeta;
    const buildsTarget = Math.max(1, sm.buildsTarget || 2);
    const shippedCount = (sm.builds || []).filter(b => b.status === 'shipped').length;
    const buildingCount = (sm.builds || []).filter(b => b.status === 'building').length;
    const buildPct = Math.min(100, ((shippedCount + buildingCount * 0.35) / buildsTarget) * 100);

    const labsTarget = Math.max(1, sm.labsTarget || 8);
    const labsPct = Math.min(100, ((sm.labsDone || 0) / labsTarget) * 100);
    const combined = buildPct * 0.50 + labsPct * 0.25 + taskStats.percent * 0.25;
    const stretchReached = Boolean(shippedCount > buildsTarget && (sm.labsDone || 0) >= labsTarget && taskStats.percent === 100);
    return { progress: clampPercent(combined), stretchReached };
  }

  if (goal.id === 'systems' && goal.distSysMeta) {
    const dm = goal.distSysMeta;
    const topicDone = (dm.topics || []).reduce((s, t) => s + Math.min(t.done, t.target), 0);
    const topicTotal = Math.max(1, (dm.topics || []).reduce((s, t) => s + Math.max(1, t.target), 0));
    const topicPct = (topicDone / topicTotal) * 100;

    const pmPct = Math.min(100, ((dm.postmortemsDone || 0) / Math.max(1, dm.postmortemsTarget || 10)) * 100);
    const dTarget = Math.max(1, dm.designsTarget || 2);
    const loadTestedCount = (dm.designs || []).filter(d => d.status === 'load_tested').length;
    const designingCount = (dm.designs || []).filter(d => d.status === 'designing').length;
    const designPct = Math.min(100, ((loadTestedCount + designingCount * 0.35) / dTarget) * 100);

    const combined = topicPct * 0.45 + pmPct * 0.25 + designPct * 0.20 + taskStats.percent * 0.10;
    const stretchReached = Boolean(
      topicPct >= 100 &&
      (dm.postmortemsDone || 0) > (dm.postmortemsTarget || 10) &&
      loadTestedCount >= dTarget &&
      taskStats.percent === 100
    );
    return { progress: clampPercent(combined), stretchReached };
  }

  if (goal.id === 'calisthenics' && goal.athleticsMeta?.sport === 'calisthenics') {
    const am = goal.athleticsMeta;
    const hsPct = Math.min(100, ((am.handstandSec || 0) / Math.max(1, am.handstandTargetSec || 15)) * 100);
    const puPct = Math.min(100, ((am.pullupsMax || 0) / Math.max(1, am.pullupsTarget || 15)) * 100);
    const combined = hsPct * 0.40 + puPct * 0.40 + taskStats.percent * 0.20;
    return { progress: clampPercent(combined), stretchReached: hsPct >= 100 && puPct >= 100 && taskStats.percent === 100 };
  }

  if (goal.id === 'swimming' && goal.athleticsMeta?.sport === 'swimming') {
    const am = goal.athleticsMeta;
    const mPct = Math.min(100, ((am.continuousMeters || 0) / Math.max(1, am.targetMeters || 400)) * 100);
    const sPct = Math.min(100, ((am.poolSessions || 0) / Math.max(1, am.targetSessions || 24)) * 100);
    const combined = mPct * 0.50 + sPct * 0.25 + taskStats.percent * 0.25;
    return { progress: clampPercent(combined), stretchReached: mPct >= 100 && taskStats.percent === 100 };
  }

  if (mode === 'benchmark' || mode === 'counter' || mode === 'currency' || mode === 'rating') {
    const base = goal.baselineValue ?? 0;
    const cur = goal.currentValue;
    const target = goal.targetValue;

    if (mode === 'rating' && (cur === undefined || cur <= 0)) {
      return { progress: taskStats.total > 0 ? Math.min(15, Math.round(taskStats.percent * 0.15)) : 0, stretchReached: false };
    }

    if (cur !== undefined && target !== undefined && target > base) {
      const pct = ((cur - base) / (target - base)) * 100;
      const stretchReached = Boolean(goal.stretchValue !== undefined && cur >= goal.stretchValue);
      return { progress: clampPercent(pct), stretchReached };
    }
    return { progress: clampPercent(goal.progress), stretchReached: false };
  }

  if (mode === 'composite') {
    const weight = goal.scoreWeight ?? 0.35;
    const base = goal.baselineValue ?? 0;
    const cur = goal.currentValue ?? base;
    const target = goal.targetValue ?? 100;
    const scorePct = target > base ? clampPercent(((cur - base) / (target - base)) * 100) : 0;

    let combined = 0;
    if (taskStats.total > 0 && target > base) {
      combined = taskStats.percent * (1 - weight) + scorePct * weight;
    } else if (taskStats.total > 0) {
      combined = taskStats.percent;
    } else {
      combined = scorePct;
    }

    const stretchReached = Boolean(goal.stretchValue !== undefined && cur >= goal.stretchValue && taskStats.percent === 100);
    return { progress: clampPercent(combined), stretchReached };
  }

  // milestones
  if (taskStats.total > 0) {
    return { progress: taskStats.percent, stretchReached: false };
  }
  return { progress: clampPercent(goal.progress), stretchReached: false };
}

export function syncGoalDerivedFields(goal: GoalItem): GoalItem {
  const { progress } = computeGoalProgress(goal);
  goal.progress = progress;

  const mode = goal.trackingMode || 'milestones';
  const unit = goal.unit || '';

  if (goal.id === 'dsa' && goal.dsaMeta?.contestTarget && goal.currentValue !== undefined && goal.targetValue !== undefined) {
    const cCur = goal.dsaMeta.contestRating || 0;
    const ratingStr = cCur > 0 ? `${cCur} ${getDsaTierLabel(cCur)}` : 'Unrated';
    goal.current = `${goal.currentValue} / ${goal.targetValue} ${unit || 'problems'} · ${ratingStr}`;
  } else if (goal.id === 'rust' && goal.systemsMeta) {
    const sm = goal.systemsMeta;
    const shipped = (sm.builds || []).filter(b => b.status === 'shipped').length;
    const bTarget = sm.buildsTarget || 2;
    const labsDone = sm.labsDone || 0;
    const lTarget = sm.labsTarget || 8;
    goal.current = `${shipped}/${bTarget} builds shipped · ${labsDone}/${lTarget} OS labs`;
  } else if (goal.id === 'systems' && goal.distSysMeta) {
    const dm = goal.distSysMeta;
    const topicDone = (dm.topics || []).reduce((s, t) => s + t.done, 0);
    const topicTotal = (dm.topics || []).reduce((s, t) => s + t.target, 0);
    const tested = (dm.designs || []).filter(d => d.status === 'load_tested').length;
    goal.current = `${topicDone}/${topicTotal} drills · ${dm.postmortemsDone}/${dm.postmortemsTarget} incidents · ${tested}/${dm.designsTarget} load-tested`;
  } else if (goal.id === 'calisthenics' && goal.athleticsMeta?.sport === 'calisthenics') {
    const am = goal.athleticsMeta;
    goal.current = `${am.handstandSec || 0}s HS · ${am.pullupsMax || 0}/${am.pullupsTarget || 15} pull-ups`;
  } else if (goal.id === 'swimming' && goal.athleticsMeta?.sport === 'swimming') {
    const am = goal.athleticsMeta;
    goal.current = `${am.continuousMeters || 0}m / ${am.targetMeters || 400}m · ${am.poolSessions || 0}/${am.targetSessions || 24} swims`;
  } else if (mode === 'counter' && goal.currentValue !== undefined && goal.targetValue !== undefined) {
    goal.current = `${goal.currentValue} / ${goal.targetValue}${unit ? ' ' + unit : ''}`;
  } else if (mode === 'currency' && goal.currentValue !== undefined && goal.targetValue !== undefined) {
    goal.current = `${formatIndianRupees(goal.currentValue)} / ${formatIndianRupees(goal.targetValue)}`;
  } else if (mode === 'time_lower' && goal.currentValue !== undefined) {
    const km = goal.id === 'five-k' ? 5 : 0;
    const paceSuffix = km > 0 ? ` (${formatSecondsToTime(goal.currentValue / km)} /km)` : '';
    goal.current = `${formatSecondsToTime(goal.currentValue)}${paceSuffix}`;
  } else if (mode === 'benchmark' && goal.currentValue !== undefined) {
    goal.current = formatMetricValue(goal.currentValue, unit, 'benchmark');
  } else if (mode === 'rating') {
    goal.current = goal.currentValue && goal.currentValue > 0
      ? `${goal.currentValue}${unit ? ' ' + unit : ''}`
      : 'Unrated (needs first contest)';
  } else if (mode === 'composite') {
    const taskStats = computeTaskProgress(goal.tasks);
    const scorePart = goal.currentValue && goal.currentValue > 0 ? ` · Score ${goal.currentValue}${unit ? unit : ''}` : '';
    goal.current = `${taskStats.done}/${taskStats.total} milestones${scorePart}`;
  } else if (mode === 'milestones' && goal.tasks.length > 0) {
    const taskStats = computeTaskProgress(goal.tasks);
    if (taskStats.done === taskStats.total) {
      goal.current = `${taskStats.done}/${taskStats.total} stages complete`;
    } else if (taskStats.done > 0) {
      const next = goal.tasks.find(t => !t.done);
      goal.current = `${taskStats.done}/${taskStats.total} done${next ? ` · Next: ${next.label}` : ''}`;
    }
  }

  // Keep status consistent with actual measurable progress
  if (progress >= 100) {
    goal.status = 'Done';
  } else if (progress > 0 || (goal.logs && goal.logs.length > 0)) {
    if (goal.status === 'Not started') {
      goal.status = 'In progress';
    }
  }

  return goal;
}

export function applyGoalCheckIn(
  goal: GoalItem,
  update: { numericValue?: number; delta?: number; note?: string; date?: string }
): GoalItem {
  const dateStr = update.date || new Date().toISOString().slice(0, 10);
  const mode = goal.trackingMode || 'counter';

  let nextVal = goal.currentValue ?? goal.baselineValue ?? 0;
  if (update.numericValue !== undefined && Number.isFinite(update.numericValue)) {
    nextVal = Math.max(0, update.numericValue);
  } else if (update.delta !== undefined && Number.isFinite(update.delta)) {
    nextVal = Math.max(0, nextVal + update.delta);
  }

  goal.currentValue = nextVal;
  if (!Array.isArray(goal.logs)) goal.logs = [];
  goal.logs.unshift({
    date: dateStr,
    value: nextVal,
    display: formatMetricValue(nextVal, goal.unit || '', mode),
    note: update.note?.trim() || undefined,
  });
  goal.logs = goal.logs.slice(0, 30);

  return syncGoalDerivedFields(goal);
}

export function ensureDsaMeta(goal: GoalItem): DsaTelemetry {
  if (!goal.dsaMeta) {
    goal.dsaMeta = {
      difficulty: { easy: 0, medium: 0, hard: 0 },
      patterns: [
        { id: 'arrays', label: 'Arrays / 2-Ptr / Sliding Window / BS', done: 0, target: 110 },
        { id: 'trees', label: 'Recursion / Backtracking / Trees / BST', done: 0, target: 110 },
        { id: 'graphs', label: 'Graphs / Shortest Paths / DSU / Greedy', done: 0, target: 115 },
        { id: 'dp', label: 'Dynamic Programming / Bitmask / Timed Sets', done: 0, target: 115 },
      ],
      upsolveQueue: [],
    };
  }
  return goal.dsaMeta;
}

export function addGoalArtifact(
  goal: GoalItem,
  input: { title: string; kind: ArtifactKind; url: string; metric?: string; date?: string }
): GoalItem {
  const title = input.title.trim();
  const url = input.url.trim();
  if (!title || !url) return goal;

  const date = input.date || new Date().toISOString().slice(0, 10);
  if (!Array.isArray(goal.artifacts)) goal.artifacts = [];
  goal.artifacts.unshift({
    id: `art-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    kind: input.kind || 'repo',
    url,
    metric: input.metric?.trim() || undefined,
    date,
  });
  goal.artifacts = goal.artifacts.slice(0, 20);

  if (!Array.isArray(goal.logs)) goal.logs = [];
  goal.logs.unshift({
    date,
    display: `Proof attached: ${title}`,
    note: input.metric?.trim() || undefined,
  });
  goal.logs = goal.logs.slice(0, 30);
  return syncGoalDerivedFields(goal);
}

export function removeGoalArtifact(goal: GoalItem, artifactId: string): GoalItem {
  if (!Array.isArray(goal.artifacts)) return goal;
  goal.artifacts = goal.artifacts.filter(a => a.id !== artifactId);
  return syncGoalDerivedFields(goal);
}

export function logDsaPractice(
  vault: AmbitionVaultData,
  input: {
    count?: number;
    patternId: string;
    difficulty: DsaDifficulty;
    problemName?: string;
    needsUpsolve?: boolean;
    syncWeekly?: boolean;
    date?: string;
  }
): GoalItem | null {
  const dsaGoal = vault.categories.flatMap(c => c.goals).find(g => g.id === 'dsa');
  if (!dsaGoal) return null;

  const count = Math.max(1, Math.round(input.count || 1));
  const dateStr = input.date || new Date().toISOString().slice(0, 10);
  const meta = ensureDsaMeta(dsaGoal);

  meta.difficulty[input.difficulty] = (meta.difficulty[input.difficulty] || 0) + count;
  const bucket = meta.patterns.find(p => p.id === input.patternId) || meta.patterns[0];
  if (bucket) {
    bucket.done = (bucket.done || 0) + count;
  }

  // If a pattern bucket hits its milestone target, auto-check its matching goal task cleanly
  const patternTaskMap: Record<string, string> = {
    arrays: 'dsa-1',
    trees: 'dsa-2',
    graphs: 'dsa-3',
    dp: 'dsa-4',
  };
  if (bucket && bucket.done >= bucket.target) {
    const tId = patternTaskMap[bucket.id];
    const matchedTask = dsaGoal.tasks.find(t => t.id === tId);
    if (matchedTask) matchedTask.done = true;
  }

  const problemTitle = input.problemName?.trim();
  if (input.needsUpsolve && problemTitle) {
    meta.upsolveQueue.unshift({
      id: `up-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      problem: problemTitle,
      pattern: bucket?.label.split('/')[0].trim() || input.patternId,
      difficulty: input.difficulty,
      addedAt: dateStr,
    });
    meta.upsolveQueue = meta.upsolveQueue.slice(0, 30);
  }

  const nextVal = (dsaGoal.currentValue ?? 0) + count;
  dsaGoal.currentValue = nextVal;

  const diffTag = input.difficulty.toUpperCase();
  const patTag = bucket?.label.split('/')[0].trim() || input.patternId;
  if (!Array.isArray(dsaGoal.logs)) dsaGoal.logs = [];
  dsaGoal.logs.unshift({
    date: dateStr,
    value: nextVal,
    display: `+${count} ${patTag} [${diffTag}] -> ${nextVal}/${dsaGoal.targetValue || 450}`,
    note: problemTitle ? `${problemTitle}${input.needsUpsolve ? ' (queued upsolve)' : ''}` : undefined,
  });
  dsaGoal.logs = dsaGoal.logs.slice(0, 30);

  if (input.syncWeekly !== false) {
    const weeklyDsa = vault.weeklyMetrics.find(m => m.id === 'dsa');
    if (weeklyDsa) {
      weeklyDsa.value = Math.max(0, (Number(weeklyDsa.value) || 0) + count);
    }
  }

  return syncGoalDerivedFields(dsaGoal);
}

export function formatPatternBucketsText(patterns: DsaPatternBucket[]): string {
  return (patterns || [])
    .map(p => `${p.label} | ${p.done} / ${p.target}`)
    .join('\n');
}

export function parsePatternBucketsText(
  rawText: string,
  existing: DsaPatternBucket[] = []
): DsaPatternBucket[] {
  return String(rawText || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const [labelPart, countsPart] = line.split('|').map(s => s.trim());
      const label = labelPart || `Pattern ${idx + 1}`;
      let done = 0;
      let target = 100;
      if (countsPart) {
        const nums = countsPart.match(/\d+/g);
        if (nums && nums.length >= 2) {
          done = Math.max(0, Number(nums[0]) || 0);
          target = Math.max(1, Number(nums[1]) || 100);
        } else if (nums && nums.length === 1) {
          target = Math.max(1, Number(nums[0]) || 100);
        }
      }
      const prev = existing.find(e => e.label === label) || existing[idx];
      const slug = prev?.id || label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `pat-${idx + 1}`;
      return { id: slug, label, done, target };
    });
}

export function undoDsaSolve(vault: AmbitionVaultData, syncWeekly: boolean = true): GoalItem | null {
  const dsaGoal = vault.categories.flatMap(c => c.goals).find(g => g.id === 'dsa');
  if (!dsaGoal) return null;
  const meta = ensureDsaMeta(dsaGoal);

  const logs = dsaGoal.logs || [];
  const solveLogIdx = logs.findIndex(l => /^\+\d+\s+/.test(l.display || ''));
  let revertedCount = 1;

  if (solveLogIdx >= 0) {
    const entry = logs[solveLogIdx];
    const match = (entry.display || '').match(/^\+(\d+)\s+(.+?)\s+\[(EASY|MEDIUM|HARD)\]/i);
    if (match) {
      revertedCount = Math.max(1, Number(match[1]) || 1);
      const patName = match[2].trim().toLowerCase();
      const diff = match[3].toLowerCase() as DsaDifficulty;
      meta.difficulty[diff] = Math.max(0, (meta.difficulty[diff] || 0) - revertedCount);
      const pat = meta.patterns.find(p => p.label.toLowerCase().startsWith(patName) || p.label.toLowerCase().includes(patName));
      if (pat) pat.done = Math.max(0, (pat.done || 0) - revertedCount);
    }
    logs.splice(solveLogIdx, 1);
  }

  dsaGoal.currentValue = Math.max(0, (dsaGoal.currentValue ?? 0) - revertedCount);
  if (syncWeekly) {
    const weeklyDsa = vault.weeklyMetrics.find(m => m.id === 'dsa');
    if (weeklyDsa) {
      weeklyDsa.value = Math.max(0, (Number(weeklyDsa.value) || 0) - revertedCount);
    }
  }

  return syncGoalDerivedFields(dsaGoal);
}

export function getDsaTierLabel(rating: number | undefined): string {
  const r = Number(rating || 0);
  if (r <= 0) return 'Unrated';
  if (r >= 2050) return 'Guardian';
  if (r >= 1850) return 'Knight';
  if (r >= 1650) return 'Specialist';
  return 'Pupil';
}

export function logContestCheckIn(
  goal: GoalItem,
  input: { rating: number; solved?: number; contestsCount?: number; note?: string; date?: string }
): GoalItem {
  const meta = ensureDsaMeta(goal);
  const dateStr = input.date || new Date().toISOString().slice(0, 10);
  const rating = Math.max(0, Math.round(input.rating));
  meta.contestRating = rating;
  if (input.contestsCount !== undefined && Number.isFinite(input.contestsCount)) {
    meta.contestsCompleted = Math.max(0, Math.round(input.contestsCount));
  } else {
    meta.contestsCompleted = (meta.contestsCompleted || 0) + 1;
  }

  const targetRating = meta.contestTarget || 1900;
  if (rating >= targetRating && (meta.contestsCompleted || 0) >= 15) {
    const contestTask = goal.tasks.find(t => t.id === 'dsa-5');
    if (contestTask) contestTask.done = true;
  }

  const solvedPart = input.solved !== undefined && Number.isFinite(input.solved) ? ` (${input.solved}/4 solved)` : '';
  if (!Array.isArray(goal.logs)) goal.logs = [];
  goal.logs.unshift({
    date: dateStr,
    display: `Contest #${meta.contestsCompleted}: ${rating} rating${solvedPart}`,
    note: input.note?.trim() || undefined,
  });
  goal.logs = goal.logs.slice(0, 30);

  return syncGoalDerivedFields(goal);
}

export function resolveUpsolveItem(goal: GoalItem, upsolveId: string, dateStr?: string): GoalItem {
  const meta = ensureDsaMeta(goal);
  const item = meta.upsolveQueue.find(u => u.id === upsolveId);
  if (!item) return goal;
  meta.upsolveQueue = meta.upsolveQueue.filter(u => u.id !== upsolveId);
  if (!Array.isArray(goal.logs)) goal.logs = [];
  goal.logs.unshift({
    date: dateStr || new Date().toISOString().slice(0, 10),
    display: `Upsolved cold: ${item.problem} [${item.difficulty.toUpperCase()}]`,
  });
  goal.logs = goal.logs.slice(0, 30);
  return syncGoalDerivedFields(goal);
}

export function ensureSystemsMeta(goal: GoalItem): SystemsTelemetry {
  if (!goal.systemsMeta) {
    goal.systemsMeta = {
      primaryStack: 'C++20 & Rust',
      focusTools: ['POSIX / epoll', 'ASan / Valgrind', 'perf / Flamegraphs', 'Tokio Async'],
      buildsTarget: 2,
      labsDone: 0,
      labsTarget: 8,
      builds: [],
    };
  }
  return goal.systemsMeta;
}

export function adjustSystemsLabs(goal: GoalItem, delta: number, dateStr?: string): GoalItem {
  const sm = ensureSystemsMeta(goal);
  const next = Math.max(0, (sm.labsDone || 0) + delta);
  sm.labsDone = next;
  if (!Array.isArray(goal.logs)) goal.logs = [];
  if (delta > 0) {
    goal.logs.unshift({
      date: dateStr || new Date().toISOString().slice(0, 10),
      display: `Systems/OS lab completed -> ${next}/${sm.labsTarget || 8}`,
    });
    goal.logs = goal.logs.slice(0, 30);
  }
  return syncGoalDerivedFields(goal);
}

export function cycleSystemsBuildStatus(goal: GoalItem, buildId: string, dateStr?: string): GoalItem {
  const sm = ensureSystemsMeta(goal);
  const b = sm.builds.find(item => item.id === buildId);
  if (!b) return goal;
  const order: SystemsBuildStatus[] = ['planned', 'building', 'shipped'];
  const nextStatus = order[(order.indexOf(b.status) + 1) % order.length];
  b.status = nextStatus;

  if (!Array.isArray(goal.logs)) goal.logs = [];
  goal.logs.unshift({
    date: dateStr || new Date().toISOString().slice(0, 10),
    display: `Build "${b.name}" [${b.stack}] -> ${nextStatus.toUpperCase()}`,
    note: b.benchmark || undefined,
  });
  goal.logs = goal.logs.slice(0, 30);
  return syncGoalDerivedFields(goal);
}

export function addSystemsBuild(
  goal: GoalItem,
  input: { name: string; stack: string; status?: SystemsBuildStatus; benchmark?: string; url?: string; date?: string }
): GoalItem {
  const name = input.name.trim();
  if (!name) return goal;
  const sm = ensureSystemsMeta(goal);
  const dateStr = input.date || new Date().toISOString().slice(0, 10);
  const status: SystemsBuildStatus = input.status || 'building';

  const existing = sm.builds.find(b => b.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    existing.stack = input.stack.trim() || existing.stack;
    existing.status = status;
    if (input.benchmark?.trim()) existing.benchmark = input.benchmark.trim();
    if (input.url?.trim()) existing.url = input.url.trim();
  } else {
    sm.builds.push({
      id: `sysb-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name,
      stack: input.stack.trim() || 'C++ / Rust',
      status,
      benchmark: input.benchmark?.trim() || undefined,
      url: input.url?.trim() || undefined,
    });
  }

  if (input.benchmark?.trim()) sm.peakMetric = input.benchmark.trim();
  if (!Array.isArray(goal.logs)) goal.logs = [];
  goal.logs.unshift({
    date: dateStr,
    display: `Systems build: ${name} (${input.stack.trim() || 'C++/Rust'}) [${status}]`,
    note: input.benchmark?.trim() || undefined,
  });
  goal.logs = goal.logs.slice(0, 30);
  return syncGoalDerivedFields(goal);
}

export function formatSystemsBuildsText(builds: SystemsBuildItem[]): string {
  return (builds || [])
    .map(b => `${b.name} | ${b.stack} | ${b.status}${b.benchmark ? ` | ${b.benchmark}` : ''}`)
    .join('\n');
}

export function parseSystemsBuildsText(rawText: string, existing: SystemsBuildItem[] = []): SystemsBuildItem[] {
  return String(rawText || '')
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const parts = line.split('|').map(p => p.trim());
      const name = parts[0] || `Systems Build #${idx + 1}`;
      const stack = parts[1] || 'C++ / Rust';
      const rawStatus = (parts[2] || 'planned').toLowerCase();
      const status: SystemsBuildStatus =
        rawStatus === 'shipped' || rawStatus === 'done'
          ? 'shipped'
          : rawStatus === 'building' || rawStatus === 'wip'
            ? 'building'
            : 'planned';
      const benchmark = parts[3] || undefined;
      const prev = existing.find(e => e.name === name) || existing[idx];
      return {
        id: prev?.id || `sysb-${idx + 1}`,
        name,
        stack,
        status,
        benchmark: benchmark ?? prev?.benchmark,
        url: prev?.url,
      };
    });
}

export function ensureDistSysMeta(goal: GoalItem): DistSysTelemetry {
  if (!goal.distSysMeta) {
    goal.distSysMeta = {
      topics: [
        { id: 'sql-btree', label: 'SQL / B-Trees / EXPLAIN', done: 0, target: 10 },
        { id: 'mvcc-wal', label: 'MVCC / ACID / WAL / Locks', done: 0, target: 6 },
        { id: 'cache-queue', label: 'Caching / Rate-Limit / Queues', done: 0, target: 4 },
        { id: 'rep-shard', label: 'Replication / Sharding / Raft', done: 0, target: 4 },
      ],
      postmortemsDone: 0,
      postmortemsTarget: 10,
      designsTarget: 2,
      designs: [],
    };
  }
  return goal.distSysMeta;
}

export function logDistSysDrill(
  goal: GoalItem,
  topicId: string,
  delta: number = 1,
  dateStr?: string
): GoalItem {
  const dm = ensureDistSysMeta(goal);
  const topic = dm.topics.find(t => t.id === topicId) || dm.topics[0];
  if (!topic) return goal;
  topic.done = Math.max(0, (topic.done || 0) + delta);
  const date = dateStr || new Date().toISOString().slice(0, 10);
  if (!Array.isArray(goal.logs)) goal.logs = [];
  if (delta > 0) {
    goal.logs.unshift({
      date,
      display: `+${delta} ${topic.label.split('/')[0].trim()} -> ${topic.done}/${topic.target}`,
    });
    goal.logs = goal.logs.slice(0, 30);
  }
  return syncGoalDerivedFields(goal);
}

export function logDistSysPostmortem(
  goal: GoalItem,
  outageName: string,
  delta: number = 1,
  dateStr?: string
): GoalItem {
  const dm = ensureDistSysMeta(goal);
  dm.postmortemsDone = Math.max(0, (dm.postmortemsDone || 0) + delta);
  const date = dateStr || new Date().toISOString().slice(0, 10);
  if (delta > 0 && outageName.trim()) {
    addGoalArtifact(goal, {
      title: `Postmortem: ${outageName.trim()}`,
      kind: 'incident',
      url: '/incidents/',
      metric: `Incident #${dm.postmortemsDone}/${dm.postmortemsTarget}`,
      date,
    });
  }
  return syncGoalDerivedFields(goal);
}

export function cycleDistSysDesignStatus(goal: GoalItem, designId: string, dateStr?: string): GoalItem {
  const dm = ensureDistSysMeta(goal);
  const item = dm.designs.find(d => d.id === designId);
  if (!item) return goal;
  const order: DistSysDesignStatus[] = ['planned', 'designing', 'load_tested'];
  item.status = order[(order.indexOf(item.status) + 1) % order.length];
  if (!Array.isArray(goal.logs)) goal.logs = [];
  goal.logs.unshift({
    date: dateStr || new Date().toISOString().slice(0, 10),
    display: `Architecture "${item.name}" -> ${item.status.replace('_', ' ').toUpperCase()}`,
    note: item.benchmark || undefined,
  });
  goal.logs = goal.logs.slice(0, 30);
  return syncGoalDerivedFields(goal);
}

export function addDistSysDesign(
  goal: GoalItem,
  input: { name: string; components: string; status?: DistSysDesignStatus; benchmark?: string; date?: string }
): GoalItem {
  const name = input.name.trim();
  if (!name) return goal;
  const dm = ensureDistSysMeta(goal);
  const status: DistSysDesignStatus = input.status || 'designing';
  const existing = dm.designs.find(d => d.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    existing.components = input.components.trim() || existing.components;
    existing.status = status;
    if (input.benchmark?.trim()) existing.benchmark = input.benchmark.trim();
  } else {
    dm.designs.push({
      id: `dsd-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name,
      components: input.components.trim() || 'Postgres · Redis · Worker',
      status,
      benchmark: input.benchmark?.trim() || undefined,
    });
  }
  if (input.benchmark?.trim()) dm.peakBenchmark = input.benchmark.trim();
  if (!Array.isArray(goal.logs)) goal.logs = [];
  goal.logs.unshift({
    date: input.date || new Date().toISOString().slice(0, 10),
    display: `DistSys design: ${name} [${status}]`,
    note: input.benchmark?.trim() || undefined,
  });
  goal.logs = goal.logs.slice(0, 30);
  return syncGoalDerivedFields(goal);
}

export function formatDistSysDesignsText(designs: DistSysDesignItem[]): string {
  return (designs || [])
    .map(d => `${d.name} | ${d.components} | ${d.status}${d.benchmark ? ` | ${d.benchmark}` : ''}`)
    .join('\n');
}

export function parseDistSysDesignsText(rawText: string, existing: DistSysDesignItem[] = []): DistSysDesignItem[] {
  return String(rawText || '')
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const parts = line.split('|').map(p => p.trim());
      const name = parts[0] || `System Design #${idx + 1}`;
      const components = parts[1] || 'Postgres · Redis · Queue';
      const rawSt = (parts[2] || 'planned').toLowerCase();
      const status: DistSysDesignStatus =
        rawSt === 'load_tested' || rawSt === 'tested' || rawSt === 'shipped'
          ? 'load_tested'
          : rawSt === 'designing' || rawSt === 'building'
            ? 'designing'
            : 'planned';
      const benchmark = parts[3] || undefined;
      const prev = existing.find(e => e.name === name) || existing[idx];
      return { id: prev?.id || `dsd-${idx + 1}`, name, components, status, benchmark: benchmark ?? prev?.benchmark };
    });
}

export function roundToPlateKg(kg: number): number {
  if (!Number.isFinite(kg) || kg <= 0) return 0;
  return Math.round(kg / 2.5) * 2.5;
}

export function computeRepMax1RM(weightKg: number, reps: number): number {
  if (!Number.isFinite(weightKg) || weightKg <= 0) return 0;
  if (!Number.isFinite(reps) || reps <= 1) return Math.round(weightKg * 2) / 2;
  return Math.round(weightKg * (1 + reps / 30) * 2) / 2;
}

export function formatPlateLoadPerSide(totalKg: number): string {
  const perSide = (totalKg - 20) / 2;
  if (perSide <= 0) return 'Bar (20 kg)';
  const plates = [25, 20, 15, 10, 5, 2.5, 1.25];
  const used: number[] = [];
  let rem = Math.round(perSide * 4) / 4;
  for (const p of plates) {
    while (rem >= p - 0.001) {
      used.push(p);
      rem -= p;
    }
  }
  return used.length ? `${used.join('+')}/side` : 'Bar';
}

export function computeStrengthZones(oneRmKg: number): {
  hypertrophy75: number;
  heavy85: number;
  peak925: number;
  platesPerSide: string;
} {
  const base = Math.max(20, oneRmKg || 20);
  return {
    hypertrophy75: roundToPlateKg(base * 0.75),
    heavy85: roundToPlateKg(base * 0.85),
    peak925: roundToPlateKg(base * 0.925),
    platesPerSide: formatPlateLoadPerSide(base),
  };
}

export function compute5KPaceZones(fiveKSeconds: number): {
  currentPacePerKm: string;
  easyZone2: string;
  tempoPace: string;
  interval1k: string;
  nextMilestoneLabel: string;
  nextMilestoneSplit: string;
} {
  const sec = Math.max(900, fiveKSeconds || 1425);
  const perKm = sec / 5;
  let nextTargetTotal = 1080; // 18:00
  let nextMilestoneLabel = 'Sub-18:00';
  if (sec > 1320) { nextTargetTotal = 1320; nextMilestoneLabel = 'Sub-22:00'; }
  else if (sec > 1200) { nextTargetTotal = 1200; nextMilestoneLabel = 'Sub-20:00'; }
  else if (sec > 1080) { nextTargetTotal = 1080; nextMilestoneLabel = 'Sub-18:00'; }
  else { nextTargetTotal = 1020; nextMilestoneLabel = 'Sub-17:00'; }

  return {
    currentPacePerKm: `${formatSecondsToTime(perKm)}/km`,
    easyZone2: `${formatSecondsToTime(perKm + 65)}–${formatSecondsToTime(perKm + 85)}`,
    tempoPace: `${formatSecondsToTime(perKm + 18)}/km`,
    interval1k: `${formatSecondsToTime(Math.max(150, perKm - 12))}/km`,
    nextMilestoneLabel,
    nextMilestoneSplit: `${formatSecondsToTime(nextTargetTotal / 5)}/km`,
  };
}

export function logStrengthSet(
  goal: GoalItem,
  input: { weightKg: number; reps: number; date?: string }
): GoalItem {
  const w = Math.max(0, input.weightKg);
  const r = Math.max(1, Math.round(input.reps || 1));
  if (w <= 0) return goal;
  const est = computeRepMax1RM(w, r);
  const dateStr = input.date || new Date().toISOString().slice(0, 10);
  const roundedEst = Math.round(est * 2) / 2;

  if (roundedEst > (goal.currentValue || 0)) {
    goal.currentValue = roundedEst;
  }
  if (!Array.isArray(goal.logs)) goal.logs = [];
  goal.logs.unshift({
    date: dateStr,
    value: goal.currentValue,
    display: r === 1 ? `${w} kg × 1 PR` : `${w} kg × ${r} (est ${roundedEst} kg 1RM)`,
  });
  goal.logs = goal.logs.slice(0, 30);
  return syncGoalDerivedFields(goal);
}

export function updateAthleticsTelemetry(
  goal: GoalItem,
  patch: Partial<AthleticsTelemetry>,
  logDisplay?: string,
  dateStr?: string
): GoalItem {
  const prev = goal.athleticsMeta || { sport: 'pushups' as AthleticsSport };
  goal.athleticsMeta = {
    ...prev,
    ...patch,
    handstandSec: patch.handstandSec !== undefined ? Math.max(0, patch.handstandSec) : prev.handstandSec,
    pullupsMax: patch.pullupsMax !== undefined ? Math.max(0, patch.pullupsMax) : prev.pullupsMax,
    continuousMeters: patch.continuousMeters !== undefined ? Math.max(0, patch.continuousMeters) : prev.continuousMeters,
    poolSessions: patch.poolSessions !== undefined ? Math.max(0, patch.poolSessions) : prev.poolSessions,
    weeklyKmDone: patch.weeklyKmDone !== undefined ? Math.max(0, patch.weeklyKmDone) : prev.weeklyKmDone,
    cumulativeKm: patch.cumulativeKm !== undefined ? Math.max(0, patch.cumulativeKm) : prev.cumulativeKm,
    dailyVolumeReps: patch.dailyVolumeReps !== undefined ? Math.max(0, patch.dailyVolumeReps) : prev.dailyVolumeReps,
  };

  if (logDisplay) {
    if (!Array.isArray(goal.logs)) goal.logs = [];
    goal.logs.unshift({
      date: dateStr || new Date().toISOString().slice(0, 10),
      display: logDisplay,
    });
    goal.logs = goal.logs.slice(0, 30);
  }
  return syncGoalDerivedFields(goal);
}

function parseDateMidnight(dateStr: string): number | null {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr}T23:59:59`).getTime();
  return Number.isFinite(parsed) ? parsed : null;
}

function computeGapLabel(goal: GoalItem, progress: number, stretchReached: boolean): string {
  const mode = goal.trackingMode || 'milestones';
  const unit = goal.unit || '';

  if (progress >= 100) {
    if (stretchReached && goal.stretchValue !== undefined) {
      return `Target & stretch (${formatMetricValue(goal.stretchValue, unit, mode)}) achieved`;
    }
    if (goal.stretchValue !== undefined) {
      return `Target hit! Stretch: ${formatMetricValue(goal.stretchValue, unit, mode)}`;
    }
    return 'Target achieved';
  }

  if (mode === 'time_lower' && goal.currentValue !== undefined && goal.targetValue !== undefined) {
    const diff = Math.max(0, Math.round(goal.currentValue - goal.targetValue));
    if (diff === 0) return 'Target time matched';
    return `Cut ${formatSecondsToTime(diff)} to hit ${formatSecondsToTime(goal.targetValue)}`;
  }

  if (goal.id === 'dsa' && goal.dsaMeta?.contestTarget && goal.targetValue !== undefined) {
    const cur = goal.currentValue ?? 0;
    const leftProbs = Math.max(0, goal.targetValue - cur);
    const cCur = goal.dsaMeta.contestRating || 0;
    const cTarget = goal.dsaMeta.contestTarget;
    if (leftProbs > 0 && cCur < cTarget) {
      return `${leftProbs} problems left · target ${cTarget}+ ${getDsaTierLabel(cTarget)}`;
    }
    if (leftProbs > 0) return `${leftProbs} problems remaining (${cTarget}+ hit!)`;
    if (cCur < cTarget) return `+${cTarget - cCur} rating pts to ${cTarget}+ Knight`;
  }

  if (goal.id === 'rust' && goal.systemsMeta) {
    const sm = goal.systemsMeta;
    const shipped = (sm.builds || []).filter(b => b.status === 'shipped').length;
    const remBuilds = Math.max(0, (sm.buildsTarget || 2) - shipped);
    const remLabs = Math.max(0, (sm.labsTarget || 8) - (sm.labsDone || 0));
    const parts: string[] = [];
    if (remBuilds > 0) parts.push(`${remBuilds} build${remBuilds === 1 ? '' : 's'}`);
    if (remLabs > 0) parts.push(`${remLabs} labs`);
    if (parts.length > 0) return `Ship ${parts.join(' + ')} + benchmarks`;
  }

  if (goal.id === 'systems' && goal.distSysMeta) {
    const dm = goal.distSysMeta;
    const remDrills = (dm.topics || []).reduce((s, t) => s + Math.max(0, t.target - t.done), 0);
    const remInc = Math.max(0, (dm.postmortemsTarget || 10) - (dm.postmortemsDone || 0));
    const tested = (dm.designs || []).filter(d => d.status === 'load_tested').length;
    const remDesigns = Math.max(0, (dm.designsTarget || 2) - tested);
    const parts: string[] = [];
    if (remDrills > 0) parts.push(`${remDrills} drills`);
    if (remInc > 0) parts.push(`${remInc} postmortems`);
    if (remDesigns > 0) parts.push(`${remDesigns} load-tested`);
    if (parts.length > 0) return `${parts.join(' · ')} left`;
  }

  if (goal.id === 'calisthenics' && goal.athleticsMeta?.sport === 'calisthenics') {
    const am = goal.athleticsMeta;
    const remHs = Math.max(0, (am.handstandTargetSec || 15) - (am.handstandSec || 0));
    const remPu = Math.max(0, (am.pullupsTarget || 15) - (am.pullupsMax || 0));
    return `+${remHs}s handstand · +${remPu} pull-ups to muscle-up`;
  }

  if (goal.id === 'swimming' && goal.athleticsMeta?.sport === 'swimming') {
    const am = goal.athleticsMeta;
    const remM = Math.max(0, (am.targetMeters || 400) - (am.continuousMeters || 0));
    const remS = Math.max(0, (am.targetSessions || 24) - (am.poolSessions || 0));
    return `${remM}m more continuous · ${remS} pool swims left`;
  }

  if ((mode === 'counter' || mode === 'benchmark' || mode === 'currency') && goal.targetValue !== undefined) {
    const cur = goal.currentValue ?? goal.baselineValue ?? 0;
    const left = Math.max(0, Math.round((goal.targetValue - cur) * 10) / 10);
    if (mode === 'currency') return `${formatIndianRupees(left)} remaining`;
    if (mode === 'benchmark') return `+${left}${unit ? ' ' + unit : ''} needed from ${formatMetricValue(cur, unit, mode)}`;
    return `${left}${unit ? ' ' + unit : ''} remaining`;
  }

  if (mode === 'rating' && goal.targetValue !== undefined) {
    if (!goal.currentValue || goal.currentValue <= 0) {
      return `Log first rated contest to target ${goal.targetValue}+`;
    }
    const diff = Math.max(0, goal.targetValue - goal.currentValue);
    return diff > 0 ? `+${diff} rating points to target` : 'Target rating cleared';
  }

  const taskStats = computeTaskProgress(goal.tasks);
  if (taskStats.total > 0) {
    const rem = taskStats.total - taskStats.done;
    return `${rem} milestone${rem === 1 ? '' : 's'} remaining`;
  }

  return `${100 - progress}% remaining`;
}

function computePaceLabel(goal: GoalItem, daysRemaining: number | null, progress: number): string {
  if (progress >= 100) return 'Complete';
  if (daysRemaining === null) return 'No deadline set';
  if (daysRemaining < 0) return `${Math.abs(daysRemaining)}d overdue — re-baseline or sprint`;
  if (daysRemaining === 0) return 'Due today';

  const mode = goal.trackingMode || 'milestones';
  const weeks = Math.max(1, daysRemaining / 7);
  const unit = goal.unit || '';

  if (mode === 'counter' && goal.targetValue !== undefined) {
    const cur = goal.currentValue ?? 0;
    const left = Math.max(0, goal.targetValue - cur);
    if (left > 0) {
      const perWeek = left / weeks;
      const formatted = perWeek >= 10 ? String(Math.ceil(perWeek)) : perWeek.toFixed(1).replace(/\.0$/, '');
      return `${daysRemaining}d left · ~${formatted} ${unit || 'units'}/wk`;
    }
  }

  if (mode === 'currency' && goal.targetValue !== undefined) {
    const cur = goal.currentValue ?? 0;
    const left = Math.max(0, goal.targetValue - cur);
    if (left > 0) {
      const perWeek = Math.ceil(left / weeks);
      return `${daysRemaining}d left · ~${formatIndianRupees(perWeek)}/wk`;
    }
  }

  if (mode === 'benchmark' && goal.targetValue !== undefined) {
    const cur = goal.currentValue ?? goal.baselineValue ?? 0;
    const left = Math.max(0, goal.targetValue - cur);
    if (left > 0) {
      const months = Math.max(1, daysRemaining / 30);
      const perMonth = (left / months).toFixed(1).replace(/\.0$/, '');
      return `${daysRemaining}d left · ~+${perMonth} ${unit}/mo`;
    }
  }

  if (mode === 'time_lower' && goal.currentValue !== undefined && goal.targetValue !== undefined) {
    const secLeft = Math.max(0, goal.currentValue - goal.targetValue);
    if (secLeft > 0) {
      const months = Math.max(1, daysRemaining / 30);
      const secPerMonth = Math.ceil(secLeft / months);
      return `${daysRemaining}d left · trim ~${secPerMonth}s/mo`;
    }
  }

  const taskStats = computeTaskProgress(goal.tasks);
  if (taskStats.total > 0) {
    const rem = taskStats.total - taskStats.done;
    if (rem > 0) {
      const daysPerStep = Math.max(1, Math.round(daysRemaining / rem));
      return `${daysRemaining}d left · 1 step every ~${daysPerStep}d`;
    }
  }

  return `${daysRemaining}d remaining`;
}

export function analyzeGoal(
  goal: GoalItem,
  category: GoalCategory,
  nowMs: number,
  doneSet: Set<string>,
  goalLookup: Map<string, GoalItem>,
  unblockCountMap: Map<string, number>
): GoalAnalysis {
  const mode: TrackingMode = goal.trackingMode || (goal.tasks.length > 0 ? 'milestones' : 'counter');
  const { progress, stretchReached } = computeGoalProgress(goal);
  const taskStats = computeTaskProgress(goal.tasks);
  const deadlineMs = parseDateMidnight(goal.deadline);
  const daysRemaining = deadlineMs !== null ? Math.ceil((deadlineMs - nowMs) / MS_PER_DAY) : null;

  const blockedBy = (goal.dependsOn || [])
    .filter(depId => !doneSet.has(depId))
    .map(depId => goalLookup.get(depId)?.title || depId);

  let health: GoalHealth = 'not_started';
  let healthLabel = 'Not started';

  if (progress >= 100 || goal.status === 'Done') {
    health = 'done';
    healthLabel = stretchReached ? 'Target + Stretch' : 'Done';
  } else if (daysRemaining !== null && daysRemaining < 0) {
    health = 'overdue';
    healthLabel = 'Overdue';
  } else if (daysRemaining !== null && daysRemaining <= 90 && progress < 70) {
    health = 'at_risk';
    healthLabel = 'Urgent';
  } else if (progress === 0 && goal.status === 'Not started') {
    health = 'not_started';
    healthLabel = 'Idle baseline';
  } else {
    // Compare progress vs elapsed schedule when startDate + deadline exist
    const startMs = parseDateMidnight(goal.startDate || '2026-01-01');
    if (startMs !== null && deadlineMs !== null && deadlineMs > startMs) {
      const elapsedRatio = Math.max(0, Math.min(1, (nowMs - startMs) / (deadlineMs - startMs)));
      if (progress / 100 >= elapsedRatio + 0.08) {
        health = 'ahead';
        healthLabel = 'Ahead';
      } else if (elapsedRatio - progress / 100 > 0.25) {
        health = 'at_risk';
        healthLabel = 'Behind pace';
      } else {
        health = 'on_track';
        healthLabel = 'On track';
      }
    } else {
      health = 'on_track';
      healthLabel = 'Active';
    }
  }

  const nextTask = goal.tasks.find(t => !t.done) || null;
  const baselineDisplay =
    goal.baselineValue !== undefined
      ? formatMetricValue(goal.baselineValue, goal.unit || '', mode)
      : '—';
  const targetDisplay =
    goal.targetValue !== undefined
      ? formatMetricValue(goal.targetValue, goal.unit || '', mode)
      : (goal.target || '—');

  const syncedCopy = syncGoalDerivedFields({ ...goal, tasks: [...goal.tasks] });

  return {
    id: goal.id,
    categoryId: category.id,
    categoryTitle: category.title,
    mode,
    track: goal.track,
    progress,
    stretchReached,
    tasksDone: taskStats.done,
    tasksTotal: taskStats.total,
    artifactCount: goal.artifacts?.length || 0,
    currentDisplay: syncedCopy.current || '—',
    targetDisplay,
    baselineDisplay,
    gapDisplay: computeGapLabel(goal, progress, stretchReached),
    paceDisplay: computePaceLabel(goal, daysRemaining, progress),
    daysRemaining,
    health,
    healthLabel,
    nextTask,
    blockedBy,
    unblocksCount: unblockCountMap.get(goal.id) || 0,
  };
}

export function analyzeVault(vault: AmbitionVaultData, nowMs: number = Date.now()): VaultAnalysis {
  const goalLookup = new Map<string, GoalItem>();
  const doneSet = new Set<string>();
  const unblockCountMap = new Map<string, number>();

  for (const cat of vault.categories) {
    for (const g of cat.goals) {
      goalLookup.set(g.id, g);
      const { progress } = computeGoalProgress(g);
      if (progress >= 100 || g.status === 'Done') {
        doneSet.add(g.id);
      }
      for (const dep of g.dependsOn || []) {
        unblockCountMap.set(dep, (unblockCountMap.get(dep) || 0) + 1);
      }
    }
  }

  const byGoalId: Record<string, GoalAnalysis> = {};
  const allAnalyses: GoalAnalysis[] = [];
  const categorySummaries: CategorySummary[] = [];
  let totalCheckIns = 0;

  for (const cat of vault.categories) {
    const catItems: GoalAnalysis[] = [];
    for (const g of cat.goals) {
      const a = analyzeGoal(g, cat, nowMs, doneSet, goalLookup, unblockCountMap);
      byGoalId[g.id] = a;
      allAnalyses.push(a);
      catItems.push(a);
      totalCheckIns += g.logs?.length || 0;
    }

    const avg = catItems.length
      ? Math.round(catItems.reduce((s, item) => s + item.progress, 0) / catItems.length)
      : 0;

    categorySummaries.push({
      id: cat.id,
      title: cat.title,
      eyebrow: cat.eyebrow,
      count: catItems.length,
      completed: catItems.filter(i => i.health === 'done').length,
      inProgress: catItems.filter(i => i.health !== 'done' && i.progress > 0).length,
      urgentCount: catItems.filter(i => i.health === 'overdue' || i.health === 'at_risk').length,
      avgProgress: avg,
    });
  }

  const totalGoals = allAnalyses.length;
  const overallProgress = totalGoals
    ? Math.round(allAnalyses.reduce((s, a) => s + a.progress, 0) / totalGoals)
    : 0;
  const completedCount = allAnalyses.filter(a => a.health === 'done').length;
  const inProgressCount = allAnalyses.filter(a => a.health !== 'done' && a.progress > 0).length;
  const notStartedCount = allAnalyses.filter(a => a.health !== 'done' && a.progress === 0).length;
  const overdueCount = allAnalyses.filter(a => a.health === 'overdue').length;
  const dueSoonCount = allAnalyses.filter(
    a => a.health !== 'done' && a.daysRemaining !== null && a.daysRemaining >= 0 && a.daysRemaining <= 90
  ).length;

  const urgentGoals = allAnalyses
    .filter(a => a.health !== 'done' && a.daysRemaining !== null && a.daysRemaining <= 120)
    .sort((a, b) => (a.daysRemaining ?? 9999) - (b.daysRemaining ?? 9999));

  const closestWins = allAnalyses
    .filter(a => a.health !== 'done')
    .sort((a, b) => b.progress - a.progress || b.tasksDone - a.tasksDone)
    .slice(0, 4);

  // Build prioritized recommendations without repeating the same goal twice
  const recommendations: VaultRecommendation[] = [];
  const usedIds = new Set<string>();
  const pushRec = (rec: VaultRecommendation) => {
    if (usedIds.has(rec.goalId) || recommendations.length >= 4) return;
    usedIds.add(rec.goalId);
    recommendations.push(rec);
  };

  // 1. Most urgent / overdue item
  if (urgentGoals.length > 0) {
    const topUrgent = urgentGoals[0];
    const g = goalLookup.get(topUrgent.id)!;
    pushRec({
      kind: 'urgent',
      badge: topUrgent.daysRemaining! < 0 ? 'Overdue' : `Due in ${topUrgent.daysRemaining}d`,
      goalId: topUrgent.id,
      goalTitle: g.title,
      categoryTitle: topUrgent.categoryTitle,
      reason: topUrgent.nextTask
        ? `Deadline ${g.deadline}. Next step: "${topUrgent.nextTask.label}".`
        : `${topUrgent.gapDisplay} before ${g.deadline}.`,
      actionLabel: 'Log progress',
    });
  }

  // 2. Highest-leverage foundation unblocker
  const unblockers = allAnalyses
    .filter(a => a.health !== 'done' && a.unblocksCount > 0)
    .sort((a, b) => b.unblocksCount - a.unblocksCount || b.progress - a.progress);
  if (unblockers.length > 0) {
    const topUnblocker = unblockers[0];
    const g = goalLookup.get(topUnblocker.id)!;
    pushRec({
      kind: 'unblocker',
      badge: `Unlocks ${topUnblocker.unblocksCount} goal${topUnblocker.unblocksCount > 1 ? 's' : ''}`,
      goalId: topUnblocker.id,
      goalTitle: g.title,
      categoryTitle: topUnblocker.categoryTitle,
      reason: `Compounding foundation — ${topUnblocker.gapDisplay} (${topUnblocker.paceDisplay}).`,
      actionLabel: 'Advance core',
    });
  }

  // 3. Nearest active win (from a distinct category if possible)
  const usedCategories = new Set(recommendations.map(r => byGoalId[r.goalId]?.categoryId).filter(Boolean));
  const activeCandidates = allAnalyses
    .filter(a => !usedIds.has(a.id) && a.health !== 'done' && a.progress > 0)
    .sort((a, b) => b.progress - a.progress);
  const activeClose = activeCandidates.find(a => !usedCategories.has(a.categoryId)) || activeCandidates[0];
  if (activeClose) {
    const g = goalLookup.get(activeClose.id)!;
    usedCategories.add(activeClose.categoryId);
    pushRec({
      kind: 'quick_win',
      badge: `${activeClose.progress}% done`,
      goalId: activeClose.id,
      goalTitle: g.title,
      categoryTitle: activeClose.categoryTitle,
      reason: `${activeClose.gapDisplay}. ${activeClose.nextTask ? `Next: "${activeClose.nextTask.label}".` : ''}`,
      actionLabel: 'Push forward',
    });
  }

  // 4. Fill remaining slots up to 4 with cross-category core/urgent focus moves
  const remainingPool = allAnalyses
    .filter(a => !usedIds.has(a.id) && a.health !== 'done')
    .sort((a, b) => {
      const catBonusA = usedCategories.has(a.categoryId) ? 1 : 0;
      const catBonusB = usedCategories.has(b.categoryId) ? 1 : 0;
      if (catBonusA !== catBonusB) return catBonusA - catBonusB;
      const prioRank = (p?: string) => (p === 'core' ? 0 : p === 'high' ? 1 : 2);
      const pa = prioRank(goalLookup.get(a.id)?.priority);
      const pb = prioRank(goalLookup.get(b.id)?.priority);
      if (pa !== pb) return pa - pb;
      return (a.daysRemaining ?? 9999) - (b.daysRemaining ?? 9999);
    });

  for (const candidate of remainingPool) {
    if (recommendations.length >= 4) break;
    const g = goalLookup.get(candidate.id)!;
    const isDueSoon = candidate.daysRemaining !== null && candidate.daysRemaining >= 0 && candidate.daysRemaining <= 90;
    usedCategories.add(candidate.categoryId);
    pushRec({
      kind: isDueSoon ? 'urgent' : 'focus',
      badge: isDueSoon ? `Due in ${candidate.daysRemaining}d` : candidate.categoryTitle,
      goalId: candidate.id,
      goalTitle: g.title,
      categoryTitle: candidate.categoryTitle,
      reason: `${candidate.gapDisplay}. ${candidate.nextTask ? `Start with "${candidate.nextTask.label}".` : candidate.paceDisplay}`,
      actionLabel: 'Open goal',
    });
  }

  const metricRatios = vault.weeklyMetrics.map(m => {
    const t = m.target && m.target > 0 ? m.target : Math.max(1, m.value || 1);
    return Math.min(1, (m.value || 0) / t);
  });
  const weeklyTotalTargetRatio = metricRatios.length
    ? Math.round((metricRatios.reduce((s, r) => s + r, 0) / metricRatios.length) * 100)
    : 0;

  const programming = analyzeProgramming(vault, byGoalId, goalLookup);

  return {
    overallProgress,
    totalGoals,
    completedCount,
    inProgressCount,
    notStartedCount,
    overdueCount,
    dueSoonCount,
    totalCheckIns,
    byGoalId,
    categories: categorySummaries,
    urgentGoals,
    closestWins,
    recommendations,
    weeklyTotalTargetRatio,
    programming,
  };
}

const FALLBACK_TRACK_BY_ID: Record<string, ProgrammingTrack> = {
  dsa: 'dsa',
  leetcode: 'dsa',
  typescript: 'fullstack',
  craft: 'fullstack',
  security: 'fullstack',
  systems: 'systems',
  rust: 'systems',
  certs: 'systems',
  'ai-engineering': 'ai',
  python: 'ai',
};

const TRACK_META: Array<{ id: ProgrammingTrack; title: string; subtitle: string }> = [
  { id: 'dsa', title: 'DSA & CP', subtitle: 'C++ patterns & rated contests' },
  { id: 'fullstack', title: 'Product, Craft & Security', subtitle: 'TS architecture, testing, debugging & auth' },
  { id: 'systems', title: 'Systems, DBs & Ops', subtitle: 'From-scratch C++/Rust, DistDB, Linux & OSS' },
  { id: 'ai', title: 'AI Engineering', subtitle: 'Python services, hybrid RAG, MCP & evals' },
];

export function analyzeProgramming(
  vault: AmbitionVaultData,
  byGoalId: Record<string, GoalAnalysis>,
  goalLookup: Map<string, GoalItem>
): ProgrammingAnalysis {
  const progCategory = vault.categories.find(c => c.id === 'programming');
  const progGoals = progCategory?.goals || [];

  const trackBuckets = new Map<ProgrammingTrack, GoalItem[]>();
  TRACK_META.forEach(t => trackBuckets.set(t.id, []));

  let artifactCount = 0;
  let goalsWithProofCount = 0;

  for (const g of progGoals) {
    const track = g.track || FALLBACK_TRACK_BY_ID[g.id] || 'fullstack';
    const list = trackBuckets.get(track);
    if (list) list.push(g);

    const aCount = g.artifacts?.length || 0;
    artifactCount += aCount;
    if (aCount > 0 || (g.currentValue && g.currentValue > 0)) {
      goalsWithProofCount += 1;
    }
  }

  const tracks: ProgrammingTrackSummary[] = TRACK_META.map(meta => {
    const goals = trackBuckets.get(meta.id) || [];
    const avg = goals.length
      ? Math.round(goals.reduce((sum, g) => sum + (byGoalId[g.id]?.progress ?? g.progress), 0) / goals.length)
      : 0;
    const doneCount = goals.filter(g => (byGoalId[g.id]?.health ?? '') === 'done' || g.status === 'Done').length;
    const trackArtifacts = goals.reduce((sum, g) => sum + (g.artifacts?.length || 0), 0);
    return {
      id: meta.id,
      title: meta.title,
      subtitle: meta.subtitle,
      avgProgress: avg,
      goalCount: goals.length,
      doneCount,
      artifactCount: trackArtifacts,
    };
  });

  // Compute exact downstream dependents for every Programming goal across the whole vault
  const allGoals = vault.categories.flatMap(c => c.goals);
  let bottleneck: ProgrammingBottleneck | null = null;
  let bestScore = -1;

  for (const g of progGoals) {
    const ga = byGoalId[g.id];
    if (!ga || ga.health === 'done') continue;
    const dependents = allGoals.filter(
      other => (other.dependsOn || []).includes(g.id) && (byGoalId[other.id]?.health !== 'done')
    );
    if (dependents.length === 0) continue;

    // Score prioritizes goals unblocking many incomplete downstream goals with low completion
    const score = dependents.length * 100 + (100 - ga.progress);
    if (score > bestScore) {
      bestScore = score;
      bottleneck = {
        goalId: g.id,
        title: g.title,
        progress: ga.progress,
        unblocksTitles: dependents.map(d => goalLookup.get(d.id)?.title || d.title),
        reason: `${ga.gapDisplay} — unlocks ${dependents.map(d => d.title).join(', ')}`,
      };
    }
  }

  const dsaGoal = progGoals.find(g => g.id === 'dsa');
  const dsaMeta = dsaGoal?.dsaMeta || (dsaGoal ? ensureDsaMeta(dsaGoal) : undefined);

  const avgProgress = progGoals.length
    ? Math.round(progGoals.reduce((sum, g) => sum + (byGoalId[g.id]?.progress ?? g.progress), 0) / progGoals.length)
    : 0;

  return {
    avgProgress,
    tracks,
    artifactCount,
    goalsWithProofCount,
    programmingGoalCount: progGoals.length,
    verifiedPct: progGoals.length ? Math.round((goalsWithProofCount / progGoals.length) * 100) : 0,
    bottleneck,
    dsaTotal: dsaGoal?.currentValue || 0,
    dsaTarget: dsaGoal?.targetValue || 450,
    dsaDifficulty: dsaMeta?.difficulty || { easy: 0, medium: 0, hard: 0 },
    dsaPatterns: dsaMeta?.patterns || [],
    upsolveQueue: dsaMeta?.upsolveQueue || [],
  };
}
