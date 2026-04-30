import { Pool } from 'pg';
process.loadEnvFile('.env')

export const pool = new Pool({
    user: process.env.USER_DB,
    password: process.env.PASSWORD,
    host: process.env.HOST,
    port: process.env.PORT_DB,
    database: process.env.DATABASE_NAME
})
try {
    await pool.query(`SELECT 1`)
    console.log(`Conectado a la BD`);
} catch (e) {
    console.log(`Error al conectarse a la BD: ${e}`);
}