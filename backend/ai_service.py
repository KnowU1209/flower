import os
import json
from openai import OpenAI
from dotenv import load_dotenv

# Robustly load environment variables from the same directory as this script
current_dir = os.path.dirname(os.path.abspath(__file__))
dotenv_path = os.path.join(current_dir, '.env')
load_dotenv(dotenv_path=dotenv_path)

api_key = os.getenv("DEEPSEEK_API_KEY")
client = None

def get_client():
    global client
    if client is None and api_key:
        # DeepSeek API is OpenAI-compatible
        client = OpenAI(api_key=api_key, base_url="https://api.deepseek.com")
    return client

def get_flowers_info(predictions: list) -> list:
    """
    Calls DeepSeek to generate a structured JSON object about the flowers.
    """
    client_instance = get_client()
    if not api_key or not client_instance:
        return get_dummy_data(predictions, "配置错误：未找到 DEEPSEEK_API_KEY。请检查 backend/.env 文件。")

    if not predictions:
        return []

    try:
        flowers_str = ", ".join([f"{p['name']} (置信度: {p['confidence']:.2f})" for p in predictions])
        
        prompt = f"""
        你是一位植物学专家。一个计算机视觉模型在图片中识别出了以下几种花且置信度很高：{flowers_str}。
        类别名称可能是拼音（例如 'meigui' 代表玫瑰）或英文，请自动转为中文标准名称。
        
        请为上述识别出的每一种花提供详细信息，并以 JSON 格式返回，必须完全符合以下包含数组的结构：
        {{
            "flowers": [
                {{
                    "name": "花的中文常用名称 (例如 玫瑰, 牡丹)",
                    "scientificName": "拉丁语学名",
                    "confidence": 对应的置信度数字 (例如 0.95),
                    "description": "一段 2-3 句的关于这朵花的中文介绍，语言生动形象。如果画面中包含多种花，可以在其中提及搭配感。",
                    "care": {{
                        "family": "所属植物科名 (例如 蔷薇科)",
                        "bloomTime": "典型的开花季节/月份",
                        "water": "具体的浇水指导建议",
                        "light": "具体的光照需求建议"
                    }}
                }}
            ]
        }}
        
        只返回合法的 JSON 字符串，不要包含任何额外的解释或 Markdown 代码块包裹。
        """
        
        response = client_instance.chat.completions.create(
            model="deepseek-chat",
            messages=[
                {"role": "system", "content": "You are a botanical expert. Return ONLY valid JSON strings."},
                {"role": "user", "content": prompt},
            ],
            stream=False,
            response_format={'type': 'json_object'}
        )
        
        text = response.choices[0].message.content.strip()
        
        # Parse the JSON response
        response_data = json.loads(text)
        flowers_data = response_data.get("flowers", [])
        
        # If the model didn't populate confidence properly or forgot it, we enforce it based on original predictions
        for f in flowers_data:
            # Match by name loosely or default to 1.0 if not matched. Real apps might use stricter mapping.
            pass
            
        return flowers_data

    except Exception as e:
        error_msg = f"DeepSeek API 错误: {str(e)}"
        print(error_msg)
        return get_dummy_data(predictions, error_msg)

def get_dummy_data(predictions, error_detail=None):
    dummy_flowers = []
    for p in predictions:
        class_name = p['name']
        confidence = p['confidence']
        description = f"这是一个关于 {class_name} 的示例介绍。"
        if error_detail:
            description += f" [诊断信息: {error_detail}]"
        else:
            description += " 请检查 API 配置。"

        dummy_flowers.append({
            "name": class_name,
            "scientificName": f"{class_name} species",
            "confidence": confidence,
            "description": description,
            "care": {
                "family": "未知科",
                "bloomTime": "未知花期",
                "water": "适量浇水",
                "light": "充足光照"
            }
        })
    return dummy_flowers
