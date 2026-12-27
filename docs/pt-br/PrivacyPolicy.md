---
title: Política de Privacidade
description: Política de Privacidade dos sites, apps e recursos com IA da Prima Aestate LLC.
---

# Política de Privacidade

::: info
Esta é uma tradução para referência. A [versão em inglês](/PrivacyPolicy) prevalece.
:::

**Última atualização: 23 de dezembro de 2026**

Esta Política de Privacidade descreve como a **Prima Aestate LLC** ("Prima Aestate", "nós" ou "nosso") trata informações quando você usa nosso site (`https://www.primaaestate.cloud`) e nossos aplicativos de software no iOS, iPadOS, macOS, tvOS e extensões do Safari (em conjunto, os "Serviços"), incluindo **Hello, Hero**, **Web Copilot**, **Cashier Desk**, **HelloRPG**, **Aestate**, **NoMedia**, **Console Mini**, **URL Editor Portable** e **JSON Tree**.

Projetamos nossos apps para serem leves e priorizarem a privacidade. Não exigimos cadastro de conta, não vendemos suas informações pessoais e não incorporamos SDKs de publicidade de terceiros em nossos apps.

## 1. Informações que não coletamos

A menos que você voluntariamente nos envie um e-mail pedindo suporte, não solicitamos nem coletamos seu nome, endereço de e-mail, número de telefone, endereço físico ou geolocalização precisa. A maioria dos nossos recursos utilitários e que priorizam o funcionamento offline armazena seus dados localmente no seu dispositivo.

## 2. Recursos com IA e processamento por terceiros

Alguns Serviços — incluindo **Hello, Hero**, **Web Copilot**, **Cashier Desk** e **HelloRPG** — oferecem recursos opcionais de inteligência artificial ("IA").

### O que é transmitido quando você usa recursos de IA
Quando você aciona ativamente um recurso de IA, o conteúdo necessário para atender à sua solicitação é transmitido por uma conexão criptografada (TLS/HTTPS ou WSS) através dos nossos servidores de retransmissão regionais na nuvem ao provedor terceirizado de modelos de IA aplicável à região da sua App Store:

- **Fora da China Continental (Global)**: encaminhado por nossos servidores de retransmissão hospedados nos Estados Unidos para a **Google LLC (Google Gemini API)**.
- **China Continental**: encaminhado por nossos servidores de retransmissão hospedados na China Continental para o **Alibaba Cloud Model Studio — Tongyi Qianwen (通义千问大模型 / Qwen)** (Número de registro do LLM: `ZheJiang-TongYiQianWen-20230901`).

O conteúdo transmitido por app inclui:

- **Hello, Hero**: prompts de texto, entradas de áudio de mensagens de voz, descrições de personagens selecionadas ou personalizadas, contexto da conversa, entradas de conversão de texto em fala e fluxos de áudio de voz em tempo real durante chamadas de voz.
- **Web Copilot**: seus prompts de diálogo, capturas de tela de páginas da web acionadas pelo usuário e o texto ou conteúdo estrutural da página da web ativa que você escolher explicitamente analisar ou com a qual interagir no Safari. O Web Copilot não extrai nem captura silenciosamente páginas em segundo plano sem uma ação sua.
- **Cashier Desk**: prompts de texto, descrições de cardápio/itens e fotos opcionais de referência de pratos que você enviar para assistência de IA ou geração de imagens por IA. Evite incluir dados pessoais sensíveis de clientes nos prompts de IA.
- **HelloRPG**: prompts de diálogo dentro do jogo quando os recursos de conversa com IA estão ativados.

### Sem registro de conteúdo no servidor
Nossos servidores de retransmissão são projetados para evitar o registro de conteúdo do usuário. Removemos os corpos das respostas dos logs da plataforma e **não armazenamos** suas mensagens de conversa, áudio de voz, conteúdo de páginas da web ou resultados gerados por IA em nossos bancos de dados ou logs operacionais.

### Tratamento de dados por provedores terceirizados de IA
- **Google Gemini API (Global)**: o conteúdo enviado à Google Gemini API é processado pela Google LLC de acordo com a [Política de Privacidade do Google](https://policies.google.com/privacy) e os [Termos de Serviço Adicionais da Gemini API](https://ai.google.dev/gemini-api/terms), por meio de configurações de API comerciais/pagas.
- **Alibaba Cloud Model Studio / Tongyi Qianwen (通义千问大模型, China Continental)**: o conteúdo enviado ao Alibaba Cloud Model Studio (DashScope) é processado dentro da China Continental pela Alibaba Cloud de acordo com os [Avisos Legais e Política de Privacidade da Alibaba Cloud](https://terms.aliyun.com), os [Acordos Relacionados ao Alibaba Cloud Model Studio](https://help.aliyun.com/document_detail/2711833.html) e os regulamentos aplicáveis da República Popular da China sobre IA generativa.

Evite enviar senhas, credenciais financeiras, documentos de identidade emitidos pelo governo, prontuários médicos ou informações confidenciais de terceiros a qualquer recurso de IA.

## 3. Integridade do app, créditos de uso e compras dentro do app

Para proteger nossa retransmissão de IA contra abusos e gerenciar os créditos de uso comprados sem exigir contas de usuário, nosso backend armazena registros técnicos e de cobrança limitados:

- **Integridade do dispositivo e identificadores anônimos**: dados de verificação do Apple App Attest / App Transaction e um hash anônimo de instalação ou conta, restrito ao app.
- **Roteamento regional e detecção da loja**: nossos apps leem a loja (storefront) da sua Apple App Store por meio do StoreKit (e, somente na primeira abertura caso o StoreKit ainda não tenha retornado uma loja, o ajuste de região do sistema do seu dispositivo) estritamente para encaminhar as solicitações de IA à retransmissão regional apropriada (China Continental ou Global). Não usamos esse sinal para publicidade nem para rastreamento entre apps.
- **Registro de compras e créditos**: identificadores de transações da Apple App Store, IDs de produtos, saldos de créditos, deduções de uso e sinalizadores de restrição antifraude. Os registros de créditos da China Continental e Global são armazenados de forma independente e não são compartilhados nem transferidos entre regiões. Todo o processamento de pagamentos é feito exclusivamente pela Apple; nunca recebemos nem armazenamos os dados do seu cartão de pagamento.
- **Logs operacionais mínimos**: registros de diagnóstico de uma linha contendo apenas a rota da API, o código de status HTTP, a latência, o identificador do app, um hash SHA-256 unidirecional da referência de instalação e o código de erro — sem endereços IP, cabeçalhos de solicitação ou conteúdo do usuário.

## 4. Análise de dados do site

Nosso site (`https://www.primaaestate.cloud`) usa o **Google Analytics 4** para medir o tráfego agregado e as visualizações de página (como páginas visitadas, região geral e tipo de navegador). Você pode bloquear ou desativar o Google Analytics usando os ajustes de privacidade do navegador, bloqueadores de conteúdo ou o [complemento do navegador para desativação do Google Analytics](https://tools.google.com/dlpage/gaoptout). Nossos apps nativos não usam o Google Analytics.

## 5. Comunicações de suporte

Se você entrar em contato conosco pelo e-mail [support@primaaestate.cloud](mailto:support@primaaestate.cloud), usaremos seu endereço de e-mail e sua mensagem exclusivamente para responder à sua consulta e prestar suporte técnico.

## 6. Retenção e exclusão de dados

- **Conteúdo de IA**: não é armazenado em nossos servidores; é transmitido de forma transitória para gerar sua resposta. Os históricos de conversa locais ou os materiais gerados permanecem no seu dispositivo até que você os apague ou desinstale o app.
- **Registros de cobrança e créditos**: mantidos pelo tempo razoavelmente necessário para manter seu saldo de créditos, prevenir fraudes e cumprir obrigações tributárias, contábeis ou legais.
- **Solicitações de exclusão**: para solicitar a exclusão de e-mails de suporte ou de registros de cobrança/conta no servidor associados ao seu dispositivo ou transação da App Store, escreva para [support@primaaestate.cloud](mailto:support@primaaestate.cloud).

## 7. Transferências internacionais de dados

Para usuários fora da China Continental, nossos servidores de retransmissão e a infraestrutura de IA do Google podem processar dados nos Estados Unidos e em outras jurisdições fora do seu país de residência. Para usuários na China Continental, as solicitações de inferência de IA são encaminhadas à nossa retransmissão na China Continental e à infraestrutura doméstica da Alibaba Cloud. Quando exigido pela legislação aplicável, contamos com salvaguardas apropriadas e termos contratuais com nossos prestadores de serviços.

## 8. Seus direitos de privacidade

Dependendo de onde você mora (incluindo o EEE, o Reino Unido, a Suíça ou a Califórnia e outros estados dos EUA), você pode ter o direito de acessar, corrigir, excluir ou restringir o tratamento das informações pessoais que mantemos sobre você, ou de retirar o consentimento para o processamento futuro por IA deixando de usar os recursos de IA. Não "vendemos" nem "compartilhamos" informações pessoais para publicidade comportamental entre contextos, conforme definido pela legislação da Califórnia (CCPA/CPRA). Para exercer qualquer direito de privacidade, envie um e-mail para [support@primaaestate.cloud](mailto:support@primaaestate.cloud).

## 9. Privacidade de crianças

Nossos Serviços não são direcionados a crianças menores de 13 anos (ou da idade mínima para consentimento digital na sua jurisdição, quando superior), e não coletamos conscientemente informações pessoais de crianças. Se você acredita que uma criança nos forneceu informações pessoais, entre em contato conosco para que possamos excluí-las.

## 10. Alterações nesta Política

Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossos Serviços ou exigências legais. Publicaremos a política atualizada nesta página e revisaremos a data de "Última atualização" acima.

## 11. Fale conosco

**Prima Aestate LLC**  
E-mail: [support@primaaestate.cloud](mailto:support@primaaestate.cloud)  
Site: [https://www.primaaestate.cloud](https://www.primaaestate.cloud)

*Histórico de alterações: publicada em 8 de abril de 2025. Atualizada em 21 de dezembro de 2026 para detalhar o processamento por IA, os serviços de terceiros, os registros de cobrança e a análise de dados do site. Atualizada em 23 de dezembro de 2026 para documentar o roteamento regional de IA na China Continental por meio do Alibaba Cloud Model Studio (Qwen).*
