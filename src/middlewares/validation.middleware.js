const Validator = require("fastest-validator");
const v = new Validator();

module.exports = (schema) => {
    return (req, res, next) => {
        const toValidate = {};

        if (schema.query) toValidate.query = req.query;
        if (schema.params) toValidate.params = req.params;
        if (schema.body) toValidate.body = req.body;

        const check = v.compile(schema);
        const result = check(toValidate);

        if (result === true) {
            return next();
        }

        return res.status(400).json({
            success: false,
            message: "failed validation",
            data: result,
        });
    };
};
