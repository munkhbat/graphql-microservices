import { Request, Response, Router } from 'express';
import rateLimit, { MemoryStore } from 'express-rate-limit';
import i18n from 'i18n';

import type { Files } from 'formidable';
import { formidable } from 'formidable';
import { authTokenMiddleware } from '../../middleware';
import { fileCheck } from '../../utils/files/check';
import { HTTP_STATUS_CODES, IContextUser } from '../../utils/interfaces/common';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs,
  message:
    '1 төхөөрөмжөөс өдөрт явуулах хэмжээ хэтэрсэн тул 15минут хүлээж дахин оролдоно уу',
  legacyHeaders: false,
  standardHeaders: true,
  store: new MemoryStore(),
  keyGenerator: (req) => (req.ip ? req.ip : '0.0.0.0'),
});

router.post('/upload', limiter, async (req: Request, res: Response) => {
  const user: IContextUser | null = await authTokenMiddleware(req);
  if (!user)
    return requestHandle(
      res,
      HTTP_STATUS_CODES.UNAUTHORIZED,
      'error.permissen.denied'
    );

  const form = formidable({
    maxFileSize: 200 * 1024 * 1024, // 200MB
    allowEmptyFiles: false,
    hashAlgorithm: 'sha1',
    multiples: false,
    maxFiles: 1,
  });
  form.parse(req, async (err: any, fields: any, response: Files) => {
    try {
      if (err)
        return requestHandle(
          res,
          HTTP_STATUS_CODES.BAD_REQUEST,
          'error.request_not_found'
        );
      const uploadFile = await fileCheck(fields, response);

      return res.status(200).json({
        success: true,
        message: uploadFile.data,
        type: uploadFile.type,
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  });
});

const requestHandle = (
  res: Response,
  code: HTTP_STATUS_CODES,
  message: string
) => {
  return res.status(code).send(i18n.__(message));
};

export default router;
