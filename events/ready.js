const { ActivityType } = require("discord.js");
const mysqlfunc = require("../function/mysql.js");

global.mysqlStatus = false;
global.mysqlConnection;

module.exports = {
    name: 'ready',
    description: 'When Client Is Ready',
    once: true,
    async execute(client) {
        console.log("Client Ready");
        console.log(`[READY] Logged in as ${client.user.tag}`);

        try {
            global.mysqlConnection = await mysqlfunc.CreatePool();
            // Test connection (non-blocking if fails)
            try {
                await require("../TestFunction/mysql_test").TestConnection();
            } catch (e) {
                console.log("[MySQL Test] Skipped or failed:", e.message);
            }
        } catch (err) {
            console.log("[MySQL] Failed to create pool:", err.message);
        }
    }
};
