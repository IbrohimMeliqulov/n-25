-- Active: 1759236939102@@127.0.0.1@5432@odamlar
CREATE TABLE workers(
    id SERIAL PRIMARY KEY,
    name VARCHAR(150),
    role VARCHAR(120),
    salary REAL,
    department_id INT REFERENCES departments(id)
);

INSERT INTO workers(name,role,salary,department_id) VALUES
('Rahimov Sardor','Direktor',50000,1),
('Komilov Mansur','Buzgalter',20000,1),
('Salimov Botir','Dizayner',22000,2),
('Davronov Sobor','Marketolog',21000,3),
('Olimov Shokir','Dasturchi',25000,4),
('Vohidov Zohid','Dasturchi',24000,4),
('Qodirov Nosir','Dizayner',15000,2)

CREATE TABLE departments(
    id SERIAL PRIMARY KEY,
    name VARCHAR(120)
);

INSERT INTO departments(name) VALUES
('Rahbariyat'),
('Dizaynerlar'),
('Mareting'),
('Dasturchilar');


SELECT * FROM workers WHERE salary>(SELECT AVG(salary) FROM workers);

SELECT * from workers WHERE department_id=(SELECT department_id from workers where salary=(SELECT MAX(salary) from workers));


SELECT * FROM workers where department_id NOT IN(select DISTINCT department_id FROM workers);



CREATE TABLE products(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL CHECK (quantity>=0) 
);


CREATE TABLE sales(
    id SERIAL PRIMARY KEY,
    productId INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    price DECIMAL (10,2) NOT NULL,
    quantity INT NOT NULL CHECK (quantity>0),
    sale_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);