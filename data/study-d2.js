/* Domain 2 — Fundamentals of Generative AI (24%). Study sections. */
AIF.addSections([
  { id:"d2-genai-concepts", d:2, title:"Conceptos de IA generativa (Task 2.1)",
    html:
"<p>La <b>IA generativa (GenAI)</b> es un subconjunto del deep learning que <b>crea contenido nuevo</b> (texto, imágenes, audio, video, código) parecido a los datos con los que se entrenó. Funciona sobre <b>foundation models (FMs)</b>.</p>" +
"<h3>Vocabulario obligatorio</h3>" +
"<table><tr><th>Término</th><th>Qué es</th><th>Pista de examen</th></tr>" +
"<tr><td><b>Token</b></td><td>Unidad mínima de texto (palabra o subpalabra). <b>Tokenization</b>: texto → tokens (word-based o subword).</td><td>Se factura por tokens de entrada y salida.</td></tr>" +
"<tr><td><b>Context window</b></td><td>Máximo de tokens que el modelo considera en una interacción.</td><td>«Documento de 300 páginas en una sola petición» → mira la context window.</td></tr>" +
"<tr><td><b>Embedding</b></td><td>Vector numérico de alta dimensión que captura significado (semántica, sentimiento, rol sintáctico).</td><td>«Buscar por significado, no por palabra exacta» → embeddings.</td></tr>" +
"<tr><td><b>Vector</b> / vector DB</td><td>Arreglo de números; la base vectorial busca vecinos más cercanos (k-NN, similitud coseno).</td><td>OpenSearch Service, Aurora PostgreSQL (pgvector), Neptune Analytics, S3 Vectors.</td></tr>" +
"<tr><td><b>Chunking</b></td><td>Partir documentos en fragmentos antes de generar embeddings.</td><td>Mejora la precisión de RAG y respeta la context window.</td></tr>" +
"<tr><td><b>Prompt</b></td><td>Entrada en lenguaje natural que guía al modelo.</td><td>Elementos: instructions, context, input data, output indicator.</td></tr>" +
"<tr><td><b>Inference</b></td><td>Generar una salida a partir de un prompt.</td><td>Parámetros: temperature, Top P, Top K, max tokens, stop sequences.</td></tr>" +
"<tr><td><b>Hallucination</b></td><td>Salida convincente pero falsa.</td><td>Mitigar con RAG, grounding checks y revisión humana.</td></tr></table>" +
"<h3>Tipos de modelos generativos</h3>" +
"<table><tr><th>Modelo</th><th>Cómo funciona</th><th>Uso típico</th></tr>" +
"<tr><td><b>Transformer-based LLM</b></td><td>Self-attention; procesa la secuencia completa en paralelo y predice el siguiente token. GPT = Generative Pre-trained Transformer; BERT lee en ambas direcciones.</td><td>Chat, resumen, traducción, código, Q&amp;A.</td></tr>" +
"<tr><td><b>Diffusion</b></td><td>Forward: añadir ruido. Reverse: quitar ruido paso a paso guiado por el prompt.</td><td>Imágenes (Stable Diffusion, Amazon Nova Canvas).</td></tr>" +
"<tr><td><b>GAN</b></td><td>Generador vs discriminador compitiendo.</td><td>Imágenes/datos sintéticos, data augmentation.</td></tr>" +
"<tr><td><b>VAE</b></td><td>Encoder → espacio latente → decoder.</td><td>Generación y compresión de datos.</td></tr>" +
"<tr><td><b>Multimodal</b></td><td>Varios tipos de entrada y/o salida (texto + imagen + audio + video).</td><td>Foto + texto → resumen; Nova Lite/Pro, Nova 2 Omni.</td></tr></table>" +
"<div class=\"trap\"><b>Trampa:</b> un asistente de texto empresarial sobre datos internos (Amazon Quick / Q Business) usa <b>LLM + RAG</b>, no GAN, VAE ni diffusion.</div>" +
"<h3>Casos de uso</h3>" +
"<ul><li><b>Texto</b>: summarization, traducción, redacción de contenido, extracción de información, clasificación, Q&amp;A.</li>" +
"<li><b>AI assistants / customer service agents</b>: chatbots 24/7 con RAG y herramientas.</li>" +
"<li><b>Code generation</b>: Kiro, Amazon Q Developer.</li>" +
"<li><b>Imagen, video y audio</b>: Nova Canvas (imagen), Nova Reel (video), Nova Sonic (voz).</li>" +
"<li><b>Search</b> semántica y <b>recommendation engines</b> (embeddings + similitud; explicaciones personalizadas).</li></ul>" +
"<div class=\"tip\"><b>Cuándo NO usar GenAI:</b> problemas deterministas con una única respuesta exacta (cálculo de impuestos, probabilidades simples). Ahí el código tradicional es mejor: más barato, exacto y reproducible.</div>" +
"<h3>Prompt engineering (lo básico de D2)</h3>" +
"<ul><li><b>Zero-shot</b>: sin ejemplos. <b>Few-shot</b>: con algunos ejemplos (uno = one-shot). <b>Chain-of-thought</b>: «piensa paso a paso».</li>" +
"<li><b>Negative prompting</b>: indicar qué NO incluir.</li>" +
"<li><b>Temperature</b> baja = salidas conservadoras y consistentes; alta = creativas. <b>Top P / Top K</b> limitan los tokens candidatos.</li></ul>" +
"<h3>Precio por tokens (token-based pricing)</h3>" +
"<ul><li>Se paga por <b>tokens de entrada + salida</b> (embeddings: solo entrada; imágenes: por imagen).</li>" +
"<li>System prompts largos, ejemplos few-shot, historial y chunks de RAG cuentan como entrada en <b>cada</b> llamada → más costo y más latencia.</li>" +
"<li>Reducir costo: prompts más cortos, max tokens más bajo, modelo más pequeño, <b>prompt caching</b> para prefijos repetidos, <b>batch</b> para trabajos no urgentes.</li>" +
"<li><b>Temperature, Top P y Top K no cambian el precio ni la latencia.</b> La latencia depende del tamaño y tipo de modelo y del número de tokens.</li></ul>" +
"<h3>Context engineering</h3>" +
"<p>Diseñar <b>qué entra en la context window</b> y en qué orden: instrucciones de sistema, historial (resumido si es largo), memoria, documentos recuperados, definiciones de herramientas y sus resultados. Objetivo: la información más relevante con el menor número de tokens. Es más amplio que el prompt engineering.</p>" +
"<h3>Conceptos agénticos (agentic AI)</h3>" +
"<table><tr><th>Concepto</th><th>Idea clave</th></tr>" +
"<tr><td><b>Agent</b></td><td>LLM que razona, planifica y ejecuta pasos usando herramientas hasta cumplir un objetivo.</td></tr>" +
"<tr><td><b>Tool usage</b></td><td>Llamar APIs, funciones Lambda, bases de datos o un code interpreter para obtener datos actuales o realizar acciones.</td></tr>" +
"<tr><td><b>MCP</b> (Model Context Protocol)</td><td>Estándar abierto cliente-servidor para conectar agentes con herramientas y datos externos. AgentCore Gateway expone APIs/Lambda como herramientas MCP.</td></tr>" +
"<tr><td><b>A2A</b> (Agent-to-Agent)</td><td>Protocolo abierto de comunicación <b>entre agentes</b> (incluso de frameworks distintos): publican capacidades (agent card) e intercambian tareas. Regla: agente ↔ herramienta = MCP; agente ↔ agente = A2A.</td></tr>" +
"<tr><td><b>Memory</b></td><td>Corto plazo = sesión actual; largo plazo = preferencias y hechos entre sesiones (AgentCore Memory).</td></tr>" +
"<tr><td><b>Multi-agent patterns</b></td><td>Supervisor/orchestrator-worker o agents-as-tools (coordinador central), swarm (pares que se pasan el trabajo), graph (aristas definidas, condicionales/paralelas), workflow (secuencia fija).</td></tr>" +
"<tr><td><b>Workflow orchestration</b></td><td>Coordinar pasos y agentes en el orden correcto, pasando información entre tareas (Bedrock Agents, Strands, Step Functions). Pasos fijos y auditables → <b>workflow determinista</b>; tareas abiertas → <b>agente</b> que decide los pasos (model-driven).</td></tr></table>"
  },

  { id:"d2-fm-lifecycle", d:2, title:"Ciclo de vida de un foundation model (Task 2.1)",
    html:
"<h3>Etapas</h3>" +
"<table><tr><th>#</th><th>Etapa</th><th>Qué ocurre</th></tr>" +
"<tr><td>1</td><td><b>Data selection</b></td><td>Reunir y curar datos masivos y diversos (texto, imágenes, código). Garbage in, garbage out.</td></tr>" +
"<tr><td>2</td><td><b>Model selection</b></td><td>Elegir la arquitectura (transformer, diffusion...) o un FM existente según el caso de uso.</td></tr>" +
"<tr><td>3</td><td><b>Pre-training</b></td><td>Entrenamiento <b>self-supervised</b> con datos <b>sin etiquetar</b>; cuesta millones de dólares y requiere mucho cómputo (GPU).</td></tr>" +
"<tr><td>4</td><td><b>Fine-tuning</b></td><td>Adaptar con datos específicos: supervisado (etiquetados), instruction tuning, continued pre-training, RLHF.</td></tr>" +
"<tr><td>5</td><td><b>Evaluation</b></td><td>Métricas automáticas (ROUGE, BLEU, BERTScore, perplexity), benchmarks, evaluación humana y métricas de negocio.</td></tr>" +
"<tr><td>6</td><td><b>Deployment</b></td><td>Servir el modelo para inferencia (Bedrock, endpoints de SageMaker AI).</td></tr>" +
"<tr><td>7</td><td><b>Feedback</b></td><td>Monitorear, recoger feedback de usuarios y mejorar de forma continua (puede llevar a un nuevo fine-tuning).</td></tr></table>" +
"<h3>Tipos de entrenamiento / adaptación</h3>" +
"<table><tr><th>Técnica</th><th>Datos</th><th>Aprendizaje</th><th>¿Cambia pesos?</th></tr>" +
"<tr><td><b>Pre-training</b></td><td>Masivos, sin etiquetar</td><td>Self-supervised</td><td>Crea el modelo</td></tr>" +
"<tr><td><b>Continued pre-training</b> (domain adaptation)</td><td>Del dominio, sin etiquetar</td><td>Self-supervised</td><td>Sí</td></tr>" +
"<tr><td><b>Fine-tuning supervisado</b> / instruction-based</td><td>Etiquetados (prompt–completion)</td><td>Supervisado</td><td>Sí</td></tr>" +
"<tr><td><b>RLHF</b></td><td>Preferencias humanas (rankings)</td><td>Por refuerzo con reward model</td><td>Sí</td></tr>" +
"<tr><td><b>Distillation</b></td><td>Respuestas de un modelo teacher</td><td>Student imita al teacher</td><td>Sí (modelo más pequeño, rápido y barato)</td></tr>" +
"<tr><td><b>RAG</b> / prompt engineering</td><td>Externos o en el prompt</td><td>Ninguno</td><td><b>No</b></td></tr></table>" +
"<div class=\"trap\"><b>Trampa repetida:</b> self-supervised NO es «no supervisado». En self-supervised el modelo deriva una respuesta objetivo de los propios datos (la palabra oculta o la siguiente); el no supervisado (clustering) no tiene respuesta objetivo. Preentrenamiento = datos <b>sin etiquetar</b>; las etiquetas aparecen en el fine-tuning.</div>" +
"<h3>RLHF en 4 pasos</h3>" +
"<ul><li>1) Recolectar prompts y respuestas escritas por humanos.</li><li>2) Fine-tuning supervisado del modelo.</li><li>3) Entrenar un <b>reward model</b> con rankings humanos de respuestas.</li><li>4) Optimizar el modelo con RL usando el reward model (automatizable).</li></ul>" +
"<div class=\"tip\"><b>En Bedrock:</b> el fine-tuning crea una <b>copia privada</b> del FM; los datos de entrenamiento van en <b>Amazon S3</b> con un formato específico. No todos los modelos admiten fine-tuning. Un modelo personalizado implica costo de entrenamiento, almacenamiento mensual e inferencia (clásicamente con Provisioned Throughput).</div>"
  },

  { id:"d2-genai-limits", d:2, title:"Capacidades, limitaciones, selección de modelos y métricas (Task 2.2)",
    html:
"<h3>Ventajas vs desventajas</h3>" +
"<table><tr><th>Ventajas (capabilities)</th><th>Desventajas (challenges)</th></tr>" +
"<tr><td><ul><li><b>Adaptability</b>: un FM, muchas tareas.</li><li><b>Responsiveness</b>: respuestas en tiempo real.</li><li><b>Simplicity</b>: lenguaje natural, sin programar reglas.</li><li>Capacidades conversacionales.</li><li>Generación de contenido / creatividad.</li><li>Data efficiency, personalización, escalabilidad.</li></ul></td>" +
"<td><ul><li><b>Hallucinations</b>: falso pero convincente.</li><li><b>Interpretability</b>: caja negra, difícil explicar el porqué.</li><li><b>Inaccuracy</b>: errores, conocimiento desactualizado (knowledge cutoff).</li><li><b>Nondeterminism</b>: mismo prompt, salidas distintas.</li><li>Toxicidad, sesgo, plagio, privacidad, regulación, costo.</li></ul></td></tr></table>" +
"<h3>Mitigaciones típicas</h3>" +
"<table><tr><th>Problema</th><th>Mitigación</th></tr>" +
"<tr><td>Hallucinations / inaccuracy</td><td>RAG (Bedrock Knowledge Bases), <b>Guardrails contextual grounding check</b>, pedir citas, verificación humana, marcar el contenido como no verificado.</td></tr>" +
"<tr><td>Nondeterminism</td><td>Bajar temperature/Top P, plantillas de prompt, salidas estructuradas, pruebas de regresión.</td></tr>" +
"<tr><td>Interpretability</td><td>Usar un modelo más transparente si la regulación exige explicar cada decisión; human-in-the-loop.</td></tr>" +
"<tr><td>Toxicidad / contenido dañino</td><td>Curar datos, Amazon Bedrock Guardrails (filtros, temas denegados, PII).</td></tr></table>" +
"<div class=\"trap\"><b>Trampa:</b> subir la temperature NO reduce alucinaciones; aumenta la aleatoriedad. Y temperature/Top P/Top K no afectan el costo ni la latencia.</div>" +
"<h3>Factores para elegir un modelo de GenAI</h3>" +
"<ul><li><b>Model type y modalidades</b> (texto, imagen, audio, video, embeddings).</li>" +
"<li><b>Capabilities y performance requirements</b> (calidad, razonamiento, idiomas).</li>" +
"<li><b>Constraints</b>: context window, latencia, presupuesto.</li>" +
"<li><b>Compliance y licencias</b> (open source vs comercial, residencia de datos).</li>" +
"<li><b>Cost</b> (precio por token; modelos pequeños = más baratos) y <b>latency</b> (modelos grandes = más lentos).</li>" +
"<li><b>Model complexity / size</b> y opciones de personalización (¿admite fine-tuning?).</li></ul>" +
"<div class=\"tip\"><b>Regla:</b> más grande no siempre es mejor. Tarea simple, alto volumen y baja latencia → modelo pequeño (p. ej., <b>Nova Micro</b>, solo texto). Razonamiento complejo multimodal → <b>Nova Pro/Premier</b> u otro modelo grande.</div>" +
"<h3>Métricas de negocio</h3>" +
"<table><tr><th>Métrica</th><th>Qué mide</th></tr>" +
"<tr><td><b>Conversion rate</b></td><td>% de interacciones que terminan en la acción deseada (compra).</td></tr>" +
"<tr><td><b>ARPU</b> (Average Revenue Per User)</td><td>Ingreso promedio por usuario atribuido a la app.</td></tr>" +
"<tr><td><b>CLV</b> (Customer Lifetime Value)</td><td>Valor total de un cliente durante toda la relación (retención, lealtad).</td></tr>" +
"<tr><td><b>Cross-domain performance</b></td><td>Rendimiento en tareas de distintos dominios.</td></tr>" +
"<tr><td><b>Efficiency</b></td><td>Uso de cómputo, tiempo y recursos (p. ej., menor tiempo de atención).</td></tr>" +
"<tr><td><b>Accuracy</b></td><td>Proporción de respuestas correctas.</td></tr>" +
"<tr><td><b>ROI</b> / user satisfaction</td><td>Retorno de la inversión / satisfacción del usuario (encuestas, thumbs up/down).</td></tr></table>" +
"<div class=\"trap\"><b>Trampa:</b> ROUGE, BLEU, BERTScore y perplexity son métricas <b>técnicas</b> de calidad del modelo, no métricas de negocio.</div>"
  },

  { id:"d2-aws-genai-infra", d:2, title:"Infraestructura y servicios de AWS para GenAI (Task 2.3)",
    html:
"<h3>¿Qué servicio uso?</h3>" +
"<table><tr><th>Servicio</th><th>Para qué</th><th>Señal en el enunciado</th></tr>" +
"<tr><td><b>Amazon Bedrock</b></td><td>Acceso serverless a muchos FMs (Nova, Titan, Anthropic, Meta, Mistral...) con API unificada; Knowledge Bases (RAG), Guardrails, Agents, fine-tuning, evaluación.</td><td>«Menor overhead operativo», «sin gestionar infraestructura», «varios modelos».</td></tr>" +
"<tr><td><b>SageMaker AI / JumpStart</b></td><td>Hub de modelos preentrenados y soluciones; despliegue en endpoints de SageMaker con control de instancias.</td><td>«Control total», «elegir instancia», «modelo open source en mi cuenta».</td></tr>" +
"<tr><td><b>PartyRock</b></td><td>Playground sin código impulsado por Bedrock; sin cuenta de AWS. <i>No figura en la lista in-scope v1.2 (solo distractor).</i></td><td>«Experimentar», «sin código», «sin cuenta de AWS».</td></tr>" +
"<tr><td><b>Amazon Quick</b></td><td>Asistente agéntico para empleados (evolucionó de QuickSight y retoma el rol de Q Business): Quick Index (RAG gestionado), Quick Sight (BI, ex-QuickSight), Research, Flows, Automate, Spaces.</td><td>«Empleados», «documentos internos», «dashboards», «solo lo que el usuario puede ver».</td></tr>" +
"<tr><td><b>Amazon Q Developer</b></td><td>Asistente de código y de AWS (sugerencias, chat, escaneo de seguridad, preguntas sobre la cuenta).</td><td>«Desarrolladores», «IDE», «recursos de mi cuenta AWS».</td></tr>" +
"<tr><td><b>Kiro</b></td><td>Entorno de desarrollo agéntico (IDE/CLI) con <b>spec-driven development</b>: requirements → design → tasks; steering, hooks, MCP.</td><td>«Specs», «requisitos y diseño antes del código».</td></tr>" +
"<tr><td><b>Strands Agents</b></td><td>SDK <b>open source</b> para construir agentes (model-driven): modelo + prompt + herramientas; MCP, multiagente.</td><td>«SDK», «pocas líneas de código», «cualquier proveedor de modelos».</td></tr>" +
"<tr><td><b>Amazon Bedrock AgentCore</b></td><td>Plataforma para desplegar y operar agentes a escala con cualquier framework y modelo: Runtime, Memory, Gateway, Identity, Observability, Code Interpreter, Browser, Policy, Evaluations.</td><td>«Producción», «aislamiento de sesiones», «identidad», «observabilidad de agentes».</td></tr></table>" +
"<h3>Modelos de Amazon</h3>" +
"<ul><li><b>Nova</b> (understanding): Micro (solo texto, mínima latencia y costo), Lite (multimodal, muy barato), Pro (equilibrio), Premier (el más capaz; teacher para distillation).</li>" +
"<li><b>Nova creative</b>: Canvas (imagen), Reel (video). <b>Nova Sonic</b>: voz. <b>Nova 2</b>: Lite, Sonic, Omni, Multimodal Embeddings (hasta 1M tokens de contexto).</li>" +
"<li><b>Titan</b>: texto, imagen y <b>embeddings</b> (Titan Text Embeddings, usado a menudo en RAG).</li></ul>" +
"<h3>Ventajas de los servicios de GenAI de AWS</h3>" +
"<ul><li><b>Accesibilidad</b> y <b>menor barrera de entrada</b> (sin equipo de ML).</li><li><b>Eficiencia</b> y <b>costo-efectividad</b> (pago por uso).</li><li><b>Speed to market</b> y capacidad de cumplir objetivos de negocio.</li></ul>" +
"<h3>Seguridad, compliance y responsabilidad</h3>" +
"<ul><li>Bedrock <b>no usa tus prompts ni respuestas para entrenar</b> modelos ni los comparte con los proveedores (los modelos corren en cuentas operadas por AWS).</li>" +
"<li>Fine-tuning = <b>copia privada</b> del modelo.</li>" +
"<li>Cifrado en tránsito (TLS) y en reposo (<b>AWS KMS</b>); <b>PrivateLink</b> / VPC endpoints; <b>IAM</b> para el acceso; <b>CloudTrail</b> y CloudWatch (invocation logging).</li>" +
"<li>Programas de compliance (SOC, ISO, elegibilidad HIPAA, GDPR); informes en <b>AWS Artifact</b>.</li>" +
"<li><b>Safety</b>: Bedrock Guardrails. <b>Responsabilidad compartida</b>: AWS protege la infraestructura; tú, tus datos, accesos y el uso de las salidas.</li></ul>" +
"<h3>Trade-offs de costo</h3>" +
"<table><tr><th>Opción</th><th>Cuándo</th><th>Nota</th></tr>" +
"<tr><td><b>On-Demand</b></td><td>Cargas impredecibles o nuevas</td><td>Pago por token, sin compromiso.</td></tr>" +
"<tr><td><b>Batch</b></td><td>Grandes volúmenes no urgentes</td><td>Asíncrono (S3); hasta 50% más barato.</td></tr>" +
"<tr><td><b>Provisioned Throughput</b></td><td>Cargas estables y altas; throughput garantizado; modelos personalizados</td><td>Model units por hora; sin compromiso, 1 mes o 6 meses (más compromiso = más descuento). Reserva capacidad; no siempre ahorra.</td></tr>" +
"<tr><td><b>Custom models</b></td><td>Cuando prompting/RAG no bastan</td><td>Costo de entrenamiento + almacenamiento mensual + inferencia.</td></tr>" +
"<tr><td><b>Cross-Region inference</b></td><td>Más throughput y resiliencia</td><td>Perfil <b>geográfico</b> (US/EU/APAC) para residencia de datos; perfil <b>global</b> más barato, sin restricción geográfica.</td></tr></table>" +
"<ul><li><b>Responsiveness/latency</b>: modelos pequeños y menos tokens = más rápido. <b>Availability/redundancy</b>: servicios multi-AZ y cross-Region inference. <b>Regional coverage</b>: no todos los modelos están en todas las Regiones.</li>" +
"<li>Orden de costo para mejorar un FM: <b>prompt engineering &lt; RAG &lt; instruction fine-tuning &lt; continued pre-training &lt; entrenar desde cero</b>.</li></ul>" +
"<div class=\"trap\"><b>Trampa:</b> On-Demand NO tiene compromiso de tiempo; el compromiso (1 o 6 meses) es una opción de Provisioned Throughput. Y Provisioned Throughput sirve para <b>reservar capacidad</b>, no es automáticamente la opción más barata.</div>"
  }
]);
