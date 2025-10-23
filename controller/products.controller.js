import pool from "../config/db.js";

const createProduct = async (req, res) => {
    try {
        const { name, price } = req.body

        const newProduct = await pool.query(
            "INSERT INTO products (name, price) VALUES($1, $2) RETURNING *", [name, price]
        )

        console.log(newProduct);

    } catch (error) {
        console.log(error);
    }
}

export { createProduct }