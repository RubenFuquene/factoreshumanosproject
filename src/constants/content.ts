export type Concept = {
	slug: string;
	title: string;

	shortDescription: string;

	detailTitle: string;
	detailDescription: string;

	longDescription: string;

	gameExample: string;

	importance: string;

	keyPoints: string[];

	references?: string[];
};

export const concepts: Concept[] = [
	{
		slug: 'ley-de-fitts',

		title: 'Ley de Fitts',

		shortDescription:
			'El tiempo para alcanzar un objetivo depende de su tamano y distancia.',

		detailTitle: 'Ley de Fitts',

		detailDescription:
			'Describe la relacion entre tiempo de movimiento, distancia al objetivo y su tamano dentro de interfaces interactivas.',

		longDescription:
			'La Ley de Fitts establece que el tiempo requerido para alcanzar un objetivo aumenta cuando este es pequeno o se encuentra lejos. En interfaces digitales se utiliza para disenar botones, menus y controles faciles de seleccionar.',

		gameExample:
			'En videojuegos FPS, botones pequenos o HUD saturados incrementan errores de seleccion. Interfaces como inventarios radiales o botones grandes reducen el tiempo de accion.',

		importance:
			'Permite construir interfaces mas eficientes, reducir errores y mejorar velocidad de interaccion.',

		keyPoints: [
			'Relacion entre distancia y tamano',
			'Predice tiempo de movimiento',
			'Reduce errores de seleccion',
			'Muy utilizada en UX y videojuegos'
		],

		references: [
			'Fitts, 1954',
			'Interaction Design Foundation'
		]
	},

	{
		slug: 'ley-de-hick',

		title: 'Ley de Hick',

		shortDescription:
			'Explica como aumenta el tiempo de decision cuando existen demasiadas opciones.',

		detailTitle: 'Ley de Hick',

		detailDescription:
			'Explica como aumenta el tiempo de decision cuando crece el numero de opciones disponibles para una persona.',

		longDescription:
			'La Ley de Hick plantea que el tiempo requerido para tomar decisiones aumenta logaritmicamente conforme aparecen mas alternativas. Interfaces sobrecargadas generan mayor carga cognitiva.',

		gameExample:
			'Menus de configuracion con demasiadas opciones o ruedas de seleccion extensas producen mayor tiempo de respuesta y frustracion.',

		importance:
			'Ayuda a simplificar interfaces y reducir sobrecarga cognitiva.',

		keyPoints: [
			'Mas opciones = mayor tiempo de decision',
			'Relacion con carga cognitiva',
			'Promueve simplificacion',
			'Importante en menus y navegacion'
		],

		references: [
			'Hick, 1952',
			'Human Computer Interaction literature'
		]
	},

	{
		slug: 'reglas-de-murch',

		title: 'Reglas de Murch',

		shortDescription:
			'Principios para minimizar errores y mejorar la interaccion humano-maquina.',

		detailTitle: 'Reglas de Murch',

		detailDescription:
			'Conjunto de principios para reducir errores y mejorar la claridad en la interaccion humano-maquina.',

		longDescription:
			'Las reglas propuestas por Gerald Murch buscan construir sistemas faciles de aprender, tolerantes al error y consistentes. Son utilizadas para evaluar interfaces complejas.',

		gameExample:
			'Sistemas de inventario, HUD y tutoriales se benefician cuando existe consistencia visual y retroalimentacion clara.',

		importance:
			'Reduce errores humanos y mejora aprendizaje del sistema.',

		keyPoints: [
			'Consistencia',
			'Retroalimentacion inmediata',
			'Tolerancia al error',
			'Simplificacion cognitiva'
		],

		references: [
			'Gerald Murch',
			'Human Factors literature'
		]
	},

	{
		slug: 'teoria-del-color',

		title: 'Teoria del color',

		shortDescription:
			'Base para crear jerarquia visual, contraste y legibilidad.',

		detailTitle: 'Teoria del color',

		detailDescription:
			'Base para crear jerarquia visual, contraste y legibilidad en interfaces de juegos y herramientas.',

		longDescription:
			'La teoria del color estudia como las combinaciones cromaticas afectan percepcion, emociones y comprension visual. Es fundamental para accesibilidad y diseno de interfaces.',

		gameExample:
			'Indicadores rojos para dano, verdes para salud y contrastes fuertes en HUD ayudan a transmitir informacion rapidamente.',

		importance:
			'Permite mejorar legibilidad, accesibilidad y reconocimiento visual.',

		keyPoints: [
			'Jerarquia visual',
			'Contraste',
			'Legibilidad',
			'Accesibilidad'
		],

		references: [
			'Color Theory fundamentals',
			'WCAG contrast guidelines'
		]
	}
];