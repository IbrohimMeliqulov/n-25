import pkg from "pg"

const { Pool } = pkg

const pool = new Pool({
    user: "root",
    host: "localhost",
    database: "post_db",
    password: "0803",
    port: 5432
})

export default pool
