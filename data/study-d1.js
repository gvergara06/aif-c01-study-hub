/* Domain 1 — Fundamentals of AI and ML (20%). Study sections. */
AIF.addSections([
  { id:"d1-ai-ml-basics", d:1, title:"Conceptos base de IA y ML, tipos de aprendizaje y casos de uso",
    html:`
<h3>Jerarquía: AI ⊃ ML ⊃ Deep Learning ⊃ GenAI</h3>
<table>
<tr><th>Término</th><th>Qué es</th><th>Ejemplo / pista de examen</th></tr>
<tr><td><b>Artificial Intelligence (AI)</b></td><td>Campo paraguas: sistemas que realizan tareas que requieren inteligencia humana (percepción, razonamiento, aprendizaje, decisión).</td><td>Un sistema experto con reglas (MYCIN) es AI pero <b>no</b> es ML.</td></tr>
<tr><td><b>Machine Learning (ML)</b></td><td>Subconjunto de AI: aprende patrones a partir de datos <b>sin programar reglas explícitas</b>.</td><td>Clasificación, regresión, clustering.</td></tr>
<tr><td><b>Deep Learning (DL)</b></td><td>Subconjunto de ML basado en <b>redes neuronales</b> con muchas capas ocultas. Necesita muchos datos y GPU.</td><td>Visión por computadora, NLP, voz.</td></tr>
<tr><td><b>Generative AI (GenAI)</b></td><td>Subconjunto de DL: <b>foundation models</b> que generan contenido nuevo (texto, imagen, audio, código).</td><td>LLMs, modelos de difusión.</td></tr>
<tr><td><b>Agentic AI</b></td><td>Sistemas (normalmente con LLMs) que <b>planifican, usan herramientas/APIs y actúan</b> de forma autónoma hacia un objetivo, iterando sobre los resultados.</td><td>Bedrock AgentCore, Strands Agents, Amazon Quick, Kiro.</td></tr>
</table>

<h3>Términos clave (1.1)</h3>
<ul>
<li><b>Neural network</b>: nodos (neuronas) organizados en capas (entrada, ocultas, salida) conectados por pesos que se ajustan al ver datos.</li>
<li><b>Computer vision</b>: interpretar imágenes y video (clasificación, detección de objetos, segmentación). <b>NLP</b>: entender y generar lenguaje (sentimiento, traducción, entidades).</li>
<li><b>Algorithm</b> = el procedimiento de aprendizaje (por ejemplo, XGBoost, k-means). <b>Model</b> = el artefacto entrenado resultante que hace predicciones.</li>
<li><b>Training</b> = aprender parámetros a partir de datos. <b>Inference</b> = usar el modelo entrenado sobre datos nuevos.</li>
<li><b>LLM</b>: foundation model de lenguaje basado en <b>transformers</b> (self-attention), preentrenado con enormes cantidades de texto.</li>
<li><b>Bias</b>: error sistemático (del modelo respecto de la realidad, o sesgo de datos no representativos). <b>Fairness</b>: que el modelo no discrimine a grupos. <b>Fit</b>: qué tan bien el modelo se ajusta a los datos (ver «Ajuste del modelo»).</li>
<li>Arquitecturas que pueden aparecer: <b>CNN</b>/ResNet (imágenes), <b>RNN</b> (secuencias, series temporales, voz), <b>transformer</b> (GPT, BERT), <b>GAN</b> (datos sintéticos), XGBoost (tabular).</li>
</ul>

<h3>Tipos de aprendizaje</h3>
<table>
<tr><th>Tipo</th><th>Datos</th><th>Uso típico</th></tr>
<tr><td><b>Supervised</b></td><td>Etiquetados (entrada + respuesta correcta)</td><td>Clasificación, regresión.</td></tr>
<tr><td><b>Unsupervised</b></td><td>Sin etiquetas</td><td>Clustering (k-means), detección de anomalías, association rules (market basket), reducción de dimensionalidad (PCA).</td></tr>
<tr><td><b>Semi-supervised</b></td><td>Pocos etiquetados + muchos sin etiquetar</td><td>El modelo pseudo-etiqueta el resto y se reentrena.</td></tr>
<tr><td><b>Self-supervised</b></td><td>Sin etiquetar; el modelo crea sus propias etiquetas</td><td><b>Preentrenamiento de FMs/LLMs</b> (predecir la siguiente palabra o la enmascarada).</td></tr>
<tr><td><b>Reinforcement learning</b></td><td>Recompensas de un entorno</td><td>Agente, estado, acción, recompensa, política. Robótica, juegos, trading. <b>RLHF</b> alinea LLMs con preferencias humanas.</td></tr>
</table>
<div class="trap">Self-supervised ≠ unsupervised. El preentrenamiento de un FM usa datos <b>sin etiquetar</b>; el fine-tuning supervisado usa datos <b>etiquetados</b>.</div>

<h3>Tipos de datos</h3>
<table>
<tr><th>Tipo</th><th>Ejemplo</th></tr>
<tr><td><b>Labeled / unlabeled</b></td><td>Fotos con la etiqueta «gato» frente a fotos sin etiqueta.</td></tr>
<tr><td><b>Structured: tabular</b></td><td>Tabla de clientes (filas = registros, columnas = features), CSV, bases relacionales.</td></tr>
<tr><td><b>Structured: time-series</b></td><td>Precios diarios de acciones, lecturas de sensores con timestamp.</td></tr>
<tr><td><b>Unstructured: text</b></td><td>Reseñas, correos, artículos.</td></tr>
<tr><td><b>Unstructured: image / audio / video</b></td><td>Radiografías, llamadas grabadas, PDFs escaneados.</td></tr>
<tr><td><b>Semi-structured</b></td><td>JSON, XML, logs.</td></tr>
</table>

<h3>Elegir la técnica (1.2)</h3>
<table>
<tr><th>Si el escenario pide…</th><th>Técnica</th></tr>
<tr><td>Un número continuo (precio, demanda, minutos)</td><td><b>Regression</b></td></tr>
<tr><td>Una categoría (spam, churn, fraude sí/no, tipo de animal)</td><td><b>Classification</b> (binaria, multiclase, multi-label)</td></tr>
<tr><td>Descubrir grupos sin etiquetas (segmentación)</td><td><b>Clustering</b></td></tr>
<tr><td>Valores atípicos (fraude, fallas de sensores)</td><td><b>Anomaly detection</b></td></tr>
<tr><td>Productos que se compran juntos</td><td><b>Association rules</b></td></tr>
<tr><td>Valores futuros en el tiempo</td><td><b>Forecasting</b> (series temporales)</td></tr>
</table>

<h3>¿Cuándo aporta valor la IA y cuándo NO?</h3>
<ul>
<li><b>Aporta valor</b>: asistir decisiones humanas (priorizar casos), <b>escalabilidad</b> (millones de transacciones), <b>automatización</b> de tareas repetitivas, patrones demasiado complejos para reglas.</li>
<li>Aplicaciones reales: visión por computadora, NLP, reconocimiento de voz, recomendaciones, detección de fraude, forecasting, knowledge bases (RAG), agentic AI.</li>
<li><b>NO es apropiada</b>: cuando se necesita un <b>resultado exacto/determinista</b> que se puede calcular (fórmula legal, probabilidad de sacar una carta) → código; cuando el <b>costo-beneficio</b> es negativo (poco volumen, sin datos de calidad, mantenimiento caro).</li>
</ul>
<div class="tip">Si el enunciado dice «se requiere un resultado específico/exacto» o «el resultado se puede calcular con reglas», la respuesta casi siempre es <b>no usar ML</b>.</div>

<h3>ML tradicional vs foundation model</h3>
<table>
<tr><th>Criterio</th><th>ML tradicional</th><th>Foundation model (FM)</th></tr>
<tr><td>Tarea</td><td>Una tarea específica (riesgo crediticio, churn)</td><td>Tareas generales y variadas (resumir, chatear, generar)</td></tr>
<tr><td>Datos</td><td>Datos propios etiquetados, a menudo tabulares</td><td>Preentrenado; se adapta con prompts, RAG o fine-tuning</td></tr>
<tr><td>Explicabilidad / regulación</td><td><b>Mayor</b> (árboles, regresiones, importancia de features)</td><td>Menor («caja negra», salidas no deterministas)</td></tr>
<tr><td>Costo y latencia</td><td>Normalmente menor</td><td>Mayor (tokens, GPU)</td></tr>
</table>
<div class="tip">Requisitos regulatorios fuertes de explicabilidad + datos tabulares → <b>ML tradicional</b>. Lenguaje natural abierto, poco dato etiquetado y muchas tareas → <b>FM</b>.</div>
` },

  { id:"d1-ml-lifecycle", d:1, title:"Ciclo de vida de ML, pipeline y MLOps",
    html:`
<h3>Fases de un proyecto de ML</h3>
<p>Definir el <b>objetivo de negocio</b> (KPIs, presupuesto, criterio de éxito) → <b>enmarcar el problema ML</b> (¿ML es apropiado?) → procesar datos → desarrollar el modelo → desplegar → monitorear → iterar.</p>

<h3>Pipeline de ML (en orden) y servicios AWS</h3>
<table>
<tr><th>#</th><th>Etapa</th><th>Qué se hace</th><th>AWS</th></tr>
<tr><td>1</td><td><b>Data collection</b></td><td>Reunir e integrar datos en un lugar accesible.</td><td>S3, AWS Glue, Ground Truth (etiquetado)</td></tr>
<tr><td>2</td><td><b>EDA</b></td><td>Explorar: estadísticas, gráficos, <b>matriz de correlación</b>.</td><td>SageMaker Data Wrangler, Studio</td></tr>
<tr><td>3</td><td><b>Data preprocessing</b></td><td>Limpiar, tratar nulos y duplicados, formatear, dividir en train/validation/test.</td><td>Data Wrangler, Glue DataBrew</td></tr>
<tr><td>4</td><td><b>Feature engineering</b></td><td>Crear, seleccionar y transformar features.</td><td>Data Wrangler, <b>Feature Store</b></td></tr>
<tr><td>5</td><td><b>Model training</b></td><td>El algoritmo aprende los parámetros.</td><td>SageMaker AI training, Canvas/Autopilot (AutoML)</td></tr>
<tr><td>6</td><td><b>Hyperparameter tuning</b></td><td>Buscar la mejor configuración.</td><td>SageMaker Automatic Model Tuning (AMT)</td></tr>
<tr><td>7</td><td><b>Evaluation</b></td><td>Métricas sobre datos no vistos; ¿cumple los objetivos de negocio?</td><td>SageMaker Clarify (bias), métricas</td></tr>
<tr><td>8</td><td><b>Deployment</b></td><td>Real-time, serverless, asynchronous, batch.</td><td>Endpoints de SageMaker AI, Bedrock</td></tr>
<tr><td>9</td><td><b>Monitoring</b></td><td>Detectar drift y degradación; reentrenar.</td><td><b>Model Monitor</b>, CloudWatch</td></tr>
</table>
<p><b>Training set</b> (60-80%, entrena) · <b>Validation set</b> (10-20%, ajusta hiperparámetros) · <b>Test set</b> (10-20%, evaluación final con datos no vistos).</p>
<div class="trap">EDA va <b>antes</b> del preprocessing y del feature engineering; el hyperparameter tuning va <b>después</b> del primer entrenamiento y <b>antes</b> de la evaluación final.</div>

<h3>Fuentes de modelos y formas de usarlos en producción</h3>
<table>
<tr><th>Opción</th><th>Descripción</th><th>Esfuerzo operativo</th></tr>
<tr><td><b>Managed API service</b></td><td>Amazon Bedrock: FMs vía API serverless; pagas por tokens o throughput aprovisionado.</td><td>El más bajo</td></tr>
<tr><td><b>Modelo open source preentrenado</b></td><td>SageMaker JumpStart / Hugging Face desplegado en endpoints propios; puedes hacer fine-tuning.</td><td>Medio (tú eliges instancias y escalado)</td></tr>
<tr><td><b>Self-hosted API</b></td><td>Modelo propio en EC2, EKS/ECS o un endpoint de SageMaker AI que tú gestionas.</td><td>Alto</td></tr>
<tr><td><b>Entrenar un modelo propio</b></td><td>Desde cero con tus datos (SageMaker AI training).</td><td>El más alto (datos, cómputo, experiencia)</td></tr>
</table>

<h3>Servicios por etapa (incluye los nuevos del temario)</h3>
<ul>
<li><b>Amazon SageMaker AI</b>: construir, entrenar, desplegar y monitorear modelos ML de extremo a extremo.</li>
<li><b>Amazon Bedrock</b>: consumir y personalizar FMs (prompts, RAG con Knowledge Bases, fine-tuning, agentes, guardrails).</li>
<li><b>Kiro</b>: entorno de desarrollo con IA agéntica (IDE/CLI); desarrollo <b>spec-driven</b> (requirements → design → tasks), hooks y steering. Etapa de construcción de la aplicación.</li>
<li><b>Amazon Quick</b> (Quick Suite; en la documentación más reciente aparece como «AWS Quick»): asistente agéntico para empleados; evolucionó de QuickSight y retoma el rol de asistente empresarial de Amazon Q Business; Quick Index (RAG gestionado), Quick Research, Quick Flows, Quick Automate y Quick Sight (BI, antes QuickSight). Etapa de consumo por usuarios de negocio.</li>
</ul>

<h3>MLOps: conceptos clave</h3>
<table>
<tr><th>Concepto</th><th>Significado</th><th>AWS</th></tr>
<tr><td><b>Experimentation</b></td><td>Registrar ejecuciones, parámetros y métricas para comparar experimentos.</td><td>MLflow en SageMaker AI, Studio</td></tr>
<tr><td><b>Repeatable processes</b></td><td>Pipelines automatizados en lugar de pasos manuales en notebooks.</td><td><b>SageMaker Pipelines</b> (CI/CD de ML)</td></tr>
<tr><td><b>Scalable systems</b></td><td>Infraestructura gestionada que escala entrenamiento e inferencia.</td><td>SageMaker AI, autoscaling de endpoints</td></tr>
<tr><td><b>Technical debt</b></td><td>Código y pasos manuales frágiles; se reduce con automatización, versionado y reutilización.</td><td>Pipelines, Feature Store, Model Registry</td></tr>
<tr><td><b>Production readiness</b></td><td>Modelo versionado, aprobado, probado, seguro y monitoreado.</td><td>Model Registry, Model Cards</td></tr>
<tr><td><b>Model monitoring</b></td><td>Detectar <b>data drift</b>, <b>concept drift</b>, caída de calidad y bias drift.</td><td><b>Model Monitor</b>, CloudWatch</td></tr>
<tr><td><b>Model re-training</b></td><td>Reentrenar con datos nuevos cuando hay drift o cambian los requisitos.</td><td>Pipelines disparados por alertas</td></tr>
</table>
<div class="tip">«Repetible», «automatizado», «CI/CD», «sin pasos manuales» → <b>SageMaker Pipelines</b>. «Versiones», «aprobación» → <b>Model Registry</b>. «Drift», «degradación en producción» → <b>Model Monitor</b> + reentrenamiento.</div>
` },

  { id:"d1-metrics", d:1, title:"Métricas del modelo y métricas de negocio",
    html:`
<h3>Matriz de confusión (clasificación)</h3>
<table>
<tr><th></th><th>Predicho positivo</th><th>Predicho negativo</th></tr>
<tr><td><b>Real positivo</b></td><td>TP (verdadero positivo)</td><td><b>FN</b> (falso negativo)</td></tr>
<tr><td><b>Real negativo</b></td><td><b>FP</b> (falso positivo)</td><td>TN (verdadero negativo)</td></tr>
</table>

<h3>Métricas de clasificación</h3>
<table>
<tr><th>Métrica</th><th>Fórmula</th><th>Cuándo usarla</th></tr>
<tr><td><b>Accuracy</b></td><td>(TP+TN) / total</td><td>Solo con <b>clases balanceadas</b>.</td></tr>
<tr><td><b>Precision</b></td><td>TP / (TP+FP)</td><td>Cuando los <b>falsos positivos</b> son caros (bloquear correos legítimos, acusar de fraude a un cliente honesto).</td></tr>
<tr><td><b>Recall</b> (sensitivity, TPR)</td><td>TP / (TP+FN)</td><td>Cuando los <b>falsos negativos</b> son caros (enfermedad o fraude no detectados).</td></tr>
<tr><td><b>F1 score</b></td><td>2·P·R / (P+R)</td><td>Balance entre precision y recall; <b>datasets desbalanceados</b>.</td></tr>
<tr><td><b>AUC-ROC</b></td><td>Área bajo la curva TPR vs FPR</td><td>0.5 = aleatorio, 1 = perfecto; comparar modelos y elegir umbral.</td></tr>
</table>
<div class="trap">Un modelo con <b>99% de accuracy</b> en un dataset con 1% de fraude puede no detectar ningún fraude. Con clases desbalanceadas, mira <b>F1/recall/precision</b>.</div>

<h3>Métricas de regresión</h3>
<table>
<tr><th>Métrica</th><th>Significado</th></tr>
<tr><td><b>MAE</b></td><td>Error absoluto medio entre predicción y valor real (menor = mejor).</td></tr>
<tr><td><b>MAPE</b></td><td>Error absoluto medio en porcentaje.</td></tr>
<tr><td><b>RMSE</b></td><td>Raíz del error cuadrático medio; penaliza más los errores grandes. Se expresa en las mismas unidades que la variable: RMSE = 5 → error típico del orden de 5 unidades.</td></tr>
<tr><td><b>R²</b></td><td>Proporción de la varianza explicada por el modelo (cerca de 1 = mejor). R² = 0.8 → el 80% de la variación se explica con las features.</td></tr>
</table>
<div class="tip">¿La salida es un número? → MAE/RMSE/R². ¿Es una categoría? → matriz de confusión, precision, recall, F1, AUC. Métricas de GenAI (ROUGE, BLEU, BERTScore, perplexity) se ven en el Dominio 3.</div>

<h3>Métricas de negocio</h3>
<ul>
<li><b>Costo por usuario</b>, <b>costos de desarrollo</b>, <b>feedback del cliente</b> (CSAT, NPS), <b>ROI</b>, conversión, ingresos incrementales, tiempo ahorrado por agente.</li>
<li>Se definen al inicio (objetivo de negocio y KPIs) y se verifican tras desplegar: un modelo con buen F1 que no reduce costos ni mejora la experiencia no cumple el objetivo.</li>
</ul>
<div class="trap">Si piden métricas «de negocio», descarta F1, recall, RMSE o AUC: esas son métricas del <b>modelo</b>.</div>
` },

  { id:"d1-model-fit", d:1, title:"Ajuste del modelo: overfitting, underfitting, bias y varianza",
    html:`
<h3>Diagnóstico rápido</h3>
<table>
<tr><th>Situación</th><th>Entrenamiento</th><th>Prueba / datos nuevos</th><th>Diagnóstico</th></tr>
<tr><td><b>Overfitting</b></td><td>Muy bien</td><td>Mal</td><td><b>Alta varianza</b> (memoriza ruido)</td></tr>
<tr><td><b>Underfitting</b></td><td>Mal</td><td>Mal</td><td><b>Alto bias</b> (modelo demasiado simple)</td></tr>
<tr><td><b>Balanced</b></td><td>Bien</td><td>Bien</td><td>Bias bajo y varianza baja</td></tr>
</table>
<ul>
<li><b>Bias</b>: diferencia entre lo predicho y lo real por suposiciones demasiado simples (por ejemplo, regresión lineal sobre datos no lineales).</li>
<li><b>Variance</b>: cuánto cambia el desempeño si entrenas con otro dataset de distribución similar; alta = muy sensible a los datos de entrenamiento.</li>
</ul>
<div class="trap">Los dos problemas son «altos»: <b>underfit = bias ALTO</b>, <b>overfit = varianza ALTA</b>. Una opción que diga «underfitting = bias bajo» es incorrecta.</div>

<h3>Remedios</h3>
<table>
<tr><th>Overfitting (reducir varianza)</th><th>Underfitting (reducir bias)</th></tr>
<tr><td>
<ul>
<li>Más datos de entrenamiento y más diversos</li>
<li><b>Data augmentation</b></li>
<li><b>Early stopping</b> (menos épocas)</li>
<li>Más <b>regularización</b></li>
<li>Feature selection (menos features, más relevantes)</li>
<li>Ensembles; validación cruzada</li>
</ul>
</td><td>
<ul>
<li>Modelo más complejo</li>
<li>Más features relevantes / mejor feature engineering</li>
<li>Entrenar más (más épocas)</li>
<li>Menos regularización</li>
</ul>
</td></tr>
</table>

<h3>Hiperparámetros que influyen en el ajuste</h3>
<table>
<tr><th>Hiperparámetro</th><th>Efecto</th></tr>
<tr><td><b>Epochs</b></td><td>Pasadas completas por el dataset. Pocas → underfitting; demasiadas → overfitting.</td></tr>
<tr><td><b>Learning rate</b></td><td>Tamaño del paso al actualizar pesos. Alto = rápido pero puede pasarse del óptimo; bajo = preciso pero lento.</td></tr>
<tr><td><b>Batch size</b></td><td>Ejemplos usados por actualización de pesos; afecta estabilidad y velocidad.</td></tr>
<tr><td><b>Regularization</b></td><td>Penaliza la complejidad; aumentarla reduce el overfitting.</td></tr>
</table>
<div class="tip">«Se fijan antes de entrenar» = hiperparámetros. «Se aprenden durante el entrenamiento» (pesos) = parámetros. Para optimizar hiperparámetros: <b>SageMaker Automatic Model Tuning</b>.</div>
<div class="trap">Overfitting se detecta al comparar entrenamiento vs prueba <b>antes</b> de desplegar. La degradación <b>en producción</b> por cambios en los datos es <b>drift</b> (Model Monitor), no overfitting.</div>
` },

  { id:"d1-aws-ai-services", d:1, title:"Servicios gestionados de IA de AWS por caso de uso",
    html:`
<h3>Servicios preentrenados (sin experiencia en ML, pago por uso)</h3>
<table>
<tr><th>Servicio</th><th>Para qué</th><th>Detalles que preguntan</th></tr>
<tr><td><b>Amazon Comprehend</b></td><td>NLP sobre texto</td><td>Sentimiento, entidades (NER), frases clave, idioma, <b>PII</b>, temas; custom classification y custom entities. Comprehend Medical para texto clínico (PHI).</td></tr>
<tr><td><b>Amazon Translate</b></td><td>Traducción automática</td><td>Localizar sitios, apps y catálogos; grandes volúmenes de texto.</td></tr>
<tr><td><b>Amazon Transcribe</b></td><td>Voz → texto (ASR)</td><td>Subtítulos, llamadas de call center, <b>redacción de PII</b>, identificación de idioma, custom vocabularies, detección de toxicidad. Transcribe Medical.</td></tr>
<tr><td><b>Amazon Polly</b></td><td>Texto → voz (TTS)</td><td>Voces realistas; <b>SSML</b>, <b>lexicons</b>, speech marks (lip-sync).</td></tr>
<tr><td><b>Amazon Lex</b></td><td>Chatbots de voz y texto</td><td><b>Intents</b>, <b>slots</b>; integra con Lambda (fulfillment) y Amazon Connect.</td></tr>
<tr><td><b>Amazon Rekognition</b></td><td>Visión: imágenes y video</td><td>Objetos, escenas, caras, celebridades, texto en imágenes, <b>moderación de contenido</b>; <b>Custom Labels</b> (tu logo, tus productos).</td></tr>
<tr><td><b>Amazon Textract</b></td><td>Documentos escaneados</td><td>Texto impreso y manuscrito, <b>formularios (clave-valor)</b> y <b>tablas</b>; facturas, formularios, IDs.</td></tr>
<tr><td><b>Amazon Personalize</b></td><td>Recomendaciones en tiempo real</td><td>Recipes: recomendaciones por usuario, artículos similares, ranking personalizado, tendencias.</td></tr>
<tr><td><b>Amazon Kendra</b>*</td><td>Búsqueda empresarial inteligente</td><td>Búsqueda en lenguaje natural sobre documentos; índice GenAI para RAG.</td></tr>
<tr><td><b>Amazon Forecast</b>*</td><td>Pronóstico de series temporales</td><td>Demanda, inventario, capacidad.</td></tr>
<tr><td><b>Amazon Fraud Detector</b>*</td><td>Detección de fraude online</td><td>Pagos fraudulentos, cuentas falsas.</td></tr>
</table>
<div class="trap">* <b>Disponibilidad</b> (verificado en la documentación de AWS): <b>Amazon Forecast</b> ya no está disponible para nuevos clientes (alternativa: <b>SageMaker Canvas</b>); <b>Amazon Fraud Detector</b> cerró a nuevos clientes el 7 de noviembre de 2025 (alternativas: SageMaker AI, AutoGluon, AWS WAF); <b>Amazon Kendra</b> ya no está abierto a nuevos clientes (alternativa: <b>Bedrock Knowledge Bases</b>). Ninguno de los tres figura en la lista actual de servicios in-scope, pero el examen y los simulacros todavía pueden mencionarlos: asócialos con su caso de uso.</div>

<h3>Humanos en el ciclo</h3>
<table>
<tr><th>Servicio</th><th>Rol</th></tr>
<tr><td><b>Amazon Augmented AI (A2I)</b></td><td>Revisión humana de <b>predicciones de baja confianza en producción</b>; integración nativa con Rekognition (moderación) y Textract; también con modelos propios.</td></tr>
<tr><td><b>Amazon Mechanical Turk</b></td><td>Marketplace de crowdsourcing para tareas humanas simples (etiquetar imágenes, recolectar datos). Lo usan A2I y Ground Truth.</td></tr>
<tr><td><b>SageMaker Ground Truth</b></td><td>Etiquetado de datos de entrenamiento (y feedback humano para RLHF).</td></tr>
</table>

<h3>Combinaciones típicas de examen</h3>
<ul>
<li>Llamadas grabadas → sentimiento: <b>Transcribe + Comprehend</b>.</li>
<li>Audio en un idioma → texto en otro: <b>Transcribe + Translate</b> (y <b>Polly</b> si se requiere voz).</li>
<li>Formularios escaneados → entidades/PII: <b>Textract + Comprehend</b>.</li>
<li>Imágenes inapropiadas + revisión humana: <b>Rekognition + A2I</b>.</li>
<li>Chatbot que responde sobre documentos internos: hoy, <b>Bedrock Knowledge Bases</b> o <b>Amazon Quick</b>; históricamente Lex + Kendra.</li>
</ul>
<div class="tip">Regla de oro: servicio de IA preentrenado (Comprehend, Rekognition…) = <b>menor esfuerzo</b> para tareas comunes; <b>SageMaker AI</b> = modelos a medida con control total; <b>Bedrock</b> = GenAI gestionado con FMs.</div>
<div class="trap">Confusiones frecuentes: <b>Transcribe</b> (voz→texto) vs <b>Polly</b> (texto→voz); <b>Textract</b> (leer documentos) vs <b>Comprehend</b> (entender texto); <b>Rekognition</b> (imágenes) vs <b>Textract</b> (documentos); <b>A2I</b> (revisar predicciones) vs <b>Ground Truth</b> (etiquetar datos de entrenamiento).</div>
` },

  { id:"d1-sagemaker", d:1, title:"Amazon SageMaker AI: funcionalidades e inferencia",
    html:`
<h3>Mapa de funcionalidades</h3>
<table>
<tr><th>Funcionalidad</th><th>Para qué</th><th>Palabras clave del enunciado</th></tr>
<tr><td><b>SageMaker Studio</b></td><td>IDE web unificado para todo el ciclo de ML.</td><td>«Interfaz unificada», colaboración</td></tr>
<tr><td><b>Data Wrangler</b></td><td>Importar, explorar, visualizar, limpiar y transformar datos con poco código; reporte de calidad de datos. Disponible también dentro de Canvas.</td><td>«Preparar datos», EDA, feature engineering</td></tr>
<tr><td><b>Feature Store</b></td><td>Repositorio central de features (online de baja latencia + offline para entrenamiento); reutilización y consistencia.</td><td>«Compartir features entre equipos»</td></tr>
<tr><td><b>Ground Truth</b> / Ground Truth Plus</td><td>Etiquetado de datos con humanos (Mechanical Turk, empleados, proveedores) y etiquetado automático; RLHF.</td><td>«Etiquetar», «datos sin etiquetas»</td></tr>
<tr><td><b>Canvas</b></td><td>Interfaz visual <b>no-code</b>: AutoML (Autopilot), forecasting, modelos listos (Rekognition, Comprehend, Textract) y FMs (Bedrock, JumpStart).</td><td>«Analistas de negocio», «sin código»</td></tr>
<tr><td><b>Autopilot</b></td><td>AutoML: prueba algoritmos, ajusta hiperparámetros y elige el mejor modelo; su interfaz ahora vive en Canvas.</td><td>«Automáticamente el mejor modelo»</td></tr>
<tr><td><b>JumpStart</b></td><td>Hub de modelos preentrenados (FMs, visión, NLP; open source y propietarios) y soluciones prearmadas; despliegue en tu cuenta con control total.</td><td>«Modelo open source», «Llama/Mistral en mi cuenta»</td></tr>
<tr><td><b>Automatic Model Tuning (AMT)</b></td><td>Optimiza hiperparámetros según una métrica objetivo.</td><td>«Mejores hiperparámetros»</td></tr>
<tr><td><b>Clarify</b></td><td><b>Sesgo</b> (datos y modelo), <b>explicabilidad</b> (importancia de features) y evaluación de FMs.</td><td>«Bias», «explicar por qué»</td></tr>
<tr><td><b>Model Monitor</b></td><td>Monitoreo continuo o programado en producción: calidad de datos/modelo, bias drift; alertas.</td><td>«Drift», «degradación»</td></tr>
<tr><td><b>Model Registry</b></td><td>Catálogo de versiones, metadatos y estado de aprobación.</td><td>«Versionar», «aprobar»</td></tr>
<tr><td><b>Pipelines</b></td><td>CI/CD de ML: flujos repetibles (processing, training, tuning, AutoML, model, ClarifyCheck, QualityCheck).</td><td>«Repetible», «automatizar»</td></tr>
<tr><td><b>Model Cards / Model Dashboard / Role Manager</b></td><td>Documentación de gobernanza / vista central de modelos / roles de mínimo privilegio por persona.</td><td>«Gobernanza», «auditoría»</td></tr>
<tr><td><b>MLflow en SageMaker AI</b></td><td>Seguimiento de experimentos (tracking servers gestionados).</td><td>«Experimentación»</td></tr>
</table>

<h3>Opciones de inferencia (deployment)</h3>
<table>
<tr><th>Opción</th><th>Latencia</th><th>Payload / tiempo</th><th>Úsala cuando…</th></tr>
<tr><td><b>Real-time</b></td><td>Baja (ms a s)</td><td>Una solicitud; tiempo máximo del orden de 60 s</td><td>Apps web/móvil con respuesta inmediata y tráfico sostenido.</td></tr>
<tr><td><b>Serverless</b></td><td>Baja, con <b>cold starts</b></td><td>Pequeño (~4 MB); ~60 s; sin GPU</td><td>Tráfico <b>intermitente</b> con periodos inactivos; escala a cero; sin gestionar instancias.</td></tr>
<tr><td><b>Asynchronous</b></td><td>«Casi real-time» (cola)</td><td><b>Hasta 1 GB</b>, <b>hasta 1 h</b>; entrada/salida en S3</td><td>Payloads grandes o procesos largos; puede escalar a cero.</td></tr>
<tr><td><b>Batch transform</b></td><td>Alta (minutos-horas)</td><td>Dataset completo en S3</td><td>Puntuar grandes volúmenes sin urgencia; sin endpoint persistente.</td></tr>
</table>
<ul>
<li><b>Edge</b>: modelos pequeños (SLM) en el dispositivo = muy baja latencia y funcionamiento offline; un LLM remoto = más potente pero requiere conexión y tiene más latencia.</li>
<li>Endpoints gestionados de SageMaker AI = menos carga que self-hosted en EC2 (autoscaling, sin servidores que parchear).</li>
</ul>
<div class="tip">Pistas: «nightly / todo el dataset» → <b>batch</b>; «payload de cientos de MB / minutos de proceso» → <b>async</b>; «tráfico esporádico, tolera cold start» → <b>serverless</b>; «milisegundos, interactivo» → <b>real-time</b>.</div>
<div class="trap">JumpStart vs Bedrock: ambos dan acceso a FMs, pero <b>Bedrock</b> es API serverless (cero infraestructura) y <b>JumpStart</b> despliega el modelo en instancias de SageMaker AI que tú eliges y gestionas (más control, más carga operativa).</div>
` }
]);
