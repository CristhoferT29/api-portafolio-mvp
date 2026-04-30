import * as projectRepository from "../repositories/projects.repository.js"


export const createProject = async ({ title, description, technologies, user_id }) => {

    const projectExist = await projectRepository.findProjectByTitleAndUser({ id: user_id, title: title });
    if (projectExist) {
        const error = new Error("Project already exists");
        error.status = 409;
        throw error
    }

    const project = await projectRepository.createProject({ title, description, technologies, user_id })
    return project
}