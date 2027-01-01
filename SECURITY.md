# Como manter credenciais fora do Git

Use variáveis de ambiente ou o gerenciador de credenciais da máquina. Configure segredos de CI nas configurações do repositório. Use dados fictícios para reproduções públicas. Preserve capturas, relatórios privados, sessões e bancos locais fora do projeto.

Depois de selecionar os arquivos com Git, execute `python verificar_segredos.py` na raiz antes do commit e antes do envio. O script usa Python 3, Git e [Gitleaks](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) no PATH. Ele analisa a cópia do índice e o histórico disponível. A CI repete a análise após o envio.

Revise o diff e os arquivos gerados. A análise automática pode deixar passar dados sensíveis. Se encontrar uma credencial, interrompa a publicação, revogue ou substitua a credencial e comunique o caso em canal privado, sem reproduzir o valor em uma issue.
