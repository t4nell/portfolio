export type Lang = 'en' | 'de';

export interface Translations {
  header: {
    homeAria: string;
    langAria: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    frontend: string;
    developer: string;
    scrollDown: string;
    scrollDownSub: string;
  };
  about: {
    title: string;
    text: string;
    basedIn: string;
    openToWork: string;
    letsTalk: string;
  };
  skills: {
    title: string;
    contactBefore: string;
    contactLink: string;
    contactAfter: string;
  };
  portfolio: {
    title: string;
    description: string;
    openAria: string;
    previewAlt: string;
    github: string;
  };
  references: {
    title: string;
    description: string;
  };
  sayHi: {
    title: string;
    question: string;
    message: string;
    placeholderName: string;
    placeholderEmail: string;
    placeholderMessage: string;
    privacyBefore: string;
    privacyLink: string;
    privacyAfter: string;
    sendDesktop: string;
    sendMobile: string;
    errorName: string;
    errorEmail: string;
    errorMessage: string;
    errorPrivacy: string;
    successSend: string;
    errorSend: string;
  };
  menu: {
    about: string;
    skills: string;
    portfolio: string;
    sayHi: string;
  };
  footer: {
    legal: string;
    backToTop: string;
  };
  legal: {
    title: string;
    backAria: string;
    imprint: string;
    germany: string;
    exploring: string;
    email: string;
    acceptanceTitle: string;
    acceptanceTextBefore: string;
    acceptanceTextAfter: string;
    scopeTitle: string;
    scopeP1Before: string;
    scopeP1Mid: string;
    scopeP1After: string;
    scopeP2Before: string;
    scopeP2After: string;
    proprietaryTitle: string;
    proprietaryBefore: string;
    proprietaryMid: string;
    proprietaryAfter: string;
    useTitle: string;
    useBefore: string;
    useAfter: string;
    disclaimerTitle: string;
    disclaimerBefore: string;
    disclaimerMid: string;
    disclaimerAfter: string;
    indemnifyTitle: string;
    indemnifyBefore: string;
    indemnifyMid: string;
    indemnifyAfter: string;
    contact: string;
    date: string;
  };
  privacy: {
    title: string;
    backAria: string;
    controllerTitle: string;
    controllerIntro: string;
    germany: string;
    emailLabel: string;
    hostingTitle: string;
    hostingP1Before: string;
    hostingP1After: string;
    hostingP2: string;
    contactTitle: string;
    contactP1: string;
    contactP2Before: string;
    contactP2After: string;
    contactP3: string;
    contactP4: string;
    cookiesTitle: string;
    cookiesText: string;
    sslTitle: string;
    sslText: string;
    rightsTitle: string;
    rightsIntro: string;
    rights: string[];
    rightsContactBefore: string;
    changesTitle: string;
    changesText: string;
    date: string;
  };
}
