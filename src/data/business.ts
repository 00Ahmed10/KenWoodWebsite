import rawBusiness from './business.json';
type HoursItem = { day: string; opens: string; closes: string };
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
  hours: HoursItem[];
  hoursVerified: boolean;
  businessApproval: boolean;
  brandAuthorizationConfirmed: boolean;
  serviceAreas: string[];
  serviceAreasVerified: boolean;
};
export const business = rawBusiness as Business;
export const displayedName = business.nameVerified ? business.workingName : business.publicName;
export const canCall = business.phone.verified && Boolean(business.phone.e164);
export const canWhatsApp = business.whatsapp.verified && /^\d{8,15}$/.test(business.whatsapp.digits);
export const callHref = canCall ? `tel:${business.phone.e164}` : '/contact/';

export function whatsappLink(message: string): string {
  return canWhatsApp
    ? `https://wa.me/${business.whatsapp.digits}?text=${encodeURIComponent(message)}`
    : '/contact/';
}
export const whatsappHref = whatsappLink('السلام عليكم، أريد الاستفسار عن خدمات الصيانة في تبوك.');
export function serviceWhatsAppMessage(serviceTitle: string, symptom?: string): string {
  const title = serviceTitle.trim();
  const problem = symptom?.trim();
  const intro = problem
    ? `السلام عليكم، أريد الاستفسار عن ${title}، عندي مشكلة: ${problem}.`
    : `السلام عليكم، أريد الاستفسار عن ${title} في تبوك.`;
  return `${intro}\nنوع الجهاز والماركة: ...\nالموديل: ...\nهل يمكن فحص الجهاز؟`;
}
export function serviceWhatsAppHref(serviceTitle: string, symptom?: string): string {
  return whatsappLink(serviceWhatsAppMessage(serviceTitle, symptom));
}

const arabicDayNames: [string, string][] = [
  ['Saturday', 'السبت'], ['Sunday', 'الأحد'], ['Monday', 'الاثنين'],
  ['Tuesday', 'الثلاثاء'], ['Wednesday', 'الأربعاء'], ['Thursday', 'الخميس'],
  ['Friday', 'الجمعة'],
];
function displayTime(time: string): string {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'ص' : 'م'}`;
}
export const weeklyHours = arabicDayNames.map(([day, label]) => ({
  day,
  label,
  periods: business.hours
    .filter((slot) => slot.day === day)
    .map((slot) => `${displayTime(slot.opens)} – ${displayTime(slot.closes)}`),
}));

/** Always derive the public opening-hours sentence from the same business data as Schema.org. */
export const hoursSummary = (() => {
  const open = weeklyHours.filter((day) => day.periods.length);
  const closed = weeklyHours.filter((day) => !day.periods.length);
  if (open.length === 6 && closed.length === 1 && closed[0].day === 'Friday' &&
      open.every((day) => day.periods.join('|') === open[0].periods.join('|'))) {
    return `من السبت إلى الخميس: ${open[0].periods.join('، ')}. الجمعة مغلق.`;
  }
  return weeklyHours.map((day) => `${day.label}: ${day.periods.join('، ') || 'مغلق'}`).join('؛ ');
})();
