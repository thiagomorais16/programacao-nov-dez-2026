# Avisos para todos

O texto de avisoGeral no fim de config.js aparece quando alguém abre ou recarrega a versão publicada. Use "" para removê-lo. A cópia offline conserva o texto do dia em que foi gerada.

## Ativar notificações no celular

1. Confira o endereço HTTPS do app em Settings → Pages no GitHub. A pasta publicada precisa conter index.html, os arquivos JS, o CSS, o manifesto, os ícones e os PDFs. Preserve a pasta .git e suas alterações locais. Resolva qualquer conflito pendente antes de enviar.
2. Em https://onesignal.com crie um app dedicado a esta agenda. Escolha Web → Custom Code. Para o endereço padrão do seu GitHub Pages, use a origem https://thiagomorais16.github.io se for esse o domínio confirmado. Se usar domínio próprio, informe a origem real. O código detecta a subpasta sozinho.
3. Copie o App ID público do painel para oneSignalAppId em config.js, entre aspas. Jamais publique a chave REST. Salve e publique. Confira se OneSignalSDKWorker.js abre no mesmo endereço da pasta do app, sem erro 404.
4. No celular, abra o site HTTPS, toque em Ativar notificações e permita. No iPhone ou iPad com iOS 16.4 ou posterior, adicione o site à Tela de Início pelo Safari e abra pelo ícone antes de ativar. Repita em cada aparelho.
5. Confira a inscrição no painel do OneSignal. Faça um teste apenas no seu aparelho. Para avisar os inscritos, crie uma mensagem Push no painel, selecione todos os inscritos do app e use o link completo da agenda como destino. Revise antes de enviar. Exemplo de texto — A programação mudou. Abra a agenda para conferir.
6. Para parar de receber, toque em Desativar notificações.

O envio é manual. Alterar o GitHub não dispara avisos. O serviço processa dados de inscrição do navegador. O código não envia a seleção de nome como identificador. Evite dados pessoais na mensagem, pois ela pode aparecer na tela bloqueada. Qualquer visitante com acesso ao site pode se inscrever. Se o site for público, os PDFs e as escalas também ficam acessíveis.
