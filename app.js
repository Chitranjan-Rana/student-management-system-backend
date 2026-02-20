import express from 'express';
import route from './routes/routes.js';
import connectDB from './db/db.js';
import bodyParser from 'body-parser';
const DATABASEURL = 'mongodb://localhost:27017'
const app = express();
const port = 4000;



// ejs setup
app.set('views','./views');
app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: true }));

// databse connection
connectDB(DATABASEURL);

app.use('/', route);


app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});


