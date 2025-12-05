export type TFeature = {
  key: string;
  status: 'enabled' | 'disabled' | 'pending';
  manuallyApproved?: boolean;
  updatedAt?: Date;
};

export type TFeatureFlag = {
  email: string;
  featureFlags: TFeature[];
};
