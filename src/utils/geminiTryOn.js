// ============================================
// GEMINI TRY-ON UTILITY
// ============================================

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export async function applyDressWithGemini(mannequinImage, dressImage, skinId, hairId) {
  try {
    console.log('📤 Sending to API:', { mannequin: mannequinImage, dress: dressImage });
    
    const response = await fetch(`${API_URL}/api/tryon`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mannequin: mannequinImage,
        dress: dressImage,
        skinId: skinId,
        hairId: hairId
      }),
    });

    console.log('📥 Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Error response:', errorText);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Response data:', data);
    
    if (!data.success) {
      throw new Error(data.error || 'Failed to apply dress');
    }

    return data.imageUrl;
  } catch (error) {
    console.error('❌ Gemini Try-On failed:', error);
    throw error;
  }
}

export async function isApiHealthy() {
  try {
    const response = await fetch(`${API_URL}/api/health`);
    const data = await response.json();
    console.log('🏥 API Health:', data);
    return response.ok;
  } catch (error) {
    console.error('❌ Health check failed:', error);
    return false;
  }
}