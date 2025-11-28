import express from 'express';
import mysql from 'mysql2/promise';


const app = express(); // Changed from 'index' to 'app' (conventional)

app.use(express.json()); // parse JSON request body

let db;

// Connect to MySQL with error handling
try {
  db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Redkuro_02",
    database: "mysql_db",
  });
  console.log("Connected to MySQL");
} catch (err) {
  console.error("Database connection failed:", err);
  process.exit(1);
}

// ------------------ CRUD ROUTES ------------------

// 1️⃣ READ all users
app.get("/users", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2️⃣ CREATE a new user
app.post("/users", async (req, res) => {
  const { username, email } = req.body;
  
  // Validate input
  if (!username || !email) {
    return res.status(400).json({ error: "Username and email are required" });
  }
  
  try {
    const [result] = await db.execute(
      "INSERT INTO users(username, email) VALUES(?, ?)",
      [username, email]
    );
    res.status(201).json({ 
      message: "User created", 
      id: result.insertId,
      username,
      email
    });
  } catch (err) {
    console.error("Create error:", err);
    res.status(400).json({ error: err.message });
  }
});

// 3️⃣ UPDATE a user by ID
app.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { username, email } = req.body;
  
  // Validate input
  if (!username || !email) {
    return res.status(400).json({ error: "Username and email are required" });
  }
  
  try {
    const [result] = await db.execute(
      "UPDATE users SET username = ?, email = ? WHERE id = ?",
      [username, email, id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    
    res.json({ 
      message: "User updated", 
      affectedRows: result.affectedRows,
      id,
      username,
      email
    });
  } catch (err) {
    console.error("Update error:", err);
    res.status(400).json({ error: err.message });
  }
});

// 4️⃣ DELETE a user by ID
app.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.execute("DELETE FROM users WHERE id = ?", [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    
    res.json({ message: "User deleted", affectedRows: result.affectedRows });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(400).json({ error: err.message });
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});