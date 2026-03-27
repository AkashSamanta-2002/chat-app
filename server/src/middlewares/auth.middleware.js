import { asyncHandler } from '../utils/asyncHandler.util.js'
import { errorHandler } from '../utils/errorHandler.util.js'
import { getUserFromToken } from '../utils/jwt.util.js'

export const isAuthenticated = asyncHandler((req, res, next) => {
    const token = req.cookies?.token;

    // If no token return
    if(!token) {
        return next(new errorHandler("Invalid token", 404));
    }

    // Get user data
    const userDetails = getUserFromToken(token);

    // Again check
    if(!userDetails) {
        return next(new errorHandler("Invalid token", 404));
    }

    // Now set the user data to the req object
    req.user = userDetails;

    next();
})