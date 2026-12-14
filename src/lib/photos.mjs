// Model photos for the active faction, matched to units and characters by file name.
// <photoDir>/<slug>-<n>.<ext>, e.g. photos/the-grey-watch/hallvard-hornsong-1.jpg.
// Case and spaces in the name don't matter: "Hallvard-Hornsong-1.jpg" works too.
import { faction } from '../../factions/index.mjs';
import { characters, units, slugify, placeOf } from './army.mjs';

const files = import.meta.glob('/photos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
const dir = `/${faction.photoDir.replace(/^\/|\/$/g, '')}/`;

const subjects = [
  ...characters.map((c) => ({ kind: 'character', slug: c.slug, name: c.name, group: c.group, href: `characters/${c.slug}/` })),
  ...units.map((u) => ({ kind: 'unit', slug: u.slug, name: u.name, group: u.group, href: `units/${u.slug}/` })),
  // A pack leader's name also finds the pack: rannulf-ghost-eye-1.jpg → The Nightfall Guard.
  ...units
    .filter((u) => u.leader && u.unitName && !characters.some((c) => c.name === u.leader.split(',')[0].trim()))
    .map((u) => ({ kind: 'unit', slug: slugify(u.leader), target: u.slug, name: u.name, group: u.group, href: `units/${u.slug}/` })),
].sort((a, b) => b.slug.length - a.slug.length); // longest slug first, so "the-red-maw" beats "the-red"

export const photos = Object.entries(files)
  .filter(([path]) => path.startsWith(dir))
  .map(([path, image]) => {
    const file = path.slice(dir.length);
    const stem = slugify(file.replace(/\.[^.]+$/, ''));
    const subject = subjects.find((s) => stem === s.slug || (stem.startsWith(`${s.slug}-`) && /^\d+$/.test(stem.slice(s.slug.length + 1))));
    const n = subject && stem !== subject.slug ? Number(stem.slice(subject.slug.length + 1)) : 0;
    const record = subject && [...characters, ...units].find((r) => r.slug === (subject.target || subject.slug));
    return { file, image, subject, n, place: record ? placeOf(record) : null, alt: subject ? `${subject.name}, photo ${n || 1}` : file };
  })
  .sort((a, b) => (a.subject?.name || a.file).localeCompare(b.subject?.name || b.file) || a.n - b.n);

export const photosFor = (slug) => photos.filter((p) => (p.subject?.target || p.subject?.slug) === slug);
export const unmatchedPhotos = photos.filter((p) => !p.subject);
