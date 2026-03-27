import express from 'express'
import { getOtherUsers, getProfile, login, logout, signup } from '../controllers/user.controller.js';
import { isAuthenticated } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/multer.middleware.js';

const router = express.Router();

router.route('/signup')
.post(upload.single("image"), signup)

router.route('/login')
.post(login)

router.route('/logout')
.post(logout)

router.route('/get-profile')
.get( isAuthenticated, getProfile)

router.route('/get-other-users')
.get( isAuthenticated, getOtherUsers)


export default router;