import os
from dotenv import load_dotenv
from groq import Groq

# .env file se secret key load karna
load_dotenv()

# API Key nikalna
api_key = os.getenv("GROQ_API_KEY")

if not api_key or api_key == "yahan_apni_asli_groq_api_key_dalna":
    print("❌ Error: Bhai pehle apni asli Groq API key .env file mein dalo!")
    exit()

print("⏳ Groq API se connect kar raha hu, models ki list laa raha hu...\n")

try:
    # Groq se connect karna
    client = Groq(api_key=api_key)
    
    # Models ki list mangwana
    models = client.models.list()
    
    print("✅ Available Groq Models (Ye sab aap use kar sakte ho):")
    print("=" * 50)
    
    # Ek-ek karke saare models ka naam print karna
    for model in models.data:
        print(f"👉 {model.id}")
        
    print("=" * 50)
    print("\nInme se jo sabse acha lage (jaise llama-3.3-70b-versatile ya koi aur), mujhe bata dena!")

except Exception as e:
    print(f"❌ Kuch error aa gaya: {e}")