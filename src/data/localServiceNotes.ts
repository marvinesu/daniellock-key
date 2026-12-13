const serviceLinks = {
  '/house-lockout/': 'House lockout help',
  '/apartment-lockout/': 'Apartment lockout help',
  '/residential-rekeying/': 'Residential lock rekeying',
  '/new-home-rekeying/': 'Move-in rekeying',
  '/lock-repair/': 'Residential lock repair',
  '/lock-replacement/': 'Lock replacement',
  '/deadbolt-repair/': 'Deadbolt repair',
  '/deadbolt-installation/': 'Deadbolt installation',
  '/commercial-lockout/': 'Commercial lockout help',
  '/commercial-rekeying/': 'Commercial rekeying',
  '/storefront-lock-repair/': 'Storefront lock repair',
  '/office-lock-repair/': 'Office lock repair',
  '/landlord-rekeying/': 'Property turnover rekeying',
  '/car-lockout/': 'Passenger-vehicle lockout',
} as const;

type ServiceHref = keyof typeof serviceLinks;
interface LocalServiceNote {
  focus: string;
  note: string;
  links: readonly ServiceHref[];
}

export const localServiceNotes = {
  'Los Angeles County': {
    focus: 'Mobile locksmith coverage by address',
    note: 'For mobile locksmith service in Los Angeles County, give Daniel the city or neighborhood, ZIP code, and type of opening. A home lockout, an office that cannot close, and keys locked in a passenger vehicle need different visit details.',
    links: ['/house-lockout/', '/commercial-lockout/', '/car-lockout/'],
  },
  Altadena: {
    focus: 'House lockouts and move-in rekeying',
    note: 'For a house lockout in Altadena, say if you are outside now or planning an appointment after a move. If you can get in and want old keys to stop working, list the exterior doors you want rekeyed instead.',
    links: ['/house-lockout/', '/new-home-rekeying/'],
  },
  'East Pasadena': {
    focus: 'Apartment lockouts and rental turnovers',
    note: 'For apartment lockout or turnover rekeying in East Pasadena 91107, share the unit number and whether the issue is at the unit door or a shared building entrance. Let Daniel know if the building manager must join the visit.',
    links: ['/apartment-lockout/', '/landlord-rekeying/'],
  },
  Glendale: {
    focus: 'Office lock repair and commercial rekeying',
    note: 'For office lock repair in Glendale, say whether the door still closes and whether staff can use another authorized entrance. If the trouble is old keys rather than the lock itself, ask about commercial rekeying.',
    links: ['/office-lock-repair/', '/commercial-rekeying/'],
  },
  Hollywood: {
    focus: 'Apartment lockouts and storefront lock repair',
    note: 'For a Hollywood apartment lockout, tell Daniel which door is affected and whether the unit has a separate building entrance. For a storefront lock repair, say whether the business can still secure the door at closing.',
    links: ['/apartment-lockout/', '/storefront-lock-repair/'],
  },
  'North Hollywood': {
    focus: 'Residential rekeying and deadbolt repair',
    note: 'When arranging residential rekeying in North Hollywood, count the doors that should use the same key and mention any that need to stay separate. Tell Daniel which deadbolt is already sticking so he can discuss it as a separate repair.',
    links: ['/residential-rekeying/', '/deadbolt-repair/'],
  },
  Pasadena: {
    focus: 'House lockouts and residential lock repair',
    note: 'For a house lockout in Pasadena, explain whether your door shut behind you, your key no longer works, or the lock is damaged. That tells Daniel whether you need entry now or can schedule a residential lock repair.',
    links: ['/house-lockout/', '/lock-repair/'],
  },
  'Sherman Oaks': {
    focus: 'Lock replacement and deadbolt installation',
    note: 'For a scheduled lock replacement in Sherman Oaks, say if you are replacing damaged hardware or adding a deadbolt to a different door. Photos of both sides of the existing lock can help Daniel discuss compatibility before the visit.',
    links: ['/lock-replacement/', '/deadbolt-installation/'],
  },
  'South Pasadena': {
    focus: 'Move-in rekeying and apartment entry',
    note: 'For move-in rekeying in South Pasadena 91030, separate the locks that belong to your unit from shared building locks. If you are locked out now, tell Daniel whether the building manager has a spare or needs to meet you there.',
    links: ['/new-home-rekeying/', '/apartment-lockout/'],
  },
  'Studio City': {
    focus: 'Car lockout help and door lock repair',
    note: 'For a car lockout in Studio City, give the vehicle location and parking level if you are in a garage, plus the year, make, and model. If the affected lock is on your property rather than your vehicle, describe the door and whether it still closes.',
    links: ['/car-lockout/', '/lock-repair/'],
  },
  'West Hollywood': {
    focus: 'Storefront lockouts and lock repair',
    note: 'For a storefront lockout in West Hollywood, mention which entrance is affected and when staff need to open or close. If the door is still usable, ask about a scheduled storefront lock repair rather than an emergency visit.',
    links: ['/commercial-lockout/', '/storefront-lock-repair/'],
  },
  'French Valley': {
    focus: 'Residential rekeying after a move',
    note: 'For a rekeying appointment in French Valley, list your front, side, and garage-to-house doors separately. Tell Daniel whether a prior owner or contractor still holds keys and which doors you want on a new key.',
    links: ['/new-home-rekeying/', '/residential-rekeying/'],
  },
  'Lake Elsinore': {
    focus: 'Passenger-vehicle lockout help',
    note: 'If your keys are locked inside a passenger vehicle in Lake Elsinore, share the exact parking lot or nearby cross street and the car’s year, make, and model. Use a safe place to wait and call first to confirm coverage for that address.',
    links: ['/car-lockout/'],
  },
  Menifee: {
    focus: 'Deadbolt repair or lock replacement',
    note: 'For deadbolt repair in Menifee, tell Daniel whether the lock works with the door open but sticks when it is closed. Share the symptoms before deciding whether to schedule a repair or replace the hardware.',
    links: ['/deadbolt-repair/', '/lock-replacement/'],
  },
  'Moreno Valley': {
    focus: 'Office lockouts and commercial rekeying',
    note: 'For an office lockout in Moreno Valley, identify the suite, the business contact on site, and any building access hours. If this is a staff handover rather than a lockout, ask what locks can be rekeyed together.',
    links: ['/commercial-lockout/', '/commercial-rekeying/'],
  },
  Murrieta: {
    focus: 'Residential rekeying and deadbolt service',
    note: 'For a Murrieta rekeying request, tell Daniel whether you still have a working key for each deadbolt and whether the doors use different hardware. This separates a key-control request from any deadbolt that already needs repair.',
    links: ['/residential-rekeying/', '/deadbolt-repair/'],
  },
  Perris: {
    focus: 'House and small-business lockouts',
    note: 'For a lockout in Perris, say if it is a home, shop, or office and which door you need to use. Include the suite or entry name and tell Daniel who can meet him there so he can review the request before dispatch.',
    links: ['/house-lockout/', '/commercial-lockout/'],
  },
  Riverside: {
    focus: 'Office and storefront lock repair',
    note: 'For a door that will not lock at a Riverside office or storefront, give Daniel the street address and ZIP code and say if the key will not turn or the latch will not hold. Confirm coverage for your specific address rather than assuming it from the county name.',
    links: ['/office-lock-repair/', '/storefront-lock-repair/'],
  },
  Temecula: {
    focus: 'Passenger-vehicle and commercial lockouts',
    note: 'For a Temecula passenger-vehicle lockout, name the business or lot where the vehicle is parked. For a business lockout at the same property, give the suite and affected door instead so Daniel can confirm the right request.',
    links: ['/car-lockout/', '/commercial-lockout/'],
  },
  Wildomar: {
    focus: 'Lock replacement and deadbolt repair',
    note: 'For a worn lock in Wildomar, tell Daniel whether the door can still be secured and which locks you want to keep on the same key. Discuss deadbolt repair or replacement before anyone selects hardware.',
    links: ['/lock-replacement/', '/deadbolt-repair/'],
  },
  'Los Feliz': {
    focus: 'Apartment lockouts and lock repair',
    note: 'For an apartment lockout or lock repair in Los Feliz, distinguish the unit door from the gate or lobby entrance. If the key works on one but not the other, that detail helps Daniel identify which opening needs attention.',
    links: ['/apartment-lockout/', '/lock-repair/'],
  },
  'Silver Lake': {
    focus: 'Deadbolt repair and residential rekeying',
    note: 'For a deadbolt that sticks in Silver Lake, say if the problem happens every time or only with the door shut. If you also moved in recently, list the other exterior locks separately for a possible rekey.',
    links: ['/deadbolt-repair/', '/residential-rekeying/'],
  },
  Fairfax: {
    focus: 'Commercial rekeying and lock repair',
    note: 'For a commercial rekey in Fairfax, identify the entrances affected by a staff or tenant handover, including any that must keep a working key. Set aside any door that does not latch as a separate repair.',
    links: ['/commercial-rekeying/', '/storefront-lock-repair/'],
  },
  'Mid-City': {
    focus: 'Rental turnover rekeying and lock replacement',
    note: 'When coordinating a rental turnover in Mid-City, prepare a short list by unit and mark any damaged lock that may need replacement instead of a rekey. Tell Daniel when the property can be accessed for scheduled work.',
    links: ['/landlord-rekeying/', '/lock-replacement/'],
  },
  'Downtown Los Angeles': {
    focus: 'Office and apartment lockouts',
    note: 'For an office or apartment lockout in Downtown Los Angeles, include the floor, suite or unit, and building check-in instructions. Say if the affected door is inside the building so the dispatcher does not confuse it with a lobby entrance.',
    links: ['/commercial-lockout/', '/apartment-lockout/'],
  },
  'Beverly Grove': {
    focus: 'Residential lock repair and deadbolt installation',
    note: 'For a home lock repair in Beverly Grove, say whether you are fixing an existing lock or adding a deadbolt. Let Daniel know if a managed building controls the exterior hardware before scheduling any change.',
    links: ['/lock-repair/', '/deadbolt-installation/'],
  },
  'Echo Park': {
    focus: 'Move-in rekeying and landlord turnovers',
    note: 'For a move-in rekey or rental turnover in Echo Park, list which outside doors belong to your unit and whether each uses the same key today. Tell Daniel who will meet him and where keys should be handed off after approved work.',
    links: ['/new-home-rekeying/', '/landlord-rekeying/'],
  },
} satisfies Record<string, LocalServiceNote>;

export function getLocalServiceNote(name: string): LocalServiceNote | undefined {
  return Object.hasOwn(localServiceNotes, name)
    ? localServiceNotes[name as keyof typeof localServiceNotes]
    : undefined;
}

export const getLocalServiceLabel = (href: ServiceHref) => serviceLinks[href];
