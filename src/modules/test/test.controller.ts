import { Request, Response } from 'express';
import { catchAsync } from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { TestServices } from './test.services';

const createTest = catchAsync(async (req: Request, res: Response) => {
  const { title, description } = req.body;

  const result = await TestServices.createTest({ title, description });

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'Test created successfully',
    data: result,
  });
});

const getAllTests = catchAsync(async (_req: Request, res: Response) => {
  const result = await TestServices.getAllTests();

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Tests retrieved successfully',
    data: result,
  });
});

export const TestControllers = {
  createTest,
  getAllTests,
};
