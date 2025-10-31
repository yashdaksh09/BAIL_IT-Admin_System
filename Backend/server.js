const express= require("express");
const mysql= require("mysql2");
const cors= require("cors");
const bcrypt= require("bcryptjs");
const { error } = require("console");
const port= 8321;


const app= express();
app.use(cors());
app.use(express.json());


//My SQL Connection

const db= mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "employee_auth"
});

db.connect(err=>{
    if(err){
        console.log("DB Connection Error", err);
    }else{
        console.log("My SQL Database Connected Successfully")
    }
})


// Admin Login API
app.post("/admin/login", (req, res) => {
  const { username, password } = req.body;
  const sql = "SELECT * FROM admin_users WHERE username = ?";

  db.query(sql, [username], async (error, results) => {
    if (error)
      return res.status(500).json({ error: "Database Error" });

    if (results.length === 0) {
      console.log("User not found");
      return res.status(401).json({ error: "User Not Found" });
    }

    const admin = results[0];
    if (admin.password !== password) {
      console.log("Invalid Password");
      return res.status(401).json({ error: "Invalid Password" });
    }

    console.log("Login Successfully");
    return res.json({
      success: true,
      message: "Login Successful",
      admin: {
        id: admin.id,
        username: admin.username,
      },
    });
  });
});



//Admin Register API
app.post("/admin/register", (req, res)=>{
    const {adminName, username, password}= req.body;
    console.log("Request Body: ", req.body)

    if(!adminName|| !username || !password){
        alert("AdminName, Username and Password is required ")
        return res.status(400).json({error: "Username and Password is required"});
    }

    // Check and FInd Admin Registered or Not
    const checkSql = 'SELECT * FROM admin_users WHERE username=?';
    db.query(checkSql, [username], (err, results)=>{
        if(err){
            console.log("Database Error")
            return res.status(500).json({error: "DB Error"})
        }
        if(results.length>0){
            console.log("Admin Already Exits")
            return res.status(400).json({error: "Admin Already Exits"})
        }

        //SQL Insert Code and run query on database
        const insertSql= 'INSERT INTO admin_users (adminName, username, password) VALUES (?,?,?)';
        db.query(insertSql, [adminName, username, password],(err2, results)=>{
            if(err2){
                console.log("Failed to register admin");
                return res.status(500).json({error: "Failed to register admin"});
            }

            res.json({success: true, message: "Admin Registered successfully"});
        });
    });
});



// Fetch All Employees Wallet

app.get("/admin/employees", (req, res)=>{
    const sql= 'SELECT * FROM employee_wallet';
    db.query(sql, (err, results)=>{
        if(err){
            return res.status(500).json({error: "DB Error"})
        }
        res.json(results);
    })
});

// TRANSACTION HISTORY
// app.get("/admin/transactions", (req, res) => {
//   const sql = "SELECT * FROM wallet_transactions ORDER BY created_at DESC";
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ error: "DB Error" });
//     res.json(results);
//   });
// });


// ✅ Check Wallet by Employee Code
app.get("/admin/check-wallet/:code", (req, res) => {
  const { code } = req.params;
  const sql = "SELECT * FROM employee_wallet WHERE employee_code = ?";

  db.query(sql, [code], (err, results) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ error: "Database query failed" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json({
      success: true,
      wallet: results[0],
    });
  });
});




// ✅ Route: Get all registered employees
app.get("/api/employees", (req, res) => {
  const query =
    "SELECT employee_code, employee_name, employee_department, employee_designation FROM employee_qr";
  db.query(query, (err, results) => {
    if (err) {
        console.log("Employees not fetching")
      console.error("Error fetching employees:", err);
      return res.status(500).json({ error: "Database query failed" });
    }
    res.json(results);
  });
});




app.listen(port, ()=>{
    console.log(`Server is running on: ${port}`)
})