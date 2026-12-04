// Use the public deployment while custom-domain HTTPS is being issued.
const waxballOrigin="https://waxball-letpang.sociablepigeon128.chatgpt.site";
export function waxballSitePath(locale:"ko"|"en"|"ja",path=""){return `${waxballOrigin}${locale==="ko"?"":`/${locale}`}${path}`;}
