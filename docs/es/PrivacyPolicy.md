---
title: Política de privacidad
description: Política de privacidad de los sitios web, las apps y las funciones con IA de Prima Aestate LLC.
---

# Política de privacidad

::: info
Esta es una traducción que se ofrece como referencia. La [versión en inglés](/PrivacyPolicy) prevalece.
:::

**Última actualización: 23 de diciembre de 2026**

Esta Política de privacidad describe cómo **Prima Aestate LLC** ("Prima Aestate", "nosotros" o "nuestro") trata la información cuando utilizas nuestro sitio web (`https://www.primaaestate.cloud`) y nuestras aplicaciones de software para iOS, iPadOS, macOS, tvOS y extensiones de Safari (en conjunto, los "Servicios"), incluidas **Hello, Hero**, **Web Copilot**, **Cashier Desk**, **HelloRPG**, **Aestate**, **NoMedia**, **Console Mini**, **URL Editor Portable** y **JSON Tree**.

Diseñamos nuestras apps para que sean ligeras y prioricen la privacidad. No exigimos registrar una cuenta, no vendemos tu información personal y no incorporamos SDK de publicidad de terceros en nuestras apps.

## 1. Información que no recopilamos

A menos que nos escribas voluntariamente por correo para obtener asistencia, no solicitamos ni recopilamos tu nombre, dirección de correo electrónico, número de teléfono, dirección física ni geolocalización precisa. La mayoría de nuestras utilidades y funciones pensadas para usarse sin conexión almacenan tus datos localmente en tu dispositivo.

## 2. Funciones con IA y tratamiento por terceros

Algunos Servicios —incluidos **Hello, Hero**, **Web Copilot**, **Cashier Desk** y **HelloRPG**— ofrecen funciones opcionales de inteligencia artificial ("IA").

### Qué se transmite cuando utilizas funciones con IA
Cuando invocas activamente una función con IA, el contenido necesario para atender tu solicitud se transmite mediante una conexión cifrada (TLS/HTTPS o WSS) a través de nuestros servidores de retransmisión regionales en la nube al proveedor externo de modelos de IA que corresponda a la región de tu App Store:

- **Fuera de China continental (global)**: se envía a través de nuestros servidores de retransmisión alojados en Estados Unidos a **Google LLC (Google Gemini API)**.
- **China continental**: se envía a través de nuestros servidores de retransmisión alojados en China continental a **Alibaba Cloud Model Studio — Tongyi Qianwen (通义千问大模型 / Qwen)** (número de registro del LLM: `ZheJiang-TongYiQianWen-20230901`).

El contenido transmitido por cada app incluye:

- **Hello, Hero**: indicaciones de texto, entradas de audio de mensajes de voz, descripciones de personajes seleccionados o personalizados, contexto de la conversación, entradas de texto a voz y flujos de audio de voz en tiempo real durante las llamadas de voz.
- **Web Copilot**: tus indicaciones de diálogo, las capturas de pantalla de páginas web que actives y el texto o contenido estructural de la página web activa que elijas expresamente analizar o con la que decidas interactuar en Safari. Web Copilot no extrae ni captura páginas silenciosamente en segundo plano sin que tú actúes.
- **Cashier Desk**: indicaciones de texto, descripciones de menús o artículos y fotos opcionales de referencia de platos que envíes para obtener asistencia de la IA o generar imágenes con IA. Evita incluir datos personales sensibles de clientes en las indicaciones a la IA.
- **HelloRPG**: indicaciones de diálogo dentro del juego cuando las funciones de chat con IA están activadas.

### Sin registro de contenido en el servidor
Nuestros servidores de retransmisión están diseñados para evitar registrar el contenido de los usuarios. Eliminamos los cuerpos de las respuestas de los registros de la plataforma y **no almacenamos** tus mensajes de chat, audio de voz, contenido de páginas web ni resultados generados por IA en nuestras bases de datos ni en los registros operativos.

### Tratamiento de datos por proveedores externos de IA
- **Google Gemini API (global)**: el contenido enviado a Google Gemini API es tratado por Google LLC conforme a la [Política de privacidad de Google](https://policies.google.com/privacy) y las [Condiciones adicionales del servicio de Gemini API](https://ai.google.dev/gemini-api/terms) mediante configuraciones de API comerciales o de pago.
- **Alibaba Cloud Model Studio / Tongyi Qianwen (通义千问大模型, China continental)**: el contenido enviado a Alibaba Cloud Model Studio (DashScope) es tratado dentro de China continental por Alibaba Cloud conforme a los [avisos legales y la política de privacidad de Alibaba Cloud](https://terms.aliyun.com), los [acuerdos relacionados con Alibaba Cloud Model Studio](https://help.aliyun.com/document_detail/2711833.html) y la normativa aplicable de la República Popular China sobre IA generativa.

Evita enviar contraseñas, credenciales financieras, documentos de identidad oficiales, historiales médicos o información confidencial de terceros a cualquier función con IA.

## 3. Integridad de la app, créditos de uso y compras dentro de la app

Para proteger nuestra retransmisión de IA frente a abusos y gestionar los créditos de uso comprados sin exigir cuentas de usuario, nuestro backend almacena registros técnicos y de facturación limitados:

- **Integridad del dispositivo e identificadores anónimos**: datos de verificación de Apple App Attest / App Transaction y un hash anónimo de instalación o de cuenta, limitado a la app.
- **Enrutamiento regional y detección de la tienda**: nuestras apps leen la tienda (storefront) de tu Apple App Store mediante StoreKit (y, solo en el primer inicio si StoreKit aún no ha devuelto una tienda, el ajuste de región del sistema de tu dispositivo) estrictamente para enviar las solicitudes de IA a la retransmisión regional adecuada (China continental o global). No utilizamos esta señal con fines publicitarios ni para rastrear entre apps.
- **Registro de compras y créditos**: identificadores de transacciones del Apple App Store, ID de productos, saldos de créditos, deducciones por uso e indicadores de restricción antifraude. Los registros de créditos de China continental y global se almacenan de forma independiente y no se comparten ni transfieren entre regiones. Todo el procesamiento de pagos lo gestiona exclusivamente Apple; nunca recibimos ni almacenamos los datos de tu tarjeta de pago.
- **Registros operativos mínimos**: registros de diagnóstico de una línea que contienen únicamente la ruta de la API, el código de estado HTTP, la latencia, el identificador de la app, un hash SHA-256 unidireccional de la referencia de instalación y el código de error, sin direcciones IP, cabeceras de solicitudes ni contenido del usuario.

## 4. Analítica del sitio web

Nuestro sitio web (`https://www.primaaestate.cloud`) utiliza **Google Analytics 4** para medir el tráfico y las visitas a páginas de forma agregada (como las páginas visitadas, la región general y el tipo de navegador). Puedes bloquear Google Analytics o excluirte mediante los ajustes de privacidad del navegador, bloqueadores de contenido o el [complemento de inhabilitación de Google Analytics para navegadores](https://tools.google.com/dlpage/gaoptout). Nuestras apps nativas no utilizan Google Analytics.

## 5. Comunicaciones de asistencia

Si te pones en contacto con nosotros en [support@primaaestate.cloud](mailto:support@primaaestate.cloud), utilizamos tu dirección de correo y tu mensaje únicamente para responder a tu consulta y prestarte asistencia técnica.

## 6. Conservación y eliminación de datos

- **Contenido de IA**: no se almacena en nuestros servidores; se transmite de forma transitoria para generar tu respuesta. Los historiales de conversación locales o los recursos generados permanecen en tu dispositivo hasta que los elimines o desinstales la app.
- **Registros de facturación y créditos**: se conservan durante el tiempo razonablemente necesario para mantener tu saldo de créditos, prevenir el fraude y cumplir las obligaciones fiscales, contables o legales.
- **Solicitudes de eliminación**: para solicitar la eliminación de correos de asistencia o de registros de facturación o cuenta del servidor asociados a tu dispositivo o transacción del App Store, escribe a [support@primaaestate.cloud](mailto:support@primaaestate.cloud).

## 7. Transferencias internacionales de datos

En el caso de los usuarios fuera de China continental, nuestros servidores de retransmisión y la infraestructura de IA de Google pueden tratar datos en Estados Unidos y en otras jurisdicciones fuera de tu país de residencia. En el caso de los usuarios en China continental, las solicitudes de inferencia de IA se envían a nuestra retransmisión de China continental y a la infraestructura nacional de Alibaba Cloud. Cuando la legislación aplicable lo exija, nos basamos en garantías adecuadas y cláusulas contractuales con nuestros proveedores de servicios.

## 8. Tus derechos de privacidad

Según dónde vivas (incluidos el EEE, el Reino Unido, Suiza o California y otros estados de EE. UU.), puedes tener derecho a acceder a la información personal que tenemos sobre ti, corregirla, eliminarla o limitar su tratamiento, o a retirar tu consentimiento para el futuro tratamiento por IA dejando de utilizar las funciones con IA. No "vendemos" ni "compartimos" información personal para publicidad conductual entre contextos según la definición de la legislación de California (CCPA/CPRA). Para ejercer cualquier derecho de privacidad, escribe a [support@primaaestate.cloud](mailto:support@primaaestate.cloud).

## 9. Privacidad de los menores

Nuestros Servicios no están dirigidos a menores de 13 años (o de la edad mínima de consentimiento digital en tu jurisdicción, si es superior), y no recopilamos a sabiendas información personal de menores. Si crees que un menor nos ha facilitado información personal, ponte en contacto con nosotros para que podamos eliminarla.

## 10. Cambios en esta Política

Podemos actualizar esta Política de privacidad periódicamente para reflejar cambios en nuestros Servicios o en los requisitos legales. Publicaremos la política actualizada en esta página y modificaremos la fecha de "Última actualización" que figura arriba.

## 11. Contacto

**Prima Aestate LLC**  
Correo electrónico: [support@primaaestate.cloud](mailto:support@primaaestate.cloud)  
Sitio web: [https://www.primaaestate.cloud](https://www.primaaestate.cloud)

*Historial de cambios: publicada el 8 de abril de 2025. Actualizada el 21 de diciembre de 2026 para detallar el tratamiento por IA, los servicios de terceros, los registros de facturación y la analítica del sitio web. Actualizada el 23 de diciembre de 2026 para documentar el enrutamiento regional de IA en China continental a través de Alibaba Cloud Model Studio (Qwen).*
