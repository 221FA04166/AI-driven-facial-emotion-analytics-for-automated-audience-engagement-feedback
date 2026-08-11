var Role = require('../models/roles');
var conf = require('../config');
const mongo = require('mongoose');
// const args = require('minimist')(process.argv.slice(2))


mongo.connect(conf.dbUrl, { useNewUrlParser: true })
mongo.set('useCreateIndex', true)


async function createRoles() {
	var Roles = [
	{
		"name": "Administrator",
		"type": "root",
		// "organization": "COVNIA"
	}
	]
	await Role.create(Roles, function (err, roles) {
		if (err) {
			console.log("Error in Roles creation", err)
		} else {
			console.log("Roles created")
			process.exit();
		}
	})
}



// if (args['dbupgrade'] === "roles") {
	createRoles();
// }