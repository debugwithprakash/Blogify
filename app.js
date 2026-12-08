const express = require('express');
const app = express();

const connectMongoDB = require('./connection');
const PATH = require('path');
const PORT = process.env.PORT || 1600

const blogRoute = require('./routes/blog.routes');
const userRoute = require('./routes/user.routes');
const commentRoute = require('./routes/comment.routes')

const cookieParser = require('cookie-parser');

const {
    checkForAuthentication
} = require('./middleware/authentication.middleware');

require('dotenv').config();

// View Engine
app.set('view engine', 'ejs');
app.set('views', PATH.resolve('./views'));

// Built-in Middleware
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.json())

// Static Files
app.use(express.static(PATH.resolve('./public')));

// Authentication Middleware
app.use(checkForAuthentication);

app.use((req, res, next) => {
    res.locals.user = req.user
    next()
})

// Routes
app.use('/', blogRoute, commentRoute);
app.use('/user', userRoute);

// Database Connection & Server
connectMongoDB(process.env.MONGO_URL)
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server Started at PORT ${PORT}`);
        });
        console.log('MongoDB connected!');
    })
    .catch((error) => {
        console.log(error);
    });
