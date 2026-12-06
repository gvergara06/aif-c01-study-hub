/* Domain 4 — Guidelines for Responsible AI (study sections) */
AIF.addSections([
{ id:"d4-responsible-ai", d:4, title:"IA responsable: dimensiones, riesgos, datasets y sesgo",
  html:
"<p><b>IA responsable (responsible AI)</b>: prácticas para que los sistemas de IA sean transparentes, confiables y mitiguen riesgos a lo largo de TODO el ciclo de vida (diseño, desarrollo, despliegue, monitoreo, evaluación).</p>"+
"<h3>Dimensiones de IA responsable (AWS)</h3>"+
"<table><tr><th>Dimensión</th><th>Qué significa</th></tr>"+
"<tr><td><b>Fairness</b></td><td>Considerar el impacto en distintos grupos; promover inclusión y evitar discriminación.</td></tr>"+
"<tr><td><b>Explainability</b></td><td>Entender y evaluar las salidas del sistema.</td></tr>"+
"<tr><td><b>Privacy &amp; security</b></td><td>Obtener, usar y proteger datos y modelos adecuadamente; las personas controlan si se usan sus datos.</td></tr>"+
"<tr><td><b>Safety</b></td><td>Evitar salidas dañinas y el mal uso; beneficioso para personas y sociedad.</td></tr>"+
"<tr><td><b>Controllability</b></td><td>Mecanismos para monitorear y guiar (steer) el comportamiento; alinear con valores e intención humana.</td></tr>"+
"<tr><td><b>Veracity &amp; robustness</b></td><td>Salidas correctas incluso con entradas inesperadas o adversarias.</td></tr>"+
"<tr><td><b>Governance</b></td><td>Definir, implementar y hacer cumplir prácticas de IA responsable.</td></tr>"+
"<tr><td><b>Transparency</b></td><td>Que los interesados tomen decisiones informadas sobre su interacción con la IA.</td></tr></table>"+
"<p>Otros términos del objetivo: <b>inclusivity</b> (sirve a todos los grupos), <b>bias</b> (distorsión sistemática), <b>toxicity</b> (contenido ofensivo o inapropiado).</p>"+
"<h3>Selección responsable de modelos</h3><ul>"+
"<li>Ajuste al caso de uso, sesgo y desempeño por subgrupo, licencias y origen de datos.</li>"+
"<li><b>Consideraciones ambientales / sostenibilidad</b>: reutilizar modelos pre-entrenados en vez de entrenar desde cero, elegir el <b>modelo más pequeño</b> que cumpla, hardware eficiente (AWS Inferentia / Trainium), evitar reentrenos innecesarios.</li></ul>"+
"<h3>Riesgos legales y de negocio de la IA generativa</h3><ul>"+
"<li><b>Infracción de propiedad intelectual</b> (salidas parecidas a obras protegidas; datos de entrenamiento sin licencia).</li>"+
"<li><b>Salidas sesgadas</b> → discriminación y sanciones.</li>"+
"<li><b>Alucinaciones</b> → afirmaciones falsas, publicidad engañosa, consejos erróneos.</li>"+
"<li><b>Pérdida de confianza del cliente</b> y daño reputacional; <b>riesgo para el usuario final</b>.</li>"+
"<li>Otros desafíos: toxicidad, plagio/trampa, no determinismo, privacidad, violaciones regulatorias.</li></ul>"+
"<div class=\"tip\">Mitigación de alucinaciones según el material: educar a los usuarios, verificar con fuentes independientes, marcar el contenido como 'no verificado'; técnicamente: RAG + contextual grounding check.</div>"+
"<h3>Características de un buen dataset</h3><ul>"+
"<li><b>Inclusivo y diverso</b>: representa a todos los grupos que usarán el modelo.</li>"+
"<li><b>Balanceado</b>: sin clases o grupos sub-representados (si los hay: recolectar más o <b>data augmentation</b>, p. ej., con SageMaker Data Wrangler).</li>"+
"<li><b>Fuentes curadas</b>: confiables, con licencias y procedencia documentada (data lineage).</li>"+
"<li>Etiquetas de calidad y consistentes.</li></ul>"+
"<h3>Tipos de sesgo</h3>"+
"<table><tr><th>Tipo</th><th>Ejemplo</th></tr>"+
"<tr><td><b>Sampling bias</b></td><td>Datos que no representan a la población (fotos casi solo de un grupo).</td></tr>"+
"<tr><td><b>Measurement bias</b></td><td>Instrumentos o mediciones defectuosas o sesgadas.</td></tr>"+
"<tr><td><b>Observer bias</b></td><td>Quien recolecta/etiqueta interpreta con prejuicios.</td></tr>"+
"<tr><td><b>Confirmation bias</b></td><td>Favorecer información que confirma creencias previas (más humano).</td></tr></table>"+
"<h3>Bias vs variance y efecto en grupos demográficos</h3><ul>"+
"<li><b>Bias alto → underfitting</b>: modelo demasiado simple, inexacto en train y test, para todos.</li>"+
"<li><b>Varianza alta → overfitting</b>: memoriza el entrenamiento; falla con datos nuevos, especialmente en grupos con pocos ejemplos.</li>"+
"<li>Ambos producen <b>inexactitud</b> que puede perjudicar desproporcionadamente a ciertos grupos.</li></ul>"+
"<h3>Detectar y monitorear sesgo, confiabilidad y veracidad</h3><ul>"+
"<li><b>Análisis de calidad de etiquetas</b>, <b>auditorías humanas</b>, <b>análisis por subgrupos</b> (comparar métricas por grupo).</li>"+
"<li>Herramientas: SageMaker Clarify (sesgo), Model Monitor (bias drift), A2I (revisión humana), Bedrock Model Evaluation (toxicity, robustness).</li></ul>"+
"<div class=\"trap\">Underfitting NO es 'bias bajo': ambos problemas son 'alto algo' (underfit = bias alto, overfit = varianza alta). Y 'bias' estadístico (del modelo) no es lo mismo que sesgo social, aunque el examen puede mezclar los términos: lee el contexto.</div>" },

{ id:"d4-tools", d:4, title:"Herramientas AWS de IA responsable",
  html:
"<h3>Amazon Bedrock Guardrails</h3>"+
"<p>Controla la interacción usuario ↔ FM; se aplica a <b>prompts y respuestas</b>. Puedes crear varios guardrails y versiones. Con la API <b>ApplyGuardrail</b> se usa incluso con modelos fuera de Bedrock (SageMaker, otros).</p>"+
"<table><tr><th>Política</th><th>Úsala cuando...</th></tr>"+
"<tr><td><b>Content filters</b></td><td>Bloquear toxicidad: Hate, Insults, Sexual, Violence, Misconduct (texto e imagen), con fuerza configurable.</td></tr>"+
"<tr><td><b>Prompt attack</b> (categoría de content filters)</td><td>Detectar jailbreaks, inyección de prompts y fuga de prompts en la entrada.</td></tr>"+
"<tr><td><b>Denied topics</b></td><td>Evitar un tema de negocio definido en lenguaje natural (p. ej., asesoría de inversión, consejos médicos).</td></tr>"+
"<tr><td><b>Word filters</b></td><td>Bloquear palabras exactas: groserías (lista administrada) o propias (competidores).</td></tr>"+
"<tr><td><b>Sensitive information filters</b></td><td>PII estándar o regex propios; acción <b>Block</b> o <b>Mask</b>.</td></tr>"+
"<tr><td><b>Contextual grounding check</b></td><td>Alucinaciones en RAG: puntajes de <b>grounding</b> y <b>relevance</b>.</td></tr>"+
"<tr><td><b>Automated Reasoning checks</b></td><td>Validación lógica/formal de la respuesta contra reglas que defines; explicable y auditable.</td></tr></table>"+
"<div class=\"tip\">Palabra clave del enunciado → filtro: 'tema prohibido' = denied topics; 'odio/insultos' = content filters; 'nombre de competidor' = word filters; 'enmascarar PII' = sensitive information; 'no respaldado por los documentos' = contextual grounding; 'reglas/verificable matemáticamente' = automated reasoning; 'ignore previous instructions' = prompt attack.</div>"+
"<h3>SageMaker AI y otras herramientas</h3>"+
"<table><tr><th>Herramienta</th><th>Para qué</th></tr>"+
"<tr><td><b>SageMaker Clarify</b></td><td>Sesgo <b>pre-entrenamiento</b> (datos: p. ej., Class Imbalance) y <b>post-entrenamiento</b> (predicciones); <b>explicabilidad</b> con SHAP y PDP; evaluación de FMs (accuracy, robustness, toxicity).</td></tr>"+
"<tr><td><b>SageMaker Data Wrangler</b></td><td>Preparar datos y corregir desbalance (augmentation/balanceo).</td></tr>"+
"<tr><td><b>SageMaker Model Monitor</b></td><td>Producción: data quality, model quality, <b>bias drift</b>, <b>feature attribution drift</b>; alertas.</td></tr>"+
"<tr><td><b>Amazon A2I (Augmented AI)</b></td><td>Revisión <b>humana</b> de predicciones de baja confianza (Textract, Rekognition o modelo propio). Revisores: tus empleados, proveedores o Mechanical Turk.</td></tr>"+
"<tr><td><b>SageMaker Ground Truth</b> / Ground Truth Plus</td><td>Etiquetado de datos y feedback humano, incluido <b>RLHF</b>.</td></tr>"+
"<tr><td><b>Amazon Bedrock Model Evaluation</b></td><td>Comparar FMs: automática (accuracy, robustness, toxicity), humana (con tu propio work team) y LLM-as-a-judge (calidad + métricas de IA responsable: harmfulness, stereotyping, refusal); también evaluación de RAG.</td></tr>"+
"<tr><td><b>Gobernanza SageMaker</b></td><td>Model Cards, Model Dashboard, Role Manager, Model Registry.</td></tr></table>"+
"<div class=\"trap\">Clarify = ANTES/DURANTE el desarrollo (y alimenta a Model Monitor); Model Monitor = EN PRODUCCIÓN. A2I = revisión humana de inferencias; Ground Truth = etiquetado para entrenar. Guardrails no detecta sesgo en datasets tabulares; Clarify no filtra contenido en tiempo real.</div>" },

{ id:"d4-transparency", d:4, title:"Transparencia y explicabilidad",
  html:
"<h3>Transparente/explicable vs. caja negra</h3>"+
"<table><tr><th></th><th>Transparente (interpretable)</th><th>Caja negra (black box)</th></tr>"+
"<tr><td>Ejemplos</td><td>Regresión lineal/logística, árbol de decisión</td><td>Ensambles grandes, redes neuronales profundas, LLMs</td></tr>"+
"<tr><td>Se entiende</td><td>Cómo y por qué decide (reglas, coeficientes)</td><td>Solo con explicaciones post-hoc (SHAP, PDP)</td></tr>"+
"<tr><td>Rendimiento típico</td><td>Menor en problemas complejos</td><td>Mayor</td></tr></table>"+
"<ul><li><b>Interpretability</b>: grado en que un humano entiende la causa de una decisión ('por qué y cómo').</li>"+
"<li><b>Explainability</b>: explicar el comportamiento mirando entradas y salidas, sin entender todo el interior. A veces basta.</li></ul>"+
"<h3>Herramientas para identificar modelos transparentes</h3><ul>"+
"<li><b>SageMaker Model Cards</b>: documentan tus modelos (uso previsto, riesgo, entrenamiento, métricas; en GenAI también fuentes de datos, licencias y sesgos conocidos). Apoyan auditorías.</li>"+
"<li><b>AWS AI Service Cards</b>: AWS documenta sus servicios (usos previstos, limitaciones, diseño responsable).</li>"+
"<li><b>Amazon Bedrock Model Evaluations</b>: métricas comparables y documentables entre modelos (automáticas, humanas con tu work team, LLM-as-a-judge con harmfulness/stereotyping/refusal).</li>"+
"<li><b>Modelos open source, datos y licencias</b>: pesos y documentación abiertos permiten auditar; revisar la licencia (uso comercial, modificación).</li>"+
"<li>Señal de transparencia en GenAI: Amazon Titan Image Generator y Amazon Nova Canvas añaden una <b>marca de agua invisible</b> a las imágenes generadas (con detección de marca de agua); Nova Canvas además incluye <b>credenciales de contenido C2PA</b> (procedencia).</li></ul>"+
"<h3>Tradeoffs</h3><ul>"+
"<li><b>Interpretabilidad vs. rendimiento</b>: más simple = más explicable pero menos preciso; mídelos y decide según el riesgo (crédito/salud regulado → priorizar interpretabilidad).</li>"+
"<li><b>Seguridad vs. transparencia</b>: publicar todos los detalles (prompts de sistema, umbrales, datos) puede ayudar a atacantes o exponer datos sensibles.</li></ul>"+
"<h3>Human-centered design (HCD) para IA explicable</h3><ul>"+
"<li>Diseñar para <b>decisiones amplificadas</b> (la IA apoya, el humano decide), reducir errores bajo presión.</li>"+
"<li><b>Claridad, simplicidad, usabilidad</b>; <b>reflexividad y accountability</b>.</li>"+
"<li><b>Decisiones sin sesgo</b>: entrenar a quienes deciden para reconocer sesgos.</li>"+
"<li><b>Aprendizaje humano-IA</b>: cognitive apprenticeship, personalización, diseño centrado en el usuario y accesible.</li>"+
"<li><b>Mecanismos de retroalimentación</b> del usuario y <b>transparencia de la decisión de la IA</b> (decir que es IA y por qué decidió).</li></ul>"+
"<div class=\"tip\">Si el enunciado dice 'el regulador exige explicar cada decisión' → modelo interpretable (árbol/lineal) o Clarify (SHAP) si ya usan caja negra. 'Documentar el modelo para auditoría' → SageMaker Model Cards.</div>"+
"<div class=\"trap\">AI Service Cards ≠ Model Cards: las primeras son de AWS para sus servicios; las segundas las creas tú. Y AWS Artifact entrega reportes de cumplimiento de AWS, no documentación de tu modelo.</div>" }
]);
