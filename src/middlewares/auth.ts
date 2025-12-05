import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

/**
 * Placeholder auth middleware.
 * Usage: auth('client', 'creator')
 * Right now it just passes through and sets a dummy user.
 * Replace with your real JWT/session logic later.
 */
const auth =
  (..._roles: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    // TODO: Implement real auth & role checking
    // Example: decode JWT, set req.user, check roles
    (req as any).user = {
      id: 'dummy-user-id',
      role: 'client',
      email: 'dummy@example.com',
    };

    // Example role check (disabled by default)
    // if (!_roles.includes((req as any).user.role)) {
    //   return next(new AppError(403, 'Forbidden'));
    // }

    if (!(req as any).user) {
      return next(new AppError(401, 'Unauthorized'));
    }

    next();
  };

export default auth;
