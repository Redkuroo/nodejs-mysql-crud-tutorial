import mysql from 'mysql2/promise';

//1 to connect to mysql server

const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Redkuro_02",
   database: "mysql_db",
});

console.log("Connected to MySQL server");


//2 we need to create a db

/*await db.execute("create database mysql_db")
console.log(await db.execute("show databases"));*/

//3 create a table

/*await db.execute(`CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE
);
`);*/
//4 perform CRUD operations
//4.1create

/*await db.execute(`INSERT INTO users (username, email) VALUES
('john_doe', 'john_doe@example.com')`);*/


//insert multiple records
/*const values =[
    ['alice', 'alice@example.com'],
    ['bob', 'bob@example.com'],
    ['charlie', 'charlie@example.com']
];

await db.query("INSERT INTO users(username, email) VALUES ? ", [values]);*/
//4.2Read

const rows = await db.execute(`SELECT * FROM users`);
console.log(rows);

//4.3Update

/*try{
const[rows] = await db.execute("update users set username = 'js' where email ='bob@example.com'")

console.log("user updated successfully",rows);
}
catch(err){
    console.error("Error updating user:", err);} */

//4.4Delete


try{
const[rows] = await db.execute("delete from users  where email ='bob@example.com'")


}
catch(err){
    console.error("Error deleting user:", err);} 