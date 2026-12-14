import { media, type ServiceMedia } from './serviceMedia';

export type BannerSlide = { heading: string; note: string; photo?: ServiceMedia; illustrative?: boolean };
type Scene = 'home' | 'house' | 'apartment' | 'office' | 'rekey' | 'repair' | 'install' | 'car' | 'broken' | 'area' | 'resources' | 'proof' | 'all';

const slide = (heading: string, note: string, photo?: ServiceMedia): BannerSlide => ({ heading, note, photo });
const carIllustration: ServiceMedia = {
  key: 'passenger-car-lockout-illustration',
  title: 'Passenger car door illustration',
  alt: 'Illustration of the driver-side door of a parked passenger car',
  caption: 'Call with your location and say where the keys are inside the car.',
};
const carSlide = (heading: string, note: string): BannerSlide => ({heading,note,photo:carIllustration,illustrative:true});
const house = [
  slide('Locked out of your home?', 'Call with your address and say which entrance won’t open.', media.entry),
  slide('Get the visit details', 'Daniel checks availability by phone. Mention a sticking key or a door that closed behind you.', media.rekey),
  slide('Have your ID ready', 'If your ID or proof of access is inside, say so on the call.', media.interior),
];
const office = [
  slide('Office or storefront access', 'Tell Daniel which door is affected and whether customers or staff use it.', media.commercial),
  slide('Who can approve the work?', 'Have the owner or manager’s information ready when you call.', media.commercialLever),
  slide('Describe the door', 'Mention whether it won’t open, lock or latch. Ask about scope before you book.', media.latch),
];
const repair = [
  slide('Door won’t latch or lock?', 'Tell Daniel what happens when the door is open versus closed.', media.latch),
  slide('Repair or replace?', 'Describe the wear or damage before deciding which work to approve.', media.worn),
  slide('Check the existing hardware', 'Tell Daniel which lock is affected and whether you still have a working key.', media.rekey),
];
const rekey = [
  slide('Keep the lock if it still works', 'Ask if Daniel can rekey the existing hardware rather than replace it.', media.rekey),
  slide('Moving or changing tenants?', 'List which entrances and locks need new keys before you schedule.', media.apartment),
  slide('Confirm what is included', 'Tell Daniel how many locks need work and ask about scope before you agree.', media.interior),
];
const all = [
  slide('Locked out of your home?', 'Call with your address and explain which entrance is involved.', media.entry),
  slide('Locks that need new keys', 'Ask about rekeying working hardware after a move or tenant change.', media.rekey),
  slide('Office and storefront locks', 'Explain which door is affected and whether you need access now.', media.commercial),
  slide('Door or lock not working?', 'Describe what has changed so Daniel can discuss repair or replacement.', media.latch),
];
const sets: Record<Scene, BannerSlide[]> = {
  home: [
    slide('Locked out of your business?', 'Call with your address and tell Daniel which entrance won’t open.', media.commercial),
    slide('Locked out of your home?', 'Call with your address and say which entrance won’t open.', media.entry),
    carSlide('Keys locked inside your car?', 'Call with your location and the car’s year, make and model.'),
  ],
  all,
  house,
  office,
  apartment: [
    slide('Locked out of your apartment?', 'Call with your building address and which entrance is affected.', media.apartment),
    slide('Check building access', 'Tell Daniel if management needs to confirm that you can enter.', media.interior),
    slide('Explain what happened', 'Say whether the key is missing, locked inside or no longer turns.', media.rekey),
  ],
  rekey,
  repair,
  install: [
    slide('Need a new deadbolt?', 'Tell Daniel what hardware is on the door and what you want to change.', media.rekey),
    slide('Choose a lock that fits', 'Ask Daniel to check the door and existing lock before you buy a replacement.', media.interior),
    slide('Plan the visit', 'Share a photo of the door for non-urgent work and ask what is included.', media.entry),
  ],
  car: [
    carSlide('Keys locked inside your car?', 'Call with your location and the car’s year, make and model.'),
    carSlide('Keep clear of traffic', 'Wait somewhere safe and visible. If someone is in danger, call emergency services first.'),
    carSlide('Confirm the work by phone', 'Passenger-vehicle lockout help only; no car-key cutting, programming or ignition work.'),
  ],
  broken: [
    slide('Part of a key is still inside?', 'Call and say which lock is affected and whether you can use another door.'),
    slide('Avoid forcing the lock', 'Tell Daniel what you tried and whether the lock was already sticking.'),
    slide('Check availability before a visit', 'Daniel can discuss whether the lock needs to be checked or repaired.'),
  ],
  area: [all[0], all[1], all[3]],
  resources: [
    slide('What to say when you call', 'Start with the address, which entrance is involved, and what happened.', media.entry),
    slide('If a lock sticks', 'Tell Daniel whether it sticks when the door is open or only when closed.', media.latch),
    slide('Plan a rekey', 'List the doors and say whether you still have working keys.', media.rekey),
  ],
  proof: [
    slide('Have your ID ready', 'Tell Daniel how you can show you live there, own it or have permission to enter.'),
    slide('Paperwork locked inside?', 'Say so when you call. Do not upload ID or registration to the online request form.'),
  ],
};

export function getBannerSlides(path: string, areaPhoto?: ServiceMedia): BannerSlide[] {
  const slug=path.replace(/\/$/, '').split('/').at(-1) ?? '';
  if (path.startsWith('/locations/') || ['hollywood','service-areas'].includes(slug)) {
    const items = sets.area;
    if (!areaPhoto || items.some(item => item.photo?.key === areaPhoto.key)) return items;
    return [slide(areaPhoto.title, areaPhoto.caption, areaPhoto), items[0], items[2]];
  }
  if (slug === 'car-lockout') return sets.car;
  if (slug === 'broken-key-extraction') return sets.broken;
  if (slug === 'proof-of-authorization') return sets.proof;
  if (['home-lockout', 'house-lockout', 'lockout-checklist'].includes(slug)) return sets.house;
  if (slug === 'apartment-lockout') return sets.apartment;
  if (slug === 'commercial-rekeying') return [office[1], office[2], office[0]];
  if (slug.includes('rekey')) return sets.rekey;
  if (slug.includes('repair')) return sets.repair;
  if (slug === 'deadbolt-installation' || slug === 'lock-replacement') return sets.install;
  if (slug === 'commercial' || slug.startsWith('commercial-') || slug.startsWith('office-') || slug.startsWith('storefront-')) return sets.office;
  if (slug === 'residential') return [house[0], rekey[0], repair[0]];
  if (path.startsWith('/guides') || slug === 'resources') return sets.resources;
  if (!slug) return sets.home;
  if (slug === 'all-services') return sets.all;
  return [];
}

/** Short service cue for the mobile first screen; the original lede remains below the carousel. */
export function getBannerSummary(path: string): string {
  const slug = path.replace(/\/$/, '').split('/').at(-1) ?? '';
  if (path.startsWith('/locations/') || ['hollywood','service-areas'].includes(slug)) return 'Call to check mobile service at your address.';
  if (slug === 'car-lockout') return 'Help getting back into a passenger vehicle.';
  if (slug === 'broken-key-extraction') return 'Help with a broken key in a door lock.';
  if (slug === 'proof-of-authorization') return 'Find out what to have ready for a visit.';
  if (['home-lockout','house-lockout','lockout-checklist'].includes(slug)) return 'Help getting back into your home.';
  if (slug === 'apartment-lockout') return 'Help getting back into your apartment.';
  if (slug === 'commercial-rekeying') return 'Change who has a working key to your business.';
  if (slug.includes('rekey')) return 'Change the key without replacing a working lock.';
  if (slug.includes('repair')) return 'Help with a lock or door that won’t work.';
  if (['deadbolt-installation','lock-replacement'].includes(slug)) return 'Get help choosing hardware that fits your door.';
  if (slug === 'commercial' || slug.startsWith('commercial-') || slug.startsWith('office-') || slug.startsWith('storefront-')) return 'Lock help for offices, shops and other businesses.';
  if (slug === 'residential') return 'Lockouts, rekeying and repairs for your home.';
  if (path.startsWith('/guides') || slug === 'resources') return 'Practical next steps for lockouts and lock problems.';
  return 'Lockout help for homes, businesses and cars.';
}
