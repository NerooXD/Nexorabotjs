const mysql = require('mysql2');

const CreatePool = async () => {
    const pool = mysql.createPool({
        host: process.env.mysqlhost,
        user: process.env.mysqluser,
        password: process.env.mysqlpass,
        database: process.env.mysqldatabase,
        waitForConnections: false,
        connectionLimit: 200,
        queueLimit: 0
    });

    return pool
}

module.exports = {
    CreatePool
};