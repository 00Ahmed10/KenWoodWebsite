import rawBusiness from './business.json';

type Business = {
  workingName: string;
  publicName: string;
  nameVerified: boolean;
  city: string;
  region: string;
  countryCode: string;
  address: string;
  addressVerified: boolean;
  phone: { display: string; e164: string; verified: boolean };
  whatsapp: { digits: string; verified: boolean };
  mapsUrl: string;
  mapVerified: boolean;
  hours: { day: string; opens: string; closes: string }[];
  hoursVerified: boolean;
  businessApproval: boolean;
  brandAuthorizationConfirmed: boolean;
  serviceAreas: string[];
  serviceAreasVerified: boolean;
};

/** Data is not approved yet; edit the JSON and turn flags on only after owner confirmation. */
export const business = rawBusiness as Business;
export const displayedName = business.nameVerified ? business.workingName : business.publicName;
export const canCall = business.phone.verified && Boolean(business.phone.e164);
export const canWhatsApp = business.whatsapp.verified && Boolean(business.whatsapp.digits);
export const callHref = canCall ? `tel:${business.phone.e164}` : '/contact/';
export const whatsappHref = canWhatsApp
  ? `https://wa.me/${business.whatsapp.digits}?text=${encodeURIComponent('السلام عليكم، أريد الاستفسار عن صيانة جهاز.')}`
  : '/contact/';
