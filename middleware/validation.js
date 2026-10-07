const validateTicket = (req, res, next) => {
  if (req.method === 'POST') {
    const { title, description } = req.body;
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({
        success: false,
        data: null,
        message: 'Validation Error: Title is required.'
      });
    }
    if (!description || typeof description !== 'string' || description.trim() === '') {
      return res.status(400).json({
        success: false,
        data: null,
        message: 'Validation Error: Description is required.'
      });
    }
  }
  next();
};

const validateStatus = (req, res, next) => {
  if (req.method === 'PATCH') {
    const { status } = req.body;
    const allowedStatuses = ['open', 'in_progress', 'closed'];

    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        data: null,
        message: `Validation Error: Status must be one of: ${allowedStatuses.join(', ')}`
      });
    }
  }
  next();
};