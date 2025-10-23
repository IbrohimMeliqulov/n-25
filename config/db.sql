-- Active: 1740466759548@@127.0.0.1@5432@post_db
CREATE DATABASE post_db

CREATE TABLE products  (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    price INT
);