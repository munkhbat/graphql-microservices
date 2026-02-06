import {
  PutObjectCommand,
  PutObjectCommandInput,
  S3Client,
} from '@aws-sdk/client-s3';
import type { File, Files } from 'formidable';
import * as fs from 'fs';
import i18n from 'i18n';
import mime from 'mime-types';
import {
  FILE_MIME_TYPES_ENUM,
  FILE_TYPES,
  FILE_TYPES_ENUM,
} from '../interfaces/file/type';
import { IFormFields, IUploadParam } from '../interfaces/file/upload';
import { AWS_CONFIG } from './config';

const s3 = new S3Client({
  region: 'sgp1',
  endpoint: AWS_CONFIG.ENDPOINTURL,
  credentials: {
    accessKeyId: AWS_CONFIG.ACCESSKEYID,
    secretAccessKey: AWS_CONFIG.SECRETACCESSKEY,
  },
});

// File validation
const fileValidation = async (
  fields: IFormFields,
  response: Files
): Promise<IUploadParam> => {
  const { type } = fields;
  const typeValue = type ? (type[0] as FILE_TYPES) : undefined;

  if (!typeValue || !FILE_TYPES_ENUM.includes(typeValue))
    throw new Error('error.type_not_found');

  const file: File = response.file as unknown as File;
  if (!file) throw new Error('file_not_found');

  return { type: typeValue, file };
};

const fileVerifyMimetype = async (file: File) => {
  // File verification
  const { filepath, mimetype, originalFilename }: File = file;
  // Read file
  const buffer = fs.readFileSync(filepath);
  // Get file mimetype
  const detectedMime = mime.lookup(originalFilename || '');
  if (!detectedMime) throw new Error(i18n.__('error.file_mimetype_not_found'));

  // Get file extension
  const ext = mime.extension(detectedMime);

  // Verify file mimetype
  if (mimetype !== 'application/octet-stream' && detectedMime !== mimetype) {
    throw new Error(
      i18n.__mf(`error.mimetype_verify`, {
        ext,
        mimetype: mimetype ? mimetype.split('/').pop() : null,
      })
    );
  }

  // Return file mimetype and buffer
  return { mimetype: detectedMime || '', buffer, ext };
};

const fileVerifyType = async (
  type: FILE_TYPES,
  mimetype: string,
  hash: string
) => {
  let isSuccess: boolean = false;
  let fileExtName: string = hash;
  switch (type) {
    case FILE_TYPES.ODM:
      if (FILE_MIME_TYPES_ENUM.includes(mimetype)) {
        fileExtName = `${FILE_TYPES.ODM}/${hash}`;
        isSuccess = true;
      }
      break;

    default:
      break;
  }

  if (!isSuccess) {
    throw new Error(
      i18n.__mf('error.invalid_file_type', {
        mimetype,
      })
    );
  }

  return fileExtName;
};

const files3Upload = async (
  buffer: any,
  fileName: string,
  mimetype: string
) => {
  const pubObjectConfig: PutObjectCommandInput = {
    Bucket: AWS_CONFIG.NAME,
    Key: fileName,
    Body: buffer,
    ACL: 'public-read',
    ContentType: mimetype,
  };

  const command = new PutObjectCommand(pubObjectConfig);

  try {
    await s3.send(command);
    return `${AWS_CONFIG.CDNURL}/${fileName}`;
  } catch (err) {
    console.log(err, 'err_file_upload');
    throw new Error(err);
  }
};

export const fileCheck = async (fields: IFormFields, response: Files) => {
  console.log('-------------------FILE_CHECK_START------------------------');
  // File validation
  const doc: IUploadParam = await fileValidation(fields, response);
  const { file, type } = doc;
  const fileValue = file ? (file[0] as File) : undefined;

  // Check file
  if (!fileValue) throw new Error('file_not_found');

  // Check file mimetype
  const fileMimetypeInfo = await fileVerifyMimetype(fileValue);
  const { hash, newFilename } = fileValue;

  // Check file type
  const fileName: string = await fileVerifyType(
    type,
    fileMimetypeInfo.mimetype,
    hash || newFilename
  );

  // Upload file to S3
  const data = await files3Upload(
    fileMimetypeInfo.buffer,
    fileName,
    fileMimetypeInfo.mimetype
  );

  console.log('-------------------FILE_CHECK_END------------------------');

  return { data, type: fileMimetypeInfo.ext };
};
