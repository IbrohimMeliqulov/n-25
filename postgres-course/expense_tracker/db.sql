-- CREATE TABLE if NOT exists users(
--     user_id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
--     first_name varchar(150),
--     email varchar(150),
--     last_name varchar(150),
--     password varchar(150),
--     phone_number varchar(150),
--     address varchar(150)
-- );


-- CREATE TABLE posts(
--     post_id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
--     title varchar(150),
--     content text,
--     slug varchar(150),
--     user_id int REFERENCES users(user_id)
-- );


-- CREATE TABLE comments(
--     comment_id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
--     content text,
--     post_id int REFERENCES posts(post_id),
--     user_id int REFERENCES users(user_id),
--     created_at TIMESTAMP DEFAULT now()
-- );



-- INSERT into users(first_name,email,last_name,password,phone_number,address)

-- VALUES('Ibrohim','ibrohim2003meliqulov@gmail.com','Meliqulov','root1234','+99897152625','tashkent'),
-- ('Behzodbek','behzodbek@gmail.com','Abdumutalov','root145663','+98923323232','Tashkent'),
-- ('Olimjon','olimjon@gmail.com','Murtazoyev','root78932','+79562332323','Russia')



-- INSERT into posts(title,content,slug,user_id)
-- VALUES('nima gaplar','tech form','kim yutdi?',1),
-- ('jimlik','adabiyot','asar',2),
-- ('sukunat','ona tili','yozish',3);



-- INSERT into comments(content,post_id,user_id)
-- VALUES('jahongashta',2,2),
-- ('musobaqa',1,1),
-- ('sokinlik',3,3);




select u.first_name,p.title,p.slug,c.content from users AS u
INNER JOIN posts p
ON u.user_id=p.post_id
INNER JOIN comments c
ON p.post_id=c.comment_id;