export interface LeaveType {
  id?: number;
  leaveName: string;
  leaveCode: string;
  leaveCategory: string;
  maxDaysPerYear: number;
  carryForwardAllowed: string;
  maxCarryForwardDays: number;
  encashmentAllowed: string;
  isPaidLeave: string;
  status: string;
  createdDate?: string;
  updatedDate?: string;
}

export interface CreateLeaveTypeRequest {
  leaveName: string;
  leaveCode: string;
  leaveCategory: string;
  maxDaysPerYear: number;
  carryForwardAllowed: string;
  maxCarryForwardDays: number;
  encashmentAllowed: string;
  isPaidLeave: string;
  status: string;
}