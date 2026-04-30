import * as authService from '../services/auth.service.js';

export const login = async (req, res) => {
    try {
        const data = req.body;
        console.log({ data })
        const user = await authService.login(data)
        return res.status(200).json({
            message: "Login successful",
            data: user
        })
    } catch (e) {
        return res.status(e.status || 500).json({
            message: e.message
        })
    }
}