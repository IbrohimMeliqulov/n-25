import pg from "pg"

const {Pool}=pg
const pool=new Pool({
    user:"postgres",
    database:"my_db",
    host:"localhost",
    password:"1234",
    port:5432
});

export default pool