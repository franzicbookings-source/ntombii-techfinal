// The festive season switches itself on and off by date, so nothing has to be remembered or removed in January.
// 1–26 December: Christmas. 27 December–6 January: new year. Any other day: off.
// Preview any time with ?festive=christmas, ?festive=new-year or ?festive=off on any page.
export type FestiveMode = "christmas" | "new-year";

export function festiveModeFor(date: Date): FestiveMode | null {
  const month = date.getMonth(), day = date.getDate();
  if (month === 11 && day <= 26) return "christmas";
  if ((month === 11 && day >= 27) || (month === 0 && day <= 6)) return "new-year";
  return null;
}

// Visitor choices, kept in this browser only.
export const festiveStorage = { snow: "ntombii-snow", banner: "ntombii-festive-banner" } as const;
// Dark areas that get falling snow: the page header, the homepage hero and the inner-page hero bands.
export const snowRegions = ".inner-header, .hero-shell, .inner-hero-band, .detail-hero";
export const festivePortrait = "/images/festive/sabelo-intro-poster-hat.webp";

// Runs in <head> before the page paints: marks <html> with data-festive (CSS shows the festive touches from that),
// restores the visitor's snow and banner choices, and swaps the favicon for the one wearing a Santa hat.
export const festiveBootScript = `(function(){try{
var modeFor=${festiveModeFor.toString()};
var q=new URLSearchParams(location.search).get("festive");
var mode=q==="off"?null:(q==="christmas"||q==="new-year")?q:modeFor(new Date());
if(!mode)return;
var root=document.documentElement;root.dataset.festive=mode;
try{if(localStorage.getItem("${festiveStorage.snow}")==="off")root.dataset.snow="off";
if(localStorage.getItem("${festiveStorage.banner}")===String(new Date().getFullYear())+mode)root.dataset.festiveBanner="hidden";}catch(e){}
document.querySelectorAll('link[rel="icon"][type="image/svg+xml"]').forEach(function(l){l.href="/brand/festive/favicon.svg"});
}catch(e){}})();`;

export function currentFestiveMode(): FestiveMode | null {
  if (typeof document === "undefined") return null;
  const mode = document.documentElement.dataset.festive;
  return mode === "christmas" || mode === "new-year" ? mode : null;
}
