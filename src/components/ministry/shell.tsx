import {Link,useRouter,useNavigate} from '@tanstack/react-router';
import {useQueryClient} from '@tanstack/react-query';
import {useState,useEffect} from 'react';
import {LockKeyhole,LogOut} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {supabase} from '@/integrations/supabase/client';
import {useLanguage} from './language';
import {asset} from '@/lib/ministry';
const SHOW_TEAM_LOGIN=false;
export function MinistryHeader(){const {lang,setLang,t}=useLanguage();const [signedIn,setSignedIn]=useState(false);const router=useRouter();const queryClient=useQueryClient();const navigate=useNavigate();
 useEffect(()=>{let active=true;void supabase.auth.getUser().then(({data})=>{if(active)setSignedIn(Boolean(data.user));});const {data}=supabase.auth.onAuthStateChange((event,session)=>{if(event!=='SIGNED_IN'&&event!=='SIGNED_OUT'&&event!=='USER_UPDATED'&&event!=='INITIAL_SESSION')return;setSignedIn(Boolean(session?.user));if(event==='INITIAL_SESSION')return;void router.invalidate();if(event!=='SIGNED_OUT')void queryClient.invalidateQueries();});return()=>{active=false;data.subscription.unsubscribe();};},[router,queryClient]);
 async function logout(){await queryClient.cancelQueries();queryClient.clear();await supabase.auth.signOut();await navigate({to:'/auth',replace:true});}
 return <header className="site-header"><div className="header-inner"><Link to="/" className="brand" aria-label="Hillsong Berlin Next Generation Team"><img src={asset('/hillsong-berlin-logo.svg')} alt="Hillsong Berlin" className="brand-logo"/><span className="brand-divider" aria-hidden="true"/><span className="brand-name">Next Generation <em>Team</em></span></Link><div className="header-actions"><div className="language-switch" aria-label={t('Language','Sprache')}><Button variant={lang==='en'?'secondary':'ghost'} size="sm" onClick={()=>setLang('en')} aria-pressed={lang==='en'}>EN</Button><span>/</span><Button variant={lang==='de'?'secondary':'ghost'} size="sm" onClick={()=>setLang('de')} aria-pressed={lang==='de'}>DE</Button></div>{SHOW_TEAM_LOGIN&&<><Button variant="outline" asChild className="team-link"><Link to={signedIn?'/admin':'/auth'}><LockKeyhole/>{signedIn?t('Team dashboard','Teamübersicht'):t('Team login','Team-Login')}</Link></Button>{signedIn&&<Button size="icon" variant="ghost" title={t('Sign out','Abmelden')} aria-label={t('Sign out','Abmelden')} onClick={logout}><LogOut/></Button>}</>}</div></div></header>;
}
export function MinistryFooter(){const {t}=useLanguage();return <footer className="site-footer"><div className="footer-inner"><Link to="/" aria-label="Hillsong Berlin"><img src={asset('/hillsong-berlin-logo.svg')} alt="Hillsong Berlin" className="footer-logo"/></Link><span className="footer-tagline">{t('Let the small ones come and praise Jesus','Lasst die Kleinen kommen und Jesus loben')}</span><strong className="footer-name">Next Generation Team</strong></div></footer>}
