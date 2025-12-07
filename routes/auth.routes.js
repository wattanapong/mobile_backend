// routes/auth.routes.js
import express from 'express';
import { register, login } from '../controllers/auth.controller.js';

// สร้าง router instance ของ Express
const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    เส้นทางสำหรับลงทะเบียนสมาชิกใหม่
 * @access  Public
 */
router.post('/register', register);

/**
 * @route   POST /api/auth/login
 * @desc    เส้นทางสำหรับเข้าสู่ระบบ (ยืนยันตัวตน)
 * @access  Public
 */
router.post('/login', login);

// ส่งออก router เพื่อให้ server.js นำไปใช้งาน
export default router;