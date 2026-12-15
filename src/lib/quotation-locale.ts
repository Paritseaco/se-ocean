import {localizedPath as pathFor,languageFromPath} from "./locale-paths";
export const localizedPath=(path:string,lang:"th"|"en")=>pathFor(lang,path);
export const getAstroLocale=(astro:{url:URL})=>languageFromPath(astro.url.pathname);
