import './config/db.js';
import express from "express";
import cors from 'cors';
import { router as usersRoutes } from './routes/users.routes.js';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.js'
import { authRouter } from './routes/auth.routes.js';
import { projectsRouter } from './routes/projects.routes.js';
const app = express();

const PORT = process.env.PORT || 3000;

const corsOptions = {
    origin: process.env.ORIGIN,
    methods: ['POST', 'GET', 'PUT', 'DELETE']
};


app.use(cors(corsOptions))
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use("/users", usersRoutes)
app.use("/auth", authRouter)
app.use("/projects", projectsRouter)



app.listen(PORT, () => {
    console.log(`Server listen on port ${PORT}`)
})