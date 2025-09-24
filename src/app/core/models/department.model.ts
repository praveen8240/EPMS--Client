export interface Department {
departmentId?: number;
  departmentName: string;
  departmentCode: string;
  description: string;
  parentDepartmentId?: number | null;
  parentDepartment?: Department;
  createdDate?: string;
  updatedDate?: string;
}

export interface CreateDepartmentRequest {
  departmentName: string;
  departmentCode: string;
  description: string;
  parentDepartmentId: number | null;
}

export interface UpdateDepartmentRequest {
  departmentName: string;
  departmentCode: string;
  description: string;
  parentDepartmentId: number | null;
}