const express = require('express');
require("dotenv").config();

const db = require('./config/firebase');

//importing user, income and expense routes routes
const userRoutes = require('./routes/userRoutes'); 
const incomeRoutes = require('./routes/incomeRoutes'); 
const expenseRoutes = require('./routes/expenseRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

//middleware
app.use(express.json());

app.use('/users', userRoutes);
app.use('/income', incomeRoutes);
app.use('/expenses', expenseRoutes);

// to start the server
app.listen(PORT, () => {
    console.log(`Server started... listening on ${PORT}`)
});

// basic route for the home page
// GET / provides a description of the REST API and its available endpoint
app.get('/', (req, res) => {
    // res.send('Welcome to Project Assignment: Simple REST API');
     res.json({
         success: true,
         message: 'Simple REST API',
         endpoints: {
             users: "/users",
             expenses: "/expenses",
             income: "/income"
         }
    });
});
