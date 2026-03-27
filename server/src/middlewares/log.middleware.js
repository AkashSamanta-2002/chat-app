import fs from "fs/promises";

const getAllRequests = () => {
  return async (req, res, next) => {
    const log = `${req.method} - ${req.originalUrl}\n`;
    try {
        await fs.appendFile("./log.txt", log);
    } catch (err) {
        console.error("FS Error:", err);
    }
    next();
  };
};

export default getAllRequests;
