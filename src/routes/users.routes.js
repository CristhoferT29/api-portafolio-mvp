import { Router } from "express";
import { createUser } from "../controllers/users.controller.js";
import { validateCreateUserInfo } from "../middlewares/users.middleware.js";


export const router = Router();
/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crear un usuario
 *     description: Permite registrar un nuevo usuario en el sistema
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre completo del usuario
 *                 example: Cristhofer
 *               email:
 *                 type: string
 *                 description: Correo electrónico único del usuario
 *                 example: cristhofer@email.com
 *               password:
 *                 type: string
 *                 description: Contraseña del usuario
 *                 example: "12345678"
 *     responses:
 *       201:
 *         description: Usuario creado correctamente
 *       400:
 *         description: Faltan campos obligatorios
 *       409:
 *         description: El correo ya existe
 */
router.post("/", validateCreateUserInfo, createUser);