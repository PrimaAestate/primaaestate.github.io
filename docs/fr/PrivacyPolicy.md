---
title: Politique de confidentialité
description: Politique de confidentialité des sites web, applications et fonctionnalités basées sur l'IA de Prima Aestate LLC.
---

# Politique de confidentialité

::: info
Cette traduction est fournie à titre informatif uniquement. La [version anglaise](/PrivacyPolicy) fait foi.
:::

**Dernière mise à jour : 23 décembre 2026**

La présente Politique de confidentialité décrit la manière dont **Prima Aestate LLC** (« Prima Aestate », « nous », « notre » ou « nos ») traite les informations lorsque vous utilisez notre site web (`https://www.primaaestate.cloud`) et nos applications logicielles sur iOS, iPadOS, macOS, tvOS ainsi que nos extensions Safari (collectivement, les « Services »), notamment **Hello, Hero**, **Web Copilot**, **Cashier Desk**, **HelloRPG**, **Aestate**, **NoMedia**, **Console Mini**, **URL Editor Portable** et **JSON Tree**.

Nous concevons nos applications pour qu'elles soient légères et respectueuses de la vie privée dès leur conception. Nous n'exigeons aucune création de compte, nous ne vendons pas vos données personnelles et nous n'intégrons aucun SDK publicitaire tiers dans nos applications.

## 1. Informations que nous ne collectons pas

Sauf si vous nous envoyez volontairement un e-mail pour obtenir de l'assistance, nous ne vous demandons ni ne collectons votre nom, votre adresse e-mail, votre numéro de téléphone, votre adresse postale ou votre géolocalisation précise. La plupart de nos fonctionnalités utilitaires et hors ligne stockent vos données localement sur votre appareil.

## 2. Fonctionnalités basées sur l'IA et traitement par des tiers

Certains Services — notamment **Hello, Hero**, **Web Copilot**, **Cashier Desk** et **HelloRPG** — proposent des fonctionnalités optionnelles d'intelligence artificielle (« IA »).

### Données transmises lors de l'utilisation des fonctionnalités d'IA
Lorsque vous activez volontairement une fonctionnalité d'IA, le contenu nécessaire au traitement de votre demande est transmis via une connexion chiffrée (TLS/HTTPS ou WSS), par l'intermédiaire de nos serveurs relais cloud régionaux, au fournisseur de modèle d'IA tiers correspondant à votre région App Store :

- **Hors Chine continentale (Monde)** : acheminé via nos serveurs relais hébergés aux États-Unis vers **Google LLC (Google Gemini API)**.
- **Chine continentale** : acheminé via nos serveurs relais hébergés en Chine continentale vers **Alibaba Cloud Model Studio — Tongyi Qianwen (通义千问大模型 / Qwen)** (numéro d'enregistrement LLM : `ZheJiang-TongYiQianWen-20230901`).

Le contenu transmis selon chaque application comprend :

- **Hello, Hero** : requêtes textuelles, enregistrements audio de messages vocaux, descriptions de personnages sélectionnés ou personnalisés, contexte de conversation, textes envoyés à la synthèse vocale et flux audio vocaux en temps réel lors des appels vocaux.
- **Web Copilot** : vos requêtes conversationnelles, les captures d'écran de pages web déclenchées par vos soins, ainsi que le texte ou la structure de la page web active que vous choisissez explicitement d'analyser ou de manipuler dans Safari. Web Copilot ne collecte ni ne capture silencieusement aucune page en arrière-plan sans votre action.
- **Cashier Desk** : requêtes textuelles, descriptions de menus ou d'articles et photos de référence de plats optionnelles que vous soumettez pour l'assistance IA ou la génération d'images par IA. Veuillez éviter d'inclure des données personnelles sensibles de clients dans vos requêtes IA.
- **HelloRPG** : requêtes de dialogue en jeu lorsque les fonctionnalités de chat IA sont activées.

### Absence de journalisation du contenu côté serveur
Nos serveurs relais sont conçus pour éviter toute journalisation des contenus utilisateur. Nous supprimons les corps de réponse des journaux de plateforme et **ne stockons pas** vos messages de chat, enregistrements vocaux, contenus de pages web ou réponses générées par l'IA dans nos bases de données ou journaux opérationnels.

### Traitement des données par les fournisseurs d'IA tiers
- **Google Gemini API (Monde)** : le contenu envoyé à l'API Google Gemini est traité par Google LLC conformément aux [Règles de confidentialité de Google](https://policies.google.com/privacy) et aux [Conditions d'utilisation supplémentaires de l'API Gemini](https://ai.google.dev/gemini-api/terms) dans le cadre de configurations d'API commerciales/payantes.
- **Alibaba Cloud Model Studio / Tongyi Qianwen (通义千问大模型, Chine continentale)** : le contenu envoyé à Alibaba Cloud Model Studio (DashScope) est traité en Chine continentale par Alibaba Cloud conformément aux [Mentions légales et Politique de confidentialité d'Alibaba Cloud](https://terms.aliyun.com), aux [Accords relatifs à Alibaba Cloud Model Studio](https://help.aliyun.com/document_detail/2711833.html) ainsi qu'à la réglementation applicable de la RPC en matière d'IA générative.

Veuillez éviter de soumettre des mots de passe, des identifiants financiers, des pièces d'identité officielles, des dossiers médicaux ou des informations confidentielles de tiers à toute fonctionnalité d'IA.

## 3. Intégrité de l'application, crédits d'utilisation et achats intégrés

Afin de protéger notre relais IA contre les abus et de gérer les crédits d'utilisation achetés sans nécessiter de compte utilisateur, notre infrastructure backend conserve un ensemble limité de données techniques et de facturation :

- **Intégrité de l'appareil et identifiants anonymes** : données de vérification Apple App Attest / App Transaction ainsi qu'un hachage anonyme d'installation ou de compte propre à l'application.
- **Acheminement régional et détection de la boutique** : nos applications lisent la boutique Apple App Store associée à votre compte via StoreKit (et, uniquement lors du premier lancement si StoreKit n'a pas encore renvoyé de boutique, le réglage régional système de votre appareil) dans le seul but d'acheminer les requêtes IA vers le relais régional approprié (Chine continentale ou Monde). Nous n'utilisons ce signal ni à des fins publicitaires ni pour le suivi inter-applications.
- **Registre des achats et des crédits** : identifiants de transaction Apple App Store, identifiants de produit, soldes de crédits, déductions d'utilisation et indicateurs de restriction anti-fraude. Les registres de crédits de Chine continentale et du reste du monde sont stockés indépendamment et ne sont ni partagés ni transférés entre régions. L'ensemble du traitement des paiements est assuré exclusivement par Apple ; nous ne recevons ni ne stockons jamais les données de votre carte bancaire.
- **Journaux opérationnels minimaux** : entrées de diagnostic sur une ligne contenant uniquement la route API, le code de statut HTTP, la latence, l'identifiant d'application, un hachage unidirectionnel SHA-256 de la référence d'installation et le code d'erreur — sans adresse IP, sans en-têtes de requête et sans contenu utilisateur.

## 4. Mesure d'audience du site web

Notre site web (`https://www.primaaestate.cloud`) utilise **Google Analytics 4** pour mesurer le trafic agrégé et les pages vues (telles que les pages consultées, la région générale et le type de navigateur). Vous pouvez bloquer ou désactiver Google Analytics via les paramètres de confidentialité de votre navigateur, des bloqueurs de contenu ou le [Module complémentaire de navigateur pour la désactivation de Google Analytics](https://tools.google.com/dlpage/gaoptout). Nos applications natives n'utilisent pas Google Analytics.

## 5. Communications avec l'assistance

Si vous nous contactez à l'adresse [support@primaaestate.cloud](mailto:support@primaaestate.cloud), nous utilisons votre adresse e-mail et votre message uniquement pour répondre à votre demande et vous fournir une assistance technique.

## 6. Conservation et suppression des données

- **Contenu IA** : non stocké sur nos serveurs ; transmis de manière transitoire afin de générer votre réponse. Les historiques de conversation locaux ou les ressources générées restent sur votre appareil jusqu'à ce que vous les supprimiez ou désinstalliez l'application.
- **Données de facturation et de crédits** : conservées aussi longtemps que raisonnablement nécessaire pour maintenir votre solde de crédits, prévenir la fraude et respecter nos obligations fiscales, comptables ou légales.
- **Demandes de suppression** : pour demander la suppression d'e-mails d'assistance ou de dossiers de facturation/compte côté serveur associés à votre appareil ou à une transaction App Store, contactez [support@primaaestate.cloud](mailto:support@primaaestate.cloud).

## 7. Transferts internationaux de données

Pour les utilisateurs situés hors de Chine continentale, nos serveurs relais et l'infrastructure d'IA de Google peuvent traiter des données aux États-Unis et dans d'autres juridictions hors de votre pays de résidence. Pour les utilisateurs situés en Chine continentale, les requêtes d'inférence IA sont acheminées vers notre relais en Chine continentale et vers l'infrastructure nationale d'Alibaba Cloud. Lorsque la loi applicable l'exige, nous nous appuyons sur des garanties appropriées et des clauses contractuelles avec nos prestataires de services.

## 8. Vos droits en matière de confidentialité

Selon votre lieu de résidence (y compris l'EEE, le Royaume-Uni, la Suisse, la Californie et d'autres États américains), vous pouvez disposer de droits d'accès, de rectification, de suppression ou de limitation du traitement des données personnelles que nous détenons à votre sujet, ou du droit de retirer votre consentement pour tout traitement IA futur en cessant d'utiliser les fonctionnalités d'IA. Nous ne « vendons » ni ne « partageons » aucune donnée personnelle à des fins de publicité comportementale inter-contextes au sens de la loi californienne (CCPA/CPRA). Pour exercer l'un de vos droits en matière de confidentialité, envoyez un e-mail à [support@primaaestate.cloud](mailto:support@primaaestate.cloud).

## 9. Confidentialité des enfants

Nos Services ne s'adressent pas aux enfants de moins de 13 ans (ou n'ayant pas atteint l'âge minimum du consentement numérique dans votre juridiction, s'il est plus élevé) et nous ne collectons pas sciemment de données personnelles auprès d'enfants. Si vous pensez qu'un enfant nous a fourni des données personnelles, veuillez nous contacter afin que nous puissions les supprimer.

## 10. Modifications de la présente politique

Nous pouvons mettre à jour la présente Politique de confidentialité de temps à autre afin de refléter l'évolution de nos Services ou de nos obligations légales. Nous publierons la politique mise à jour sur cette page et actualiserons la date de « Dernière mise à jour » ci-dessus.

## 11. Nous contacter

**Prima Aestate LLC**  
E-mail : [support@primaaestate.cloud](mailto:support@primaaestate.cloud)  
Site web : [https://www.primaaestate.cloud](https://www.primaaestate.cloud)

*Historique des modifications : Publiée le 8 avril 2025. Mise à jour le 21 décembre 2026 pour détailler le traitement IA, les services tiers, les dossiers de facturation et la mesure d'audience du site web. Mise à jour le 23 décembre 2026 pour documenter l'acheminement régional de l'IA en Chine continentale via Alibaba Cloud Model Studio (Qwen).*
