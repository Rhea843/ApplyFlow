import { Router } from 'express';
import { fetchApplications, fetchApplicationById, createApplication, updateApplication, deleteApplication, fetchApplicationActivities, } from '../controllers/application.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';


const router = Router();

router.get('/applications', authenticateToken, fetchApplications);
router.get('/applications/:id', authenticateToken, fetchApplicationById);
router.post('/applications', authenticateToken, createApplication);
router.patch('/applications/:id', authenticateToken, updateApplication);
router.delete('/applications/:id', authenticateToken, deleteApplication);
router.get('/applications/:id/activities', authenticateToken, fetchApplicationActivities);

export default router;