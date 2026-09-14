const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session')
const customer_routes = require('./router/auth_users.js').authenticated;
// console.log('customer_routes:', customer_routes);
const genl_routes = require('./router/general.js').general;

const app = express();

app.use(express.json());

app.use("/customer",session({secret:"fingerprint_customer",resave: true, saveUninitialized: true}))

// Middleware to check if the user is authenticated for protected routes
app.use("/customer/auth/*", function auth(req,res,next){
    if (req.session.authorization)
    {
        let token = req.session.authorization['accessToken'];
        //verify the JWT token generated for the session
        jwt.verify(token, "access", (err, user) => {
            if (!err) {
                req.user = user;
                next();//Moves on to the middleware
            } else {
                return res.status(403).json({ message: "User not authenticated" });
            }
        });
    } else {
        return res.status(403).json({ message: "User not logged in" });
    }
});
 
const PORT =5000;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT,()=>console.log("Server is running"));
