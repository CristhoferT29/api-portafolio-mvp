
export const validateCreateUserInfo = async (req, res, next) => {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password?.trim()) {
        return res.status(400).json({
            message: "Name, email and password are required"
        });
    }

    next();
}


export const validateUserLoginInfo = async (req, res, next) => {
    const { email, password } = req.body;

    if (!email?.trim() || !password?.trim()) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    next();
}