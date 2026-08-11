const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const session = require('express-session')
const RedisStore = require('connect-redis')(session)
const redis = require('redis')
const redisClient = redis.createClient()
const http = require('http');
const config = require('./config')
const authRouter = require('./routers/auth') 
const userRouter = require('./routers/user')
const organizationRouter = require("./routers/organisation")


//loading db
require('./db/mongoose')

const app = express();

//middlewares
app.use(cookieParser());
// app.set('trust proxy', 1)
app.use(session({
    secret: config.secret,
    resave: false,
    saveUninitialized: false,
    name: "secretname", 
    key: 'user_sid',
     cookie: {
      httpOnly: true,
      // secure: true,
      sameSite: true,
    },
    store: new RedisStore({ client: redisClient }),
}));



app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json())
app.use(authRouter)
app.use(userRouter)
app.use(organizationRouter)


//server creation
var server = http.createServer(app);


server.listen(config.port, () => console.log(`Server is running on port ${config.port}`));