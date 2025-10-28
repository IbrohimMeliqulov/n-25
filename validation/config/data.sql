-- Active: 1759236939102@@127.0.0.1@5432@my_db
CREATE DATABASE my_db;


CREATE TABLE users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(120),
    email VARCHAR(120) UNIQUE,
    password VARCHAR(120),
    date_of_birth DATE
);

