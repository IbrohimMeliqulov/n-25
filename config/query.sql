-- Active: 1740466759548@@127.0.0.1@5432@footbal_team
CREATE DATABASE footbal_team

CREATE TABLE player(
    id SERIAL PRIMARY KEY,
    name VARCHAR(55) NOT NULL,
    surename VARCHAR(55) NOT NULL,
    age INTEGER NOT NULL,
    salary INTEGER NOT NULL,
    transfer_fee INTEGER NOT NULL,
    position VARCHAR(55) NOT NULL
);

CREATE TABLE team(
    id SERIAL PRIMARY KEY,
    name VARCHAR(55) NOT NULL,
    founded_year INTEGER NOT NULL, 
    coach VARCHAR(55) NOT NULL,
    rank INTEGER NOT NULL
);

CREATE TABLE player_team(
    id SERIAL PRIMARY KEY,
    player_id INTEGER REFERENCES player(id),
    team_id INTEGER REFERENCES team(id)
);


