const db = require('../config/firebase');

// GET/users - REtrieve/Read all the users 
const getUsers = async (req, res) => {
    try {
        //retrieving all the records from the firebase
        const snapshot = await  db.collection('users').get();

        const users = [];

        //taking the document from firebase and converting into an array
        snapshot.forEach((doc) => {
            users.push({
                id: doc.id,
                ...doc.data()
            });
        });

        //if successful
        res.status(200).json({
            data: users
        });

    } catch (error) {
        //in case of an error, displaying the error message
        res.status(500).send('Trouble retrieving users', error);
    }
};

// POST/users - create a new user

const createUser = async (req, res) => {
    try{
        //taking specific values from the request body
        const { name, username, email, address} = req.body;

        // in case either name or email or username or address are missing
        if(!name || !email || !username || !address) {
            return res.status(400).send('Name, UserName, email and address are all required');
        }

        //creating a new object called userr
        const user = { name, username, email, address };

        //taking the user object and creating a new record in the firbase 'users' collection
        const docRef = await db.collection('users').add(user);

        //status message in case of success
        res.status(201).send('User Created successfully');

    } catch (error) {
        //in case of an error, displaying the error message
        res.status(500).json('Trouble creating user', error);
    }
};

// PUT/users  - upadte user information
const updateUser = async (req, res) => {
    try {
        const { id } = req.params; //from the url
        const { name, username, email, address} = req.body; //sent in the body of the request

        // to find user with "id" in the "users" colleciton
        const userRef = db.collection("users").doc(id);
        const userDoc = await userRef.get();

        //check if the user we are trying to update exists in the first place
        if(!userDoc.exists){
            return res.status(404).send('User not found');
        }

        if(!name || !username || !email || !address) {
            return res.status(400).send('All fields required');
        }

        //updating the new record
        await userRef.update({ name, username, email, address });

        //in case of success
        res.status(200).json('User updated successful');

    } catch (error) {
        //in case of an error, displaying the error message
        res.status(500).send('Trouble updating user', error);
    }
};

// DEL/users - deletes a user 
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        
        // to find user with "id" in the "users" colleciton
        const userRef = db.collection('users').doc(id);
        const userDoc = await userRef.get();

        //check if the record exists in the first place
        if(!userDoc.exists) {
            return res.status(404).send('User does not exist');
        }

        //to delete the record
        await userRef.delete();

        //if successful, the success message:
        res.status(200).send('User deleted successfully');

    } catch (error) {
        res.status(500).send('Failed to eliminate user', error);
    }
};

module.exports = { getUsers, createUser, updateUser, deleteUser };