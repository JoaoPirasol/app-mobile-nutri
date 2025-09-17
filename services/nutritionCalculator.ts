// services/nutritionCalculator.ts

export interface UserData {
  gender: 'male' | 'female';
  age: number;
  height: number;
  weight: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'very_active' | 'high';
  goal: 'deficit_light' | 'deficit_moderate' | 'deficit_aggressive' | 'maintenance' | 'surplus_light' | 'surplus_moderate' | 'surplus_aggressive';
}

type ActivityLevel = UserData['activityLevel'];
type Goal = UserData['goal'];
type MacroSet = { protein: number; carbs: number; fat: number };

const macroDistribution: Record<Goal, MacroSet> = {
  deficit_light:    { protein: 2.0, carbs: 3.5, fat: 0.5 },
  deficit_moderate: { protein: 2.0, carbs: 3.0, fat: 0.5 },
  deficit_aggressive: { protein: 2.2, carbs: 2.5, fat: 0.5 },
  maintenance:      { protein: 1.8, carbs: 4.0, fat: 0.5 },
  surplus_light:    { protein: 2.0, carbs: 4.5, fat: 0.5 },
  surplus_moderate: { protein: 2.0, carbs: 5.0, fat: 0.5 },
  surplus_aggressive: { protein: 2.0, carbs: 5.5, fat: 0.5 },
};

export const calculateNutritionalInfo = (data: UserData) => {
  // ▼▼▼ A ÚNICA MUDANÇA ESTÁ AQUI ▼▼▼
  // Trocamos a fórmula de Mifflin-St Jeor pela de Harris-Benedict (revisada)
  let tmb;
  if (data.gender === 'male') {
    // Fórmula para homens (a que você forneceu)
    tmb = 88.362 + (13.397 * data.weight) + (4.799 * data.height) - (5.677 * data.age);
  } else {
    // Fórmula correspondente para mulheres
    tmb = 447.593 + (9.247 * data.weight) + (3.098 * data.height) - (4.330 * data.age);
  }
  // ▲▲▲ FIM DA MUDANÇA ▲▲▲

  const activityMultipliers: Record<ActivityLevel, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very_active: 1.725,
    high: 1.9,
  };

  const gct = tmb * activityMultipliers[data.activityLevel];
  const selectedMacros = macroDistribution[data.goal];

  const proteinGrams = selectedMacros.protein * data.weight;
  const carbGrams = selectedMacros.carbs * data.weight;
  const fatGrams = selectedMacros.fat * data.weight;

  const finalCalories = (proteinGrams * 4) + (carbGrams * 4) + (fatGrams * 9);

  return {
    tmb: Math.round(tmb),
    gct: Math.round(gct),
    finalCalories: Math.round(finalCalories),
    macros: {
      protein: Math.round(proteinGrams),
      carbs: Math.round(carbGrams),
      fat: Math.round(fatGrams),
    }
  };
};