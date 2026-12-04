// Canonical home of the toy discovery site.
const waxballOrigin="https://waxball.letpang.com";
export function waxballSitePath(locale:"ko"|"en"|"ja",path=""){return `${waxballOrigin}${locale==="ko"?"":`/${locale}`}${path}`;}
