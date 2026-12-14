/** Privacy-reviewed crops of the client's Named photographs. Descriptions identify
 * visible hardware, never a job, address, customer or completion claim. */
export type ServiceMedia = { key: string; title: string; alt: string; caption: string };

export const media = {
  entry: { key:'brass-entry-handle', title:'Entry door hardware', alt:'Brass handle on a white paneled entry door', caption:'Tell Daniel which door you need help with and whether its lock or handle still moves.' },
  apartment: { key:'brass-lever-thumbturn', title:'Lever and thumbturn', alt:'Brass lever and thumbturn on the inside of a paneled door', caption:'For an apartment or shared building, tell Daniel if a manager needs to approve access or changes.' },
  rekey: { key:'lever-and-deadbolt', title:'Existing lever and deadbolt', alt:'Silver door lever and round deadbolt on a light painted door', caption:'A working lock may be a candidate for rekeying. Tell Daniel how many locks you need checked.' },
  latch: { key:'door-latch-and-strike', title:'Latch and strike plate', alt:'Latch and strike plate on the edges of a metal door and frame', caption:'Tell Daniel if the lock works when the door is open but sticks when you close it.' },
  worn: { key:'worn-deadbolt-knob', title:'Worn door hardware', alt:'Scuffed door edge beside a worn brass knob', caption:'Mention any looseness or damage so Daniel can discuss repair or replacement.' },
  commercial: { key:'glass-door-push-bar', title:'Glass door with a push bar', alt:'Horizontal push bar across a metal-framed glass door', caption:'Describe the entrance and tell Daniel whether the business is open or customers use that door.' },
  commercialLever: { key:'woodgrain-silver-lever', title:'Keyed door lever', alt:'Silver keyed lever on a woodgrain door', caption:'If several doors are involved, tell Daniel which one is affected and who can approve the work.' },
  interior: { key:'paneled-brass-thumbturn', title:'Interior thumbturn', alt:'Brass knob and thumbturn on the inside of a paneled door', caption:'Tell Daniel if the problem occurs from inside, outside or both.' },
  smart: { key:'wooden-double-door-deadbolt', title:'Electronic deadbolt', alt:'Electronic deadbolt mounted on a wooden double door', caption:'Mention the lock’s model and whether it responds before scheduling a visit.' },
  electronic: { key:'interior-electronic-deadbolt', title:'Electronic lock from inside', alt:'Black and brass interior housing of an electronic deadbolt', caption:'A photo of the inside of the lock can help describe the hardware during a planned request.' },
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
    case '': return [media.electronic, media.worn, media.commercialLever];
    case '/all-services': return [media.entry, media.commercial, media.latch];
    case '/residential': return [media.rekey, media.interior, media.smart];
    case '/commercial': return [media.commercial, media.commercialLever, media.latch];
    case '/service-areas': return [media.apartment, media.worn, media.electronic];
    default: return [];
  }
};
