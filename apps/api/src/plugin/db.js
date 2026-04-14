import { Pool } from "pg"
import { config } from "@shared/config"

const pool = new Pool({
    port: config.pg_port,
    host: config.pg_host,
    user: config.pg_user,
    database: config.pg_database,
    password: config.pg_password
});

// let client = null

// export async function query(sql, ...params) {
//     try {
//         client = await pool.connect()
//         const result = await client.query(sql, params)
//         return result
//     }
//     catch (error) { console.error(error); }

//     finally {
//         if (client) client.release()
//     }
// }


export async function query(sql, ...params) {
    const client = await pool.connect()

    try {
        const result = await client.query(sql, params)
        return result
    } catch (error) {
        console.error(error)
        throw error
    } finally {
        client.release()
    }
}