import { IResponse } from '../common';

export interface ICategoryDetailResponse extends IResponse {
  category: object[];
}

export interface ICategoryResponse extends IResponse {
  category: object;
}
