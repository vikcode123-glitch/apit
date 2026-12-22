import { ApiError } from "../utils/ApiError.js";

export function validate(validator) {
  return (req, res, next) => {
    try {
      const errors = validator(req);

      if (errors.length > 0) {
        return next(
          new ApiError(
            400,
            "Validation failed",
            errors
          )
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}