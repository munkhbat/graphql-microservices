import { File } from 'formidable';
import { FILE_TYPES } from './type';

export interface IFormFields {
  type?: FILE_TYPES;
}

export interface IUploadParam {
  type: FILE_TYPES;
  file: File;
}
