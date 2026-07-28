function recipeValidation(req, res, next) {
    const { title, description, ingredients, instructions, cookingTime, servings, difficulty } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length < 3 || title.trim().length > 100) {
        const error = new Error("Title is required, must be a string, and between 3 and 100 characters.");
        error.status = 400;
        return next(error);
    }

    if (!description || typeof description !== 'string' || description.trim().length < 10 || description.trim().length > 500) {
        const error = new Error("Description is required, must be a string, and between 10 and 500 characters.");
        error.status = 400;
        return next(error);
    }

    if (!Array.isArray(ingredients) || ingredients.length < 1) {
        const error = new Error("Ingredients is required and must be an array with at least 1 item.");
        error.status = 400;
        return next(error);
    }

    if (!Array.isArray(instructions) || instructions.length < 1) {
        const error = new Error("Instructions is required and must be an array with at least 1 item.");
        error.status = 400;
        return next(error);
    }

    if (typeof cookingTime !== 'number' || cookingTime <= 0) {
        const error = new Error("Cooking time is required and must be a positive number.");
        error.status = 400;
        return next(error);
    }

    if (typeof servings !== 'number' || servings <= 0 || !Number.isInteger(servings)) {
        const error = new Error("Servings is required and must be a positive integer.");
        error.status = 400;
        return next(error);
    }

    const validDifficulties = ['easy', 'medium', 'hard'];

    if (!difficulty || !validDifficulties.includes(difficulty)) {
        const error = new Error("Difficulty is required and must be one of: easy, medium, hard.");
        error.status = 400;
        return next(error);
    }

    next();
}

module.exports = { recipeValidation };