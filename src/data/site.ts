export const site={name:"Daniel's Lock & Key Service",domain:'https://danielslockkey.com',preview:'https://daniels.webxni.com',phone:'(310) 600-2849',phoneHref:'+13106002849',market:'Hollywood',license:'CA BSIS Locksmith Company License LCO8506',email:'',socials:[{label:'Facebook',url:'https://www.facebook.com/DanielsLockandKeyService'},{label:'Instagram',url:'https://www.instagram.com/danielslock_keyservice/'},{label:'YouTube',url:'https://www.youtube.com/@DanielsLockKeys'},{label:'Pinterest',url:'https://www.pinterest.com/danielslocknkeys/'},{label:'X',url:'https://x.com/danielslockkeys'}]} as const;

export const services=[
 {slug:'home-lockout',type:'Locked out now?',title:'Home Lockout Help',short:'Call Daniel if your house, apartment or condo door locked behind you or your key stopped working.',detail:'Call with your address and have ID and something that shows you live there, own the property or have permission to enter.'},
 {slug:'residential-rekeying',type:'New keys for the same lock',title:'Residential Rekeying',short:'Make old keys stop working after a move, a change of tenants or a lost key, without replacing a lock that still works.',detail:'Daniel checks the lock first and explains if it can take a new key or if the hardware needs attention.'},
 {slug:'lock-repair',type:'Sticking or loose lock',title:'Lock & Door Hardware Repair',short:'Get help with a sticking key, a loose lock or a door that only locks when you push it shut.',detail:'Daniel checks the lock and how the door closes before recommending repair or replacement.'},
 {slug:'landlord-rekeying',type:'Between tenants',title:'Landlord & Turnover Rekeying',short:'Plan new keys for one rental unit or several between tenants.',detail:'Have your unit and door list, any working keys, and the contact who can approve the work.'},
 {slug:'commercial-lock-service',type:'Offices and storefronts',title:'Small-Business Lock Service',short:'Call about an office or storefront lockout, or request a visit to rekey or repair the lock.',detail:'Tell Daniel which door is involved and who is allowed to approve the work. He can check whether he works on that type of lock.'},
 {slug:'car-lockout',type:'Keys locked inside?',title:'Passenger-Vehicle Lockout',short:'Call Daniel if your keys are locked inside your car. He helps with passenger-vehicle lockouts.',detail:'Car lockout help only. Daniel does not make car keys, program fobs or work on ignitions.'}
] as const;

export function canonicalServicePath(slug: (typeof services)[number]['slug']) {
  switch (slug) {
    case 'home-lockout': return '/house-lockout/';
    case 'commercial-lock-service': return '/commercial-lockout/';
    default: return `/${slug}/`;
  }
}

export const faqs=[
 ['Will Daniel be the person I speak with?','Yes. Daniel owns and runs the business. Call him directly for availability.'],
 ['What should I have ready for a lockout?','Have photo ID and something that shows you live there, own it or have permission to enter. If it is locked inside, tell Daniel when you call.'],
 ['Can you rekey my existing locks?','Often, if the lock is in good shape and can be rekeyed. Daniel checks it before recommending repair or replacement.'],
 ['Do you make or program car keys?','No. Daniel only helps when keys are locked inside a passenger vehicle.'],
 ['Which areas do you serve?','Daniel serves selected communities in Los Angeles and Riverside counties. Check the Service Areas page, then call with your address.']
] as const;
