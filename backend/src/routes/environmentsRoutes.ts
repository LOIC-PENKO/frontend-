import { Router } from 'express';
import EnvironmentsController from '../controllers/environmentsController';

const router = Router();
const environmentsController = new EnvironmentsController();

router.post('/environments', environmentsController.createEnvironment.bind(environmentsController));
router.get('/environments', environmentsController.getEnvironments.bind(environmentsController));
router.delete('/environments/:id', environmentsController.deleteEnvironment.bind(environmentsController));
router.put('/environments/:id', environmentsController.updateEnvironment.bind(environmentsController));

export default router;