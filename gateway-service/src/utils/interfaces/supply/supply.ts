import { INVOICE_STATUS, IResponse } from '../common';

export interface IVariantCount extends IResponse {
  success: boolean;
  message: string;
  variantCount: number;
}

export interface IQuantity extends IResponse {
  success: boolean;
  message: string;
  quantity: number;
}

export interface IChangeSupplyInvoiceStatus {
  id: string;
  status: INVOICE_STATUS;
}
