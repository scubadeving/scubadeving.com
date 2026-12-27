// The /discord pages only redirect, and the tester welcome page is shared by invite, so neither is listed.
export const isSitemapPage = (page: string): boolean =>
  !page.endsWith("/discord/") && !page.endsWith("/looplogic/welcome/");
