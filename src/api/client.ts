import { API_URL, configurationError } from './config';
import type * as C from './contracts';
let token: string | null = null;
let onExpired: () => void = () => {};
export function setSessionToken(value: string | null) { token = value; }
export function onSessionExpired(callback: () => void) { onExpired = callback; }
export class ApiError extends Error { constructor(public status: number, message: string) { super(message); } }
const messages: Record<number, string> = {
  400: 'Confira os campos informados.', 401: 'Sua sessão expirou. Entre novamente.',
  403: 'Você não tem permissão para acessar esta área. Verifique também se precisa trocar sua senha.',
  404: 'O registro não está disponível.', 409: 'Há um conflito. Confira os dados antes de tentar novamente.',
  412: 'Este pedido foi alterado por outra pessoa. Os dados serão atualizados; confira novamente.',
  422: 'Não foi possível concluir a operação. Confira os dados.', 429: 'Muitas solicitações. Aguarde antes de tentar novamente.',
};
export type Params = Record<string, string | number | boolean | undefined>;
export async function request<T>(path: string, options: { method?: string; body?: unknown; params?: Params; headers?: Record<string,string>; signal?: AbortSignal } = {}): Promise<T> {
  const issue = configurationError(); if (issue) throw new ApiError(0, issue);
  const query = new URLSearchParams(); for (const [key,value] of Object.entries(options.params || {})) if (value !== undefined && value !== '') query.set(key,String(value));
  const headers: Record<string,string> = { Accept: 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';
  let response: Response;
  try { response = await fetch(`${API_URL}${path}${query.size ? `?${query}` : ''}`, { method: options.method || 'GET', headers, ...(options.body !== undefined ? {body:JSON.stringify(options.body)} : {}), ...(options.signal ? {signal: options.signal} : {}) }); }
  catch(error) { if (error instanceof DOMException && error.name === 'AbortError') throw error; throw new ApiError(0, 'Não foi possível conectar ao DROMON. Verifique sua conexão e a disponibilidade do servidor.'); }
  const text = response.status === 204 ? '' : await response.text(); let data: unknown;
  try { data = text ? JSON.parse(text) : undefined; } catch { data = undefined; }
  if (!response.ok) {
    if (response.status === 401 && path !== '/auth/login') { token = null; onExpired(); }
    const detail = data && typeof data === 'object' && 'detail' in data && typeof data.detail === 'string' && data.detail.length < 500 && response.status < 500 ? data.detail : undefined;
    throw new ApiError(response.status, path === '/auth/login' && response.status === 401 ? 'Login ou senha incorretos.' : detail || messages[response.status] || 'O servidor não conseguiu concluir a operação. Tente novamente mais tarde.');
  }
  return data as T;
}
const post = <T>(path:string,body?:unknown,headers?:Record<string,string>) => request<T>(path,{method:'POST',...(body !== undefined ? {body}:{}),...(headers ? {headers}:{})});
const patch = <T>(path:string,body:unknown,headers?:Record<string,string>) => request<T>(path,{method:'PATCH',body,...(headers ? {headers}:{})});
export const versionHeaders = (version:number) => ({'If-Match':`"${version}"`});
export const api = {
  login: (body:C.LoginUserReq) => post<C.LoginUserRes>('/auth/login',body),
  me: () => request<C.CurrentUserRes>('/auth/me'),
  logout: () => post<void>('/auth/logout'),
  changePassword: (body:C.ChangePasswordReq) => post<void>('/auth/change-password',body),
  employees: (params:Params={},signal?:AbortSignal) => request<C.PageEmployeeRes>('/employees',{params,...(signal ? {signal}:{})}),
  createEmployee: (body:C.CreateEmployeeReq) => post<C.EmployeeRes>('/employees',body),
  updateEmployee: (id:string,body:C.UpdateEmployeeReq) => patch<void>(`/employees/${id}`,body),
  importEmployees: (body:C.CreateEmployeeBatchReq) => post<C.CreateEmployeeBatchRes>('/employees/batch',body),
  locations: (params:Params={},signal?:AbortSignal) => request<C.PageWorkLocationRes>('/work-locations',{params,...(signal ? {signal}:{})}),
  createLocation: (body:C.CreateWorkLocationReq) => post<C.WorkLocationRes>('/work-locations',body),
  updateLocation: (id:string,body:C.UpdateWorkLocationReq) => patch<void>(`/work-locations/${id}`,body),
  importLocations: (body:C.CreateWorkLocationBatchReq) => post<C.CreateWorkLocationBatchRes>('/work-locations/batch',body),
  users: (params:Params={},signal?:AbortSignal) => request<C.PageUserRes>('/users',{params,...(signal ? {signal}:{})}),
  createUser: (body:C.CreateUserReq) => post<C.TemporaryPasswordRes>('/users',body),
  updateUser: (id:string,body:C.UpdateUserReq) => patch<void>(`/users/${id}`,body),
  resetPassword: (id:string) => post<C.TemporaryPasswordRes>(`/users/${id}/reset-password`),
  codes: (params:Params={},signal?:AbortSignal) => request<C.PageAuthorizationCodeRes>('/authorization-codes',{params,...(signal ? {signal}:{})}),
  generateCode: (body:C.GenerateAuthorizationCodeReq) => post<C.GeneratedAuthorizationCodeRes>('/authorization-codes',body),
  revokeCode: (id:string) => post<void>(`/authorization-codes/${id}/revoke`),
  orders: (params:Params={},signal?:AbortSignal) => request<C.PageOrderRes>('/orders',{params,...(signal ? {signal}:{})}),
  order: (id:string,signal?:AbortSignal) => request<C.OrderRes>(`/orders/${id}`,{...(signal ? {signal}:{})}),
  createOrder: (body:C.CreateOrderReq,key:string) => post<C.OrderRes>('/orders',body,{'Idempotency-Key':key}),
  updateOrder: (id:string,version:number,body:C.UpdateOrderReq) => patch<C.OrderRes>(`/orders/${id}`,body,versionHeaders(version)),
  rejectOrder: (id:string,version:number,body:C.RejectOrderReq) => post<C.OrderRes>(`/orders/${id}/reject`,body,versionHeaders(version)),
  reviewItem: (id:string,item:string,version:number,body:C.ReviewOrderItemReq) => post<C.OrderRes>(`/orders/${id}/items/${item}/review`,body,versionHeaders(version)),
  approveOrder: (id:string,version:number) => post<C.OrderRes>(`/orders/${id}/approve`,undefined,versionHeaders(version)),
  forwardOrders: (body:C.ForwardOrdersReq,key:string) => post<C.ForwardOrdersRes>('/orders/forward',body,{'Idempotency-Key':key}),
};
