export interface Designation {
  id?: number;
  designationName: string;
  designationCode: string;
  level: string;
  createdDate?: string;
  updatedDate?: string;
}

export interface CreateDesignationRequest {
  designationName: string;
  designationCode: string;
  level: string;
}

export interface UpdateDesignationRequest {
  designationName: string;
  designationCode: string;
  level: string;
}