import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createProject } from "../controllers/projects.controller.js";
import { validateCreateProject } from "../middlewares/projects.middleware.js";

export const projectsRouter = Router();

/**
 * @swagger
 * /projects:
 *   post:
 *     summary: Crear un proyecto
 *     description: Permite crear un proyecto asociado automáticamente al usuario autenticado mediante un token JWT válido.
 *     tags:
 *       - Projects
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - technologies
 *             properties:
 *               title:
 *                 type: string
 *                 description: Título del proyecto.
 *                 example: Desarrollo Web
 *               description:
 *                 type: string
 *                 description: Descripción básica del proyecto.
 *                 example: Lo mejor del mundo
 *               technologies:
 *                 type: string
 *                 description: Tecnologías utilizadas en el proyecto.
 *                 example: Js, Ts, Node y React
 *     responses:
 *       201:
 *         description: Proyecto creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Project created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       description: ID único del proyecto.
 *                       example: 1
 *                     title:
 *                       type: string
 *                       description: Título del proyecto.
 *                       example: Desarrollo web
 *                     description:
 *                       type: string
 *                       description: Descripción del proyecto.
 *                       example: Lo mejor del mundo
 *                     technologies:
 *                       type: string
 *                       description: Tecnologías del proyecto.
 *                       example: Js, Ts, Node y React
 *                     user_id:
 *                       type: integer
 *                       description: ID del usuario autenticado asociado al proyecto.
 *                       example: 1
 *       400:
 *         description: Faltan campos obligatorios.
 *       401:
 *         description: Token no enviado, inválido o expirado.
 *       409:
 *         description: El usuario ya tiene un proyecto con el mismo título.
 */
projectsRouter.post("/", authMiddleware, validateCreateProject, createProject)