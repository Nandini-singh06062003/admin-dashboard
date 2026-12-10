import os
from worksphere_analytics.config import get_config, validate_config
def test_config_defaults():
    cfg = get_config()
    assert cfg["ai_provider"] == "mock"
    assert validate_config(cfg) == True
def test_config_env_override(monkeypatch):
    monkeypatch.setenv("AI_PROVIDER", "openai")
    monkeypatch.setenv("AI_ENABLED", "false")
    cfg = get_config()
    assert cfg["ai_provider"] == "openai"
    assert cfg["ai_enabled"] == False
def test_docker_files_exist():
    assert os.path.exists("Dockerfile")
    assert os.path.exists("docker-compose.yml")
    assert os.path.exists(".env.example")
    with open("Dockerfile") as f:
        content = f.read()
        assert "USER appuser" in content
        assert "HEALTHCHECK" in content