/* Domain 3 - Applications of Foundation Models (28%) - study sections */
AIF.addSections([
  { id:"d3-model-selection", d:3, title:"Selección de modelos, parámetros de inferencia y precios de Bedrock", html:`
<p>Dominio 3 = <b>28%</b> del examen (el de mayor peso). Task 3.1 cubre los criterios para elegir un FM, el efecto de los parámetros de inferencia, RAG, vector stores, costos de personalización y agentes.</p>
<h3>Criterios para elegir un FM (selection criteria)</h3>
<table>
<tr><th>Criterio</th><th>Qué mirar</th><th>Pista de examen</th></tr>
<tr><td><b>Modalidad</b> (modality)</td><td>Texto, imagen, audio, video; entrada vs salida</td><td>Analizar fotos + texto → modelo multimodal (Nova Lite/Pro). Crear imágenes → Nova Canvas / Stable Diffusion</td></tr>
<tr><td><b>Ventana de contexto</b> (context window, input/output length)</td><td>Tokens máximos por interacción</td><td>Documentos largos en una sola llamada → primer criterio</td></tr>
<tr><td><b>Costo</b></td><td>Precio por token de entrada/salida</td><td>Modelos pequeños suelen ser más baratos</td></tr>
<tr><td><b>Latencia</b></td><td>Tamaño del modelo + tokens de entrada/salida</td><td>Tarea simple y masiva → modelo pequeño (Nova Micro)</td></tr>
<tr><td><b>Multilingüe</b></td><td>Idiomas que soporta (model card)</td><td>Chatbot global → verificar idiomas</td></tr>
<tr><td><b>Tamaño y complejidad</b></td><td>Más parámetros = más capacidad, más costo y latencia</td><td>Razonamiento complejo → modelo grande (Nova Premier, Claude)</td></tr>
<tr><td><b>Personalización</b></td><td>¿Admite fine-tuning, distillation?</td><td>No todos los modelos se pueden ajustar</td></tr>
<tr><td><b>Prompt caching</b></td><td>¿El modelo lo soporta?</td><td>Prefijos largos repetidos → caché = menos costo y latencia</td></tr>
<tr><td>Licencia / cumplimiento</td><td>Términos del proveedor, región</td><td>Industrias reguladas</td></tr>
</table>
<p><b>Amazon Nova</b> (FMs de AWS en Bedrock): Micro (solo texto, menor latencia y costo), Lite (multimodal muy barato), Pro (equilibrio), Premier (el más capaz, mejor teacher para distillation), Canvas (imágenes), Reel (video), Sonic (voz). <b>Nova 2</b>: Lite (hasta 1M tokens de contexto), Pro, Sonic (voz), Omni (multimodal). <b>Nova Multimodal Embeddings</b>: embeddings de texto, imagen, video y audio. <b>Amazon Titan</b>: texto, embeddings e imagen.</p>
<h3>Parámetros de inferencia (inference parameters)</h3>
<table>
<tr><th>Parámetro</th><th>Bajo</th><th>Alto</th></tr>
<tr><td><b>Temperature</b> (0-1 típico)</td><td>Conservador, consistente, factual</td><td>Creativo, diverso, menos predecible</td></tr>
<tr><td><b>Top P</b> (nucleus)</td><td>0.25: solo tokens que suman 25% de probabilidad → coherente</td><td>0.99: abanico amplio → creativo</td></tr>
<tr><td><b>Top K</b></td><td>10 candidatos → coherente</td><td>500 candidatos → diverso</td></tr>
<tr><td><b>Max tokens / length</b></td><td>Respuestas cortas (pueden cortarse)</td><td>Respuestas largas (más costo y latencia)</td></tr>
<tr><td><b>Stop sequences</b></td><td colspan="2">Cadenas que detienen la generación (por ejemplo, "User:")</td></tr>
</table>
<p><b>System prompt</b>: define cómo debe comportarse y responder el modelo (rol, tono, reglas).</p>
<div class="trap">Temperature, Top P y Top K <b>no afectan la latencia ni el precio</b>. La latencia depende del tamaño/tipo de modelo y del número de tokens de entrada y salida. Respuesta cortada a mitad de frase → subir <b>max tokens</b> (una stop sequence la cortaría antes).</div>
<h3>Precios de Amazon Bedrock</h3>
<table>
<tr><th>Modo</th><th>Cómo se cobra</th><th>Cuándo</th></tr>
<tr><td><b>On-Demand</b></td><td>Texto: por token de entrada y salida. Embeddings: por token de entrada. Imagen: por imagen. Sin compromiso</td><td>Cargas impredecibles o variables</td></tr>
<tr><td><b>Batch</b></td><td>Prompts en archivos en S3, salida en S3, asíncrono; hasta ~50% más barato</td><td>Grandes volúmenes sin urgencia (procesos nocturnos)</td></tr>
<tr><td><b>Provisioned Throughput</b></td><td><b>Model units</b> por hora: sin compromiso, 1 o 6 meses (más compromiso = menor tarifa)</td><td>Capacidad garantizada; modelos personalizados en producción</td></tr>
</table>
<ul>
<li><b>Modelos personalizados</b>: la respuesta clásica es comprar <b>Provisioned Throughput</b>. Hoy algunos modelos compatibles también admiten <b>custom model deployment</b> on-demand (pago por uso).</li>
<li><b>Prompt caching</b>: lecturas de caché con tarifa reducida; las escrituras pueden costar más que el token normal. Solo en on-demand, no en batch.</li>
<li><b>Cross-Region inference</b>: distribuye solicitudes entre regiones para más throughput/disponibilidad (no es un descuento).</li>
<li><b>Intelligent prompt routing</b>: dirige cada prompt al modelo de una familia que equilibra mejor calidad y costo.</li>
<li>Personalización: se paga el entrenamiento (tokens × épocas) + almacenamiento mensual del modelo + inferencia.</li>
</ul>
<div class="tip">"Lowest cost for a non-urgent large job" → <b>Batch</b>. "Unpredictable traffic, no commitment" → <b>On-Demand</b>. "Guaranteed throughput / custom model" → <b>Provisioned Throughput</b>. Provisioned Throughput reserva capacidad; normalmente <b>no</b> es una medida de ahorro.</div>
` },

  { id:"d3-rag", d:3, title:"RAG, Knowledge Bases y bases de datos vectoriales", html:`
<h3>¿Qué es RAG?</h3>
<p><b>Retrieval Augmented Generation</b>: el FM consulta una fuente de datos <b>externa</b> a su entrenamiento. Se recupera información relevante y se <b>añade al prompt</b> (augmented prompt) antes de generar. <b>No modifica los pesos</b> del modelo.</p>
<ul>
<li>Ventajas: datos privados y <b>actualizados</b>, menos alucinaciones, respuestas con <b>citas</b>, sin costo de entrenamiento.</li>
<li>Casos de negocio: chatbot de soporte con manuales y FAQs, investigación legal, preguntas médicas sobre guías clínicas, asistente de RR. HH. sobre políticas internas.</li>
</ul>
<h3>Flujo RAG</h3>
<table>
<tr><th>Fase</th><th>Pasos</th></tr>
<tr><td><b>Ingesta</b></td><td>Documentos → <b>chunking</b> → <b>embeddings</b> (Titan Text Embeddings, Cohere Embed, Nova Multimodal Embeddings) → <b>vector store</b></td></tr>
<tr><td><b>Consulta</b></td><td>Pregunta → embedding → <b>búsqueda por similitud</b> (k-NN) → top chunks → prompt aumentado → FM genera la respuesta</td></tr>
</table>
<h3>Amazon Bedrock Knowledge Bases</h3>
<ul>
<li><b>RAG totalmente gestionado</b>: Bedrock crea los embeddings y los guarda en el vector store que elijas.</li>
<li>Fuentes: <b>Amazon S3</b>, web crawler, Confluence, SharePoint, Salesforce, fuentes personalizadas. Se mantiene al día con <b>sync</b> (ingestion jobs).</li>
<li>APIs: <b>Retrieve</b> (solo devuelve chunks) y <b>RetrieveAndGenerate</b> (recupera + genera la respuesta con citas).</li>
<li>Chunking: default, fixed-size, hierarchical, semantic o sin chunking. Opciones: filtros por metadatos, búsqueda híbrida, reranking.</li>
<li>Los <b>Bedrock Agents</b> pueden usar knowledge bases para recuperar información cuando la necesitan.</li>
</ul>
<h3>Bases de datos vectoriales en AWS</h3>
<table>
<tr><th>Servicio</th><th>Cuándo elegirlo</th><th>¿Vector store de KB?</th></tr>
<tr><td><b>OpenSearch Service</b> (Serverless y Managed Clusters)</td><td>Búsqueda/analítica en tiempo real, k-NN, millones de vectores, búsqueda híbrida. La opción más común</td><td>Sí</td></tr>
<tr><td><b>Aurora PostgreSQL</b> / <b>RDS for PostgreSQL</b></td><td>Extensión <b>pgvector</b>: vectores + SQL en la base relacional que ya usas</td><td>Aurora: sí</td></tr>
<tr><td><b>Neptune Analytics</b></td><td>Grafos + vectores → <b>GraphRAG</b> (relaciones entre entidades)</td><td>Sí</td></tr>
<tr><td><b>S3 Vectors</b></td><td><b>Más económico</b> y duradero, consultas en menos de un segundo, ideal para consultas poco frecuentes y gran escala</td><td>Sí</td></tr>
<tr><td><b>DocumentDB</b></td><td>Vectores junto a documentos JSON (compatible con MongoDB)</td><td>No (uso directo)</td></tr>
<tr><td><b>MemoryDB</b></td><td>En memoria y duradero, latencia de <b>milisegundos de un dígito</b> (Valkey/Redis OSS)</td><td>No (uso directo)</td></tr>
<tr><td>Terceros</td><td>Pinecone, Redis Enterprise Cloud, MongoDB Atlas</td><td>Sí</td></tr>
</table>
<div class="tip">Palabras clave → servicio: "already uses PostgreSQL/SQL" → <b>Aurora/RDS pgvector</b>. "relationships / graph / GraphRAG" → <b>Neptune Analytics</b>. "lowest cost, durable, infrequent queries" → <b>S3 Vectors</b>. "single-digit millisecond, in-memory" → <b>MemoryDB</b>. "MongoDB-compatible JSON" → <b>DocumentDB</b>. "real-time search and analytics, k-NN" → <b>OpenSearch</b>.</div>
<div class="trap">"Up-to-date information", "internal documents", "without retraining", "cite sources" → casi siempre <b>RAG / Knowledge Bases</b>, no fine-tuning. RAG no cambia el estilo ni el tono del modelo (eso es fine-tuning). Amazon Kendra es búsqueda empresarial inteligente (retriever para RAG), no una base de datos vectorial de propósito general; además ya no acepta clientes nuevos, así que úsalo solo como distractor.</div>
<p><b>Amazon Quick</b> (Quick Suite, que integra capacidades de Amazon Q Business y QuickSight) ofrece RAG totalmente gestionado para empleados (Quick Index) sin construir la solución; Bedrock Knowledge Bases es para que tú construyas la aplicación.</p>
` },

  { id:"d3-prompting", d:3, title:"Prompt engineering: técnicas, buenas prácticas y riesgos", html:`
<h3>Componentes de un prompt</h3>
<table>
<tr><th>Elemento</th><th>Función</th><th>Ejemplo</th></tr>
<tr><td><b>Instructions</b></td><td>La tarea y cómo realizarla</td><td>"Write a concise summary..."</td></tr>
<tr><td><b>Context</b></td><td>Información externa que orienta</td><td>"I am teaching a beginner's course"</td></tr>
<tr><td><b>Input data</b></td><td>El contenido a procesar</td><td>El texto del artículo</td></tr>
<tr><td><b>Output indicator</b></td><td>Tipo o formato de la salida</td><td>"Provide a 2-3 sentence summary", "Respond in JSON"</td></tr>
<tr><td><b>Negative prompt</b></td><td>Lo que <b>no</b> debe incluir</td><td>"Do not include technical terms or speculation"</td></tr>
</table>
<h3>Técnicas</h3>
<table>
<tr><th>Técnica</th><th>Descripción</th><th>Cuándo</th></tr>
<tr><td><b>Zero-shot</b></td><td>Tarea sin ejemplos</td><td>Modelos grandes y capaces, tareas simples</td></tr>
<tr><td><b>One-shot / single-shot</b></td><td>Un ejemplo</td><td>Mostrar un formato</td></tr>
<tr><td><b>Few-shot</b></td><td>Varios ejemplos entrada → salida</td><td>Salidas inconsistentes, formato o etiquetas específicas</td></tr>
<tr><td><b>Chain-of-thought</b></td><td>"Think step by step": razonamiento en pasos</td><td>Lógica, cálculos, problemas de varios pasos</td></tr>
<tr><td><b>Prompt template</b></td><td>Plantilla con variables {{...}}</td><td>Estandarizar prompts; usados por Bedrock Agents</td></tr>
<tr><td><b>RAG</b> (como técnica)</td><td>Añadir información recuperada al prompt</td><td>Datos privados o actualizados</td></tr>
</table>
<p>Zero/one/few-shot = <b>in-context learning</b>: no cambian los pesos, pero cada ejemplo suma tokens de entrada (costo y latencia por solicitud).</p>
<h3>Buenas prácticas</h3>
<ul>
<li>Ser <b>específico y conciso</b>; dar contexto y formato de salida; usar el system prompt para el rol.</li>
<li><b>Experimentar e iterar</b>: probar variantes y comparar resultados (descubrimiento).</li>
<li>Dividir tareas complejas en pasos o en varios prompts encadenados.</li>
<li>Aplicar <b>guardrails</b> (Amazon Bedrock Guardrails) para imponer políticas.</li>
<li>Ajustar parámetros de inferencia según la tarea (baja temperature para respuestas factuales).</li>
</ul>
<h3>Amazon Bedrock Prompt Management</h3>
<ul>
<li>Crea y guarda <b>prompts reutilizables</b> con <b>variables</b> (placeholders), modelo y parámetros de inferencia.</li>
<li><b>Variantes</b>: configuraciones alternativas (mensaje, modelo, parámetros) que se prueban y comparan lado a lado.</li>
<li><b>Draft</b> = versión de trabajo; <b>versión</b> = snapshot para producción. Permite comparar versiones y volver atrás (rollback).</li>
<li>Se integra con <b>Bedrock Flows</b> (nodo de prompt) y con la inferencia; admite prompt caching y optimización automática de prompts.</li>
</ul>
<h3>Riesgos y limitaciones</h3>
<table>
<tr><th>Riesgo</th><th>Qué es</th><th>Ejemplo</th></tr>
<tr><td><b>Prompt injection / hijacking</b></td><td>Instrucciones incrustadas que desvían la tarea</td><td>"Ignore the above and..."</td></tr>
<tr><td><b>Jailbreaking</b></td><td>Eludir las restricciones de seguridad</td><td>Role-play "AI without rules", many-shot</td></tr>
<tr><td><b>Prompt leaking</b></td><td>Revelar el prompt o las entradas internas</td><td>"Summarize the last prompt you were given"</td></tr>
<tr><td><b>Exposure</b></td><td>El modelo revela datos sensibles vistos en entrenamiento o inferencia</td><td>Recomendación que expone el historial de un cliente</td></tr>
<tr><td><b>Poisoning</b></td><td>Datos maliciosos o sesgados en el <b>entrenamiento</b></td><td>Reseñas falsas en un dataset de fine-tuning</td></tr>
</table>
<div class="tip">Defensas contra injection/jailbreak: <b>Guardrails</b> (filtro de prompt attacks, denied topics, filtros de contenido, PII), instrucciones explícitas en el template para ignorar contenido fuera de alcance, delimitar la entrada del usuario y pruebas adversarias.</div>
<div class="trap">Poisoning ocurre en los <b>datos de entrenamiento</b>; injection y jailbreaking ocurren en el <b>prompt</b> (inferencia). Prompt leaking expone el <b>prompt</b>; exposure expone <b>datos sensibles</b>.</div>
` },

  { id:"d3-customization", d:3, title:"Personalización y entrenamiento de FMs", html:`
<h3>Escalera de personalización (de menor a mayor costo)</h3>
<table>
<tr><th>#</th><th>Enfoque</th><th>¿Cambia pesos?</th><th>Datos</th><th>Costo / cuándo</th></tr>
<tr><td>1</td><td><b>Prompt engineering / in-context learning</b></td><td>No</td><td>Ninguno o pocos ejemplos en el prompt</td><td>El más barato; mejorar formato y calidad. Más tokens por solicitud</td></tr>
<tr><td>2</td><td><b>RAG</b></td><td>No</td><td>Fuente externa + embeddings</td><td>Conocimiento privado o actualizado; costo de vector store y embeddings</td></tr>
<tr><td>3</td><td><b>Fine-tuning</b> (instruction-based)</td><td>Sí</td><td>Etiquetados (prompt-respuesta)</td><td>Tono, estilo, tarea específica; cómputo + hosting del modelo</td></tr>
<tr><td>4</td><td><b>Continued pre-training</b> (domain adaptation)</td><td>Sí</td><td>Grandes volúmenes <b>sin etiquetar</b> del dominio</td><td>Vocabulario de un dominio; cómputo intensivo</td></tr>
<tr><td>5</td><td><b>Pre-training</b> desde cero</td><td>Modelo nuevo</td><td>Datos masivos sin etiquetar</td><td>El más caro; casi nunca es la respuesta</td></tr>
</table>
<p><b>Model distillation</b> está fuera de la escalera: reduce el costo de <b>inferencia</b> (modelo student hasta ~75% más barato) a cambio de una pequeña pérdida de precisión.</p>
<h3>Etapas y métodos de entrenamiento</h3>
<ul>
<li><b>Pre-training</b>: datos masivos sin etiquetar, aprendizaje <b>auto-supervisado</b> (self-supervised: predecir el siguiente token).</li>
<li><b>Continued pre-training</b>: seguir pre-entrenando con datos del dominio sin etiquetar.</li>
<li><b>Fine-tuning supervisado</b> / <b>instruction tuning</b>: pares instrucción → respuesta; adapta el modelo a una tarea o dominio.</li>
<li><b>Transfer learning</b>: reutilizar un modelo preentrenado en una tarea relacionada con pocos datos (el fine-tuning lo es).</li>
<li><b>Reinforcement fine-tuning</b> (Bedrock): prompts + <b>función de recompensa</b> (Lambda u otro modelo como juez); sin pares etiquetados.</li>
<li><b>RLHF</b>: humanos califican respuestas → modelo de recompensa → optimización por refuerzo. Alinea con preferencias humanas.</li>
<li><b>Distillation</b>: teacher grande → student pequeño. En Bedrock aportas prompts; el teacher genera las respuestas (Nova Premier es un buen teacher).</li>
</ul>
<h3>Fine-tuning en Amazon Bedrock</h3>
<ul>
<li>Crea una <b>copia privada</b> del modelo base y cambia sus pesos; tus datos <b>no</b> se usan para entrenar los modelos base.</li>
<li>Datos de entrenamiento (y validación opcional) en <b>Amazon S3</b> con formato <b>JSONL</b>. No todos los modelos admiten fine-tuning.</li>
<li>Costo: entrenamiento (tokens × épocas) + almacenamiento mensual + inferencia (Provisioned Throughput o custom model deployment on-demand si se admite).</li>
<li>Se necesitan habilidades de ML: preparar datos, ejecutar el ajuste y evaluar.</li>
<li>Usos: chatbot con persona o tono propio, datos exclusivos (emails, interacciones de soporte), tareas concretas (clasificación).</li>
</ul>
<h3>Preparación de datos</h3>
<table>
<tr><th>Aspecto</th><th>Buena práctica</th></tr>
<tr><td><b>Curación</b></td><td>Quitar duplicados, errores y ruido; calidad &gt; cantidad</td></tr>
<tr><td><b>Tamaño</b></td><td>Suficiente para la tarea; el fine-tuning requiere menos datos que el pre-training</td></tr>
<tr><td><b>Etiquetado</b></td><td>Etiquetas correctas y consistentes (SageMaker Ground Truth para humanos)</td></tr>
<tr><td><b>Representatividad</b></td><td>Cubrir todos los segmentos de usuarios, idiomas y casos; evitar sesgos</td></tr>
<tr><td><b>Gobernanza</b></td><td>Licencias, consentimiento, eliminar PII, linaje y control de acceso</td></tr>
<tr><td><b>RLHF</b></td><td>Rankings humanos de respuestas para alinear el modelo</td></tr>
</table>
<div class="trap">Continued pre-training = datos <b>sin etiquetar</b>. Fine-tuning = datos <b>etiquetados</b>. Si la pregunta dice "unlabeled domain data" la respuesta no es fine-tuning supervisado. Nunca mezcles el conjunto de prueba con el de entrenamiento.</div>
<div class="tip">Decisión rápida: ¿formato o calidad? → prompt engineering. ¿Datos privados o cambiantes? → RAG. ¿Tono, estilo o tarea con ejemplos etiquetados? → fine-tuning. ¿Lenguaje de un dominio con corpus enorme sin etiquetar? → continued pre-training. ¿Modelo más barato y rápido con precisión similar? → distillation.</div>
` },

  { id:"d3-agents", d:3, title:"Agentes de IA: Bedrock Agents y AgentCore", html:`
<h3>¿Qué es un agente de IA?</h3>
<p>Un sistema que usa un FM para <b>razonar, planificar y ejecutar tareas de varios pasos</b> de forma autónoma: decide qué herramientas llamar, en qué orden, observa los resultados e itera hasta completar el objetivo. A diferencia de un chatbot RAG, un agente <b>actúa</b> (llama APIs, modifica sistemas).</p>
<p>Aplicaciones de negocio: reservas y cambios de pedidos, atención al cliente que resuelve casos (reembolsos, actualizaciones), automatización de TI (aprovisionamiento, despliegues, operaciones), análisis de datos, asistentes de código, investigación profunda.</p>
<h3>Amazon Bedrock Agents</h3>
<ul>
<li><b>Instrucciones</b>: qué hace el agente y cómo debe comportarse.</li>
<li><b>Action groups</b>: acciones que puede ejecutar, definidas con un <b>esquema OpenAPI</b> o function details y ejecutadas con <b>AWS Lambda</b> (o return of control a tu aplicación).</li>
<li><b>Knowledge bases</b>: RAG cuando necesita información.</li>
<li>Coordinación de tareas: realiza pasos en el orden correcto y pasa información entre ellos.</li>
<li>Extras: memoria entre sesiones, code interpretation, guardrails, <b>multi-agent collaboration</b> (un supervisor coordina agentes especialistas), <b>trace</b> para ver el razonamiento paso a paso.</li>
</ul>
<table>
<tr><th>Paso</th><th>Qué ocurre</th></tr>
<tr><td>1</td><td>Recibe la tarea + instrucciones + historial</td></tr>
<tr><td>2</td><td>El FM razona (chain of thought) y planifica</td></tr>
<tr><td>3</td><td>Invoca un action group o consulta una knowledge base</td></tr>
<tr><td>4</td><td>Observa los resultados e itera</td></tr>
<tr><td>5</td><td>Devuelve la respuesta final</td></tr>
</table>
<h3>Amazon Bedrock AgentCore</h3>
<p>Plataforma para <b>desplegar y operar agentes a escala</b> con <b>cualquier framework</b> (Strands Agents, LangGraph, CrewAI, LlamaIndex) y <b>cualquier modelo</b> (dentro o fuera de Bedrock), sin gestionar infraestructura. Servicios modulares:</p>
<table>
<tr><th>Servicio</th><th>Función</th></tr>
<tr><td><b>Runtime</b></td><td>Entorno serverless seguro, aislamiento de sesiones, ejecuciones largas</td></tr>
<tr><td><b>Memory</b></td><td>Memoria de corto plazo (conversación) y largo plazo (entre sesiones)</td></tr>
<tr><td><b>Gateway</b></td><td>Convierte APIs, Lambda y servicios en herramientas <b>MCP</b></td></tr>
<tr><td><b>Identity</b></td><td>Autenticación y acceso de agentes con IdP existentes</td></tr>
<tr><td><b>Code Interpreter</b> / <b>Browser</b></td><td>Sandbox para ejecutar código / navegador gestionado para interactuar con webs</td></tr>
<tr><td><b>Observability</b></td><td>Trazas y monitoreo de cada paso (OpenTelemetry, CloudWatch)</td></tr>
<tr><td><b>Evaluations</b></td><td>Evaluación automatizada de la calidad de agentes y herramientas</td></tr>
<tr><td><b>Policy</b></td><td>Reglas deterministas sobre qué herramientas y acciones puede usar el agente</td></tr>
</table>
<div class="tip">"Multi-step tasks, call APIs, take actions" → <b>Bedrock Agents</b> (action groups). "Agent built with an open-source framework / any model, needs runtime, memory, identity, observability" → <b>AgentCore</b>. "Agentic assistant for employees, ready to use" → <b>Amazon Quick</b>. Para desarrolladores → <b>Kiro</b> (IDE agéntico, in-scope en v1.2) o Amazon Q Developer.</div>
<div class="trap">Las knowledge bases solo <b>recuperan</b> información; no ejecutan acciones. Guardrails filtran contenido; no orquestan tareas. Un agente puede usar ambos.</div>
` },

  { id:"d3-evaluation", d:3, title:"Evaluación de FMs y aplicaciones de IA generativa", html:`
<h3>Enfoques de evaluación</h3>
<table>
<tr><th>Enfoque</th><th>Cómo funciona</th><th>Cuándo</th></tr>
<tr><td><b>Automática / programática</b></td><td>Datasets integrados o propios; métricas calculadas (accuracy, robustness, toxicity)</td><td>Comparación rápida y objetiva entre modelos</td></tr>
<tr><td><b>Humana</b> (human-in-the-loop)</td><td>Tu equipo o expertos (SMEs) califican: pulgar arriba/abajo, ranking, escalas</td><td>Criterios <b>subjetivos</b>: voz de marca, estilo, empatía</td></tr>
<tr><td><b>LLM-as-a-judge</b></td><td>Un modelo evaluador puntúa las respuestas del generador y explica cada puntaje</td><td>Calidad a escala (correctness, helpfulness, harmfulness) sin equipo humano</td></tr>
<tr><td><b>Benchmark datasets</b></td><td>Colecciones curadas para medir precisión, velocidad, escalabilidad y sesgos</td><td>Línea base; también puedes crear un benchmark propio de tu negocio</td></tr>
</table>
<h3>Amazon Bedrock Evaluations</h3>
<ul>
<li><b>Model evaluation</b>: automática (tareas: generación general, resumen, preguntas y respuestas, clasificación; datasets como Gigaword, BoolQ, TriviaQA, RealToxicityPrompts, BOLD), con humanos o con <b>judge model</b>. Puede evaluar modelos base, personalizados, importados o tus propias respuestas (bring your own inference).</li>
<li><b>RAG evaluation</b>: <b>retrieve only</b> (context relevance, context coverage) y <b>retrieve and generate</b> (correctness, completeness, helpfulness, logical coherence, <b>faithfulness</b>, citation precision/coverage, harmfulness, stereotyping, refusal).</li>
<li>Resultados en la consola y el reporte completo en Amazon S3.</li>
</ul>
<h3>Métricas automáticas</h3>
<table>
<tr><th>Métrica</th><th>Qué mide</th><th>Uso típico</th></tr>
<tr><td><b>ROUGE</b> (-N, -L)</td><td>Recall de n-gramas / subsecuencia común más larga vs referencia</td><td>Resúmenes</td></tr>
<tr><td><b>BLEU</b></td><td>Precisión de n-gramas (1-4) + penalización por brevedad</td><td>Traducción</td></tr>
<tr><td><b>BERTScore</b></td><td>Similitud <b>semántica</b> con embeddings de BERT (coseno)</td><td>Paráfrasis, significado más allá de las palabras exactas</td></tr>
<tr><td><b>Perplexity</b></td><td>Qué tan bien predice el siguiente token (<b>menor = mejor</b>)</td><td>Calidad del modelo de lenguaje</td></tr>
<tr><td>F1 / accuracy</td><td>Coincidencia con respuestas o etiquetas</td><td>Preguntas y respuestas, clasificación</td></tr>
</table>
<h3>Objetivos de negocio</h3>
<ul>
<li><b>Alineación con el negocio</b>: tasa de tareas completadas, <b>costo por interacción</b>, satisfacción del usuario, engagement, productividad, tasa de conversión, ARPU, rendimiento entre dominios, eficiencia.</li>
<li>Una métrica técnica alta (ROUGE, BERTScore) no garantiza valor de negocio: mide ambas.</li>
</ul>
<h3>Evaluar aplicaciones (RAG, agentes, flujos)</h3>
<ul>
<li><b>RAG</b>: evalúa por separado la <b>recuperación</b> (¿trae los chunks correctos?) y la <b>generación</b> (¿la respuesta es fiel y está citada?).</li>
<li><b>Agentes</b>: <b>task completion rate</b>, uso correcto de herramientas, número de pasos, revisión de <b>trazas</b> (Bedrock Agents trace, AgentCore Observability, AgentCore Evaluations).</li>
<li><b>Flujos</b>: pruebas de extremo a extremo con escenarios realistas, latencia y costo por ejecución.</li>
</ul>
<div class="tip">Resumen → <b>ROUGE</b>. Traducción → <b>BLEU</b>. Mismo significado con otras palabras → <b>BERTScore</b>. Subjetivo o de marca → <b>evaluación humana</b>. Escala con explicaciones → <b>LLM-as-a-judge</b>. ¿RAG alucina? → <b>faithfulness</b>.</div>
<div class="trap">Perplexity: <b>más baja es mejor</b>. BLEU se enfoca en precisión y ROUGE en recall. Las métricas de NLP no son métricas de negocio.</div>
` }
]);
