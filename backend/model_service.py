import os
from ultralytics import YOLO
from PIL import Image

# Path to the best.pt model
MODEL_PATH = r"D:\ultralytics\run\flower1\flower\Exp_A_Baseline\weights\best.pt"
# Path to classes.txt
CLASSES_PATH = r"D:\Flower_yolov8\flowertest1\labelimg1\classes.txt"

# Load classes
classes = []
if os.path.exists(CLASSES_PATH):
    with open(CLASSES_PATH, 'r', encoding='utf-8') as f:
        classes = [line.strip() for line in f.readlines() if line.strip()]

# Load Model
model = None
if os.path.exists(MODEL_PATH):
    print(f"Loading YOLOv8 model from {MODEL_PATH}...")
    model = YOLO(MODEL_PATH)
else:
    print(f"Warning: Model not found at {MODEL_PATH}")

def predict_flower(image: Image.Image):
    """
    Run YOLOv8 inference on a PIL image.
    Returns: (predictions_list, annotated_image)
             e.g. ([{"name": "Rose", "confidence": 0.95}], PILImage)
    """
    if not model:
        raise Exception("YOLO model not loaded. Please check the model path.")
        
    # YOLO handles PIL image directly
    results = model(image)
    
    predictions_list = []
    annotated_img = image
    
    if len(results) > 0:
        # Plot the annotated image with YOLO built-in plot()
        try:
            # YOLO results[0].plot() returns BGR numpy array
            annotated_array = results[0].plot(conf=True, labels=True)
            # Convert BGR to RGB
            annotated_img = Image.fromarray(annotated_array[..., ::-1])
        except Exception as e:
            print(f"Error plotting bounding boxes: {e}")
            annotated_img = image
            
        if len(results[0].boxes) > 0:
            added_classes = set()
            for box in results[0].boxes:
                confidence = float(box.conf.item())
                if confidence > 0.8: # Threshold requirement
                    class_id = int(box.cls.item())
                    class_name = classes[class_id] if class_id < len(classes) else f"class_{class_id}"
                    
                    if class_name not in added_classes:
                        predictions_list.append({
                            "name": class_name,
                            "confidence": confidence
                        })
                        added_classes.add(class_name)
        else:
             # Fallback if no boxes but it's a classification model
             if hasattr(results[0], 'probs') and results[0].probs is not None:
                 top1_idx = results[0].probs.top1
                 confidence = float(results[0].probs.top1conf.item())
                 if confidence > 0.8:
                     class_name = classes[top1_idx] if top1_idx < len(classes) else f"class_{top1_idx}"
                     predictions_list.append({
                         "name": class_name,
                         "confidence": confidence
                     })
                     
    return predictions_list, annotated_img
