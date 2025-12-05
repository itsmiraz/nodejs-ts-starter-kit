import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

/**
 * Placeholder admin auth middleware.
 * Usage: administrationAuth('super-admin')
 */
const administrationAuth =
  (..._roles: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    // TODO: Implement real admin auth & role check
    (req as any).user = {
      id: 'dummy-admin-id',
      role: 'super-admin',
      email: 'admin@example.com',
    };

    // Example strict role enforcement:
    // if (!_roles.includes((req as any).user.role)) {
    //   return next(new AppError(403, 'Forbidden - Admin only'));
    // }

    next();
  };

export default administrationAuth;
