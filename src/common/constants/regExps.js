export const RegExps = {
  DOMAIN: /^((?!-))(xn--)?[a-z0-9][a-z0-9-_]{0,61}[a-z0-9]{0,1}\.(xn--)?([a-z0-9\-]{1,61}|[a-z0-9-]{1,30}\.[a-z]{2,})$/,
  LINK_FORMAT: /^https?:\/\/(.+)/,
  LINKEDIN_COMPANY_PART: /(^\/company\/[\w\-]+)\/?.*/,
  LINKEDIN_PEOPLE: /^\/in\/.+/,
};
