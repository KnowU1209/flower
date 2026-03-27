from flask import Flask, request, jsonify
from flask_cors import CORS
from model_service import predict_flower
from ai_service import get_flowers_info
import base64
from PIL import Image
import io
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
# Enable CORS for the frontend origin
CORS(app, resources={r"/api/*": {"origins": "*"}}) 

@app.route('/api/identify', methods=['POST'])
def identify():
    try:
        data = request.get_json()
        if not data or 'image' not in data:
            return jsonify({'error': 'No image provided'}), 400

        base64_image = data['image']
        
        # Remove header from base64 string if present (e.g., "data:image/jpeg;base64,")
        if ',' in base64_image:
            base64_image = base64_image.split(',')[1]

        # Decode the image
        image_data = base64.b64decode(base64_image)
        image = Image.open(io.BytesIO(image_data)).convert('RGB')
        
        # We need to save it temporarily for YOLOv8 or pass the PIL image directly.
        # YOLOv8 python API takes PIL images directly!
        
        # 1. Run YOLOv8 model using threshold > 0.8 logic
        predictions, annotated_img = predict_flower(image)
        
        if not predictions:
             return jsonify({'error': '未能识别出置信度大于 0.8 的花卉，请尝试更清晰的图片'}), 400
             
        # Encode annotated image back to base64
        buffered = io.BytesIO()
        annotated_img.save(buffered, format="JPEG")
        annotated_b64 = base64.b64encode(buffered.getvalue()).decode('utf-8')
        result_image_uri = 'data:image/jpeg;base64,' + annotated_b64
        
        # 2. Get detailed info using Gemini/DeepSeek
        flowers_info = get_flowers_info(predictions)
        
        # 3. Return the result to the frontend
        print(f"Returning info for {len(flowers_info)} flowers.")
        return jsonify({
            'image': result_image_uri,
            'flowers': flowers_info
        })

    except Exception as e:
        print(f"Error during identification: {e}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
