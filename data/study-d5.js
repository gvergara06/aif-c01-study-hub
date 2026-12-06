/* Domain 5 — Security, Compliance, and Governance for AI Solutions (study sections) */
AIF.addSections([
{ id:"d5-security", d:5, title:"Seguridad de sistemas de IA: IAM, cifrado, red, datos",
  html:
"<h3>Modelo de responsabilidad compartida (shared responsibility)</h3>"+
"<table><tr><th>AWS: seguridad DE la nube</th><th>Cliente: seguridad EN la nube</th></tr>"+
"<tr><td>Hardware, instalaciones, red, virtualización; infraestructura y operación de servicios gestionados (Bedrock, SageMaker AI, S3).</td><td>Datos y su clasificación, IAM y accesos, guardrails, cifrado de datos de la app, configuración de red, código y prompts.</td></tr></table>"+
"<p>Controles compartidos: gestión de parches, gestión de configuración, concienciación y capacitación. Cuanto más gestionado el servicio (Bedrock &gt; SageMaker AI &gt; EC2), menos responsabilidad del cliente.</p>"+
"<h3>Servicios y funciones clave</h3>"+
"<table><tr><th>Servicio</th><th>Úsalo para</th></tr>"+
"<tr><td><b>IAM</b> (usuarios, grupos, roles, políticas JSON)</td><td>Control de acceso con <b>mínimo privilegio</b>; <b>roles</b> para que servicios (Bedrock, SageMaker, Lambda) actúen en tu nombre. Ej.: permitir bedrock:InvokeModel solo sobre el ARN de un modelo.</td></tr>"+
"<tr><td><b>AWS KMS</b></td><td>Claves de cifrado <b>en reposo</b> (S3 SSE-KMS, modelos personalizados, knowledge bases). Customer managed keys = control y auditoría.</td></tr>"+
"<tr><td>TLS</td><td>Cifrado <b>en tránsito</b> (Bedrock exige TLS 1.2 como mínimo).</td></tr>"+
"<tr><td><b>Amazon Macie</b></td><td>Descubrir PII/datos sensibles en <b>S3</b>.</td></tr>"+
"<tr><td><b>VPC endpoints / AWS PrivateLink</b></td><td>Acceso privado a Bedrock/SageMaker sin internet (interface endpoint); <b>S3 gateway endpoint</b> para S3.</td></tr>"+
"<tr><td><b>AWS Secrets Manager</b></td><td>Guardar y rotar secretos (API keys de herramientas de agentes, credenciales de BD).</td></tr>"+
"<tr><td><b>Amazon Bedrock Guardrails</b></td><td>Filtrar entradas/salidas (toxicidad, PII, temas, ataques de prompt).</td></tr>"+
"<tr><td><b>AgentCore Identity</b> / <b>Policy in AgentCore</b></td><td>Identidad y credenciales de agentes / reglas deterministas sobre llamadas a herramientas (ver sección GenAI).</td></tr></table>"+
"<div class=\"tip\">Patrón clásico: 'Bedrock debe leer un bucket cifrado con KMS' → el <b>rol IAM de servicio</b> necesita permisos de S3 <b>y</b> kms:Decrypt. 'App en subred privada sin internet' → <b>interface VPC endpoint (PrivateLink)</b>, no NAT gateway.</div>"+
"<h3>Privacidad de datos en Bedrock</h3><ul>"+
"<li>Bedrock no usa tus prompts y respuestas para entrenar modelos de AWS ni los comparte con terceros.</li>"+
"<li>Los proveedores de modelos no tienen acceso a las <b>model deployment accounts</b> (operadas por AWS) ni a tus prompts o logs.</li>"+
"<li>El fine-tuning crea una copia privada del modelo en tu cuenta.</li></ul>"+
"<h3>Citación de fuentes y origen de los datos</h3><ul>"+
"<li><b>Source citation</b>: atribuir datasets, bases y fuentes con sus licencias/términos de uso. En RAG, Bedrock Knowledge Bases devuelve citas.</li>"+
"<li><b>Documenting data origins / data lineage</b>: proceso de recolección, limpieza, curación y transformaciones.</li>"+
"<li><b>Cataloging</b>: organizar y documentar datasets (AWS Glue Data Catalog; SageMaker Catalog para gobierno de datos y modelos).</li>"+
"<li><b>SageMaker Model Cards</b>: fuentes, licencias y sesgos conocidos del entrenamiento.</li></ul>"+
"<h3>Ingeniería de datos segura (secure data engineering)</h3>"+
"<table><tr><th>Práctica</th><th>Ejemplos</th></tr>"+
"<tr><td><b>Calidad de datos</b></td><td>Completitud, exactitud, actualidad (timeliness), consistencia; profiling y monitoreo; linaje.</td></tr>"+
"<tr><td><b>Privacy-enhancing technologies</b></td><td>Masking, ofuscación, tokenización, cifrado.</td></tr>"+
"<tr><td><b>Control de acceso</b></td><td>Marco de gobernanza, RBAC y permisos finos (AWS Lake Formation para data lakes), SSO, MFA, registrar accesos, revisar permisos periódicamente.</td></tr>"+
"<tr><td><b>Integridad</b></td><td>Datos completos y sin errores, backups y recuperación, linaje y audit trails, probar los controles.</td></tr></table>"+
"<div class=\"trap\">Macie NO cifra ni escanea vulnerabilidades: solo descubre datos sensibles en S3. Inspector NO busca PII. KMS cifra, pero no 'oculta' PII al usuario que lee la respuesta (eso es Guardrails Mask).</div>" },

{ id:"d5-governance", d:5, title:"Gobernanza, cumplimiento y protocolos",
  html:
"<p><b>Gobernanza</b>: políticas, guías y mecanismos de supervisión para que la IA agregue valor, gestione riesgos y cumpla requisitos legales. <b>Cumplimiento (compliance)</b>: adherirse a regulaciones (salud, finanzas, legal = cargas reguladas).</p>"+
"<h3>Servicios de gobernanza y cumplimiento</h3>"+
"<table><tr><th>Servicio</th><th>Pregunta que responde</th></tr>"+
"<tr><td><b>AWS Config</b></td><td>¿Cómo está y cómo cambió la configuración de mis recursos? ¿Cumplen las reglas? (bucket público, notebook con internet). Por Región, agregable entre cuentas.</td></tr>"+
"<tr><td><b>AWS CloudTrail</b></td><td>¿Quién llamó a qué API y cuándo? (auditoría; Event history de 90 días habilitado por defecto; trails a S3/CloudWatch Logs).</td></tr>"+
"<tr><td><b>Amazon Inspector</b></td><td>¿Tienen vulnerabilidades (CVE) mis EC2, imágenes ECR y Lambda?</td></tr>"+
"<tr><td><b>AWS Artifact</b></td><td>¿Dónde descargo los reportes de cumplimiento de AWS (SOC, ISO, PCI) y acepto acuerdos (BAA)?</td></tr>"+
"<tr><td><b>AWS Trusted Advisor</b></td><td>¿Qué buenas prácticas incumplo? (costo, rendimiento, seguridad, tolerancia a fallos, límites, excelencia operacional).</td></tr>"+
"<tr><td><b>Amazon CloudWatch</b></td><td>Métricas, logs y alarmas operativas (incl. logs de invocación de Bedrock).</td></tr>"+
"<tr><td>AWS Audit Manager</td><td>Recopilar evidencia de tu uso frente a frameworks (incl. <i>AWS generative AI best practices framework v2</i> para Bedrock y SageMaker AI).</td></tr></table>"+
"<div class=\"trap\">AWS Audit Manager aparece en material de estudio anterior, pero ya <b>no acepta nuevos clientes</b> y no figura en la lista actual de servicios in-scope. Si aparece: Audit Manager = evidencia de TU cumplimiento; Artifact = reportes de AWS.</div>"+
"<h3>Estándares y regulaciones</h3><ul>"+
"<li>AWS cumple más de 140 estándares/certificaciones: <b>ISO</b>, <b>SOC</b>, <b>NIST</b>, ENISA, <b>HIPAA</b>, <b>GDPR</b>, <b>PCI DSS</b>.</li>"+
"<li><b>Leyes de algorithm accountability</b> (EU AI Act, normas de estados/ciudades de EE. UU.): algoritmos transparentes y explicables, equidad, no discriminación.</li>"+
"<li>Retos de cumplimiento en IA: complejidad/opacidad, dinamismo, capacidades emergentes, riesgos únicos (sesgo algorítmico y humano, privacidad, desinformación).</li>"+
"<li>Que AWS esté certificado <b>no</b> hace que tu aplicación cumpla automáticamente (responsabilidad compartida).</li></ul>"+
"<h3>Estrategias de gobernanza de datos</h3>"+
"<table><tr><th>Concepto</th><th>Qué cubre</th></tr>"+
"<tr><td><b>Data lifecycle</b></td><td>Recolección → procesamiento → almacenamiento → consumo → archivado.</td></tr>"+
"<tr><td><b>Logging</b></td><td>Entradas, salidas, métricas de desempeño, eventos del sistema.</td></tr>"+
"<tr><td><b>Residency</b></td><td>Dónde se procesan y guardan los datos (regulación, privacidad, cercanía cómputo-datos). Ej.: Regiones UE + inferencia cross-Region geográfica EU.</td></tr>"+
"<tr><td><b>Monitoring / observation</b></td><td>Calidad, anomalías, data drift.</td></tr>"+
"<tr><td><b>Retention</b></td><td>Requisitos regulatorios, datos históricos para reentrenar, costo (S3 Lifecycle, Glacier, Object Lock).</td></tr></table>"+
"<p>Estructura: consejo de gobierno de datos; roles de <b>data owner, data steward, data custodian</b>; acuerdos para compartir datos.</p>"+
"<h3>Protocolos de gobernanza</h3><ul>"+
"<li><b>Comité/board de gobernanza de IA</b> multidisciplinario (legal, cumplimiento, privacidad, expertos) con roles definidos.</li>"+
"<li><b>Políticas</b>: manejo de datos, entrenamiento, validación de salidas, seguridad, supervisión humana, PI, sesgo, privacidad.</li>"+
"<li><b>Review cadence</b>: calendario claro (mensual, trimestral, anual) con revisiones técnicas (desempeño, calidad de datos, robustez) y no técnicas (políticas, IA responsable, regulación).</li>"+
"<li><b>Review strategies</b>: pruebas y validación antes de desplegar; marcos claros para decidir.</li>"+
"<li><b>Estándares de transparencia</b>: publicar información de modelos y datos, documentar limitaciones, canales de feedback.</li>"+
"<li><b>Capacitación del equipo</b>: políticas, mitigación de sesgo, IA responsable, colaboración interfuncional, certificación.</li></ul>"+
"<h3>Generative AI Security Scoping Matrix</h3>"+
"<table><tr><th>Scope</th><th>Tipo</th><th>Ejemplo</th></tr>"+
"<tr><td>1</td><td>Consumer app</td><td>Servicio público de GenAI para consumidores</td></tr>"+
"<tr><td>2</td><td>Enterprise app</td><td>SaaS con funciones GenAI (Amazon Q Developer)</td></tr>"+
"<tr><td>3</td><td>Pre-trained models</td><td>Tu app sobre un modelo base en Bedrock</td></tr>"+
"<tr><td>4</td><td>Fine-tuned models</td><td>Modelo de Bedrock personalizado, SageMaker JumpStart ajustado</td></tr>"+
"<tr><td>5</td><td>Self-trained models</td><td>Entrenar desde cero en SageMaker AI</td></tr></table>"+
"<p>Disciplinas de seguridad a evaluar en cada scope: gobernanza y cumplimiento, legal y privacidad, gestión de riesgos, controles, resiliencia.</p>"+
"<div class=\"tip\">RAG no cambia el scope: una app propia con modelo base de Bedrock + RAG sigue siendo Scope 3. Modificar los pesos (fine-tuning) lleva a Scope 4.</div>" },

{ id:"d5-genai-security", d:5, title:"Seguridad específica de IA generativa",
  html:
"<h3>Amenazas (prompt misuses)</h3>"+
"<table><tr><th>Amenaza</th><th>Descripción</th><th>Mitigación</th></tr>"+
"<tr><td><b>Prompt injection / hijacking</b></td><td>Instrucciones incrustadas en la entrada (o en documentos recuperados) que secuestran la app.</td><td>Guardrails (prompt attack), validación y sanitización, separar instrucciones de datos, mínimo privilegio en herramientas.</td></tr>"+
"<tr><td><b>Jailbreaking</b></td><td>Evadir las restricciones de seguridad del modelo.</td><td>Guardrails content filters + prompt attack.</td></tr>"+
"<tr><td><b>Poisoning</b></td><td>Datos maliciosos o sesgados en el entrenamiento.</td><td>Fuentes curadas, linaje, validación de datos.</td></tr>"+
"<tr><td><b>Prompt leaking</b></td><td>Revelar el prompt de sistema o entradas previas.</td><td>No poner secretos en prompts; filtro de prompt attack.</td></tr>"+
"<tr><td><b>Exposure / data leakage</b></td><td>El modelo revela datos sensibles de entrenamiento o contexto.</td><td>No entrenar con PII innecesaria (Macie), sensitive information filters, control de acceso a fuentes de RAG.</td></tr>"+
"<tr><td><b>Toxicity</b></td><td>Contenido ofensivo o inapropiado.</td><td>Curar datos, content filters.</td></tr></table>"+
"<p><b>OWASP Top 10 for LLM Applications</b> (referencia de la industria) incluye: prompt injection, sensitive information disclosure, supply chain, data and model poisoning, improper output handling, excessive agency, system prompt leakage, vector and embedding weaknesses, misinformation y unbounded consumption.</p>"+
"<h3>Consideraciones de seguridad y privacidad</h3><ul>"+
"<li><b>Application security</b> y <b>threat detection</b> (contenido falso, datos manipulados, ataques automatizados; analizar tráfico y comportamiento).</li>"+
"<li><b>Vulnerability management</b>: evaluaciones, pentesting, revisión de código, parches → <b>Amazon Inspector</b>.</li>"+
"<li><b>Infrastructure protection</b>: acceso, segmentación de red (VPC, PrivateLink), cifrado, resiliencia.</li>"+
"<li><b>Cifrado en reposo y en tránsito</b> (KMS, TLS), claves protegidas.</li>"+
"<li><b>Prevención de fuga de datos</b>: control de acceso a las fuentes de RAG (filtros de metadatos por usuario en Knowledge Bases), sensitive information filters (Block/Mask), no poner secretos en prompts, mínimo privilegio en herramientas.</li><li><b>Filtrado y validación de salidas</b>: Guardrails sobre la respuesta; tratar la salida del modelo como entrada no confiable y validarla en código (esquema, allowlist, rol de solo lectura) antes de ejecutar acciones.</li>"+
"<li><b>Audit trail y logging de interacciones</b>: <b>model invocation logging</b> de Bedrock (prompts/respuestas a CloudWatch Logs/S3, desactivado por defecto) + <b>CloudTrail</b> (llamadas a API). Ojo: esos logs contienen el texto completo de prompts y respuestas (pueden incluir PII), así que protégelos con cifrado KMS y acceso de mínimo privilegio.</li></ul>"+
"<h3>Agentes seguros: Amazon Bedrock AgentCore</h3><ul>"+
"<li><b>AgentCore Identity</b>: identidad, acceso y autenticación de agentes; compatible con IdPs existentes (Cognito, Okta, Entra ID, Auth0); guarda credenciales (OAuth, API keys) para actuar en nombre del usuario.</li>"+
"<li><b>Policy in AgentCore</b>: control <b>determinista</b> con reglas en lenguaje natural o en un lenguaje compatible con Cedar; se aplica en <b>AgentCore Gateway</b> interceptando cada llamada a herramienta (qué herramienta, qué acción, bajo qué condiciones).</li>"+
"<li>Runtime con aislamiento de sesión; Observability para trazas y auditoría.</li></ul>"+
"<div class=\"trap\">Una instrucción en el prompt de sistema ('nunca hagas X') NO es un control de seguridad determinista: el modelo puede ignorarla o ser manipulado. Para garantías usa IAM, Policy in AgentCore o validaciones fuera del modelo.</div>"+
"<h3>Detección de alucinaciones y grounding</h3><ul>"+
"<li><b>RAG grounding</b>: responder con base en fuentes curadas (Bedrock Knowledge Bases, con citas).</li>"+
"<li><b>Validación de salidas</b>: contextual grounding check (grounding + relevance), Automated Reasoning checks, revisión humana (A2I).</li>"+
"<li><b>Confidence scoring</b>: usar puntajes (p. ej., grounding/relevance del contextual grounding check) con umbrales para bloquear, marcar o escalar a un humano las respuestas de baja confianza.</li>"+
"<li>Bajar la temperatura reduce la aleatoriedad; instruir al modelo a decir 'no lo sé' cuando no hay contexto.</li></ul>"+
"<div class=\"tip\">'Ignore previous instructions...' → prompt attack filter. 'Inventa citas/datos' → RAG + contextual grounding. 'Quién invocó el modelo' → CloudTrail. 'Qué prompt envió el usuario' → model invocation logging.</div>" }
]);
