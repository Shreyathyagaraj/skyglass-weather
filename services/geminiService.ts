
import { GoogleGenAI } from "@google/genai";
import { WeatherData } from "../types";

export const getAIWeatherInsights = async (weather: WeatherData): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Based on the following weather data for ${weather.location.name}, ${weather.location.country}:
    Temperature: ${weather.current.temperature}°C (Feels like: ${weather.current.feelslike}°C)
    Description: ${weather.current.weather_descriptions.join(', ')}
    Humidity: ${weather.current.humidity}%
    Wind: ${weather.current.wind_speed} km/h ${weather.current.wind_dir}
    UV Index: ${weather.current.uv_index}
    Visibility: ${weather.current.visibility} km
    
    Provide a short, 2-3 sentence friendly AI insight. 
    Suggest appropriate clothing or activities for this weather. 
    Be conversational and smart.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
        maxOutputTokens: 200,
      }
    });

    return response.text || "AI insight unavailable at the moment.";
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "The AI is currently cloudy... try again later!";
  }
};
