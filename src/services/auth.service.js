import * as userRepository from "../repositories/users.repository.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";


export const login = async (data) => {
    const user = await userRepository.findUserByEmail(data.email);
    console.log(user)
    if (!user) {
        const error = new Error("Invalid Credentials");
        error.status = 401;
        throw error
    }

    const isMatch = await bcrypt.compare(data.password, user.password);

    if (!isMatch) {
        const error = new Error("Invalid Credentials");
        error.status = 401;
        throw error
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" })

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
        }
    };
}