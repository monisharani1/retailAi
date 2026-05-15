
import { GoogleGenAI, Type } from "@google/genai";
import { Product, AIStrategy } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function validateAndGenerateStrategy(product: Partial<Product>): Promise<{ isValid: boolean; strategy?: AIStrategy; error?: string }> {
  // First, use Gemini to validate if the input is a realistic retail product.
  // This prevents users from adding people's names or non-retail items.
  const validationPrompt = `
    Analyze this input and determine if it describes a valid retail product for a supermarket, mart, or hypermarket.
    Input Name: "${product.name}"
    Input Category: "${product.category}"

    Rules:
    - If the name is a person's name, a generic sentence, or non-retail item, it is NOT valid.
    - If it is a real product sold in stores (food, electronics, clothes, etc.), it IS valid.
    
    Return JSON: { "isValid": boolean, "reason": "short explanation" }
  `;

  const validationResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: validationPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isValid: { type: Type.BOOLEAN },
          reason: { type: Type.STRING }
        },
        required: ["isValid", "reason"]
      }
    }
  });

  const validationResult = JSON.parse(validationResponse.text || '{"isValid": false}');
  if (!validationResult.isValid) {
    return { isValid: false, error: validationResult.reason };
  }

  // If valid, generate the full strategy
  const strategyPrompt = `
    VALID RETAIL PRODUCT DETECTED: ${product.name}
    Generate a high-precision sales and stock management strategy.
    
    Category: ${product.category}
    Cost Price: ${product.costPrice}
    Selling Price: ${product.sellingPrice}
    Expiry Date: ${product.expiryDate}
    Available Stock: ${product.stockUnits}
    Recent Sales Info: ${product.salesUpdates || 'N/A'}
    Current Date: ${new Date().toISOString().split('T')[0]}

    Provide actionable retail insights.
  `;

  const strategyResponse = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: strategyPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          discountStructure: { type: Type.STRING },
          comboOffers: { type: Type.STRING },
          shelfPlacement: { type: Type.STRING },
          targeting: { type: Type.STRING },
          urgencyOffers: { type: Type.STRING },
          reorderRecommendation: { type: Type.STRING },
          suggestedQuantity: { type: Type.NUMBER },
          reasoning: { type: Type.STRING }
        },
        required: ["discountStructure", "comboOffers", "shelfPlacement", "targeting", "urgencyOffers", "reorderRecommendation", "suggestedQuantity", "reasoning"]
      },
      thinkingConfig: { thinkingBudget: 4000 }
    }
  });

  try {
    const strategy = JSON.parse(strategyResponse.text || '{}') as AIStrategy;
    return { isValid: true, strategy };
  } catch (error) {
    return { isValid: true, error: "Product is valid, but strategy generation failed." };
  }
}
