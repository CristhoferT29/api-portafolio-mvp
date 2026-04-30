import * as projectService from '../services/project.service.js'

export const createProject = async (req, res) => {
    const { title, description, technologies } = req.body;
    const user_id = req.user.id
    console.log({ user_id })
    try {
        const project = await projectService.createProject({ title, description, technologies, user_id })

        return res.status(201).json({
            message: "Project created sucessfully",
            data: project
        })
    } catch (e) {

        if (e.code === "23505") {
            return res.status(409).json({
                message: "Proyect already exists"
            });
        }

        return res.status(e.status || 500).json({
            message: e.message || "Internal Server Error"
        })
    }
}