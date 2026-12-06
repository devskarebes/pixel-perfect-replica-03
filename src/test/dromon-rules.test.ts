import { describe, expect, it, vi, afterEach } from 'vitest';
import { allowed, aggregate, parseTSV, intent } from '@/utils/domain';
import { api, request, setSessionToken, versionHeaders } from '@/api/client';
import type { OrderRes } from '@/api/contracts';
const order=(id:string,status:OrderRes['status'],mealCount:number)=>({id,status,mealCount}) as OrderRes;
afterEach(()=>{vi.unstubAllGlobals();setSessionToken(null);});
describe('DROMON access rules',()=>{
 it('MANAGEMENT only accesses management and account',()=>{expect(allowed('MANAGEMENT','management')).toBe(true);expect(allowed('MANAGEMENT','account')).toBe(true);for(const area of ['home','orders','new-order','employees','locations','users','codes'])expect(allowed('MANAGEMENT',area)).toBe(false);});
 it('SEGMENT_CLERK can request and follow orders but cannot administer',()=>{expect(allowed('SEGMENT_CLERK','new-order')).toBe(true);expect(allowed('SEGMENT_CLERK','orders')).toBe(true);for(const area of ['employees','users','codes','locations','management'])expect(allowed('SEGMENT_CLERK',area)).toBe(false);});
 it('MEAL_LEADER administers but cannot create requests or access management',()=>{expect(allowed('MEAL_LEADER','orders')).toBe(true);expect(allowed('MEAL_LEADER','codes')).toBe(true);expect(allowed('MEAL_LEADER','new-order')).toBe(false);expect(allowed('MEAL_LEADER','management')).toBe(false);});
});
describe('Reliable requests and metrics',()=>{
 it('maps exactly 27 backend operations',()=>expect(Object.keys(api)).toHaveLength(27));
 it('includes version zero without incrementing',()=>expect(versionHeaders(0)).toEqual({'If-Match':'"0"'}));
 it('keeps an idempotency key for the same body, changes it for another intention',()=>{const first=intent(null,{authorizationCode:'012345'});expect(intent(first,{authorizationCode:'012345'}).key).toBe(first.key);expect(intent(first,{authorizationCode:'012346'}).key).not.toBe(first.key);});
 it('deduplicates order IDs and separates approved and forwarded meals',()=>{expect(aggregate([order('1','APPROVED',5),order('1','APPROVED',5),order('2','FORWARDED',9),order('3','REJECTED',20),order('4','SUBMITTED',2)])).toEqual({orders:4,pending:1,forwarded:9,approved:5});});
 it('parses Excel multiline quotes, tabs, CRLF and preserves zeros',()=>expect(parseTSV('Registro\tColaborador\r\n00125\t"João\tSilva\nJúnior"')).toEqual([['Registro','Colaborador'],['00125','João\tSilva\nJúnior']]));
 it('sends the token only in the authorization header and camelCase payload',async()=>{const fetcher=vi.fn().mockResolvedValue(new Response(JSON.stringify({id:'a'}),{status:200}));vi.stubGlobal('fetch',fetcher);setSessionToken('test-session');await api.createOrder({mealDate:'2026-12-07',mealType:'LUNCH',authorizationCode:'012345',items:[{employeeId:'employee',requestedKind:'STANDARD'}]},'test-intention');const args=fetcher.mock.calls[0];expect(args?.[1].headers['Authorization']).toBe('Bearer test-session');expect(args?.[1].headers['Idempotency-Key']).toBe('test-intention');expect(JSON.parse(args?.[1].body)).toMatchObject({authorizationCode:'012345',mealDate:'2026-12-07'});});
 it('handles 204 without JSON parsing',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue(new Response(null,{status:204})));expect(await request('/auth/logout',{method:'POST'})).toBeUndefined();});
 it('does not retry a failed mutation',async()=>{const fetcher=vi.fn().mockRejectedValue(new TypeError('network'));vi.stubGlobal('fetch',fetcher);await expect(api.approveOrder('a',0)).rejects.toThrow();expect(fetcher).toHaveBeenCalledTimes(1);});
});
