import { IResponse } from '../common';

export interface IUserDetailResponse extends IResponse {
  success: boolean;
  message: string;
  user: object;
}
