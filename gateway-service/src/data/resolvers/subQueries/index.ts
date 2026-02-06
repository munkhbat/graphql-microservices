// user service
import { User } from './user/user.sub-query';

// information service
import { Merchant } from './company/merchant.sub-query';
import { Brand } from './information/brand.suq-query';
import { Collaborate } from './information/collaborate.sub-query';
import { Complain } from './information/complain.sub-query';

// supply service
import { PackageDetail } from './supply/package-detail.sub-query';
import { Package } from './supply/package.sub-query';
import { Prepackage } from './supply/prepackage.sub-query';
import { Request } from './supply/request.sub-query';
import { SupplyInvoice } from './supply/supply-invoice.sub-query';
import { Supply } from './supply/supply.sub-query';

// product service
import {
  LocationStock,
  Product,
  VariantStock,
} from './product/product.sub-query';
import { Variant } from './product/variant.sub-query';
import { OptionValue } from './product/option-value.sub-query';

// shipment service
import { ShipmentPackage } from './shipment/shipment-request.sub-query';
import { Shipment } from './shipment/shipment.sub-query';
import { SupplyInvoiceDetail } from './supply/supply-invoice-detail.sub-query';
import { CompanyPaymentSummary } from './supply/supply-invoice.sub-query';

// shipment service
import { SalesInvoice } from './finance/sales-invoice.sub-query';
import { SalesVariant } from './finance/sales-variant.sub-query';
import { Sales } from './finance/sales.sub-query';

export default {
  // user service
  User,

  // information service
  Brand,
  Collaborate,
  Complain,

  // product service
  Product,
  Variant,
  OptionValue,
  LocationStock,
  VariantStock,

  // company service
  Merchant,

  // supply service
  Request,
  Prepackage,
  Supply,
  Package,
  PackageDetail,
  SupplyInvoice,
  SupplyInvoiceDetail,
  CompanyPaymentSummary,

  // shipment service
  ShipmentPackage,
  Shipment,

  // finance service
  Sales,
  SalesVariant,
  SalesInvoice,
};
