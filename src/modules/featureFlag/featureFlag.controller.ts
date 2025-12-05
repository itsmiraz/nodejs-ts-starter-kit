import { Request, Response } from 'express';
import { catchAsync } from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { FeatureFlagServices } from './featureFlag.services';

const addFeature = catchAsync(async (req: Request, res: Response) => {
  const { email, featureKey } = req.body;

  await FeatureFlagServices.addFeatureFlag(email, featureKey);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    data: null,
    message: 'Feature added successfully',
  });
});

const updateFeatureStatus = catchAsync(async (req: Request, res: Response) => {
  const { email, featureKey, status, manuallyApproved } = req.body;

  const result = await FeatureFlagServices.updateFeatureStatus(
    email,
    featureKey,
    status,
    manuallyApproved,
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Feature status updated successfully',
    data: result,
  });
});

const removeFeature = catchAsync(async (req: Request, res: Response) => {
  const { email, featureKey } = req.body;

  const result = await FeatureFlagServices.removeFeature({ email, featureKey });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Feature removed successfully',
    data: result,
  });
});

const checkFeatureApproved = catchAsync(async (req: Request, res: Response) => {
  const { email, featureKey } = req.query as {
    email: string;
    featureKey: string;
  };
  const result = await FeatureFlagServices.checkFeatureApproved({
    email,
    featureKey,
  });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Feature approval status retrieved',
    data: result,
  });
});

const getFeatureDetailsEmail = catchAsync(async (req: Request, res: Response) => {
  const email = req?.query?.email as string;

  const result = await FeatureFlagServices.getByEmail(email);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Feature Flag Data retrieved',
    data: result,
  });
});

export const FeatureFlagControllers = {
  addFeature,
  updateFeatureStatus,
  removeFeature,
  checkFeatureApproved,
  getFeatureDetailsEmail,
};
