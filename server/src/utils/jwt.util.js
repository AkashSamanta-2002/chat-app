import jwt from 'jsonwebtoken';

export const setToken = ({_id}) => {
    const token = jwt.sign({
        _id
    }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRY_TIME })

    return token;
}

export const getUserFromToken = (token) => {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    return user;
}
