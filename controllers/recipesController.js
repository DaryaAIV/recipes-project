const fs = require('fs').promises;
const path = require('path');
const filePath = path.join(__dirname, '../data/recipes.json');

async function readRecipes() {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

async function writeRecipes(recipes) {
    await fs.writeFile(filePath, JSON.stringify(recipes, null, 2), 'utf8');
}

async function getRecipes(req, res, next) {
    try {
        let recipes = await readRecipes();
        const { difficulty, maxCookingTime, search } = req.query;
        if (difficulty) {
            recipes = recipes.filter(r => r.difficulty === difficulty);
        }
        if (maxCookingTime) {
            recipes = recipes.filter(r => r.cookingTime <= Number(maxCookingTime));
        }
        if (search) {
            const searchTerm = search.toLowerCase();
            recipes = recipes.filter(r => r.title.toLowerCase().includes(searchTerm) || r.description.toLowerCase().includes(searchTerm));
        }
        res.status(200).json(recipes);
    } catch (error) {
        next(error);
    }
}

async function getRecipeById(req, res, next) {
    try {
        const recipes = await readRecipes();
        const recipe = recipes.find(r => r.id == req.params.id);

        if (!recipe) {
            const error = new Error("Recipe not found");
            error.status = 404;
            return next(error);
        }
        res.status(200).json(recipe);
    } catch (error) {
        next(error);
    }
}

async function addRecipe(req, res, next) {
    try {
        const recipes = await readRecipes();
        const newId = recipes.length > 0 ? Number(recipes[recipes.length - 1].id) + 1 : 1;
        const newRecipe = {
            id: newId,
            ...req.body,
            createdAt: new Date().toISOString()
        };
        recipes.push(newRecipe);
        await writeRecipes(recipes);
        res.status(201).json(newRecipe);
    } catch (error) {
        next(error);
    }
}

async function updateRecipe(req, res, next) {
    try {
        const recipes = await readRecipes();
        const index = recipes.findIndex(r => r.id == req.params.id);
        if (index === -1) {
            const error = new Error("Recipe not found");
            error.status = 404;
            return next(error);
        }
        recipes[index] = {
            ...recipes[index],
            ...req.body
        };
        await writeRecipes(recipes);
        res.status(200).json(recipes[index]);
    } catch (error) {
        next(error);
    }
}

async function deleteRecipe(req, res, next) {
    try {
        const recipes = await readRecipes();
        const index = recipes.findIndex(r => r.id == req.params.id);
        if (index === -1) {
            const error = new Error("Recipe not found");
            error.status = 404;
            return next(error);
        }
        recipes.splice(index, 1);
        await writeRecipes(recipes);
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}

async function getRecipeStats(req, res, next) {
    try {
        const recipes = await readRecipes();
        const totalRecipes = recipes.length;
        if (totalRecipes === 0) {
            return res.status(200).json({
                totalRecipes: 0,
                avgCookingTime: 0,
                byDifficulty: { easy: 0, medium: 0, hard: 0 }
            });
        }
        const totalCookingTime = recipes.reduce((sum, r) => sum + r.cookingTime, 0);
        const avgCookingTime = totalCookingTime / totalRecipes;
        const byDifficulty = {
            easy: recipes.filter(r => r.difficulty === 'easy').length,
            medium: recipes.filter(r => r.difficulty === 'medium').length,
            hard: recipes.filter(r => r.difficulty === 'hard').length
        };
        res.status(200).json({
            totalRecipes,
            avgCookingTime,
            byDifficulty
        });
    } catch (error) {
        next(error);
    }
}
module.exports = {
    getRecipes,
    getRecipeById,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    getRecipeStats
};