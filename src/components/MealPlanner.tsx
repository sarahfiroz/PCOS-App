import React, { useState } from 'react';
import { Utensils, Search, Plus, ShoppingCart, Bot, Info, Star, Clock, Heart, Zap, ChefHat, X, Package, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { VisuallyHidden } from './ui/visually-hidden';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { AIAvatarModal } from './meal/AIAvatarModal';
import { ingredientsDatabase, getIngredientByName, searchIngredients, type IngredientData } from './meal/ingredientData';

export function MealPlanner() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([
    'Quinoa', 'Salmon', 'Spinach', 'Avocado', 'Greek Yogurt'
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAIModal, setShowAIModal] = useState(false);
  const [selectedIngredientForAI, setSelectedIngredientForAI] = useState<IngredientData | null>(null);
  const [isLoading, setIsLoading] = useState<string | null>(null);
  
  // New state for the ingredient selection popup
  const [showIngredientPopup, setShowIngredientPopup] = useState(false);
  const [showRecipePopup, setShowRecipePopup] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState<any>(null);
  const [isGeneratingRecipe, setIsGeneratingRecipe] = useState(false);

  const filteredIngredients = searchTerm ? 
    searchIngredients(searchTerm) : 
    ingredientsDatabase;

  const toggleIngredient = (ingredientName: string) => {
    setIsLoading(ingredientName);
    
    // Add a small delay for visual feedback
    setTimeout(() => {
      setSelectedIngredients(prev => {
        const newIngredients = prev.includes(ingredientName)
          ? prev.filter(i => i !== ingredientName)
          : [...prev, ingredientName];
        
        return newIngredients;
      });
      setIsLoading(null);
    }, 300);
  };

  // Restore original ingredient click behavior - directly show AI modal
  const handleIngredientClick = (ingredientName: string) => {
    const ingredient = getIngredientByName(ingredientName);
    if (ingredient) {
      setSelectedIngredientForAI(ingredient);
      setShowAIModal(true);
    }
  };

  const generateRecipe = async () => {
    setIsGeneratingRecipe(true);
    setShowIngredientPopup(false);
    
    // Simulate AI recipe generation
    setTimeout(() => {
      const recipe = {
        name: `PCOS-Friendly ${selectedIngredients.slice(0, 2).join(' & ')} Bowl`,
        description: `A delicious and nutritious meal specifically designed for PCOS management using your selected ingredients.`,
        prepTime: '25 minutes',
        cookTime: '30 minutes',
        servings: 2,
        difficulty: 'Medium',
        ingredients: selectedIngredients.map(ingredient => {
          const data = getIngredientByName(ingredient);
          return {
            name: ingredient,
            amount: data?.category === 'Protein' ? '150g' : 
                   data?.category === 'Grain' ? '1 cup' :
                   data?.category === 'Vegetable' ? '2 cups' :
                   data?.category === 'Fruit' ? '1 medium' : '1 serving',
            notes: data?.pcosRating >= 4 ? 'Excellent for PCOS' : 
                   data?.pcosRating >= 3 ? 'Good for PCOS' : 'Use in moderation'
          };
        }),
        instructions: [
          `Prepare your ${selectedIngredients.filter(i => getIngredientByName(i)?.category === 'Protein')[0] || 'protein'} by seasoning with herbs and spices that support PCOS management.`,
          `Cook your ${selectedIngredients.filter(i => getIngredientByName(i)?.category === 'Grain')[0] || 'grains'} according to package instructions for optimal fiber content.`,
          `Sauté or steam your ${selectedIngredients.filter(i => getIngredientByName(i)?.category === 'Vegetable').join(' and ') || 'vegetables'} to retain maximum nutrients.`,
          `Combine all ingredients in a bowl, focusing on balanced portions to support hormonal balance.`,
          `Garnish with healthy fats and herbs for added flavor and PCOS benefits.`
        ],
        nutritionHighlights: [
          'Low glycemic index to help manage insulin resistance',
          'High fiber content supports digestive health',
          'Anti-inflammatory ingredients reduce PCOS symptoms',
          'Balanced macronutrients for sustained energy'
        ],
        pcosRating: Math.min(5, Math.round(selectedIngredients.reduce((sum, ing) => {
          const data = getIngredientByName(ing);
          return sum + (data?.pcosRating || 0);
        }, 0) / selectedIngredients.length))
      };
      
      setGeneratedRecipe(recipe);
      setIsGeneratingRecipe(false);
      setShowRecipePopup(true);
    }, 2000);
  };

  const weeklyMealPlan = {
    Monday: {
      breakfast: 'Quinoa Power Bowl with Greek Yogurt',
      lunch: 'Salmon Spinach Salad with Avocado',
      dinner: 'Grilled Chicken with Roasted Broccoli',
      snack: 'Almond & Blueberry Mix'
    },
    Tuesday: {
      breakfast: 'Spinach & Avocado Smoothie Bowl',
      lunch: 'Mediterranean Quinoa Salad',
      dinner: 'Baked Salmon with Sweet Potato',
      snack: 'Greek Yogurt with Almonds'
    },
    Wednesday: {
      breakfast: 'Protein-Rich Greek Yogurt Parfait',
      lunch: 'Chicken & Spinach Power Bowl',
      dinner: 'Quinoa Stir-fry with Broccoli',
      snack: 'Handful of Almonds'
    }
  };

  const getIngredientCardColor = (pcosRating: number) => {
    if (pcosRating >= 5) return 'from-green-400 to-emerald-500';
    if (pcosRating >= 4) return 'from-blue-400 to-cyan-500';
    if (pcosRating >= 3) return 'from-yellow-400 to-orange-500';
    if (pcosRating >= 2) return 'from-orange-400 to-red-500';
    return 'from-red-500 to-pink-600';
  };

  // Ingredient Selection Popup Component
  const IngredientSelectionPopup = () => (
    <Dialog open={showIngredientPopup} onOpenChange={setShowIngredientPopup}>
      <DialogContent className="max-w-md mx-auto bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 border-2 border-green-200">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <ChefHat className="w-6 h-6 text-green-600" />
            Ingredients Selected!
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            You have {selectedIngredients.length} PCOS-friendly ingredients ready
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Selected Ingredients Preview */}
          <div className="bg-white/70 rounded-xl p-4 border border-green-200">
            <h4 className="font-semibold text-gray-800 mb-3 text-center">Your Selection:</h4>
            <div className="flex flex-wrap gap-2 justify-center">
              {selectedIngredients.slice(-3).map((ingredient) => (
                <Badge key={ingredient} className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
                  {ingredient}
                </Badge>
              ))}
              {selectedIngredients.length > 3 && (
                <Badge variant="outline" className="border-gray-300">
                  +{selectedIngredients.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={generateRecipe}
              className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl shadow-lg"
            >
              <ChefHat className="w-5 h-5 mr-2" />
              Generate Meal Recipe
            </Button>

            <Button
              onClick={() => setShowIngredientPopup(false)}
              variant="outline"
              className="w-full h-12 border-2 border-green-300 text-green-700 hover:bg-green-50 font-semibold rounded-xl"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add More Ingredients
            </Button>
          </div>

          <p className="text-xs text-center text-gray-500">
            💡 You can always modify your selection later
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );

  // Recipe Generation Popup Component
  const RecipePopup = () => (
    <Dialog open={showRecipePopup} onOpenChange={setShowRecipePopup}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <ChefHat className="w-7 h-7 text-orange-600" />
            {generatedRecipe?.name}
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            {generatedRecipe?.description}
          </DialogDescription>
        </DialogHeader>

        {generatedRecipe && (
          <div className="space-y-6 py-4">
            {/* Recipe Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-white/70 rounded-xl border border-orange-200">
                <Clock className="w-5 h-5 mx-auto mb-1 text-orange-600" />
                <p className="text-sm font-semibold text-gray-800">{generatedRecipe.prepTime}</p>
                <p className="text-xs text-gray-600">Prep Time</p>
              </div>
              <div className="text-center p-3 bg-white/70 rounded-xl border border-orange-200">
                <Utensils className="w-5 h-5 mx-auto mb-1 text-orange-600" />
                <p className="text-sm font-semibold text-gray-800">{generatedRecipe.servings}</p>
                <p className="text-xs text-gray-600">Servings</p>
              </div>
              <div className="text-center p-3 bg-white/70 rounded-xl border border-orange-200">
                <Star className="w-5 h-5 mx-auto mb-1 text-orange-600" />
                <p className="text-sm font-semibold text-gray-800">{generatedRecipe.difficulty}</p>
                <p className="text-xs text-gray-600">Difficulty</p>
              </div>
              <div className="text-center p-3 bg-white/70 rounded-xl border border-orange-200">
                <Heart className="w-5 h-5 mx-auto mb-1 text-orange-600" />
                <div className="flex justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < generatedRecipe.pcosRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-xs text-gray-600">PCOS Rating</p>
              </div>
            </div>

            {/* Ingredients */}
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="text-lg text-green-800">🥗 Ingredients</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {generatedRecipe.ingredients.map((ingredient: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-white/60 rounded-lg">
                      <span className="font-medium text-gray-800">{ingredient.amount} {ingredient.name}</span>
                      <Badge variant="outline" className={`text-xs ${
                        ingredient.notes === 'Excellent for PCOS' ? 'border-green-300 text-green-700 bg-green-50' :
                        ingredient.notes === 'Good for PCOS' ? 'border-blue-300 text-blue-700 bg-blue-50' :
                        'border-yellow-300 text-yellow-700 bg-yellow-50'
                      }`}>
                        {ingredient.notes}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-lg text-blue-800">👩‍🍳 Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {generatedRecipe.instructions.map((instruction: string, index: number) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <p className="text-gray-700 leading-relaxed">{instruction}</p>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* Nutrition Highlights */}
            <Card className="border-purple-200 bg-purple-50">
              <CardHeader>
                <CardTitle className="text-lg text-purple-800">💜 PCOS Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {generatedRecipe.nutritionHighlights.map((highlight: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-purple-700">
                      <span className="text-purple-500 mt-0.5">•</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setShowRecipePopup(false);
                  setShowIngredientPopup(true);
                }}
                variant="outline"
                className="flex-1 border-2 border-green-300 text-green-700 hover:bg-green-50"
              >
                <Plus className="w-4 h-4 mr-2" />
                Make Another Recipe
              </Button>
              <Button
                onClick={() => setShowRecipePopup(false)}
                className="flex-1 bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700"
              >
                <Heart className="w-4 h-4 mr-2" />
                Save Recipe
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );

  // Loading Recipe Popup
  const LoadingRecipePopup = () => (
    <Dialog open={isGeneratingRecipe} onOpenChange={() => {}}>
      <DialogContent className="max-w-md mx-auto bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
        <VisuallyHidden>
          <DialogHeader>
            <DialogTitle>Creating Your Recipe</DialogTitle>
            <DialogDescription>
              Our AI chef is crafting a personalized PCOS-friendly meal using your selected ingredients.
            </DialogDescription>
          </DialogHeader>
        </VisuallyHidden>
        
        <div className="text-center py-8 space-y-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 mx-auto"
          >
            <ChefHat className="w-full h-full text-purple-600" />
          </motion.div>
          
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Creating Your Recipe</h3>
            <p className="text-gray-600">Our AI chef is crafting a personalized PCOS-friendly meal...</p>
          </div>

          <div className="flex items-center justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                className="w-2 h-2 bg-purple-500 rounded-full"
              />
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <Card className="bg-gradient-to-r from-green-500 via-teal-600 to-blue-600 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 via-teal-400/20 to-blue-400/20" />
        <CardContent className="p-8 relative">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl mb-3 flex items-center gap-3">
                <Utensils className="w-8 h-8" />
                PCOS Smart Meal Planner
              </h2>
              <p className="opacity-90 text-lg">AI-powered nutrition planning with intelligent ingredient analysis</p>
              <div className="flex items-center gap-4 mt-3">
                <Badge className="bg-white/20 text-white border-white/30">
                  <Bot className="w-3 h-3 mr-1" />
                  AI Nutritionist
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  <Heart className="w-3 h-3 mr-1" />
                  PCOS Specialized
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  <Zap className="w-3 h-3 mr-1" />
                  Voice Guided
                </Badge>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ShoppingCart className="w-20 h-20 opacity-30" />
            </motion.div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="inventory" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="inventory" className="text-base">Smart Inventory</TabsTrigger>
          <TabsTrigger value="meal-plan" className="text-base">AI Meal Plans</TabsTrigger>
          <TabsTrigger value="shopping" className="text-base">Smart Shopping</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Search className="w-6 h-6" />
                Intelligent Ingredient Search
              </CardTitle>
              <p className="text-muted-foreground">
                Click any ingredient to get personalized PCOS nutrition advice from our AI nutritionist
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search ingredients... (e.g., quinoa, salmon, sugar)"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>
                <Button size="lg" variant="outline" className="h-12">
                  <Plus className="w-5 h-5 mr-2" />
                  Add Custom
                </Button>
              </div>

              <Alert className="border-purple-200 bg-purple-50">
                <Bot className="h-5 w-5 text-purple-600" />
                <AlertDescription className="text-purple-700">
                  <strong>💡 Pro Tip:</strong> Click any ingredient card to activate our AI nutritionist. 
                  She'll provide voice-guided PCOS-specific health analysis!
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence>
                  {filteredIngredients.map((ingredient, index) => {
                    const isSelected = selectedIngredients.includes(ingredient.name);
                    const isLoadingThis = isLoading === ingredient.name;
                    
                    return (
                      <motion.div
                        key={ingredient.name}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.9 }}
                        transition={{ 
                          duration: 0.3, 
                          delay: index * 0.05,
                          type: "spring",
                          stiffness: 200,
                          damping: 20
                        }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`cursor-pointer transition-all duration-300 ${
                          isSelected
                            ? 'transform scale-105 shadow-xl'
                            : 'hover:shadow-lg'
                        }`}
                        onClick={() => handleIngredientClick(ingredient.name)} // Restored original behavior
                      >
                        <Card className={`overflow-hidden border-2 transition-all duration-300 ${
                          isSelected 
                            ? `border-green-400 bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg` 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          {/* Image Header */}
                          <div className="relative h-40 overflow-hidden">
                            <ImageWithFallback
                              src={ingredient.image}
                              alt={ingredient.name}
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                            />
                            <div className={`absolute top-2 right-2 w-8 h-8 rounded-full bg-gradient-to-r ${getIngredientCardColor(ingredient.pcosRating)} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                              {ingredient.pcosRating}
                            </div>
                            {isSelected && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute top-2 left-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"
                              >
                                <span className="text-white font-bold">✓</span>
                              </motion.div>
                            )}
                            {isLoadingThis && (
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="absolute inset-0 bg-black/20 flex items-center justify-center"
                              >
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                  className="w-8 h-8 border-3 border-white border-t-transparent rounded-full"
                                />
                              </motion.div>
                            )}
                          </div>

                          <CardContent className="p-4">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <h4 className="font-semibold text-lg">{ingredient.name}</h4>
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`w-3 h-3 ${
                                        i < ingredient.pcosRating 
                                          ? 'text-yellow-400 fill-current' 
                                          : 'text-gray-300'
                                      }`} 
                                    />
                                  ))}
                                </div>
                              </div>
                              
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${
                                  ingredient.pcosRating >= 4 
                                    ? 'border-green-300 text-green-700 bg-green-50'
                                    : ingredient.pcosRating >= 3
                                    ? 'border-yellow-300 text-yellow-700 bg-yellow-50'
                                    : 'border-red-300 text-red-700 bg-red-50'
                                }`}
                              >
                                {ingredient.category}
                              </Badge>

                              <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                                <div>
                                  <span className="font-medium">Calories:</span>
                                  <br />
                                  {ingredient.nutritionFacts.calories}
                                </div>
                                <div>
                                  <span className="font-medium">Protein:</span>
                                  <br />
                                  {ingredient.nutritionFacts.protein}
                                </div>
                              </div>

                              <Button
                                size="sm"
                                variant="ghost"
                                className="w-full text-xs text-purple-600 hover:text-purple-700 hover:bg-purple-50 gap-1"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleIngredient(ingredient.name);
                                }}
                              >
                                <Plus className="w-3 h-3" />
                                {isSelected ? 'Remove from Inventory' : 'Add to Inventory'}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {filteredIngredients.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No ingredients found matching "{searchTerm}"</p>
                  <Button variant="outline" className="mt-4" onClick={() => setSearchTerm('')}>
                    Clear Search
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>

          {/* Selected Ingredients Inventory */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-green-600" />
                Your PCOS-Friendly Inventory
                <Badge className="bg-green-100 text-green-700">
                  {selectedIngredients.length} selected
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedIngredients.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <AnimatePresence>
                      {selectedIngredients.map((ingredientName) => {
                        const ingredient = getIngredientByName(ingredientName);
                        return (
                          <motion.div
                            key={ingredientName}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ scale: 1.05 }}
                            className="cursor-pointer"
                            onClick={() => toggleIngredient(ingredientName)}
                          >
                            <Badge
                              className={`px-4 py-2 text-sm bg-gradient-to-r ${
                                ingredient ? getIngredientCardColor(ingredient.pcosRating) : 'from-gray-400 to-gray-500'
                              } text-white hover:shadow-md transition-all duration-200`}
                            >
                              {ingredientName} ×
                            </Badge>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                  
                  {/* Generate Recipe Button */}
                  <div className="pt-4 border-t border-gray-200">
                    <Button
                      onClick={() => setShowIngredientPopup(true)}
                      className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl shadow-lg"
                    >
                      <ChefHat className="w-5 h-5 mr-2" />
                      Generate Recipe from Selected Ingredients
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No ingredients selected yet.</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Choose ingredients above to build your PCOS-friendly inventory.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="meal-plan" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Bot className="w-6 h-6 text-purple-600" />
                  AI-Generated Weekly Meal Plan
                </CardTitle>
                <Button className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  <Bot className="w-4 h-4" />
                  Regenerate Plan
                </Button>
              </div>
              <p className="text-muted-foreground">
                Personalized meals based on your selected ingredients and PCOS requirements
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(weeklyMealPlan).map(([day, meals], index) => (
                  <motion.div
                    key={day}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-l-4 border-l-gradient-to-b from-green-500 to-blue-500 hover:shadow-md transition-shadow duration-200">
                      <CardContent className="p-6">
                        <h4 className="font-semibold text-lg mb-4 text-gradient bg-gradient-to-r from-green-600 to-blue-600">{day}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {Object.entries(meals).map(([mealType, meal]) => (
                            <div key={mealType} className="space-y-2">
                              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                {mealType}
                              </p>
                              <p className="text-sm leading-relaxed">{meal}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Nutritional Summary Enhanced */}
          <Card className="bg-gradient-to-br from-blue-50 to-purple-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-600" />
                PCOS-Optimized Nutrition Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Avg Daily Calories', value: '1,650', color: 'blue', icon: '🔥' },
                  { label: 'Complex Carbs', value: '45%', color: 'green', icon: '🌾' },
                  { label: 'Lean Protein', value: '25%', color: 'purple', icon: '💪' },
                  { label: 'Healthy Fats', value: '30%', color: 'orange', icon: '🥑' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`text-center p-6 bg-${stat.color}-50 rounded-xl border border-${stat.color}-200`}
                  >
                    <div className="text-2xl mb-2">{stat.icon}</div>
                    <p className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shopping" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Smart Shopping List
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Amazon Fresh
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Search className="w-4 h-4" />
                    Local Stores
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Alert className="mb-6 border-orange-200 bg-orange-50">
                <ShoppingCart className="h-4 w-4 text-orange-600" />
                <AlertDescription className="text-orange-700">
                  <strong>🛒 Smart Shopping:</strong> Missing ingredients for your PCOS meal plan. 
                  Add to cart or find at local stores with price comparison.
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-red-200">
                  <CardHeader>
                    <CardTitle className="text-base text-red-700">🛍️ Need to Buy</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {['Blueberries', 'Sweet Potato', 'Chicken Breast', 'Brown Rice'].map((item, index) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between p-3 border rounded-lg hover:bg-red-50 transition-colors"
                        >
                          <span className="text-sm font-medium">{item}</span>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Plus className="w-3 h-3" />
                            </Button>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              <ShoppingCart className="w-3 h-3" />
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-200">
                  <CardHeader>
                    <CardTitle className="text-base text-green-700">✅ In Your Inventory</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedIngredients.slice(0, 4).map((item, index) => (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
                        >
                          <span className="text-sm font-medium text-green-800">{item}</span>
                          <Badge className="bg-green-100 text-green-700">Available</Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-6 bg-gradient-to-r from-green-50 to-blue-50">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-lg">💰 Estimated Cost</p>
                      <p className="text-sm text-muted-foreground">For missing PCOS-friendly ingredients</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-green-600">$47.50</p>
                      <p className="text-sm text-muted-foreground">+ delivery</p>
                    </div>
                  </div>
                  <Button className="w-full mt-6 h-12 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Order via Amazon Fresh
                  </Button>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Popups */}
      <IngredientSelectionPopup />
      <LoadingRecipePopup />
      <RecipePopup />

      {/* AI Avatar Modal */}
      <AIAvatarModal
        isOpen={showAIModal}
        onClose={() => setShowAIModal(false)}
        ingredient={selectedIngredientForAI?.name || ''}
        ingredientInfo={selectedIngredientForAI ? {
          pros: selectedIngredientForAI.pros,
          cons: selectedIngredientForAI.cons,
          pcosNotes: selectedIngredientForAI.pcosNotes,
          pcosRating: selectedIngredientForAI.pcosRating,
          category: selectedIngredientForAI.category
        } : {
          pros: [],
          cons: [],
          pcosNotes: '',
          pcosRating: 0,
          category: ''
        }}
      />
    </div>
  );
}