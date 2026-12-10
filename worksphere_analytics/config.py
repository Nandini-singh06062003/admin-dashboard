import os
def get_config():
    return {
        "database_url": os.getenv("DATABASE_URL", "sqlite:///./local.db"),
        "redis_url": os.getenv("REDIS_URL", "redis://localhost:6379/0"),
        "ai_provider": os.getenv("AI_PROVIDER", "mock"),
        "ai_model": os.getenv("AI_MODEL", "mock-model-v1"),
        "ai_enabled": os.getenv("AI_ENABLED", "true").lower() == "true",
    }
def validate_config(cfg):
    if not cfg["database_url"]:
        raise ValueError("DATABASE_URL missing")
    return True