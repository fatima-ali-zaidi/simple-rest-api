const db = require('../config/firebase');

// GET/expense - retrieve all expenses
const getExpenses = async (req, res) => {
    try {
        //retrieving all records from firebase
        const snapshot = await db.collection('expenses').get();

        const expenses = [];

        //taking the document form firebase and converting into an array
        snapshot.forEach((doc) => {
            expenses.push({
                id: doc.id,
                ...doc.data()
            });
        });

        //if successful:
        res.status(200).json({
            data: expenses
        });

    } catch (error) {
        res.status(500).send('Unable to retrieve expenses', error);
    }
};

// POST/expense - add a new expense
const createExpense = async (req, res) => {
    try {
        //taking specific values from req.body
        const { savings, paymentObligations, insurance, housing, utilities, personal } = req.body;

        //check if any field is missing
        if( savings === undefined || paymentObligations === undefined || insurance === undefined || housing  === undefined || utilities === undefined || personal === undefined ){
            return res.status(400).send("All expense categories are required");
        }

        //creating a new object called expense
        const expense = { savings, paymentObligations, insurance, housing, utilities, personal };

        //taking the new object and creating a new record in the "expenses" collection
        const docRef = await db.collection("expenses").add(expense);

        //if successful
        res.status(200).send('Expense record created successfully');

    } catch (error) {
        res.status(500).send('Unable to add a new expense', error);
    }
};

//PUT/expense - update an existing expense by id
const updateExpense = async (req, res) => {
    try {
        const { id } = req.params; //route params extracted from URL

        const { savings, paymentObligations, insurance, housing, utilities, personal } = req.body; //taking specific values from the request body

        //finding a specific record and retrieving it 
        const expenseRef = db.collection('expenses').doc(id);
        const expenseDoc = await expenseRef.get();

        //check if record exists
        if(!expenseDoc.exists){
            return res.status(404).send("Expense record does not exist");
        }

        if (!savings || !paymentObligations ||!insurance || !housing || !utilities ||!personal ) {
            return res.status(400).send("All expense categories are required");
        }

        
        const updatedExpense = { savings, paymentObligations, insurance, housing, utilities, personal };
        //update the expense record
        await expenseRef.update(updatedExpense);

        //if successful:
        res.status(200).send('Expense record successfully updated');

    } catch (error) {
        res.status(500).send('Unable to update an expense', error);
    }
};
//DEL/expense - delete in expense by id
const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params; // route parameters extracted from URL

        const expenseRef = db.collection("expenses").doc(id);
        const expenseDoc = await expenseRef.get();

        //check if the record exists
        if(!expenseDoc.exists){
            return res.status(404).send('Expense record not found');
        }

        //delete the record
        await expenseRef.delete();

        //if successful:
        res.status(200).send("Expense record deleted successfully");

    } catch (error) {
        res.status(500).send('Unable to delete an expense', error);
    }
};

module.exports = { getExpenses, createExpense, updateExpense, deleteExpense};