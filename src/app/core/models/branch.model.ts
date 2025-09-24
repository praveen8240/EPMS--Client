export interface Branch {
  id?: number;
  branchName: string;
  branchCode: string;
  city: string;
  state: string;
  country: string;
  createdDate?: string;
  updatedDate?: string;
}

export interface CreateBranchRequest {
  branchName: string;
  branchCode: string;
  city: string;
  state: string;
  country: string;
}

export interface UpdateBranchRequest {
  branchName: string;
  branchCode: string;
  city: string;
  state: string;
  country: string;
}