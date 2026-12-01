import {describe,it,expect} from 'vitest';
import {groups,berlinDate,upcomingSunday,isTeamRoles,isVisibleLesson} from '@/lib/ministry';
describe('Ministry rules',()=>{
 it('defines Cubby House ages 1–3',()=>{expect(groups.find(g=>g.name==='Cubby House')).toMatchObject({min:1,max:3});});
 it('defines Fun House ages 3–5',()=>{expect(groups.find(g=>g.name==='Fun House')).toMatchObject({min:3,max:5});});
 it('defines Voltage ages 6–8',()=>{expect(groups.find(g=>g.name==='Voltage')).toMatchObject({min:6,max:8});});
 it('defines Fuel ages 9–12',()=>{expect(groups.find(g=>g.name==='Fuel')).toMatchObject({min:9,max:12});});
 it('uses Berlin local date across midnight',()=>{expect(berlinDate(new Date('2026-11-23T23:30:00Z'))).toBe('2026-11-24');});
 it('finds the upcoming Sunday',()=>{expect(upcomingSunday('2026-11-23')).toBe('2026-11-29');expect(upcomingSunday('2026-11-29')).toBe('2026-11-29');});
 it('requires a team grant rather than login alone',()=>{expect(isTeamRoles([])).toBe(false);expect(isTeamRoles(['user'])).toBe(false);expect(isTeamRoles(['editor'])).toBe(true);});
 it('keeps drafts hidden from parents',()=>{expect(isVisibleLesson(false,[])).toBe(false);expect(isVisibleLesson(true,[])).toBe(true);expect(isVisibleLesson(false,['editor'])).toBe(true);});
});
