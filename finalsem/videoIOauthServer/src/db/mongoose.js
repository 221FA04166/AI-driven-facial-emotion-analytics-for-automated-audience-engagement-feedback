const mongoose = require('mongoose');
const config = require('../config')

mongoose.connect(config.dbUrl,{
    useCreateIndex: true,
    useNewUrlParser: true,
    useUnifiedTopology: true
})

module.exports = mongoose.connection

