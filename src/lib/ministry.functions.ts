import { queryOptions } from '@tanstack/react-query';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';
import { berlinDate, upcomingSunday } from './ministry';
export type Lesson = Database['public']['Tables']['lessons']['Row'];
export type MinistryEvent = Database['public']['Tables']['events']['Row'];
// Static hosting: everything runs in the browser and Row Level Security is the only gate.
export async function getPublicContent() {
 const [lessons,events]=await Promise.all([supabase.from('lessons').select('*').eq('published',true).order('lesson_date',{ascending:false}).limit(500),supabase.from('events').select('*').order('event_date').limit(500)]);
 if(lessons.error || events.error) throw new Error('Unable to load ministry content');
 const rows=lessons.data ?? [];
 const hydrated=await Promise.all(rows.map(async row=>{
  if(!row.images.length) return {...row,image_urls:[] as string[]};
  // Storage RLS only lets visitors sign paths that belong to a published lesson.
  const signed=await supabase.storage.from('lesson-images').createSignedUrls(row.images,3600);
  return {...row,image_urls:(signed.data ?? []).flatMap(item=>item.signedUrl ? [item.signedUrl] : [])};
 }));
 const today=berlinDate();return {lessons:hydrated,events:events.data ?? [],today,sunday:upcomingSunday(today)};
}
export const publicContentOptions=queryOptions({queryKey:['public-content'],queryFn:()=>getPublicContent(),staleTime:60_000});
export async function getTeamContent() {
 const allowed=await supabase.rpc('is_team');if(!allowed.data) return {authorized:false,lessons:[] as Lesson[],events:[] as MinistryEvent[]};
 const [lessons,events]=await Promise.all([supabase.from('lessons').select('*').order('lesson_date',{ascending:false}),supabase.from('events').select('*').order('event_date')]);
 if(lessons.error || events.error) throw new Error('Unable to load team content');return {authorized:true,lessons:lessons.data ?? [],events:events.data ?? []};
}
export const teamContentOptions=queryOptions({queryKey:['team-content'],queryFn:()=>getTeamContent()});
const lessonSchema=z.object({id:z.string().uuid().optional(),group_slug:z.enum(['cubby-house','fun-house','voltage','fuel']),lesson_date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),title_en:z.string().min(1),title_de:z.string(),verses_en:z.string(),verses_de:z.string(),idea_en:z.string(),idea_de:z.string(),story_en:z.string(),story_de:z.string(),questions_en:z.array(z.string()),questions_de:z.array(z.string()),images:z.array(z.string()),published:z.boolean()});
export async function saveLesson(input:z.input<typeof lessonSchema>) {
 const data=lessonSchema.parse(input);
 const permission=await supabase.rpc('is_team');if(!permission.data) throw new Error('Team access required');
 const {id,...row}=data;const result=id ? await supabase.from('lessons').update(row).eq('id',id).select().single() : await supabase.from('lessons').insert(row).select().single();if(result.error) throw new Error('Could not save. A lesson may already exist for this group and date.');return result.data;
}
const eventSchema=z.object({id:z.string().uuid().optional(),event_date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),event_time:z.string(),title_en:z.string().min(1),title_de:z.string(),description_en:z.string(),description_de:z.string(),location:z.string(),groups:z.array(z.enum(['cubby-house','fun-house','voltage','fuel']))});
export async function saveEvent(input:z.input<typeof eventSchema>) {const data=eventSchema.parse(input);const p=await supabase.rpc('is_team');if(!p.data) throw new Error('Team access required');const {id,...row}=data;const result=id ? await supabase.from('events').update(row).eq('id',id) : await supabase.from('events').insert(row);if(result.error) throw new Error('Could not save event');return {ok:true};}
export async function deleteContent(input:{table:'lessons'|'events';id:string}) {const data=z.object({table:z.enum(['lessons','events']),id:z.string().uuid()}).parse(input);const p=await supabase.rpc('is_team');if(!p.data) throw new Error('Team access required');const result=await supabase.from(data.table).delete().eq('id',data.id);if(result.error) throw new Error('Could not delete');return {ok:true};}
