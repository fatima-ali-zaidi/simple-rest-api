*Simple REST API - assignment*

    this project is a simple rest api, built using Node.js, Express and Firebase(Firestore). It allows users to create, retrieve, update and delete records for users, income and expenses
    The aim of this project was to demonstrate backend development concepts of RESTful CRUD operations, routing, controllers, database integration and error handling. 

*List of Technologies Used*

    The technologies used are as follows:
    1. Node.js
    2. Express.js
    3. Firebase Admin SDK
    4. Firebase Firestore
    5. dotenv
    6. nodemon
    7. Thunder Client for API testing

*STRUCTURE*

simple-rest-api/ 
│ 
├── config/ 
│ └── firebase.js 
│ 
├── controllers/ 
│ ├── userController.js 
│ ├── incomeController.js 
│ └── expenseController.js 
│ 
├── routes/ 
│ ├── userRoutes.js 
│ ├── incomeRoutes.js 
│ └── expenseRoutes.js 
│ 
├── .env 
├── .gitignore 
├── firebase-service-account.json 
├── package.json 
├── package-lock.json 
└── server.js

*INSTALLATION*
    1. Clone the repository.
        git clone YOUR_GITHUB_REPOSITORY_URL
    2. Open the project folder.
        cd simple-rest-api
    3. Install the required dependencies.
        npm install

*FIREBASE SETUP*
    
    Firebase Firestore was used as the database. to create one:
    1. Create a Firebase Project
    2. Create a Firestore Database
    3. Go to the Project Settings
    4. Open the Service Account tab
    5. Generate a new private key
    6. Rename the downloaded file to: firebase-service-account.json
    7. Place the file in the root folder of the project
    
    for security and privacy reasons, do not upload the firebase service account file online

*ENVIRONMENT VARIABLES*

    The project uses dotenv file to manage environment variables. 
    Create a .env file in the root folder
    The .env file should also not be uploaded online, i.e. GitHub.

*RUNNING THE APPLICATION*

    To run the project:
        npm start
    To run the project using nodemon: 
        npm run dev
    The server will run at: http//localhost:3000

*Available Endpoints*

*Home:*

    GET/ Displays information about the API and available endpoints.

*Users:*

    GET /users
    POST /users
    PUT /users/:id
    DELETE /users/:id

*User records contain:*

    name
    email
    username
    address

*Example user:*

    {
    "name": "John Smith",
    "email": "john@example.com",
    "username": "johnsmith",
    "address": "123 Main Street"
    }

*Income*

    GET /income
    POST /income
    PUT /income/:id
    DELETE /income/:id

*Income records contain:*

    wages
    secondaryIncome
    interest
    supportPayment
    others

*Example income record:*

    {
    "wages": 1400,
    "secondaryIncome": 700,
    "interest": 120,
    "supportPayment": 40,
    "others": 100
    }

*Expenses*

    GET /expenses
    POST /expenses
    PUT /expenses/:id
    DELETE /expenses/:id

*Expense records contain the following categories:*

    savings
    paymentObligations
    insurance
    housing
    utilities
    personal

*Example expense record:*

    {
    "savings": {
        "RRSP": 1000,
        "investmentSavings": 4000,
        "longTermSavings": 5000,
        "bonds": 200,
        "others": 500
    },
    "paymentObligations": {
        "creditCard": 500,
        "loan": 600,
        "vehicleLease": 200,
        "lineOfCredit": 1000
    },
    "insurance": {
        "lifeInsurance": 400,
        "healthInsurance": 600,
        "others": 300
    },
    "housing": {
        "rent": 600,
        "rentInsurance": 400,
        "storageAndParking": 500,
        "utilities": 200,
        "maintenance": 100
    },
    "utilities": {
        "phone": 600,
        "internet": 300,
        "water": 400,
        "heat": 100,
        "electricity": 400,
        "cable": 200,
        "others": 150
    },
    "personal": {
        "transportation": 50,
        "clothing": 60,
        "giftsFamily": 40,
        "personalGrooming": 100,
        "diningOut": 300,
        "hobbies": 200,
        "others": 60
    }
    }

*TESTING*

    The API can be tested using Thunder Client extention in Visual Studio Code. Ensure the server is running before sending requests

*SECURITY*

    The following files are included in .gitignore and should not be uploaded online.
        node_modules/
        .env
        firebase-service-account.json
    to protect yoru credentials