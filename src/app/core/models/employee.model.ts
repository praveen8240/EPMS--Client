export interface Employee {
  employeeId?: number;
  username: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  status: string;
  departmentId: number;
  designationId: number;
  branchId: number;
  department?: any;
  designation?: any;
  branch?: any;
  createdDate?: string;
  updatedDate?: string;
}

export interface CreateEmployeeRequest {
  username: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  dateOfBirth: string;
  status: string;
  departmentId: number;
  designationId: number;
  branchId: number;
}

export interface UpdateEmployeeRequest {
  username: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password?: string;
  dateOfBirth: string;
  status: string;
  departmentId: number;
  designationId: number;
  branchId: number;
}