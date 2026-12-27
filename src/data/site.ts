export const discordUrl = "https://discord.gg/es66xB8sGu"; // #introductions: the footer and /discord
export const looplogicDiscordUrl = "https://discord.gg/wBY8jpnjUK"; // #looplogic-feedback
export const hydrovaultDiscordUrl = "https://discord.gg/z77975UVVf"; // #hydrovault-feedback
// The three LoopLogic tester forms; the app's About > Feedback section opens the same ones.
export const looplogicBugFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdrEovdCSQH5nP9oEE_cYm5q5_Fd3nKft6w2NZ6K-aNnFgYxA/viewform";
export const looplogicFeatureFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLScUReeCbo88RhbMsaqPxitPvd-0ShPTc_Q3gfku1ioZPb5L-Q/viewform";
export const looplogicExitFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSddR-Pz3krPDwUzkHzdjadEZ92LWkUKqq-uJ9SnmDshOshjHA/viewform";
export const githubOrgUrl = "https://github.com/scubadeving";

export const helloEmail = "hello@scubadeving.com";
export const betaEmail = "beta@scubadeving.com";
export const supportEmail = "support@scubadeving.com";
export const pressEmail = "press@scubadeving.com";

/** A mailto link to the beta mailbox with the subject, and optionally a body, filled in. */
export const betaMailto = (subject: string, body?: string): string =>
  `mailto:${betaEmail}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
