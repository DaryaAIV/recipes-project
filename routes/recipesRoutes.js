const express = require('express');
const {
    getRecipes,
    getRecipeById,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    getRecipeStats
} = require('../controllers/recipesController');
const { recipeValidation } = require('../middlewares/recipeValidation');
const router = express.Router();

router.get('/stats', getRecipeStats);

router.get('/', getRecipes);
router.post('/', recipeValidation, addRecipe);

router.get('/:id', getRecipeById);
router.put('/:id', recipeValidation, updateRecipe);    // עדכון מתכון קיים לפי ID (עובר אימות)
router.delete('/:id', deleteRecipe);

module.exports = router;