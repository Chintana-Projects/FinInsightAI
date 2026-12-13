
import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai

# Find and load the project's .env file
env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

# Read the API key securely
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError(
        "GEMINI_API_KEY not found. Check your project's .env file."
    )

# Connect to Gemini
client = genai.Client(api_key=api_key)

# Send a simple test prompt
try:
    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents="Reply with exactly: FinInsight AI Gemini connection successful."
    )

    print("\nGemini Response:")
    print(response.text)

except Exception as error:
    print("\nGemini connection failed.")
    print("Error:", error)
