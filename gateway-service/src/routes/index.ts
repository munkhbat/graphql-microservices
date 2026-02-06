import { Response, Router } from 'express';
import fileRoutes from './api/file';
import shopifyRoutes from './api/shopify';

const router = Router();

router.get('/health-check', async (_, res: Response): Promise<any> => {
  return res.json({ success: true, message: 'Success' });
});

router.use('/file', fileRoutes);
router.use('/api', shopifyRoutes);

export default router;
