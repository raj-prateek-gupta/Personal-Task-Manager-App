const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false,
        });

        if (error) {
            return next({
                statusCode: 400,
                message: error.details,
            });
        }

        req.body = value;
        next();
    };
};

module.exports = validate;
