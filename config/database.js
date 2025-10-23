import pkg from "pg"

const { Pool } = pkg

let pool = new Pool({
    host: 'localhost',
    database: 'footbal_team',
    password: '0803',
    user: 'postgres',
    port: 5432
})

export default pool;
