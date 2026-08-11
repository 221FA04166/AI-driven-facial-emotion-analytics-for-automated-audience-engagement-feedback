var config = {
    "local": require("./json/local")
};

var env = 'local';
var debug = false;
process.argv.forEach(function (val, index, array) {
    if (val.indexOf('--env=') > -1) {
        env = val.replace('--env=', '');
    } else if (val.indexOf('--debug') > -1) {
        debug = true
    }
});

if (config[env]) {
    config[env].env = env;
    config[env].debug = debug;
    module.exports = config[env];
} else {
    config['local'].debug = debug;
    module.exports = config['local'];
}
