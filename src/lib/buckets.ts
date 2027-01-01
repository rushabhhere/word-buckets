import data from '../data/buckets.json';

interface BucketEntry {
  name: string;
  /** An emoji, or the path of an image in public/, such as "/icons/example.svg". */
  icon: string;
  /** Optional line shown above the words. */
  note?: string;
  words: string[];
}

export interface Bucket extends BucketEntry {
  slug: string;
}

export const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Alphabetical, skipping a leading note: "(used figuratively) manacle" is filed under m. */
const sortKey = (word: string) => word.replace(/^\([^)]*\)\s*/, '');
const alphabetically = (a: string, b: string) => sortKey(a).localeCompare(sortKey(b), 'en');

const isText = (value: unknown) => typeof value === 'string' && value.trim() !== '';

/** Stops the build with a readable message when an entry in buckets.json is malformed. */
function load(entries: BucketEntry[]): Bucket[] {
  const seen = new Map<string, string>();

  return entries.map((entry, index) => {
    const label = isText(entry.name) ? `"${entry.name}"` : `number ${index + 1}`;
    const fail = (problem: string) => {
      throw new Error(`src/data/buckets.json: bucket ${label} ${problem}`);
    };

    if (!isText(entry.name)) fail('needs a "name".');
    if (!isText(entry.icon)) fail('needs an "icon".');
    if (!Array.isArray(entry.words) || entry.words.length === 0) fail('needs a list of "words".');
    if (!entry.words.every(isText)) fail('has a word that is empty or not text.');

    // Only the part before a slash is used: "annoying/irritating" lives at /annoying/.
    const slug = slugify(entry.name.split('/')[0]);
    if (!slug) fail('needs a letter or number in its name, before any slash.');
    if (seen.has(slug)) fail(`has the same web address as "${seen.get(slug)}" (/${slug}/).`);
    seen.set(slug, entry.name);

    return { ...entry, slug, words: [...entry.words].sort(alphabetically) };
  });
}

export const buckets = load(data).sort((a, b) => alphabetically(a.name, b.name));
