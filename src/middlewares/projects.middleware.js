

export const validateCreateProject = async (req, res, next) => {
    const { title, description, technologies } = req.body;

    if (!title?.trim() || !description?.trim(), !technologies?.trim()) {
        return res.status(400).json({
            message: "title, description and technologies are required"
        })
    }

    next();
}