import pool from "../config/database.js";

async function getAll(req, res) {
    try {
        let { rows } = await pool.query("SELECT * FROM player_team ")
        if (!rows.length) {
            return res.status(200).send({ message: "Not found!" })
        }
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

async function create(req, res) {
    try {
        let { player_id, team_id } = req.body
        let { rows } = await pool.query("INSERT INTO player_team (player_id, team_id) VALUES($1, $2)", [player_id, team_id])
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

async function remove(req, res) {
    try {
        let { id } = req.params
        let { rows } = await pool.query("DELETE FROM player_team WHERE id=$1 returning *", [id])
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

export {getAll, create, remove}
