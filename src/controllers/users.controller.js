import * as UserService from "../services/users.service.js";

export const createUser = async (req, res) => {
    const data = req.body;
    try {
        const user = await UserService.createUser(data);
        return res.status(201).json({
            message: "User created sucessfully",
            data: user
        })
    } catch (e) {
        return res.status(e.status || 500).json({
            message: e.message || "Internal Server Error"
        });
    }
}