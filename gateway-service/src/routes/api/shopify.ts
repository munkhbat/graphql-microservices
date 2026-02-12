import { Router, Request, Response } from 'express';
import { HTTP_STATUS_CODES } from '../../utils/interfaces/common';
import { makeHttpRequest } from '../../utils/http';
import { SERVER_URL } from '../../utils/consts';

const router = Router();

/**
 * shopify order payment
 * @param {object}
 * @returns {object}
 */
router.post(
  '/order/payment',
  async (req: Request, res: Response): Promise<object> => {
    try {
      const order = req.body;
      console.log('order', order);

      await makeHttpRequest(
        `${SERVER_URL.FINANCE_SERVICE}sales/order/payment`,
        'POST',
        { 'Content-Type': 'application/json' },
        {
          doc: order,
        }
      );
      return res.status(HTTP_STATUS_CODES.OK).json({
        success: true,
        message: 'Message',
      });
    } catch (err: any) {
      console.log('err', err);
      return res.status(HTTP_STATUS_CODES.BAD_REQUEST).json({
        success: false,
        message: 'An error occurred',
        error: err.message,
      });
    }
  }
);

export default router;
