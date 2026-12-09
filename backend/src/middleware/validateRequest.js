import { AppError } from "../utils/AppError.js";

/**
 * Validate req.body using a synchronous validator returning an error string or null.
 */
export function validateBody(validator) {
  return (req, res, next) => {
    const errorMessage = validator(req.body);
    if (errorMessage) {
      return next(new AppError(errorMessage, 400));
    }
    next();
  };
}
