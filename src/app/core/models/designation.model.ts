export interface Designation {
  designationId?: number;
  designationName: string;
  designationCode: string;
  level: number;
}

export interface CreateDesignationRequest {
  designationName: string;
  designationCode: string;
  level: number;
}

export interface UpdateDesignationRequest {
  designationName: string;
  designationCode: string;
  level: number;
}