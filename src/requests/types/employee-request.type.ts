import type { Attendance } from '../../attendance/types/attendance.type.js';
import type { SubmitRequestDto } from '../dto/request.dto.js';

type DatedRequest<T> = T extends { from?: string; to?: string }
  ? T & { from: string; to: string }
  : T;

export type RequestData = DatedRequest<SubmitRequestDto>;

export type EmployeeRequest = RequestData & {
  id: string;
  employeeId: string;
  employeeName: string;
  nationalId: string;
  status: 'pending' | 'approved' | 'rejected' | 'withdrawn';
  lastChange?: {
    action: 'withdraw' | 'reopen';
    reason: string;
    at: string;
    by: string;
  };
  managerReview?: {
    status: 'approved' | 'rejected';
    employeeId: string;
    department: string;
    reviewedBy: string;
    reviewedAt: string;
    reason: string;
  } | null;
  managerStage?: 'not-required' | 'pending' | 'approved' | 'rejected';
  managerEmployeeId?: string | null;
  managerDepartment?: string;
  submittedAt: string;
  decidedAt: string | null;
  decidedBy: string | null;
  decisionReason: string | null;
  salaryDeductionDays: number | null;
  /** True when the days came from the configurable deduction policy. */
  deductionPolicyApplied?: boolean;
  /** Set when HR/admin edits or removes the automatic deduction; keeps the original value. */
  salaryDeductionAdjustment?: {
    originalDays: number;
    reason: string;
    by: string;
    byId: string;
    at: string;
  };
  attendance: Attendance | null;
};
