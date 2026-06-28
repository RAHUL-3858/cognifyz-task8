const cron = require("node-cron");

function startBackgroundJob() {

    // Runs every minute
    cron.schedule("* * * * *", () => {

        console.log("\n===============================");
        console.log("🕒 Background Job Executed");
        console.log("Time :", new Date().toLocaleString());
        console.log("Status : Server is running smoothly.");
        console.log("===============================\n");

    });

    console.log("✅ Background Job Scheduler Started");

}

module.exports = startBackgroundJob;