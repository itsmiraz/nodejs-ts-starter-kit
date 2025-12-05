import { TestModel } from './test.model';

const createTest = async (payload: { title: string; description?: string }) => {
  const result = await TestModel.create(payload);
  return result;
};

const getAllTests = async () => {
  const result = await TestModel.find().sort({ createdAt: -1 });
  return result;
};

export const TestServices = {
  createTest,
  getAllTests,
};
