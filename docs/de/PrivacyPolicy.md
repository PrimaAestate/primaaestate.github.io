---
title: Datenschutzrichtlinie
description: Datenschutzrichtlinie für die Websites, Apps und KI-gestützten Funktionen der Prima Aestate LLC.
---

# Datenschutzrichtlinie

::: info
Dies ist eine Übersetzung zu Referenzzwecken. Maßgeblich ist die [englische Fassung](/PrivacyPolicy).
:::

**Zuletzt aktualisiert: 23. Dezember 2026**

Diese Datenschutzrichtlinie beschreibt, wie die **Prima Aestate LLC** („Prima Aestate“, „wir“, „uns“ oder „unser“) mit Informationen umgeht, wenn Sie unsere Website (`https://www.primaaestate.cloud`) und unsere Softwareanwendungen für iOS, iPadOS, macOS, tvOS und Safari-Erweiterungen (zusammen die „Dienste“) nutzen, darunter **Hello, Hero**, **Web Copilot**, **Cashier Desk**, **HelloRPG**, **Aestate**, **NoMedia**, **Console Mini**, **URL Editor Portable** und **JSON Tree**.

Wir gestalten unsere Apps so, dass sie schlank sind und den Datenschutz an erste Stelle setzen. Wir verlangen keine Kontoregistrierung, wir verkaufen Ihre personenbezogenen Daten nicht und wir betten keine Werbe-SDKs von Drittanbietern in unsere Apps ein.

## 1. Informationen, die wir nicht erheben

Sofern Sie uns nicht freiwillig eine E-Mail mit einer Supportanfrage senden, erfragen oder erheben wir weder Ihren Namen noch Ihre E-Mail-Adresse, Telefonnummer, Postanschrift oder Ihren genauen Standort. Die meisten unserer Dienstprogramm- und Offline-First-Funktionen speichern Ihre Daten lokal auf Ihrem Gerät.

## 2. KI-gestützte Funktionen und Verarbeitung durch Dritte

Bestimmte Dienste – darunter **Hello, Hero**, **Web Copilot**, **Cashier Desk** und **HelloRPG** – bieten optionale Funktionen mit künstlicher Intelligenz („KI“).

### Was bei der Nutzung von KI-Funktionen übertragen wird
Wenn Sie eine KI-Funktion aktiv aufrufen, werden die zur Erfüllung Ihrer Anfrage erforderlichen Inhalte über eine verschlüsselte Verbindung (TLS/HTTPS oder WSS) über unsere regionalen Cloud-Relay-Server an den für Ihre App Store-Region zuständigen Drittanbieter des KI-Modells übertragen:

- **Außerhalb von Festlandchina (Global)**: Weiterleitung über unsere in den Vereinigten Staaten gehosteten Relay-Server an **Google LLC (Google Gemini API)**.
- **Festlandchina**: Weiterleitung über unsere in Festlandchina gehosteten Relay-Server an **Alibaba Cloud Model Studio — Tongyi Qianwen (通义千问大模型 / Qwen)** (LLM-Registrierungsnummer: `ZheJiang-TongYiQianWen-20230901`).

Die je App übertragenen Inhalte umfassen:

- **Hello, Hero**: Texteingaben (Prompts), Audioeingaben von Sprachnachrichten, ausgewählte oder eigene Charakterbeschreibungen, Gesprächskontext, Eingaben für die Sprachsynthese und Echtzeit-Audiostreams während Sprachanrufen.
- **Web Copilot**: Ihre Dialogeingaben, von Ihnen ausgelöste Bildschirmfotos von Webseiten sowie den Text oder die strukturellen Inhalte der aktiven Webseite, die Sie ausdrücklich in Safari analysieren oder bedienen lassen. Web Copilot liest oder erfasst ohne Ihr Zutun nicht heimlich Seiten im Hintergrund.
- **Cashier Desk**: Texteingaben, Menü- bzw. Artikelbeschreibungen und optionale Referenzfotos von Gerichten, die Sie für KI-Unterstützung oder KI-Bilderzeugung übermitteln. Bitte nehmen Sie keine sensiblen personenbezogenen Kundendaten in KI-Eingaben auf.
- **HelloRPG**: Dialogeingaben im Spiel, wenn KI-Chatfunktionen aktiviert sind.

### Keine serverseitige Protokollierung von Inhalten
Unsere Relay-Server sind so konzipiert, dass sie die Protokollierung von Nutzerinhalten vermeiden. Wir entfernen Antwortinhalte aus den Plattformprotokollen und **speichern** Ihre Chatnachrichten, Sprachaufnahmen, Webseiteninhalte oder KI-generierten Ausgaben **nicht** in unseren Datenbanken oder Betriebsprotokollen.

### Datenverarbeitung durch Drittanbieter von KI
- **Google Gemini API (Global)**: An die Google Gemini API gesendete Inhalte werden von Google LLC gemäß der [Google-Datenschutzerklärung](https://policies.google.com/privacy) und den [zusätzlichen Nutzungsbedingungen für die Gemini API](https://ai.google.dev/gemini-api/terms) über kommerzielle bzw. kostenpflichtige API-Konfigurationen verarbeitet.
- **Alibaba Cloud Model Studio / Tongyi Qianwen (通义千问大模型, Festlandchina)**: An Alibaba Cloud Model Studio (DashScope) gesendete Inhalte werden innerhalb von Festlandchina von Alibaba Cloud gemäß den [rechtlichen Hinweisen und der Datenschutzrichtlinie von Alibaba Cloud](https://terms.aliyun.com), den [Vereinbarungen zu Alibaba Cloud Model Studio](https://help.aliyun.com/document_detail/2711833.html) und den geltenden Vorschriften der VR China zu generativer KI verarbeitet.

Bitte übermitteln Sie keine Passwörter, Finanzzugangsdaten, amtlichen Ausweisnummern, Krankenunterlagen oder vertraulichen Informationen Dritter an KI-Funktionen.

## 3. App-Integrität, Nutzungsguthaben und In-App-Käufe

Um unser KI-Relay vor Missbrauch zu schützen und gekaufte Nutzungsguthaben ohne Benutzerkonten zu verwalten, speichert unser Backend in begrenztem Umfang technische Daten und Abrechnungsdaten:

- **Geräteintegrität und anonyme Kennungen**: Verifizierungsdaten von Apple App Attest / App Transaction sowie ein anonymer, auf die App beschränkter Hash der Installation oder des Kontos.
- **Regionales Routing und Erkennung der Storefront**: Unsere Apps lesen Ihre Apple App Store-Storefront über StoreKit aus (und, nur beim ersten Start, falls StoreKit noch keine Storefront zurückgegeben hat, die Regionseinstellung Ihres Geräts), ausschließlich um KI-Anfragen an das passende regionale Relay (Festlandchina oder Global) zu leiten. Wir verwenden dieses Signal weder für Werbung noch für appübergreifendes Tracking.
- **Kauf- und Guthabenverzeichnis**: Transaktionskennungen des Apple App Store, Produkt-IDs, Guthabenstände, Abzüge für die Nutzung und Sperrkennzeichen zur Betrugsprävention. Die Guthabenverzeichnisse für Festlandchina und Global werden unabhängig voneinander gespeichert und weder regionsübergreifend geteilt noch übertragen. Die gesamte Zahlungsabwicklung erfolgt ausschließlich durch Apple; wir erhalten oder speichern niemals Ihre Zahlungskartendaten.
- **Minimale Betriebsprotokolle**: Einzeilige Diagnoseeinträge, die nur die API-Route, den HTTP-Statuscode, die Latenz, die App-Kennung, einen SHA-256-Einweg-Hash der Installationsreferenz und den Fehlercode enthalten – ohne IP-Adressen, Anfrage-Header oder Nutzerinhalte.

## 4. Website-Analyse

Unsere Website (`https://www.primaaestate.cloud`) verwendet **Google Analytics 4**, um den Datenverkehr und die Seitenaufrufe in zusammengefasster Form zu messen (z. B. besuchte Seiten, ungefähre Region und Browsertyp). Sie können Google Analytics über die Datenschutzeinstellungen Ihres Browsers, Inhaltsblocker oder das [Browser-Add-on zur Deaktivierung von Google Analytics](https://tools.google.com/dlpage/gaoptout) blockieren oder deaktivieren. Unsere nativen Apps verwenden kein Google Analytics.

## 5. Supportkommunikation

Wenn Sie uns unter [support@primaaestate.cloud](mailto:support@primaaestate.cloud) kontaktieren, verwenden wir Ihre E-Mail-Adresse und Nachricht ausschließlich, um Ihre Anfrage zu beantworten und technischen Support zu leisten.

## 6. Speicherdauer und Löschung von Daten

- **KI-Inhalte**: Werden nicht auf unseren Servern gespeichert, sondern nur vorübergehend übertragen, um Ihre Antwort zu erzeugen. Lokale Gesprächsverläufe oder erzeugte Dateien verbleiben auf Ihrem Gerät, bis Sie sie löschen oder die App deinstallieren.
- **Abrechnungs- und Guthabendaten**: Werden so lange aufbewahrt, wie es vernünftigerweise erforderlich ist, um Ihren Guthabenstand zu führen, Betrug zu verhindern und steuerliche, buchhalterische oder rechtliche Pflichten zu erfüllen.
- **Löschanfragen**: Um die Löschung von Support-E-Mails oder serverseitigen Abrechnungs- bzw. Kontodaten zu verlangen, die mit Ihrem Gerät oder Ihrer App Store-Transaktion verknüpft sind, wenden Sie sich an [support@primaaestate.cloud](mailto:support@primaaestate.cloud).

## 7. Internationale Datenübermittlungen

Bei Nutzern außerhalb von Festlandchina können unsere Relay-Server und die KI-Infrastruktur von Google Daten in den Vereinigten Staaten und anderen Rechtsordnungen außerhalb Ihres Wohnsitzlandes verarbeiten. Bei Nutzern in Festlandchina werden KI-Inferenzanfragen an unser Relay in Festlandchina und die inländische Infrastruktur von Alibaba Cloud geleitet. Soweit nach geltendem Recht erforderlich, stützen wir uns auf geeignete Garantien und vertragliche Bestimmungen mit unseren Dienstleistern.

## 8. Ihre Datenschutzrechte

Je nach Wohnort (einschließlich EWR, Vereinigtes Königreich, Schweiz oder Kalifornien und anderer US-Bundesstaaten) haben Sie möglicherweise das Recht, auf die personenbezogenen Daten, die wir über Sie speichern, zuzugreifen, sie zu berichtigen, zu löschen oder ihre Verarbeitung einzuschränken oder die Einwilligung in eine künftige KI-Verarbeitung zu widerrufen, indem Sie die Nutzung der KI-Funktionen einstellen. Wir „verkaufen“ oder „teilen“ keine personenbezogenen Daten für kontextübergreifende verhaltensbasierte Werbung im Sinne des kalifornischen Rechts (CCPA/CPRA). Um ein Datenschutzrecht auszuüben, schreiben Sie an [support@primaaestate.cloud](mailto:support@primaaestate.cloud).

## 9. Datenschutz von Kindern

Unsere Dienste richten sich nicht an Kinder unter 13 Jahren (oder unter dem Mindestalter für die digitale Einwilligung in Ihrer Rechtsordnung, sofern dieses höher ist), und wir erheben nicht wissentlich personenbezogene Daten von Kindern. Wenn Sie glauben, dass ein Kind uns personenbezogene Daten übermittelt hat, kontaktieren Sie uns bitte, damit wir sie löschen können.

## 10. Änderungen dieser Richtlinie

Wir können diese Datenschutzrichtlinie von Zeit zu Zeit aktualisieren, um Änderungen unserer Dienste oder rechtlicher Anforderungen zu berücksichtigen. Wir veröffentlichen die aktualisierte Richtlinie auf dieser Seite und passen das oben angegebene Datum „Zuletzt aktualisiert“ an.

## 11. Kontakt

**Prima Aestate LLC**  
E-Mail: [support@primaaestate.cloud](mailto:support@primaaestate.cloud)  
Website: [https://www.primaaestate.cloud](https://www.primaaestate.cloud)

*Änderungsverlauf: Veröffentlicht am 8. April 2025. Aktualisiert am 21. Dezember 2026, um die KI-Verarbeitung, Dienste von Drittanbietern, Abrechnungsdaten und die Website-Analyse näher zu beschreiben. Aktualisiert am 23. Dezember 2026, um das regionale KI-Routing für Festlandchina über Alibaba Cloud Model Studio (Qwen) zu dokumentieren.*
