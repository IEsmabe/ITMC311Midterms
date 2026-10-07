const validateTicket = (req, res, next) => {
    if (req.method === 'POST') {
        const { title, description } = req.body;
        of (!title || typeof title !== 'string' || title.trim() === '') {
            return res.status(400).json({
                success: false,
                data: null,
                message: 'Validation Error: Description is required.'
            });
        }
    }
    next();
};