// Types derived from the supplied DROMOS OpenAPI. Response fields must be verified by the API.
export interface CreateWorkLocationReq {
  name: string;
}
export interface WorkLocationRes {
  id: string;
  name: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface CreateWorkLocationBatchReq {
  workLocations: CreateWorkLocationReq[];
}
export interface CreateWorkLocationBatchRes {
  total: number;
  created: number;
  unchanged: number;
  rejected: number;
  errors: RejectedItem[];
}
export interface RejectedItem {
  row?: number;
  name?: string;
  reason?: string;
}
export interface CreateUserReq {
  employeeId: string;
  workLocationId: string;
  login: string;
}
export interface TemporaryPasswordRes {
  userId: string;
  temporaryPassword: string;
}
export interface CreateOrderReq {
  mealDate: string;
  mealType: "LUNCH" | "DINNER" | "BREAKFAST";
  authorizationCode: string;
  items: OrderItemReq[];
}
export interface OrderItemReq {
  employeeId: string;
  requestedKind: "STANDARD" | "SPECIAL";
  preparation?: string;
}
export interface OrderItemRes {
  id: string;
  employeeId: string;
  employeeName: string;
  requestedKind: "STANDARD" | "SPECIAL";
  effectiveKind: "STANDARD" | "SPECIAL";
  preparation: string;
  specialStatus: "NOT_REQUESTED" | "PENDING" | "APPROVED" | "REJECTED";
  itemStatus: "ACTIVE" | "SUPERSEDED" | "CANCELLED";
  reviewedBy: string;
  reviewedAt: string;
  reviewReason: string;
  supersededByItemId: string;
}
export interface OrderRes {
  id: string;
  requestedBy: string;
  workLocationId: string;
  workLocationName: string;
  authorizationCodeId: string;
  mealDate: string;
  mealType: "LUNCH" | "DINNER" | "BREAKFAST";
  status: "SUBMITTED" | "APPROVED" | "REJECTED" | "FORWARDED";
  mealCount: number;
  pendingSpecialCount: number;
  outsideWindow: boolean;
  version: number;
  submittedAt: string;
  reviewedBy: string;
  reviewedAt: string;
  reviewReason: string;
  forwardedBy: string;
  forwardedAt: string;
  forwardBatchId: string;
  items: OrderItemRes[];
  createdAt: string;
  updatedAt: string;
}
export interface RejectOrderReq {
  reason: string;
}
export interface ReviewOrderItemReq {
  decision: "APPROVE" | "REJECT_CANCEL";
  preparation?: string;
  reason?: string;
}
export interface ForwardOrdersReq {
  orders: OrderSelectionReq[];
}
export interface OrderSelectionReq {
  id: string;
  version: number;
}
export interface ForwardOrdersRes {
  forwardBatchId: string;
  forwardedAt: string;
  orderCount: number;
  mealCount: number;
}
export interface CreateEmployeeReq {
  name: string;
  externalId: string;
  jobTitle?: string;
  department?: string;
}
export interface EmployeeRes {
  id: string;
  name: string;
  externalId: string;
  jobTitle: string;
  department: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface CreateEmployeeBatchReq {
  employees: EmployeeItem[];
}
export interface EmployeeItem {
  name?: string;
  externalId?: string;
  jobTitle?: string;
  department?: string;
  active?: boolean;
}
export interface CreateEmployeeBatchRes {
  total: number;
  created: number;
  updated: number;
  unchanged: number;
  rejected: number;
  errors: RejectedItem[];
}
export interface GenerateAuthorizationCodeReq {
  periodKind: "DAILY" | "WEEKLY";
}
export interface GeneratedAuthorizationCodeRes {
  id: string;
  code: string;
  periodKind: "DAILY" | "WEEKLY";
  validFrom: string;
  expiresAt: string;
}
export interface LoginUserReq {
  login: string;
  password: string;
}
export interface LoginUserRes {
  userId: string;
  login: string;
  role: "SEGMENT_CLERK" | "MEAL_LEADER" | "MANAGEMENT";
  accessToken: string;
  tokenType: string;
  expiresAt: string;
  mustChangePassword: boolean;
}
export interface ChangePasswordReq {
  currentPassword: string;
  newPassword: string;
}
export interface UpdateWorkLocationReq {
  name?: string;
  active?: boolean;
}
export interface UpdateUserReq {
  workLocationId?: string;
  active?: boolean;
}
export interface UpdateOrderReq {
  workLocationId?: string;
  removeItemIds?: string[];
  addItems?: OrderItemReq[];
  reason: string;
}
export interface UpdateEmployeeReq {
  name?: string;
  externalId?: string;
  jobTitle?: string;
  department?: string;
  active?: boolean;
}
export interface PageWorkLocationRes {
  totalPages: number;
  totalElements: number;
  size: number;
  content: WorkLocationRes[];
  number: number;
  sort: SortObject;
  pageable: PageableObject;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
export interface PageableObject {
  offset?: number;
  paged?: boolean;
  pageNumber?: number;
  pageSize?: number;
  sort?: SortObject;
  unpaged?: boolean;
}
export interface SortObject {
  empty?: boolean;
  sorted?: boolean;
  unsorted?: boolean;
}
export interface PageUserRes {
  totalPages: number;
  totalElements: number;
  size: number;
  content: UserRes[];
  number: number;
  sort: SortObject;
  pageable: PageableObject;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
export interface UserRes {
  id: string;
  employeeId: string;
  workLocationId: string;
  login: string;
  role: "SEGMENT_CLERK" | "MEAL_LEADER" | "MANAGEMENT";
  active: boolean;
  mustChangePassword: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface PageOrderRes {
  totalPages: number;
  totalElements: number;
  size: number;
  content: OrderRes[];
  number: number;
  sort: SortObject;
  pageable: PageableObject;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
export interface PageEmployeeRes {
  totalPages: number;
  totalElements: number;
  size: number;
  content: EmployeeRes[];
  number: number;
  sort: SortObject;
  pageable: PageableObject;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
export interface AuthorizationCodeRes {
  id: string;
  issuedBy: string;
  periodKind: "DAILY" | "WEEKLY";
  validFrom: string;
  expiresAt: string;
  revokedAt: string;
  valid: boolean;
  expired: boolean;
  revoked: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface PageAuthorizationCodeRes {
  totalPages: number;
  totalElements: number;
  size: number;
  content: AuthorizationCodeRes[];
  number: number;
  sort: SortObject;
  pageable: PageableObject;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
export interface CurrentUserRes {
  id: string;
  employeeId: string;
  workLocationId: string;
  login: string;
  role: "SEGMENT_CLERK" | "MEAL_LEADER" | "MANAGEMENT";
  mustChangePassword: boolean;
}
