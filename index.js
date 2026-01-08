const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
app.set("view engine", "ejs");
const path = require("path");
app.set("views", path.join(__dirname, "/views"));
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
const { v4: uuidv4 } = require("uuid");

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'delta_app',
    password: 'AJNS99'
});
//For single user add
// let q = "INSERT INTO user (id , username , email , password ) VALUES (?,?,?,?)";
// let user = ["999", "cgh", "appp@gmail.com", "abcjkjkk"];

//for multiple user add
// let q = "INSERT INTO user (id, username, email, password ) VALUES ?";
// let user = [["990", "fghjf", "sjfjhwuffsjkh@gmail.com", "ishvkvfei974"], ["889", "pwpripkls", "jhgojoi395hjns4nf@gmail.com", "ehgdghieri8ujh8"],];   

//for bulk addition
let getRandomUser = () => {
    return [
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password(),
    ]
};

// let q = "INSERT INTO user (id, username, email, password ) VALUES ?";

// let data = [];
// for (let i = 1; i <= 100; i++) {
//     data.push(getRandomUser());
// }



//Creating Route using RESTful APIs and MySQL database




//home route

app.get("/", (req, res) => {
    let q = "SELECT count(*) FROM user";
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let count = result[0]["count(*)"];
            res.render("home.ejs", { count });
        });
    } catch (err) {
        console.log(err);
        res.send("Error");
    }
});

//show route

app.get("/user", (req, res) => {
    let q = `SELECT * FROM user`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            res.render("user.ejs", { result });
        });
    } catch (err) {
        console.log(err);
        res.send("Error");
    }
});

//Edit route
app.get("/user/:id/edit", (req, res) => {
    let { id } = req.params;
    let q = `SELECT * FROM user WHERE id='${id}'`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];
            res.render("edit .ejs", { user });
        });
    } catch (err) {
        console.log(err);
        res.send("Error");
    }
});

//update route
app.patch("/user/:id", (req, res) => {
    let { id } = req.params;
    let { password: formpswd, username: newUsername } = req.body;
    let q = `SELECT * FROM user WHERE id='${id}'`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];
            if (formpswd != user.password) {
                res.send("Wrong Password Entered");
            } else {
                let q2 = `UPDATE user SET username='${newUsername}' WHERE id='${id}'`;
                connection.query(q2, (err, result) => {
                    if (err) throw err;
                    res.redirect("/user");
                })
            }
        });
    } catch (err) {
        console.log(err);
        res.send("Error");
    }
});

//Add new 

app.get("/user/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/user", (req, res) => {
    let { username, email, password } = req.body;
    let id = uuidv4();
    let q = 'INSERT INTO user (id , username, email, password ) VALUES (?,?,?,?)';
    let data = [id, username, email, password];
    try {
        connection.query(q, data, (err, result) => {
            if (err) throw err;
            res.redirect("/user");
        });
    } catch (err) {
        console.log(err);
        res.send("Error");
    }
});


//Delete
app.delete("/user/:id", (req, res) => {
    let { id } = req.params;
    let q = `DELETE FROM user WHERE id=?`;
    try {
        connection.query(q, [id], (err, result) => {
            if (err) throw err;
            res.redirect("/user");
        });
    } catch (err) {
        console.log(err);
        res.send("Error");
    }
});


app.listen("8080", (req, res) => {
    console.log("listening to port 8080");
});

// try {
//     connection.query(q, [data], (err, result) => {
//         if (err) throw err;
//         console.log(result);
//     });
// } catch (err) {
//     console.log(err);
// }

// connection.end();



















































