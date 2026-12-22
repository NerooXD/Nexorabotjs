// Simple MySQL connection test
async function TestConnection() {
    try {
        if (!global.mysqlConnection) {
            console.log("[MySQL Test] No connection pool available");
            return false;
        }
        const [rows] = await global.mysqlConnection.promise().query("SELECT 1 AS ok");
        console.log("[MySQL Test] Connection OK");
        global.mysqlStatus = true;
        return true;
    } catch (err) {
        console.log("[MySQL Test] Connection failed:", err.message);
        global.mysqlStatus = false;
        return false;
    }
}

module.exports = { TestConnection };
