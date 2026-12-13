import { findLocation } from './locations';
import { serviceAreaGroups } from './serviceAreas';

interface LandingContent {
  lede: string;
  heading: string;
  advice: string;
  checklist: readonly string[];
  nearby: readonly string[];
  reference?: { label: string; href: string };
}

// Coverage comes from the approved site list, not from maps, example places, or this copy.
const editorial: Record<string, LandingContent> = {
  'Los Angeles County': {
    lede: 'Not sure which neighborhood to use? Start with your service address. Daniel checks where you are and whether you need help now or a scheduled visit.',
    heading: 'Which Los Angeles County page should I use?',
    advice: 'Use the neighborhood or city page if you know where the job is. For a rental or a business with several addresses, start with the actual property that needs service, not the office where you manage it. A county name alone does not confirm that Daniel can reach the address.',
    checklist: ['Give the city or neighborhood, ZIP code and the street address.', 'For a building lockout, confirm which door is affected and who can meet Daniel there.', 'For planned rekeying, send one door list per property rather than mixing different addresses.'],
    nearby: ['Altadena', 'East Pasadena', 'Glendale', 'Hollywood', 'North Hollywood', 'Pasadena', 'Sherman Oaks', 'South Pasadena', 'Studio City', 'West Hollywood'],
  },
  Altadena: {
    lede: 'Call Daniel if you are locked out of your house. If you have the keys and just took possession of a home, request a move-in rekey instead.',
    heading: 'Getting back in is different from changing who has a key',
    advice: 'If a working key is inside, tell Daniel which door normally opens and whether anyone with permission has a spare. If you already have access and want old keys to stop working, ask about a rekey. A sticking door should go on the work list separately.',
    checklist: ['Give the address and say if there is a separate gate or driveway entrance.', 'If locked out, say where you can wait safely and whether your ID is inside.', 'For a rekey, count the locks you use regularly and mark any that already stick.'],
    nearby: ['Pasadena', 'East Pasadena'],
  },
  'East Pasadena': {
    lede: 'For apartment lockouts and rental rekeys in East Pasadena 91107, tell Daniel whether the issue is at your unit or the shared building entrance.',
    heading: 'Start with the unit, not just the building address',
    advice: 'If the lobby, gate or electronic entry is the obstacle, contact the property manager first. Daniel can check what he can do about the unit lock once the right person can provide building access. If your mailing address says Pasadena, include the full address and ZIP rather than relying on the city name.',
    checklist: ['Share the building, unit and affected door.', 'Give the manager or authorized tenant’s contact details if they need to meet Daniel.', 'For turnover work, confirm the unit is ready and list the locks that should be rekeyed.'],
    nearby: ['Pasadena', 'Altadena', 'South Pasadena'],
    reference: { label: 'LA County’s East Pasadena community reference', href: 'https://planning.lacounty.gov/blog/community-spotlight-east-pasadena-east-san-gabriel/' },
  },
  Glendale: {
    lede: 'Need to secure an office door in Glendale, or change keys after a staff handover? Tell Daniel whether the lock is broken or the key access needs updating.',
    heading: 'Make a plan for opening and closing the office',
    advice: 'If the suite door will not latch or lock, describe the fault before asking for new keys. If the lock works and the issue is a missing key, start with a list of who should keep access. Shared exits and electronic credentials may need the building manager or another specialist.',
    checklist: ['Name the suite and the door: main entrance, interior office or staff access.', 'Say if staff can use another approved route while the affected door is checked.', 'For rekeying, designate one contact to approve the work and receive the new keys.'],
    nearby: ['Pasadena', 'North Hollywood'],
  },
  'North Hollywood': {
    lede: 'Ask Daniel about a sticking deadbolt or rekeying your home in North Hollywood. You can put both on the same request without assuming they need the same fix.',
    heading: 'Decide which doors should use the same key',
    advice: 'Start with the doors you want keyed together. Mark a renter’s separate entry or any lock that must stay on its own key. Daniel can check whether the existing locks can use a common key and whether a deadbolt that sticks should be repaired separately.',
    checklist: ['Say which keys still work and which locks are out of use.', 'If the bolt only sticks with the door closed, include that detail.', 'Give the property address, plus the gate or entrance Daniel should use.'],
    nearby: ['Studio City', 'Sherman Oaks', 'Hollywood'],
  },
  Pasadena: {
    lede: 'Daniel provides mobile locksmith help in Pasadena. Call for a locked house or keys locked in your car; request a visit for a door lock that still works but is becoming difficult to use.',
    heading: 'Give the exact meeting point when you call',
    advice: 'For a car in an Old Pasadena garage, name the garage and give the level and nearest entrance. For a home, say whether the deadbolt fails with the door open or only once the door is shut. These details help Daniel tell a lockout from a repair request.',
    checklist: ['Give the address, ZIP code and whether you are at a house, office or parked car.', 'If in a garage, add the car’s make, model and color.', 'If the job can wait, explain what still works and tell Daniel when you can meet him.'],
    nearby: ['East Pasadena', 'South Pasadena', 'Altadena'],
    reference: { label: 'City of Pasadena public parking locations', href: 'https://www.cityofpasadena.net/transportation/parking-info/find-public-parking/' },
  },
  'Sherman Oaks': {
    lede: 'Replacing a worn lock or adding a deadbolt in Sherman Oaks? Have Daniel check what fits the door before you buy hardware.',
    heading: 'Choose the hardware after you check the door',
    advice: 'A new deadbolt and a replacement deadbolt are different jobs. Say whether the door already has a deadbolt and whether you need it to match a key that opens another door. If an existing lock only works when you lift the door, Daniel should know before you order a replacement.',
    checklist: ['Take a photo of each side of the lock and one of the edge of the door.', 'Mention if a landlord or homeowners association decides what can be installed.', 'If you already bought parts, share the product name and keep the packaging.'],
    nearby: ['Studio City', 'North Hollywood'],
  },
  'South Pasadena': {
    lede: 'For a move-in rekey or a unit lockout in South Pasadena 91030, separate the lock on your own door from anything the building shares.',
    heading: 'Plan the handoff before move-in day',
    advice: 'If you only have one working key, identify exactly which doors it opens before scheduling a visit. Ask the manager about shared doors separately. If you are locked out now and the manager has a spare, try that route before requesting locksmith service.',
    checklist: ['Tell Daniel which unit or home is yours and whether you already have possession.', 'Confirm which locks can be changed and who can approve the visit.', 'If locked out, say whether there is an approved spare or the manager is on site.'],
    nearby: ['Pasadena', 'East Pasadena'],
  },
  'Studio City': {
    lede: 'Call Daniel if keys are locked inside your passenger car in Studio City. If your problem is a residential door, describe when the lock stops working.',
    heading: 'When a street address points to more than one entrance',
    advice: 'If you are parked along Ventura Boulevard, give the name of the business or a cross street. If the car is in a garage or a rear lot, say where the vehicle is rather than where you are waiting. A car lockout visit is for keys inside the vehicle, not missing keys.',
    checklist: ['Tell Daniel whether the car is on the street, in a rear lot or on a garage level.', 'Give the year, make and model. Say if your registration is in the car.', 'For a house door instead, say whether the key turns normally with the door open.'],
    nearby: ['North Hollywood', 'Sherman Oaks'],
  },
  'French Valley': {
    lede: 'Arrange a mobile rekey in French Valley after a move or call to check other locksmith help for your address. Daniel does not have a walk-in location here.',
    heading: 'Check the set of keys you were given',
    advice: 'Before you request a rekey, see what the existing keys open. List a side door or garage-to-house door separately if the main key does not fit. If contractors still need short-term access, agree when that access ends before changing the keys.',
    checklist: ['Give the street address and ZIP code even if the mailing city uses a different name.', 'Split the exterior locks into ones that should share a key and ones that must not.', 'Confirm the handoff date so the person approving the work can meet Daniel.'],
    nearby: ['Murrieta', 'Temecula'],
  },
  'Lake Elsinore': {
    lede: 'Locked your keys inside a passenger car in Lake Elsinore? Call Daniel with the exact place you parked, not just the name of the lake.',
    heading: 'Name the actual lot, launch or street entrance',
    advice: 'If you are at Launch Pointe or another public access point, tell Daniel the name of the facility and where in the lot the car is. Wait in a safe place you can describe. If the keys are missing, not locked inside, you need a key provider instead.',
    checklist: ['Give the name of the facility and the closest entrance or lot marker.', 'Share the vehicle year, make, model and color.', 'Say if your photo ID or registration is inside rather than sending it through the form.'],
    nearby: ['Wildomar', 'Menifee'],
    reference: { label: 'City of Lake Elsinore recreation and launch locations', href: 'https://www.lake-elsinore.org/351/Lake-Recreation' },
  },
  Menifee: {
    lede: 'Call about a Menifee door that will not lock smoothly, or request a visit for planned deadbolt service. You do not need to pick a new lock first.',
    heading: 'Identify when the deadbolt sticks',
    advice: 'If the bolt turns freely with the door open but binds when you close it, note that difference. If the inside thumb-turn is also hard to turn when the door is open, mention that too. Knowing when it happens can help Daniel decide what hardware to inspect.',
    checklist: ['Say whether the issue happens with the door open, closed or both.', 'Tell Daniel if the door can still be secured without forcing the key.', 'For scheduled work, provide photos and tell him who can meet him.'],
    nearby: ['Perris', 'Lake Elsinore'],
  },
  'Moreno Valley': {
    lede: 'For a Moreno Valley office lockout, call with the suite number and authorized contact. If staff can still enter but a key was never returned, ask for a rekey instead.',
    heading: 'Make sure the person who can approve entry is available',
    advice: 'For a leased suite, front-desk staff may not be able to approve work on the entrance. Have the leaseholder or manager available and tell Daniel if the building is locked after hours. For a planned rekey, check which doors have shared keys before making changes.',
    checklist: ['Give the street address, suite and the entrance affected.', 'Name the authorized contact and tell Daniel if they are on site.', 'Separate regular keys from restricted keys or electronic badges when describing the issue.'],
    nearby: ['Riverside', 'Perris'],
  },
  Murrieta: {
    lede: 'Daniel handles residential rekeying and lock issues by appointment in Murrieta when available. Tell him if a particular deadbolt already sticks before you schedule new keys.',
    heading: 'Make two lists: keys you want changed and locks that need attention',
    advice: 'Rekeying is for a lock that can still do its job. If one deadbolt feels loose or only works part of the time, name the door so Daniel can look at it separately. Mention whether you want the front and garage-to-house doors to share one key.',
    checklist: ['Count all exterior door locks included in the request.', 'Mark the locks you can operate now and any that have no working key.', 'Name one person who can approve the work and be there for the key handoff.'],
    nearby: ['French Valley', 'Temecula', 'Wildomar'],
  },
  Perris: {
    lede: 'Locked out of a home, shop or office in Perris? Call Daniel, and tell him whether you cannot get in or the door will not lock when you leave.',
    heading: 'Name the entrance the technician actually needs',
    advice: 'At a shop or multi-tenant site, a suite number alone may not identify the affected door. Say if the lock is on the front entry or another door authorized staff use. For a home, let Daniel know if the address has more than one unit.',
    checklist: ['Give the exact door and address, including a unit or entry label.', 'Say what changed: lost access, jammed key, or cannot secure the building.', 'Tell Daniel who is allowed to let him work on that door.'],
    nearby: ['Menifee', 'Moreno Valley'],
  },
  Riverside: {
    lede: 'Request mobile lock repair in the city of Riverside for an office or storefront door that will not latch, keeps binding or cannot be secured.',
    heading: 'City of Riverside or another Riverside County community?',
    advice: 'Start with the street address and ZIP. Daniel covers selected communities, not every address in the county. In a multi-suite property, report whether the affected lock is on a shared building door or your own suite, and whether you can close up normally.',
    checklist: ['Give the street address and suite, not just “Riverside.”', 'Tell Daniel what you can see or feel: loose handle, rough key, or latch that does not catch.', 'Mention if the door has electronic access or specialized exit hardware before booking.'],
    nearby: ['Moreno Valley', 'Perris'],
  },
  Temecula: {
    lede: 'Daniel takes calls for passenger-car and small-business lockouts in Temecula. Give the exact parking spot or business entrance so he can check the request.',
    heading: 'Old Town garage, public lot or a shop entrance?',
    advice: 'If a car is in Old Town, distinguish the Civic Center garage, a surface lot and on-street parking. If you are locked out of a business nearby, share the suite and employee or manager who can meet Daniel instead of only giving the name of the property.',
    checklist: ['For a parked car, give the garage level or lot name and closest pedestrian entrance.', 'For a business, give the relevant door and note whether it can still be secured.', 'If opening a business soon, say when staff need access. Call to confirm availability.'],
    nearby: ['French Valley', 'Murrieta'],
    reference: { label: 'City of Temecula Old Town parking reference', href: 'https://www.temeculaca.gov/779/Old-Town-Parking-Garage' },
  },
  Wildomar: {
    lede: 'Request a planned lock repair or replacement in Wildomar. If the door can no longer be secured, call Daniel instead of waiting on a form reply.',
    heading: 'Check what you still want an existing key to open',
    advice: 'If a worn lock is being replaced, decide whether the replacement should match other working doors. That choice matters for a garage-to-house entry or a door you share with someone else. Tell Daniel about any lock or frame damage before choosing a part.',
    checklist: ['Say if the deadbolt, handle or another part is worn, loose or jammed.', 'List any doors that must stay on their current key.', 'Let Daniel know if the door can be locked securely while you plan the visit.'],
    nearby: ['Lake Elsinore', 'Murrieta'],
  },
};

const approved = serviceAreaGroups.flatMap((group) =>
  group.areas.map((area) => ({
    ...area,
    region: group.id === 'riverside' ? 'Riverside County' : 'Los Angeles County',
    slug: findLocation(area.name)?.slug ?? area.name.toLowerCase().replaceAll(' ', '-'),
  })),
);

export const areaLandingPath = (name: string) => {
  const match = approved.find((area) => area.name === name);
  return match ? `/locations/${match.slug}/` : undefined;
};

export const newAreaLandings = approved.flatMap((area) => {
  if (findLocation(area.name)) return [];
  const content = editorial[area.name];
  if (!content) throw Error(`Missing landing content: ${area.name}`);
  return [{ ...area, ...content }];
});

export type AreaLanding = (typeof newAreaLandings)[number];
