import os
import openai
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

async def generate_response(query: str, context: str, model: str, system_prompt: str) -> str:
    full_prompt = f"{system_prompt}\n\nContext: {context}\n\nUser Question: {query}"
    
    try:
        if 'gpt' in model:
            api_key = os.getenv("OPENAI_API_KEY")
            if not api_key:
                return f"[Mock GPT Response] (No API Key) Answer to: {query}"
                
            client = openai.AsyncOpenAI(api_key=api_key)
            response = await client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Context: {context}\n\nQuestion: {query}"}
                ]
            )
            return response.choices[0].message.content
            
        elif 'gemini' in model:
            api_key = os.getenv("GOOGLE_API_KEY")
            if not api_key:
                return f"[Mock Gemini Response] (No API Key) Answer to: {query}"
                
            genai.configure(api_key=api_key)
            generative_model = genai.GenerativeModel(model)
            response = generative_model.generate_content(full_prompt)
            return response.text
            
    except Exception as e:
        return f"Error calling LLM: {str(e)}"
    
    return "Unsupported model selected."
