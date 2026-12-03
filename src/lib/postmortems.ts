import source from '../data/postmortems-source.txt?raw';
const normalizedSource = source.replace(/\r\n/g, '\n');

export const incidentCategories = [
  'Config Errors',
  'Hardware/Power Failures',
  'Conflicts',
  'Time',
  'Database',
  'Uncategorized',
] as const;

export type IncidentCategory = typeof incidentCategories[number];
export type Incident = { id: string; category: IncidentCategory; company: string; summary: string; sourceUrl: string };

const canonicalCollection = 'https://github.com/danluu/post-mortems';
const firstHardwareHeading = normalizedSource.indexOf('\nHardware/Power Failures\n');
const contentHardwareHeading = normalizedSource.indexOf('\nHardware/Power Failures\n', firstHardwareHeading + 1);
const contentStart = normalizedSource.lastIndexOf('\nConfig Errors\n', contentHardwareHeading);

function sectionAfter(title: string, nextTitle: string) {
  const start = normalizedSource.indexOf('\n' + title + '\n', contentStart) + title.length + 2;
  const end = normalizedSource.indexOf('\n' + nextTitle + '\n', start);
  return normalizedSource.slice(start, end).trim();
}

function simpleSection(title: string, nextTitle: string) {
  const start = normalizedSource.indexOf('\n' + title + '\n', contentStart) + title.length + 2;
  const end = normalizedSource.indexOf('\n' + nextTitle + '\n', start);
  return normalizedSource.slice(start, end).trim().split(/\n\s*\n/).map(item => item.trim()).filter(Boolean);
}

export const incidents: Incident[] = incidentCategories.flatMap((category, categoryIndex) => {
  const next = categoryIndex === incidentCategories.length - 1 ? 'Other lists of postmortems' : incidentCategories[categoryIndex + 1];
  return sectionAfter(category, next).split(/\n\s*\n/).map((line, index) => {
    const text = line.replace(/\s+/g, ' ').trim();
    const divider = text.indexOf('.');
    return {
      id: String(categoryIndex + 1) + '-' + String(index + 1),
      category,
      company: divider > 0 ? text.slice(0, divider).trim() : 'Unattributed',
      summary: divider > 0 ? text.slice(divider + 1).trim() : text,
      sourceUrl: canonicalCollection,
    };
  });
});

export const resources = simpleSection('Other lists of postmortems', 'Analysis');
export const analysisResources = simpleSection('Analysis', 'Contributors');

const contributorsStart = normalizedSource.indexOf('\nContributors\n', contentStart) + '\nContributors\n'.length;
const contributorsEnd = normalizedSource.indexOf('\nAbout\n', contributorsStart);
export const contributors = normalizedSource.slice(contributorsStart, contributorsEnd).split('\n').map(name => name.trim()).filter(Boolean);
export const sourceCollectionUrl = canonicalCollection;
