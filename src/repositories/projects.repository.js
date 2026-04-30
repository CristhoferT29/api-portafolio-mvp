import { pool } from "../config/db.js";

export const findProjectByTitleAndUser = async ({ id, title }) => {
    const result = await pool.query(`SELECT * FROM projects where user_id = $1 AND title = $2`, [id, title]);
    return result.rows[0];
}


export const createProject = async ({ title, description, technologies, user_id }) => {
    const result = await pool.query(`
        INSERT INTO projects (title, description, technologies, user_id) 
        values ($1, $2, $3, $4)
        RETURNING id, title, description, technologies, user_id`
        , [title, description, technologies, user_id])

    return result.rows[0]
}