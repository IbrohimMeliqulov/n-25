CREATE TABLE departments(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100)
)


INSERT INTO departments(name)VALUES
('Rahbariyat'),
('Buxgalteriya'),
('Avtoservis'),
('Masterlar')


CREATE TABLE employess(
    int SERIAL PRIMARY KEY,
    name VARCHAR(250),
    department_id INT R EFERENCES departments(id)
)

 

INSERT INTO employess(name,department_id)
VALUES
('Rahimov Sardor',1),
('Komilov Mansur',2),
('Salimov Botir',1),
('Davronov Sobir',4),
('Olimov Shokir',3),
('Vohidov Zohid',4),
('Qodirov Nosir',1);