const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const SECRET = "mysecretkey";

// Login API
app.post("/login", (req, res) => {

const { username } = req.body;

let user;

if(username === "admin"){

user = {
id: 1,
name: "Admin",
role: "admin"
};

}

else{

user = {
id: 2,
name: "User",
role: "user"
};

}

const token = jwt.sign(user, SECRET);

res.json({
message: "Login Successful",
token: token
});

});

// Verify Token Middleware
function verifyToken(req, res, next){

const token = req.headers.authorization;

if(!token){
return res.send("Token Required");
}

jwt.verify(token, SECRET, (err, decoded)=>{

if(err){
return res.send("Invalid Token");
}

req.user = decoded;

next();

});

}

// Role Verification Middleware
function verifyRole(role){

return(req,res,next)=>{

if(req.user.role !== role){

return res.send("Access Denied");

}

next();

};

}

// Admin Route
app.get("/admin",
verifyToken,
verifyRole("admin"),
(req,res)=>{

res.send("Welcome Admin");

});

// User Route
app.get("/user",
verifyToken,
verifyRole("user"),
(req,res)=>{

res.send("Welcome User");

});

app.listen(3000, ()=>{

console.log("Server Running on Port 3000");

});