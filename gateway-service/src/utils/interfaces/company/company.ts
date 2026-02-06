import { IResponse } from '../common';

export interface ICompanyResponse extends IResponse {
  company: ICompany;
}

export interface ICompany {
  code?: string;
  mcc_code?: string;
  [key: string]: any;
}
