// Custom Logger Middleware

const logger = (req, res, next) => {
    const currentTime = new Date().toLocaleString();

    console.log("==================================");
    console.log("Request Time :", currentTime);
    console.log("Method       :", req.method);
    console.log("URL          :", req.originalUrl);
    console.log("IP Address   :", req.ip);
    console.log("==================================");

    next();
};

module.exports = logger;