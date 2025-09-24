export interface AttendanceLog {
  id?: number;
  employeeId: number;
  attendanceDate: string;
  checkInTime: string;
  checkOutTime: string;
  hoursWorked: number;
  attendanceStatus: string;
  approvedById?: number;
  employee?: any;
  approvedBy?: any;
  createdDate?: string;
  updatedDate?: string;
}

export interface CreateAttendanceRequest {
  employeeId: number;
  attendanceDate: string;
  checkInTime: string;
  checkOutTime: string;
  hoursWorked: number;
  attendanceStatus: string;
}

export interface UpdateAttendanceRequest {
  employeeId: number;
  attendanceDate: string;
  checkInTime: string;
  checkOutTime: string;
  hoursWorked: number;
  attendanceStatus: string;
  approvedById: number;
}