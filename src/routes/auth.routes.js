import { Router } from 'express';
import { login } from '../controllers/auth.controller.js';
import { validateUserLoginInfo } from '../middlewares/users.middleware.js';


export const authRouter = Router();
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Valida las credenciales del usuario y retorna un token JWT si son correctas.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Correo electrónico del usuario registrado.
 *                 example: cristhofer@email.com
 *               password:
 *                 type: string
 *                 description: Contraseña del usuario.
 *                 example: "12345678"
 *     responses:
 *       200:
 *         description: Login exitoso. Retorna el token JWT y los datos básicos del usuario.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Login successful
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                       description: Token JWT de autenticación.
 *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                     user:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: integer
 *                           description: ID único del usuario.
 *                           example: 1
 *                         name:
 *                           type: string
 *                           description: Nombre del usuario.
 *                           example: Cristhofer Tibaquicha
 *                         
 *       400:
 *         description: Faltan campos obligatorios.
 *       401:
 *         description: Credenciales inválidas.
 */
authRouter.post("/login", validateUserLoginInfo, login);