export interface Role {
  id?: number;
  name: string;
  createdDate?: string;
  updatedDate?: string;
}

export interface CreateRoleRequest {
  name: string;
}