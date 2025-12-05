import { Router } from 'express';
import { TestControllers } from './test.controller';

const router = Router();

router.post('/', TestControllers.createTest);
router.get('/', TestControllers.getAllTests);

export const TestRoutes = router;
