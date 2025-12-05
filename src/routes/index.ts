import express from 'express';
import { FeatureFlagRoutes } from '../modules/featureFlag/featureFlag.routes';
import { TestRoutes } from '../modules/test/test.routes';

const router = express.Router();

router.use('/feature-flags', FeatureFlagRoutes);
router.use('/tests', TestRoutes);

export default router;
