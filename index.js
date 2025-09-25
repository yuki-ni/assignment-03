import express from "express";

const app = express();
const PORT = 3000;

let users = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public")); 

app.post("/signup", (req, res) => {
  const { firstname, lastname, email, birthdate, password, repassword } = req.body;

  if (!firstname || !lastname || !email || !birthdate || !password || !repassword) {
    return res.json({ message: "All fields are required" });
  }
  if (password !== repassword) {
    return res.json({ message: "Passwords do not match" });
  }
  if (users.find((u) => u.email === email)) {
    return res.json({ message: "Email already exists" });
  }

  users.push({ firstname, lastname, email, birthdate, password });
  res.json({ message: "Signup successful!" });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.json({ message: "Invalid email or password" });
  }

  res.json({ message: "Welcome back " + user.firstname });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
