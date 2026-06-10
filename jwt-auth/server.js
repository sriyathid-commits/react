const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const SECRET = "mysecret";

// Login API
app.post("/login", (req, res) => {

const user = {
id: 1,
name: "Admin"
};

const token = jwt.sign(user, SECRET);

res.json({ token });

});

// Verify Token Middleware
function verifyToken(req, res, next){

const token = req.headers.authorization;

if(!token){
return res.send("Token Required");
}

jwt.verify(token, SECRET, (err, decoded) => {

if(err){
return res.send("Invalid Token");
}

req.user = decoded;

next();

});

}

// Protected Route
app.get("/protected", verifyToken, (req, res) => {

res.send("Authorized Access Granted");

});

// Server Start
app.listen(3000, () => {

console.log("Server Running on Port 3000");

});