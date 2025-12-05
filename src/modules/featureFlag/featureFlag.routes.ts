import { Router } from 'express';
import { FeatureFlagControllers } from './featureFlag.controller';
import administrationAuth from '../../middlewares/administrationAuth';
import auth from '../../middlewares/auth';

const router = Router();

router.post(
  '/add-feature',
  administrationAuth('super-admin'),
  FeatureFlagControllers.addFeature,
);

router.put(
  '/update-feature-status',
  administrationAuth('super-admin'),
  FeatureFlagControllers.updateFeatureStatus,
);

router.delete(
  '/remove-feature',
  administrationAuth('super-admin'),
  FeatureFlagControllers.removeFeature,
);

router.get(
  '/check-approved',
  auth('client', 'creator'),
  FeatureFlagControllers.checkFeatureApproved,
);

router.get(
  '/get-data-by-email',
  auth('client', 'creator'),
  FeatureFlagControllers.getFeatureDetailsEmail,
);

export const FeatureFlagRoutes = router;
