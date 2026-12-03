import type { AmbitionVaultData, GoalAnalysis, GoalItem } from './ambition';
import { SKILL_TREE_BY_ID, SKILL_TREE_NODES, SKILL_TREE_WORLD, type SkillTreeNodeSpec } from './skillTreeData';

function esc(value: unknown): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export interface NodeSkillSummary {
  spec: SkillTreeNodeSpec;
  doneCount: number;
  totalCount: number;
  checklistPct: number;
  goalPct: number;
  combinedPct: number;
  unlocked: boolean;
  rankLabel: string;
  childrenIds: string[];
}

export interface SkillTreeSummary {
  byId: Record<string, NodeSkillSummary>;
  totalChecked: number;
  totalItems: number;
  overallPct: number;
  weeklyChecked: number;
  totalXp: number;
  masteredCount: number;
}

const CATEGORY_SHORT: Record<string, { badge: string; tone: string }> = {
  programming: { badge: 'ENG', tone: 'cyan' },
  gate: { badge: 'GATE', tone: 'amber' },
  athletics: { badge: 'ATH', tone: 'emerald' },
  skills: { badge: 'SKILL', tone: 'violet' },
  projects: { badge: 'SHIP', tone: 'indigo' },
  life: { badge: 'LIFE', tone: 'gold' },
};

function getRankLabel(pct: number): string {
  if (pct >= 100) return 'MASTERED';
  if (pct >= 75) return 'APEX';
  if (pct >= 45) return 'ADEPT';
  if (pct >= 15) return 'ACTIVE';
  return 'SEED';
}

export function computeSkillTreeSummary(
  vault: AmbitionVaultData,
  byGoalId: Record<string, GoalAnalysis>,
  nowMs: number = Date.now()
): SkillTreeSummary {
  const checks = vault.skillChecks || {};
  const customMap = vault.customSkillItems || {};

  // Build reverse children adjacency list
  const childrenMap: Record<string, string[]> = {};
  for (const n of SKILL_TREE_NODES) childrenMap[n.id] = [];
  for (const n of SKILL_TREE_NODES) {
    for (const p of n.parents) {
      if (childrenMap[p]) childrenMap[p].push(n.id);
    }
  }

  let totalChecked = 0;
  let totalItems = 0;
  let weeklyChecked = 0;
  let masteredCount = 0;

  const sevenDaysAgoStr = new Date(nowMs - 6 * 86_400_000).toISOString().slice(0, 10);

  // First pass: counts per node
  const rawCounts: Record<string, { done: number; total: number; goalPct: number }> = {};
  for (const node of SKILL_TREE_NODES) {
    const customItems = customMap[node.id] || [];
    const baseItems = node.tiers.flatMap(t => t.items);
    const allItems = [...baseItems, ...customItems];

    let done = 0;
    for (const item of allItems) {
      const d = checks[item.id];
      if (d) {
        done += 1;
        if (d >= sevenDaysAgoStr) weeklyChecked += 1;
      }
    }

    totalChecked += done;
    totalItems += allItems.length;
    const goalPct = byGoalId[node.id]?.progress ?? 0;
    rawCounts[node.id] = { done, total: allItems.length, goalPct };
  }

  const byId: Record<string, NodeSkillSummary> = {};
  for (const node of SKILL_TREE_NODES) {
    const c = rawCounts[node.id];
    const checklistPct = c.total > 0 ? Math.round((c.done / c.total) * 100) : 0;
    const combinedPct = Math.round(checklistPct * 0.65 + c.goalPct * 0.35);
    const unlocked =
      node.parents.length === 0 ||
      node.parents.some(pid => {
        const pc = rawCounts[pid];
        return pc && (pc.done >= 1 || pc.goalPct >= 15);
      });

    const rankLabel = getRankLabel(combinedPct);
    if (combinedPct >= 85 || checklistPct >= 100) masteredCount += 1;

    byId[node.id] = {
      spec: node,
      doneCount: c.done,
      totalCount: c.total,
      checklistPct,
      goalPct: c.goalPct,
      combinedPct,
      unlocked,
      rankLabel,
      childrenIds: childrenMap[node.id] || [],
    };
  }

  const overallPct = totalItems > 0 ? Math.round((totalChecked / totalItems) * 100) : 0;
  const totalXp = totalChecked * 25 + masteredCount * 200;

  return {
    byId,
    totalChecked,
    totalItems,
    overallPct,
    weeklyChecked,
    totalXp,
    masteredCount,
  };
}

export function buildSkillTreeEdges(summary: SkillTreeSummary, selectedId: string, filterCat: string): string {
  const paths: string[] = [];
  for (const node of SKILL_TREE_NODES) {
    for (const pid of node.parents) {
      const parent = SKILL_TREE_BY_ID[pid];
      if (!parent) continue;

      const matchesFilter =
        filterCat === 'all' || node.categoryId === filterCat || parent.categoryId === filterCat;
      const pSum = summary.byId[parent.id];
      const nSum = summary.byId[node.id];
      const isSelectedLink = selectedId === node.id || selectedId === parent.id;
      const isLit = (pSum && (pSum.doneCount > 0 || pSum.goalPct > 0)) || (nSum && nSum.doneCount > 0);

      const dx = (node.x - parent.x) * 0.48;
      const dy = (node.y - parent.y) * 0.15;
      const d = `M ${parent.x} ${parent.y} C ${parent.x + dx} ${parent.y + dy}, ${node.x - dx} ${node.y - dy}, ${node.x} ${node.y}`;

      const cls = [
        'skilltree-edge',
        isLit ? 'is-lit' : '',
        isSelectedLink ? 'is-focused' : '',
        !matchesFilter ? 'is-dimmed' : '',
      ].filter(Boolean).join(' ');

      paths.push(`<path d="${d}" class="${cls}" data-edge="${esc(pid)}->${esc(node.id)}" />`);
    }
  }
  return `
    <svg class="skilltree-edges" viewBox="0 0 ${SKILL_TREE_WORLD.width} ${SKILL_TREE_WORLD.height}" width="${SKILL_TREE_WORLD.width}" height="${SKILL_TREE_WORLD.height}" aria-hidden="true">
      ${paths.join('')}
    </svg>
  `;
}

export function renderSkillTreeWorldHtml(params: {
  vault: AmbitionVaultData;
  summary: SkillTreeSummary;
  selectedId: string;
  filterCat: string;
}): string {
  const { summary, selectedId, filterCat } = params;
  const edgesSvg = buildSkillTreeEdges(summary, selectedId, filterCat);
  const ringR = 17;
  const ringCirc = 2 * Math.PI * ringR; // ~106.8

  const nodesHtml = SKILL_TREE_NODES.map(node => {
    const ns = summary.byId[node.id];
    const toneMeta = CATEGORY_SHORT[node.categoryId] || { badge: 'GOAL', tone: 'cyan' };
    const isSelected = selectedId === node.id;
    const isConnectedToSelected =
      isSelected ||
      node.parents.includes(selectedId) ||
      (summary.byId[selectedId]?.spec.parents.includes(node.id) ?? false);
    const dimmed = filterCat !== 'all' && node.categoryId !== filterCat && !isSelected;

    const dashOffset = (ringCirc * (1 - Math.min(100, ns.checklistPct) / 100)).toFixed(1);
    const rankCls = ns.checklistPct >= 100 ? 'is-mastered' : ns.doneCount > 0 ? 'is-active' : ns.unlocked ? 'is-ready' : 'is-locked';

    return `
      <button
        type="button"
        class="skilltree-node tone-${toneMeta.tone} ${rankCls}${isSelected ? ' is-selected' : ''}${isConnectedToSelected && !isSelected ? ' is-neighbor' : ''}${dimmed ? ' is-dimmed' : ''}"
        style="left:${node.x}px;top:${node.y}px"
        data-st-node="${esc(node.id)}"
        aria-pressed="${isSelected ? 'true' : 'false'}"
      >
        <div class="skilltree-node-ring">
          <svg viewBox="0 0 42 42" aria-hidden="true">
            <circle cx="21" cy="21" r="${ringR}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="3.2" />
            <circle cx="21" cy="21" r="${ringR}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-dasharray="${ringCirc.toFixed(1)}" stroke-dashoffset="${dashOffset}" stroke-linecap="round" transform="rotate(-90 21 21)" />
          </svg>
          <span>${ns.checklistPct}%</span>
        </div>
        <div class="skilltree-node-body">
          <div class="skilltree-node-top">
            <small>${toneMeta.badge}</small>
            <b>${ns.doneCount}/${ns.totalCount}</b>
          </div>
          <strong>${esc(node.shortLabel)}</strong>
          <span class="skilltree-node-rank">${esc(ns.rankLabel)}</span>
        </div>
      </button>
    `;
  }).join('');

  return `${edgesSvg}<div class="skilltree-nodes-layer">${nodesHtml}</div>`;
}

export function renderSkillTreeInspectorHtml(params: {
  vault: AmbitionVaultData;
  goalLookup: Map<string, GoalItem>;
  summary: SkillTreeSummary;
  selectedId: string;
  filterMode: 'all' | 'pending';
  query: string;
}): string {
  const { vault, goalLookup, summary, selectedId, filterMode, query } = params;
  const spec = SKILL_TREE_BY_ID[selectedId] || SKILL_TREE_NODES[0];
  const ns = summary.byId[spec.id];
  const goal = goalLookup.get(spec.id);
  const toneMeta = CATEGORY_SHORT[spec.categoryId] || { badge: 'GOAL', tone: 'cyan' };
  const checks = vault.skillChecks || {};
  const customItems = vault.customSkillItems?.[spec.id] || [];
  const q = query.trim().toLowerCase();

  const parentLinks = spec.parents
    .map(pid => {
      const ps = SKILL_TREE_BY_ID[pid];
      const pDone = summary.byId[pid]?.checklistPct ?? 0;
      return ps
        ? `<button type="button" class="skilltree-link-chip is-parent" data-st-jump="${esc(pid)}">← ${esc(ps.shortLabel)} <b>${pDone}%</b></button>`
        : '';
    })
    .filter(Boolean)
    .join('');

  const childLinks = ns.childrenIds
    .map(cid => {
      const cs = SKILL_TREE_BY_ID[cid];
      const cDone = summary.byId[cid]?.checklistPct ?? 0;
      return cs
        ? `<button type="button" class="skilltree-link-chip is-child" data-st-jump="${esc(cid)}">${esc(cs.shortLabel)} <b>${cDone}%</b> →</button>`
        : '';
    })
    .filter(Boolean)
    .join('');

  // Merge built-in tiers + any user-added custom micro-skills
  const extraTiers = customItems.length > 0
    ? [{
        id: `${spec.id}-custom`,
        title: 'Your Added Weekly Steps',
        items: customItems.map(ci => ({ id: ci.id, label: ci.label })),
      }]
    : [];
  const allTiers = [...spec.tiers, ...extraTiers];

  const tiersHtml = allTiers.map(tier => {
    const doneInTier = tier.items.filter(i => Boolean(checks[i.id])).length;
    const totalInTier = tier.items.length;
    const tierPct = totalInTier > 0 ? Math.round((doneInTier / totalInTier) * 100) : 0;

    const visibleItems = tier.items.filter(item => {
      const isChecked = Boolean(checks[item.id]);
      if (filterMode === 'pending' && isChecked) return false;
      if (q && !item.label.toLowerCase().includes(q) && !tier.title.toLowerCase().includes(q)) return false;
      return true;
    });

    if (visibleItems.length === 0 && (filterMode === 'pending' || q)) {
      return '';
    }

    const rowsHtml = visibleItems.map(item => {
      const checkedDate = checks[item.id];
      const isChecked = Boolean(checkedDate);
      return `
        <label class="skilltree-check-row ${isChecked ? 'is-checked' : ''}">
          <input type="checkbox" data-st-check="${esc(item.id)}" ${isChecked ? 'checked' : ''} />
          <span class="skilltree-check-box" aria-hidden="true"></span>
          <span class="skilltree-check-text">${esc(item.label)}</span>
          ${checkedDate ? `<small class="skilltree-check-date">✓ ${esc(checkedDate.slice(5))}</small>` : ''}
        </label>
      `;
    }).join('');

    return `
      <div class="skilltree-tier ${tierPct === 100 ? 'is-complete' : ''}">
        <div class="skilltree-tier-head">
          <strong>${esc(tier.title)}</strong>
          <span>${doneInTier} / ${totalInTier} (${tierPct}%)</span>
        </div>
        <div class="vault-progress-track"><i style="width:${tierPct}%"></i></div>
        <div class="skilltree-check-list">${rowsHtml}</div>
      </div>
    `;
  }).filter(Boolean).join('');

  return `
    <div class="skilltree-inspector-inner tone-${toneMeta.tone}">
      <div class="skilltree-inspector-head">
        <div>
          <div class="skilltree-inspector-badges">
            <span class="skilltree-pill">${toneMeta.badge}</span>
            <span class="skilltree-pill is-rank">${esc(ns.rankLabel)}</span>
            <span class="skilltree-pill">${ns.doneCount} / ${ns.totalCount} skills</span>
          </div>
          <h3>${esc(goal?.title || spec.shortLabel)}</h3>
          <p>${esc(goal?.target || '')}</p>
        </div>
        <button type="button" class="vault-quick-btn" data-focus-goal="${esc(spec.id)}" title="Scroll to full metric card">Card ↓</button>
      </div>

      <div class="skilltree-xp-bar">
        <div>
          <small>Skill Checklist Mastery</small>
          <strong>${ns.checklistPct}% · +${ns.doneCount * 25} XP</strong>
        </div>
        <div class="vault-progress-track"><i style="width:${ns.checklistPct}%"></i></div>
      </div>

      ${(parentLinks || childLinks) ? `
        <div class="skilltree-connections">
          ${parentLinks ? `<div class="skilltree-conn-row"><span>Prerequisites:</span><div>${parentLinks}</div></div>` : ''}
          ${childLinks ? `<div class="skilltree-conn-row"><span>Unlocks:</span><div>${childLinks}</div></div>` : ''}
        </div>
      ` : ''}

      <div class="skilltree-inspector-tools">
        <input type="search" value="${esc(query)}" placeholder="Filter inside ${esc(spec.shortLabel)}..." data-st-search aria-label="Filter sub-skills" />
        <div class="skilltree-filter-toggle">
          <button type="button" class="${filterMode === 'all' ? 'is-active' : ''}" data-st-filter="all">All (${ns.totalCount})</button>
          <button type="button" class="${filterMode === 'pending' ? 'is-active' : ''}" data-st-filter="pending">Left (${ns.totalCount - ns.doneCount})</button>
        </div>
      </div>

      <div class="skilltree-tiers-scroll">
        ${tiersHtml || '<p class="vault-muted">Everything matching this filter is completed!</p>'}
      </div>

      <form class="skilltree-add-form" data-st-add-item="${esc(spec.id)}">
        <input type="text" name="label" placeholder="+ Add detailed weekly micro-skill..." required aria-label="Custom micro-skill label" />
        <button type="submit" class="vault-quick-btn is-primary">+ Add</button>
      </form>
    </div>
  `;
}
