const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session')
const customer_routes = require('./router/auth_users.js').authenticated;
// console.log('customer_routes:', customer_routes);
const genl_routes = require('./router/general.js').general;
const SECRET = "access"; // Use this secret for signing and verifying

const app = express();

app.use(express.json());

app.use("/customer",session({secret:"fingerprint_customer",resave: true, saveUninitialized: true}))

// Middleware to check if the user is authenticated for protected routes
// jwt session wasn't working, so I added this middleware to check for the token in the Authorization header for routes that require authentication.
app.use("/customer/auth/*", function auth(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.slice(7); // Remove 'Bearer '
        // console.log('Received token:', token);
        jwt.verify(token, SECRET, (err, user) => {
            if (!err) {
                // console.log('Token verified, user:', user);
                req.user = user;
                next(); // Proceed to middleware or route handler
            } else {
                // console.log('JWT verify error:', err);
                return res.status(403).json({ message: "User not authenticated" });
            }
        });
    } else {
        // console.log('No authorization header or wrong format');
        return res.status(403).json({ message: "User not logged in" });
    }
});

const PORT =5000;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT,()=>console.log("Server is running"));
