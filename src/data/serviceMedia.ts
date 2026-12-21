/** Privacy-reviewed crops of the client's Named photographs. Descriptions identify
 * visible hardware, never a job, address, customer or completion claim. */
export type ServiceMedia = { key: string; title: string; alt: string; caption: string; editorialHeight?: number };

export const vehicleEditorial: readonly ServiceMedia[] = [
  {key:'daniel-hollywood-parked-wagon',editorialHeight:630,title:'Safely parked passenger vehicle',alt:'Illustration of an olive-gray station wagon parked by a stucco bungalow',caption:'Call with your exact location and the vehicle’s year, make and model.'},
  {key:'daniel-hollywood-passenger-door',editorialHeight:630,title:'Closed passenger door',alt:'Illustration of a closed passenger-side door on a parked olive-gray vehicle',caption:'Daniel helps when keys are locked inside. No key, fob, programming or ignition work.'},
];

export const media = {
  entry: { key:'brass-entry-handle', title:'Entry door hardware', alt:'Brass handle on a white paneled entry door', caption:'Tell Daniel which door you need help with and whether its lock or handle still moves.' },
  apartment: { key:'brass-lever-thumbturn', title:'Lever and thumbturn', alt:'Brass lever and thumbturn on the inside of a paneled door', caption:'For an apartment or shared building, tell Daniel if a manager needs to approve access or changes.' },
  rekey: { key:'daniel-hollywood-craftsman-rekey', editorialHeight:840, title:'Existing lock and deadbolt', alt:'Brass lock and deadbolt on an olive craftsman entry', caption:'A working lock may be a candidate for rekeying. Tell Daniel how many locks you need checked.' },
  latch: { key:'door-latch-and-strike', title:'Latch and strike plate', alt:'Latch and strike plate on the edges of a metal door and frame', caption:'Tell Daniel if the lock works when the door is open but sticks when you close it.' },
  worn: { key:'worn-deadbolt-knob', title:'Worn door hardware', alt:'Scuffed door edge beside a worn brass knob', caption:'Mention any looseness or damage so Daniel can discuss repair or replacement.' },
  commercial: { key:'daniel-hollywood-bronze-storefront', editorialHeight:840, title:'Glass door with a push bar', alt:'Bronze horizontal exit bar on an arched glass storefront door', caption:'Describe the entrance and tell Daniel whether the business is open or customers use that door.' },
  commercialLever: { key:'daniel-hollywood-olive-office-lever', editorialHeight:840, title:'Keyed door lever', alt:'Brass lever on a muted olive office door', caption:'If several doors are involved, tell Daniel which one is affected and who can approve the work.' },
  interior: { key:'daniel-hollywood-maple-thumbturn', editorialHeight:840, title:'Interior thumbturn', alt:'Brass knob and thumbturn on the inside of a maple door', caption:'Tell Daniel if the problem occurs from inside, outside or both.' },
  smart: { key:'daniel-hollywood-electronic-entry', editorialHeight:840, title:'Electronic deadbolt', alt:'Electronic deadbolt and brass lever on a taupe entry door', caption:'Mention the lock’s model and whether it responds before scheduling a visit.' },
  electronic: { key:'interior-electronic-deadbolt', title:'Electronic lock from inside', alt:'Black and brass interior housing of an electronic deadbolt', caption:'A photo of the inside of the lock can help describe the hardware during a planned request.' },
  cylinder: { key:'shared-commercial-lock-cylinder', title:'Commercial lock cylinder', alt:'Round keyed cylinder on a brushed-metal commercial door', caption:'Tell Daniel which doors need new keys and whether the existing cylinders still work.' },
  removedCylinder: { key:'shared-removed-lock-cylinder', title:'Lock cylinder housing', alt:'Close-up of an empty cylinder housing in silver door hardware', caption:'Tell Daniel if the cylinder is loose, damaged, or already removed.' },
  wornCylinder: { key:'shared-worn-entry-cylinder', title:'Worn keyway', alt:'Worn keyed cylinder on the inside edge of a metal-framed doorway', caption:'If part of the key is still visible, mention it when you call.' },
} satisfies Record<string, ServiceMedia>;

const servicePhotos: Record<string, ServiceMedia> = {
  'home-lockout': media.entry, 'house-lockout': media.entry,
  'apartment-lockout': media.apartment, 'landlord-rekeying': media.apartment,
  'residential-rekeying': media.rekey, 'new-home-rekeying': media.rekey,
  'lock-repair': media.latch, 'deadbolt-repair': media.latch,
  'lock-replacement': media.worn, 'deadbolt-installation': media.interior,
  'broken-key-extraction': media.worn,
  'commercial-lock-service': media.commercial, 'commercial-lockout': media.commercial,
  'commercial-rekeying': media.commercialLever, 'storefront-lock-repair': media.commercial,
  'office-lock-repair': media.commercialLever,
};

export const photoForService = (value = ''): ServiceMedia | undefined => {
  const slug = value.replace(/\/+$/, '').split('/').at(-1) || '';
  return servicePhotos[slug];
};

export const mediaForGallery = (path: string): ServiceMedia[] => {
  switch(path.replace(/\/$/, '')) {
    case '': return [media.electronic, media.worn, media.cylinder];
    case '/all-services': return [media.entry, media.cylinder, media.latch];
    case '/residential': return [media.entry, media.apartment, media.electronic];
    case '/commercial': return [media.cylinder, media.removedCylinder, media.latch];
    case '/service-areas': return [media.apartment, media.worn, media.electronic];
    default: return [];
  }
};
