"""Verifica índice e histórico local sem imprimir o conteúdo dos achados."""
import re
import subprocess
import sys
import tempfile
from pathlib import Path

PROIBIDO = re.compile(
    r"(?:^|/)(?:\.env(?:\..*)?|\.npmrc|\.netrc|\.pypirc|id_rsa|id_ed25519|"
    r"(?:credentials|secrets?)\.(?:json|ya?ml|toml)|.*\.(?:pem|key|pfx|p12|sqlite3?|db|log))$"
    r"|(?:^|/)(?:\.eve|\.ssh|entradas|node_modules|\.canary-local)/", re.I
)


def conferir():
    dados = subprocess.check_output(["git", "ls-files", "-z"])
    caminhos = [p.decode("utf-8") for p in dados.split(b"\0") if p]
    if any(PROIBIDO.search(p) for p in caminhos):
        sys.exit("Arquivo de configuração privada ou de execução no índice.")
    with tempfile.TemporaryDirectory() as tmp:
        pasta = Path(tmp).resolve().as_posix() + "/"
        subprocess.run(["git", "checkout-index", "--all", "--prefix=" + pasta], check=True)
        flags = ["--redact", "--ignore-gitleaks-allow", "--no-banner"]
        subprocess.run(["gitleaks", "dir", tmp, *flags], check=True)
    if subprocess.run(["git", "rev-parse", "--verify", "--quiet", "HEAD"],
                      stdout=subprocess.DEVNULL).returncode == 0:
        subprocess.run(["gitleaks", "git", ".", "--log-opts=--all", *flags], check=True)


if __name__ == "__main__":
    conferir()
