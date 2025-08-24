export interface IngredientData {
  name: string;
  category: string;
  pcosRating: number;
  image: string;
  pros: string[];
  cons: string[];
  pcosNotes: string;
  nutritionFacts: {
    calories: string;
    protein: string;
    carbs: string;
    fiber: string;
  };
}

export const ingredientsDatabase: IngredientData[] = [
  {
    name: 'Quinoa',
    category: 'Grains',
    pcosRating: 5,
    image: 'https://images.unsplash.com/photo-1708949125682-c0cb09727101?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHF1aW5vYSUyMGdyYWlucyUyMGJvd2x8ZW58MXx8fHwxNzU1NTQzMTg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'Complete protein with all essential amino acids',
      'Low glycemic index helps control blood sugar',
      'High fiber content aids in weight management',
      'Rich in magnesium for insulin sensitivity',
      'Gluten-free and anti-inflammatory'
    ],
    cons: [
      'Higher calorie density than some grains',
      'Contains saponins that may cause digestive issues',
      'More expensive than traditional grains',
      'May cause bloating in sensitive individuals'
    ],
    pcosNotes: 'Quinoa is excellent for PCOS as its low glycemic index helps regulate insulin levels, while the complete protein supports hormone production and muscle maintenance. The high fiber content aids in weight management, a key factor in PCOS management.',
    nutritionFacts: {
      calories: '222 per cup cooked',
      protein: '8g per cup',
      carbs: '39g per cup',
      fiber: '5g per cup'
    }
  },
  {
    name: 'Salmon',
    category: 'Protein',
    pcosRating: 5,
    image: 'https://images.unsplash.com/photo-1610294394708-7053ca773103?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbG1vbiUyMGZpbGxldHxlbnwxfHx8fDE3NTU1NDMxODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'Rich in omega-3 fatty acids for hormone balance',
      'High-quality protein for muscle maintenance',
      'Anti-inflammatory properties',
      'Supports brain health and mood regulation',
      'Helps reduce insulin resistance'
    ],
    cons: [
      'Potential mercury exposure if consumed excessively',
      'Higher cost compared to other proteins',
      'Environmental concerns with farming practices',
      'May interact with blood-thinning medications'
    ],
    pcosNotes: 'Salmon is particularly beneficial for PCOS due to its omega-3 fatty acids, which help reduce inflammation and improve insulin sensitivity. The high protein content supports stable blood sugar levels and hormone production.',
    nutritionFacts: {
      calories: '206 per 100g',
      protein: '22g per 100g',
      carbs: '0g per 100g',
      fiber: '0g per 100g'
    }
  },
  {
    name: 'Spinach',
    category: 'Vegetables',
    pcosRating: 5,
    image: 'https://images.unsplash.com/photo-1634731201932-9bd92839bea2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNwaW5hY2glMjBsZWF2ZXN8ZW58MXx8fHwxNzU1NDk3NzAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'Very low in calories and carbohydrates',
      'High in iron, important for women with PCOS',
      'Rich in folate for reproductive health',
      'Contains antioxidants that reduce inflammation',
      'High in fiber for digestive health'
    ],
    cons: [
      'Contains oxalates that may affect kidney stone formation',
      'May interfere with blood-thinning medications',
      'Can cause digestive issues if consumed in large amounts',
      'Pesticide residue concerns if not organic'
    ],
    pcosNotes: 'Spinach is ideal for PCOS management as it provides essential nutrients with minimal calories and carbohydrates. The high iron content is particularly important for women with PCOS who may have iron deficiency.',
    nutritionFacts: {
      calories: '7 per cup fresh',
      protein: '0.9g per cup',
      carbs: '1.1g per cup',
      fiber: '0.7g per cup'
    }
  },
  {
    name: 'Avocado',
    category: 'Healthy Fats',
    pcosRating: 5,
    image: 'https://images.unsplash.com/photo-1746458174990-25bf2f6a6103?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwYXZvY2FkbyUyMGhhbGZ8ZW58MXx8fHwxNzU1NTQzMTg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'Rich in monounsaturated fats for heart health',
      'High in fiber for blood sugar control',
      'Contains potassium for blood pressure regulation',
      'Supports nutrient absorption of fat-soluble vitamins',
      'Anti-inflammatory properties'
    ],
    cons: [
      'Very high in calories and fat',
      'May cause weight gain if consumed in excess',
      'Can be expensive depending on location',
      'Short shelf life once ripened'
    ],
    pcosNotes: 'Avocados provide healthy fats that support hormone production and help with satiety, reducing cravings. The fiber content helps stabilize blood sugar levels, crucial for PCOS management.',
    nutritionFacts: {
      calories: '234 per avocado',
      protein: '3g per avocado',
      carbs: '12g per avocado',
      fiber: '10g per avocado'
    }
  },
  {
    name: 'Greek Yogurt',
    category: 'Dairy',
    pcosRating: 4,
    image: 'https://images.unsplash.com/photo-1641494587136-eec74f1944ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMHlvZ3VydCUyMGJvd2x8ZW58MXx8fHwxNzU1NTQzMTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'High protein content for satiety and muscle maintenance',
      'Contains probiotics for gut health',
      'Rich in calcium for bone health',
      'Lower in lactose than regular milk',
      'Versatile ingredient for meals and snacks'
    ],
    cons: [
      'May contain added sugars in flavored varieties',
      'Can cause digestive issues in lactose-intolerant individuals',
      'Higher in saturated fat than some alternatives',
      'May trigger inflammation in dairy-sensitive people'
    ],
    pcosNotes: 'Greek yogurt can be beneficial for PCOS due to its high protein content, but choose plain, unsweetened varieties. The probiotics may help with digestive health, though some women with PCOS find dairy inflammatory.',
    nutritionFacts: {
      calories: '130 per cup plain',
      protein: '20g per cup',
      carbs: '9g per cup',
      fiber: '0g per cup'
    }
  },
  {
    name: 'Brown Rice',
    category: 'Grains',
    pcosRating: 4,
    image: 'https://images.unsplash.com/photo-1505216980056-a7b7b1c6e000?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93biUyMHJpY2UlMjBncmFpbnN8ZW58MXx8fHwxNzU1NTQzMTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'Higher fiber content than white rice',
      'Contains B vitamins for energy metabolism',
      'Provides sustained energy release',
      'Gluten-free option for sensitive individuals',
      'Contains antioxidants and minerals'
    ],
    cons: [
      'Still relatively high in carbohydrates',
      'May cause blood sugar spikes in sensitive individuals',
      'Contains arsenic in some varieties',
      'Takes longer to cook than white rice'
    ],
    pcosNotes: 'Brown rice is a better choice than white rice for PCOS due to its fiber content and lower glycemic impact. However, portion control is important as it can still affect blood sugar levels.',
    nutritionFacts: {
      calories: '218 per cup cooked',
      protein: '5g per cup',
      carbs: '45g per cup',
      fiber: '4g per cup'
    }
  },
  {
    name: 'Sugar',
    category: 'Sweeteners',
    pcosRating: 1,
    image: 'https://images.unsplash.com/photo-1553747069-aefa5a5c9bad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHN1Z2FyJTIwY3ViZXN8ZW58MXx8fHwxNzU1NTQzMTkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'Provides quick energy for immediate needs',
      'Can improve mood temporarily through dopamine release',
      'Preserves food and extends shelf life',
      'Enhances flavor and palatability of foods'
    ],
    cons: [
      'Causes rapid blood sugar spikes and crashes',
      'Contributes to insulin resistance and weight gain',
      'Increases inflammation throughout the body',
      'Addictive properties leading to cravings',
      'Empty calories with no nutritional value',
      'Linked to increased risk of diabetes and heart disease'
    ],
    pcosNotes: 'Sugar is particularly problematic for PCOS as it directly worsens insulin resistance, the core issue in PCOS. It causes blood sugar spikes, increases inflammation, and can worsen hormonal imbalances. Women with PCOS should minimize or eliminate added sugars and choose natural alternatives like stevia or monk fruit.',
    nutritionFacts: {
      calories: '16 per teaspoon',
      protein: '0g per teaspoon',
      carbs: '4g per teaspoon',
      fiber: '0g per teaspoon'
    }
  },
  {
    name: 'Chicken Breast',
    category: 'Protein',
    pcosRating: 4,
    image: 'https://images.unsplash.com/photo-1629966207968-16b1027bed09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYnJlYXN0JTIwcmF3fGVufDF8fHx8MTc1NTUwNTI1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'High-quality lean protein for muscle maintenance',
      'Low in saturated fat compared to other meats',
      'Rich in B vitamins for energy metabolism',
      'Versatile and affordable protein source',
      'Helps with satiety and blood sugar control'
    ],
    cons: [
      'May contain antibiotics and hormones if not organic',
      'Risk of foodborne illness if not cooked properly',
      'Can be dry if overcooked',
      'Environmental impact of poultry farming'
    ],
    pcosNotes: 'Chicken breast is an excellent lean protein for PCOS management. It helps maintain stable blood sugar levels and supports muscle mass, which is important for insulin sensitivity. Choose organic when possible to avoid hormones.',
    nutritionFacts: {
      calories: '165 per 100g',
      protein: '31g per 100g',
      carbs: '0g per 100g',
      fiber: '0g per 100g'
    }
  },
  {
    name: 'Broccoli',
    category: 'Vegetables',
    pcosRating: 5,
    image: 'https://images.unsplash.com/photo-1613334730381-876999e05a1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJyb2Njb2xpJTIwZmxvcmV0c3xlbnwxfHx8fDE3NTU1NDMxODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'Very low in calories and high in nutrients',
      'Contains sulforaphane for hormone detoxification',
      'High in vitamin C for immune support',
      'Rich in fiber for digestive health',
      'Contains DIM compounds that help balance hormones'
    ],
    cons: [
      'May cause gas and bloating in some individuals',
      'Can interfere with thyroid function if consumed raw in large amounts',
      'Some people find it bitter or unpalatable',
      'May lose nutrients when overcooked'
    ],
    pcosNotes: 'Broccoli is exceptional for PCOS due to its DIM (diindolylmethane) content, which helps metabolize excess hormones. The high fiber and low calorie content support weight management, crucial for PCOS symptoms.',
    nutritionFacts: {
      calories: '25 per cup chopped',
      protein: '3g per cup',
      carbs: '5g per cup',
      fiber: '2g per cup'
    }
  },
  {
    name: 'Olive Oil',
    category: 'Healthy Fats',
    pcosRating: 4,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbGl2ZSUyMG9pbCUyMGJvdHRsZXxlbnwxfHx8fDE3NTU1NDMxODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'Rich in monounsaturated fats for heart health',
      'Contains antioxidants and anti-inflammatory compounds',
      'Supports hormone production and absorption',
      'May help reduce insulin resistance',
      'Stable at moderate cooking temperatures'
    ],
    cons: [
      'Very high in calories (120 per tablespoon)',
      'Can contribute to weight gain if used excessively',
      'Quality varies significantly between brands',
      'May become rancid if stored improperly'
    ],
    pcosNotes: 'Extra virgin olive oil provides healthy fats that support hormone production and reduce inflammation associated with PCOS. Use in moderation due to high calorie content, but it\'s an excellent replacement for processed oils.',
    nutritionFacts: {
      calories: '120 per tablespoon',
      protein: '0g per tablespoon',
      carbs: '0g per tablespoon',
      fiber: '0g per tablespoon'
    }
  },
  {
    name: 'Almonds',
    category: 'Nuts/Seeds',
    pcosRating: 5,
    image: 'https://images.unsplash.com/photo-1641430470762-13c3489762e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYXclMjBhbG1vbmRzJTIwbnV0c3xlbnwxfHx8fDE3NTU1NDMxODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'High in vitamin E and magnesium for hormone support',
      'Contains healthy fats and protein for satiety',
      'May help lower cholesterol levels',
      'Rich in fiber for blood sugar control',
      'Convenient and portable snack option'
    ],
    cons: [
      'Very high in calories and easy to overconsume',
      'May cause digestive issues in sensitive individuals',
      'Can be expensive compared to other snacks',
      'Risk of allergic reactions in some people'
    ],
    pcosNotes: 'Almonds are excellent for PCOS due to their magnesium content, which improves insulin sensitivity. The combination of protein, healthy fats, and fiber helps stabilize blood sugar levels. Limit to a small handful per day.',
    nutritionFacts: {
      calories: '164 per ounce (23 almonds)',
      protein: '6g per ounce',
      carbs: '6g per ounce',
      fiber: '4g per ounce'
    }
  },
  {
    name: 'Blueberries',
    category: 'Fruits',
    pcosRating: 4,
    image: 'https://images.unsplash.com/photo-1692384196114-746749434cd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJsdWViZXJyaWVzJTIwYm93bHxlbnwxfHx8fDE3NTU1NDMxOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'High in antioxidants for reducing inflammation',
      'Lower glycemic index compared to many fruits',
      'Rich in vitamin C and fiber',
      'May improve insulin sensitivity',
      'Supports brain health and cognitive function'
    ],
    cons: [
      'Still contains natural sugars that can affect blood glucose',
      'Can be expensive when not in season',
      'May cause digestive issues if consumed in large quantities',
      'Pesticide residue concerns if not organic'
    ],
    pcosNotes: 'Blueberries are among the best fruits for PCOS due to their lower sugar content and high antioxidant levels. The anthocyanins help reduce inflammation and may improve insulin sensitivity. Consume in moderation as part of a balanced meal.',
    nutritionFacts: {
      calories: '84 per cup',
      protein: '1g per cup',
      carbs: '21g per cup',
      fiber: '4g per cup'
    }
  },
  {
    name: 'Sweet Potato',
    category: 'Vegetables',
    pcosRating: 4,
    image: 'https://images.unsplash.com/photo-1731532968034-22727f5feed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2VldCUyMHBvdGF0byUyMG9yYW5nZXxlbnwxfHx8fDE3NTU1NDMxOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    pros: [
      'High in beta-carotene and vitamin A',
      'Contains fiber for blood sugar control',
      'Rich in potassium for heart health',
      'More nutritious than regular potatoes',
      'Naturally sweet and satisfying'
    ],
    cons: [
      'Higher in carbohydrates and natural sugars',
      'Can cause blood sugar spikes if consumed in large portions',
      'May contribute to weight gain if eaten frequently',
      'Higher glycemic index than non-starchy vegetables'
    ],
    pcosNotes: 'Sweet potatoes can be included in a PCOS diet in moderation due to their fiber content and nutrients. However, portion control is crucial as they can still impact blood sugar. Pair with protein and healthy fats to slow absorption.',
    nutritionFacts: {
      calories: '112 per medium potato',
      protein: '2g per medium',
      carbs: '26g per medium',
      fiber: '4g per medium'
    }
  }
];

export const getIngredientByName = (name: string): IngredientData | undefined => {
  return ingredientsDatabase.find(ingredient => 
    ingredient.name.toLowerCase() === name.toLowerCase()
  );
};

export const getIngredientsByCategory = (category: string): IngredientData[] => {
  return ingredientsDatabase.filter(ingredient => 
    ingredient.category.toLowerCase() === category.toLowerCase()
  );
};

export const searchIngredients = (searchTerm: string): IngredientData[] => {
  return ingredientsDatabase.filter(ingredient =>
    ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ingredient.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
};