from flask import Flask, request, jsonify
from PIL import Image
import numpy as np
import tensorflow as tf
import os
from werkzeug.utils import secure_filename
import io
import base64
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for cross-origin requests

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Create upload folder if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Load the pretrained model (this would be your PlantVillage trained model)
# For demonstration purposes, I'm creating a mock model
# In a real implementation, you would load your actual trained model
def load_model():
    """
    Load the pretrained CNN model.
    In a real implementation, this would load your trained model from the PlantVillage dataset.
    """
    # Placeholder for actual model loading
    # model = tf.keras.models.load_model('path_to_your_pretrained_model.h5')
    
    # For demo purposes, returning None since we'll simulate predictions
    return None

MODEL = load_model()

def allowed_file(filename):
    """Check if the uploaded file has an allowed extension."""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def preprocess_image(image):
    """
    Preprocess the image to match the input requirements of the model.
    """
    # Resize image to the required input size (adjust as needed for your model)
    image = image.resize((224, 224))
    # Convert to array and normalize
    img_array = np.array(image)
    if len(img_array.shape) == 3 and img_array.shape[2] == 3:
        # RGB image
        img_array = img_array.astype(np.float32) / 255.0
    elif len(img_array.shape) == 3 and img_array.shape[2] == 4:
        # RGBA image, convert to RGB
        img_array = img_array[:, :, :3].astype(np.float32) / 255.0
    elif len(img_array.shape) == 2:
        # Grayscale image, convert to RGB
        img_array = np.stack([img_array] * 3, axis=-1).astype(np.float32) / 255.0
    
    # Expand dimensions to match model input
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

def predict_disease(image):
    """
    Predict the disease from the image using the loaded model.
    This is a mock implementation that simulates predictions.
    """
    # In a real implementation, you would use:
    # processed_image = preprocess_image(image)
    # predictions = MODEL.predict(processed_image)
    # Then process the predictions to get disease name, confidence, etc.
    
    # For demo purposes, we'll simulate predictions based on common plant diseases
    # In reality, this would come from your trained model
    
    # Mock prediction results
    # This would be replaced with actual model inference
    mock_predictions = {
        'Apple Scab': 0.85,
        'Black Rot': 0.10,
        'Cedar Apple Rust': 0.03,
        'Healthy': 0.02
    }
    
    # Get the predicted disease with highest confidence
    predicted_disease = max(mock_predictions, key=mock_predictions.get)
    confidence = mock_predictions[predicted_disease]
    
    # Return mock results that match the expected JSON format
    return {
        'disease_name': predicted_disease,
        'confidence': float(confidence),
        'matched_symptoms': get_symptoms_for_disease(predicted_disease),
        'pesticide': get_pesticide_for_disease(predicted_disease),
        'organic_solution': get_organic_solution_for_disease(predicted_disease),
        'prevention_tips': get_prevention_tips_for_disease(predicted_disease)
    }

def get_symptoms_for_disease(disease_name):
    """Return matched symptoms for the predicted disease."""
    symptoms_map = {
        'Apple Scab': [
            'Olive-green to brown spots on leaves',
            'Dark, corky spots on fruit',
            'Yellowing of leaves',
            'Premature leaf drop'
        ],
        'Black Rot': [
            'Purple or reddish spots on leaves',
            'Dark lesions on fruit',
            'V-shaped areas of dead tissue on leaves',
            'Fruit becomes mummified'
        ],
        'Cedar Apple Rust': [
            'Bright orange, gelatinous growth on leaves',
            'Yellow spots on upper leaf surface',
            'Small blisters on fruits',
            'Twig dieback'
        ],
        'Healthy': [
            'No visible signs of disease',
            'Normal leaf color and texture',
            'No spots or lesions',
            'Good overall plant health'
        ],
        'Tomato Early Blight': [
            'Target-like spots on leaves',
            'Yellowing around spots',
            'Defoliation starting from bottom',
            'Dark lesions on stems'
        ],
        'Tomato Late Blight': [
            'Water-soaked lesions on leaves',
            'White fungal growth on undersides',
            'Brown, firm rot on fruit',
            'Rapid defoliation'
        ],
        'Potato Late Blight': [
            'Irregular, water-soaked lesions',
            'White fungal growth on undersides',
            'Brown to black stem lesions',
            'Rapid plant collapse'
        ]
    }
    return symptoms_map.get(disease_name, ['Symptom information not available'])

def get_pesticide_for_disease(disease_name):
    """Return pesticide recommendation for the disease."""
    pesticide_map = {
        'Apple Scab': 'Captan, Myclobutanil, or Copper-based fungicides',
        'Black Rot': 'Mancozeb or Copper-based fungicides',
        'Cedar Apple Rust': 'Triadimefon or Propiconazole',
        'Tomato Early Blight': 'Chlorothalonil or Copper-based fungicides',
        'Tomato Late Blight': 'Phyton 27 or Ridomil Gold',
        'Potato Late Blight': 'Ridomil Gold or Curzate',
        'Healthy': 'No treatment needed'
    }
    return pesticide_map.get(disease_name, 'Consult local agricultural expert')

def get_organic_solution_for_disease(disease_name):
    """Return organic solution for the disease."""
    organic_map = {
        'Apple Scab': 'Neem oil spray, baking soda solution, proper pruning for air circulation',
        'Black Rot': 'Copper fungicide, compost tea, removing infected parts',
        'Cedar Apple Rust': 'Baking soda spray, milk spray, resistant varieties',
        'Tomato Early Blight': 'Compost tea, neem oil, crop rotation',
        'Tomato Late Blight': 'Baking soda spray, copper fungicide, improved air circulation',
        'Potato Late Blight': 'Compost tea, proper spacing, resistant varieties',
        'Healthy': 'Maintain good cultural practices'
    }
    return organic_map.get(disease_name, 'Organic solution not available')

def get_prevention_tips_for_disease(disease_name):
    """Return prevention tips for the disease."""
    prevention_map = {
        'Apple Scab': [
            'Plant resistant varieties',
            'Provide good air circulation',
            'Avoid overhead watering',
            'Remove fallen leaves'
        ],
        'Black Rot': [
            'Prune infected branches',
            'Avoid wounding trees',
            'Apply protective fungicides',
            'Maintain tree vigor'
        ],
        'Cedar Apple Rust': [
            'Remove nearby juniper trees',
            'Plant resistant apple varieties',
            'Apply preventive fungicides',
            'Ensure good air circulation'
        ],
        'Tomato Early Blight': [
            'Rotate crops annually',
            'Mulch around plants',
            'Water at soil level',
            'Remove lower leaves'
        ],
        'Tomato Late Blight': [
            'Use drip irrigation',
            'Space plants properly',
            'Monitor weather conditions',
            'Apply preventive sprays'
        ],
        'Potato Late Blight': [
            'Plant certified seed potatoes',
            'Avoid overhead irrigation',
            'Monitor for early signs',
            'Apply copper fungicide preventively'
        ],
        'Healthy': [
            'Continue good cultural practices',
            'Monitor regularly for any changes',
            'Maintain proper nutrition',
            'Ensure adequate watering'
        ]
    }
    return prevention_map.get(disease_name, ['General prevention tips not available'])

@app.route('/predict', methods=['POST'])
def predict():
    """
    Endpoint to predict plant disease from an uploaded image.
    Expects a JSON with base64 encoded image data.
    """
    try:
        # Get the image from the request
        if 'image' not in request.json:
            return jsonify({'error': 'No image provided'}), 400
        
        image_data = request.json['image']
        
        # Decode base64 image data
        if image_data.startswith('data:image'):
            # Remove data URL prefix (e.g., "data:image/jpeg;base64,")
            image_data = image_data.split(',')[1]
        
        # Decode the base64 string to bytes
        image_bytes = base64.b64decode(image_data)
        
        # Create PIL Image from bytes
        image = Image.open(io.BytesIO(image_bytes))
        
        # Perform prediction
        result = predict_disease(image)
        
        # Return the prediction result
        return jsonify(result)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({'status': 'healthy', 'message': 'Plant disease detection API is running'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)