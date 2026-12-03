import { computeTaskProgress, formatIndianRupees, type GoalAnalysis, type GoalItem } from './ambition';

function esc(value: unknown): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const DOMAIN_BADGE_MAP: Record<string, string> = {
  typescript: 'TS · FULL-STACK SSR',
  craft: 'CRAFT · TEST PYRAMID',
  security: 'SECURITY · TLS + RBAC',
  'ai-engineering': 'AI · RAG + MCP + EVALS',
  certs: 'OSS PRs · LINUX / CI',
  'gate-air': 'GATE · AIR < 100',
  communication: 'SPEAKING · ESSAYS',
  networking: 'NETWORK · 1-ON-1 GRAPH',
  guitar: 'GUITAR · REPERTOIRE',
  languages: 'POLYGLOT · SEQUENTIAL',
  humanities: 'SYNTHESIS · CANON',
  'ai-project': 'PRODUCT · AI SHIP',
  fullstack: 'PRODUCT · FULL-STACK',
  'real-users': 'DISCOVERY · PAIN LOG',
  startups: 'VENTURES · 6 BETS',
  internships: 'CAREER · INTERNSHIPS',
  offer: 'OFFER · 30+ LPA',
  earnings: 'REVENUE · INDEPENDENT',
  shipped: 'LAUNCH · PUBLIC APPS',
};

export function getDomainBadgeLabel(goalId: string): string | null {
  return DOMAIN_BADGE_MAP[goalId] ?? null;
}

/**
 * Compact animated telemetry header for the 3 flagship Programming cards
 * (DSA + Contests, Low-Level Systems, Databases & DistSys) so they also have
 * kinetic visual motion alongside their interactive HUDs.
 */
export function renderProgrammingFlagshipBanner(goal: GoalItem, a: GoalAnalysis): string {
  if (goal.id === 'dsa' && goal.dsaMeta) {
    const rating = goal.dsaMeta.contestRating || 0;
    const solved = goal.currentValue || 0;
    const target = goal.targetValue || 450;
    const knightPct = rating > 0 ? Math.min(100, Math.round((rating / (goal.dsaMeta.contestTarget || 1900)) * 100)) : 0;
    return `
      <div class="vault-vis-stage is-cyan">
        <svg viewBox="0 0 260 44" aria-hidden="true">
          <path class="vis-dsa-edge" d="M30 22 L72 10 L114 28 L156 12 L198 24 L236 14" fill="none" stroke="rgba(83,233,255,0.45)" stroke-width="1.8" stroke-dasharray="6 4" />
          <circle cx="30" cy="22" r="4" fill="#53e9ff" class="vis-dsa-node" />
          <circle cx="72" cy="10" r="4" fill="#4ef0a8" class="vis-dsa-node is-delay-1" />
          <circle cx="114" cy="28" r="4" fill="#53e9ff" class="vis-dsa-node is-delay-2" />
          <circle cx="156" cy="12" r="4.5" fill="#ffb873" class="vis-dsa-node is-delay-3" />
          <circle cx="198" cy="24" r="4" fill="#4ef0a8" class="vis-dsa-node is-delay-1" />
          <circle cx="236" cy="14" r="5" fill="#53e9ff" class="vis-dsa-node is-delay-2" />
        </svg>
        <div class="vault-vis-caption">
          <span>${solved} / ${target} solved · ${a.progress}% readiness</span>
          <b>${rating > 0 ? `Rating ${rating} (${knightPct}% Knight)` : 'C++ Contest Pulse'}</b>
        </div>
      </div>
    `;
  }

  if (goal.id === 'rust' && goal.systemsMeta) {
    const labsDone = goal.systemsMeta.labsDone || 0;
    const labsTarget = goal.systemsMeta.labsTarget || 8;
    return `
      <div class="vault-vis-stage is-emerald">
        <svg viewBox="0 0 260 44" aria-hidden="true">
          <rect x="14" y="12" width="44" height="20" rx="4" fill="rgba(78,240,168,0.14)" stroke="rgba(78,240,168,0.5)" />
          <rect x="74" y="12" width="44" height="20" rx="4" fill="rgba(83,233,255,0.14)" stroke="rgba(83,233,255,0.5)" />
          <rect x="134" y="12" width="44" height="20" rx="4" fill="rgba(78,240,168,0.14)" stroke="rgba(78,240,168,0.5)" />
          <rect x="194" y="12" width="52" height="20" rx="4" fill="rgba(255,184,115,0.14)" stroke="rgba(255,184,115,0.5)" />
          <text x="36" y="25" text-anchor="middle" fill="#cbd5e1" font-size="8">STACK</text>
          <text x="96" y="25" text-anchor="middle" fill="#cbd5e1" font-size="8">ALLOC</text>
          <text x="156" y="25" text-anchor="middle" fill="#cbd5e1" font-size="8">EPOLL</text>
          <text x="220" y="25" text-anchor="middle" fill="#ffb873" font-size="8">0 LEAKS</text>
          <circle cx="24" cy="22" r="3" fill="#53e9ff" class="vis-rust-packet" />
        </svg>
        <div class="vault-vis-caption">
          <span>Syscall &amp; ASan Pipeline</span>
          <b>${labsDone}/${labsTarget} labs · ${esc(goal.systemsMeta.primaryStack)}</b>
        </div>
      </div>
    `;
  }

  if (goal.id === 'systems' && goal.distSysMeta) {
    const pmDone = goal.distSysMeta.postmortemsDone || 0;
    return `
      <div class="vault-vis-stage is-amber">
        <svg viewBox="0 0 260 44" aria-hidden="true">
          <line x1="48" y1="22" x2="130" y2="12" stroke="rgba(83,233,255,0.35)" stroke-dasharray="4 3" class="vis-dist-line" />
          <line x1="48" y1="22" x2="130" y2="32" stroke="rgba(255,184,115,0.35)" stroke-dasharray="4 3" class="vis-dist-line" />
          <line x1="130" y1="12" x2="216" y2="22" stroke="rgba(78,240,168,0.35)" stroke-dasharray="4 3" class="vis-dist-line" />
          <line x1="130" y1="32" x2="216" y2="22" stroke="rgba(78,240,168,0.35)" stroke-dasharray="4 3" class="vis-dist-line" />
          <circle cx="48" cy="22" r="7" fill="rgba(83,233,255,0.22)" stroke="#53e9ff" />
          <circle cx="130" cy="12" r="6" fill="rgba(255,184,115,0.22)" stroke="#ffb873" class="vis-dist-quorum" />
          <circle cx="130" cy="32" r="6" fill="rgba(255,184,115,0.22)" stroke="#ffb873" />
          <circle cx="216" cy="22" r="7" fill="rgba(78,240,168,0.22)" stroke="#4ef0a8" />
          <circle cx="48" cy="22" r="3" fill="#53e9ff" class="vis-dist-packet" />
        </svg>
        <div class="vault-vis-caption">
          <span>WAL Replication &amp; Quorum</span>
          <b>${pmDone}/10 incidents · ${a.progress}% ready</b>
        </div>
      </div>
    `;
  }

  return '';
}

/**
 * Renders bespoke animated SVG visual stages & domain KPI tiles for every
 * non-Athletics card (Programming 4-8, GATE, Skills, Projects, Life) and custom goals.
 */
export function renderDomainCardCockpit(goal: GoalItem, a: GoalAnalysis): string {
  // Programming 1-3 & all Athletics have dedicated cockpits elsewhere
  if (goal.athleticsMeta || goal.id === 'dsa' || goal.id === 'rust' || goal.id === 'systems') {
    return '';
  }

  const ts = computeTaskProgress(goal.tasks || []);
  const proofCount = goal.artifacts?.length || 0;
  const stageDoneLabel = `${ts.done}/${ts.total || 1}`;

  if (goal.id === 'typescript') {
    return `
      <div class="vault-vis-cockpit is-cyan">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <rect x="12" y="13" width="52" height="24" rx="5" fill="rgba(83,233,255,0.12)" stroke="#53e9ff" />
            <rect x="104" y="13" width="52" height="24" rx="5" fill="rgba(129,150,255,0.14)" stroke="#8196ff" />
            <rect x="196" y="13" width="52" height="24" rx="5" fill="rgba(78,240,168,0.14)" stroke="#4ef0a8" />
            <path d="M64 25 L104 25 M156 25 L196 25" stroke="rgba(83,233,255,0.65)" stroke-width="2" stroke-dasharray="5 3" class="vis-ts-stream" />
            <circle cx="64" cy="25" r="3" fill="#53e9ff" class="vis-ts-dot" />
            <text x="38" y="28" text-anchor="middle" fill="#e2e8f0" font-size="8.5" font-weight="600">SCHEMA</text>
            <text x="130" y="28" text-anchor="middle" fill="#e2e8f0" font-size="8.5" font-weight="600">SSR API</text>
            <text x="222" y="28" text-anchor="middle" fill="#4ef0a8" font-size="8.5" font-weight="600">LIVE UI</text>
          </svg>
          <div class="vault-vis-caption">
            <span>End-to-End Type Pipeline</span>
            <b>${stageDoneLabel} tiers · ${proofCount} proof${proofCount === 1 ? '' : 's'}</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Strict Types</small><b>${ts.done >= 1 ? 'Locked' : 'Pending'}</b></div>
          <div><small>SSR &amp; Auth</small><b>${ts.done >= 2 ? 'Live ✓' : 'Next'}</b></div>
          <div><small>E2E + UX</small><b>${ts.done >= 4 ? 'Done' : `${ts.done}/4`}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'craft') {
    return `
      <div class="vault-vis-cockpit is-emerald">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <polygon points="88,42 172,42 160,32 100,32" fill="${ts.done >= 2 ? 'rgba(78,240,168,0.38)' : 'rgba(78,240,168,0.18)'}" stroke="#4ef0a8" class="vis-craft-layer" />
            <polygon points="103,30 157,30 147,20 113,20" fill="${ts.done >= 3 ? 'rgba(83,233,255,0.38)' : 'rgba(83,233,255,0.18)'}" stroke="#53e9ff" class="vis-craft-layer" />
            <polygon points="116,18 144,18 130,6" fill="${ts.done >= 4 ? 'rgba(255,184,115,0.45)' : 'rgba(255,184,115,0.18)'}" stroke="#ffb873" class="vis-craft-layer" />
            <line x1="74" y1="24" x2="186" y2="24" stroke="rgba(255,255,255,0.35)" stroke-width="1.5" class="vis-craft-scan" />
          </svg>
          <div class="vault-vis-caption">
            <span>Test Pyramid &amp; Architecture</span>
            <b>${stageDoneLabel} disciplines</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>OSS Maps</small><b>${ts.done >= 1 ? 'Mapped' : '0 / 2 repos'}</b></div>
          <div><small>Pyramids</small><b>${ts.done >= 2 ? 'Tested' : 'Unit/Int'}</b></div>
          <div><small>Runbooks</small><b>${proofCount} linked</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'security') {
    return `
      <div class="vault-vis-cockpit is-amber">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <rect x="20" y="16" width="38" height="18" rx="4" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" />
            <path d="M130 7 L148 14 V26 C148 36 130 44 130 44 C130 44 112 36 112 26 V14 Z" fill="rgba(255,184,115,0.16)" stroke="#ffb873" stroke-width="1.8" class="vis-sec-shield" />
            <rect x="202" y="16" width="38" height="18" rx="4" fill="rgba(78,240,168,0.14)" stroke="#4ef0a8" />
            <line x1="58" y1="25" x2="112" y2="25" stroke="rgba(255,184,115,0.6)" stroke-dasharray="4 3" class="vis-ts-stream" />
            <line x1="148" y1="25" x2="202" y2="25" stroke="rgba(78,240,168,0.6)" stroke-dasharray="4 3" class="vis-ts-stream" />
            <circle cx="58" cy="25" r="3" fill="#ffb873" class="vis-sec-packet" />
            <text x="39" y="28" text-anchor="middle" fill="#cbd5e1" font-size="8">EDGE</text>
            <text x="130" y="28" text-anchor="middle" fill="#ffb873" font-size="7.5" font-weight="700">TLS/RBAC</text>
            <text x="221" y="28" text-anchor="middle" fill="#4ef0a8" font-size="8">VAULT</text>
          </svg>
          <div class="vault-vis-caption">
            <span>TLS 1.3 &amp; Zero-Trust Perimeter</span>
            <b>${stageDoneLabel} controls · ${proofCount} audit${proofCount === 1 ? '' : 's'}</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>OAuth/RBAC</small><b>${goal.tasks[1]?.done ? 'Live ✓' : 'Pending'}</b></div>
          <div><small>OWASP Labs</small><b>${goal.tasks[2]?.done ? 'Cleared' : '4 vectors'}</b></div>
          <div><small>Threat Audit</small><b>${goal.tasks[3]?.done ? 'Published' : 'Open'}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'ai-engineering') {
    return `
      <div class="vault-vis-cockpit is-violet">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <path d="M28 25 L88 12 L152 36 L216 18 L242 25" fill="none" stroke="rgba(192,132,252,0.45)" stroke-width="2" />
            <circle cx="28" cy="25" r="5" fill="#c084fc" class="vis-ai-node" />
            <circle cx="88" cy="12" r="5" fill="#53e9ff" class="vis-ai-node is-delay-1" />
            <circle cx="152" cy="36" r="5" fill="#c084fc" class="vis-ai-node is-delay-2" />
            <circle cx="216" cy="18" r="5" fill="#4ef0a8" class="vis-ai-node is-delay-3" />
            <circle cx="28" cy="25" r="3" fill="#f8fafc" class="vis-ai-token" />
            <text x="28" y="42" text-anchor="middle" fill="#94a3b8" font-size="7.5">FASTAPI</text>
            <text x="88" y="42" text-anchor="middle" fill="#94a3b8" font-size="7.5">HYBRID RAG</text>
            <text x="152" y="16" text-anchor="middle" fill="#94a3b8" font-size="7.5">MCP AGENT</text>
            <text x="216" y="42" text-anchor="middle" fill="#4ef0a8" font-size="7.5">EVAL GATE</text>
          </svg>
          <div class="vault-vis-caption">
            <span>Retrieval → MCP Loop → Golden Eval</span>
            <b>${stageDoneLabel} modules</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Python API</small><b>${ts.done >= 1 ? 'Typed ✓' : 'Next'}</b></div>
          <div><small>BM25+Vec</small><b>${ts.done >= 2 ? 'Indexed' : 'Pending'}</b></div>
          <div><small>Eval Gate</small><b>${ts.done >= 4 ? 'Passing' : 'p95/Cost'}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'certs') {
    const merged = Math.min(2, goal.currentValue || 0);
    return `
      <div class="vault-vis-cockpit is-cyan">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <line x1="22" y1="30" x2="238" y2="30" stroke="#53e9ff" stroke-width="2.2" />
            <path d="M58 30 C76 30 78 14 102 14 L154 14 C174 14 176 30 198 30" fill="none" stroke="#4ef0a8" stroke-width="2" class="vis-oss-branch" />
            <circle cx="58" cy="30" r="4" fill="#53e9ff" />
            <circle cx="128" cy="14" r="4" fill="#4ef0a8" class="vis-oss-dot" />
            <circle cx="198" cy="30" r="4.5" fill="#4ef0a8" />
            <text x="128" y="43" text-anchor="middle" fill="#94a3b8" font-size="7.5">PR MERGE · DOCKER · CI/CD RUNBOOK</text>
          </svg>
          <div class="vault-vis-caption">
            <span>External Codebases &amp; Production Ops</span>
            <b>${goal.currentValue || 0} / ${goal.targetValue || 3} proofs</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>OSS PRs</small><b>${merged} / 2 merged</b></div>
          <div><small>Docker/CI</small><b>${ts.done >= 3 ? 'Live ✓' : 'Pending'}</b></div>
          <div><small>Proof Links</small><b>${proofCount} attached</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'gate-air') {
    const mock = goal.currentValue || 0;
    const mockTarget = goal.targetValue || 75;
    const syllabusNodes = (goal.tasks || []).slice(0, 12).map((t, idx) => {
      const x = 18 + (idx % 6) * 24;
      const y = idx < 6 ? 15 : 33;
      return `<rect x="${x}" y="${y}" width="16" height="10" rx="2.5" fill="${t.done ? '#4ef0a8' : 'rgba(83,233,255,0.16)'}" stroke="${t.done ? '#4ef0a8' : 'rgba(83,233,255,0.45)'}" class="${t.done ? '' : 'vis-gate-cell'}" />`;
    }).join('');
    const needleX = Math.max(170, Math.min(244, 170 + (Math.min(100, mock) / 100) * 74));
    return `
      <div class="vault-vis-cockpit is-cyan">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            ${syllabusNodes}
            <line x1="170" y1="25" x2="244" y2="25" stroke="rgba(148,163,184,0.28)" stroke-width="5" stroke-linecap="round" />
            <circle cx="${needleX.toFixed(1)}" cy="25" r="5" fill="#ffb873" class="vis-gate-needle" />
            <text x="207" y="42" text-anchor="middle" fill="#cbd5e1" font-size="7.5">MOCK ${mock}/${mockTarget}+</text>
          </svg>
          <div class="vault-vis-caption">
            <span>12 CS Subjects × Mock Score</span>
            <b>Syllabus ${ts.percent}% · Best ${mock} marks</b>
          </div>
        </div>
        <div class="vault-ath-dual-bars">
          <div class="vault-ath-dual-row">
            <span>Core CS Syllabus &amp; PYQs (${ts.done}/12 · ${ts.percent}%)</span>
            <div class="vault-progress-track"><i style="width:${ts.percent}%"></i></div>
          </div>
          <div class="vault-ath-dual-row">
            <span>Timed Mock Score (${mock} / ${mockTarget}+ marks)</span>
            <div class="vault-progress-track"><i style="width:${Math.min(100, Math.round((mock / mockTarget) * 100))}%"></i></div>
          </div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'communication') {
    const out = goal.currentValue || 0;
    const bars = [14, 26, 34, 20, 38, 28, 18, 32, 24, 36, 16, 28].map((h, i) => {
      const x = 24 + i * 18;
      const y = 25 - h / 2;
      return `<rect x="${x}" y="${y}" width="8" height="${h}" rx="4" fill="${i % 2 === 0 ? '#53e9ff' : '#4ef0a8'}" class="vis-voice-bar vis-bar-${i % 4}" />`;
    }).join('');
    return `
      <div class="vault-vis-cockpit is-cyan">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">${bars}</svg>
          <div class="vault-vis-caption">
            <span>Clarity Wave · Essays &amp; Camera Reps</span>
            <b>${out} / 24 shipped</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Total Outputs</small><b>${out} / 24</b></div>
          <div><small>Milestone</small><b>${stageDoneLabel}</b></div>
          <div><small>Proof Links</small><b>${proofCount} live</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'networking') {
    const chats = goal.currentValue || 0;
    return `
      <div class="vault-vis-cockpit is-emerald">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <line x1="130" y1="25" x2="46" y2="14" stroke="rgba(78,240,168,0.45)" stroke-dasharray="4 3" class="vis-net-link" />
            <line x1="130" y1="25" x2="62" y2="40" stroke="rgba(83,233,255,0.45)" stroke-dasharray="4 3" class="vis-net-link" />
            <line x1="130" y1="25" x2="214" y2="14" stroke="rgba(78,240,168,0.45)" stroke-dasharray="4 3" class="vis-net-link" />
            <line x1="130" y1="25" x2="206" y2="39" stroke="rgba(255,184,115,0.45)" stroke-dasharray="4 3" class="vis-net-link" />
            <circle cx="130" cy="25" r="7" fill="#53e9ff" class="vis-net-hub" />
            <circle cx="46" cy="14" r="4.5" fill="#4ef0a8" class="vis-net-node" />
            <circle cx="62" cy="40" r="4" fill="#53e9ff" class="vis-net-node is-delay-1" />
            <circle cx="214" cy="14" r="4.5" fill="#ffb873" class="vis-net-node is-delay-2" />
            <circle cx="206" cy="39" r="4" fill="#4ef0a8" class="vis-net-node is-delay-3" />
          </svg>
          <div class="vault-vis-caption">
            <span>High-Signal Builder Graph</span>
            <b>${chats} / 36 1-on-1 chats</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>1-on-1 Chats</small><b>${chats} / 36</b></div>
          <div><small>Remaining</small><b>${Math.max(0, 36 - chats)} chats</b></div>
          <div><small>Milestones</small><b>${stageDoneLabel}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'guitar') {
    const songs = goal.currentValue || 0;
    const strings = [12, 18, 24, 30, 36, 42].map((y, idx) =>
      `<path d="M16 ${y} Q130 ${y - (idx % 2 === 0 ? 3 : -3)} 244 ${y}" fill="none" stroke="${idx < 3 ? '#ffb873' : '#cbd5e1'}" stroke-width="${1 + idx * 0.15}" class="vis-guitar-string vis-str-${idx % 3}" />`
    ).join('');
    return `
      <div class="vault-vis-cockpit is-amber">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">${strings}</svg>
          <div class="vault-vis-caption">
            <span>Acoustic Resonance &amp; Tempo Lock</span>
            <b>${songs} / 10 songs clean</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Repertoire</small><b>${songs} / 10</b></div>
          <div><small>Left</small><b>${Math.max(0, 10 - songs)} songs</b></div>
          <div><small>Stages</small><b>${stageDoneLabel}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'languages') {
    return `
      <div class="vault-vis-cockpit is-violet">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <ellipse cx="130" cy="25" rx="92" ry="16" fill="none" stroke="rgba(192,132,252,0.3)" stroke-dasharray="4 3" class="vis-lang-orbit" />
            <text x="58" y="28" text-anchor="middle" fill="#c084fc" font-size="11" font-weight="700">اُردو</text>
            <text x="130" y="28" text-anchor="middle" fill="#53e9ff" font-size="10.5" font-weight="700">संस्कृतम्</text>
            <text x="202" y="28" text-anchor="middle" fill="#4ef0a8" font-size="10" font-weight="700">Français</text>
          </svg>
          <div class="vault-vis-caption">
            <span>Sequential Focus Lock (1 at a time)</span>
            <b>Stage ${ts.done} / ${ts.total}</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Active Track</small><b>Lang #${ts.done >= 3 ? (ts.done >= 4 ? 3 : 2) : 1}</b></div>
          <div><small>Vocabulary</small><b>${ts.done >= 2 ? '500+' : 'Building'}</b></div>
          <div><small>Conv Loop</small><b>20m/day</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'humanities') {
    const books = goal.currentValue || 0;
    return `
      <div class="vault-vis-cockpit is-amber">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <path d="M56 36 C78 14 114 14 130 28 C146 14 182 14 204 36" fill="none" stroke="#ffb873" stroke-width="2" class="vis-book-arc" />
            <circle cx="56" cy="36" r="4" fill="#ffb873" class="vis-dsa-node" />
            <circle cx="130" cy="28" r="5" fill="#53e9ff" class="vis-dsa-node is-delay-1" />
            <circle cx="204" cy="36" r="4" fill="#4ef0a8" class="vis-dsa-node is-delay-2" />
            <text x="130" y="45" text-anchor="middle" fill="#94a3b8" font-size="7.5">READ → EXTRACT → PUBLISH SYNTHESIS</text>
          </svg>
          <div class="vault-vis-caption">
            <span>Active: The 7 Habits → Mental Models</span>
            <b>${books} / 12 syntheses</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Notes Live</small><b>${books} / 12</b></div>
          <div><small>Remaining</small><b>${Math.max(0, 12 - books)} books</b></div>
          <div><small>Linked Proofs</small><b>${proofCount}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'ai-project' || goal.id === 'fullstack') {
    const isAi = goal.id === 'ai-project';
    return `
      <div class="vault-vis-cockpit ${isAi ? 'is-violet' : 'is-cyan'}">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <path d="M22 40 Q90 8 158 24 T238 14" fill="none" stroke="${isAi ? '#c084fc' : '#53e9ff'}" stroke-width="2.4" class="vis-launch-arc" />
            <circle cx="238" cy="14" r="5" fill="#4ef0a8" class="vis-dsa-node" />
            <circle cx="238" cy="14" r="10" fill="none" stroke="rgba(78,240,168,0.45)" class="vault-ath-beacon-ring" />
            <text x="58" y="44" fill="#94a3b8" font-size="7.5">SCOPE</text>
            <text x="132" y="44" fill="#94a3b8" font-size="7.5">CORE ENGINE</text>
            <text x="206" y="44" fill="#4ef0a8" font-size="7.5">LIVE USERS</text>
          </svg>
          <div class="vault-vis-caption">
            <span>${isAi ? 'Benchmarked AI Product Launch' : 'Production App Deployment'}</span>
            <b>${stageDoneLabel} stages · ${a.progress}%</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Build Stage</small><b>${stageDoneLabel}</b></div>
          <div><small>Shipped Proof</small><b>${proofCount} links</b></div>
          <div><small>Deadline</small><b>${esc(goal.deadline || '2027')}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'real-users') {
    const solved = goal.currentValue || 0;
    return `
      <div class="vault-vis-cockpit is-emerald">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <circle cx="62" cy="25" r="18" fill="none" stroke="rgba(78,240,168,0.28)" />
            <circle cx="62" cy="25" r="10" fill="none" stroke="rgba(78,240,168,0.5)" class="vis-radar-ring" />
            <circle cx="62" cy="25" r="4" fill="#4ef0a8" />
            <line x1="62" y1="25" x2="77" y2="15" stroke="#53e9ff" stroke-width="2" class="vis-radar-sweep" />
            <text x="165" y="23" text-anchor="middle" fill="#cbd5e1" font-size="9" font-weight="600">INTERVIEW → FIX → VERIFY</text>
            <text x="165" y="36" text-anchor="middle" fill="#4ef0a8" font-size="8">${solved} / 5 verified wins (10 stretch)</text>
          </svg>
          <div class="vault-vis-caption">
            <span>Customer Pain Signal Radar</span>
            <b>${solved} / ${goal.targetValue || 5} solved</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Verified Wins</small><b>${solved} / 5</b></div>
          <div><small>Stretch</small><b>10 users</b></div>
          <div><small>Stage</small><b>${stageDoneLabel}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'startups') {
    const bets = goal.currentValue || 0;
    return `
      <div class="vault-vis-cockpit is-amber">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <path d="M24 42 L74 36 L124 34 L172 20 L234 9" fill="none" stroke="#ffb873" stroke-width="2.4" stroke-dasharray="6 3" class="vis-trail-fast" />
            <circle cx="234" cy="9" r="5" fill="#ffb873" class="vis-dsa-node" />
            <text x="128" y="44" text-anchor="middle" fill="#94a3b8" font-size="7.5">HYPOTHESIZE · 2-WK MVP · KILL OR DOUBLE DOWN</text>
          </svg>
          <div class="vault-vis-caption">
            <span>2-Week Venture Experiment Loop</span>
            <b>${bets} / 6 experiments</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Bets Run</small><b>${bets} / 6</b></div>
          <div><small>Left</small><b>${Math.max(0, 6 - bets)} bets</b></div>
          <div><small>Stage</small><b>${stageDoneLabel}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'internships') {
    return `
      <div class="vault-vis-cockpit is-cyan">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <rect x="16" y="15" width="48" height="20" rx="5" fill="${ts.done >= 1 ? 'rgba(78,240,168,0.22)' : 'rgba(83,233,255,0.1)'}" stroke="#53e9ff" />
            <rect x="78" y="15" width="48" height="20" rx="5" fill="${ts.done >= 2 ? 'rgba(78,240,168,0.22)' : 'rgba(83,233,255,0.1)'}" stroke="#53e9ff" />
            <rect x="140" y="15" width="48" height="20" rx="5" fill="${ts.done >= 3 ? 'rgba(78,240,168,0.22)' : 'rgba(83,233,255,0.1)'}" stroke="#53e9ff" />
            <rect x="202" y="15" width="44" height="20" rx="5" fill="${ts.done >= 4 ? 'rgba(78,240,168,0.3)' : 'rgba(255,184,115,0.12)'}" stroke="#ffb873" />
            <circle cx="40" cy="25" r="2.8" fill="#53e9ff" class="vis-pipe-runner" />
            <text x="40" y="28" text-anchor="middle" fill="#cbd5e1" font-size="7.5">RESUME</text>
            <text x="102" y="28" text-anchor="middle" fill="#cbd5e1" font-size="7.5">REFERRAL</text>
            <text x="164" y="28" text-anchor="middle" fill="#cbd5e1" font-size="7.5">ROUNDS</text>
            <text x="224" y="28" text-anchor="middle" fill="#ffb873" font-size="7.5">OFFER</text>
          </svg>
          <div class="vault-vis-caption">
            <span>High-Bar Engineering Funnel</span>
            <b>${stageDoneLabel} gates cleared</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Proof/CV</small><b>${ts.done >= 1 ? 'Ready ✓' : 'Next'}</b></div>
          <div><small>Outreach</small><b>${ts.done >= 2 ? '30+ Sent' : 'Target 30+'}</b></div>
          <div><small>Mocks</small><b>${ts.done >= 3 ? 'Passed' : '5+ target'}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'offer') {
    const lpa = goal.currentValue || 0;
    const targetLpa = goal.targetValue || 30;
    const scorePct = Math.min(100, Math.round((lpa / targetLpa) * 100));
    return `
      <div class="vault-vis-cockpit is-emerald">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <path d="M18 42 C82 39 144 26 238 8" fill="none" stroke="#4ef0a8" stroke-width="2.5" class="vis-launch-arc" />
            <circle cx="238" cy="8" r="4.5" fill="#ffb873" class="vis-dsa-node" />
            <text x="128" y="43" text-anchor="middle" fill="#94a3b8" font-size="7.5">DSA + SYSTEMS + FULLSTACK → 30–50 LPA</text>
          </svg>
          <div class="vault-vis-caption">
            <span>Compounding Leverage Curve</span>
            <b>${lpa > 0 ? `${lpa} LPA` : 'Target 30+ LPA'}</b>
          </div>
        </div>
        <div class="vault-ath-dual-bars">
          <div class="vault-ath-dual-row">
            <span>Readiness Pillars (${ts.done}/5 · ${ts.percent}%)</span>
            <div class="vault-progress-track"><i style="width:${ts.percent}%"></i></div>
          </div>
          <div class="vault-ath-dual-row">
            <span>Offer Benchmark (${lpa} / ${targetLpa} LPA)</span>
            <div class="vault-progress-track"><i style="width:${scorePct}%"></i></div>
          </div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'earnings') {
    const earned = goal.currentValue || 0;
    const revPct = Math.min(100, Math.round((earned / (goal.targetValue || 100000)) * 100));
    return `
      <div class="vault-vis-cockpit is-emerald">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <rect x="28" y="32" width="22" height="12" rx="3" fill="rgba(78,240,168,0.28)" class="vis-rev-bar vis-bar-0" />
            <rect x="64" y="26" width="22" height="18" rx="3" fill="rgba(78,240,168,0.4)" class="vis-rev-bar vis-bar-1" />
            <rect x="100" y="20" width="22" height="24" rx="3" fill="rgba(83,233,255,0.45)" class="vis-rev-bar vis-bar-2" />
            <rect x="136" y="13" width="22" height="31" rx="3" fill="rgba(78,240,168,0.65)" class="vis-rev-bar vis-bar-3" />
            <rect x="172" y="7" width="22" height="37" rx="3" fill="#4ef0a8" class="vis-rev-bar vis-bar-1" />
            <text x="225" y="28" text-anchor="middle" fill="#ffb873" font-size="11" font-weight="700">₹1L</text>
          </svg>
          <div class="vault-vis-caption">
            <span>Independent Revenue Cashflow</span>
            <b>${esc(formatIndianRupees(earned))} (${revPct}%)</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>First ₹10k</small><b>${earned >= 10000 ? 'Cleared ✓' : 'Next'}</b></div>
          <div><small>₹50k Mark</small><b>${earned >= 50000 ? 'Cleared ✓' : 'Open'}</b></div>
          <div><small>Milestones</small><b>${stageDoneLabel}</b></div>
        </div>
      </div>
    `;
  }

  if (goal.id === 'shipped') {
    const pub = goal.currentValue || 0;
    return `
      <div class="vault-vis-cockpit is-cyan">
        <div class="vault-vis-stage">
          <svg viewBox="0 0 260 50" aria-hidden="true">
            <circle cx="88" cy="25" r="7" fill="${pub >= 1 ? '#4ef0a8' : '#53e9ff'}" class="vis-dsa-node" />
            <circle cx="88" cy="25" r="14" fill="none" stroke="rgba(83,233,255,0.4)" class="vault-ath-beacon-ring" />
            <circle cx="172" cy="25" r="7" fill="${pub >= 2 ? '#4ef0a8' : '#ffb873'}" class="vis-dsa-node is-delay-2" />
            <circle cx="172" cy="25" r="14" fill="none" stroke="rgba(255,184,115,0.35)" class="vault-ath-beacon-ring" />
            <text x="88" y="45" text-anchor="middle" fill="#cbd5e1" font-size="7.5">LAUNCH #1</text>
            <text x="172" y="45" text-anchor="middle" fill="#cbd5e1" font-size="7.5">LAUNCH #2</text>
          </svg>
          <div class="vault-vis-caption">
            <span>Public Products in Stranger Hands</span>
            <b>${pub} / ${goal.targetValue || 2} live</b>
          </div>
        </div>
        <div class="vault-vis-metrics">
          <div><small>Public Apps</small><b>${pub} / 2</b></div>
          <div><small>Proof URLs</small><b>${proofCount} live</b></div>
          <div><small>Stages</small><b>${stageDoneLabel}</b></div>
        </div>
      </div>
    `;
  }

  // Clean animated pulse stage for any custom goals created by the user
  return `
    <div class="vault-vis-cockpit is-cyan">
      <div class="vault-vis-stage">
        <svg viewBox="0 0 260 44" aria-hidden="true">
          <path class="vis-dsa-edge" d="M18 22 L76 22 L106 12 L138 32 L168 22 L242 22" fill="none" stroke="rgba(83,233,255,0.55)" stroke-width="2" stroke-dasharray="6 4" />
          <circle cx="${Math.max(18, Math.min(242, 18 + (a.progress / 100) * 224)).toFixed(1)}" cy="22" r="4.5" fill="#53e9ff" class="vis-dsa-node" />
        </svg>
        <div class="vault-vis-caption">
          <span>Custom Goal Telemetry</span>
          <b>${a.progress}% · ${proofCount} proof${proofCount === 1 ? '' : 's'}</b>
        </div>
      </div>
    </div>
  `;
}
