import { AppError } from '../../errors/AppError';
import { User } from '../user/user.model';
import { TFeature, TFeatureFlag } from './featureFlag.interface';
import { FeatureFlagModel } from './featureFlag.model';

const getByEmail = async (email: string) => {
  if (!email) {
    throw new AppError(404, 'email required');
  }

  const result = await FeatureFlagModel.findOne({ email });
  if (!result) throw new AppError(404, 'Feature flags not found for user');
  return result;
};

const addFeatureFlag = async (email: string, featureKey: string) => {
  if (!email) {
    throw new AppError(400, 'Email is required');
  }
  if (!featureKey) {
    throw new AppError(400, 'featureKey is required');
  }

  const isUserExists = await User.findOne({ email: email });
  if (!isUserExists) {
    throw new AppError(404, 'User does not exist');
  }

  const isFeatureFlagDTExists = await FeatureFlagModel.findOne({ email });

  if (isFeatureFlagDTExists) {
    const newFeature: TFeature = {
      key: featureKey,
      status: 'pending',
      manuallyApproved: false,
      updatedAt: new Date(),
    };
    const exists = isFeatureFlagDTExists.featureFlags.some(
      (f) => f.key === featureKey,
    );
    if (exists) {
      throw new AppError(409, 'Feature already exists');
    }
    isFeatureFlagDTExists.featureFlags.push(newFeature);
    await isFeatureFlagDTExists.save();
  } else {
    const newData: TFeatureFlag = {
      email,
      featureFlags: [
        {
          key: featureKey,
          status: 'pending',
          manuallyApproved: false,
          updatedAt: new Date(),
        },
      ],
    };

    await FeatureFlagModel.create(newData);
  }
};

const updateFeatureStatus = async (
  email: string,
  featureKey: string,
  status: 'enabled' | 'disabled' | 'pending',
  manuallyApproved?: boolean,
) => {
  const isFeatureFlagExists = await FeatureFlagModel.findOne({ email });
  if (!isFeatureFlagExists) throw new AppError(404, 'FeatureFlag not found');

  const feature = isFeatureFlagExists.featureFlags.find(
    (f) => f.key === featureKey,
  );

  if (!feature) throw new AppError(404, 'Feature not found');

  if (feature.status === status) {
    throw new AppError(400, `Feature is already ${status}`);
  }

  const ALLOWED_STATUSES = ['enabled', 'disabled', 'pending'] as const;

  if (!ALLOWED_STATUSES.includes(status)) {
    throw new AppError(400, 'Invalid status');
  }

  feature.status = status;
  if (manuallyApproved !== undefined) {
    feature.manuallyApproved = manuallyApproved;
  }
  feature.updatedAt = new Date();

  return await isFeatureFlagExists.save();
};

const removeFeature = async ({
  email,
  featureKey,
}: {
  email: string;
  featureKey: string;
}) => {
  const user = await FeatureFlagModel.findOne({ email });
  if (!user) throw new AppError(404, 'User not found');

  const initialLength = user.featureFlags.length;

  user.featureFlags = user.featureFlags.filter((f) => f.key !== featureKey);

  if (user.featureFlags.length === initialLength) {
    throw new AppError(404, 'Feature not found');
  }

  return await user.save();
};

const checkFeatureApproved = async ({
  email,
  featureKey,
}: {
  email: string;
  featureKey: string;
}) => {
  const user = await FeatureFlagModel.findOne({ email });
  if (!user) throw new AppError(404, 'User not found');

  const feature = user.featureFlags.find((f) => f.key === featureKey);

  return {
    feature: featureKey,
    approved: feature?.status === 'enabled',
  };
};

export const FeatureFlagServices = {
  getByEmail,
  addFeatureFlag,
  updateFeatureStatus,
  removeFeature,
  checkFeatureApproved,
};
