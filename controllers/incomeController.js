const db = require('../config/firebase');

//GET/income - to read all income records
const getIncome = async (req, res) => {
    try {
        //retrieving all the records from the firebase
        const snapshot = await db.collection("income").get();

        const income = [];

        //taking the document from firebase and converting into an array
        snapshot.forEach((doc) => {
            income.push({
                id: doc.id,
                ...doc.data()
            });
        });

        //if successful
        res.status(200).json({
            data: income
        });

    } catch (error) {
        res.status(500).send('Failed to retrieve income records', error);
    }
};

//POST/income - to create a new income record
const createIncome = async (req, res) => {
    try{
        //taking specific values from the request body
        const { wages, secondaryIncome, interest, supportPayment, others } = req.body; 

        //check if any field is missing
        if( wages === undefined || secondaryIncome === undefined || interest === undefined || supportPayment === undefined || others === undefined ) {
            return res.status(400).send('Every field is required');
        }

        //creating a new object called incoem
        const income = { wages, secondaryIncome, interest, supportPayment, others };

        //taking the income object and creating a new record in the firbase 'income' collection
        const docRef = await db.collection("income").add(income);

        //if successful, the status message:
        res.status(201).send('Income record created successfully');

    } catch (error) {
        res.status(500).send('Failed to create a new income record', error);
    }
};

// PUT/income - to update an income record
const updateIncome = async (req, res) => {
    try {
        const { id } = req.params; //route parameter extracted from URL

        const { wages, secondaryIncome, interest, supportPayment, others } = req.body; //taking specific values from the request body
        
        //to find a specific record and retrieve it
        const incomeRef = db.collection("income").doc(id);
        const incomeDoc = await incomeRef.get();

        //check if the record exists
        if(!incomeDoc.exists){
            return res.status(404).send('Income record not found')
        }

        //check if any field is missing
        if( wages === undefined || secondaryIncome === undefined || interest === undefined || supportPayment === undefined || others === undefined) {
            return res.status(400).send('All incnome fields are required');
        }

        //update the record
        await incomeRef.update({ wages, supportPayment, secondaryIncome, interest, others});

        //if successful:
        res.status(200).send('Income updated successfully');

    } catch (error) {
        res.status(500).send('Failed to update uncome record ', error);
    }
};

// DEL/income - to delete an income record
const deleteIncome = async (req, res) => {
    try {
        const { id } = req.params //route parameter extracted from URL

        //to find that specific record and retrieve it 
        const incomeRef = db.collection('income').doc(id);
        const incomeDoc = await incomeRef.get();

        //check if the record exists in the first place
        if(!incomeDoc.exists){
            res.status(404).send('Record not found');
        }

        //to delete the record 
        await incomeRef.delete();

        //if successful
        res.status(200).send('Income record deleted successfully');
    } catch (error) {
        res.status(500).send('Failed to delete income record', error);
    }
};

module.exports = { getIncome, createIncome, updateIncome, deleteIncome };