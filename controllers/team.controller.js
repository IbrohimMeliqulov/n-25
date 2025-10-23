import pool from "../config/database.js";
import { teamValidation } from "../validations/team.validation.js";

async function getAll(req, res) {
    try {
        let { rows } = await pool.query(`SELECT player.name AS playerName, player.surename AS playerSurename, player.age AS playerAge, 
            player.salary AS playersalary, player.transfer_fee AS playerTransferFee, player.position AS playerPosition,
            team.name AS teamName, team.founded_year AS foundedYear, team.coach AS teamCoach, team.rank AS teamRank
            FROM player_team 
            INNER JOIN player ON player_team.player_id=player.id
            INNER JOIN team ON player_team.team_id=team.id`)
        if (!rows.length) {
            return res.status(200).send({ message: "Not found!" })
        }
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

async function getTeamsByPlayer(req, res) {
    try {
        let { player_id } = req.params
        let { rows } = await pool.query(`
            SELECT team.name AS teamName, team.founded_year AS teamFoundedYear, team.coach AS teamCoach, team.rank AS teamRank
            FROM player_team
            INNER JOIN team ON player_team.team_id=team.id 
            WHERE player_team.player_id=$1
        `, [player_id])
        res.status(200).send({data: rows})
    } catch (error) {
        console.log(error.message);
    }
}

async function getOne(req, res) {
    try {
        let { id } = req.params
        let { rows } = await pool.query("SELECT * from team where id=$1", [id])
        if (!rows) {
            return res.status(200).send({ message: "Not found!" })
        }
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

async function create(req, res) {
    try {
        let { name, founded_year, coach, rank } = req.body
        let { error } = teamValidation(req.body)
        if (error) {
            res.status(400).send(error.details[0].message)
        }
        let { rows } = await pool.query("INSERT INTO team (name, founded_year, coach, rank) VALUES($1, $2, $3, $4)", [name, founded_year, coach, rank])
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

async function update(req, res) {
    try {
        let { id } = req.params
        let data = req.body

        let keys = Object.keys(data)
        let values = Object.values(data)

        let query = keys.map((key, index) => key += ` =$${index + 1}`)
        let { rows } = await pool.query(`UPDATE team SET ${query.join(',')} WHERE id=$${keys.length + 1} RETURNING *`, [...values, id])
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

async function remove(req, res) {
    try {
        let { id } = req.params
        let { rows } = await pool.query("DELETE FROM team WHERE id=$1 RETURNING *", [id])
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

export { getAll, getOne, create, update, remove, getTeamsByPlayer }
