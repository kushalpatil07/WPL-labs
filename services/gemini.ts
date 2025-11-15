import { GoogleGenerativeAI } from '@google/generative-ai';

// Access environment variable directly in Expo
// @ts-ignore - process.env is defined in Expo
const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';

if (!API_KEY || API_KEY === 'your_api_key_here') {
  console.warn('⚠️ Gemini API key not found or not set. Please add your actual API key to the .env file');
  console.warn('Get your API key from: https://makersuite.google.com/app/apikey');
}

const genAI = new GoogleGenerativeAI(API_KEY);

export interface NutritionInfo {
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  servingSize: string;
  additionalInfo?: string;
}

export async function analyzeFood(imageUri: string): Promise<NutritionInfo> {
  try {
    // Get the generative model
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Convert image to base64
    const response = await fetch(imageUri);
    const blob = await response.blob();
    const base64 = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove the data:image/jpeg;base64, prefix
        const base64Data = base64String.split(',')[1];
        resolve(base64Data);
      };
      reader.readAsDataURL(blob);
    });

    const prompt = `Analyze this food image and provide detailed nutritional information.
    Return the response in the following JSON format:
    {
      "foodName": "name of the food",
      "calories": number (total calories),
      "protein": number (grams),
      "carbs": number (grams),
      "fat": number (grams),
      "fiber": number (grams, optional),
      "servingSize": "description of serving size",
      "additionalInfo": "any other relevant nutritional notes"
    }

    If you cannot identify the food or it's not a food item, return:
    {
      "foodName": "Unknown",
      "calories": 0,
      "protein": 0,
      "carbs": 0,
      "fat": 0,
      "servingSize": "N/A",
      "additionalInfo": "Unable to identify food item in image"
    }`;

    const imagePart = {
      inlineData: {
        data: base64,
        mimeType: 'image/jpeg',
      },
    };

    const result = await model.generateContent([prompt, imagePart]);
    const text = result.response.text();

    // Extract JSON from the response (handle markdown code blocks)
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : text;

    const nutritionData: NutritionInfo = JSON.parse(jsonString);

    return nutritionData;
  } catch (error) {
    console.error('Error analyzing food:', error);
    throw new Error('Failed to analyze food image. Please try again.');
  }
}
