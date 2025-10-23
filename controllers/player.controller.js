import pool from "../config/database.js";
import { playerValidation } from "../validations/player.validation.js";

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

async function getPlayersByTeam(req, res) {
    try {
        let { team_id } = req.params
        let { rows } = await pool.query(`
            SELECT player.name AS playerName, player.surename AS playerSurename, player.age AS playerAge, player.salary AS playerSalary, 
            player.transfer_fee AS playerTransferFee, player.position AS playerPosition 
            FROM player_team
            INNER JOIN player on player_team.player_id=player.id
            WHERE player_team.team_id=$1
        `, [team_id])
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

async function getOne(req, res) {
    try {
        let { id } = req.params
        let { rows } = await pool.query("SELECT * FROM player WHERE id=$1", [id])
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
        let { name, surename, age, salary, transfer_fee, position } = req.body
        let { error } = playerValidation(req.body)
        if (error) {
            res.status(400).send(error.details[0].message)
        }
        let { rows } = await pool.query("INSERT INTO player (name, surename, age, salary, transfer_fee, position) VALUES($1, $2, $3, $4, $5, $6)", [name, surename, age, salary, transfer_fee, position])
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
        let { rows } = await pool.query(`UPDATE player SET ${query.join(',')} WHERE id=$${keys.length + 1} RETURNING *`, [...values, id])
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

async function remove(req, res) {
    try {
        let { id } = req.params
        let { rows } = await pool.query("DELETE FROM player WHERE id=$1 RETURNING *", [id])
        res.status(200).send({ data: rows })
    } catch (error) {
        console.log(error.message);
    }
}

export { getAll, getOne, create, update, remove, getPlayersByTeam }
