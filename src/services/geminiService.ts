import { IdentifyResponse } from "../types";

// The new backend API endpoint
const API_ENDPOINT = "http://127.0.0.1:5000/api/identify";

export async function identifyFlower(base64Image: string): Promise<IdentifyResponse> {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ image: base64Image }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    const data: IdentifyResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Error in identifyFlower:", error);
    throw error;
  }
}
