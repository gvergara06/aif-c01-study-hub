// Migrated flashcards from the original hub (m4 main deck + m5 reinforcement deck), deduplicated.
AIF.addCards([
  // ---------- D1 ----------
  { id:"fc-mg-001", d:1, front:"Machine learning (ML)", back:"Subcampo de la IA donde los sistemas <b>aprenden patrones a partir de datos</b> sin ser programados explícitamente con reglas.", tags:["ai-ml-dl"] },
  { id:"fc-mg-002", d:1, front:"Deep learning", back:"Subcampo del ML basado en <b>redes neuronales con muchas capas</b>. Ideal para imágenes, audio y texto. Jerarquía: IA ⊃ ML ⊃ deep learning.", tags:["ai-ml-dl"] },
  { id:"fc-mg-003", d:1, front:"Supervised learning", back:"Entrena con <b>datos etiquetados</b> para predecir salidas conocidas. Ej.: clasificación (spam / no spam) y regresión (precio).", tags:["ml-types","supervised-learning"] },
  { id:"fc-mg-004", d:1, front:"Unsupervised learning", back:"Trabaja con <b>datos sin etiquetar</b> para descubrir estructura. Ej.: clustering (segmentación), detección de anomalías.", tags:["ml-types","unsupervised-learning"] },
  { id:"fc-mg-005", d:1, front:"Reinforcement learning", back:"Un <b>agente</b> aprende por prueba y error en un entorno, maximizando <b>recompensas</b>. Ej.: robótica, juegos; base de RLHF.", tags:["ml-types"] },
  { id:"fc-mg-006", d:1, front:"Overfitting", back:"El modelo memoriza el entrenamiento: <b>bien en train, mal en test</b> → <b>alta varianza</b>. Mitigación: más datos, regularización, early stopping.", tags:["overfitting","bias-variance"] },
  { id:"fc-mg-007", d:1, front:"Underfitting", back:"Modelo demasiado simple: <b>mal en train y en test</b> → <b>alto sesgo (bias)</b>. Trampa común: ambos problemas son \"altos\" (varianza alta vs sesgo alto).", tags:["overfitting","bias-variance"] },
  { id:"fc-mg-008", d:1, front:"Hyperparameter", back:"Configuración externa fijada <b>antes de entrenar</b> (learning rate, épocas, batch size). No se aprende; los <b>pesos</b> sí se aprenden.", tags:["hyperparameters"] },
  { id:"fc-mg-009", d:1, front:"Amazon SageMaker AI", back:"Plataforma end-to-end para <b>construir, entrenar y desplegar</b> modelos de ML propios con control total.", tags:["sagemaker"] },
  { id:"fc-mg-010", d:1, front:"Amazon Rekognition", back:"Visión por computadora para <b>imágenes y video</b>: objetos, rostros, texto en imágenes, moderación de contenido.", tags:["aws-ai-services","rekognition"] },
  { id:"fc-mg-011", d:1, front:"Amazon Comprehend", back:"<b>NLP</b> sobre texto: sentimiento, entidades, idioma, temas y detección de PII.", tags:["aws-ai-services","comprehend"] },
  { id:"fc-mg-012", d:1, front:"Amazon Textract", back:"Extrae texto, <b>tablas y formularios</b> (pares clave-valor) de documentos escaneados. Más que un OCR simple.", tags:["aws-ai-services","textract"] },
  { id:"fc-mg-013", d:1, front:"Amazon Transcribe vs Amazon Polly", back:"<b>Transcribe</b> = voz → texto (speech-to-text). <b>Polly</b> = texto → voz (text-to-speech).", tags:["aws-ai-services","transcribe"] },
  { id:"fc-mg-014", d:1, front:"Amazon Personalize", back:"Recomendaciones <b>personalizadas en tiempo real</b> (productos, contenido) sin construir modelos desde cero.", tags:["aws-ai-services","personalize"] },
  { id:"fc-mg-015", d:1, front:"Amazon Forecast", back:"Pronóstico de <b>series temporales</b> (demanda, inventario). Ya <b>no está disponible para clientes nuevos</b>; AWS recomienda SageMaker Canvas para forecasting.", tags:["aws-ai-services"] },
  { id:"fc-mg-016", d:1, front:"Precision vs recall", back:"<b>Precision</b> = VP/(VP+FP): úsala si los <b>falsos positivos</b> son costosos. <b>Recall</b> = VP/(VP+FN): úsala si los <b>falsos negativos</b> son costosos (fraude, diagnóstico).", tags:["metrics","precision-recall"] },

  // ---------- D2 ----------
  { id:"fc-mg-017", d:2, front:"Foundation model (FM)", back:"Modelo grande <b>preentrenado con datos masivos</b> y generales, adaptable a muchas tareas mediante prompting, RAG o fine-tuning.", tags:["fm"] },
  { id:"fc-mg-018", d:2, front:"How are FMs pre-trained?", back:"Con <b>datos masivos sin etiquetar</b> mediante <b>aprendizaje auto-supervisado</b> (self-supervised): el modelo genera sus propias etiquetas (ej. predecir el siguiente token).", tags:["fm-pretraining","self-supervised"] },
  { id:"fc-mg-019", d:2, front:"Self-supervised vs unsupervised learning", back:"<b>Self-supervised</b>: hay una respuesta objetivo, derivada automáticamente de los datos (palabra oculta/siguiente). <b>No supervisado</b>: no hay objetivo; busca estructura o clusters.", tags:["self-supervised","ml-types"] },
  { id:"fc-mg-020", d:2, front:"Large language model (LLM)", back:"FM especializado en <b>lenguaje</b>, basado en Transformers. Ej.: Amazon Nova, Anthropic Claude, Meta Llama.", tags:["llm","fm"] },
  { id:"fc-mg-021", d:2, front:"Transformer", back:"Arquitectura base de los LLM; usa el mecanismo de <b>self-attention</b> para relacionar todos los tokens de una secuencia en paralelo.", tags:["transformers","llm"] },
  { id:"fc-mg-022", d:2, front:"Token", back:"Unidad mínima de texto que procesa el modelo (palabra o fragmento). En Bedrock On-Demand se cobra por <b>tokens de entrada y salida</b>.", tags:["tokens"] },
  { id:"fc-mg-023", d:2, front:"Embedding", back:"<b>Vector numérico</b> que captura el significado semántico de un dato; datos similares quedan cerca. Base de la búsqueda semántica y de RAG.", tags:["embeddings"] },
  { id:"fc-mg-024", d:2, front:"Context window", back:"Máximo de <b>tokens (entrada + salida)</b> que el modelo maneja en una interacción. Algunos modelos tienen además un límite propio de tokens de salida.", tags:["context-window","tokens"] },
  { id:"fc-mg-025", d:2, front:"Hallucination", back:"Salida <b>falsa pero convincente</b>. Limitación clave de la IA generativa; se mitiga con RAG, contextual grounding checks y revisión humana.", tags:["hallucination","genai-limits"] },
  { id:"fc-mg-026", d:2, front:"Amazon Bedrock", back:"Servicio <b>serverless</b> y gestionado para acceder a FMs de varios proveedores mediante <b>una sola API</b>, con RAG, agentes, guardrails y personalización.", tags:["bedrock"] },
  { id:"fc-mg-027", d:2, front:"Amazon Titan / Amazon Nova", back:"Familias de FMs <b>creados por AWS</b> en Bedrock. Titan: embeddings, imágenes, texto. <b>Nova</b>: familia más reciente (Micro, Lite, Pro, Canvas, Reel, Sonic...).", tags:["titan","bedrock"] },
  { id:"fc-mg-028", d:2, front:"PartyRock", back:"<b>Amazon Bedrock Playground</b> para crear apps de IA generativa <b>sin código</b> y aprender prompt engineering.", tags:["partyrock","bedrock"] },
  { id:"fc-mg-029", d:2, front:"Amazon Bedrock On-Demand", back:"Pago por uso (tokens), <b>sin compromiso</b> de tiempo. Ideal para cargas variables o impredecibles. Batch inference: hasta un 50% más barato.", tags:["bedrock-pricing"] },
  { id:"fc-mg-030", d:2, front:"Amazon Bedrock Provisioned Throughput", back:"Compra de <b>model units</b> que garantizan rendimiento; compromiso de 1 o 6 meses (o sin compromiso, cobro por hora). Para cargas estables; normalmente <b>no</b> es una medida de ahorro.", tags:["bedrock-pricing"] },
  { id:"fc-mg-031", d:2, front:"Running a custom (fine-tuned) model in Amazon Bedrock", back:"Tradicionalmente requiere <b>Provisioned Throughput</b>. Hoy algunos modelos base (ej. Amazon Nova, Llama 3.3) admiten <b>despliegue on-demand</b> del modelo personalizado.", tags:["bedrock-pricing","fine-tuning"] },
  { id:"fc-mg-032", d:2, front:"Model size vs cost", back:"Modelos <b>más pequeños</b> = más baratos y rápidos; los grandes rinden mejor en tareas complejas, pero cuestan más y tienen más latencia.", tags:["model-selection","bedrock-pricing"] },
  { id:"fc-mg-033", d:2, front:"Diffusion model", back:"Genera <b>imágenes</b> añadiendo ruido y aprendiendo a quitarlo de forma controlada (ej. Stable Diffusion, Amazon Nova Canvas).", tags:["diffusion","genai-models"] },
  { id:"fc-mg-034", d:2, front:"Generative adversarial network (GAN)", back:"Un <b>generador</b> y un <b>discriminador</b> compiten: uno crea datos falsos y el otro intenta distinguirlos de los reales.", tags:["gan-vae","genai-models"] },
  { id:"fc-mg-035", d:2, front:"Variational autoencoder (VAE)", back:"Un <b>encoder</b> mapea la entrada a un espacio latente y un <b>decoder</b> reconstruye datos similares al original.", tags:["gan-vae","genai-models"] },

  // ---------- D3 ----------
  { id:"fc-mg-036", d:3, front:"Temperature", back:"Parámetro de inferencia: <b>bajo</b> = determinista y consistente; <b>alto</b> = creativo y variado. No afecta el precio.", tags:["inference-params"] },
  { id:"fc-mg-037", d:3, front:"Top-P vs Top-K", back:"<b>Top-P</b>: elige entre los tokens cuya probabilidad acumulada llega a P. <b>Top-K</b>: limita a los K tokens más probables. Valores bajos = salida más predecible.", tags:["inference-params"] },
  { id:"fc-mg-038", d:3, front:"Retrieval Augmented Generation (RAG)", back:"Recupera datos externos o actualizados y los inyecta en el prompt. <b>No reentrena</b> ni cambia pesos; reduce alucinaciones. Ideal para datos privados y cambiantes.", tags:["rag"] },
  { id:"fc-mg-039", d:3, front:"Fine-tuning", back:"Reentrena un FM con <b>datos etiquetados</b> propios (pares prompt-respuesta, aprendizaje supervisado) y <b>modifica los pesos</b>. El preentrenamiento, en cambio, usa datos sin etiquetar.", tags:["fine-tuning","customization"] },
  { id:"fc-mg-040", d:3, front:"Continued pre-training", back:"Continúa el preentrenamiento con <b>datos del dominio sin etiquetar</b> (domain adaptation). Es la opción de personalización más intensiva en cómputo.", tags:["continued-pretraining","customization"] },
  { id:"fc-mg-041", d:3, front:"Prompt engineering", back:"Diseñar prompts efectivos sin cambiar el modelo: <b>zero-shot</b> (sin ejemplos), <b>few-shot</b> (con ejemplos), <b>chain-of-thought</b> (paso a paso). La opción más barata.", tags:["prompt-engineering"] },
  { id:"fc-mg-042", d:3, front:"Amazon Bedrock Knowledge Bases", back:"<b>RAG gestionado</b>: conecta fuentes (S3, SharePoint, web...), hace chunking, genera embeddings, los guarda en un vector store y recupera contexto.", tags:["bedrock-kb","rag"] },
  { id:"fc-mg-043", d:3, front:"Amazon Bedrock Agents", back:"Orquestan tareas <b>multi-paso</b>: planifican, llaman APIs/funciones (action groups) y consultan knowledge bases. Para operar agentes a escala: Amazon Bedrock AgentCore.", tags:["bedrock-agents","agents"] },
  { id:"fc-mg-044", d:3, front:"BLEU vs ROUGE", back:"<b>BLEU</b> → calidad de <b>traducción</b>. <b>ROUGE</b> → calidad de <b>resúmenes</b> y texto generado frente a una referencia.", tags:["metrics","rouge-bleu"] },
  { id:"fc-mg-045", d:3, front:"Which techniques does Amazon Q Business use?", back:"<b>LLM + RAG</b> sobre las fuentes de datos de la empresa, respetando permisos. (No usa GAN, VAE ni diffusion.)", tags:["q-business","rag"] },

  // ---------- D4 ----------
  { id:"fc-mg-046", d:4, front:"Amazon Bedrock Guardrails", back:"Controles sobre entradas y salidas: <b>denied topics</b>, content filters, filtros de <b>PII</b>, word filters y <b>contextual grounding checks</b> (contra alucinaciones). No modifica el modelo.", tags:["guardrails","responsible-ai"] },
  { id:"fc-mg-047", d:4, front:"Amazon SageMaker Clarify", back:"Detecta <b>sesgos</b> en datos y modelos y aporta <b>explicabilidad</b> (importancia de features, SHAP).", tags:["clarify","bias","explainability"] },
  { id:"fc-mg-048", d:4, front:"AWS AI Service Cards", back:"Documentos de <b>transparencia</b> que publica AWS sobre <b>sus</b> servicios de IA: uso previsto, limitaciones y buenas prácticas. No confundir con SageMaker Model Cards.", tags:["ai-service-cards","transparency"] },
  { id:"fc-mg-049", d:4, front:"Human-in-the-loop", back:"Revisión humana en decisiones críticas o de baja confianza, para mayor seguridad y control. Servicio gestionado: <b>Amazon Augmented AI (A2I)</b>.", tags:["hitl","a2i"] },

  // ---------- D5 ----------
  { id:"fc-mg-050", d:5, front:"AWS shared responsibility model", back:"AWS asegura <b>la nube</b> (infraestructura física, hardware, red). El cliente asegura <b>en la nube</b>: sus datos, accesos (IAM), cifrado y configuración del servicio.", tags:["shared-responsibility"] },
  { id:"fc-mg-051", d:5, front:"AWS CloudTrail", back:"Registra las <b>llamadas a la API</b> de AWS para auditoría: quién hizo qué, cuándo y desde dónde.", tags:["cloudtrail","auditing"] },
  { id:"fc-mg-052", d:5, front:"Amazon Macie", back:"Descubre y protege <b>datos sensibles / PII en Amazon S3</b> usando ML y coincidencia de patrones.", tags:["macie","pii"] },
  { id:"fc-mg-053", d:5, front:"Amazon SageMaker Model Cards", back:"Documentan propósito, riesgos, datos de entrenamiento y métricas de <b>tus</b> modelos, como apoyo a la gobernanza y auditoría.", tags:["model-cards","governance"] },
  { id:"fc-mg-054", d:5, front:"Minimum number of Availability Zones per AWS Region", back:"Cada Región tiene un <b>mínimo de 3 AZs</b>, aisladas y físicamente separadas, conectadas con baja latencia.", tags:["aws-infra","availability-zones"] },
  { id:"fc-mg-055", d:5, front:"What is an Availability Zone (AZ)?", back:"<b>Uno o más data centers</b> discretos con energía, redes y conectividad redundantes, aislados de las demás AZs.", tags:["aws-infra","availability-zones"] }
]);
