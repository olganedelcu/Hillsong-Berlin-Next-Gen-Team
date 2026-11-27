export type Language = 'en' | 'de';
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');
export const groups = [
  { slug: 'cubby-house', photo: {src:asset('/photos/toddlers-play.jpg'),en:'Leaders playing with building blocks alongside toddlers',de:'Mitarbeitende spielen mit Kleinkindern und Bausteinen',pos:'center 40%'}, name: 'Cubby House', min: 1, max: 3, tone: 'cubby', icon: 'house', en: 'Little steps. Big discoveries.', de: 'Kleine Schritte. Große Entdeckungen.', about_en: 'A gentle, happy space for our littlest ones to play, discover and experience God’s love with caring leaders.', about_de: 'Ein liebevoller Ort, an dem unsere Kleinsten spielen, entdecken und mit fürsorglichen Mitarbeitenden Gottes Liebe erleben.' },
  { slug: 'fun-house', photo: {src:asset('/photos/songs-and-dance.jpg'),en:'Children dancing during worship time',de:'Kinder tanzen während der Lobpreiszeit',pos:'center 35%'}, name: 'Fun House', min: 3, max: 7, tone: 'fun', icon: 'sprout', en: 'Big wonder. Bigger adventures.', de: 'Großes Staunen. Große Abenteuer.', about_en: 'Stories, songs, creative play and new friendships bring the Bible to life for curious little adventurers.', about_de: 'Geschichten, Lieder, kreatives Spielen und neue Freundschaften machen die Bibel für kleine Entdecker lebendig.' },
  { slug: 'voltage', photo: {src:asset('/photos/foosball.jpg'),en:'Kids playing foosball together',de:'Kinder spielen gemeinsam Tischfußball',pos:'center 45%'}, name: 'Voltage', min: 7, max: 13, tone: 'voltage', icon: 'bolt', en: 'Growing faith. Real friendships.', de: 'Glaube wächst. Freundschaften auch.', about_en: 'A place to ask big questions, build real friendships and discover how faith connects with everyday life.', about_de: 'Ein Ort für große Fragen, echte Freundschaften und die Entdeckung, wie Glaube mit dem Alltag zusammenhängt.' },
  { slug: 'fuel', photo: {src:asset('/photos/teens.jpg'),en:'Teenagers and leaders smiling together',de:'Jugendliche und Mitarbeitende lachen gemeinsam',pos:'center 30%'}, name: 'Fuel', min: 13, max: null, tone: 'fuel', icon: 'flame', en: 'Find your people. Live your purpose.', de: 'Finde deine Leute. Lebe deine Berufung.', about_en: 'A welcoming community where teenagers belong, explore faith together and grow into who God created them to be.', about_de: 'Eine offene Gemeinschaft, in der Jugendliche dazugehören, gemeinsam Glauben entdecken und wachsen können.' },
] as const;
export const advent = [
  { date: '2026-11-29', en: 'Hope', de: 'Hoffnung' },
  { date: '2026-12-06', en: 'Peace', de: 'Frieden' },
  { date: '2026-12-13', en: 'Joy', de: 'Freude' },
  { date: '2026-12-20', en: 'Love', de: 'Liebe' },
] as const;
export function defaultAdventDate(sunday: string) { return (advent.find(a => a.date >= sunday) ?? advent[3]).date; }
export type Group = (typeof groups)[number];
export function ageLabel(group: Group, lang: Language) { return group.max === null ? (lang === 'en' ? 'Ages 13+' : 'Ab 13 Jahren') : (lang === 'en' ? `Ages ${group.min}–${group.max}` : `${group.min}–${group.max} Jahre`); }
export function berlinDate(now = new Date()) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now); }
export function upcomingSunday(today: string) { const date = new Date(`${today}T12:00:00Z`); date.setUTCDate(date.getUTCDate() + (7 - date.getUTCDay()) % 7); return date.toISOString().slice(0,10); }
export function formatDate(date: string, lang: Language, short = false) { return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'de-DE', { weekday: short ? undefined : 'long', day: 'numeric', month: short ? 'short' : 'long', timeZone: 'Europe/Berlin' }).format(new Date(`${date}T12:00:00Z`)); }
export function isTeamRoles(roles: string[]) { return roles.some(role => role === 'admin' || role === 'editor'); }
export function isVisibleLesson(published: boolean, roles: string[]) { return published || isTeamRoles(roles); }
export function pageHead(title: string, description: string) { const full = title.startsWith('Hillsong Berlin') ? title : `${title} | Hillsong Berlin Next Generation Team`; return { meta: [{ title: full },{name:'description',content:description},{property:'og:title',content:full},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] }; }
