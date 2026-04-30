import bcrypt from 'bcrypt';
import * as userRepository from "../repositories/users.repository.js";


const SALT_ROUNDS = 10;

export const createUser = async (data) => {
    const userExist = await userRepository.findUserByEmail(data.email);
    console.log({ userExist })
    if (userExist) {
        const error = new Error("Email already exists");
        error.status = 409;
        throw error
    }

    const passwordHash = await bcrypt.hash(data.password, SALT_ROUNDS);

    const user = await userRepository.createUser({
        name: data.name,
        email: data.email,
        passwordHash
    })

    return user
}