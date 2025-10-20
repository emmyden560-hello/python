import os
from dotenv import load_dotenv

load_dotenv()


def get_api_key():
    api_key = os.getenv("API_KEY")
    if not api_key:
        raise ValueError("API key not set.Please set API KEy in .env file")
    return api_key


def get_base_url():
    base_url = os.getenv("BASE_URL")
    if not base_url:
        raise ValueError(" Base url not set.Please set BASE URL in .env file")
    return base_url
