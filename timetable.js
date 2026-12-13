// ПЖП (Тмс) 102: недели 9–12 уточнены пользователем 25.10.2026.
// ЛД 101: изображение расписания, недели 1–16; пн кроме 7-й, ср кроме 10-й.
const DATA=window.bgauTimetablePayload;
const LOCALES={ru:'ru-RU',en:'en-US',es:'es-ES',fr:'fr-FR',pt:'pt-PT'};
const LANGUAGES={ru:'Русский',en:'English',es:'Español',fr:'Français',pt:'Português'};
const I18N={
ru:{app:'Расписание БашГАУ',tagline:'УЧЁБНЫЙ ПЛАН',group:'Моя группа',chooseGroup:'Выбрать группу',change:'Изменить',week:'Неделя {n}',odd:'нечётная',even:'чётная',all:'Все',first:'1 подгруппа',second:'2 подгруппа',pair:'Пара №{n}',lecture:'Лекция',practice:'Практика',room:'Аудитория',teacher:'Преподаватель',weeks:'Недели',noTeacher:'Не указан',now:'Идёт сейчас',next:'Следующая пара',inMinutes:'Через {n} мин',leftMinutes:'Осталось {n} мин',finished:'Пары закончились',noToday:'Сегодня пар нет',dayOff:'Выходной',today:'Сегодня',menu:'Меню',search:'Поиск',searchPlaceholder:'Предмет, преподаватель или аудитория',noLessons:'Пар нет',noLessonsHint:'Выберите другой день, неделю или подгруппу.',lessonsCount:'Пар: {n}',weekOverview:'Вся неделя',share:'Поделиться',copy:'Скопировать',copied:'Скопировано',closed:'Закрыть',course:'{n} курс',fullTime:'Очная',blended:'Очно-заочная',partTime:'Заочная',college:'Колледж',searchGroup:'Найти группу (например, Г 101)',searchAll:'Результаты по всем курсам',noGroups:'Группы не найдены',language:'Язык сайта',changeLanguage:'Изменить язык',theme:'Цветовая тема',themes:'Темы',pinGroup:'Закрепить группу',unpinGroup:'Открепить группу',pinSubgroup:'Закрепить подгруппу',unpinSubgroup:'Открепить подгруппу',notes:'Заметки и ДЗ',notesEmpty:'Заметок пока нет.',note:'Заметка / ДЗ',notePlaceholder:'Запишите домашнее задание…',saved:'Сохранено',deleted:'Удалено',delete:'Удалить',teachers:'Преподаватели',teachersHint:'Нажмите, чтобы скопировать имя преподавателя.',titlePage:'Конструктор титульника',subject:'Предмет',workType:'Тип работы',workNumber:'Номер или тема',fullName:'Ваше ФИО',titleHint:'Титульный лист для БашГАУ остаётся на русском языке по официальному образцу.',copyTitle:'Скопировать титульник',laboratory:'Лабораторная работа',assignment:'Практическая работа',essay:'Реферат',graphic:'Расчётно-графическая работа',bells:'Пары и перемены',break:'Перемена',download:'Скачать офлайн HTML',downloaded:'Файл сохранён',sourceConflict:'В исходной таблице две записи на это время. Уточните расписание.',officialNames:'Названия дисциплин и преподавателей сохранены как в официальных таблицах.',offline:'Работает без интернета',noSearch:'Совпадений нет',chooseWeek:'Выберите неделю',returnCurrent:'Текущая неделя',lockOn:'Закреплено',lockOff:'Не закреплено',weekShort:'нед.',sgShort:'подгр.',from:'с',to:'до',shortDays:['ПН','ВТ','СР','ЧТ','ПТ','СБ'],longDays:['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота']},
en:{app:'BashGAU Timetable',tagline:'YOUR SCHEDULE',group:'My group',chooseGroup:'Choose a group',change:'Change',week:'Week {n}',odd:'odd week',even:'even week',all:'All',first:'Subgroup 1',second:'Subgroup 2',pair:'Class {n}',lecture:'Lecture',practice:'Practical class',room:'Room',teacher:'Instructor',weeks:'Weeks',noTeacher:'Not assigned',now:'In progress',next:'Next class',inMinutes:'In {n} min',leftMinutes:'{n} min left',finished:'Classes are over',noToday:'No classes today',dayOff:'Day off',today:'Today',menu:'Menu',search:'Search',searchPlaceholder:'Subject, instructor or room',noLessons:'No classes',noLessonsHint:'Try another day, week or subgroup.',lessonsCount:'Classes: {n}',weekOverview:'Full week',share:'Share',copy:'Copy',copied:'Copied',closed:'Close',course:'Year {n}',fullTime:'Full-time',blended:'Part-time (evening)',partTime:'Distance learning',college:'College',searchGroup:'Find a group (e.g. Г 101)',searchAll:'Results across all years',noGroups:'No groups found',language:'Site language',changeLanguage:'Change language',theme:'Color theme',themes:'Themes',pinGroup:'Pin this group',unpinGroup:'Unpin group',pinSubgroup:'Pin subgroup',unpinSubgroup:'Unpin subgroup',notes:'Notes and homework',notesEmpty:'No notes yet.',note:'Note / homework',notePlaceholder:'Write your homework…',saved:'Saved',deleted:'Deleted',delete:'Delete',teachers:'Instructors',teachersHint:'Tap a name to copy it.',titlePage:'Title page builder',subject:'Subject',workType:'Type of work',workNumber:'Number or topic',fullName:'Your full name',titleHint:'The university title page remains in Russian, as required by the official template.',copyTitle:'Copy title page',laboratory:'Laboratory work',assignment:'Practical work',essay:'Essay',graphic:'Calculation and graphics project',bells:'Class times and breaks',break:'Break',download:'Download offline HTML',downloaded:'File downloaded',sourceConflict:'The source spreadsheet lists two classes at this time. Please confirm the timetable.',officialNames:'Course and instructor names are shown as written in the official spreadsheets.',offline:'Works offline',noSearch:'No matches',chooseWeek:'Choose a week',returnCurrent:'Current week',lockOn:'Pinned',lockOff:'Not pinned',weekShort:'wk',sgShort:'subgroup',from:'from',to:'to',shortDays:['MON','TUE','WED','THU','FRI','SAT'],longDays:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']},
es:{app:'Horario de BashGAU',tagline:'TU HORARIO',group:'Mi grupo',chooseGroup:'Elegir grupo',change:'Cambiar',week:'Semana {n}',odd:'semana impar',even:'semana par',all:'Todos',first:'Subgrupo 1',second:'Subgrupo 2',pair:'Clase {n}',lecture:'Clase teórica',practice:'Clase práctica',room:'Aula',teacher:'Docente',weeks:'Semanas',noTeacher:'Sin asignar',now:'En curso',next:'Próxima clase',inMinutes:'En {n} min',leftMinutes:'Quedan {n} min',finished:'Terminaron las clases',noToday:'Hoy no hay clases',dayOff:'Día libre',today:'Hoy',menu:'Menú',search:'Buscar',searchPlaceholder:'Asignatura, docente o aula',noLessons:'No hay clases',noLessonsHint:'Prueba otro día, semana o subgrupo.',lessonsCount:'Clases: {n}',weekOverview:'Semana completa',share:'Compartir',copy:'Copiar',copied:'Copiado',closed:'Cerrar',course:'{n}.º curso',fullTime:'Presencial',blended:'Semipresencial',partTime:'A distancia',college:'Colegio',searchGroup:'Buscar grupo (p. ej., Г 101)',searchAll:'Resultados de todos los cursos',noGroups:'No se encontraron grupos',language:'Idioma del sitio',changeLanguage:'Cambiar idioma',theme:'Tema de color',themes:'Temas',pinGroup:'Fijar este grupo',unpinGroup:'Dejar de fijar',pinSubgroup:'Fijar subgrupo',unpinSubgroup:'Dejar de fijar subgrupo',notes:'Notas y tareas',notesEmpty:'Todavía no hay notas.',note:'Nota / tarea',notePlaceholder:'Escribe la tarea…',saved:'Guardado',deleted:'Eliminado',delete:'Eliminar',teachers:'Docentes',teachersHint:'Toca un nombre para copiarlo.',titlePage:'Creador de portada',subject:'Asignatura',workType:'Tipo de trabajo',workNumber:'Número o tema',fullName:'Nombre completo',titleHint:'La portada universitaria permanece en ruso según el modelo oficial.',copyTitle:'Copiar portada',laboratory:'Práctica de laboratorio',assignment:'Trabajo práctico',essay:'Ensayo',graphic:'Proyecto de cálculo y dibujo',bells:'Horarios y descansos',break:'Descanso',download:'Descargar HTML sin conexión',downloaded:'Archivo descargado',sourceConflict:'La tabla original muestra dos clases a esta hora. Confirma el horario.',officialNames:'Los nombres de asignaturas y docentes se muestran tal como aparecen en las tablas oficiales.',offline:'Funciona sin conexión',noSearch:'Sin resultados',chooseWeek:'Elegir semana',returnCurrent:'Semana actual',lockOn:'Fijado',lockOff:'Sin fijar',weekShort:'sem.',sgShort:'subgrupo',from:'de',to:'a',shortDays:['LUN','MAR','MIÉ','JUE','VIE','SÁB'],longDays:['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']},
fr:{app:'Emploi du temps BashGAU',tagline:'VOTRE PLANNING',group:'Mon groupe',chooseGroup:'Choisir un groupe',change:'Changer',week:'Semaine {n}',odd:'semaine impaire',even:'semaine paire',all:'Tous',first:'Sous-groupe 1',second:'Sous-groupe 2',pair:'Cours {n}',lecture:'Cours magistral',practice:'Travaux pratiques',room:'Salle',teacher:'Enseignant',weeks:'Semaines',noTeacher:'Non attribué',now:'En cours',next:'Prochain cours',inMinutes:'Dans {n} min',leftMinutes:'Encore {n} min',finished:'Les cours sont terminés',noToday:'Aucun cours aujourd’hui',dayOff:'Jour de repos',today:'Aujourd’hui',menu:'Menu',search:'Rechercher',searchPlaceholder:'Matière, enseignant ou salle',noLessons:'Aucun cours',noLessonsHint:'Essayez un autre jour, une autre semaine ou un autre sous-groupe.',lessonsCount:'Cours : {n}',weekOverview:'Semaine complète',share:'Partager',copy:'Copier',copied:'Copié',closed:'Fermer',course:'{n}e année',fullTime:'Temps plein',blended:'Formation hybride',partTime:'À distance',college:'Collège',searchGroup:'Chercher un groupe (ex. Г 101)',searchAll:'Résultats de toutes les années',noGroups:'Aucun groupe trouvé',language:'Langue du site',changeLanguage:'Changer de langue',theme:'Thème de couleur',themes:'Thèmes',pinGroup:'Épingler ce groupe',unpinGroup:'Désépingler le groupe',pinSubgroup:'Épingler le sous-groupe',unpinSubgroup:'Désépingler le sous-groupe',notes:'Notes et devoirs',notesEmpty:'Aucune note pour le moment.',note:'Note / devoir',notePlaceholder:'Notez votre devoir…',saved:'Enregistré',deleted:'Supprimé',delete:'Supprimer',teachers:'Enseignants',teachersHint:'Touchez un nom pour le copier.',titlePage:'Créateur de page de garde',subject:'Matière',workType:'Type de travail',workNumber:'Numéro ou sujet',fullName:'Nom complet',titleHint:'La page de garde reste en russe, conformément au modèle officiel.',copyTitle:'Copier la page de garde',laboratory:'Travaux de laboratoire',assignment:'Travaux pratiques',essay:'Dissertation',graphic:'Projet de calcul et dessin',bells:'Horaires et pauses',break:'Pause',download:'Télécharger le HTML hors ligne',downloaded:'Fichier téléchargé',sourceConflict:'Le tableau d’origine indique deux cours à cet horaire. Vérifiez l’emploi du temps.',officialNames:'Les noms des matières et des enseignants restent ceux des tableaux officiels.',offline:'Fonctionne hors ligne',noSearch:'Aucun résultat',chooseWeek:'Choisir une semaine',returnCurrent:'Semaine actuelle',lockOn:'Épinglé',lockOff:'Non épinglé',weekShort:'sem.',sgShort:'sous-groupe',from:'de',to:'à',shortDays:['LUN','MAR','MER','JEU','VEN','SAM'],longDays:['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi']},
pt:{app:'Horário da BashGAU',tagline:'O TEU HORÁRIO',group:'O meu grupo',chooseGroup:'Escolher grupo',change:'Alterar',week:'Semana {n}',odd:'semana ímpar',even:'semana par',all:'Todos',first:'Subgrupo 1',second:'Subgrupo 2',pair:'Aula {n}',lecture:'Aula teórica',practice:'Aula prática',room:'Sala',teacher:'Docente',weeks:'Semanas',noTeacher:'Não atribuído',now:'A decorrer',next:'Próxima aula',inMinutes:'Daqui a {n} min',leftMinutes:'Faltam {n} min',finished:'As aulas terminaram',noToday:'Hoje não há aulas',dayOff:'Dia livre',today:'Hoje',menu:'Menu',search:'Pesquisar',searchPlaceholder:'Disciplina, docente ou sala',noLessons:'Sem aulas',noLessonsHint:'Escolhe outro dia, semana ou subgrupo.',lessonsCount:'Aulas: {n}',weekOverview:'Semana completa',share:'Partilhar',copy:'Copiar',copied:'Copiado',closed:'Fechar',course:'{n}.º ano',fullTime:'Presencial',blended:'Semipresencial',partTime:'À distância',college:'Colégio',searchGroup:'Procurar grupo (ex.: Г 101)',searchAll:'Resultados de todos os anos',noGroups:'Nenhum grupo encontrado',language:'Idioma do site',changeLanguage:'Alterar idioma',theme:'Tema de cores',themes:'Temas',pinGroup:'Fixar este grupo',unpinGroup:'Desafixar grupo',pinSubgroup:'Fixar subgrupo',unpinSubgroup:'Desafixar subgrupo',notes:'Notas e trabalhos',notesEmpty:'Ainda não há notas.',note:'Nota / trabalho',notePlaceholder:'Escreve o trabalho…',saved:'Guardado',deleted:'Eliminado',delete:'Eliminar',teachers:'Docentes',teachersHint:'Toca num nome para o copiar.',titlePage:'Criador de folha de rosto',subject:'Disciplina',workType:'Tipo de trabalho',workNumber:'Número ou tema',fullName:'Nome completo',titleHint:'A folha de rosto da universidade mantém-se em russo, conforme o modelo oficial.',copyTitle:'Copiar folha de rosto',laboratory:'Trabalho de laboratório',assignment:'Trabalho prático',essay:'Ensaio',graphic:'Projeto de cálculo e desenho',bells:'Horários e intervalos',break:'Intervalo',download:'Transferir HTML offline',downloaded:'Ficheiro transferido',sourceConflict:'A tabela original apresenta duas aulas a esta hora. Confirma o horário.',officialNames:'Os nomes das disciplinas e dos docentes aparecem como nas tabelas oficiais.',offline:'Funciona sem internet',noSearch:'Sem resultados',chooseWeek:'Escolher semana',returnCurrent:'Semana atual',lockOn:'Fixado',lockOff:'Não fixado',weekShort:'sem.',sgShort:'subgrupo',from:'de',to:'até',shortDays:['SEG','TER','QUA','QUI','SEX','SÁB'],longDays:['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado']}
};
Object.assign(I18N.ru,{ufaTime:'Время Уфы',untilEnd:'До конца {time}',untilStart:'До начала {time}',dayClasses:'Пар: {n}',officialNames:'Перевод предметов и имён доступен на выбранном языке.'});
Object.assign(I18N.en,{ufaTime:'Ufa time',untilEnd:'Ends in {time}',untilStart:'Starts in {time}',dayClasses:'Classes: {n}',officialNames:'Subjects and instructor names are shown in your language.'});
Object.assign(I18N.es,{ufaTime:'Hora de Ufá',untilEnd:'Termina en {time}',untilStart:'Empieza en {time}',dayClasses:'Clases: {n}',officialNames:'Las asignaturas y los docentes se muestran en tu idioma.'});
Object.assign(I18N.fr,{ufaTime:'Heure d’Oufa',untilEnd:'Fin dans {time}',untilStart:'Début dans {time}',dayClasses:'Cours : {n}',officialNames:'Les matières et les enseignants s’affichent dans votre langue.'});
Object.assign(I18N.pt,{ufaTime:'Hora de Ufa',untilEnd:'Termina em {time}',untilStart:'Começa em {time}',dayClasses:'Aulas: {n}',officialNames:'As disciplinas e os docentes são apresentados no teu idioma.'});

Object.assign(I18N.ru,{teachersHint:'Все преподаватели из расписания. Нажмите на карточку, чтобы скопировать имя.',teacherSearchPlaceholder:'Поиск по имени, предмету или группе',teacherCount:'Преподавателей: {n}',noTeachers:'Преподаватели не найдены.'});
Object.assign(I18N.en,{teachersHint:'All instructors in the timetable. Tap a card to copy the name.',teacherSearchPlaceholder:'Search by name, subject or group',teacherCount:'Instructors: {n}',noTeachers:'No instructors found.'});
Object.assign(I18N.es,{teachersHint:'Todos los docentes del horario. Toca una tarjeta para copiar el nombre.',teacherSearchPlaceholder:'Buscar por nombre, asignatura o grupo',teacherCount:'Docentes: {n}',noTeachers:'No se encontraron docentes.'});
Object.assign(I18N.fr,{teachersHint:'Tous les enseignants du planning. Touchez une fiche pour copier le nom.',teacherSearchPlaceholder:'Chercher par nom, matière ou groupe',teacherCount:'Enseignants : {n}',noTeachers:'Aucun enseignant trouvé.'});
Object.assign(I18N.pt,{teachersHint:'Todos os docentes do horário. Toca num cartão para copiar o nome.',teacherSearchPlaceholder:'Pesquisar por nome, disciplina ou turma',teacherCount:'Docentes: {n}',noTeachers:'Nenhum docente encontrado.'});

const SUBJECT_TRANSLATIONS={"en":["Foreign Language","Mathematics","Physics","History of Russia","Life Safety","Foundations of Russian Statehood","Tutor Hour (Social Adaptation)","Introduction to Professional Practice","Engineering and Computer Graphics","Engineering and Computer Graphics","Systems Analysis","Chemistry","Physical Education and Sport","Elective Physical Education and Sport","Consultation Hour","Law","Fundamentals of Information Technology","Ecology","Inorganic Chemistry","Fundamentals of Information Technology","Equipment and Facilities for Plant Raw Material Processing","Research Methods in Food Science","Food Quality Identification and Fraud Detection","Social Management and Group Work Techniques","Psychology of Personal Growth","Food Quality Identification and Fraud Detection","Business Communication","Scientific Foundations of Personalized and Special-Purpose Foods","Scientific Foundations of Personalized and Special-Purpose Foods","Equipment and Facilities for Meat Processing Plants","Physicochemical Processes in Meat Processing","General Meat Products Technology","General Meat Products Technology","Design Methods for Products with Specified Properties and Composition","Design Methods for Products with Specified Properties and Composition","Core Dairy Product Technologies","Food Service Equipment","Design Methods for Foods with Specified Properties and Composition","Philosophy","Processes and Equipment Using Digital Technologies","Food Production Processes and Equipment","Service-Learning Community Project","Analytical Chemistry","Physical and Colloid Chemistry","Social Adaptation and Communication in Study and Work","Food Microbiology","Business Foreign Language","Physicochemical and Biochemical Foundations of Meat Production","Modeling and Optimization of Plant Raw Material Processing","Scientific Foundations and Technology of Beverages","Processing of Grain-Based Products","Production of Bakery, Pasta and Confectionery Products","Bioconversion of Plant Raw Materials","Innovative Fruit and Vegetable Storage and Processing","Advanced Food Production","Technology of Specialized Dairy Products","Functional Food Technology","Microbiological and Technological Foundations of Butter and Cheese Making","Technology of Fermented and Traditional Dairy Products","Biotechnology of Functional Food Production","Efficient Use of Meat Industry Resources","Applied Biotechnology in Meat Production","Scientific Foundations of Food Security","Functional Meat Product Technology","Production Control Systems in the Meat Industry","Quality Management in Food Service","Scientific Foundations and Technology of Functional Foods","Microbiological Criteria for Food Quality and Safety","Methods for Assessing Functional and Technological Food Properties","Scientific Foundations of Beverage Technology","Technology of Combined and Specialized Foods","History","Computer Science","Tutor Hour","Project Work","Russian Language","Literature","Biology","Physical Education","Sociology and Political Science","Basic Military Training","Primary Livestock Processing Technology","Food Quality Management","General Dairy Technology","Food Production Equipment and Robotics","Student Research","Electrical Engineering and Electronics","Food Production Equipment and Robotics","Plant Processing Equipment and Automation","Wine, Beer and Soft Drink Technology","Bakery Product Technology","Food Service Equipment and Digital Technologies","Food Service Production and Operations","Food Service Product Technology","Scientific Foundations of Food Production","Fundamentals of Food Biotechnology","Reinforced Concrete, Masonry and Steel Structures","Engineering Surveys in Construction","Construction Machinery and Equipment","Engineering Infrastructure of Rural Settlements","Engineering Surveys in Construction","Production Management and Entrepreneurship","Building Inspection, Testing and Renovation","Building Inspection, Testing and Renovation","Forecasting and Planning Land and Property Use","Development of Land Management and Cadastre","Monitoring of Reclaimed Land","Urban Environment Monitoring","State Cadastral Valuation","Technical Inventory of Real Estate","Fundamentals of Real Estate Cadastre and Building Inventory","Geographic Information Systems for Cadastre","Natural Resource Cadastres","Land Resource Management","Fundamentals of Real Estate Cadastre and Building Inventory","Advanced Geodesy","Landscape Studies","Process Management","Soil Mechanics, Bases and Foundations","Integrated Use and Protection of Water Resources","Environmental Protection Structures","Integrated Use and Protection of Water Resources","Water Management Systems","Advanced Mathematics Topics","Technological Leadership: Management Workshop","Modern Engineering Geological Survey Methods and Soil Properties","Modern Engineering Geological Survey Methods and Soil Properties","Digital and AI Methods in Construction Design and Research","Digital and AI Methods in Construction Design and Research","Lean Manufacturing, Productivity and Business Economics","Remote Sensing Methods","Digital Geodetic Support for Land Management and Cadastres","Land Management Design and Research","Current Issues in Environmental Engineering","Mathematical Modeling of Natural Processes","Management of Natural and Engineered Systems","Geological Processes in Environmental Engineering","Fixed-Wing Drone Design, Operation and Flight Control","Physical Education and Sport","Flight Operations Planning and Management","Flight Safety","Fixed-Wing Drone Maintenance and Flight Support","Legal Framework for Professional Practice","Cartography","Fundamentals of Lean Manufacturing","Foreign Language for Professional Practice","Geodesy","Hybrid Drone Design, Operation and Flight Safety","Land Surface and Airspace Monitoring","Advanced Soil Mechanics","Digital Technologies in Construction Surveying","Current Issues in Building Utilities","Advanced Architecture and Construction Topics","Land Geotechnics","Land and Property Management","Spatial Planning and Forecasting","Natural Resource Use","Digital Technologies in Geodesy","Real Estate Cadastre","Environmental Economics","Integrated Geosystem and Watershed Management","Modeling Hydrodynamic Processes","Geographic Information Systems","Building and Structure Architecture","Psychology and Education","Structural Mechanics","Bases and Foundations","Construction Processes","Economic Theory","Land Management","Geodetic Surveying for Cadastre","Information Foundations of Cadastre","Construction Technology","Organization and Processing of Spatial Data","Fundamentals of Earth Science","Natural and Engineered Systems and Environmental Engineering","Environmental Infrastructure","Water Supply and Wastewater Engineering","Elective Physical Education and Sport","Service-Learning Community Project","Construction Materials","Russian Language and Speech Culture","Introduction to Professional Practice","Geology","Digital Geodesy and Drone Fundamentals","Strength of Materials","Cultural Studies","Cultural Studies","Hydraulics","Soil Mechanics","Timber and Plastic Structures","Fundamentals of Scientific Research","Specialized Professional Software","Theoretical Mechanics","Construction Fundamentals and Digital Technologies","Meteorology, Climatology and Hydrology","Ecology","Theoretical Mechanics","Computer Methods for Geospatial Data Analysis","Astronomy","Geographic Information Systems","Specialized Professional Software","Photogrammetry","Specialized Professional Software","Computer Workshop","Meat and Meat Product Technology","Milk and Dairy Product Technology","Chemical and Microbiological Control in the Dairy Industry","Traditional Food Production","Meat and Dairy Plant Design","Integrated Poultry Product Processing","Chemical Control of Potato, Fruit and Vegetable Processing","Professional Software for Applied Problems","Chemical Control in Bakery and Confectionery Production","Beverage Plant Design","Storage and Processing of Potatoes, Fruit and Vegetables","Analytical Control and Accounting in Fermentation Production","Confectionery Technology","Alcohol and Spirits Technology","Alcohol and Spirits Technology","Computer-Aided Beverage Plant Design","Food Service Facility Design","Flour-Based Desserts in Food Service","Restaurant Management","Research Fundamentals Using Digital Technologies","Human Resource Management in Food Service","Beverage Characteristics and Technology","Fundamentals of National Security and Defense","Engineering and Computer Graphics","Foreign Language","Construction Fundamentals","Digital Solutions in Topography","Theoretical Foundations of Geodesy","Geomorphology and Fundamentals of Geology","Geomorphology and Fundamentals of Geology","Engineering Drawing","Foreign Language for Professional Practice","Materials Science","Metrology, Standardization and Certification","Maintenance of Dairy and Ice Cream Production Equipment","Fundamentals of Microbiology, Sanitation and Hygiene","Dairy and Ice Cream Production Processes","Fundamentals of Food Merchandising","Workplace Organization and Technical Equipment","Botany","Optional: Social Adaptation and Communication in Study and Work","Optional: Introduction to Professional Practice"],"es":["Lengua extranjera","Matemáticas","Física","Historia de Rusia","Seguridad de la vida","Fundamentos del Estado ruso","Tutoría (adaptación social)","Introducción a la actividad profesional","Dibujo técnico y gráficos por computadora","Dibujo técnico y gráficos por computadora","Análisis de sistemas","Química","Educación física y deporte","Optativas de educación física y deporte","Horario de consultas","Derecho","Fundamentos de tecnología de la información","Ecología","Química inorgánica","Fundamentos de tecnología de la información","Equipos e instalaciones para el procesamiento de materias primas vegetales","Metodología de la investigación en ciencias de la alimentación","Identificación de calidad y detección de fraude alimentario","Gestión social y técnicas de trabajo en grupo","Psicología del crecimiento personal","Identificación de calidad y detección de fraude alimentario","Comunicación empresarial","Fundamentos científicos de alimentos personalizados y especializados","Fundamentos científicos de alimentos personalizados y especializados","Equipos e instalaciones para plantas de procesamiento de carne","Procesos fisicoquímicos del procesamiento de carne","Tecnología general de productos cárnicos","Tecnología general de productos cárnicos","Métodos de diseño de productos con propiedades y composición específicas","Métodos de diseño de productos con propiedades y composición específicas","Tecnologías básicas de productos lácteos","Equipamiento para servicios de alimentación","Métodos de diseño de alimentos con propiedades y composición específicas","Filosofía","Procesos y equipos con tecnologías digitales","Procesos y equipos de producción alimentaria","Proyecto comunitario de aprendizaje-servicio","Química analítica","Química física y coloidal","Adaptación social y comunicación en los estudios y el trabajo","Microbiología de los alimentos","Lengua extranjera para negocios","Fundamentos fisicoquímicos y bioquímicos de la producción de carne","Modelización y optimización del procesamiento de materias primas vegetales","Fundamentos científicos y tecnología de bebidas","Procesamiento de productos a base de cereales","Producción de panadería, pastas y confitería","Bioconversión de materias primas vegetales","Almacenamiento y procesamiento innovadores de frutas y hortalizas","Producción alimentaria de alta tecnología","Tecnología de productos lácteos especializados","Tecnología de alimentos funcionales","Fundamentos microbiológicos y tecnológicos de la elaboración de mantequilla y queso","Tecnología de productos lácteos fermentados y tradicionales","Biotecnología para producir alimentos funcionales","Uso eficiente de los recursos de la industria cárnica","Biotecnología aplicada a la producción de carne","Fundamentos científicos de la seguridad alimentaria","Tecnología de productos cárnicos funcionales","Sistemas de control de producción en la industria cárnica","Gestión de la calidad en servicios de alimentación","Fundamentos científicos y tecnología de alimentos funcionales","Criterios microbiológicos de calidad e inocuidad alimentaria","Métodos de evaluación de propiedades funcionales y tecnológicas de alimentos","Fundamentos científicos de la tecnología de bebidas","Tecnología de alimentos combinados y especializados","Historia","Informática","Tutoría","Trabajo por proyectos","Lengua rusa","Literatura","Biología","Educación física","Sociología y ciencias políticas","Formación militar básica","Tecnología de procesamiento primario de ganado","Gestión de la calidad alimentaria","Tecnología láctea general","Equipos y robótica para la producción alimentaria","Investigación estudiantil","Ingeniería eléctrica y electrónica","Equipos y robótica para la producción alimentaria","Equipos y automatización para procesamiento vegetal","Tecnología del vino, la cerveza y los refrescos","Tecnología de productos de panadería","Equipamiento de restauración y tecnologías digitales","Producción y servicio en establecimientos de alimentación","Tecnología de productos para restauración","Fundamentos científicos de la producción alimentaria","Fundamentos de biotecnología alimentaria","Estructuras de hormigón armado, mampostería y acero","Estudios de ingeniería para la construcción","Maquinaria y equipos de construcción","Infraestructura de ingeniería de asentamientos rurales","Estudios de ingeniería para la construcción","Organización de la producción y emprendimiento","Inspección, ensayo y rehabilitación de edificios y estructuras","Inspección, ensayo y rehabilitación de edificios y estructuras","Pronóstico y planificación del uso del suelo y de inmuebles","Desarrollo de la ordenación territorial y del catastro","Seguimiento de tierras recuperadas","Seguimiento del entorno urbano","Valoración catastral estatal","Inventario técnico de inmuebles","Fundamentos del catastro inmobiliario e inventario de edificios","Sistemas de información geográfica para el catastro","Catastros de recursos naturales","Gestión de recursos territoriales","Fundamentos del catastro inmobiliario e inventario de edificios","Geodesia superior","Estudios del paisaje","Gestión de procesos","Mecánica de suelos, bases y cimentaciones","Uso integrado y protección de los recursos hídricos","Estructuras de protección ambiental","Uso integrado y protección de los recursos hídricos","Gestión de sistemas hídricos","Temas avanzados de matemáticas","Liderazgo tecnológico: taller de gestión","Métodos modernos de estudios geológicos de ingeniería y propiedades del suelo","Métodos modernos de estudios geológicos de ingeniería y propiedades del suelo","Métodos digitales e IA en diseño e investigación de construcción","Métodos digitales e IA en diseño e investigación de construcción","Producción ajustada, productividad y economía empresarial","Métodos de teledetección","Geodesia digital para la ordenación territorial y los catastros","Diseño e investigación de ordenación territorial","Problemas actuales de ingeniería ambiental","Modelización matemática de procesos naturales","Gestión de sistemas naturales y artificiales","Procesos geológicos en ingeniería ambiental","Diseño, operación y control de vuelo de drones de ala fija","Educación física y deporte","Planificación y organización de operaciones de vuelo","Seguridad de vuelo","Mantenimiento de drones de ala fija y apoyo al vuelo","Marco legal de la actividad profesional","Cartografía","Fundamentos de producción ajustada","Lengua extranjera para el ejercicio profesional","Geodesia","Diseño, operación y seguridad de vuelo de drones híbridos","Monitoreo de la superficie terrestre y del espacio aéreo","Mecánica de suelos avanzada","Tecnologías digitales en topografía de construcción","Problemas actuales de redes de servicios en la construcción","Temas avanzados de arquitectura y construcción","Geotecnia territorial","Gestión del suelo y de bienes inmuebles","Planificación territorial y pronósticos","Uso de recursos naturales","Tecnologías digitales en geodesia","Catastro inmobiliario","Economía ambiental","Gestión integrada de geosistemas y cuencas hidrográficas","Modelización de procesos hidrodinámicos","Sistemas de información geográfica","Arquitectura de edificios y estructuras","Psicología y pedagogía","Mecánica estructural","Bases y cimentaciones","Procesos de construcción","Teoría económica","Ordenación territorial","Trabajos geodésicos para el catastro","Fundamentos informáticos del catastro","Tecnología de la construcción","Organización y procesamiento de datos espaciales","Fundamentos de ciencias de la Tierra","Sistemas naturales y artificiales e ingeniería ambiental","Infraestructura ambiental","Ingeniería de abastecimiento de agua y saneamiento","Optativas de educación física y deporte","Proyecto comunitario de aprendizaje-servicio","Materiales de construcción","Lengua rusa y expresión oral","Introducción a la actividad profesional","Geología","Geodesia digital y fundamentos de drones","Resistencia de materiales","Estudios culturales","Estudios culturales","Hidráulica","Mecánica de suelos","Estructuras de madera y plástico","Fundamentos de investigación científica","Software profesional especializado","Mecánica teórica","Fundamentos de construcción y tecnologías digitales","Meteorología, climatología e hidrología","Ecología","Mecánica teórica","Métodos informáticos de análisis de datos geoespaciales","Astronomía","Sistemas de información geográfica","Software profesional especializado","Fotogrametría","Software profesional especializado","Prácticas de informática","Tecnología de carne y productos cárnicos","Tecnología de leche y productos lácteos","Control químico y microbiológico en la industria láctea","Producción de alimentos tradicionales","Diseño de plantas cárnicas y lácteas","Procesamiento integral de productos avícolas","Control químico del procesamiento de patatas, frutas y hortalizas","Software especializado para problemas profesionales","Control químico en panadería y confitería","Diseño de plantas de bebidas","Almacenamiento y procesamiento de patatas, frutas y hortalizas","Control analítico y contabilidad en la producción por fermentación","Tecnología de confitería","Tecnología del alcohol y de bebidas espirituosas","Tecnología del alcohol y de bebidas espirituosas","Diseño de plantas de bebidas asistido por computadora","Diseño de instalaciones de restauración","Postres a base de harina en restauración","Gestión de restaurantes","Fundamentos de investigación con tecnologías digitales","Gestión de personal en restauración","Características y tecnología de bebidas","Fundamentos de seguridad y defensa nacional","Dibujo técnico y gráficos por computadora","Lengua extranjera","Fundamentos de construcción","Soluciones digitales en topografía","Fundamentos teóricos de geodesia","Geomorfología y fundamentos de geología","Geomorfología y fundamentos de geología","Dibujo técnico","Lengua extranjera para el ejercicio profesional","Ciencia de materiales","Metrología, normalización y certificación","Mantenimiento de equipos de producción de lácteos y helados","Fundamentos de microbiología, saneamiento e higiene","Procesos de producción de lácteos y helados","Fundamentos de comercialización de alimentos","Organización del puesto de trabajo y equipo técnico","Botánica","Optativa: Adaptación social y comunicación en los estudios y el trabajo","Optativa: Introducción a la actividad profesional"],"fr":["Langue étrangère","Mathématiques","Physique","Histoire de la Russie","Sécurité des personnes","Fondements de l'État russe","Tutorat (adaptation sociale)","Introduction à l'activité professionnelle","Graphisme technique et informatique","Graphisme technique et informatique","Analyse des systèmes","Chimie","Éducation physique et sport","Options d'éducation physique et de sport","Heure de consultation","Droit","Fondements des technologies de l'information","Écologie","Chimie inorganique","Fondements des technologies de l'information","Équipements et installations de transformation des matières premières végétales","Méthodologie de la recherche en sciences alimentaires","Identification de la qualité et détection des fraudes alimentaires","Gestion sociale et techniques de travail en groupe","Psychologie du développement personnel","Identification de la qualité et détection des fraudes alimentaires","Communication professionnelle","Bases scientifiques des aliments personnalisés et spécialisés","Bases scientifiques des aliments personnalisés et spécialisés","Équipements et installations des usines de transformation de viande","Procédés physico-chimiques de transformation de la viande","Technologie générale des produits carnés","Technologie générale des produits carnés","Méthodes de conception de produits aux propriétés et à la composition définies","Méthodes de conception de produits aux propriétés et à la composition définies","Technologies de base des produits laitiers","Équipements de restauration","Méthodes de conception d'aliments aux propriétés et à la composition définies","Philosophie","Procédés et équipements utilisant les technologies numériques","Procédés et équipements de production alimentaire","Projet citoyen d'apprentissage par le service","Chimie analytique","Chimie physique et colloïdale","Adaptation sociale et communication dans les études et le travail","Microbiologie alimentaire","Langue étrangère des affaires","Bases physico-chimiques et biochimiques de la production de viande","Modélisation et optimisation de la transformation des matières premières végétales","Bases scientifiques et technologie des boissons","Transformation de produits céréaliers","Production de produits de boulangerie, pâtes et confiserie","Bioconversion des matières premières végétales","Stockage et transformation innovants des fruits et légumes","Production alimentaire de haute technologie","Technologie des produits laitiers spécialisés","Technologie des aliments fonctionnels","Bases microbiologiques et technologiques de la fabrication du beurre et du fromage","Technologie des produits laitiers fermentés et traditionnels","Biotechnologie de la production d'aliments fonctionnels","Utilisation rationnelle des ressources de l'industrie de la viande","Biotechnologie appliquée à la production de viande","Bases scientifiques de la sécurité alimentaire","Technologie des produits carnés fonctionnels","Systèmes de contrôle de production dans l'industrie de la viande","Gestion de la qualité en restauration","Bases scientifiques et technologie des aliments fonctionnels","Critères microbiologiques de qualité et de sécurité des aliments","Méthodes d'évaluation des propriétés fonctionnelles et technologiques des aliments","Bases scientifiques de la technologie des boissons","Technologie des aliments combinés et spécialisés","Histoire","Informatique","Tutorat","Travail de projet","Langue russe","Littérature","Biologie","Éducation physique","Sociologie et science politique","Formation militaire de base","Technologie de première transformation du bétail","Gestion de la qualité des aliments","Technologie laitière générale","Équipements et robotique pour la production alimentaire","Recherche étudiante","Électrotechnique et électronique","Équipements et robotique pour la production alimentaire","Équipements et automatisation de la transformation végétale","Technologie du vin, de la bière et des boissons sans alcool","Technologie des produits de boulangerie","Équipements de restauration et technologies numériques","Production et service en restauration","Technologie des produits de restauration","Bases scientifiques de la production alimentaire","Fondements de la biotechnologie alimentaire","Structures en béton armé, maçonnerie et acier","Études d'ingénierie en construction","Engins et équipements de construction","Infrastructures techniques des communes rurales","Études d'ingénierie en construction","Organisation de la production et entrepreneuriat","Inspection, essais et rénovation des bâtiments et ouvrages","Inspection, essais et rénovation des bâtiments et ouvrages","Prévision et planification de l'utilisation des terres et des biens immobiliers","Développement de l'aménagement foncier et du cadastre","Suivi des terres aménagées","Suivi de l'environnement urbain","Évaluation cadastrale publique","Inventaire technique des biens immobiliers","Fondements du cadastre immobilier et de l'inventaire des bâtiments","Systèmes d'information géographique pour le cadastre","Cadastres des ressources naturelles","Gestion des ressources foncières","Fondements du cadastre immobilier et de l'inventaire des bâtiments","Géodésie supérieure","Études paysagères","Gestion des processus","Mécanique des sols, assises et fondations","Utilisation intégrée et protection des ressources en eau","Ouvrages de protection de l'environnement","Utilisation intégrée et protection des ressources en eau","Gestion des systèmes hydrauliques","Sujets avancés de mathématiques","Leadership technologique : atelier de gestion","Méthodes modernes d'étude géologique et propriétés des sols","Méthodes modernes d'étude géologique et propriétés des sols","Méthodes numériques et IA en conception et recherche en construction","Méthodes numériques et IA en conception et recherche en construction","Production allégée, productivité et économie d'entreprise","Méthodes de télédétection","Appui géodésique numérique à l'aménagement foncier et aux cadastres","Conception et recherche en aménagement foncier","Enjeux actuels du génie de l'environnement","Modélisation mathématique des processus naturels","Gestion des systèmes naturels et techniques","Processus géologiques en génie de l'environnement","Conception, exploitation et contrôle de vol des drones à voilure fixe","Éducation physique et sport","Planification et organisation des opérations aériennes","Sécurité des vols","Maintenance des drones à voilure fixe et assistance au vol","Cadre juridique de l'activité professionnelle","Cartographie","Fondements de la production allégée","Langue étrangère pour l'activité professionnelle","Géodésie","Conception, exploitation et sécurité de vol des drones hybrides","Surveillance de la surface terrestre et de l'espace aérien","Mécanique des sols avancée","Technologies numériques en topographie de construction","Enjeux actuels des réseaux techniques du bâtiment","Sujets avancés d'architecture et de construction","Géotechnique territoriale","Gestion foncière et immobilière","Aménagement du territoire et prévisions","Gestion des ressources naturelles","Technologies numériques en géodésie","Cadastre immobilier","Économie de l'environnement","Aménagement intégré des géosystèmes et bassins versants","Modélisation des processus hydrodynamiques","Systèmes d'information géographique","Architecture des bâtiments et ouvrages","Psychologie et pédagogie","Mécanique des structures","Assises et fondations","Procédés de construction","Théorie économique","Aménagement foncier","Levés géodésiques pour le cadastre","Fondements informationnels du cadastre","Technologie de la construction","Organisation et traitement des données spatiales","Fondements des sciences de la Terre","Systèmes naturels et techniques et génie de l'environnement","Infrastructures environnementales","Ingénierie de l'alimentation en eau et de l'assainissement","Options d'éducation physique et de sport","Projet citoyen d'apprentissage par le service","Matériaux de construction","Langue russe et expression orale","Introduction à l'activité professionnelle","Géologie","Géodésie numérique et bases des drones","Résistance des matériaux","Études culturelles","Études culturelles","Hydraulique","Mécanique des sols","Structures en bois et en plastique","Fondements de la recherche scientifique","Logiciels professionnels spécialisés","Mécanique théorique","Fondements de la construction et technologies numériques","Météorologie, climatologie et hydrologie","Écologie","Mécanique théorique","Méthodes informatiques d'analyse des données géospatiales","Astronomie","Systèmes d'information géographique","Logiciels professionnels spécialisés","Photogrammétrie","Logiciels professionnels spécialisés","Travaux pratiques d'informatique","Technologie de la viande et des produits carnés","Technologie du lait et des produits laitiers","Contrôle chimique et microbiologique dans l'industrie laitière","Production d'aliments traditionnels","Conception des usines de transformation de viande et de lait","Transformation intégrée des produits avicoles","Contrôle chimique de la transformation des pommes de terre, fruits et légumes","Logiciels spécialisés pour les problèmes professionnels","Contrôle chimique en boulangerie et confiserie","Conception des usines de boissons","Stockage et transformation des pommes de terre, fruits et légumes","Contrôle analytique et comptabilité en production fermentaire","Technologie de la confiserie","Technologie de l'alcool et des spiritueux","Technologie de l'alcool et des spiritueux","Conception assistée par ordinateur des usines de boissons","Conception des établissements de restauration","Desserts à base de farine en restauration","Gestion de restaurant","Fondements de la recherche avec les technologies numériques","Gestion du personnel en restauration","Caractéristiques et technologie des boissons","Fondements de la sécurité et de la défense nationales","Graphisme technique et informatique","Langue étrangère","Fondements de la construction","Solutions numériques en topographie","Fondements théoriques de la géodésie","Géomorphologie et bases de géologie","Géomorphologie et bases de géologie","Dessin technique","Langue étrangère pour l'activité professionnelle","Science des matériaux","Métrologie, normalisation et certification","Maintenance des équipements de production laitière et de crèmes glacées","Fondements de la microbiologie, de l'assainissement et de l'hygiène","Procédés de production laitière et de crèmes glacées","Fondements du commerce des denrées alimentaires","Organisation du poste de travail et équipements techniques","Botanique","Facultatif : Adaptation sociale et communication dans les études et le travail","Facultatif : Introduction à l’activité professionnelle"],"pt":["Língua estrangeira","Matemática","Física","História da Rússia","Segurança da vida","Fundamentos do Estado russo","Tutoria (adaptação social)","Introdução à atividade profissional","Desenho técnico e computação gráfica","Desenho técnico e computação gráfica","Análise de sistemas","Química","Educação física e esporte","Disciplinas eletivas de educação física e esporte","Horário de consultas","Direito","Fundamentos de tecnologia da informação","Ecologia","Química inorgânica","Fundamentos de tecnologia da informação","Equipamentos e instalações para processamento de matérias-primas vegetais","Metodologia de pesquisa em ciência dos alimentos","Identificação da qualidade e detecção de fraude alimentar","Gestão social e técnicas de trabalho em grupo","Psicologia do crescimento pessoal","Identificação da qualidade e detecção de fraude alimentar","Comunicação empresarial","Fundamentos científicos dos alimentos personalizados e especializados","Fundamentos científicos dos alimentos personalizados e especializados","Equipamentos e instalações para indústrias de processamento de carne","Processos físico-químicos no processamento de carne","Tecnologia geral de produtos cárneos","Tecnologia geral de produtos cárneos","Métodos de projeto de produtos com propriedades e composição definidas","Métodos de projeto de produtos com propriedades e composição definidas","Tecnologias básicas de produtos lácteos","Equipamentos para serviços de alimentação","Métodos de projeto de alimentos com propriedades e composição definidas","Filosofia","Processos e equipamentos com tecnologias digitais","Processos e equipamentos de produção de alimentos","Projeto comunitário de aprendizagem-serviço","Química analítica","Físico-química e química coloidal","Adaptação social e comunicação nos estudos e no trabalho","Microbiologia de alimentos","Língua estrangeira para negócios","Fundamentos físico-químicos e bioquímicos da produção de carne","Modelagem e otimização do processamento de matérias-primas vegetais","Fundamentos científicos e tecnologia de bebidas","Processamento de produtos à base de grãos","Produção de panificados, massas e confeitaria","Bioconversão de matérias-primas vegetais","Armazenamento e processamento inovadores de frutas e hortaliças","Produção de alimentos de alta tecnologia","Tecnologia de produtos lácteos especializados","Tecnologia de alimentos funcionais","Fundamentos microbiológicos e tecnológicos da produção de manteiga e queijo","Tecnologia de produtos lácteos fermentados e tradicionais","Biotecnologia da produção de alimentos funcionais","Uso eficiente dos recursos da indústria de carnes","Biotecnologia aplicada à produção de carne","Fundamentos científicos da segurança alimentar","Tecnologia de produtos cárneos funcionais","Sistemas de controle de produção na indústria de carnes","Gestão da qualidade em serviços de alimentação","Fundamentos científicos e tecnologia de alimentos funcionais","Critérios microbiológicos de qualidade e segurança dos alimentos","Métodos de avaliação das propriedades funcionais e tecnológicas dos alimentos","Fundamentos científicos da tecnologia de bebidas","Tecnologia de alimentos combinados e especializados","História","Informática","Tutoria","Trabalho de projeto","Língua russa","Literatura","Biologia","Educação física","Sociologia e ciência política","Treinamento militar básico","Tecnologia de processamento primário do gado","Gestão da qualidade dos alimentos","Tecnologia geral de laticínios","Equipamentos e robótica para a produção de alimentos","Pesquisa estudantil","Engenharia elétrica e eletrônica","Equipamentos e robótica para a produção de alimentos","Equipamentos e automação para processamento vegetal","Tecnologia de vinho, cerveja e bebidas não alcoólicas","Tecnologia de produtos de panificação","Equipamentos de alimentação e tecnologias digitais","Produção e serviço em estabelecimentos de alimentação","Tecnologia de produtos para serviços de alimentação","Fundamentos científicos da produção de alimentos","Fundamentos de biotecnologia de alimentos","Estruturas de concreto armado, alvenaria e aço","Levantamentos de engenharia na construção","Máquinas e equipamentos de construção","Infraestrutura de engenharia de assentamentos rurais","Levantamentos de engenharia na construção","Organização da produção e empreendedorismo","Inspeção, ensaio e reforma de edifícios e estruturas","Inspeção, ensaio e reforma de edifícios e estruturas","Previsão e planejamento do uso da terra e de imóveis","Desenvolvimento da gestão fundiária e do cadastro","Monitoramento de terras recuperadas","Monitoramento do ambiente urbano","Avaliação cadastral estatal","Inventário técnico de imóveis","Fundamentos do cadastro imobiliário e inventário de edifícios","Sistemas de informação geográfica para o cadastro","Cadastros de recursos naturais","Gestão de recursos fundiários","Fundamentos do cadastro imobiliário e inventário de edifícios","Geodésia avançada","Estudos da paisagem","Gestão de processos","Mecânica dos solos, bases e fundações","Uso integrado e proteção dos recursos hídricos","Estruturas de proteção ambiental","Uso integrado e proteção dos recursos hídricos","Gestão de sistemas hídricos","Tópicos avançados de matemática","Liderança tecnológica: oficina de gestão","Métodos modernos de levantamento geológico e propriedades do solo","Métodos modernos de levantamento geológico e propriedades do solo","Métodos digitais e IA em projeto e pesquisa na construção","Métodos digitais e IA em projeto e pesquisa na construção","Produção enxuta, produtividade e economia empresarial","Métodos de sensoriamento remoto","Apoio geodésico digital à gestão fundiária e aos cadastros","Projeto e pesquisa em gestão fundiária","Questões atuais de engenharia ambiental","Modelagem matemática de processos naturais","Gestão de sistemas naturais e artificiais","Processos geológicos em engenharia ambiental","Projeto, operação e controle de voo de drones de asa fixa","Educação física e esporte","Planejamento e organização de operações de voo","Segurança de voo","Manutenção de drones de asa fixa e apoio ao voo","Marco jurídico da atividade profissional","Cartografia","Fundamentos da produção enxuta","Língua estrangeira para atuação profissional","Geodésia","Projeto, operação e segurança de voo de drones híbridos","Monitoramento da superfície terrestre e do espaço aéreo","Mecânica dos solos avançada","Tecnologias digitais em topografia de construção","Questões atuais de instalações prediais","Tópicos avançados de arquitetura e construção","Geotecnia territorial","Gestão fundiária e imobiliária","Planejamento territorial e previsões","Uso de recursos naturais","Tecnologias digitais em geodésia","Cadastro imobiliário","Economia ambiental","Gestão integrada de geossistemas e bacias hidrográficas","Modelagem de processos hidrodinâmicos","Sistemas de informação geográfica","Arquitetura de edifícios e estruturas","Psicologia e pedagogia","Mecânica estrutural","Bases e fundações","Processos de construção","Teoria econômica","Gestão fundiária","Levantamentos geodésicos para o cadastro","Fundamentos informacionais do cadastro","Tecnologia da construção","Organização e processamento de dados espaciais","Fundamentos das ciências da Terra","Sistemas naturais e artificiais e engenharia ambiental","Infraestrutura ambiental","Engenharia de abastecimento de água e esgoto","Disciplinas eletivas de educação física e esporte","Projeto comunitário de aprendizagem-serviço","Materiais de construção","Língua russa e expressão oral","Introdução à atividade profissional","Geologia","Geodésia digital e fundamentos de drones","Resistência dos materiais","Estudos culturais","Estudos culturais","Hidráulica","Mecânica dos solos","Estruturas de madeira e plástico","Fundamentos da pesquisa científica","Software profissional especializado","Mecânica teórica","Fundamentos da construção e tecnologias digitais","Meteorologia, climatologia e hidrologia","Ecologia","Mecânica teórica","Métodos computacionais de análise de dados geoespaciais","Astronomia","Sistemas de informação geográfica","Software profissional especializado","Fotogrametria","Software profissional especializado","Práticas de informática","Tecnologia de carnes e produtos cárneos","Tecnologia de leite e produtos lácteos","Controle químico e microbiológico na indústria de laticínios","Produção de alimentos tradicionais","Projeto de indústrias de carnes e laticínios","Processamento integrado de produtos avícolas","Controle químico do processamento de batatas, frutas e hortaliças","Software especializado para problemas profissionais","Controle químico na produção de panificados e confeitaria","Projeto de indústrias de bebidas","Armazenamento e processamento de batatas, frutas e hortaliças","Controle analítico e contabilidade na produção por fermentação","Tecnologia de confeitaria","Tecnologia do álcool e de bebidas destiladas","Tecnologia do álcool e de bebidas destiladas","Projeto de indústrias de bebidas assistido por computador","Projeto de instalações de serviços de alimentação","Sobremesas à base de farinha em serviços de alimentação","Gestão de restaurantes","Fundamentos de pesquisa com tecnologias digitais","Gestão de pessoal em serviços de alimentação","Características e tecnologia de bebidas","Fundamentos de segurança e defesa nacional","Desenho técnico e computação gráfica","Língua estrangeira","Fundamentos da construção","Soluções digitais em topografia","Fundamentos teóricos da geodésia","Geomorfologia e fundamentos de geologia","Geomorfologia e fundamentos de geologia","Desenho técnico","Língua estrangeira para atuação profissional","Ciência dos materiais","Metrologia, padronização e certificação","Manutenção de equipamentos de produção de laticínios e sorvetes","Fundamentos de microbiologia, saneamento e higiene","Processos de produção de laticínios e sorvetes","Fundamentos de comercialização de alimentos","Organização do posto de trabalho e equipamentos técnicos","Botânica","Facultativa: Adaptação social e comunicação nos estudos e no trabalho","Facultativa: Introdução à atividade profissional"]};
const TEACHER_TRANSLATIONS={"en":["Associate Professor Garipova G.R.","Associate Professor Dik E.N.","Associate Professor Guryanova V.R.","Associate Professor Bikkuzina A.Kh.","Senior Lecturer Minibaev V.R.","Associate Professor Valieva G.R.","Tutor","Associate Professor Gazeev I.R.","Associate Professor Urmanov V.G.","Associate Professor Zagirov I.I.","Senior Lecturer Valishina N.R.","Associate Professor Zaripov R.R.","Associate Professor Rozhentsev A.A.","Associate Professor Mingazova Z.R.","Teaching staff","Assistant Islamgulov R.D.","Professor Gabitov I.I.","Senior Lecturer Iksanov R.A.","Assistant Fazlyeva R.F.","Associate Professor Latypova G.F.","Senior Lecturer Vasilyuk K.S.","Associate Professor Ibragimov R.R.","Associate Professor Sharafutdinov A.G.","Assistant Kucharbaev R.R.","Associate Professor Yarmukhamedova E.I.","Senior Lecturer Ivanova L.R.","Associate Professor Kalimullin A.M.","Associate Professor Pusenkova L.I.","","Associate Professor Uraev R.R.","Associate Professor Krul A.S.","Associate Professor Sharipova A.F.","Associate Professor Akhmadieva A.F.","Senior Lecturer Nikulina N.Sh.","Associate Professor Zubairova L.A.","Associate Professor Gizatova N.V.","Associate Professor Salikhov A.R.","Professor Mironova I.V.","Associate Professor Katkov A.A.","Professor Stoletov A.I.","Professor Martynov V.M.","Associate Professor Rozhentsev A.A","Associate Professor Fanisov R.F.","Associate Professor Chernyshenko Yu.N.","Associate Professor Salikhova G.G.","Associate Professor Gareeva I.T.","Senior Lecturer Ivanova L.R., Associate Professor Shpar T.V.","Assistant Zaytseva D.S.","Associate Professor Shpar T.V.","Assistant Ermolaeva O.V.","Associate Professor Kaluzhina O.Yu.","Professor Leonova S.A.","Associate Professor Bagautdinov I.I.","Associate Professor Gusev A.N.","Associate Professor Galieva Z.A.","Senior Lecturer Slinkin A.A.","Position vacant","Lecturer Rozhentseva G.F.","Lecturer Zinatullina A.A.","Lecturer Enikeeva L.R.","Associate Professor Izimarieva Z.N.","Lecturer Gertseva N.V.","Lecturer Adova O.L.","Lecturer Fazlyeva G.Z.","Associate Professor Kazykhanova L.R.","Professor Avzalov R.Kh.","Senior Lecturer Krupina O.V.","Associate Professor Kafiev I.R.","Assistant Latypova R.R.","Senior Lecturer Koshchina E.I.","Senior Lecturer Nigmatzyanov A.S.","Senior Lecturer Kashapova R.A.","Associate Professor Illarionova O.V.","Associate Professor Galimov V.M.","Senior Lecturer Khaydarshina E.T.","Associate Professor Yamaletdinov M.M.","Associate Professor Khazipova A.F.","Assistant Sadykova Yu.E.","Associate Professor Frolova O.N.","Senior Lecturer Bulatov B.G.","Associate Professor Daletskiy A.P.","Senior Lecturer Samokhodova S.Yu.","Associate Professor Kutliyarov A.N.","Associate Professor Fayzrakhmanov Sh.F.","Professor Komissarov A.V.","Senior Lecturer Mikhaylova G.N.","Assistant Shamsutdinova A.R.","Associate Professor Sitdikova G.Z.","Assistant Shkitina L.E.","Position vacant 2","Associate Professor Shafeeva E.I.","Associate Professor Rakhmatullina I.R.","Professor Khisamov R.R.","Lecturer Suleymanova A.V.","Assistant Lukmanova L.R.","Associate Professor Ishbulatov M.G.","Associate Professor Zagitova L.R.","Associate Professor Yunusov S.A.","Professor Khafizov A.R.","Associate Professor Kutliyarov D.N.","Professor Bagautdinov A.M.","Associate Professor Anufriev O.N.","Assistant Kononova A.Yu.","Senior Lecturer Rayanova A.R.","Professor Abdrakhmanov R.F.","Associate Professor Shayakhmetov R.Z.","Associate Professor Galeev E.I.","Professor Safin Kh.M.","Assistant Galiullin T.A.","Senior Lecturer Sagadeeva E.F.","Senior Lecturer Zubairov R.R.","Lecturer Shkitina L.E.","Senior Lecturer Baykov A.G.","Lecturer Gaynetdinov A.A.","Associate Professor Murzabulatov B.S.","Associate Professor Mustafin R.F.","Senior Lecturer Suleymanova A.V.","Associate Professor Minniakhmetov I.S.","Senior Lecturer Zinatchina G.F.","Associate Professor Ismagilov K.R.","Associate Professor Khasanova L.M.","Associate Professor Davletshin F.M.","Associate Professor Aminova L.Ya.","Associate Professor Permyakov V.M.","Associate Professor Permyakov V.N.","Associate Professor Mogucheva T.A.","Associate Professor Fanisov R.F.","Associate Professor Lukmanova A.D.","Associate Professor Miftakhov I.R.","Senior Lecturer Miftakhov I.R.","Professor Minigazimov N.S.","Assistant Shkitina L.E.","Assistant Kononova A.S.","Assistant Glukhov E.A.","Assistant Glukhov E.A.","Associate Professor Valieva A.R.","Associate Professor Ziyangirova S.R.","Associate Professor Shutkova S.A.","Associate Professor Iksanov R.I.","Associate Professor Tazetdignova R.R.","Professor Gusmanov R.U.","Assistant Tasheva E.O.","Associate Professor Abdulmanov R.I.","Associate Professor Yaminova S.A.","Associate Professor Akhmarov R.G.","Associate Professor Fedorov P.A.","Associate Professor Gusev D.A.","Associate Professor Mustafina A.R.","Associate Professor Ganeev I.R.","Associate Professor Edeleva I.V.","Assistant Karimova A.A.","Associate Professor Tazetdinova R.R.","Associate Professor Masalimov I.Kh.","Associate Professor Zagirova Z.R.","Senior Lecturer Yakovleva Yu.N.","Associate Professor Arduvanova F.F.","Assistant Lykasov O.N.","Senior Lecturer Talypov M.A.","Professor Tagirov Kh.Kh.","Associate Professor Gizatov A.Ya.","Professor Kuznetsova E.A.","Senior Lecturer Nafikova A.R.","Assistant Bayazitova N.R.","Lecturer Madyarova A.A.","Lecturer Mukhametshina E.I.","Senior Lecturer Senchenko O.V.","Associate Professor Yarmukhamedova E.I., Associate Professor Chernyshenko Yu.N.","Associate Professor Garipova G.R., Associate Professor Shpar T.V.","Senior Lecturer Vasilyuk K.S., Associate Professor Khuzina L.L.","Senior Lecturer Ivanova L.R., Shpar T.V.","Associate Professor Khuzina L.L.","Professor Belyaev A.N.","Associate Professor Bagautdinov R.O.","Senior Lecturer Akhtyamova L.T.","Lecturer Karimova A.A.","Lecturer Gertsena N.V.","Associate Professor Tarkhova L.M.","Lecturer Osipova I.N.","Associate Professor Nugumanov R.R.","Lecturer Mindiyarova Yu.B.","Lecturer Soldatenkova","Assistant Lecturer Kilinbaeva Yu.I.","Associate Professor Khabibullin R.M.","Associate Professor Alimagfarov R.R.","Assistant Lecturer Enikeeva L.R.","Senior Lecturer Gazeeva A.R.","Associate Professor Sataeva L.V.","Assistant Lecturer Eliseeva A.A."],"es":["Profesor asociado Garipova G.R.","Profesor asociado Dik E.N.","Profesor asociado Guryanova V.R.","Profesor asociado Bikkuzina A.Kh.","Profesor titular Minibaev V.R.","Profesor asociado Valieva G.R.","Tutor","Profesor asociado Gazeev I.R.","Profesor asociado Urmanov V.G.","Profesor asociado Zagirov I.I.","Profesor titular Valishina N.R.","Profesor asociado Zaripov R.R.","Profesor asociado Rozhentsev A.A.","Profesor asociado Mingazova Z.R.","Equipo docente","Ayudante Islamgulov R.D.","Profesor Gabitov I.I.","Profesor titular Iksanov R.A.","Ayudante Fazlyeva R.F.","Profesor asociado Latypova G.F.","Profesor titular Vasilyuk K.S.","Profesor asociado Ibragimov R.R.","Profesor asociado Sharafutdinov A.G.","Ayudante Kucharbaev R.R.","Profesor asociado Yarmukhamedova E.I.","Profesor titular Ivanova L.R.","Profesor asociado Kalimullin A.M.","Profesor asociado Pusenkova L.I.","","Profesor asociado Uraev R.R.","Profesor asociado Krul A.S.","Profesor asociado Sharipova A.F.","Profesor asociado Akhmadieva A.F.","Profesor titular Nikulina N.Sh.","Profesor asociado Zubairova L.A.","Profesor asociado Gizatova N.V.","Profesor asociado Salikhov A.R.","Profesor Mironova I.V.","Profesor asociado Katkov A.A.","Profesor Stoletov A.I.","Profesor Martynov V.M.","Profesor asociado Rozhentsev A.A","Profesor asociado Fanisov R.F.","Profesor asociado Chernyshenko Yu.N.","Profesor asociado Salikhova G.G.","Profesor asociado Gareeva I.T.","Profesor titular Ivanova L.R., Profesor asociado Shpar T.V.","Ayudante Zaytseva D.S.","Profesor asociado Shpar T.V.","Ayudante Ermolaeva O.V.","Profesor asociado Kaluzhina O.Yu.","Profesor Leonova S.A.","Profesor asociado Bagautdinov I.I.","Profesor asociado Gusev A.N.","Profesor asociado Galieva Z.A.","Profesor titular Slinkin A.A.","Plaza vacante","Docente Rozhentseva G.F.","Docente Zinatullina A.A.","Docente Enikeeva L.R.","Profesor asociado Izimarieva Z.N.","Docente Gertseva N.V.","Docente Adova O.L.","Docente Fazlyeva G.Z.","Profesor asociado Kazykhanova L.R.","Profesor Avzalov R.Kh.","Profesor titular Krupina O.V.","Profesor asociado Kafiev I.R.","Ayudante Latypova R.R.","Profesor titular Koshchina E.I.","Profesor titular Nigmatzyanov A.S.","Profesor titular Kashapova R.A.","Profesor asociado Illarionova O.V.","Profesor asociado Galimov V.M.","Profesor titular Khaydarshina E.T.","Profesor asociado Yamaletdinov M.M.","Profesor asociado Khazipova A.F.","Ayudante Sadykova Yu.E.","Profesor asociado Frolova O.N.","Profesor titular Bulatov B.G.","Profesor asociado Daletskiy A.P.","Profesor titular Samokhodova S.Yu.","Profesor asociado Kutliyarov A.N.","Profesor asociado Fayzrakhmanov Sh.F.","Profesor Komissarov A.V.","Profesor titular Mikhaylova G.N.","Ayudante Shamsutdinova A.R.","Profesor asociado Sitdikova G.Z.","Ayudante Shkitina L.E.","Plaza vacante 2","Profesor asociado Shafeeva E.I.","Profesor asociado Rakhmatullina I.R.","Profesor Khisamov R.R.","Docente Suleymanova A.V.","Ayudante Lukmanova L.R.","Profesor asociado Ishbulatov M.G.","Profesor asociado Zagitova L.R.","Profesor asociado Yunusov S.A.","Profesor Khafizov A.R.","Profesor asociado Kutliyarov D.N.","Profesor Bagautdinov A.M.","Profesor asociado Anufriev O.N.","Ayudante Kononova A.Yu.","Profesor titular Rayanova A.R.","Profesor Abdrakhmanov R.F.","Profesor asociado Shayakhmetov R.Z.","Profesor asociado Galeev E.I.","Profesor Safin Kh.M.","Ayudante Galiullin T.A.","Profesor titular Sagadeeva E.F.","Profesor titular Zubairov R.R.","Docente Shkitina L.E.","Profesor titular Baykov A.G.","Docente Gaynetdinov A.A.","Profesor asociado Murzabulatov B.S.","Profesor asociado Mustafin R.F.","Profesor titular Suleymanova A.V.","Profesor asociado Minniakhmetov I.S.","Profesor titular Zinatchina G.F.","Profesor asociado Ismagilov K.R.","Profesor asociado Khasanova L.M.","Profesor asociado Davletshin F.M.","Profesor asociado Aminova L.Ya.","Profesor asociado Permyakov V.M.","Profesor asociado Permyakov V.N.","Profesor asociado Mogucheva T.A.","Profesor asociado Fanisov R.F.","Profesor asociado Lukmanova A.D.","Profesor asociado Miftakhov I.R.","Profesor titular Miftakhov I.R.","Profesor Minigazimov N.S.","Ayudante Shkitina L.E.","Ayudante Kononova A.S.","Ayudante Glukhov E.A.","Ayudante Glukhov E.A.","Profesor asociado Valieva A.R.","Profesor asociado Ziyangirova S.R.","Profesor asociado Shutkova S.A.","Profesor asociado Iksanov R.I.","Profesor asociado Tazetdignova R.R.","Profesor Gusmanov R.U.","Ayudante Tasheva E.O.","Profesor asociado Abdulmanov R.I.","Profesor asociado Yaminova S.A.","Profesor asociado Akhmarov R.G.","Profesor asociado Fedorov P.A.","Profesor asociado Gusev D.A.","Profesor asociado Mustafina A.R.","Profesor asociado Ganeev I.R.","Profesor asociado Edeleva I.V.","Ayudante Karimova A.A.","Profesor asociado Tazetdinova R.R.","Profesor asociado Masalimov I.Kh.","Profesor asociado Zagirova Z.R.","Profesor titular Yakovleva Yu.N.","Profesor asociado Arduvanova F.F.","Ayudante Lykasov O.N.","Profesor titular Talypov M.A.","Profesor Tagirov Kh.Kh.","Profesor asociado Gizatov A.Ya.","Profesor Kuznetsova E.A.","Profesor titular Nafikova A.R.","Ayudante Bayazitova N.R.","Docente Madyarova A.A.","Docente Mukhametshina E.I.","Profesor titular Senchenko O.V.","Profesor asociado Yarmukhamedova E.I., Profesor asociado Chernyshenko Yu.N.","Profesor asociado Garipova G.R., Profesor asociado Shpar T.V.","Profesor titular Vasilyuk K.S., Profesor asociado Khuzina L.L.","Profesor titular Ivanova L.R., Shpar T.V.","Profesor asociado Khuzina L.L.","Profesor Belyaev A.N.","Profesor asociado Bagautdinov R.O.","Profesor titular Akhtyamova L.T.","Docente Karimova A.A.","Docente Gertsena N.V.","Profesor asociado Tarkhova L.M.","Docente Osipova I.N.","Profesor asociado Nugumanov R.R.","Docente Mindiyarova Yu.B.","Docente Soldatenkova","Docente auxiliar Kilinbaeva Yu.I.","Profesor asociado Khabibullin R.M.","Profesor asociado Alimagfarov R.R.","Docente auxiliar Enikeeva L.R.","Docente sénior Gazeeva A.R.","Profesora asociada Sataeva L.V.","Profesora asistente Eliseeva A.A."],"fr":["Maître de conférences Garipova G.R.","Maître de conférences Dik E.N.","Maître de conférences Guryanova V.R.","Maître de conférences Bikkuzina A.Kh.","Enseignant principal Minibaev V.R.","Maître de conférences Valieva G.R.","Tuteur","Maître de conférences Gazeev I.R.","Maître de conférences Urmanov V.G.","Maître de conférences Zagirov I.I.","Enseignant principal Valishina N.R.","Maître de conférences Zaripov R.R.","Maître de conférences Rozhentsev A.A.","Maître de conférences Mingazova Z.R.","Équipe enseignante","Assistant Islamgulov R.D.","Professeur Gabitov I.I.","Enseignant principal Iksanov R.A.","Assistant Fazlyeva R.F.","Maître de conférences Latypova G.F.","Enseignant principal Vasilyuk K.S.","Maître de conférences Ibragimov R.R.","Maître de conférences Sharafutdinov A.G.","Assistant Kucharbaev R.R.","Maître de conférences Yarmukhamedova E.I.","Enseignant principal Ivanova L.R.","Maître de conférences Kalimullin A.M.","Maître de conférences Pusenkova L.I.","","Maître de conférences Uraev R.R.","Maître de conférences Krul A.S.","Maître de conférences Sharipova A.F.","Maître de conférences Akhmadieva A.F.","Enseignant principal Nikulina N.Sh.","Maître de conférences Zubairova L.A.","Maître de conférences Gizatova N.V.","Maître de conférences Salikhov A.R.","Professeur Mironova I.V.","Maître de conférences Katkov A.A.","Professeur Stoletov A.I.","Professeur Martynov V.M.","Maître de conférences Rozhentsev A.A","Maître de conférences Fanisov R.F.","Maître de conférences Chernyshenko Yu.N.","Maître de conférences Salikhova G.G.","Maître de conférences Gareeva I.T.","Enseignant principal Ivanova L.R., Maître de conférences Shpar T.V.","Assistant Zaytseva D.S.","Maître de conférences Shpar T.V.","Assistant Ermolaeva O.V.","Maître de conférences Kaluzhina O.Yu.","Professeur Leonova S.A.","Maître de conférences Bagautdinov I.I.","Maître de conférences Gusev A.N.","Maître de conférences Galieva Z.A.","Enseignant principal Slinkin A.A.","Poste vacant","Enseignant Rozhentseva G.F.","Enseignant Zinatullina A.A.","Enseignant Enikeeva L.R.","Maître de conférences Izimarieva Z.N.","Enseignant Gertseva N.V.","Enseignant Adova O.L.","Enseignant Fazlyeva G.Z.","Maître de conférences Kazykhanova L.R.","Professeur Avzalov R.Kh.","Enseignant principal Krupina O.V.","Maître de conférences Kafiev I.R.","Assistant Latypova R.R.","Enseignant principal Koshchina E.I.","Enseignant principal Nigmatzyanov A.S.","Enseignant principal Kashapova R.A.","Maître de conférences Illarionova O.V.","Maître de conférences Galimov V.M.","Enseignant principal Khaydarshina E.T.","Maître de conférences Yamaletdinov M.M.","Maître de conférences Khazipova A.F.","Assistant Sadykova Yu.E.","Maître de conférences Frolova O.N.","Enseignant principal Bulatov B.G.","Maître de conférences Daletskiy A.P.","Enseignant principal Samokhodova S.Yu.","Maître de conférences Kutliyarov A.N.","Maître de conférences Fayzrakhmanov Sh.F.","Professeur Komissarov A.V.","Enseignant principal Mikhaylova G.N.","Assistant Shamsutdinova A.R.","Maître de conférences Sitdikova G.Z.","Assistant Shkitina L.E.","Poste vacant 2","Maître de conférences Shafeeva E.I.","Maître de conférences Rakhmatullina I.R.","Professeur Khisamov R.R.","Enseignant Suleymanova A.V.","Assistant Lukmanova L.R.","Maître de conférences Ishbulatov M.G.","Maître de conférences Zagitova L.R.","Maître de conférences Yunusov S.A.","Professeur Khafizov A.R.","Maître de conférences Kutliyarov D.N.","Professeur Bagautdinov A.M.","Maître de conférences Anufriev O.N.","Assistant Kononova A.Yu.","Enseignant principal Rayanova A.R.","Professeur Abdrakhmanov R.F.","Maître de conférences Shayakhmetov R.Z.","Maître de conférences Galeev E.I.","Professeur Safin Kh.M.","Assistant Galiullin T.A.","Enseignant principal Sagadeeva E.F.","Enseignant principal Zubairov R.R.","Enseignant Shkitina L.E.","Enseignant principal Baykov A.G.","Enseignant Gaynetdinov A.A.","Maître de conférences Murzabulatov B.S.","Maître de conférences Mustafin R.F.","Enseignant principal Suleymanova A.V.","Maître de conférences Minniakhmetov I.S.","Enseignant principal Zinatchina G.F.","Maître de conférences Ismagilov K.R.","Maître de conférences Khasanova L.M.","Maître de conférences Davletshin F.M.","Maître de conférences Aminova L.Ya.","Maître de conférences Permyakov V.M.","Maître de conférences Permyakov V.N.","Maître de conférences Mogucheva T.A.","Maître de conférences Fanisov R.F.","Maître de conférences Lukmanova A.D.","Maître de conférences Miftakhov I.R.","Enseignant principal Miftakhov I.R.","Professeur Minigazimov N.S.","Assistant Shkitina L.E.","Assistant Kononova A.S.","Assistant Glukhov E.A.","Assistant Glukhov E.A.","Maître de conférences Valieva A.R.","Maître de conférences Ziyangirova S.R.","Maître de conférences Shutkova S.A.","Maître de conférences Iksanov R.I.","Maître de conférences Tazetdignova R.R.","Professeur Gusmanov R.U.","Assistant Tasheva E.O.","Maître de conférences Abdulmanov R.I.","Maître de conférences Yaminova S.A.","Maître de conférences Akhmarov R.G.","Maître de conférences Fedorov P.A.","Maître de conférences Gusev D.A.","Maître de conférences Mustafina A.R.","Maître de conférences Ganeev I.R.","Maître de conférences Edeleva I.V.","Assistant Karimova A.A.","Maître de conférences Tazetdinova R.R.","Maître de conférences Masalimov I.Kh.","Maître de conférences Zagirova Z.R.","Enseignant principal Yakovleva Yu.N.","Maître de conférences Arduvanova F.F.","Assistant Lykasov O.N.","Enseignant principal Talypov M.A.","Professeur Tagirov Kh.Kh.","Maître de conférences Gizatov A.Ya.","Professeur Kuznetsova E.A.","Enseignant principal Nafikova A.R.","Assistant Bayazitova N.R.","Enseignant Madyarova A.A.","Enseignant Mukhametshina E.I.","Enseignant principal Senchenko O.V.","Maître de conférences Yarmukhamedova E.I., Maître de conférences Chernyshenko Yu.N.","Maître de conférences Garipova G.R., Maître de conférences Shpar T.V.","Enseignant principal Vasilyuk K.S., Maître de conférences Khuzina L.L.","Enseignant principal Ivanova L.R., Shpar T.V.","Maître de conférences Khuzina L.L.","Professeur Belyaev A.N.","Maître de conférences Bagautdinov R.O.","Enseignant principal Akhtyamova L.T.","Enseignant Karimova A.A.","Enseignant Gertsena N.V.","Maître de conférences Tarkhova L.M.","Enseignant Osipova I.N.","Maître de conférences Nugumanov R.R.","Enseignant Mindiyarova Yu.B.","Enseignant Soldatenkova","Assistant d’enseignement Kilinbaeva Yu.I.","Maître de conférences Khabibullin R.M.","Maître de conférences Alimagfarov R.R.","Assistant d’enseignement Enikeeva L.R.","Enseignant principal Gazeeva A.R.","Maître de conférences Sataeva L.V.","Enseignante assistante Eliseeva A.A."],"pt":["Professor associado Garipova G.R.","Professor associado Dik E.N.","Professor associado Guryanova V.R.","Professor associado Bikkuzina A.Kh.","Docente sénior Minibaev V.R.","Professor associado Valieva G.R.","Tutor","Professor associado Gazeev I.R.","Professor associado Urmanov V.G.","Professor associado Zagirov I.I.","Docente sénior Valishina N.R.","Professor associado Zaripov R.R.","Professor associado Rozhentsev A.A.","Professor associado Mingazova Z.R.","Corpo docente","Assistente Islamgulov R.D.","Professor Gabitov I.I.","Docente sénior Iksanov R.A.","Assistente Fazlyeva R.F.","Professor associado Latypova G.F.","Docente sénior Vasilyuk K.S.","Professor associado Ibragimov R.R.","Professor associado Sharafutdinov A.G.","Assistente Kucharbaev R.R.","Professor associado Yarmukhamedova E.I.","Docente sénior Ivanova L.R.","Professor associado Kalimullin A.M.","Professor associado Pusenkova L.I.","","Professor associado Uraev R.R.","Professor associado Krul A.S.","Professor associado Sharipova A.F.","Professor associado Akhmadieva A.F.","Docente sénior Nikulina N.Sh.","Professor associado Zubairova L.A.","Professor associado Gizatova N.V.","Professor associado Salikhov A.R.","Professor Mironova I.V.","Professor associado Katkov A.A.","Professor Stoletov A.I.","Professor Martynov V.M.","Professor associado Rozhentsev A.A","Professor associado Fanisov R.F.","Professor associado Chernyshenko Yu.N.","Professor associado Salikhova G.G.","Professor associado Gareeva I.T.","Docente sénior Ivanova L.R., Professor associado Shpar T.V.","Assistente Zaytseva D.S.","Professor associado Shpar T.V.","Assistente Ermolaeva O.V.","Professor associado Kaluzhina O.Yu.","Professor Leonova S.A.","Professor associado Bagautdinov I.I.","Professor associado Gusev A.N.","Professor associado Galieva Z.A.","Docente sénior Slinkin A.A.","Vaga disponível","Docente Rozhentseva G.F.","Docente Zinatullina A.A.","Docente Enikeeva L.R.","Professor associado Izimarieva Z.N.","Docente Gertseva N.V.","Docente Adova O.L.","Docente Fazlyeva G.Z.","Professor associado Kazykhanova L.R.","Professor Avzalov R.Kh.","Docente sénior Krupina O.V.","Professor associado Kafiev I.R.","Assistente Latypova R.R.","Docente sénior Koshchina E.I.","Docente sénior Nigmatzyanov A.S.","Docente sénior Kashapova R.A.","Professor associado Illarionova O.V.","Professor associado Galimov V.M.","Docente sénior Khaydarshina E.T.","Professor associado Yamaletdinov M.M.","Professor associado Khazipova A.F.","Assistente Sadykova Yu.E.","Professor associado Frolova O.N.","Docente sénior Bulatov B.G.","Professor associado Daletskiy A.P.","Docente sénior Samokhodova S.Yu.","Professor associado Kutliyarov A.N.","Professor associado Fayzrakhmanov Sh.F.","Professor Komissarov A.V.","Docente sénior Mikhaylova G.N.","Assistente Shamsutdinova A.R.","Professor associado Sitdikova G.Z.","Assistente Shkitina L.E.","Vaga disponível 2","Professor associado Shafeeva E.I.","Professor associado Rakhmatullina I.R.","Professor Khisamov R.R.","Docente Suleymanova A.V.","Assistente Lukmanova L.R.","Professor associado Ishbulatov M.G.","Professor associado Zagitova L.R.","Professor associado Yunusov S.A.","Professor Khafizov A.R.","Professor associado Kutliyarov D.N.","Professor Bagautdinov A.M.","Professor associado Anufriev O.N.","Assistente Kononova A.Yu.","Docente sénior Rayanova A.R.","Professor Abdrakhmanov R.F.","Professor associado Shayakhmetov R.Z.","Professor associado Galeev E.I.","Professor Safin Kh.M.","Assistente Galiullin T.A.","Docente sénior Sagadeeva E.F.","Docente sénior Zubairov R.R.","Docente Shkitina L.E.","Docente sénior Baykov A.G.","Docente Gaynetdinov A.A.","Professor associado Murzabulatov B.S.","Professor associado Mustafin R.F.","Docente sénior Suleymanova A.V.","Professor associado Minniakhmetov I.S.","Docente sénior Zinatchina G.F.","Professor associado Ismagilov K.R.","Professor associado Khasanova L.M.","Professor associado Davletshin F.M.","Professor associado Aminova L.Ya.","Professor associado Permyakov V.M.","Professor associado Permyakov V.N.","Professor associado Mogucheva T.A.","Professor associado Fanisov R.F.","Professor associado Lukmanova A.D.","Professor associado Miftakhov I.R.","Docente sénior Miftakhov I.R.","Professor Minigazimov N.S.","Assistente Shkitina L.E.","Assistente Kononova A.S.","Assistente Glukhov E.A.","Assistente Glukhov E.A.","Professor associado Valieva A.R.","Professor associado Ziyangirova S.R.","Professor associado Shutkova S.A.","Professor associado Iksanov R.I.","Professor associado Tazetdignova R.R.","Professor Gusmanov R.U.","Assistente Tasheva E.O.","Professor associado Abdulmanov R.I.","Professor associado Yaminova S.A.","Professor associado Akhmarov R.G.","Professor associado Fedorov P.A.","Professor associado Gusev D.A.","Professor associado Mustafina A.R.","Professor associado Ganeev I.R.","Professor associado Edeleva I.V.","Assistente Karimova A.A.","Professor associado Tazetdinova R.R.","Professor associado Masalimov I.Kh.","Professor associado Zagirova Z.R.","Docente sénior Yakovleva Yu.N.","Professor associado Arduvanova F.F.","Assistente Lykasov O.N.","Docente sénior Talypov M.A.","Professor Tagirov Kh.Kh.","Professor associado Gizatov A.Ya.","Professor Kuznetsova E.A.","Docente sénior Nafikova A.R.","Assistente Bayazitova N.R.","Docente Madyarova A.A.","Docente Mukhametshina E.I.","Docente sénior Senchenko O.V.","Professor associado Yarmukhamedova E.I., Professor associado Chernyshenko Yu.N.","Professor associado Garipova G.R., Professor associado Shpar T.V.","Docente sénior Vasilyuk K.S., Professor associado Khuzina L.L.","Docente sénior Ivanova L.R., Shpar T.V.","Professor associado Khuzina L.L.","Professor Belyaev A.N.","Professor associado Bagautdinov R.O.","Docente sénior Akhtyamova L.T.","Docente Karimova A.A.","Docente Gertsena N.V.","Professor associado Tarkhova L.M.","Docente Osipova I.N.","Professor associado Nugumanov R.R.","Docente Mindiyarova Yu.B.","Docente Soldatenkova","Docente assistente Kilinbaeva Yu.I.","Professor associado Khabibullin R.M.","Professor associado Alimagfarov R.R.","Docente assistente Enikeeva L.R.","Docente sénior Gazeeva A.R.","Professora associada Sataeva L.V.","Professora assistente Eliseeva A.A."]};

const POLISH_I18N={
ru:{offlineTitle:'Офлайн-режим',offlineHelp:'Офлайн · как включить',offlineReady:'Скачать для офлайна',offlineFile:'Открыт офлайн-файл',offlineLoading:'Подготовка офлайн…',offlineDisconnected:'Без интернета',offlineIntro:'Скачайте HTML-файл, чтобы смотреть расписание без интернета. Сохранённая копия содержит расписание на момент скачивания.',offlineReadyHint:'Откройте скачанный HTML в браузере.',offlineFileHint:'Вы открыли сохранённый HTML. Расписание доступно без интернета.',offlineLoadingHint:'Сохраняем сайт в браузере. Дождитесь отметки «Офлайн готов».',offlineUnavailable:'Откройте сайт с интернетом, чтобы скачать свежую копию.',androidTitle:'Android',androidHint:'В Chrome выберите «Установить приложение» или «На главный экран». Для работы без сети скачайте HTML.',iphoneTitle:'iPhone и iPad',iphoneHint:'В Safari нажмите «Поделиться» → «На экран Домой». Для работы без сети скачайте HTML.',offlineNote:'При очистке данных браузера офлайн-копия и сохранённые настройки могут удалиться.',installApp:'Установить приложение',installed:'Приложение установлено',endsCaption:'до конца пары',startsCaption:'до следующей пары',weekSelector:'Выбрать неделю',previousWeek:'Предыдущая неделя',nextWeek:'Следующая неделя',weekNavigation:'Дни недели',clearSearch:'Очистить поиск'},
en:{offlineTitle:'Offline mode',offlineHelp:'Offline · how it works',offlineReady:'Download for offline use',offlineFile:'Offline file opened',offlineLoading:'Preparing offline…',offlineDisconnected:'No internet connection',offlineIntro:'Download the HTML file to view the timetable offline. The file contains a copy from the time you downloaded it.',offlineReadyHint:'Open the downloaded HTML file in a browser.',offlineFileHint:'You opened a saved HTML file. The timetable works without the internet.',offlineLoadingHint:'Saving the site in your browser. Wait for “Ready offline”.',offlineUnavailable:'Connect to the internet to download a fresh copy.',androidTitle:'Android',androidHint:'In Chrome, choose “Install app” or “Add to Home screen”. Download the HTML for offline use.',iphoneTitle:'iPhone and iPad',iphoneHint:'In Safari, tap Share → Add to Home Screen. Download the HTML for offline use.',offlineNote:'Clearing browser data may remove the offline copy and your saved preferences.',installApp:'Install app',installed:'App installed',endsCaption:'until this class ends',startsCaption:'until the next class',weekSelector:'Choose a week',previousWeek:'Previous week',nextWeek:'Next week',weekNavigation:'Days of the week',clearSearch:'Clear search'},
es:{offlineTitle:'Modo sin conexión',offlineHelp:'Sin conexión · cómo activarlo',offlineReady:'Descargar para usar sin conexión',offlineFile:'Archivo sin conexión abierto',offlineLoading:'Preparando modo sin conexión…',offlineDisconnected:'Sin conexión a internet',offlineIntro:'Descarga el archivo HTML para consultar el horario sin conexión. El archivo contiene el horario disponible al descargarlo.',offlineReadyHint:'Abre el archivo HTML descargado en un navegador.',offlineFileHint:'Has abierto un archivo HTML guardado. El horario está disponible sin internet.',offlineLoadingHint:'Guardando el sitio en el navegador. Espera a ver «Listo sin conexión».',offlineUnavailable:'Conéctate a internet para descargar una copia actualizada.',androidTitle:'Android',androidHint:'En Chrome, elige «Instalar aplicación» o «Añadir a pantalla de inicio». Descarga el HTML para usarlo sin conexión.',iphoneTitle:'iPhone y iPad',iphoneHint:'En Safari, toca Compartir → Añadir a pantalla de inicio. Descarga el HTML para usarlo sin conexión.',offlineNote:'Borrar los datos del navegador puede eliminar la copia sin conexión y tus preferencias guardadas.',installApp:'Instalar aplicación',installed:'Aplicación instalada',endsCaption:'hasta que termine la clase',startsCaption:'hasta la próxima clase',weekSelector:'Elegir semana',previousWeek:'Semana anterior',nextWeek:'Semana siguiente',weekNavigation:'Días de la semana',clearSearch:'Borrar búsqueda'},
fr:{offlineTitle:'Mode hors ligne',offlineHelp:'Hors ligne · comment l’activer',offlineReady:'Télécharger pour consulter hors ligne',offlineFile:'Fichier hors ligne ouvert',offlineLoading:'Préparation du mode hors ligne…',offlineDisconnected:'Sans connexion internet',offlineIntro:'Téléchargez le fichier HTML pour consulter le planning hors ligne. Le fichier contient le planning au moment du téléchargement.',offlineReadyHint:'Ouvrez le fichier HTML téléchargé dans un navigateur.',offlineFileHint:'Vous avez ouvert un fichier HTML enregistré. Le planning est disponible sans internet.',offlineLoadingHint:'Enregistrement du site dans le navigateur. Attendez l’indication « Prêt hors ligne ».',offlineUnavailable:'Connectez-vous à internet pour télécharger une copie à jour.',androidTitle:'Android',androidHint:'Dans Chrome, choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ». Téléchargez le fichier HTML pour une consultation hors ligne.',iphoneTitle:'iPhone et iPad',iphoneHint:'Dans Safari, touchez Partager → Sur l’écran d’accueil. Téléchargez le fichier HTML pour une consultation hors ligne.',offlineNote:'Effacer les données du navigateur peut supprimer la copie hors ligne et vos préférences enregistrées.',installApp:'Installer l’application',installed:'Application installée',endsCaption:'avant la fin du cours',startsCaption:'avant le prochain cours',weekSelector:'Choisir une semaine',previousWeek:'Semaine précédente',nextWeek:'Semaine suivante',weekNavigation:'Jours de la semaine',clearSearch:'Effacer la recherche'},
pt:{offlineTitle:'Modo offline',offlineHelp:'Offline · como ativar',offlineReady:'Descarregar para usar offline',offlineFile:'Ficheiro offline aberto',offlineLoading:'A preparar o modo offline…',offlineDisconnected:'Sem ligação à internet',offlineIntro:'Descarrega o ficheiro HTML para consultar o horário offline. O ficheiro contém o horário disponível na altura da transferência.',offlineReadyHint:'Abre o ficheiro HTML descarregado num navegador.',offlineFileHint:'Abriste um ficheiro HTML guardado. O horário está disponível sem internet.',offlineLoadingHint:'A guardar o site no navegador. Aguarda pela indicação «Pronto para uso offline».',offlineUnavailable:'Liga-te à internet para descarregar uma cópia atualizada.',androidTitle:'Android',androidHint:'No Chrome, escolhe «Instalar aplicação» ou «Adicionar ao ecrã principal». Descarrega o HTML para usar offline.',iphoneTitle:'iPhone e iPad',iphoneHint:'No Safari, toca em Partilhar → Adicionar ao ecrã principal. Descarrega o HTML para usar offline.',offlineNote:'Limpar os dados do navegador pode apagar a cópia offline e as preferências guardadas.',installApp:'Instalar aplicação',installed:'Aplicação instalada',endsCaption:'até ao fim da aula',startsCaption:'até à próxima aula',weekSelector:'Escolher semana',previousWeek:'Semana anterior',nextWeek:'Semana seguinte',weekNavigation:'Dias da semana',clearSearch:'Limpar pesquisa'}
};
for(const [lang,dict] of Object.entries(POLISH_I18N))Object.assign(I18N[lang],dict);

Object.assign(I18N.ru,{weekOverview:'Недели',downloaded:'Загрузка файла началась'});
Object.assign(I18N.en,{weekOverview:'Weeks',downloaded:'File download started'});
Object.assign(I18N.es,{weekOverview:'Semanas',downloaded:'Se inició la descarga'});
Object.assign(I18N.fr,{weekOverview:'Semaines',downloaded:'Téléchargement démarré'});
Object.assign(I18N.pt,{weekOverview:'Semanas',downloaded:'Transferência iniciada'});

const DESIGN_I18N={
ru:{workspaceTitle:'Расписание',studentSpace:'СТУДЕНЧЕСКИЙ ПЛАНЕР',yourSpace:'Моё пространство',preferences:'Настройки',campusCity:'БашГАУ · Уфа',semesterLabel:'Осенний семестр · 2026',rightNow:'В реальном времени',backToToday:'К сегодняшнему дню',notesHint:'Всё важное к следующей паре',dayEnd:'На этот день всё',footerNote:'Твой учебный день — под рукой.',weekLoad:'Нагрузка на неделю',classesUnit:'пар за неделю',weekCaption:'С учётом выбранной подгруппы',scheduleNav:'Расписание',groupsNav:'Группы',graphiteTheme:'Графит',firstShort:'1 подгр.',secondShort:'2 подгр.'},
en:{workspaceTitle:'Timetable',studentSpace:'STUDENT PLANNER',yourSpace:'My workspace',preferences:'Preferences',campusCity:'BashGAU · Ufa',semesterLabel:'Autumn semester · 2026',rightNow:'Right now',backToToday:'Back to today',notesHint:'Everything you need for your next class',dayEnd:'That’s all for the day',footerNote:'Your study day, within reach.',weekLoad:'Your week at a glance',classesUnit:'classes this week',weekCaption:'Based on your selected subgroup',scheduleNav:'Timetable',groupsNav:'Groups',graphiteTheme:'Graphite',firstShort:'Group 1',secondShort:'Group 2'},
es:{workspaceTitle:'Horario',studentSpace:'AGENDA ESTUDIANTIL',yourSpace:'Mi espacio',preferences:'Preferencias',campusCity:'BashGAU · Ufá',semesterLabel:'Semestre de otoño · 2026',rightNow:'En este momento',backToToday:'Volver a hoy',notesHint:'Todo listo para la próxima clase',dayEnd:'Eso es todo por hoy',footerNote:'Tu día de clases, siempre a mano.',weekLoad:'Tu semana de un vistazo',classesUnit:'clases esta semana',weekCaption:'Según el subgrupo seleccionado',scheduleNav:'Horario',groupsNav:'Grupos',graphiteTheme:'Grafito',firstShort:'Subgr. 1',secondShort:'Subgr. 2'},
fr:{workspaceTitle:'Planning',studentSpace:'AGENDA ÉTUDIANT',yourSpace:'Mon espace',preferences:'Préférences',campusCity:'BashGAU · Oufa',semesterLabel:'Semestre d’automne · 2026',rightNow:'En ce moment',backToToday:'Revenir à aujourd’hui',notesHint:'Tout pour préparer le prochain cours',dayEnd:'C’est tout pour cette journée',footerNote:'Votre journée de cours, à portée de main.',weekLoad:'Votre semaine en un coup d’œil',classesUnit:'cours cette semaine',weekCaption:'Selon le sous-groupe sélectionné',scheduleNav:'Planning',groupsNav:'Groupes',graphiteTheme:'Graphite',firstShort:'Gr. 1',secondShort:'Gr. 2'},
pt:{workspaceTitle:'Horário',studentSpace:'AGENDA DO ESTUDANTE',yourSpace:'O meu espaço',preferences:'Preferências',campusCity:'BashGAU · Ufa',semesterLabel:'Semestre de outono · 2026',rightNow:'Neste momento',backToToday:'Voltar a hoje',notesHint:'Tudo a postos para a próxima aula',dayEnd:'É tudo para este dia',footerNote:'O teu dia de aulas, sempre à mão.',weekLoad:'A tua semana num relance',classesUnit:'aulas esta semana',weekCaption:'De acordo com o subgrupo selecionado',scheduleNav:'Horário',groupsNav:'Turmas',graphiteTheme:'Grafite',firstShort:'Subgr. 1',secondShort:'Subgr. 2'}
};
for(const [lang,dict] of Object.entries(DESIGN_I18N)){Object.assign(I18N[lang],dict)}

const COMFORT_I18N={"ru":{"support":"Поддержка","supportHint":"Нашли ошибку в расписании или есть предложение? Напишите автору.","copyDetails":"Скопировать данные для обращения","supportPrivacy":"Кнопка копирует только группу, неделю, подгруппу и версию сайта. Отправить их можно самостоятельно.","allGroups":"Вся группа","pinnedGroups":"Закреплённые группы","recentGroups":"Недавние группы","allGroupChoices":"Группы по курсу","groupsFound":"Найдено групп: {n}","groupPinned":"{group} — в быстром доступе","groupUnpinned":"{group} откреплена","filterAll":"Показаны обе подгруппы и общие пары","filterSelected":"{filter} + общие пары","onlyCommonToday":"В этот день все пары общие","noSplitInSource":"В таблице этой группы нет деления на подгруппы","noSubgroupToday":"Для выбранной подгруппы пар нет","savedForGroup":"Выбор сохранён для этой группы","filterSaved":"{filter} — выбор сохранён","filterUnsaved":"Закрепление подгруппы снято","savedFilter":"Сохранено: {filter}","pinSubgroup":"Сохранять выбранную подгруппу","unpinSubgroup":"Не закреплять подгруппу","dataVersion":"Версия расписания: {date}","allGroupsSaved":"Все группы встроены","usingSaved":"Без сети · сохранённые данные","newVersionReady":"Доступна новая версия · обновить","updates":"Изменения расписания","scheduleChanged":"Изменений для {group}: {n}","updateHint":"Сравниваем расписание с версией, которую вы уже открывали на этом устройстве.","noChanges":"Новых изменений нет","firstSnapshot":"После следующего обновления здесь будут видны добавленные, отменённые и перенесённые пары.","added":"Добавлено / новое время","removed":"Убрано / прежнее время","notifyChanges":"Уведомлять об изменениях","notificationsOn":"Включены","notificationsOff":"Выключены","notificationScope":"Изменения проверяются при открытии сайта и пока он открыт. Фоновая доставка при закрытом приложении пока недоступна.","notificationsUnavailable":"Уведомления недоступны. Откройте сайт по HTTPS в поддерживаемом браузере.","notificationsEnabled":"Уведомления включены","notificationsDenied":"Разрешение не выдано. Его можно изменить в настройках сайта в браузере.","displaySettings":"Экран и читаемость","textSize":"Размер текста","textComfortable":"Удобный","textLarge":"Крупный","textComfortableHint":"Крупные подписи и кнопки для телефона","textLargeHint":"Ещё на 15% больше","motionHint":"Анимации учитывают системную настройку «Уменьшение движения». Меню можно закрыть крестиком, касанием фона или свайпом вниз за верхнюю часть.","notInstalled":"Как установить приложение","secureNeeded":"Для установки нужен HTTPS. После настройки домена откройте сайт по https://.","installBrowserHint":"Если кнопки установки нет, откройте меню браузера и выберите «Установить приложение» или «На главный экран». На iPhone используйте Safari → «Поделиться» → «На экран Домой».","installedHere":"Открыто как приложение","searchGroup":"Группа, курс или форма обучения","filterLabel":"Фильтр подгруппы","first":"1-я подгруппа","second":"2-я подгруппа"},"en":{"support":"Support","supportHint":"Found a timetable error or have a suggestion? Contact the author.","copyDetails":"Copy details for support","supportPrivacy":"This copies only your group, week, subgroup and app version. You can then send the details yourself.","allGroups":"Whole group","pinnedGroups":"Pinned groups","recentGroups":"Recent groups","allGroupChoices":"Groups by year","groupsFound":"Groups found: {n}","groupPinned":"{group} added to quick access","groupUnpinned":"{group} unpinned","filterAll":"Showing both subgroups and shared classes","filterSelected":"{filter} + shared classes","onlyCommonToday":"All classes on this day are shared","noSplitInSource":"The source timetable has no subgroup split for this group","noSubgroupToday":"No classes for the selected subgroup","savedForGroup":"Selection saved for this group","filterSaved":"{filter} preference saved","filterUnsaved":"Subgroup preference unpinned","savedFilter":"Saved: {filter}","pinSubgroup":"Remember this subgroup","unpinSubgroup":"Unpin subgroup preference","dataVersion":"Timetable version: {date}","allGroupsSaved":"All groups included","usingSaved":"Offline · saved data","newVersionReady":"New version ready · refresh","updates":"Timetable changes","scheduleChanged":"{n} timetable changes for {group}","updateHint":"We compare the timetable with the version previously opened on this device.","noChanges":"No new changes","firstSnapshot":"After the next update, added, cancelled and moved classes will appear here.","added":"Added / new time","removed":"Removed / previous time","notifyChanges":"Notify me about changes","notificationsOn":"Enabled","notificationsOff":"Disabled","notificationScope":"Changes are checked when the app opens and while it is open. Delivery while the app is closed is not available yet.","notificationsUnavailable":"Notifications unavailable. Open the HTTPS site in a supported browser.","notificationsEnabled":"Notifications enabled","notificationsDenied":"Permission not granted. You can change it in the browser’s site settings.","displaySettings":"Display and readability","textSize":"Text size","textComfortable":"Comfortable","textLarge":"Large","textComfortableHint":"Readable labels and touch controls","textLargeHint":"Another 15% larger","motionHint":"Animations follow the system’s Reduce Motion setting. Close the menu with the cross, by tapping outside or by swiping its top down.","notInstalled":"How to install the app","secureNeeded":"Installation needs HTTPS. Once the domain is configured, open the https:// site.","installBrowserHint":"If no install button appears, use the browser menu → Install app or Add to Home screen. On iPhone use Safari → Share → Add to Home Screen.","installedHere":"Running as an app","searchGroup":"Group, year or study mode","filterLabel":"Subgroup filter","first":"Subgroup 1","second":"Subgroup 2"},"es":{"support":"Ayuda","supportHint":"¿Hay un error en el horario o tienes una sugerencia? Contacta con el autor.","copyDetails":"Copiar detalles para soporte","supportPrivacy":"Solo se copian el grupo, la semana, el subgrupo y la versión del sitio. Puedes enviarlos tú.","allGroups":"Todo el grupo","pinnedGroups":"Grupos fijados","recentGroups":"Grupos recientes","allGroupChoices":"Grupos por curso","groupsFound":"Grupos encontrados: {n}","groupPinned":"{group} añadido al acceso rápido","groupUnpinned":"{group} desfijado","filterAll":"Se muestran ambos subgrupos y las clases comunes","filterSelected":"{filter} + clases comunes","onlyCommonToday":"Todas las clases de este día son comunes","noSplitInSource":"El horario de origen no divide este grupo en subgrupos","noSubgroupToday":"No hay clases para el subgrupo elegido","savedForGroup":"Selección guardada para este grupo","filterSaved":"Preferencia guardada: {filter}","filterUnsaved":"Preferencia del subgrupo desfijada","savedFilter":"Guardado: {filter}","pinSubgroup":"Recordar este subgrupo","unpinSubgroup":"Desfijar preferencia de subgrupo","dataVersion":"Versión del horario: {date}","allGroupsSaved":"Todos los grupos incluidos","usingSaved":"Sin conexión · datos guardados","newVersionReady":"Nueva versión disponible · actualizar","updates":"Cambios del horario","scheduleChanged":"{n} cambios del horario de {group}","updateHint":"Comparamos el horario con la versión abierta antes en este dispositivo.","noChanges":"No hay cambios nuevos","firstSnapshot":"Tras la próxima actualización verás aquí las clases añadidas, canceladas o cambiadas.","added":"Añadida / nueva hora","removed":"Eliminada / hora anterior","notifyChanges":"Avisar de cambios","notificationsOn":"Activadas","notificationsOff":"Desactivadas","notificationScope":"Los cambios se comprueban al abrir el sitio y mientras permanece abierto. Aún no hay avisos con la aplicación cerrada.","notificationsUnavailable":"Avisos no disponibles. Abre el sitio con HTTPS en un navegador compatible.","notificationsEnabled":"Avisos activados","notificationsDenied":"Permiso no concedido. Puedes cambiarlo en los ajustes del sitio del navegador.","displaySettings":"Pantalla y legibilidad","textSize":"Tamaño del texto","textComfortable":"Cómodo","textLarge":"Grande","textComfortableHint":"Textos y botones legibles en el móvil","textLargeHint":"Un 15 % más grande","motionHint":"Las animaciones respetan «Reducir movimiento». Cierra el menú con la cruz, tocando fuera o deslizando su parte superior hacia abajo.","notInstalled":"Cómo instalar la aplicación","secureNeeded":"Se necesita HTTPS para instalar. Tras configurar el dominio, abre el sitio con https://.","installBrowserHint":"Si no aparece el botón, usa el menú del navegador → Instalar aplicación o Añadir a pantalla de inicio. En iPhone: Safari → Compartir → Añadir a pantalla de inicio.","installedHere":"Abierto como aplicación","searchGroup":"Grupo, curso o modalidad","filterLabel":"Filtro de subgrupo","first":"Subgrupo 1","second":"Subgrupo 2"},"fr":{"support":"Assistance","supportHint":"Une erreur dans le planning ou une suggestion ? Contactez l’auteur.","copyDetails":"Copier les détails pour l’assistance","supportPrivacy":"Seuls le groupe, la semaine, le sous-groupe et la version du site sont copiés. Vous pouvez ensuite les envoyer.","allGroups":"Groupe entier","pinnedGroups":"Groupes épinglés","recentGroups":"Groupes récents","allGroupChoices":"Groupes par année","groupsFound":"Groupes trouvés : {n}","groupPinned":"{group} ajouté à l’accès rapide","groupUnpinned":"{group} désépinglé","filterAll":"Les deux sous-groupes et les cours communs sont affichés","filterSelected":"{filter} + cours communs","onlyCommonToday":"Tous les cours de ce jour sont communs","noSplitInSource":"Le planning source ne divise pas ce groupe en sous-groupes","noSubgroupToday":"Aucun cours pour ce sous-groupe","savedForGroup":"Choix enregistré pour ce groupe","filterSaved":"Préférence enregistrée : {filter}","filterUnsaved":"Préférence de sous-groupe désépinglée","savedFilter":"Enregistré : {filter}","pinSubgroup":"Mémoriser ce sous-groupe","unpinSubgroup":"Ne plus épingler le sous-groupe","dataVersion":"Version du planning : {date}","allGroupsSaved":"Tous les groupes inclus","usingSaved":"Hors ligne · données enregistrées","newVersionReady":"Nouvelle version disponible · actualiser","updates":"Modifications du planning","scheduleChanged":"{n} modifications pour {group}","updateHint":"Le planning est comparé à la version déjà ouverte sur cet appareil.","noChanges":"Aucune nouvelle modification","firstSnapshot":"Après la prochaine mise à jour, les cours ajoutés, annulés ou déplacés apparaîtront ici.","added":"Ajouté / nouvel horaire","removed":"Supprimé / ancien horaire","notifyChanges":"M’avertir des modifications","notificationsOn":"Activées","notificationsOff":"Désactivées","notificationScope":"Les modifications sont vérifiées à l’ouverture et tant que le site reste ouvert. L’envoi lorsque l’application est fermée n’est pas encore disponible.","notificationsUnavailable":"Notifications indisponibles. Ouvrez le site HTTPS dans un navigateur compatible.","notificationsEnabled":"Notifications activées","notificationsDenied":"Autorisation non accordée. Vous pouvez la modifier dans les paramètres du site du navigateur.","displaySettings":"Affichage et lisibilité","textSize":"Taille du texte","textComfortable":"Confortable","textLarge":"Grand","textComfortableHint":"Libellés et boutons lisibles sur mobile","textLargeHint":"15 % plus grand","motionHint":"Les animations suivent le réglage « Réduire les animations ». Fermez le menu avec la croix, en touchant l’extérieur ou en faisant glisser le haut vers le bas.","notInstalled":"Installer l’application","secureNeeded":"L’installation nécessite HTTPS. Une fois le domaine configuré, ouvrez le site en https://.","installBrowserHint":"Sans bouton d’installation, utilisez le menu du navigateur → Installer l’application ou Ajouter à l’écran d’accueil. Sur iPhone : Safari → Partager → Sur l’écran d’accueil.","installedHere":"Ouvert en tant qu’application","searchGroup":"Groupe, année ou formation","filterLabel":"Filtre de sous-groupe","first":"Sous-groupe 1","second":"Sous-groupe 2"},"pt":{"support":"Apoio","supportHint":"Encontraste um erro no horário ou tens uma sugestão? Contacta o autor.","copyDetails":"Copiar detalhes para o apoio","supportPrivacy":"Apenas são copiados a turma, a semana, o subgrupo e a versão do site. Podes enviá-los depois.","allGroups":"Toda a turma","pinnedGroups":"Turmas fixadas","recentGroups":"Turmas recentes","allGroupChoices":"Turmas por ano","groupsFound":"Turmas encontradas: {n}","groupPinned":"{group} adicionado ao acesso rápido","groupUnpinned":"{group} desafixada","filterAll":"A mostrar os dois subgrupos e as aulas comuns","filterSelected":"{filter} + aulas comuns","onlyCommonToday":"Todas as aulas deste dia são comuns","noSplitInSource":"O horário de origem não divide esta turma em subgrupos","noSubgroupToday":"Sem aulas para o subgrupo escolhido","savedForGroup":"Escolha guardada para esta turma","filterSaved":"Preferência guardada: {filter}","filterUnsaved":"Preferência do subgrupo desafixada","savedFilter":"Guardado: {filter}","pinSubgroup":"Memorizar este subgrupo","unpinSubgroup":"Desafixar preferência do subgrupo","dataVersion":"Versão do horário: {date}","allGroupsSaved":"Todas as turmas incluídas","usingSaved":"Offline · dados guardados","newVersionReady":"Nova versão disponível · atualizar","updates":"Alterações do horário","scheduleChanged":"{n} alterações no horário de {group}","updateHint":"Comparamos o horário com a versão já aberta neste dispositivo.","noChanges":"Sem novas alterações","firstSnapshot":"Após a próxima atualização, verás aqui as aulas adicionadas, canceladas ou alteradas.","added":"Adicionada / nova hora","removed":"Removida / hora anterior","notifyChanges":"Avisar sobre alterações","notificationsOn":"Ativadas","notificationsOff":"Desativadas","notificationScope":"As alterações são verificadas ao abrir o site e enquanto estiver aberto. Ainda não há envio com a aplicação fechada.","notificationsUnavailable":"Notificações indisponíveis. Abre o site HTTPS num navegador compatível.","notificationsEnabled":"Notificações ativadas","notificationsDenied":"Permissão não concedida. Podes alterá-la nas definições do site no navegador.","displaySettings":"Ecrã e legibilidade","textSize":"Tamanho do texto","textComfortable":"Confortável","textLarge":"Grande","textComfortableHint":"Textos e botões legíveis no telemóvel","textLargeHint":"Mais 15% de tamanho","motionHint":"As animações respeitam «Reduzir movimento». Fecha o menu na cruz, tocando fora ou deslizando a parte superior para baixo.","notInstalled":"Como instalar a aplicação","secureNeeded":"É necessário HTTPS para instalar. Após configurar o domínio, abre o site com https://.","installBrowserHint":"Se o botão não aparecer, usa o menu do navegador → Instalar aplicação ou Adicionar ao ecrã inicial. No iPhone: Safari → Partilhar → Ecrã principal.","installedHere":"Aberto como aplicação","searchGroup":"Turma, ano ou modalidade","filterLabel":"Filtro de subgrupo","first":"Subgrupo 1","second":"Subgrupo 2"}};
for(const [lang,dict] of Object.entries(COMFORT_I18N))Object.assign(I18N[lang],dict);
const EDUCATION_I18N={"ru":{"educationLevel":"Уровень образования","bachelor":"Бакалавриат","master":"Магистратура","searchLevel":"Поиск по всем курсам: {level}","searchAllGroups":"Поиск по всем группам и курсам"},"en":{"educationLevel":"Study level","bachelor":"Bachelor’s","master":"Master’s","searchLevel":"Search across all years: {level}","searchAllGroups":"Search across all groups and years"},"es":{"educationLevel":"Nivel de estudios","bachelor":"Grado","master":"Máster","searchLevel":"Buscar en todos los cursos: {level}","searchAllGroups":"Buscar en todos los grupos y cursos"},"fr":{"educationLevel":"Niveau d’études","bachelor":"Licence","master":"Master","searchLevel":"Recherche dans toutes les années : {level}","searchAllGroups":"Recherche dans tous les groupes et toutes les années"},"pt":{"educationLevel":"Nível de estudos","bachelor":"Licenciatura","master":"Mestrado","searchLevel":"Pesquisar em todos os anos: {level}","searchAllGroups":"Pesquisar em todas as turmas e anos"}};
for(const [lang,dict] of Object.entries(EDUCATION_I18N))Object.assign(I18N[lang],dict);
const APPEARANCE_I18N={"ru":{"themeSettings":"Настройки темы","theme":"Настройки темы","themes":"Настройки темы","graphiteTheme":"Графит","appearanceHint":"Оформление подстраивается под устройство. Цвета и эффекты можно настроить отдельно.","appearanceColors":"Цвета интерфейса","backgroundColor":"Цвет фона","iconsColor":"Цвет иконок","contrastHint":"Текст подстраивается под фон. Слишком близкий к фону цвет иконок корректируется для читаемости.","appearanceEffects":"Эффекты","motionLabel":"Плавные переходы","motionDescription":"Анимация меню и состояний. Системное уменьшение движения имеет приоритет.","glassLabel":"Прозрачность и размытие","glassDescription":"Мягкое стекло на карточках и панелях.","shadowsLabel":"Тени","shadowsDescription":"Лёгкие тени карточек и панелей.","appearanceReset":"Сбросить настройки","appearanceResetDone":"Системное оформление восстановлено","appearanceSaved":"Настройки сохраняются автоматически на этом устройстве.","appearanceMode":"Режим оформления","modeSystem":"Как на телефоне","modeLight":"Светлый","modeDark":"Тёмный","modeCustom":"Свой фон","systemThemeHint":"В системном режиме сайт меняется вместе с темой устройства. Выбор своего фона включает ручной режим.","calendarColor":"Цвет карточек календаря","calendarColorHint":"Применяется к дням недели, переключателю недели и диаграмме.","indicatorSaturation":"Насыщенность и заметность","indicatorSaturationHint":"Отдельный цвет полосок и текущей пары. Ползунок меняет насыщенность, яркость полоски и её толщину; цвет иконок задаётся отдельно.","indicatorColor":"Цвет индикатора"},"en":{"themeSettings":"Appearance settings","theme":"Appearance settings","themes":"Appearance settings","graphiteTheme":"Graphite","appearanceHint":"The appearance adapts to your device. Colors and effects can be adjusted separately.","appearanceColors":"Interface colors","backgroundColor":"Background color","iconsColor":"Icon color","contrastHint":"Text adapts to the background. Icon colors that are too similar are adjusted for readability.","appearanceEffects":"Effects","motionLabel":"Smooth transitions","motionDescription":"Menu and state animations. The system’s reduced motion setting takes priority.","glassLabel":"Transparency and blur","glassDescription":"Subtle glass effects on cards and panels.","shadowsLabel":"Shadows","shadowsDescription":"Light shadows on cards and panels.","appearanceReset":"Reset appearance settings","appearanceResetDone":"System appearance restored","appearanceSaved":"Your settings are saved automatically on this device.","appearanceMode":"Appearance mode","modeSystem":"Follow device theme","modeLight":"Light","modeDark":"Dark","modeCustom":"Custom background","systemThemeHint":"System mode follows your device theme. Choosing a background switches to custom mode.","calendarColor":"Calendar card color","calendarColorHint":"Used for day cards, the week selector and the chart.","indicatorSaturation":"Saturation and emphasis","indicatorSaturationHint":"Independent color for lesson indicators. The slider changes saturation, stripe opacity and width; icon color is separate.","indicatorColor":"Indicator color"},"es":{"themeSettings":"Ajustes de apariencia","theme":"Ajustes de apariencia","themes":"Ajustes de apariencia","graphiteTheme":"Grafito","appearanceHint":"La apariencia se adapta al dispositivo. Puedes ajustar los colores y los efectos por separado.","appearanceColors":"Colores de la interfaz","backgroundColor":"Color del fondo","iconsColor":"Color de los iconos","contrastHint":"El texto se adapta al fondo. Los colores de iconos demasiado similares se ajustan para mejorar la legibilidad.","appearanceEffects":"Efectos","motionLabel":"Transiciones suaves","motionDescription":"Animaciones de menús y estados. Se respeta la opción del sistema de reducir el movimiento.","glassLabel":"Transparencia y desenfoque","glassDescription":"Efecto de cristal sutil en tarjetas y paneles.","shadowsLabel":"Sombras","shadowsDescription":"Sombras suaves en tarjetas y paneles.","appearanceReset":"Restablecer la apariencia","appearanceResetDone":"Apariencia del sistema restablecida","appearanceSaved":"Los ajustes se guardan automáticamente en este dispositivo.","appearanceMode":"Modo de apariencia","modeSystem":"Seguir el tema del dispositivo","modeLight":"Claro","modeDark":"Oscuro","modeCustom":"Fondo personalizado","systemThemeHint":"El modo del sistema sigue el tema del dispositivo. Al elegir un fondo se activa el modo personalizado.","calendarColor":"Color de las tarjetas del calendario","calendarColorHint":"Se aplica a los días, al selector de semana y al gráfico.","indicatorSaturation":"Saturación e intensidad","indicatorSaturationHint":"Color independiente. El control ajusta saturación, opacidad y grosor; los iconos tienen su propio color.","indicatorColor":"Color del indicador"},"fr":{"themeSettings":"Réglages de l’apparence","theme":"Réglages de l’apparence","themes":"Réglages de l’apparence","graphiteTheme":"Graphite","appearanceHint":"L’apparence s’adapte à l’appareil. Les couleurs et les effets restent personnalisables.","appearanceColors":"Couleurs de l’interface","backgroundColor":"Couleur du fond","iconsColor":"Couleur des icônes","contrastHint":"Le texte s’adapte au fond. Les couleurs d’icônes trop proches du fond sont ajustées pour rester lisibles.","appearanceEffects":"Effets","motionLabel":"Transitions fluides","motionDescription":"Animations des menus et des états. Le réglage système de réduction des animations reste prioritaire.","glassLabel":"Transparence et flou","glassDescription":"Un effet de verre discret sur les cartes et les panneaux.","shadowsLabel":"Ombres","shadowsDescription":"Des ombres légères sur les cartes et les panneaux.","appearanceReset":"Réinitialiser l’apparence","appearanceResetDone":"Apparence système rétablie","appearanceSaved":"Les réglages sont enregistrés automatiquement sur cet appareil.","appearanceMode":"Mode d’apparence","modeSystem":"Suivre le thème de l’appareil","modeLight":"Clair","modeDark":"Sombre","modeCustom":"Fond personnalisé","systemThemeHint":"Le mode système suit le thème de l’appareil. Choisir un fond active le mode personnalisé.","calendarColor":"Couleur des cartes du calendrier","calendarColorHint":"Appliquée aux jours, au sélecteur de semaine et au graphique.","indicatorSaturation":"Saturation et intensité","indicatorSaturationHint":"Couleur indépendante. Le curseur ajuste la saturation, l’opacité et l’épaisseur ; les icônes ont leur propre couleur.","indicatorColor":"Couleur de l’indicateur"},"pt":{"themeSettings":"Definições de aparência","theme":"Definições de aparência","themes":"Definições de aparência","graphiteTheme":"Grafite","appearanceHint":"A aparência adapta-se ao dispositivo. As cores e os efeitos podem ser ajustados em separado.","appearanceColors":"Cores da interface","backgroundColor":"Cor do fundo","iconsColor":"Cor dos ícones","contrastHint":"O texto adapta-se ao fundo. As cores dos ícones demasiado próximas do fundo são ajustadas para manter a legibilidade.","appearanceEffects":"Efeitos","motionLabel":"Transições suaves","motionDescription":"Animações de menus e estados. A opção do sistema para reduzir o movimento tem prioridade.","glassLabel":"Transparência e desfoque","glassDescription":"Um efeito de vidro discreto nos cartões e painéis.","shadowsLabel":"Sombras","shadowsDescription":"Sombras suaves nos cartões e painéis.","appearanceReset":"Repor a aparência","appearanceResetDone":"Aparência do sistema reposta","appearanceSaved":"As definições são guardadas automaticamente neste dispositivo.","appearanceMode":"Modo de aparência","modeSystem":"Seguir o tema do dispositivo","modeLight":"Claro","modeDark":"Escuro","modeCustom":"Fundo personalizado","systemThemeHint":"O modo do sistema segue o tema do dispositivo. Ao escolher um fundo, é ativado o modo personalizado.","calendarColor":"Cor dos cartões do calendário","calendarColorHint":"Aplica-se aos dias, ao seletor de semana e ao gráfico.","indicatorSaturation":"Saturação e intensidade","indicatorSaturationHint":"Cor independente. O controlo ajusta saturação, opacidade e espessura; os ícones têm a sua própria cor.","indicatorColor":"Cor do indicador"}};
for(const [lang,dict] of Object.entries(APPEARANCE_I18N))Object.assign(I18N[lang],dict);

const $=id=>document.getElementById(id);
const SERVICE_I18N={"ru":{"freshnessTitle":"Актуальность расписания","dataAsOf":"Данные от {date}","checkCurrent":"Совпадает с опубликованной версией","checkChecking":"Проверяем опубликованную версию…","checkUnknown":"Нажмите, чтобы проверить версию","checkFailed":"Не удалось проверить · повторить","checkOffline":"Без связи · сохранённое расписание","checkFile":"Локальная копия расписания","checkNew":"Доступна новая версия","freshnessSourceLabel":"Источник данных","freshnessSource":"Загруженные таблицы расписания","freshnessPublished":"Дата версии расписания","freshnessLastCheck":"Последняя успешная проверка сайта","notYetChecked":"Проверка ещё не выполнялась","freshnessAppVersion":"Версия приложения","checkNow":"Проверить обновления","freshnessExplanation":"Проверка сравнивает эту копию сайта с опубликованной версией. Изменения в исходных Excel-таблицах появятся здесь после публикации обновления.","checkFileHint":"Для проверки откройте опубликованный сайт с интернетом.","reportIssue":"Сообщить об ошибке","reportHint":"Укажите, что нужно исправить. Данные выбранной пары добавятся автоматически.","reportCategory":"В чём ошибка?","issueTime":"Время или день","issueRoom":"Аудитория или корпус","issueSubgroup":"Подгруппа","issueTeacher":"Преподаватель","issueMissing":"Пара отсутствует или лишняя","issueOther":"Другая ошибка","reportDescription":"Что нужно исправить?","reportPlaceholder":"Например: занятие должно быть у 2-й подгруппы, аудитория 106/6.","reportPreview":"Посмотреть готовое сообщение","reportTelegram":"Открыть сообщение в Telegram","reportCopy":"Скопировать сообщение","reportManualHint":"Откроется чат автора с готовым текстом. Нажмите «Отправить» в Telegram. Если текст не подставился, скопируйте его этой кнопкой.","reportDraftHint":"Черновик сохраняется на этом устройстве. Сообщение отправляете только вы.","reportContext":"Ошибка в расписании БашГАУ","reportCopied":"Сообщение скопировано","reportCopyFailed":"Не удалось скопировать. Выделите текст сообщения вручную.","reportDayContext":"Расписание выбранного дня","reportTypeLabel":"Тип ошибки","backgroundEffect":"Эффект на фоне","effectNone":"Выключено","effectSnow":"Снег","effectWheat":"Колосья","effectIntensity":"Количество частиц","effectHint":"Эффект остаётся за карточками. Останавливается в скрытой вкладке и при уменьшении движения.","effectPaused":"Эффект приостановлен: уменьшение движения","effectPreview":"Предпросмотр","effectOffPreview":"Спокойный фон без частиц"},"en":{"freshnessTitle":"Timetable freshness","dataAsOf":"Data dated {date}","checkCurrent":"Matches the published version","checkChecking":"Checking the published version…","checkUnknown":"Tap to check the version","checkFailed":"Could not check · try again","checkOffline":"Offline · saved timetable","checkFile":"Local timetable copy","checkNew":"A new version is available","freshnessSourceLabel":"Data source","freshnessSource":"Uploaded timetable spreadsheets","freshnessPublished":"Timetable version date","freshnessLastCheck":"Last successful website check","notYetChecked":"Not checked yet","freshnessAppVersion":"App version","checkNow":"Check for updates","freshnessExplanation":"This compares your copy with the published website. Changes to the source Excel spreadsheets appear after a website update is published.","checkFileHint":"Open the published website online to check for updates.","reportIssue":"Report a timetable error","reportHint":"Describe what needs correcting. Details of the selected class are added automatically.","reportCategory":"What is wrong?","issueTime":"Time or day","issueRoom":"Room or building","issueSubgroup":"Subgroup","issueTeacher":"Instructor","issueMissing":"Missing or extra class","issueOther":"Other error","reportDescription":"What should be corrected?","reportPlaceholder":"For example: this class is for subgroup 2, in room 106, building 6.","reportPreview":"Preview the message","reportTelegram":"Open message in Telegram","reportCopy":"Copy message","reportManualHint":"The author’s chat opens with a prepared message. Tap Send in Telegram. If the text does not appear, use the copy button.","reportDraftHint":"Your draft is saved on this device. Only you send the message.","reportContext":"BashGAU timetable error","reportCopied":"Message copied","reportCopyFailed":"Could not copy. Select and copy the message manually.","reportDayContext":"Timetable for the selected day","reportTypeLabel":"Error type","backgroundEffect":"Background effect","effectNone":"Off","effectSnow":"Snow","effectWheat":"Wheat","effectIntensity":"Particle amount","effectHint":"The effect stays behind the cards. It stops in hidden tabs and when reduced motion is enabled.","effectPaused":"Effect paused: reduced motion","effectPreview":"Preview","effectOffPreview":"A calm background without particles"},"es":{"freshnessTitle":"Actualización del horario","dataAsOf":"Datos del {date}","checkCurrent":"Coincide con la versión publicada","checkChecking":"Comprobando la versión publicada…","checkUnknown":"Toca para comprobar la versión","checkFailed":"No se pudo comprobar · reintentar","checkOffline":"Sin conexión · horario guardado","checkFile":"Copia local del horario","checkNew":"Hay una nueva versión","freshnessSourceLabel":"Fuente de los datos","freshnessSource":"Hojas de cálculo del horario","freshnessPublished":"Fecha de la versión del horario","freshnessLastCheck":"Última comprobación correcta del sitio","notYetChecked":"Aún no se ha comprobado","freshnessAppVersion":"Versión de la aplicación","checkNow":"Buscar actualizaciones","freshnessExplanation":"Se compara esta copia con el sitio publicado. Los cambios en las tablas de Excel aparecen después de publicar una actualización del sitio.","checkFileHint":"Abre el sitio publicado con conexión para buscar actualizaciones.","reportIssue":"Informar de un error","reportHint":"Describe qué hay que corregir. Los datos de la clase seleccionada se añaden automáticamente.","reportCategory":"¿Cuál es el error?","issueTime":"Hora o día","issueRoom":"Aula o edificio","issueSubgroup":"Subgrupo","issueTeacher":"Docente","issueMissing":"Clase que falta o sobra","issueOther":"Otro error","reportDescription":"¿Qué hay que corregir?","reportPlaceholder":"Por ejemplo: esta clase es del subgrupo 2, aula 106, edificio 6.","reportPreview":"Ver el mensaje preparado","reportTelegram":"Abrir mensaje en Telegram","reportCopy":"Copiar mensaje","reportManualHint":"Se abrirá el chat del autor con el texto preparado. Pulsa Enviar en Telegram. Si no aparece el texto, usa el botón para copiarlo.","reportDraftHint":"El borrador se guarda en este dispositivo. Solo tú envías el mensaje.","reportContext":"Error en el horario de BashGAU","reportCopied":"Mensaje copiado","reportCopyFailed":"No se pudo copiar. Selecciona y copia el texto manualmente.","reportDayContext":"Horario del día seleccionado","reportTypeLabel":"Tipo de error","backgroundEffect":"Efecto de fondo","effectNone":"Ninguno","effectSnow":"Nieve","effectWheat":"Espigas","effectIntensity":"Cantidad de partículas","effectHint":"El efecto queda detrás de las tarjetas. Se detiene en pestañas ocultas y al reducir el movimiento.","effectPaused":"Efecto pausado: movimiento reducido","effectPreview":"Vista previa","effectOffPreview":"Fondo tranquilo sin partículas"},"fr":{"freshnessTitle":"Actualité de l’emploi du temps","dataAsOf":"Données du {date}","checkCurrent":"Conforme à la version publiée","checkChecking":"Vérification de la version publiée…","checkUnknown":"Touchez pour vérifier la version","checkFailed":"Vérification impossible · réessayer","checkOffline":"Hors ligne · planning enregistré","checkFile":"Copie locale du planning","checkNew":"Une nouvelle version est disponible","freshnessSourceLabel":"Source des données","freshnessSource":"Feuilles de calcul de l’emploi du temps","freshnessPublished":"Date de la version du planning","freshnessLastCheck":"Dernière vérification réussie du site","notYetChecked":"Aucune vérification effectuée","freshnessAppVersion":"Version de l’application","checkNow":"Rechercher les mises à jour","freshnessExplanation":"Cette vérification compare votre copie avec le site publié. Les modifications des tableaux Excel apparaissent après la publication d’une mise à jour du site.","checkFileHint":"Ouvrez le site publié avec une connexion pour vérifier les mises à jour.","reportIssue":"Signaler une erreur","reportHint":"Décrivez la correction nécessaire. Les informations du cours sélectionné sont ajoutées automatiquement.","reportCategory":"Quelle est l’erreur ?","issueTime":"Heure ou jour","issueRoom":"Salle ou bâtiment","issueSubgroup":"Sous-groupe","issueTeacher":"Enseignant","issueMissing":"Cours manquant ou en trop","issueOther":"Autre erreur","reportDescription":"Que faut-il corriger ?","reportPlaceholder":"Par exemple : ce cours concerne le sous-groupe 2, salle 106, bâtiment 6.","reportPreview":"Voir le message préparé","reportTelegram":"Ouvrir le message dans Telegram","reportCopy":"Copier le message","reportManualHint":"La conversation de l’auteur s’ouvre avec le texte préparé. Appuyez sur Envoyer dans Telegram. Si le texte est absent, utilisez le bouton de copie.","reportDraftHint":"Le brouillon est enregistré sur cet appareil. Vous seul envoyez le message.","reportContext":"Erreur dans l’emploi du temps BashGAU","reportCopied":"Message copié","reportCopyFailed":"Copie impossible. Sélectionnez et copiez le message manuellement.","reportDayContext":"Planning du jour sélectionné","reportTypeLabel":"Type d’erreur","backgroundEffect":"Effet d’arrière-plan","effectNone":"Aucun","effectSnow":"Neige","effectWheat":"Épis","effectIntensity":"Nombre de particules","effectHint":"L’effet reste derrière les cartes. Il s’arrête dans les onglets masqués et lorsque les mouvements sont réduits.","effectPaused":"Effet en pause : mouvements réduits","effectPreview":"Aperçu","effectOffPreview":"Un fond calme, sans particules"},"pt":{"freshnessTitle":"Atualização do horário","dataAsOf":"Dados de {date}","checkCurrent":"Corresponde à versão publicada","checkChecking":"A verificar a versão publicada…","checkUnknown":"Toca para verificar a versão","checkFailed":"Não foi possível verificar · tentar de novo","checkOffline":"Sem ligação · horário guardado","checkFile":"Cópia local do horário","checkNew":"Está disponível uma nova versão","freshnessSourceLabel":"Fonte dos dados","freshnessSource":"Folhas de cálculo do horário","freshnessPublished":"Data da versão do horário","freshnessLastCheck":"Última verificação bem-sucedida do site","notYetChecked":"Ainda não foi verificado","freshnessAppVersion":"Versão da aplicação","checkNow":"Procurar atualizações","freshnessExplanation":"Esta verificação compara a tua cópia com o site publicado. As alterações nas tabelas Excel aparecem após a publicação de uma atualização do site.","checkFileHint":"Abre o site publicado com ligação à internet para verificar atualizações.","reportIssue":"Comunicar um erro","reportHint":"Descreve o que deve ser corrigido. Os dados da aula selecionada são adicionados automaticamente.","reportCategory":"Qual é o erro?","issueTime":"Hora ou dia","issueRoom":"Sala ou edifício","issueSubgroup":"Subgrupo","issueTeacher":"Docente","issueMissing":"Aula em falta ou a mais","issueOther":"Outro erro","reportDescription":"O que deve ser corrigido?","reportPlaceholder":"Por exemplo: esta aula é do subgrupo 2, sala 106, edifício 6.","reportPreview":"Ver a mensagem preparada","reportTelegram":"Abrir mensagem no Telegram","reportCopy":"Copiar mensagem","reportManualHint":"A conversa do autor abre com o texto preparado. Toca em Enviar no Telegram. Se o texto não aparecer, usa o botão para copiar.","reportDraftHint":"O rascunho fica guardado neste dispositivo. Só tu envias a mensagem.","reportContext":"Erro no horário da BashGAU","reportCopied":"Mensagem copiada","reportCopyFailed":"Não foi possível copiar. Seleciona e copia a mensagem manualmente.","reportDayContext":"Horário do dia selecionado","reportTypeLabel":"Tipo de erro","backgroundEffect":"Efeito de fundo","effectNone":"Nenhum","effectSnow":"Neve","effectWheat":"Espigas","effectIntensity":"Quantidade de partículas","effectHint":"O efeito fica atrás dos cartões. Para em separadores ocultos e quando o movimento é reduzido.","effectPaused":"Efeito em pausa: movimento reduzido","effectPreview":"Pré-visualização","effectOffPreview":"Fundo tranquilo, sem partículas"}};
for(const [lang,dict] of Object.entries(SERVICE_I18N))Object.assign(I18N[lang],dict);

const THEME_EDITOR_I18N={"ru":{"appearanceView":"Вид","appearancePalette":"Цвета","appearanceDecor":"Эффекты","appearanceDone":"Готово","appearanceResetShort":"Сбросить","appearanceSavedShort":"Сохраняется автоматически","modeDeviceShort":"Устройство","modeLightShort":"Светлый","modeDarkShort":"Тёмный","modeCustomShort":"Свой фон","modeCustomHint":"Выбран свой фон. Чтобы следовать теме телефона, выберите «Устройство».","previewSubject":"Математика","previewLive":"Сейчас","paletteHint":"Выберите образец или свой цвет. Текст сохраняет контраст с фоном.","invalidColor":"Введите цвет в формате #A8BDD8","effectSpeed":"Скорость падения","effectSlow":"Медленно","effectFast":"Быстро","effectLess":"Меньше","effectMore":"Больше","effectMotionLabel":"Движение фона","effectMotionAuto":"Авто","effectMotionAnimated":"Анимация","effectMotionStill":"Статично","effectStaticHint":"Частицы показаны без движения.","effectSystemStaticHint":"В системе включено уменьшение движения. Частицы показаны статично; анимацию можно включить вручную.","effectAnimationHint":"Эффект включён. Настройте количество частиц и скорость.","effectHint":"Эффект фона настраивается отдельно от переходов меню.","motionDescription":"Плавное открытие меню, карточек и переключение разделов.","effectPreview":"Предпросмотр","textExample":"Размер текста","appearanceColors":"Цвета интерфейса"},"en":{"appearanceView":"View","appearancePalette":"Colors","appearanceDecor":"Effects","appearanceDone":"Done","appearanceResetShort":"Reset","appearanceSavedShort":"Saved automatically","modeDeviceShort":"Device","modeLightShort":"Light","modeDarkShort":"Dark","modeCustomShort":"Custom","modeCustomHint":"Using a custom background. Select Device to follow your phone’s theme.","previewSubject":"Mathematics","previewLive":"Now","paletteHint":"Pick a swatch or a custom color. Text keeps its contrast with the background.","invalidColor":"Enter a color such as #A8BDD8","effectSpeed":"Fall speed","effectSlow":"Slow","effectFast":"Fast","effectLess":"Fewer","effectMore":"More","effectMotionLabel":"Background motion","effectMotionAuto":"Auto","effectMotionAnimated":"Animate","effectMotionStill":"Still","effectStaticHint":"Particles are shown without movement.","effectSystemStaticHint":"Reduced motion is enabled on your device. Particles are still; you can enable animation manually.","effectAnimationHint":"The effect is on. Adjust the particle amount and speed.","effectHint":"Background effects are independent of menu transitions.","motionDescription":"Smooth menus, cards and section changes.","effectPreview":"Preview","textExample":"Text size","appearanceColors":"Interface colors"},"es":{"appearanceView":"Vista","appearancePalette":"Colores","appearanceDecor":"Efectos","appearanceDone":"Listo","appearanceResetShort":"Restablecer","appearanceSavedShort":"Se guarda automáticamente","modeDeviceShort":"Sistema","modeLightShort":"Claro","modeDarkShort":"Oscuro","modeCustomShort":"Propio","modeCustomHint":"Fondo personalizado. Elige Sistema para seguir el tema del teléfono.","previewSubject":"Matemáticas","previewLive":"Ahora","paletteHint":"Elige una muestra o un color propio. El texto mantiene el contraste con el fondo.","invalidColor":"Introduce un color como #A8BDD8","effectSpeed":"Velocidad de caída","effectSlow":"Lenta","effectFast":"Rápida","effectLess":"Menos","effectMore":"Más","effectMotionLabel":"Movimiento del fondo","effectMotionAuto":"Auto","effectMotionAnimated":"Animar","effectMotionStill":"Estático","effectStaticHint":"Las partículas se muestran sin movimiento.","effectSystemStaticHint":"El sistema tiene activado el movimiento reducido. Las partículas son estáticas; puedes activar la animación manualmente.","effectAnimationHint":"Efecto activado. Ajusta la cantidad y la velocidad.","effectHint":"El efecto de fondo es independiente de las transiciones del menú.","motionDescription":"Apertura suave de menús, tarjetas y secciones.","effectPreview":"Vista previa","textExample":"Tamaño del texto","appearanceColors":"Colores de la interfaz"},"fr":{"appearanceView":"Vue","appearancePalette":"Couleurs","appearanceDecor":"Effets","appearanceDone":"Terminé","appearanceResetShort":"Réinitialiser","appearanceSavedShort":"Enregistré automatiquement","modeDeviceShort":"Système","modeLightShort":"Clair","modeDarkShort":"Sombre","modeCustomShort":"Personnalisé","modeCustomHint":"Fond personnalisé. Choisissez Système pour suivre le thème du téléphone.","previewSubject":"Mathématiques","previewLive":"En cours","paletteHint":"Choisissez une nuance ou une couleur personnelle. Le texte conserve son contraste.","invalidColor":"Saisissez une couleur comme #A8BDD8","effectSpeed":"Vitesse de chute","effectSlow":"Lente","effectFast":"Rapide","effectLess":"Moins","effectMore":"Plus","effectMotionLabel":"Mouvement du fond","effectMotionAuto":"Auto","effectMotionAnimated":"Animer","effectMotionStill":"Fixe","effectStaticHint":"Les particules sont affichées sans mouvement.","effectSystemStaticHint":"Les mouvements réduits sont activés dans le système. Les particules restent fixes ; vous pouvez activer l’animation manuellement.","effectAnimationHint":"Effet activé. Réglez le nombre de particules et la vitesse.","effectHint":"L’effet de fond est indépendant des transitions du menu.","motionDescription":"Ouverture fluide des menus, cartes et rubriques.","effectPreview":"Aperçu","textExample":"Taille du texte","appearanceColors":"Couleurs de l’interface"},"pt":{"appearanceView":"Aspeto","appearancePalette":"Cores","appearanceDecor":"Efeitos","appearanceDone":"Concluído","appearanceResetShort":"Repor","appearanceSavedShort":"Guardado automaticamente","modeDeviceShort":"Sistema","modeLightShort":"Claro","modeDarkShort":"Escuro","modeCustomShort":"Pessoal","modeCustomHint":"Fundo personalizado. Escolhe Sistema para seguir o tema do telemóvel.","previewSubject":"Matemática","previewLive":"Agora","paletteHint":"Escolhe uma amostra ou uma cor pessoal. O texto mantém o contraste com o fundo.","invalidColor":"Introduz uma cor como #A8BDD8","effectSpeed":"Velocidade de queda","effectSlow":"Lenta","effectFast":"Rápida","effectLess":"Menos","effectMore":"Mais","effectMotionLabel":"Movimento do fundo","effectMotionAuto":"Auto","effectMotionAnimated":"Animar","effectMotionStill":"Estático","effectStaticHint":"As partículas são apresentadas sem movimento.","effectSystemStaticHint":"O movimento reduzido está ativado no sistema. As partículas ficam estáticas; podes ativar a animação manualmente.","effectAnimationHint":"Efeito ativado. Ajusta a quantidade de partículas e a velocidade.","effectHint":"O efeito de fundo é independente das transições do menu.","motionDescription":"Abertura suave de menus, cartões e secções.","effectPreview":"Pré-visualização","textExample":"Tamanho do texto","appearanceColors":"Cores da interface"}};
for(const [lang,dict] of Object.entries(THEME_EDITOR_I18N))Object.assign(I18N[lang],dict);
const TEACHER_SCHEDULE_I18N={"ru":{"forTeachers":"Преподавателям","teacherTimetable":"Расписание преподавателя","teacherIntro":"Найдите себя по фамилии — покажем занятия, группы и аудитории.","teacherScope":"По расписанию групп, добавленных на сайт. Занятия других групп здесь не учитываются.","findTeacher":"Фамилия или инициалы преподавателя","changeTeacher":"Другой преподаватель","teacherRemembered":"Выбор сохранён на этом устройстве","teacherAllWeek":"Вся неделя","teacherWeekCount":"Занятий за неделю: {n}","teacherDayCount":"Занятий в этот день: {n}","teacherNoClasses":"В выбранный день занятий нет","teacherNoWeekClasses":"На этой неделе занятий нет","teacherEmptyHint":"Можно выбрать другую неделю или показать всю неделю.","teacherOpen":"Открыть расписание","teacherSharedStaff":"В исходной ячейке несколько преподавателей. Распределение занятий между ними не уточнено.","teacherOverlap":"Есть одновременные записи","teacherOverlapHint":"В расписании есть другое занятие с пересекающимся временем. Сверьте записи с исходной таблицей.","teacherRoomMissing":"Аудитория не указана","teacherSearchHint":"Можно искать по русскому написанию или латиницей.","teacherDateRange":"{start} — {end}","teacherCurrentWeek":"Текущая неделя и день","teacherChooseHint":"Выберите преподавателя из списка","teacherSourceNote":"Занятия собраны из расписаний групп. Общие занятия с одинаковыми предметом, временем и аудиторией объединены.","teacherMixedSubgroups":"Подгруппы: {n}","teacherScopeShort":"Занятия групп, добавленных на сайт"},"en":{"forTeachers":"For instructors","teacherTimetable":"Instructor timetable","teacherIntro":"Find your name to see your classes, groups and rooms.","teacherScope":"Based on the groups included on this site. Classes with other groups are not included.","findTeacher":"Instructor surname or initials","changeTeacher":"Choose another instructor","teacherRemembered":"Selection saved on this device","teacherAllWeek":"Full week","teacherWeekCount":"Classes this week: {n}","teacherDayCount":"Classes on this day: {n}","teacherNoClasses":"No classes on the selected day","teacherNoWeekClasses":"No classes this week","teacherEmptyHint":"Choose another week or display the full week.","teacherOpen":"Open timetable","teacherSharedStaff":"The source cell names several instructors. It does not specify how classes are assigned to them.","teacherOverlap":"Overlapping entries","teacherOverlapHint":"Another timetable entry overlaps this class. Check the source spreadsheet.","teacherRoomMissing":"Room not specified","teacherSearchHint":"Search in Russian or using Latin letters.","teacherDateRange":"{start} – {end}","teacherCurrentWeek":"Current week and day","teacherChooseHint":"Choose an instructor from the list","teacherSourceNote":"Compiled from group timetables. Shared classes with the same subject, time and room are combined.","teacherMixedSubgroups":"Subgroups: {n}","teacherScopeShort":"Classes for the groups on this site"},"es":{"forTeachers":"Para docentes","teacherTimetable":"Horario del docente","teacherIntro":"Busca tu nombre para ver tus clases, grupos y aulas.","teacherScope":"Según los grupos incluidos en este sitio. No incluye clases con otros grupos.","findTeacher":"Apellido o iniciales del docente","changeTeacher":"Elegir otro docente","teacherRemembered":"Selección guardada en este dispositivo","teacherAllWeek":"Toda la semana","teacherWeekCount":"Clases esta semana: {n}","teacherDayCount":"Clases este día: {n}","teacherNoClasses":"No hay clases el día seleccionado","teacherNoWeekClasses":"No hay clases esta semana","teacherEmptyHint":"Elige otra semana o muestra toda la semana.","teacherOpen":"Ver horario","teacherSharedStaff":"La celda original menciona a varios docentes sin especificar el reparto de las clases.","teacherOverlap":"Entradas simultáneas","teacherOverlapHint":"Otra clase coincide en horario. Comprueba la hoja de cálculo original.","teacherRoomMissing":"Aula no indicada","teacherSearchHint":"Busca en ruso o con letras latinas.","teacherDateRange":"{start} – {end}","teacherCurrentWeek":"Semana y día actuales","teacherChooseHint":"Elige un docente de la lista","teacherSourceNote":"Recopilado de los horarios de los grupos. Las clases compartidas con la misma asignatura, horario y aula se agrupan.","teacherMixedSubgroups":"Subgrupos: {n}","teacherScopeShort":"Clases de los grupos del sitio"},"fr":{"forTeachers":"Pour les enseignants","teacherTimetable":"Planning de l’enseignant","teacherIntro":"Recherchez votre nom pour voir vos cours, groupes et salles.","teacherScope":"Selon les groupes présents sur ce site. Les cours avec d’autres groupes ne sont pas inclus.","findTeacher":"Nom ou initiales de l’enseignant","changeTeacher":"Choisir un autre enseignant","teacherRemembered":"Choix enregistré sur cet appareil","teacherAllWeek":"Toute la semaine","teacherWeekCount":"Cours cette semaine : {n}","teacherDayCount":"Cours ce jour : {n}","teacherNoClasses":"Aucun cours le jour choisi","teacherNoWeekClasses":"Aucun cours cette semaine","teacherEmptyHint":"Choisissez une autre semaine ou affichez toute la semaine.","teacherOpen":"Voir le planning","teacherSharedStaff":"La cellule source mentionne plusieurs enseignants sans préciser la répartition des cours.","teacherOverlap":"Créneaux simultanés","teacherOverlapHint":"Un autre cours chevauche ce créneau. Vérifiez le tableau source.","teacherRoomMissing":"Salle non précisée","teacherSearchHint":"Recherchez en russe ou en caractères latins.","teacherDateRange":"{start} – {end}","teacherCurrentWeek":"Semaine et jour actuels","teacherChooseHint":"Choisissez un enseignant dans la liste","teacherSourceNote":"Créé à partir des plannings des groupes. Les cours communs ayant la même matière, les mêmes horaires et la même salle sont regroupés.","teacherMixedSubgroups":"Sous-groupes : {n}","teacherScopeShort":"Cours des groupes présents sur ce site"},"pt":{"forTeachers":"Para docentes","teacherTimetable":"Horário do docente","teacherIntro":"Procura o teu nome para veres aulas, turmas e salas.","teacherScope":"Segundo as turmas incluídas neste site. As aulas com outras turmas não estão incluídas.","findTeacher":"Apelido ou iniciais do docente","changeTeacher":"Escolher outro docente","teacherRemembered":"Escolha guardada neste dispositivo","teacherAllWeek":"Semana completa","teacherWeekCount":"Aulas esta semana: {n}","teacherDayCount":"Aulas neste dia: {n}","teacherNoClasses":"Sem aulas no dia selecionado","teacherNoWeekClasses":"Sem aulas esta semana","teacherEmptyHint":"Escolhe outra semana ou mostra a semana completa.","teacherOpen":"Ver horário","teacherSharedStaff":"A célula original indica vários docentes sem especificar a distribuição das aulas.","teacherOverlap":"Entradas simultâneas","teacherOverlapHint":"Outra aula coincide com este horário. Verifica a folha de cálculo original.","teacherRoomMissing":"Sala não indicada","teacherSearchHint":"Pesquisa em russo ou com letras latinas.","teacherDateRange":"{start} – {end}","teacherCurrentWeek":"Semana e dia atuais","teacherChooseHint":"Escolhe um docente da lista","teacherSourceNote":"Reunido a partir dos horários das turmas. As aulas partilhadas com a mesma disciplina, horário e sala são agrupadas.","teacherMixedSubgroups":"Subgrupos: {n}","teacherScopeShort":"Aulas das turmas deste site"}};
for(const [lang,dict] of Object.entries(TEACHER_SCHEDULE_I18N))Object.assign(I18N[lang],dict);
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const UPGRADE_I18N={"ru":{"effectAurora":"Сияние","effectWaves":"Волны","effectStars":"Созвездия","effectIntensity":"Интенсивность фона","paletteSaturation":"Насыщенность акцентов","paletteSaturationHint":"Меняет цвет иконок и календаря. Индикатор текущей пары настраивается отдельно.","cardDensity":"Плотность карточек","densityComfort":"Удобно","densityCompact":"Компактно","appearanceUndo":"Отменить","appearanceUndone":"Настройки при открытии восстановлены","pauseBackground":"Приостановить фон","resumeBackground":"Оживить фон","classMinutes":"{n} мин занятий","classBreak":"Перерыв · {n} мин","freeWindow":"Окно · {n} мин","jumpCurrent":"К текущей паре","nextTeachingDay":"Ближайший учебный день","noFurtherLessons":"Дальше в этом семестре занятий нет","copyLesson":"Скопировать пару","teacherLessons":"Пары преподавателя","commonLessons":"Общие пары для всей группы","selectedFilter":"{filter} + общие пары","effectHint":"Фон остаётся за текстом и кнопками. В скрытой вкладке анимация приостанавливается.","motionLabel":"Плавные переходы","motionDescription":"Открытие меню, переключение дней и карточек. Движение фона настраивается отдельно.","indicatorSaturationHint":"0% — серый, 100% — выбранный цвет. Если индикатор сливается с иконками, его оттенок автоматически меняется.","sourceConflictShort":"Пересечение в источнике","checkAhead":"Этот файл новее опубликованного сайта"},"en":{"effectAurora":"Aurora","effectWaves":"Waves","effectStars":"Constellations","effectIntensity":"Background intensity","paletteSaturation":"Accent saturation","paletteSaturationHint":"Adjusts icons and calendar colours. The current-class indicator has separate controls.","cardDensity":"Card spacing","densityComfort":"Comfortable","densityCompact":"Compact","appearanceUndo":"Undo","appearanceUndone":"Settings restored to when you opened this panel","pauseBackground":"Pause background","resumeBackground":"Animate background","classMinutes":"{n} min of classes","classBreak":"Break · {n} min","freeWindow":"Free period · {n} min","jumpCurrent":"Current class","nextTeachingDay":"Next teaching day","noFurtherLessons":"No later classes in this semester","copyLesson":"Copy class","teacherLessons":"Teacher’s classes","commonLessons":"Classes for the whole group","selectedFilter":"{filter} + shared classes","effectHint":"The background stays behind text and buttons. Animation pauses in hidden tabs.","motionLabel":"Smooth transitions","motionDescription":"Menu, day and card transitions. Background motion is controlled separately.","indicatorSaturationHint":"0% is grey; 100% uses your chosen colour. If it blends into the icons, the indicator hue adjusts automatically.","sourceConflictShort":"Source overlap","checkAhead":"This file is newer than the published site"},"es":{"effectAurora":"Aurora","effectWaves":"Ondas","effectStars":"Constelaciones","effectIntensity":"Intensidad del fondo","paletteSaturation":"Saturación de los acentos","paletteSaturationHint":"Ajusta los colores de los iconos y del calendario. El indicador de la clase actual se configura por separado.","cardDensity":"Espaciado de tarjetas","densityComfort":"Cómodo","densityCompact":"Compacto","appearanceUndo":"Deshacer","appearanceUndone":"Se restauró la configuración al abrir este panel","pauseBackground":"Pausar fondo","resumeBackground":"Animar fondo","classMinutes":"{n} min de clases","classBreak":"Descanso · {n} min","freeWindow":"Hora libre · {n} min","jumpCurrent":"Clase actual","nextTeachingDay":"Próximo día de clases","noFurtherLessons":"No hay más clases este semestre","copyLesson":"Copiar clase","teacherLessons":"Clases del docente","commonLessons":"Clases para todo el grupo","selectedFilter":"{filter} + clases comunes","effectHint":"El fondo permanece detrás del texto y los botones. La animación se pausa en pestañas ocultas.","motionLabel":"Transiciones suaves","motionDescription":"Transiciones de menús, días y tarjetas. El movimiento del fondo se controla por separado.","indicatorSaturationHint":"0% es gris; 100% usa el color elegido. Si se confunde con los iconos, el tono del indicador se ajusta automáticamente.","sourceConflictShort":"Solapamiento en la fuente","checkAhead":"Este archivo es más reciente que el sitio publicado"},"fr":{"effectAurora":"Aurore","effectWaves":"Vagues","effectStars":"Constellations","effectIntensity":"Intensité du fond","paletteSaturation":"Saturation des accents","paletteSaturationHint":"Règle les couleurs des icônes et du calendrier. L’indicateur du cours actuel se règle séparément.","cardDensity":"Espacement des cartes","densityComfort":"Confortable","densityCompact":"Compact","appearanceUndo":"Annuler","appearanceUndone":"Réglages restaurés à l’ouverture de ce panneau","pauseBackground":"Mettre le fond en pause","resumeBackground":"Animer le fond","classMinutes":"{n} min de cours","classBreak":"Pause · {n} min","freeWindow":"Créneau libre · {n} min","jumpCurrent":"Cours actuel","nextTeachingDay":"Prochain jour de cours","noFurtherLessons":"Aucun autre cours ce semestre","copyLesson":"Copier le cours","teacherLessons":"Cours de l’enseignant","commonLessons":"Cours pour tout le groupe","selectedFilter":"{filter} + cours communs","effectHint":"Le fond reste derrière le texte et les boutons. L’animation s’arrête dans les onglets masqués.","motionLabel":"Transitions fluides","motionDescription":"Transitions des menus, jours et cartes. Le mouvement du fond se règle séparément.","indicatorSaturationHint":"0 % est gris ; 100 % utilise la couleur choisie. Si elle se confond avec les icônes, la teinte de l’indicateur s’ajuste automatiquement.","sourceConflictShort":"Chevauchement dans la source","checkAhead":"Ce fichier est plus récent que le site publié"},"pt":{"effectAurora":"Aurora","effectWaves":"Ondas","effectStars":"Constelações","effectIntensity":"Intensidade do fundo","paletteSaturation":"Saturação dos destaques","paletteSaturationHint":"Ajusta as cores dos ícones e do calendário. O indicador da aula atual é configurado separadamente.","cardDensity":"Espaçamento dos cartões","densityComfort":"Confortável","densityCompact":"Compacto","appearanceUndo":"Desfazer","appearanceUndone":"Configurações restauradas ao abrir este painel","pauseBackground":"Pausar fundo","resumeBackground":"Animar fundo","classMinutes":"{n} min de aulas","classBreak":"Intervalo · {n} min","freeWindow":"Horário livre · {n} min","jumpCurrent":"Aula atual","nextTeachingDay":"Próximo dia de aulas","noFurtherLessons":"Não há mais aulas neste semestre","copyLesson":"Copiar aula","teacherLessons":"Aulas do professor","commonLessons":"Aulas para toda a turma","selectedFilter":"{filter} + aulas comuns","effectHint":"O fundo fica atrás do texto e dos botões. A animação pausa nas abas ocultas.","motionLabel":"Transições suaves","motionDescription":"Transições de menus, dias e cartões. O movimento do fundo é controlado separadamente.","indicatorSaturationHint":"0% é cinza; 100% usa a cor escolhida. Se ela se confundir com os ícones, o tom do indicador é ajustado automaticamente.","sourceConflictShort":"Sobreposição na fonte","checkAhead":"Este arquivo é mais recente que o site publicado"}};
for(const [code,values] of Object.entries(UPGRADE_I18N))Object.assign(I18N[code],values);
function uiIcon(name){
 const aliases={'🎯':'today','🗓':'week','↗':'share','☰':'menu','👨‍🏫':'teachers','📌':'notes','🔔':'bells','📋':'copy','⬇':'download','◉':'offline'};
 const shapes={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',moon:'<path d="M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13Z"/>',verified:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',flag:'<path d="M5 21V3m0 1c5-4 9 4 14 0v10c-5 4-9-4-14 0"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5M5.5 7a7 7 0 0 1 11.6-2L20 8M4 16l2.9 3A7 7 0 0 0 18.5 17"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4M20 10l-4-1 1-4"/>',wheat:'<path d="M12 22V7m0 0c-4 0-6-3-6-5 4 0 6 2 6 5Zm0 5c-4 0-7-3-7-5 4 0 7 2 7 5Zm0 5c-4 0-7-3-7-5 4 0 7 2 7 5Zm0-10c4 0 6-3 6-5-4 0-6 2-6 5Zm0 5c4 0 7-3 7-5-4 0-7 2-7 5Zm0 5c4 0 7-3 7-5-4 0-7 2-7 5Z"/>',none:'<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4V3Z"/>',support:'<path d="M4 14v-3a8 8 0 0 1 16 0v3M4 11H3v6h4v-6H4Zm16 0h1v6h-4v-6h3Zm0 6c0 3-3 4-8 4"/>',schedule:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 9h18M9 9v12m5-7h3m-3 3h3"/>',groups:'<path d="m3 8 9-5 9 5-9 5-9-5Zm4 3v6l5 3 5-3v-6m4-3v9"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chevronRight:'<path d="m9 5 7 7-7 7"/>',chevronLeft:'<path d="m15 5-7 7 7 7"/>',chevronDown:'<path d="m5 9 7 7 7-7"/>',arrowUpRight:'<path d="M6 18 18 6M6 6h12v12"/>',person:'<circle cx="12" cy="7" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4c-1-1 0-2 1-2h2a4 4 0 0 0 4-4 9 9 0 0 0-9-8Z"/><path d="M7 10h.01M10 6.5h.01M15 7h.01M18 11h.01" stroke-width="3"/>',settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2" fill="var(--bg)"/><circle cx="16" cy="12" r="2" fill="var(--bg)"/><circle cx="10" cy="18" r="2" fill="var(--bg)"/>',today:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',week:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h1m6 0h1m-8 3h1m6 0h1"/>',share:'<path d="M12 15V3m-4 4 4-4 4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',teachers:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m3-15a3 3 0 0 1 0 6m0 3a5 5 0 0 1 3 4v2"/>',notes:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Zm0 0v6h6M8 13h8m-8 4h5"/>',bells:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-9 13h6"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>',offline:'<path d="M7 16a4 4 0 0 1-1-8 6 6 0 0 1 11-1 4.5 4.5 0 0 1 1 9m-10 3 3 3 6-7"/>'};
 return `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">${shapes[aliases[name]||name]||shapes.menu}</svg>`;
}
const read=(key,fallback='')=>{try{return localStorage.getItem(key)??fallback}catch{return fallback}};
const save=(key,value)=>{try{localStorage.setItem(key,String(value))}catch{}};
const del=key=>{try{localStorage.removeItem(key)}catch{}};
const BASE_UTC=Date.UTC(2026,7,31),MAX_WEEK=17,UFATZ='Asia/Yekaterinburg';
const ufaFormatter=new Intl.DateTimeFormat('en-GB',{timeZone:UFATZ,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const ufaClock=()=>Object.fromEntries(ufaFormatter.formatToParts(new Date()).filter(p=>p.type!=='literal').map(p=>[p.type,+p.value]));
const ufaDay=c=>new Date(Date.UTC(c.year,c.month-1,c.day)).getUTCDay();
const THEMES=[['graphite','◐','#171a1f']];
const currentWeek=()=>{const c=ufaClock();return Math.max(1,Math.min(MAX_WEEK,Math.floor((Date.UTC(c.year,c.month-1,c.day)-BASE_UTC)/604800000)+1))};
const today=()=>ufaDay(ufaClock())||7;
const dateOf=(week,day)=>new Date(BASE_UTC+((week-1)*7+day-1)*86400000);
const toMinutes=time=>+time.slice(0,2)*60+ +time.slice(3,5);
const t=(key,vars={})=>String((I18N[state.lang]||I18N.ru)[key]??I18N.ru[key]??key).replace(/\{(\w+)\}/g,(_,id)=>vars[id]??'');
const initialLanguage=read('bashgau_lang_v1');
const initialGroup=window.bgauInitialGroup||read('bash_grp');
const state={lang:I18N[initialLanguage]?initialLanguage:'ru',group:DATA.groups[initialGroup]?initialGroup:'AIP101',week:currentWeek(),day:Math.min(today(),6),subgroup:window.bgauPreviewSubgroup??(window.bgauCuratorGroup||window.bgauSandbox?0:DATA.groups[initialGroup]&&initialGroup!==DATA.personalGroup?(+read('aip_sg')||0):0),groupLock:read('bash_glock'),subgroupLock:+read('bash_sg_lock')||0,theme:'graphite',query:'',groupQuery:'',education:'bachelor',mode:'Очная',course:1,openCard:-1,modal:'',languageChosen:!!I18N[initialLanguage]};
const inPersonalGroup=()=>state.group===DATA.personalGroup;
const clockLabel=()=>t(inPersonalGroup()?'surgutTime':'ufaTime');
for(const [lang,label] of Object.entries({
 ru:'Время Сургута',en:'Surgut time',fr:'Heure de Sourgout',es:'Hora de Surgut',pt:'Hora de Surgut'
})) I18N[lang].surgutTime=label;
// The last selected group remains active; pinned groups are quick access shortcuts.
const localeDate=date=>new Intl.DateTimeFormat(LOCALES[state.lang],{timeZone:'UTC',weekday:'long',day:'numeric',month:'long'}).format(date);
const modeKey=mode=>({'Очная':'fullTime','Очно-заочная':'blended','Заочная':'partTime','Колледж':'college'})[mode]||'fullTime';
const groupInfo=key=>({...DATA.infos[key]||{course:1,mode:'Очная'},education:/^(?:ПРСМ|ПЖПМ|ТОПМ)(?:\s|\()/u.test(DATA.labels[key]||'')?'master':'bachelor'});
const groupsSorted=()=>Object.keys(DATA.groups).map(key=>({key,label:DATA.labels[key]||key,...groupInfo(key)})).sort((a,b)=>a.course-b.course||a.label.localeCompare(b.label,'ru',{numeric:true}));
const subject=row=>state.lang==='ru'||row[12]?DATA.subjects[row[3]]||'':SUBJECT_TRANSLATIONS[state.lang]?.[row[3]]||DATA.subjects[row[3]]||'';
const lessonType=row=>row[12]==='Семинар'&&state.lang==='ru'?'Семинар':t(row[2]?'lecture':'practice');
const teacher=row=>state.lang==='ru'?DATA.teachers[row[5]]||'':TEACHER_TRANSLATIONS[state.lang]?.[row[5]]||DATA.teachers[row[5]]||'';
for(const [lang,text] of Object.entries({
 ru:'Личное расписание доступно при подключении к интернету.',
 en:'Connect to the internet to view the personal timetable.',
 fr:'Connectez-vous à Internet pour consulter l’emploi du temps personnel.',
 es:'Conéctate a internet para consultar el horario personal.',
 pt:'Liga-te à internet para consultar o horário pessoal.'
})) I18N[lang].personalOnline=text;
for(const [lang,account,edit] of [
 ['ru','Аккаунт','Редактировать пару'],['en','Account','Edit class'],['es','Cuenta','Editar clase'],
 ['fr','Compte','Modifier le cours'],['pt','Conta','Editar aula']
])Object.assign(I18N[lang],{cloudAccount:account,editLesson:edit});
for(const [lang,[trafficToday,trafficUsers,trafficVisits]] of Object.entries({
 ru:['Сегодня на сайте','Пользователей','Посещений'],en:['Today on the site','Users','Visits'],
 es:['Hoy en el sitio','Usuarios','Visitas'],fr:['Aujourd’hui sur le site','Utilisateurs','Visites'],
 pt:['Hoje no site','Utilizadores','Visitas']
})) Object.assign(I18N[lang],{trafficToday,trafficUsers,trafficVisits});
const ROOM_I18N={
 en:{location:'Room {room}, building {building}',terms:{'Д/О':'Online','онлайн':'Online','Выезд':'Off-site','Кафедра':'Department','Кафедры':'Departments','с/зал':'Gym'}},
 es:{location:'Aula {room}, edificio {building}',terms:{'Д/О':'En línea','онлайн':'En línea','Выезд':'Fuera del campus','Кафедра':'Departamento','Кафедры':'Departamentos','с/зал':'Gimnasio'}},
 fr:{location:'Salle {room}, bâtiment {building}',terms:{'Д/О':'En ligne','онлайн':'En ligne','Выезд':'Hors campus','Кафедра':'Département','Кафедры':'Départements','с/зал':'Gymnase'}},
 pt:{location:'Sala {room}, edifício {building}',terms:{'Д/О':'Online','онлайн':'Online','Выезд':'Fora do campus','Кафедра':'Departamento','Кафедры':'Departamentos','с/зал':'Ginásio'}}
};
function room(value){
 const raw=String(value??''),dict=ROOM_I18N[state.lang];
 if(!raw||!dict)return raw;
 // Keep room identifiers (including leading zeros and letter suffixes) as printed on campus.
 return raw.replace(/(\d[\p{L}]?\s*\/\s*\d+[\p{L}]?)\s+(?=\d+[\p{L}]?\s*\/)/gu,'$1; ')
  .replace(/(^|[^\p{L}\p{N}\/])(\d+[\p{L}]?)\s*\/\s*(\d+[\p{L}]?)(?![\p{L}\p{N}\/])/gu,(_,prefix,number,building)=>prefix+dict.location.replace('{room}',number).replace('{building}',building))
  .replace(/(^|[^\p{L}\p{N}])(Д\/О|онлайн|Выезд|Кафедры|Кафедра|с\/зал)(?![\p{L}\p{N}])/giu,(_,prefix,term)=>prefix+(dict.terms[Object.keys(dict.terms).find(key=>key.toLowerCase()===term.toLowerCase())]||term));
}
const rowId=row=>[row[0],row[1],row[2],row[3],row[4],row[5],row[7],row[9],row[10],row[8].join(',')].join(':');
const noteKey=row=>'note_'+state.group+'_'+DATA.subjects[row[3]];
const noteValue=row=>inPersonalGroup()?'':read(noteKey(row));
const formatWeek=row=>row[8].join(', ');
function matchingRows(week=state.week,day=state.day,query=state.query,subgroup=state.subgroup){
 const needle=query.trim().toLocaleLowerCase('ru-RU'),selected=validSubgroup(subgroup);
 return (DATA.groups[state.group]||[]).filter(row=>Array.isArray(row[8])&&row[8].some(n=>Number(n)===Number(week))&&
 (!selected||Number(row[7])===0||Number(row[7])===selected)&&
 (needle?`${subject(row)} ${teacher(row)} ${DATA.subjects[row[3]]} ${DATA.teachers[row[5]]} ${room(row[4])} ${row[4]} ${DATA.labels[state.group]}`.toLocaleLowerCase('ru-RU').includes(needle):Number(row[0])===Number(day)))
 .sort((a,b)=>a[0]-b[0]||toMinutes(a[9])-toMinutes(b[9])||a[1]-b[1]||a[7]-b[7]);
}
const privateLayouts=new Map([["mint","Сине-мятная"],["paper","Бумажный планер"],["metro","Табло метро"],["studio","Студия"],["terminal","Терминал"],["magazine","Журнал"],["polar","Полярная"],["signal","Сигнал"],["grid","Мозаика"],["mono","Чёрно-белая"],["orbit","Орбита"]]);
const privateLayoutKey=window.bgauPrivateLayoutKey;
function applyPrivateLayout(id){
 if(!privateLayoutKey || (id!=='standard' && !privateLayouts.has(id)))return;
 save(privateLayoutKey,id);
 if(id==='standard')delete document.documentElement.dataset.privateLayout;
 else document.documentElement.dataset.privateLayout=id;
}
function privateLayoutOptions(){
 if(!privateLayoutKey)return '';
 const selected=document.documentElement.dataset.privateLayout||'standard';
 const choices=[['standard',state.lang==='ru'?'Обычное оформление':'Standard layout'],...privateLayouts];
 return '<div class="theme-control"><h3 class="theme-control-title">'+
  (state.lang==='ru'?'Личные темы':'Personal layouts')+'</h3><div class="private-layout-list">'+
  choices.map(([id,label])=>'<button class="choice" data-action="privateLayout" data-value="'+id+
   '" aria-pressed="'+(selected===id)+'">'+esc(label)+'</button>').join('')+'</div></div>';
}
function renderPrivateDayLabels(){
 if(document.documentElement.dataset.privateLayout!=='mint')return;
 const format=new Intl.DateTimeFormat(LOCALES[state.lang],{weekday:'short',day:'numeric',month:'long',timeZone:'UTC'});
 Array.from($('dayNav').children).forEach((button,index)=>{
  const label=document.createElement('span');
  label.textContent=format.format(dateOf(state.week,index+1));
  label.className='private-day-label';
  button.append(label);
 });
}
function themeApply(){state.theme='graphite';document.documentElement.dataset.theme='graphite';applyAppearance()}
function toast(message){const box=$('toast');box.textContent=message;box.classList.add('on');clearTimeout(toast.timer);toast.timer=setTimeout(()=>box.classList.remove('on'),2100)}
function languageChoices(selected=''){
 return Object.entries(LANGUAGES).map(([code,label])=>`<button class="${code===selected?'on':''}" data-action="setLanguage" data-value="${code}"><span class="language-code" aria-hidden="true">${code.toUpperCase()}</span><span class="language-copy">${esc(label)}<small>${esc(I18N[code].app)}</small></span>${uiIcon('chevronRight')}</button>`).join('');
}
function weekLessonCounts(){
 const slots=Array.from({length:6},()=>new Set());
 const subgroup=validSubgroup(state.subgroup);
 for(const row of DATA.groups[state.group]||[]){
  const day=Number(row[0])-1;
  if(slots[day] && Array.isArray(row[8]) && row[8].some(week=>Number(week)===state.week) &&
   (!subgroup||Number(row[7])===0||Number(row[7])===subgroup))slots[day].add(row[1]);
 }
 return slots.map(day=>day.size);
}
function renderWeekOverview(counts=weekLessonCounts()){
 const max=Math.max(1,...counts),total=counts.reduce((a,b)=>a+b,0);
 $('weekOverviewPanel').innerHTML=`<h3>${esc(t('weekLoad'))}</h3><div class="week-stat"><strong>${total}</strong><span>${esc(t('classesUnit'))}</span></div><div class="week-chart">${counts.map((n,i)=>`<button class="${state.day===i+1?'on':''}" data-action="day" data-value="${i+1}" aria-label="${esc(I18N[state.lang].longDays[i]+', '+t('dayClasses',{n}))}" aria-pressed="${state.day===i+1}"><span class="bar-count">${n}</span><span class="bar" style="--bar:${Math.max(4,Math.round(n/max*64))}px" aria-hidden="true"></span><small>${esc(I18N[state.lang].shortDays[i])}</small></button>`).join('')}</div><p class="week-caption">${esc(t('weekCaption'))}</p>`;
}
let renderedLanguage;
const glassPhone=matchMedia('(max-width:760px)');
let expandedWeek=false;
function positionDay(index){
 const nav=$('dayNav');
 nav.style.setProperty('--day-x',Math.max(0,Math.min(5,index))*100+'%');
 nav.style.setProperty('--glint',25+index*10+'%');
}
function syncGlassWeek(){
 const strip=document.querySelector('.utility-strip');
 if(strip&&!$('toolsToggle')){
  const btn=document.createElement('button');
  btn.id='toolsToggle';btn.type='button';strip.id='scheduleTools';
  btn.setAttribute('aria-controls',strip.id);btn.setAttribute('aria-expanded','false');
  btn.onclick=()=>{
   const open=btn.getAttribute('aria-expanded')!=='true';
   btn.setAttribute('aria-expanded',String(open));
   strip.classList.toggle('tools-open',open);
   if(open&&!reducedMotion())strip.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
  };
  strip.before(btn);
 }
 if($('toolsToggle'))$('toolsToggle').textContent=({ru:'Сервисы и обновления',en:'Tools and updates',es:'Servicios y novedades',fr:'Services et mises à jour',pt:'Serviços e novidades'})[state.lang]||t('menu');
 const nav=$('dayNav'),week=$('footer').querySelector('[data-action="week"]');
 positionDay(state.day-1);
 nav.classList.toggle('expanded',expandedWeek&&glassPhone.matches);
 if(!week)return;
 week.querySelector('span').textContent=glassPhone.matches?({ru:'Неделя',en:'Week',es:'Semana',fr:'Semaine',pt:'Semana'}[state.lang]||t('weekOverview')):t('weekOverview');
 week.setAttribute('aria-expanded',String(expandedWeek&&glassPhone.matches));
 if(!expandedWeek||!glassPhone.matches){
  nav.querySelectorAll('.week-detail').forEach(detail=>{
   detail.parentElement.setAttribute('aria-label',detail.dataset.original);
   detail.remove();
  });
  return;
 }
 const counts=weekLessonCounts();
 nav.querySelectorAll('button').forEach((btn,i)=>{
  const first=matchingRows(state.week,i+1,'')[0]?.[9]||'—';
  let detail=btn.querySelector('.week-detail');
  if(!detail){detail=document.createElement('span');detail.className='week-detail';detail.dataset.original=btn.getAttribute('aria-label')||'';btn.append(detail)}
  detail.textContent=counts[i];
  const time=document.createElement('b');time.textContent=first;detail.append(time);
  btn.setAttribute('aria-label',I18N[state.lang].longDays[i]+', '+t('dayClasses',{n:counts[i]})+', '+first);
 });
}
function toggleGlassWeek(){
 winter.sweep();
 expandedWeek=!expandedWeek;syncGlassWeek();
 if(expandedWeek)$('dayNav').scrollIntoView({block:'nearest',behavior:reducedMotion()?'instant':'smooth'});
}
glassPhone.addEventListener('change',()=>{expandedWeek=false;syncGlassWeek()});
function groupDrops(){
 const title=$('groupButton').querySelector('strong');
 if(!glassPhone.matches||!title||reducedMotion()||!title.animate)return;
 const box=title.getBoundingClientRect(),nav=$('dayNav').getBoundingClientRect();
 if(box.top<0||nav.top>innerHeight)return;
 const letters=Array.from(title.textContent);
 letters.forEach((letter,i)=>{
  if(!letter.trim())return;
  const x=box.left+box.width*(i+.5)/letters.length;
  const drop=document.createElement('span');drop.textContent=letter;
  drop.style.cssText='position:fixed;pointer-events:none;z-index:10000;color:var(--a);font-weight:800;left:'+x+'px;top:'+box.top+'px';
  document.body.append(drop);
  const fall=drop.animate([{transform:'translate(-50%,0)'},{transform:'translate(-50%,'+(nav.top-box.top)+'px) scale(.5,1.3)',opacity:.5}],{duration:320,delay:180+i*28,easing:'ease-in',fill:'both'});
  fall.onfinish=()=>{
   drop.style.cssText='position:fixed;pointer-events:none;z-index:10000;width:18px;height:7px;border-radius:100%;border:1px solid var(--a);left:'+(x-9)+'px;top:'+nav.top+'px';
   fall.cancel();drop.textContent='';
   drop.animate([{transform:'scale(.3)'},{transform:'scale(2.6)',opacity:0}],320).onfinish=()=>drop.remove();
  };
 });
}
function revealGroup(){
 if(!glassPhone.matches||reducedMotion())return;
 const title=$('groupButton').querySelector('strong');
 title?.animate?.([{opacity:0},{opacity:1}],{delay:400,duration:350,fill:'backwards'});
 for(const card of $('cards').querySelectorAll('.lesson-top')){
  const label=document.createElement('span');label.className='subgroup-label';label.textContent=DATA.labels[state.group];card.append(label);
  label.animate([{opacity:0},{opacity:1,offset:.24},{opacity:1,offset:.82},{opacity:0}],{delay:400,duration:2100,fill:'backwards'}).onfinish=()=>label.remove();
 }
}
function render(animate=false){
 $('curatorHome').hidden=!window.bgauCuratorGroup||!!window.bgauStudentPreview;
 if(!$('curatorHome').hidden)$('curatorHome').textContent='Моя группа · '+DATA.labels[window.bgauCuratorGroup];
 $('sandboxAdd').hidden=$('sandboxReminder').hidden=state.group!==window.bgauSandbox;
 $('coffeePreview').hidden=true;
 $('scheduleSpecialActions').hidden=$('curatorHome').hidden&&$('sandboxAdd').hidden&&$('coffeePreview').hidden;
 document.body.classList.toggle('student-preview',!!window.bgauStudentPreview);
 document.body.classList.toggle('personal-view',inPersonalGroup());
 document.body.classList.toggle('has-personal-timetable',Boolean(DATA.personalGroup));
 if(renderedLanguage===undefined)themeApply();
 if(renderedLanguage!==state.lang){
  renderedLanguage=state.lang;
  document.documentElement.lang=state.lang;document.title=t('app');
  document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=uiIcon(el.dataset.icon));
  $('appTitle').textContent=t('workspaceTitle');
  const nav=(action,icon,key,active=false)=>`<button class="nav-item ${active?'active':''}" data-action="${action}" aria-label="${esc(t(key))}">${uiIcon(icon)}<span>${esc(t(key))}</span></button>`;
  $('desktopNav').innerHTML=nav('today','schedule','scheduleNav',true)+nav('groups','groups','groupsNav')+nav('teacherSchedule','teachers','forTeachers')+nav('notes','notes','notes')+nav('bells','clock','bells');
  $('utilityNav').innerHTML=nav('themes','settings','themeSettings')+nav('language','globe','language')+nav('support','support','support')+nav('menu','menu','menu');
  $('searchButton').setAttribute('aria-label',t('search'));$('menuButton').setAttribute('aria-label',t('menu'));$('searchButton').innerHTML=uiIcon('search');$('menuButton').innerHTML=uiIcon('menu');$('searchFieldIcon').innerHTML=uiIcon('search');
 }
 $('eyebrow').textContent=t('campusCity')+' / '+t('week',{n:state.week});
 const weekCounts=weekLessonCounts();
 $('groupButton').innerHTML=`<span class="group-monogram">${uiIcon('groups')}</span><span class="group-copy"><strong>${esc(DATA.labels[state.group])}</strong><small>${esc(t(groupInfo(state.group).education))} · ${esc(t('course',{n:groupInfo(state.group).course}))} · ${esc(t(modeKey(groupInfo(state.group).mode)))}</small></span><span class="chevron">${uiIcon('chevronDown')}</span>`;
 $('groupButton').setAttribute('aria-label',t('chooseGroup')+' · '+DATA.labels[state.group]);
 $('weekLabel').innerHTML=`<span>${esc(t('week',{n:state.week}))}</span><span class="week-type">${esc(t(state.week%2?'odd':'even'))}</span>`;
 $('prevWeek').innerHTML=uiIcon('chevronLeft');$('nextWeek').innerHTML=uiIcon('chevronRight');
 $('subgroups').innerHTML=[[0,'all'],[1,'firstShort'],[2,'secondShort']].map(([n,key])=>`<button data-action="subgroup" data-value="${n}" class="${state.subgroup===n?'on':''}" aria-label="${esc(t(n===1?'first':n===2?'second':'all'))}" aria-pressed="${state.subgroup===n}">${esc(t(key))}</button>`).join('');
 const realWeek=currentWeek(),realDay=today();
 $('dayNav').innerHTML=I18N[state.lang].shortDays.map((label,i)=>{const count=weekCounts[i],isToday=state.week===realWeek&&i+1===realDay;return `<button data-action="day" data-value="${i+1}" class="${state.day===i+1?'on':''} ${isToday?'is-today':''}" aria-pressed="${state.day===i+1}" ${isToday?'aria-current="date"':''} aria-label="${esc(I18N[state.lang].longDays[i])}, ${esc(t('dayClasses',{n:count}))}${isToday?', '+esc(t('today')):''}"><span>${esc(label)}</span><small>${dateOf(state.week,i+1).getUTCDate()}</small>${isToday?'<i class="today-beacon" aria-hidden="true"></i>':''}<span class="day-dots" aria-hidden="true">${'<i></i>'.repeat(count)}</span></button>`}).join('');
 renderPrivateDayLabels();
 $('summaryTitle').textContent=state.query?t('search'):localeDate(dateOf(state.week,state.day));
 $('lessonSearch').placeholder=t('searchPlaceholder');$('lessonSearch').setAttribute('aria-label',t('searchPlaceholder'));
 $('footer').innerHTML=[['today','schedule','today'],['week','week','weekOverview'],['share','share','share'],['menu','menu','menu']].map(([action,icon,label])=>`<button class="${action==='today'&&state.week===realWeek&&state.day===Math.min(realDay,6)&&!state.query?'active':''}" data-action="${action}"><b>${uiIcon(icon)}</b><span>${esc(t(label))}</span></button>`).join('')+'<span class="credit">by csenchis</span>';
 $('prevWeek').disabled=state.week===1;$('nextWeek').disabled=state.week===MAX_WEEK;
 syncGlassWeek();
 $('prevWeek').setAttribute('aria-label',t('previousWeek'));$('nextWeek').setAttribute('aria-label',t('nextWeek'));$('weekLabel').setAttribute('aria-label',t('weekSelector'));
 $('dayNav').setAttribute('aria-label',t('weekNavigation'));$('clearSearchButton').setAttribute('aria-label',t('clearSearch'));$('closeModalButton').setAttribute('aria-label',t('closed'));
 refreshOfflineHint();renderStatus();renderWeekOverview(weekCounts);renderCards(animate);renderUtilities();$('subgroups').setAttribute('aria-label',t('filterLabel'));
}
function renderStatus(){
 const c=ufaClock(),secondsNow=c.hour*3600+c.minute*60+c.second,day=ufaDay(c),rows=day===0?[]:matchingRows(currentWeek(),day,'');
 const live=rows.find(row=>secondsNow>=toMinutes(row[9])*60&&secondsNow<toMinutes(row[10])*60),next=rows.find(row=>toMinutes(row[9])*60>secondsNow);
 let label=t('noToday'),name='',countdown='',caption='',progress=0;
 if(day===0)label=t('dayOff');
 else if(live){label=t('now')+' · '+t('pair',{n:live[1]});name=subject(live);countdown=clockCountdown(toMinutes(live[10])*60-secondsNow);caption=t('endsCaption');progress=Math.max(0,Math.min(100,100*(secondsNow-toMinutes(live[9])*60)/((toMinutes(live[10])-toMinutes(live[9]))*60)))}
 else if(next){label=t('next')+' · '+t('pair',{n:next[1]});name=subject(next);countdown=clockCountdown(toMinutes(next[9])*60-secondsNow);caption=t('startsCaption')}
 else if(rows.length)label=t('finished');
 if(!$('statusLabel'))$('status').innerHTML='<i class="dot"></i><div class="status-text"><b id="statusLabel"></b><span class="status-clock" id="statusClock"></span><div class="countdown-row" id="countdownRow"><strong id="statusCountdown"></strong><span id="statusCaption"></span></div><small id="statusSubject"></small><span class="status-progress" id="statusProgress"><i id="statusProgressValue"></i></span><span class="ufa-time" id="statusUfa"></span></div>';
 $('status').classList.toggle('live',!!live);$('status').classList.toggle('idle',!countdown);$('statusLabel').textContent=label;$('countdownRow').hidden=!countdown;
 $('statusClock').hidden=!!countdown && document.documentElement.dataset.privateLayout!=='mint';$('statusClock').textContent=String(c.hour).padStart(2,'0')+':'+String(c.minute).padStart(2,'0');
 if(document.documentElement.dataset.privateLayout==='mint')$('countdownRow').hidden=true;
 $('statusCountdown').textContent=countdown;$('statusCaption').textContent=caption;$('statusSubject').textContent=name;$('statusSubject').hidden=!name;
 $('statusProgress').hidden=!live;$('statusProgressValue').style.width=progress.toFixed(1)+'%';
 $('statusUfa').textContent=clockLabel()+' · '+String(c.hour).padStart(2,'0')+':'+String(c.minute).padStart(2,'0');
}
const clockCountdown=secs=>String(Math.floor(Math.max(0,secs)/3600)).padStart(2,'0')+':'+String(Math.floor(Math.max(0,secs)%3600/60)).padStart(2,'0')+':'+String(Math.max(0,secs)%60).padStart(2,'0');
let lastCardMarkup='';
function renderCards(animate=false){
 const rows=matchingRows(),c=ufaClock(),minutes=c.hour*60+c.minute,realWeek=currentWeek(),realDay=ufaDay(c);
 $('summaryCount').textContent=t('lessonsCount',{n:new Set(rows.map(row=>row[0]+':'+row[1]+':'+row[9])).size});
 $('agendaEnd').hidden=!rows.length||!!state.query;
 const markup=rows.length?rows.map((row,index)=>{
  const opened=state.openCard===rowId(row),actual=state.week===realWeek&&row[0]===realDay&&!state.query;
  const live=actual&&minutes>=toMinutes(row[9])&&minutes<toMinutes(row[10]);const past=actual&&minutes>=toMinutes(row[10]);
  const conflict=row[11]?.includes(state.week);
  return lessonGap(rows,index)+`<article style="--stagger:${Math.min(index,5)*45}ms" class="card ${row[2]?'lec':'prac'} ${live?'live':''} ${past?'past':''}"><button class="card-button" data-action="expand" data-index="${index}" aria-expanded="${opened}"><span class="time-block"><b>${esc(row[9])}</b><small>${esc(row[10])}</small><span class="pair-no">${esc(t('pair',{n:row[1]}))}</span></span><span class="lesson-body"><span class="lesson-top"><span class="lesson-type">${esc(lessonType(row))}</span><span class="subgroup-label">${esc(row[7]?subgroupName(Number(row[7])):t('allGroups'))}</span>${state.query?`<span class="subgroup-label">${esc(I18N[state.lang].shortDays[row[0]-1])}</span>`:''}${live?`<span class="lesson-live">${esc(t('now'))}</span>`:''}${conflict?`<span class="subgroup-label" title="${esc(t('sourceConflict'))}">⚠ ${esc(t('sourceConflictShort'))}</span>`:''}</span><span class="title">${esc(subject(row))}</span><span class="lesson-meta">${row[4]?`<span>${uiIcon('pin')}${esc(room(row[4]))}</span>`:''}<span>${uiIcon('person')}${esc(teacher(row)||t('noTeacher'))}</span></span></span><span class="card-chevron">${uiIcon('chevronRight')}</span></button>${opened?`<div class="detail"><p>${esc(t('teacher'))}: <b>${esc(teacher(row)||t('noTeacher'))}</b></p><p>${esc(t('weeks'))}: <b>${esc(formatWeek(row))}</b></p>${conflict?`<p>⚠️ ${esc(t('sourceConflict'))}</p>`:''}<label for="noteText">${esc(t('note'))}</label><input id="noteText" data-note-index="${index}" value="${esc(noteValue(row))}" placeholder="${esc(t('notePlaceholder'))}"><div class="lesson-tools"><button data-action="copyLesson" data-index="${index}">${uiIcon('copy')}${esc(t('copyLesson'))}</button>${window.bgauScheduleCloud?.isAdmin()?`<button data-action="editLesson" data-index="${index}">${uiIcon('settings')}${esc(t('editLesson'))}</button>`:''}</div><button class="report-issue" data-action="reportIssue" data-index="${index}">${uiIcon('flag')}${esc(t('reportIssue'))}</button></div>`:''}</article>`;
 }).join(''):`<div class="empty"><span class="empty-icon">${uiIcon('schedule')}</span><strong>${esc(t(state.query?'noSearch':'noLessons'))}</strong><span>${esc(t('noLessonsHint'))}</span>${!state.query?`<button class="primary" data-action="nextTeachingDay">${esc(t('nextTeachingDay'))}</button>`:''}<button class="report-issue" data-action="reportIssue">${uiIcon('flag')}${esc(t('reportIssue'))}</button></div>`;
 const cards=$('cards');if(lastCardMarkup!==markup){lastCardMarkup=markup;cards.classList.toggle('is-changing',animate);cards.innerHTML=markup}
 renderDaySummary(rows);syncJumpToCurrent();
}
let modalCloseTimer=0,returnFocus=null;
const reducedMotion=()=>state.appearance?.motion===false||!document.documentElement.hasAttribute('data-motion-override') && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function syncOverlays(){const locked=!$('modal').hidden||!$('onboard').hidden;document.body.classList.toggle('modal-open',locked);$('appShell').inert=locked;$('footer').inert=locked;if($('jumpCurrent'))$('jumpCurrent').inert=locked;backgroundEffects.sync();syncJumpToCurrent()}
function openModal(kind){
 clearTimeout(modalCloseTimer);const sheet=$('modal').querySelector('.panel');for(const property of ['transform','transition','animation','--sheet-offset'])sheet.style.removeProperty(property);const wasHidden=$('modal').hidden;
 if(wasHidden)returnFocus=document.activeElement;
 if(['themes','accessibility'].includes(kind)&&!['themes','accessibility'].includes(state.modal))state.appearanceAtOpen={...state.appearance};
 state.modal=kind;$('modal').hidden=false;$('modal').classList.remove('is-closing');renderModal();$('modalBody').scrollTop=0;syncOverlays();
 if(kind==='menu'&&window.bgauCoffeePreview&&!window.bgauStudentPreview){
  const coffee=$('coffeePreview').cloneNode(true);
  coffee.removeAttribute('id');coffee.hidden=false;coffee.className='menu-item';
  $('modalBody').append(coffee);
 }
 if(!wasHidden && !reducedMotion() && $('modalBody').animate){
  const body=$('modalBody');
  body.getAnimations().filter(animation=>animation.id==='panel-content').forEach(animation=>animation.cancel());
  body.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],
   {id:'panel-content',duration:210,easing:'cubic-bezier(.22,.78,.22,1)'});
 }
 $('modalTitle').focus({preventScroll:true});
}
function closeModal(){
 $('modal').querySelector('.panel').style.removeProperty('animation');
 state.modal='';clearTimeout(modalCloseTimer);
 const finish=()=>{$('modal').hidden=true;$('modal').classList.remove('is-closing');syncOverlays();if($('onboard').hidden)(returnFocus?.isConnected?returnFocus:$('menuButton')).focus({preventScroll:true})};
 if($('modal').hidden||reducedMotion()){finish();return}
 $('modal').classList.add('is-closing');modalCloseTimer=setTimeout(finish,240);
}
function renderModal(){if(!state.modal)return;const body=$('modalBody'),title=$('modalTitle');$('modal').classList.toggle('teacher-schedule-modal',state.modal==='teacherSchedule');$('modal').classList.toggle('appearance-modal',['themes','accessibility'].includes(state.modal));$('appearanceEditorFooter')?.remove();
 if(state.modal==='coffee'){
  title.textContent='Кофе';
  const mascot=$('coffeeMascot').cloneNode(true);
  mascot.removeAttribute('id');mascot.hidden=false;delete mascot.dataset.motion;
  const play=document.createElement('button');play.type='button';play.className='primary';play.textContent='Проиграть глоток';
  play.disabled=reducedMotion();
  play.onclick=()=>{
   mascot.classList.remove('is-sipping');
   void mascot.offsetWidth;
   mascot.classList.add('is-sipping');
  };
  body.replaceChildren(mascot,play);
  if(!reducedMotion())play.onclick();
  return;
 }
 if(state.modal==='tomorrow'){renderTomorrow();return}
 if(state.modal==='editLesson'){window.bgauScheduleCloud?.renderEditor();return}
 if(state.modal==='teacherSchedule'){renderTeacherSchedule();return}
 if(state.modal==='freshness'){renderFreshness();return}if(state.modal==='report'){renderReport();return}if(state.modal==='support'){renderSupport();return}if(state.modal==='accessibility'){renderAccessibility();return}if(state.modal==='updates'){renderUpdates();return}
 if(state.modal==='menu'){
 title.textContent=t('menu');body.innerHTML=`${location.protocol==='file:'?'':`<a class="menu-item" href="./account.html"><span>${uiIcon('person')}${esc(t('cloudAccount'))}</span><span aria-hidden="true">›</span></a>`}${location.protocol.startsWith('http')?`<a class="menu-item" href="./BashGAU-Android.apk" download><span class="menu-copy">${esc(androidAppLabels[state.lang][0])}<small>${esc(androidAppLabels[state.lang][1])}</small></span><span aria-hidden="true">↓</span></a>`:''}<h3>${esc(t('group'))}</h3><button class="menu-item" data-action="groups"><span>${uiIcon('groups')}${esc(DATA.labels[state.group])}</span><small>${esc(t('change'))} ›</small></button><button class="menu-item" data-action="pinGroup" aria-pressed="${groupPinned()}"><span>${uiIcon('star')}${esc(t(groupPinned()?'unpinGroup':'pinGroup'))}</span><small>${esc(t(groupPinned()?'lockOn':'lockOff'))}</small></button><button class="menu-item" data-action="pinSubgroup" aria-pressed="${subgroupSaved()}"><span class="menu-copy">${esc(t(subgroupSaved()?'unpinSubgroup':'pinSubgroup'))}<small>${esc(subgroupName())} · ${esc(DATA.labels[state.group])}</small></span>${uiIcon('bookmark')}</button><h3>${esc(t('preferences'))}</h3><button class="menu-item" data-action="language"><span>${uiIcon('globe')}${esc(t('changeLanguage'))}</span><small>${esc(LANGUAGES[state.lang])} ›</small></button><button class="menu-item" data-action="themes"><span>${uiIcon('settings')}${esc(t('themeSettings'))}</span><small>${esc(t('graphiteTheme'))} ›</small></button><h3>${esc(t('menu'))}</h3>${[['week','weekOverview','week'],['teacherSchedule','forTeachers','teachers'],['teachers','teachers','teachers'],['notes','notes','notes'],['bells','bells','bells'],['freshness','freshnessTitle','verified'],['reportIssue','reportIssue','flag'],['updates','updates','bells'],['share','share','share'],['copy','copy','copy'],['offline','offlineTitle','offline'],['download','download','download'],['support','support','support']].map(([a,k,icon])=>`<button class="menu-item" data-action="${a}"><span>${uiIcon(icon)} ${esc(t(k))}</span><span>›</span></button>`).join('')}<p class="muted">${esc(t('officialNames'))} ${esc(t('offline'))}.</p>`;return;
 }
 if(state.modal==='offline'){
 if(DATA.personalGroup){title.textContent=t('offlineTitle');body.textContent=t('personalOnline');return}
 title.textContent=t('offlineTitle');body.innerHTML=`<p class="muted">${esc(t('offlineIntro'))}</p><div class="offline-state" id="offlineModalState"></div><section class="offline-platform"><h3>${esc(t('androidTitle'))}</h3><p>${esc(t('androidHint'))}</p></section><section class="offline-platform"><h3>${esc(t('iphoneTitle'))}</h3><p>${esc(t('iphoneHint'))}</p></section>${installPrompt?`<button class="primary" data-action="install">${esc(t('installApp'))}</button>`:`<section class="offline-platform"><h3>${esc(t(window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true?'installedHere':'notInstalled'))}</h3><p>${esc(t(window.isSecureContext?'installBrowserHint':'secureNeeded'))}</p></section>`}<button class="primary" data-action="download">↓ ${esc(t('download'))}</button><p class="muted">${esc(t('offlineNote'))}</p>`;refreshOfflineHint();return;
 }
 if(state.modal==='groups'){
 const info=groupInfo(state.group);if(!state.mode||!groupsSorted().some(g=>g.mode===state.mode)){state.mode=info.mode;state.course=info.course}
 title.textContent=t('chooseGroup');body.innerHTML=`<input class="input" id="groupSearch" type="search" autocomplete="off" aria-label="${esc(t('searchGroup'))}" placeholder="${esc(t('searchGroup'))}" value="${esc(state.groupQuery)}"><div class="row education-tabs" id="educationTabs" role="group" aria-label="${esc(t('educationLevel'))}"></div><div class="row" id="modeTabs"></div><div class="row" id="courseTabs"></div><section class="group-section" id="pinnedGroupChoices"></section><section class="group-section" id="recentGroupChoices"></section><h3 id="allGroupsHeading"></h3><p class="group-results-count" id="groupResultsCount"></p><div class="grid" id="groupChoices"></div>`;renderGroupChoices();return;
 }
 if(state.modal==='language'){
 title.textContent=t('changeLanguage');body.innerHTML=`<div class="lang-grid">${languageChoices(state.lang)}</div>`;return;
 }
 if(state.modal==='themes'){
 renderAppearanceSettings();return;
 }
 if(state.modal==='week'){
 title.textContent=t('chooseWeek');body.innerHTML=`<div class="grid">${Array.from({length:MAX_WEEK},(_,i)=>`<button class="choice ${i+1===state.week?'on':''}" data-action="selectWeek" data-value="${i+1}"><strong>${esc(t('week',{n:i+1}))}</strong><small>${esc(t((i+1)%2?'odd':'even'))}</small><span class="week-choice-range">${esc(semesterDateRange(i+1))}</span></button>`).join('')}</div><button class="primary" data-action="currentWeek">${esc(t('returnCurrent'))}</button>`;return;
 }
 if(state.modal==='teachers'){
 title.textContent=t('teachers');state.teacherQuery='';
 body.innerHTML=`<p class="muted">${esc(t('teachersHint'))}</p><input class="input" id="teacherSearch" type="search" autocomplete="off" placeholder="${esc(t('teacherSearchPlaceholder'))}" aria-label="${esc(t('teacherSearchPlaceholder'))}"><p class="muted" id="teacherCount"></p><div class="teacher-list" id="teacherList"></div>`;
 renderTeacherChoices();return;
 }
 if(state.modal==='notes'){
 title.textContent=t('notes');const prefix='note_'+state.group+'_',items=[];try{for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key?.startsWith(prefix)&&read(key).trim())items.push([key,key.slice(prefix.length),read(key)])}}catch{}
 body.innerHTML=items.length?items.map(([key,name,value])=>`<div class="choice"><strong>${esc(state.lang==='ru'?name:SUBJECT_TRANSLATIONS[state.lang]?.[DATA.subjects.indexOf(name)]||name)}</strong><small>${esc(value)}</small><button class="pill" data-action="deleteNote" data-value="${esc(key)}">${esc(t('delete'))}</button></div>`).join(''):`<p class="muted">${esc(t('notesEmpty'))}</p>`;return;
 }
 if(state.modal==='bells'){
 title.textContent=t('bells');const seen=[...new Map(DATA.groups[state.group].map(row=>[`${row[1]}|${row[9]}|${row[10]}`,row])).values()].sort((a,b)=>toMinutes(a[9])-toMinutes(b[9]));
 body.innerHTML=seen.map(row=>`<div class="choice"><strong>${esc(t('pair',{n:row[1]}))}</strong><small>${esc(row[9])}–${esc(row[10])}</small></div>`).join('');return;
 }

}
function renderGroupChoices(){
 const all=groupsSorted(),levels=['bachelor','master'].filter(level=>all.some(g=>g.education===level));
 if(!levels.includes(state.education))state.education=groupInfo(state.group).education;
 const section=all.filter(g=>g.education===state.education),modes=['Очная','Очно-заочная','Заочная','Колледж'].filter(mode=>section.some(g=>g.mode===mode)),query=state.groupQuery.toLocaleLowerCase('ru-RU').trim();
 if(!modes.includes(state.mode))state.mode=modes[0]||'Очная';
 const courses=[...new Set(section.filter(g=>g.mode===state.mode).map(g=>g.course))].sort((a,b)=>a-b);
 if(!courses.includes(state.course))state.course=courses[0]||1;
 $('educationTabs').hidden=!!query;
 $('educationTabs').innerHTML=levels.map(level=>`<button class="pill ${state.education===level?'on':''}" data-action="education" data-value="${level}" aria-pressed="${state.education===level}">${esc(t(level))}</button>`).join('');
 $('modeTabs').hidden=!!query||modes.length<2;
 $('modeTabs').innerHTML=modes.map(mode=>`<button class="pill ${state.mode===mode?'on':''}" data-action="mode" data-value="${mode}" aria-pressed="${state.mode===mode}">${esc(t(modeKey(mode)))}</button>`).join('');
 $('courseTabs').innerHTML=query?`<span class="muted">${esc(t('searchAllGroups'))}</span>`:courses.map(course=>`<button class="pill ${course===state.course?'on':''}" data-action="course" data-value="${course}" aria-pressed="${course===state.course}">${esc(t('course',{n:course}))}</button>`).join('');
 const normalize=x=>x.toLocaleLowerCase('ru-RU').replace(/[^\p{L}\p{N}]/gu,'');
 const tokens=query.split(/\s+/).map(normalize).filter(Boolean);
 const matches=query?all.filter(g=>{const searchable=normalize(`${g.label} ${g.key} ${g.course} ${t('course',{n:g.course})} ${g.mode} ${t(modeKey(g.mode))} ${t(g.education)} ${I18N.ru[g.education]}`);return tokens.every(token=>searchable.includes(token))}):section.filter(g=>g.mode===state.mode&&g.course===state.course);
 for(const [id,keys,title] of [['pinnedGroupChoices',state.pinned,'pinnedGroups'],['recentGroupChoices',state.recent.filter(key=>!state.pinned.includes(key)),'recentGroups']]){
  const visibleKeys=keys.filter(key=>DATA.groups[key]&&groupInfo(key).education===state.education);
  const el=$(id);el.hidden=!!query||!visibleKeys.length;el.innerHTML=el.hidden?'':`<h3>${esc(t(title))}</h3><div class="grid">${visibleKeys.map(groupChoice).join('')}</div>`;
 }
 $('allGroupsHeading').textContent=t(state.education);$('allGroupsHeading').hidden=!!query;
 $('groupResultsCount').textContent=t('groupsFound',{n:matches.length});
 $('groupChoices').innerHTML=matches.length?matches.map(g=>groupChoice(g.key)).join(''):`<p class="muted">${esc(t('noGroups'))}</p>`;
}

const teacherDirectoryCache=new Map();
const normalizeTeacherText=value=>String(value??'').normalize('NFKC').toLocaleLowerCase('ru-RU').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]/gu,'');
const teacherNameKey=value=>normalizeTeacherText(String(value).trim().replace(/^(?:ст\.\s*преп\.?|доц\.?|проф\.?|асс\.?|преп\.?)\s*/i,''));
function allTeachers(){
 if(teacherDirectoryCache.has(state.lang))return teacherDirectoryCache.get(state.lang);
 const people=new Map();
 for(const [group,rows] of Object.entries(DATA.groups))for(const row of rows){
  const original=DATA.teachers[row[5]]||'';
  if(!original||/^(?:Куратор|Преподаватели|вакансия)/i.test(original))continue;
  const rawNames=original.split(/[,;]/),names=teacher(row).split(/[,;]/);
  rawNames.forEach((rawName,i)=>{
   rawName=rawName.trim();const key=teacherNameKey(rawName);if(!key)return;
   let person=people.get(key);
   if(!person){person={key,name:names[i]?.trim()||rawName,original:rawName,groups:new Set(),subjects:new Set(),originalSubjects:new Set(),searchNames:new Set(),entries:[]};people.set(key,person)}
   person.groups.add(group);person.subjects.add(subject(row));person.originalSubjects.add(DATA.subjects[row[3]]);
   person.searchNames.add(rawName);person.searchNames.add(names[i]?.trim()||rawName);
   for(const translations of Object.values(TEACHER_TRANSLATIONS))person.searchNames.add((translations[row[5]]||'').split(/[,;]/)[i]?.trim()||'');
   person.entries.push({group,row,multipleTeachers:rawNames.length>1});
  });
 }
 const result=[...people.values()].sort((a,b)=>a.original.localeCompare(b.original,'ru',{numeric:true}));teacherDirectoryCache.set(state.lang,result);return result;
}
function teacherMatches(person,query){
 const tokens=String(query||'').trim().split(/\s+/).map(normalizeTeacherText).filter(Boolean);
 const text=normalizeTeacherText([...person.searchNames,...person.subjects,...person.originalSubjects,...[...person.groups].flatMap(key=>[DATA.labels[key],key])].join(' '));
 return tokens.every(token=>text.includes(token));
}
function renderTeacherChoices(){
 const matches=allTeachers().filter(person=>teacherMatches(person,state.teacherQuery));
 $('teacherCount').textContent=t('teacherCount',{n:matches.length});
 $('teacherList').innerHTML=matches.length?matches.map(person=>`<button class="choice teacher-card" data-action="selectTeacherSchedule" data-value="${esc(person.key)}"><strong>${esc(person.name)}</strong><small>${esc([...person.subjects].join(' · '))}</small><span class="teacher-groups">${[...person.groups].sort((a,b)=>(DATA.labels[a]||a).localeCompare(DATA.labels[b]||b,'ru',{numeric:true})).map(key=>`<span>${esc(DATA.labels[key]||key)}</span>`).join('')}</span><small>${esc(t('teacherOpen'))} →</small></button>`).join(''):`<p class="muted">${esc(t('noTeachers'))}</p>`;
}
// A class shared by several groups is one session only if subject, type, day,
// exact time and room agree. Keep each group's subgroup assignment intact.
function teacherSubjectKey(row){
 const value=DATA.subjects[row[3]]||'';
 return normalizeTeacherText(value.replace(/комп\./giu,'компьютерная').replace(/информ\./giu,'информационных'));
}
function teacherSessions(key,week){
 const person=allTeachers().find(person=>person.key===key);if(!person)return [];
 const sessions=new Map();
 for(const entry of person.entries){
  const {group,row,multipleTeachers}=entry;if(!row[8]?.some(n=>Number(n)===Number(week)))continue;
  const roomKey=String(row[4]||'').normalize('NFKC').toLocaleLowerCase('ru-RU').replace(/\s+/g,'');
  const id=JSON.stringify([row[0],row[2],teacherSubjectKey(row),row[9],row[10],roomKey]);
  let session=sessions.get(id);
  if(!session){session={row,groups:new Map(),pairs:new Set(),multipleTeachers:false,sourceConflict:false,overlap:false};sessions.set(id,session)}
  if(!session.groups.has(group))session.groups.set(group,new Set());
  session.groups.get(group).add(Number(row[7]));session.pairs.add(row[1]);
  session.multipleTeachers ||= multipleTeachers;session.sourceConflict ||= row[11]?.includes(Number(week))||false;
 }
 const result=[...sessions.values()].sort((a,b)=>a.row[0]-b.row[0]||toMinutes(a.row[9])-toMinutes(b.row[9])||toMinutes(a.row[10])-toMinutes(b.row[10])||subject(a.row).localeCompare(subject(b.row),LOCALES[state.lang]));
 for(let i=0;i<result.length;i++)for(let j=i+1;j<result.length&&result[j].row[0]===result[i].row[0];j++){
  const a=result[i].row,b=result[j].row;
  if(toMinutes(a[9])<toMinutes(b[10])&&toMinutes(b[9])<toMinutes(a[10]))result[i].overlap=result[j].overlap=true;
 }
 return result;
}
function openTeacherSchedule(key=''){
 if(state.modal!=='teacherSchedule'){
  state.teacherWeek=currentWeek();state.teacherDay=0;state.teacherLookup='';state.teacherKey=read('bash_teacher_schedule_v1');
 }
 if(key&&allTeachers().some(person=>person.key===key)){state.teacherKey=key;save('bash_teacher_schedule_v1',key)}
 if(!allTeachers().some(person=>person.key===state.teacherKey))state.teacherKey='';
 openModal('teacherSchedule');
}
function renderTeacherLookup(){
 const matches=allTeachers().filter(person=>teacherMatches(person,state.teacherLookup));
 $('teacherTimetableCount').textContent=t('teacherCount',{n:matches.length});
 $('teacherTimetableChoices').innerHTML=matches.length?matches.map(person=>`<button class="teacher-pick" data-action="selectTeacherSchedule" data-value="${esc(person.key)}"><strong>${esc(person.name)}</strong>${state.lang!=='ru'?`<small>${esc(person.original)}</small>`:''}<small>${esc([...person.subjects].join(' · '))}</small><small class="teacher-open">${esc(t('teacherOpen'))}${uiIcon('chevronRight')}</small></button>`).join(''):`<div class="empty"><strong>${esc(t('noTeachers'))}</strong><span>${esc(t('teacherSearchHint'))}</span></div>`;
}
function teacherParticipantLabel(subgroups){
 if(subgroups.has(0))return t('allGroups');
 const values=[...subgroups].sort();return values.length===1?subgroupName(values[0]):t('teacherMixedSubgroups',{n:values.join(', ')});
}
function teacherSessionCard(session){
 const row=session.row;
 return `<article class="teacher-lesson ${row[2]?'lec':'prac'}" data-teacher-day="${row[0]}" data-teacher-start="${row[9]}" data-teacher-end="${row[10]}"><div class="teacher-time"><b>${esc(row[9])}</b><span>${esc(row[10])}</span><small>${esc([...session.pairs].sort((a,b)=>a-b).map(n=>t('pair',{n})).join(' / '))}</small></div><div class="teacher-lesson-copy"><div class="lesson-top"><span class="lesson-type">${esc(lessonType(row))}</span><span class="teacher-live-label" hidden>${esc(t('now'))}</span>${session.overlap?`<span class="teacher-overlap">${esc(t('teacherOverlap'))}</span>`:''}</div><strong>${esc(subject(row))}</strong><span class="teacher-room">${uiIcon('pin')}<span>${esc(room(row[4])||t('teacherRoomMissing'))}</span></span><div class="teacher-group-list">${[...session.groups].sort(([a],[b])=>(DATA.labels[a]||a).localeCompare(DATA.labels[b]||b,'ru',{numeric:true})).map(([group,subgroups])=>`<span class="teacher-group-chip">${esc(DATA.labels[group]||group)}<small>${esc(teacherParticipantLabel(subgroups))}</small></span>`).join('')}</div>${session.multipleTeachers?`<p class="teacher-session-note">${esc(t('teacherSharedStaff'))}</p>`:''}${session.sourceConflict?`<p class="teacher-session-note">${esc(t('sourceConflict'))}</p>`:''}${session.overlap?`<p class="teacher-session-note">${esc(t('teacherOverlapHint'))}</p>`:''}</div></article>`;
}
function renderTeacherSchedule(){
 $('modalTitle').textContent=t('forTeachers');
 const person=allTeachers().find(person=>person.key===state.teacherKey),body=$('modalBody');
 if(!person){
  body.innerHTML=`<p class="teacher-lookup-intro">${esc(t('teacherIntro'))}</p><p class="teacher-scope">${esc(t('teacherScope'))}</p><label class="teacher-search-label" for="teacherTimetableSearch">${esc(t('findTeacher'))}</label><input class="input" id="teacherTimetableSearch" type="search" autocomplete="off" spellcheck="false" value="${esc(state.teacherLookup||'')}" placeholder="${esc(t('findTeacher'))}" aria-describedby="teacherSearchHelp"><p class="teacher-search-help" id="teacherSearchHelp">${esc(t('teacherSearchHint'))}</p><p class="teacher-results-count" id="teacherTimetableCount" role="status" aria-live="polite"></p><div class="teacher-pick-list" id="teacherTimetableChoices"></div>`;
  renderTeacherLookup();return;
 }
 const week=Math.max(1,Math.min(MAX_WEEK,Number(state.teacherWeek)||currentWeek()));state.teacherWeek=week;
 const sessions=teacherSessions(person.key,week),day=Number(state.teacherDay)||0,visible=sessions.filter(session=>!day||session.row[0]===day);
 const shortDate=day=>new Intl.DateTimeFormat(LOCALES[state.lang],{day:'numeric',month:'short',timeZone:'UTC'}).format(dateOf(week,day));
 body.innerHTML=`<div class="teacher-profile"><div class="teacher-profile-name"><strong>${esc(person.name)}</strong>${state.lang!=='ru'?`<small>${esc(person.original)}</small>`:''}<small>${esc(t('teacherRemembered'))}</small></div><button class="teacher-small-button" data-action="changeTeacher">${uiIcon('search')}${esc(t('changeTeacher'))}</button></div><p class="teacher-scope">${esc(t('teacherScopeShort'))}</p><div class="teacher-week-tools"><button class="teacher-small-button" data-action="teacherPrevWeek" aria-label="${esc(t('previousWeek'))}" ${week===1?'disabled':''}>${uiIcon('chevronLeft')}</button><div class="teacher-week-picker"><select id="teacherWeekSelect" aria-label="${esc(t('chooseWeek'))}">${Array.from({length:MAX_WEEK},(_,i)=>`<option value="${i+1}" ${i+1===week?'selected':''}>${esc(t('week',{n:i+1}))}</option>`).join('')}</select>${uiIcon('chevronDown')}</div><button class="teacher-small-button" data-action="teacherNextWeek" aria-label="${esc(t('nextWeek'))}" ${week===MAX_WEEK?'disabled':''}>${uiIcon('chevronRight')}</button></div><p class="teacher-date-range">${esc(t('teacherDateRange',{start:shortDate(1),end:shortDate(6)}))} · ${esc(t(week%2?'odd':'even'))}</p><nav class="teacher-daybar" aria-label="${esc(t('weekNavigation'))}"><button class="teacher-all-week" data-action="teacherDay" data-value="0" aria-pressed="${day===0}">${esc(t('teacherAllWeek'))}</button>${I18N[state.lang].shortDays.map((label,i)=>{const n=i+1,count=sessions.filter(item=>item.row[0]===n).length,isToday=week===currentWeek()&&n===today();return `<button data-action="teacherDay" data-value="${n}" aria-pressed="${day===n}" ${isToday?'aria-current="date"':''} aria-label="${esc(I18N[state.lang].longDays[i]+', '+t('dayClasses',{n:count}))}"><span>${esc(label)}</span><b>${dateOf(week,n).getUTCDate()}</b><span class="day-dots" aria-hidden="true">${'<i></i>'.repeat(count)}</span></button>`}).join('')}</nav><div class="teacher-schedule-actions"><p role="status">${esc(t(day?'teacherDayCount':'teacherWeekCount',{n:visible.length}))}</p><div class="teacher-quick-actions"><button class="teacher-small-button" data-action="teacherToday" aria-label="${esc(t('teacherCurrentWeek'))}">${uiIcon('today')}${esc(t('today'))}</button><button class="teacher-small-button" data-action="copyTeacherSchedule">${uiIcon('copy')}${esc(t('copy'))}</button></div></div><div class="teacher-agenda">${visible.length?[...new Set(visible.map(item=>item.row[0]))].map(day=>`<section class="teacher-day-section"><h3>${esc(localeDate(dateOf(week,day)))}</h3>${visible.filter(item=>item.row[0]===day).map(teacherSessionCard).join('')}</section>`).join(''):`<div class="empty">${uiIcon('week')}<strong>${esc(t(day?'teacherNoClasses':'teacherNoWeekClasses'))}</strong>${day?`<span>${esc(localeDate(dateOf(week,day)))}</span>`:''}<span>${esc(t('teacherEmptyHint'))}</span>${day?`<button class="teacher-small-button" data-action="teacherDay" data-value="0">${esc(t('teacherAllWeek'))}</button>`:''}</div>`}</div><p class="teacher-scope teacher-source-note">${esc(t('teacherScope'))} ${esc(t('teacherSourceNote'))}</p>`;
 refreshTeacherLive();
}
function refreshTeacherLive(){
 if(state.modal!=='teacherSchedule'||!state.teacherKey)return;
 const c=ufaClock(),seconds=c.hour*3600+c.minute*60+c.second,day=ufaDay(c),actual=state.teacherWeek===currentWeek();
 document.querySelectorAll('[data-teacher-day]').forEach(card=>{
  const live=actual&&Number(card.dataset.teacherDay)===day&&seconds>=toMinutes(card.dataset.teacherStart)*60&&seconds<toMinutes(card.dataset.teacherEnd)*60;
  card.classList.toggle('is-live',live);card.querySelector('.teacher-live-label').hidden=!live;
 });
}
function updateTeacherSchedule(week,day,focus){
 state.teacherWeek=Math.max(1,Math.min(MAX_WEEK,Number(week)||currentWeek()));state.teacherDay=day;
 renderTeacherSchedule();$('modalBody').scrollTop=0;if(focus)$('modalBody').querySelector(focus)?.focus({preventScroll:true});
}
function teacherScheduleText(){
 const person=allTeachers().find(person=>person.key===state.teacherKey);if(!person)return '';
 const sessions=teacherSessions(person.key,state.teacherWeek).filter(item=>!state.teacherDay||item.row[0]===state.teacherDay);
 return [t('teacherTimetable')+' · '+person.name,t('week',{n:state.teacherWeek}),t('teacherScope'),'',...sessions.map(item=>{const row=item.row;return `${localeDate(dateOf(state.teacherWeek,row[0]))}\n${row[9]}–${row[10]} · ${subject(row)} · ${t(row[2]?'lecture':'practice')}\n${room(row[4])||t('teacherRoomMissing')}\n${[...item.groups].map(([group,subgroups])=>`${DATA.labels[group]} (${teacherParticipantLabel(subgroups)})`).join('; ')}${item.multipleTeachers?'\n'+t('teacherSharedStaff'):''}${item.overlap?'\n'+t('teacherOverlapHint'):''}`}),sessions.length?'':t('teacherNoClasses')].join('\n\n');
}
function selectLanguage(code){if(!I18N[code])return;state.lang=code;state.languageChosen=true;save('bashgau_lang_v1',code);$('onboard').hidden=true;closeModal();render()}
function selectGroup(key){
 if(!DATA.groups[key])return;
 const changed=key!==state.group;
 if(changed)groupDrops();
 state.group=key;
 if(!inPersonalGroup() && !window.bgauStudentPreview && key!==window.bgauSandbox){save('bash_grp',key);rememberRecent(key)}
 state.subgroup=Object.hasOwn(state.subgroupPrefs,key)?validSubgroup(state.subgroupPrefs[key]):0;
 if(!inPersonalGroup() && !window.bgauStudentPreview && state.group!==window.bgauSandbox)save('aip_sg',state.subgroup);
 state.openCard=-1;state.groupQuery='';state.query='';$('lessonSearch').value='';
 if(state.modal)closeModal();render(true);
 if(changed)revealGroup();
}
function toggleLesson(index){
 const row=matchingRows()[index];
 if(!row)return;
 const cards=$('cards');
 const measure=!reducedMotion() && typeof Element.prototype.animate==='function';
 const previous=cards.querySelector('[aria-expanded=true]')?.dataset.index;
 const changed=new Set([previous,String(index)].filter(value=>value!==undefined));
 const heights=new Map();
 if(measure)for(const key of changed){
   const card=cards.querySelector('.card-button[data-index="'+key+'"]')?.closest('.card');
   if(card)heights.set(key,card.getBoundingClientRect().height);
 }
 state.openCard=state.openCard===rowId(row)?-1:rowId(row);
 renderCards();
 for(const [key,from] of heights){
   const card=cards.querySelector('.card-button[data-index="'+key+'"]')?.closest('.card');
   if(!card)continue;
   const to=card.getBoundingClientRect().height;
   if(Math.abs(to-from)>1)card.animate([{height:from+'px',overflow:'clip'},{height:to+'px',overflow:'clip'}],
     {id:'lesson-size',duration:260,easing:'cubic-bezier(.22,.75,.25,1)'});
 }
 cards.querySelector('.card-button[data-index="'+index+'"]')?.focus({preventScroll:true});
}
function revealChoices(){
 const list=$('groupChoices');
 if(!reducedMotion() && list?.animate)list.animate([{opacity:.4,translate:'0 4px'},{opacity:1,translate:'0 0'}],
   {duration:190,easing:'ease-out'});
}
function setDay(day,direction=Math.sign(+day-state.day)){
 if(direction)winter.sweep(-direction);
 expandedWeek=false;state.day=+day;state.openCard=-1;render(false);
 if(!direction||reducedMotion())return;
 const ease='cubic-bezier(.19,.82,.22,1)';
 const animate=(el,x,y,delay)=>{
  if(!el?.animate)return;
  el.getAnimations().filter(a=>a.id==='day-change').forEach(a=>a.cancel());
  el.animate([{opacity:.42,translate:x+'px '+y+'px'},{opacity:1,translate:'0px 0px'}],
   {id:'day-change',duration:360,delay,easing:ease,fill:'backwards'});
 };
 animate($('summaryTitle'),direction*10,0,0);
 $('cards').querySelectorAll('.card,.empty').forEach((el,i)=>animate(el,direction*26,5,Math.min(i,4)*38));
}
function setWeek(week){state.week=Math.max(1,Math.min(MAX_WEEK,+week));state.openCard=-1;render(true)}
function setSubgroup(subgroup){
 state.subgroup=validSubgroup(subgroup);if(!inPersonalGroup() && !window.bgauStudentPreview && state.group!==window.bgauSandbox)save('aip_sg',state.subgroup);state.openCard=-1;
 if(!window.bgauStudentPreview && state.group!==window.bgauSandbox && subgroupSaved()){state.subgroupPrefs[state.group]=state.subgroup;jsonSave('bash_subgroup_prefs_v2',state.subgroupPrefs)}
 render(true);
}
async function copyText(text){try{await navigator.clipboard.writeText(text)}catch{const el=document.createElement('textarea');el.value=text;document.body.append(el);el.select();document.execCommand('copy');el.remove()}toast(t('copied'))}
function scheduleText(){const rows=matchingRows(),date=localeDate(dateOf(state.week,state.day));return `${t('app')} · ${DATA.labels[state.group]} · ${t('week',{n:state.week})} · ${date}\n`+(rows.length?rows.map(row=>`${t('pair',{n:row[1]})} ${row[9]}–${row[10]} · ${subject(row)}${row[7]?` · ${row[7]} ${t('sgShort')}`:''} · ${t('room')}: ${room(row[4])}`).join('\n'):t('noLessons'))}
async function offlineSnapshot(){
 if(DATA.personalGroup||window.bgauSandbox||window.bgauStudentPreview)throw new Error('Personal timetable cannot be exported');
 const copy=document.documentElement.cloneNode(true);delete copy.dataset.privateLayout;copy.querySelector('body').classList.remove('modal-open','animations-paused');
 copy.querySelector('.private-wallpaper')?.remove();
 copy.querySelector('#accountShortcut')?.remove();
 copy.querySelector('.daily-traffic')?.remove();
 copy.querySelectorAll('script[data-online-feature]').forEach(script=>script.remove());
 copy.querySelector('#timetableGate')?.remove();
 let code=copy.querySelector('script:not([src])')?.textContent;
 if(!code){const response=await fetch('./timetable.js');if(!response.ok)throw new Error('Timetable code unavailable');code=await response.text()}
 const source=copy.querySelector('script:not([src])')||document.createElement('script');
 source.textContent=code.replace(/^const DATA=.*$/m,()=>`const DATA=${JSON.stringify(DATA).replace(/</g,'\\u003c')};`);
 if(!source.parentNode)copy.querySelector('body').append(source);
 for(const id of ['modal','onboard'])copy.querySelector('#'+id).hidden=true;
 copy.querySelector('#modal').classList.remove('is-closing');copy.querySelector('#modalBody').innerHTML='';copy.querySelector('#jumpCurrent').hidden=true;copy.querySelector('#appearanceEditorFooter')?.remove();
 for(const id of ['appShell','footer']){const element=copy.querySelector('#'+id);element.removeAttribute('inert');element.hidden=false}
 return '<!DOCTYPE html>\n'+copy.outerHTML;
}
async function download(){
 try{const blob=new Blob([await offlineSnapshot()],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='index.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);toast(t('downloaded'))}
 catch{toast(t('offlineUnavailable'))}
}
let offlineMode=location.protocol==='file:'?'file':'loading',installPrompt=null;
function refreshOfflineHint(){
 const ready=offlineMode==='ready'||offlineMode==='file';
 const key=offlineMode==='file'?'offlineFile':offlineMode==='loading'?'offlineLoading':ready?(navigator.onLine===false?'offlineDisconnected':'offlineReady'):'offlineHelp';
 $('offlineLabel').textContent=t(key);renderFreshnessShortcut();$('offlineShortcut').classList.toggle('ready',ready);$('offlineShortcut').setAttribute('aria-label',t('offlineTitle')+' · '+t(key));
 const detail=$('offlineModalState');if(detail)detail.textContent=t(offlineMode==='file'?'offlineFileHint':offlineMode==='ready'?'offlineReadyHint':offlineMode==='loading'?'offlineLoadingHint':'offlineUnavailable');
}
async function setupOffline(){
 if(location.protocol==='file:'){offlineMode='file';refreshOfflineHint();return}
 if(!window.isSecureContext||!('serviceWorker' in navigator)){offlineMode='unavailable';refreshOfflineHint();return}
 try{
  const registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
  await new Promise((resolve,reject)=>{
   if(registration.active){resolve();return}
   const worker=registration.installing||registration.waiting;if(!worker){reject(new Error('No worker'));return}
   const timeout=setTimeout(()=>reject(new Error('Offline timeout')),15000);
   const changed=()=>{if(worker.state==='activated'){clearTimeout(timeout);worker.removeEventListener('statechange',changed);resolve()}else if(worker.state==='redundant'){clearTimeout(timeout);worker.removeEventListener('statechange',changed);reject(new Error('Offline installation failed'))}};
   worker.addEventListener('statechange',changed);changed();
  });
  offlineMode='ready';notifyScheduleChanges(initialChanges);
 }catch{offlineMode='unavailable'}
 refreshOfflineHint();
}
window.addEventListener('online',refreshOfflineHint);window.addEventListener('offline',refreshOfflineHint);
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;renderInstallButton();if(state.modal==='offline')renderModal()});
window.addEventListener('appinstalled',()=>{installPrompt=null;renderInstallButton();toast(t('installed'));if(state.modal==='offline')renderModal()});
document.addEventListener('click',async event=>{const target=event.target.closest('[data-action]');if(!target)return;const action=target.dataset.action,value=target.dataset.value;
 if((window.bgauStudentPreview || state.group===window.bgauSandbox) && ['notes','reportIssue','copyDiagnostic','copyLesson','copy','share','pinGroup','pinSubgroup','download','install'].includes(action))return;
 if(inPersonalGroup()&&['reportIssue','copy','copyLesson','copyDiagnostic','share','notes'].includes(action))return;
 switch(action){
 case 'menu':openModal('menu');break;case 'close':closeModal();break;case 'groups':{const info=groupInfo(state.group);state.education=info.education;state.mode=info.mode;state.course=info.course;state.groupQuery='';openModal('groups');break}
 case 'education':if(!['bachelor','master'].includes(value))break;state.education=value;state.course=1;renderGroupChoices();revealChoices();$('educationTabs').querySelector(`[data-value="${value}"]`)?.focus({preventScroll:true});break;
 case 'mode':state.mode=value;state.course=groupsSorted().find(g=>g.mode===value&&g.education===state.education)?.course||1;renderGroupChoices();revealChoices();break;
 case 'course':state.course=+value;renderGroupChoices();revealChoices();break;
 case 'selectGroup':selectGroup(value);break;
 case 'setLanguage':selectLanguage(value);break;case 'language':openModal('language');break;
 case 'privateLayout':
  applyPrivateLayout(value);render();renderAppearanceSettings();
  $('modalBody').querySelector('[data-action="privateLayout"][aria-pressed=true]')?.focus({preventScroll:true});
  break;
 case 'readyThemes':toggleReadyThemes();break;case 'applyReadyTheme':applyReadyTheme(value);break;case 'themes':openModal('themes');break;case 'resetAppearance':resetAppearance();break;
 case 'pinGroup':toggleGroupPin();break;
 case 'toggleFavorite':toggleGroupPin(value);break;
 case 'pinSubgroup':toggleSubgroupPin();break;
 case 'support':case 'accessibility':case 'updates':case 'freshness':openModal(action);break;
 case 'checkFreshness':await checkNewVersion(true);if(state.modal==='freshness')$('modalBody').querySelector('.freshness-check:not([disabled])')?.focus({preventScroll:true});break;
 case 'reportIssue':openReport(target.dataset.index);break;
 case 'reportTelegram':if(!$('reportForm').reportValidity())event.preventDefault();else syncReportDraft();break;
 case 'copyReport':await copyReport();break;
 case 'backgroundEffect':updateAppearance('backgroundEffect',value);break;
 case 'appearanceTab':setAppearanceTab(value);break;
 case 'appearanceMode':updateAppearance('mode',value);break;
 case 'appearanceColor':updateAppearance(target.dataset.key,value);break;
 case 'effectMotion':updateAppearance('effectMotion',value);break;
 case 'density':updateAppearance('density',value);break;
 case 'undoAppearance':undoAppearance();break;
 case 'forceMotion':{const force=read('bgau_force_motion')!=='1';save('bgau_force_motion',force?'1':'0');updateAppearance('motion',force||state.appearance.motion);renderAppearanceSettings();break;}
 case 'toggleBackgroundMotion':updateAppearance('effectMotion',state.appearance.effectMotion==='still'||state.appearance.effectMotion==='auto'&&matchMedia('(prefers-reduced-motion: reduce)').matches?'animated':'still');break;
 case 'jumpCurrent':goToday(true);break;
 case 'nextTeachingDay':nextTeachingDay();break;
 case 'copyLesson':{const row=matchingRows()[Number(target.dataset.index)];if(row)await copyText([DATA.labels[state.group],localeDate(dateOf(state.week,row[0])),row[9]+'–'+row[10],subject(row),room(row[4]),teacher(row)].filter(Boolean).join(' · '));break}
 case 'editLesson':window.bgauScheduleCloud?.openEditor(Number(target.dataset.index));break;
 case 'tomorrowNew':
  save('bash_tomorrow_feature_opened','1');
  target.hidden=true;
  openModal('tomorrow');
  returnFocus=$('tomorrowButton');
  break;
 case 'curatorHome':selectGroup(window.bgauCuratorGroup);break;
 case 'sandboxAdd':window.bgauScheduleCloud?.addSandboxLesson();break;
 case 'coffeePreview':if(window.bgauCoffeePreview&&!window.bgauStudentPreview)openModal('coffee');break;
 case 'sandboxReminder':openModal('tomorrow');break;
 case 'tomorrow':openModal('tomorrow');break;
 case 'eveningReminder':await toggleEveningReminder();break;
 case 'notifications':await toggleNotifications();break;
 case 'dismissUpdate':state.updateDismissed=true;if(state.changeDate)save('bash_changes_dismissed_v1',state.changeDate);state.newVersion=false;renderUpdateBanner();break;
 case 'reloadVersion':reloadVersion();break;
 case 'copyDiagnostic':await copyText([t('app'),DATA.labels[state.group],t('week',{n:state.week}),subgroupName(),APP_RELEASE].join(' · '));break;
 case 'prevWeek':setWeek(state.week-1);break;case 'nextWeek':setWeek(state.week+1);break;
 case 'day':setDay(value);break;case 'subgroup':setSubgroup(value);break;
 case 'week':if(glassPhone.matches&&target.closest('#footer'))toggleGlassWeek();else openModal('week');break;case 'selectWeek':setWeek(value);closeModal();break;case 'currentWeek':setWeek(currentWeek());closeModal();break;
 case 'today':goToday();break;
 case 'search':$('searchBox').hidden=!$('searchBox').hidden;if(!$('searchBox').hidden)$('lessonSearch').focus();break;
 case 'clearSearch':state.query='';$('lessonSearch').value='';renderCards(true);$('summaryTitle').textContent=localeDate(dateOf(state.week,state.day));renderFilterSummary();break;
 case 'expand':toggleLesson(Number(target.dataset.index));break;
 case 'share':{const text=scheduleText();if(navigator.share)try{await navigator.share({title:t('app'),text})}catch{}else await copyText(text);break}
 case 'copy':await copyText(scheduleText());break;case 'copyText':await copyText(value);break;
 case 'teacherSchedule':openTeacherSchedule();break;
 case 'selectTeacherSchedule':openTeacherSchedule(value);break;
 case 'changeTeacher':state.teacherKey='';renderTeacherSchedule();$('modalBody').scrollTop=0;$('teacherTimetableSearch').focus({preventScroll:true});break;
 case 'teacherPrevWeek':case 'teacherNextWeek':updateTeacherSchedule(state.teacherWeek+(action==='teacherPrevWeek'?-1:1),state.teacherDay,`[data-action="${action}"]:not([disabled]),#teacherWeekSelect`);break;
 case 'teacherDay':updateTeacherSchedule(state.teacherWeek,Number(value),`.teacher-daybar [data-value="${value}"]`);break;
 case 'teacherToday':updateTeacherSchedule(currentWeek(),today(),'[data-action="teacherToday"]');break;
 case 'copyTeacherSchedule':await copyText(teacherScheduleText());break;
 case 'notes':case 'teachers':case 'bells':case 'offline':openModal(action);break;
 case 'install':if(!installPrompt){openModal('offline');break}if(installPrompt){const prompt=installPrompt;installPrompt=null;try{await prompt.prompt();await prompt.userChoice}catch{}renderInstallButton();if(state.modal==='offline')renderModal()}break;
 case 'deleteNote':del(value);toast(t('deleted'));renderModal();renderCards();break;
 case 'download':download();break;
 }
});
document.addEventListener('input',event=>{if(event.target.id==='lessonSearch'){state.query=event.target.value;state.openCard=-1;renderCards(true);$('summaryTitle').textContent=state.query?t('search'):localeDate(dateOf(state.week,state.day));renderFilterSummary()}
 else if(event.target.id==='groupSearch'){state.groupQuery=event.target.value;renderGroupChoices()}
 else if(event.target.id==='teacherTimetableSearch'){state.teacherLookup=event.target.value;renderTeacherLookup()}
 else if(event.target.id==='teacherSearch'){state.teacherQuery=event.target.value;renderTeacherChoices()}
 else if(event.target.id==='reportDescription'||event.target.id==='reportCategory'){syncReportDraft()}
 else if(event.target.dataset.appearance){updateAppearance(event.target.dataset.appearance,event.target.type==='checkbox'?event.target.checked:event.target.value)}
 else if(event.target.id==='noteText'&&!inPersonalGroup()&&!window.bgauStudentPreview&&state.group!==window.bgauSandbox){const row=matchingRows()[+event.target.dataset.noteIndex];if(row){const value=event.target.value.trim();value?save(noteKey(row),value):del(noteKey(row))}}
});
document.addEventListener('change',event=>{const el=event.target;if(el.id==='teacherWeekSelect'){updateTeacherSchedule(el.value,state.teacherDay,'#teacherWeekSelect');return}if(el.id==='reportCategory')syncReportDraft();if(el.dataset.appearanceHex){const value='#'+el.value.trim().replace(/^#/,'');if(/^#[0-9a-f]{6}$/i.test(value))updateAppearance(el.dataset.appearanceHex,value);else{syncAppearanceControls();toast(t('invalidColor'))}}if(el.dataset.appearance)updateAppearance(el.dataset.appearance,el.type==='checkbox'?el.checked:el.value)});
$('modal').addEventListener('click',event=>{if(event.target===$('modal'))closeModal()});
document.addEventListener('keydown',event=>{
 const overlay=!$('onboard').hidden?$('onboard'):!$('modal').hidden?$('modal'):null;if(!overlay)return;
 if(event.target.matches('[data-action="appearanceTab"]')&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const tabs=['view','colors','effects'],i=tabs.indexOf(state.appearanceTab||'view');const key=event.key==='Home'?'view':event.key==='End'?'effects':tabs[(i+(event.key==='ArrowRight'?1:2))%3];setAppearanceTab(key);$('appearanceTab-'+key).focus();return}
 if(event.key==='Escape'&&overlay===$('modal')){event.preventDefault();closeModal();return}
 if(event.key==='Tab'){const items=[...overlay.querySelectorAll('button:not([disabled]),input,select,textarea,a[href],[tabindex="0"]')].filter(el=>!el.hidden&&el.getClientRects().length);if(!items.length)return;const first=items[0],last=items[items.length-1];if(event.shiftKey&&(document.activeElement===first||!items.includes(document.activeElement))){event.preventDefault();last.focus()}else if(!event.shiftKey&&(document.activeElement===last||!items.includes(document.activeElement))){event.preventDefault();first.focus()}}
});
for(const [lang,[tomorrow,eveningReminder,reminderScope,noClassesTomorrow]] of Object.entries({
 "ru": [
  "Завтра",
  "Вечернее напоминание",
  "С 19:00 по времени расписания, пока сайт открыт.",
  "Завтра пар нет"
 ],
 "en": [
  "Tomorrow",
  "Evening reminder",
  "From 7 pm in the timetable’s time zone while the site is open.",
  "No classes tomorrow"
 ],
 "es": [
  "Mañana",
  "Recordatorio de la tarde",
  "Desde las 19:00, hora local del horario, con el sitio abierto.",
  "Mañana no hay clases"
 ],
 "fr": [
  "Demain",
  "Rappel du soir",
  "Dès 19 h, heure locale de l’emploi du temps, lorsque le site est ouvert.",
  "Pas de cours demain"
 ],
 "pt": [
  "Amanhã",
  "Lembrete da noite",
  "A partir das 19:00, no fuso do horário, com o site aberto.",
  "Amanhã não há aulas"
 ]
})){
 Object.assign(I18N[lang],{tomorrow,eveningReminder,reminderScope,noClassesTomorrow});
}
for(const [lang,[tomorrowNew,enableEveningReminder,openTomorrowClasses]] of Object.entries({"ru":["Новая функция","Включить вечернее напоминание","Открой расписание, чтобы посмотреть пары."],"en":["New feature","Turn on the evening reminder","Open the timetable to see your classes."],"es":["Nueva función","Activar el recordatorio","Abre el horario para ver las clases."],"fr":["Nouveauté","Activer le rappel du soir","Ouvrez l’emploi du temps pour voir les cours."],"pt":["Nova função","Ativar o lembrete","Abra o horário para ver as aulas."]})){
 Object.assign(I18N[lang],{tomorrowNew,enableEveningReminder,openTomorrowClasses});
}
const androidAppLabels={"ru":["Приложение для Android","Отдельное приложение · Android 8.0 и новее"],"en":["Android app","Standalone app · Android 8.0 and later"],"es":["Aplicación para Android","Aplicación independiente · Android 8.0 o posterior"],"fr":["Application Android","Application autonome · Android 8.0 ou ultérieur"],"pt":["Aplicação Android","Aplicação independente · Android 8.0 ou posterior"]};
const APP_RELEASE='2026-12-13.4';
const SITE_UPDATE_DATE='2026-12-06';
const SITE_UPDATE_LABELS={"ru":"Дата обновления сайта","en":"Site update date","fr":"Date de mise à jour du site","es":"Fecha de actualización del sitio","pt":"Data de atualização do site"};
const SCHEDULE_RELEASE=SITE_UPDATE_DATE;
const SUPPORT_LINKS={telegram:'https://t.me/csenchis',max:'https://max.ru/u/f9LHodD0cOLBig0ncSmZu-eTLwPD-Hm-RjLt9f2f7IFpYJJtNziGpqJPshc'};
const jsonRead=(key,fallback)=>{try{return JSON.parse(read(key))??fallback}catch{return fallback}};
const jsonSave=(key,value)=>save(key,JSON.stringify(value));
const validSubgroup=value=>[0,1,2].includes(Number(value))?Number(value):0;
const favoriteGroups=jsonRead('bash_favorite_groups_v2',null);
state.pinned=Array.isArray(favoriteGroups)?[...new Set(favoriteGroups)].filter(key=>DATA.groups[key]):DATA.groups[state.groupLock]?[state.groupLock]:[];
state.recent=jsonRead('bash_recent_groups_v2',[]);
if(!Array.isArray(state.recent))state.recent=[];
state.recent=state.recent.filter(key=>DATA.groups[key]);
state.subgroupPrefs=jsonRead('bash_subgroup_prefs_v2',{});
if(!state.subgroupPrefs||typeof state.subgroupPrefs!=='object'||Array.isArray(state.subgroupPrefs))state.subgroupPrefs={};
if(DATA.groups[read('bash_grp')]&&!read('bash_subgroups_migrated_v2')&&state.subgroupLock){state.subgroupPrefs[state.group]=validSubgroup(state.subgroupLock);jsonSave('bash_subgroup_prefs_v2',state.subgroupPrefs);save('bash_subgroups_migrated_v2','1')}
state.subgroup=Object.hasOwn(state.subgroupPrefs,state.group)?validSubgroup(state.subgroupPrefs[state.group]):validSubgroup(state.subgroup);
state.textSize=read('bash_text_size_v1')==='large'?'large':'comfortable';
const READY_COPY={ru:['Готовые темы','Выберите палитру. Размер текста и эффекты сохранятся.','Новая','Настройки интерфейса','Тема применена'],en:['Ready-made themes','Choose a palette. Text size and effects stay as you set them.','New','Interface settings','Theme applied'],es:['Temas prediseñados','Elige una paleta. Se conservan el tamaño del texto y los efectos.','Nuevo','Ajustes de interfaz','Tema aplicado'],fr:['Thèmes prédéfinis','Choisissez une palette. La taille du texte et les effets sont conservés.','Nouveau','Réglages de l’interface','Thème appliqué'],pt:['Temas prontos','Escolha uma paleta. O tamanho do texto e os efeitos são mantidos.','Novo','Configurações da interface','Tema aplicado']};
function readyText(index){return (READY_COPY[state.lang]||READY_COPY.ru)[index]}
function readyThemeName(p){return p.names[Math.max(0,['ru','en','es','fr','pt'].indexOf(state.lang))]}
function readyThemeMarkup(){return `<button class="ready-launch" data-action="readyThemes" aria-expanded="${!!state.readyThemesOpen}" aria-controls="readyThemeGallery">${uiIcon('palette')}<span><strong>${esc(readyText(0))}</strong><small>${esc(readyText(1))}</small></span>${uiIcon('chevronRight')}</button><section id="readyThemeGallery" ${state.readyThemesOpen?'':'hidden'} aria-label="${esc(readyText(0))}"><div class="ready-grid">${READY_THEMES.map(p=>`<button class="ready-choice" data-action="applyReadyTheme" data-value="${p.id}" aria-pressed="${state.appearance.preset===p.id}" style="--preview-bg:${p.bg};--preview-accent:${p.a};--preview-ink:${colorContrast('#ffffff',p.bg)>colorContrast('#000000',p.bg)?'#ffffff':'#15181d'}"><span class="ready-art" aria-hidden="true"><span class="ready-mini-heading"></span><span class="ready-mini-days"><i></i><i></i><i></i><i></i></span><span class="ready-mini-card"></span></span><span class="ready-label">${esc(readyThemeName(p))}${p.fresh?`<small>${esc(readyText(2))}</small>`:''}</span></button>`).join('')}</div></section>`}
function toggleReadyThemes(){state.readyThemesOpen=!state.readyThemesOpen;const gallery=$('readyThemeGallery');gallery.hidden=!state.readyThemesOpen;document.querySelector('[data-action="readyThemes"]').setAttribute('aria-expanded',String(state.readyThemesOpen));if(state.readyThemesOpen)gallery.querySelector('button')?.focus({preventScroll:true})}
function applyReadyTheme(id){
 const p=READY_THEMES.find(item=>item.id===id);if(!p)return;
 if(id==='liquid')state.appearance.glass=true;
 const colors=id==='graphite'?{background:APPEARANCE_DEFAULTS.background,iconColor:APPEARANCE_DEFAULTS.iconColor,calendarColor:APPEARANCE_DEFAULTS.calendarColor,indicatorColor:APPEARANCE_DEFAULTS.indicatorColor,mode:'system'}:{background:p.bg,iconColor:p.icon||p.a,calendarColor:p.a,indicatorColor:p.indicator,mode:'custom'};
 state.appearance=normalizeAppearance({...state.appearance,...colors,preset:id,paletteSaturation:100,indicatorSaturation:100});jsonSave('bash_appearance_v1',state.appearance);themeApply();
 const scroll=$('modalBody').scrollTop;renderAppearanceSettings();$('modalBody').scrollTop=scroll;document.querySelector(`[data-action="applyReadyTheme"][data-value="${id}"]`)?.focus({preventScroll:true});toast(readyText(4));
}

function applyAppearance(){
 const root=document.documentElement,p=state.appearance||APPEARANCE_DEFAULTS;
 root.toggleAttribute('data-liquid',p.preset==='liquid'&&p.glass);
 root.toggleAttribute('data-clear-glass',read('bgau_clear_glass')==='1');
 const {light,values}=schedulePalette(p);
 for(const [key,value] of Object.entries(values))root.style.setProperty(key,value);
 root.style.colorScheme=light?'light':'dark';root.dataset.density=p.density;root.dataset.colorMode=p.mode;root.dataset.motion=p.motion?'on':'off';root.toggleAttribute('data-motion-override',p.motion&&read('bgau_force_motion')==='1');root.dataset.glass=p.glass?'on':'off';root.dataset.shadows=p.shadows?'on':'off';
 document.querySelector('meta[name="theme-color"]').content=values['--bg'];
 backgroundEffects.sync();
 winter.sync();
}
function updateAppearance(key,value){
 if(!Object.hasOwn(APPEARANCE_DEFAULTS,key))return;
 state.appearance=normalizeAppearance({...state.appearance,[key]:value,...(['background','iconColor','calendarColor','mode'].includes(key)?{preset:'custom'}:{}),...(key==='background'?{mode:'custom'}:{})});jsonSave('bash_appearance_v1',state.appearance);themeApply();
 if(!state.appearance.motion)document.getAnimations?.().forEach(animation=>animation.cancel());
 syncAppearanceControls();
}
function syncAppearanceControls(){
 const p=state.appearance;
 document.querySelectorAll('[data-action="applyReadyTheme"]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.value===p.preset&&(p.preset!=='liquid'||p.glass))));
 const undo=$('appearanceUndoButton');if(undo)undo.disabled=!state.appearanceAtOpen||Object.keys(APPEARANCE_DEFAULTS).every(key=>p[key]===state.appearanceAtOpen[key]);
 for(const [id,key] of [['paletteSaturationValue','paletteSaturation'],['fontSizeValue','fontSize'],['indicatorSaturationValue','indicatorSaturation'],['effectIntensityValue','effectIntensity'],['effectSpeedValue','effectSpeed']])if($(id))$(id).textContent=p[key]+'%';
 for(const id of ['effectIntensity','effectSpeed'])if($(id))$(id).disabled=p.backgroundEffect==='none';
 if($('effectControls'))$('effectControls').setAttribute('aria-disabled',String(p.backgroundEffect==='none'));
 if($('themeModeHint')){$('themeModeHint').textContent=t(p.mode==='custom'?'modeCustomHint':'systemThemeHint');$('themeModeHint').hidden=p.mode==='light'||p.mode==='dark'}
 for(const [action,key] of [['density','density'],['backgroundEffect','backgroundEffect'],['appearanceMode','mode'],['effectMotion','effectMotion']])document.querySelectorAll('[data-action="'+action+'"]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.value===p[key])));
 for(const [key,id,out] of [['background','appearanceBackground','backgroundValue'],['iconColor','appearanceIcons','iconColorValue'],['calendarColor','appearanceCalendar','calendarColorValue'],['indicatorColor','appearanceIndicatorColor','indicatorColorValue']]){
  const value=key==='background'?appearanceBackground(p):p[key];
  if($(id))$(id).value=value;if($(out))$(out).value=value.toUpperCase();
  document.querySelectorAll('[data-action="appearanceColor"][data-key="'+key+'"]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.value===value)));
 }
}
function setAppearanceTab(tab){
 if(!['view','colors','effects'].includes(tab))return;
 state.appearanceTab=tab;$('modal').dataset.appearanceTab=tab;
 for(const key of ['view','colors','effects']){
  const button=$('appearanceTab-'+key),pane=$('appearancePane-'+key);if(!button||!pane)continue;
  button.setAttribute('aria-selected',String(key===tab));button.tabIndex=key===tab?0:-1;pane.hidden=key!==tab;
 }
 $('modalBody').scrollTop=0;
 if(!reducedMotion())$('appearancePane-'+tab)?.animate?.([{opacity:.4,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'});
 backgroundEffects.sync();
}
function syncDeviceAppearance(){if(state.appearance.mode==='system'){themeApply();syncAppearanceControls()}}
function resetAppearance(){
 state.appearance={...APPEARANCE_DEFAULTS};jsonSave('bash_appearance_v1',state.appearance);themeApply();renderAppearanceSettings();
 $('modal').querySelector('[data-action="resetAppearance"]')?.focus({preventScroll:true});toast(t('appearanceResetDone'));
}
const THEME_SWATCHES={
 background:['#171a1f','#f3f4f6','#0e1014','#202b38','#152b26','#f4efe5'],
 iconColor:['#a8bdd8','#6b8cce','#2b8a76','#a36fd0','#d6a34c','#cf7184'],
 calendarColor:['#a8bdd8','#ccd7e5','#85b9ad','#b7a0d4','#dcbb77','#d498a8'],
 indicatorColor:['#ffb454','#53c7a1','#6cafff','#ec81b3','#b7a1f2','#f3cf56']
};
function renderAppearanceSettings(){
 const p=state.appearance,colors={...p,background:appearanceBackground(p)};$('modalTitle').textContent=t('themeSettings');
 const scale=(key,id,label,min,max,step,lo,hi)=>`<div><label class="appearance-label" for="${id}">${esc(t(label))}<output id="${key==='fontSize'?'fontSizeValue':key==='indicatorSaturation'?'indicatorSaturationValue':key+'Value'}" for="${id}">${p[key]}%</output></label><input id="${id}" class="appearance-range" data-appearance="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${p[key]}"><div class="appearance-range-labels"><span>${lo}</span><span>${hi}</span></div></div>`;
 $('modalBody').innerHTML=`<div class="appearance-editor"><button class="liquid-select" data-action="applyReadyTheme" data-value="liquid" aria-pressed="${state.appearance.preset==='liquid'&&state.appearance.glass}">Liquid Glass</button>${privateLayoutOptions()}${readyThemeMarkup()}
 <div class="theme-demo" id="appearanceLivePreview" role="group" aria-label="${esc(t('effectPreview'))}"><canvas id="effectPreview" aria-hidden="true"></canvas><div class="theme-demo-top"><span>${esc(t('effectPreview'))}</span><span id="effectPreviewCaption"></span></div><div class="theme-demo-calendar" aria-hidden="true">${I18N[state.lang].shortDays.slice(0,3).map((day,i)=>`<span class="${i===1?'on':''}">${esc(day)}</span>`).join('')}</div><div class="theme-sample"><span class="theme-sample-time">10:20<small>11:55</small></span><span class="theme-sample-copy"><small class="theme-sample-now">${esc(t('previewLive'))}</small><strong>${esc(t('previewSubject'))}</strong><small>${uiIcon('pin')}${esc(room('106/6'))}</small></span>${uiIcon('chevronRight')}</div><button class="theme-preview-pause" id="themePreviewPause" data-action="toggleBackgroundMotion" hidden></button></div>
 <div class="theme-tabbar" role="tablist" aria-label="${esc(t('themeSettings'))}">${[['view','appearanceView'],['colors','appearancePalette'],['effects','appearanceDecor']].map(([key,label])=>`<button class="theme-tab" id="appearanceTab-${key}" data-action="appearanceTab" data-value="${key}" role="tab" aria-controls="appearancePane-${key}" aria-selected="false" tabindex="-1">${esc(t(label))}</button>`).join('')}</div>
 <section class="theme-pane" id="appearancePane-view" role="tabpanel" aria-labelledby="appearanceTab-view">
 <div class="theme-control"><h3 class="theme-control-title">${esc(t('appearanceMode'))}</h3><div class="theme-modes">${[['system','modeDeviceShort','settings'],['light','modeLightShort','sun'],['dark','modeDarkShort','moon'],['custom','modeCustomShort','palette']].map(([value,label,icon])=>`<button class="theme-mode" data-action="appearanceMode" data-value="${value}" aria-pressed="${p.mode===value}">${uiIcon(icon)}<span>${esc(t(label))}</span></button>`).join('')}</div><p class="appearance-note" id="themeModeHint"></p></div>
 <div class="theme-control"><button class="pill" data-action="forceMotion" aria-pressed="${read('bgau_force_motion')==='1'}">${state.lang==='ru'?'Анимации даже при системном уменьшении движения':'Play animations even with system reduced motion'}</button></div>
 <div class="theme-control"><h3 class="theme-control-title">${esc(t('cardDensity'))}</h3><div class="density-options">${[['comfortable','densityComfort'],['compact','densityCompact']].map(([value,label])=>`<button data-action="density" data-value="${value}" aria-pressed="${p.density===value}">${esc(t(label))}</button>`).join('')}</div></div>
 <div class="theme-control">${scale('fontSize','appearanceFont','textSize',100,130,5,'100%','130%')}</div>
 <div class="theme-control">${[['motion','motionLabel','motionDescription'],['glass','glassLabel','glassDescription'],['shadows','shadowsLabel','shadowsDescription']].map(([key,label,description])=>`<label class="appearance-toggle"><span><b>${esc(t(label))}</b><small>${esc(t(description))}</small></span><input type="checkbox" data-appearance="${key}" ${p[key]?'checked':''}></label>`).join('')}</div>
 </section>
 <section class="theme-pane" id="appearancePane-colors" role="tabpanel" aria-labelledby="appearanceTab-colors" hidden><div class="theme-control">${scale('paletteSaturation','appearancePaletteSaturation','paletteSaturation',0,150,10,'0%','150%')}<p class="appearance-note">${esc(t('paletteSaturationHint'))}</p></div><p class="appearance-note">${esc(t('paletteHint'))}</p>
 ${[['background','appearanceBackground','backgroundValue','backgroundColor'],['iconColor','appearanceIcons','iconColorValue','iconsColor'],['calendarColor','appearanceCalendar','calendarColorValue','calendarColor'],['indicatorColor','appearanceIndicatorColor','indicatorColorValue','indicatorColor']].map(([key,id,out,label])=>`<div class="theme-color-card"><div class="theme-color-top"><div><label for="${id}">${esc(t(label))}</label><input id="${out}" class="theme-hex" data-appearance-hex="${key}" value="${colors[key].toUpperCase()}" maxlength="7" spellcheck="false" autocapitalize="off" aria-label="${esc(t(label))} HEX"></div><input class="theme-color-picker" id="${id}" data-appearance="${key}" type="color" value="${colors[key]}"></div><div class="theme-swatches" role="group" aria-label="${esc(t(label))}">${THEME_SWATCHES[key].map(value=>`<button class="theme-swatch" style="--swatch:${value};--swatch-ink:${colorContrast('#000000',value)>colorContrast('#ffffff',value)?'#000000':'#ffffff'}" data-action="appearanceColor" data-key="${key}" data-value="${value}" aria-pressed="${colors[key]===value}" aria-label="${esc(t(label))} ${value.toUpperCase()}"></button>`).join('')}</div></div>`).join('')}
 <div class="theme-control">${scale('indicatorSaturation','appearanceIndicatorSaturation','indicatorSaturation',0,200,10,'0%','200%')}<p class="appearance-note">${esc(t('indicatorSaturationHint'))}</p></div></section>
 <section class="theme-pane" id="appearancePane-effects" role="tabpanel" aria-labelledby="appearanceTab-effects" hidden>
 <div class="theme-control"><h3 class="theme-control-title">${esc(t('backgroundEffect'))}</h3><div class="effect-options" role="group" aria-label="${esc(t('backgroundEffect'))}">${[['none','effectNone','none'],['aurora','effectAurora',''],['waves','effectWaves',''],['stars','effectStars',''],['snow','effectSnow',''],['wheat','effectWheat','wheat']].map(([value,label,icon])=>`<button class="effect-choice" data-action="backgroundEffect" data-value="${value}" aria-pressed="${p.backgroundEffect===value}"><span class="effect-art ${value}" aria-hidden="true">${icon?uiIcon(icon):''}</span><span>${esc(t(label))}</span></button>`).join('')}</div><p class="appearance-note" id="effectStatusText" role="status"></p></div>
 <div class="theme-control" id="effectControls"><div class="theme-effect-controls">${scale('effectIntensity','effectIntensity','effectIntensity',20,100,10,esc(t('effectLess')),esc(t('effectMore')))}${scale('effectSpeed','effectSpeed','effectSpeed',50,150,10,esc(t('effectSlow')),esc(t('effectFast')))}</div><h3 class="theme-control-title">${esc(t('effectMotionLabel'))}</h3><div class="theme-effect-motion" role="group" aria-label="${esc(t('effectMotionLabel'))}">${[['auto','effectMotionAuto'],['animated','effectMotionAnimated'],['still','effectMotionStill']].map(([value,label])=>`<button data-action="effectMotion" data-value="${value}" aria-pressed="${p.effectMotion===value}">${esc(t(label))}</button>`).join('')}</div><p class="appearance-note">${esc(t('effectHint'))}</p></div>
 </section>
 </div>`;
 const oldFooter=$('appearanceEditorFooter');if(oldFooter)oldFooter.remove();
 const footer=document.createElement('div');footer.id='appearanceEditorFooter';footer.innerHTML=`<div class="theme-editor-footer"><div class="theme-editor-buttons"><button class="theme-reset" id="appearanceUndoButton" data-action="undoAppearance">${esc(t('appearanceUndo'))}</button><button class="theme-reset" data-action="resetAppearance">${esc(t('appearanceResetShort'))}</button><button class="primary" data-action="close">${esc(t('appearanceDone'))}</button></div><span class="theme-save-state">${esc(t('appearanceSavedShort'))}</span></div>`;
 $('modal').querySelector('.panel').append(footer);
 winter.control();syncAppearanceControls();setAppearanceTab(state.appearanceTab||'view');
}

// A successful publication check confirms the deployed HTML, not unpublished Excel edits.
const savedPublicationCheck=jsonRead('bash_publication_check_v1',null);
state.publicationCheckedAt=savedPublicationCheck?.version===APP_RELEASE&&Number.isFinite(Date.parse(savedPublicationCheck.checkedAt))?savedPublicationCheck.checkedAt:'';
state.publicationStatus='idle';
const releaseDate=()=>new Intl.DateTimeFormat(LOCALES[state.lang],{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(SCHEDULE_RELEASE+'T12:00:00Z'));
function publicationStatus(){
 if(location.protocol==='file:')return 'file';
 if(navigator.onLine===false)return 'offline';
 if(versionChecking)return 'checking';
 if(state.newVersion||state.publicationStatus==='new')return 'new';
 return state.publicationStatus;
}
const publicationStatusKey=()=>({file:'checkFile',offline:'checkOffline',checking:'checkChecking',new:'checkNew',ahead:'checkAhead',failed:'checkFailed',current:'checkCurrent',idle:'checkUnknown'})[publicationStatus()]||'checkUnknown';
function renderFreshnessShortcut(){
 const button=$('dataInfo');if(!button)return;
 button.dataset.freshness=publicationStatus();button.setAttribute('aria-label',t('freshnessTitle')+' · '+t(publicationStatusKey()));
 button.innerHTML=`<span class="freshness-dot" aria-hidden="true"></span><span><strong>${esc(t('dataAsOf',{date:releaseDate()}))}</strong><small>${esc(t(publicationStatusKey()))}</small></span>${uiIcon('chevronRight')}`;
 if(state.modal==='freshness')renderFreshness();
}
function releaseNotesMarkup(){
 const translations={
  "ru": [
    "Что нового на сайте",
    "Преподаватели могут открывать своё расписание на главной, добавлять, переносить и отменять пары по назначенным предметам.",
    "Фото из профиля теперь видно на кнопке аккаунта. При загрузке можно выбрать фрагмент снимка. Переходы в меню и расписании стали плавнее.",
    "В аккаунте появился общий счётчик посещений за сегодня.",
    "Появились регистрация на пяти языках и настройки профиля. Группу, курс и подгруппу можно изменить после регистрации.",
    "В админке появились управление ролями, блокировка пользователей и редактирование пар."
  ],
  "en": [
    "What’s new",
    "Teachers can open their timetable on the home screen and add, move or cancel classes for their assigned subjects.",
    "Crop your profile photo and see it on the account button. Menus and timetable changes have smoother transitions.",
    "The account page shows total site visits today.",
    "Registration is available in five languages. Change your group, year and subgroup in profile settings.",
    "Administrators can manage roles, block accounts and edit classes."
  ],
  "es": [
    "Novedades",
    "El profesorado puede abrir su horario desde el inicio y añadir, mover o cancelar clases de sus asignaturas.",
    "Recorta tu foto de perfil y mírala en el botón de cuenta. El menú y el horario tienen transiciones más suaves.",
    "La cuenta muestra el total de visitas al sitio de hoy.",
    "Registro en cinco idiomas. Puedes cambiar el grupo, curso y subgrupo en tu perfil.",
    "La administración puede gestionar roles, bloquear cuentas y editar clases."
  ],
  "fr": [
    "Nouveautés",
    "Les enseignants peuvent consulter leur emploi du temps depuis l’accueil et ajouter, déplacer ou annuler les cours de leurs matières.",
    "Recadrez votre photo de profil pour l’afficher sur le bouton du compte. Les transitions des menus et de l’emploi du temps sont plus fluides.",
    "Le compte affiche le nombre total de visites du jour.",
    "L’inscription est disponible en cinq langues. Le groupe, l’année et le sous-groupe sont modifiables dans le profil.",
    "Les administrateurs peuvent gérer les rôles, bloquer des comptes et modifier les cours."
  ],
  "pt": [
    "Novidades",
    "Os docentes podem abrir o horário no ecrã inicial e adicionar, mover ou cancelar aulas das suas disciplinas.",
    "Recorte a fotografia de perfil para a mostrar no botão da conta. Os menus e o horário têm transições mais suaves.",
    "A conta mostra o total de visitas ao site hoje.",
    "O registo está disponível em cinco idiomas. Pode alterar o grupo, ano e subgrupo no perfil.",
    "A administração pode gerir funções, bloquear contas e editar aulas."
  ]
};
 const [heading,...items]=translations[state.lang]||translations.ru;
 const dateFormat=new Intl.DateTimeFormat(LOCALES[state.lang],{day:'numeric',month:'long',timeZone:'UTC'});
 const decemberNotes={
  "ru": [
    "После входа и первого открытия расписания с интернетом его сохранённую версию можно открыть без сети в том же браузере, пока действует сессия.",
    "Расписание загружается быстрее. При временном сбое сайт автоматически повторяет запрос.",
    "На телефоне поля анкеты занимают всю ширину. Улучшили отображение подписей и значков в расписании.",
    "Регистрация и настройки профиля используют цвета выбранной темы расписания."
  ],
  "en": [
    "After signing in and opening the timetable online, you can reopen the saved version offline in the same browser while your session is valid.",
    "The timetable loads faster and automatically retries after a temporary error.",
    "Profile fields use the full width on phones. Timetable labels and icons display more reliably.",
    "Sign-up and profile settings use the selected timetable theme."
  ],
  "fr": [
    "Après connexion et ouverture de l’emploi du temps en ligne, la version enregistrée reste accessible hors ligne dans le même navigateur tant que la session est valide.",
    "L’emploi du temps se charge plus vite et le site réessaie automatiquement en cas d’erreur temporaire.",
    "Sur téléphone, les champs du profil occupent toute la largeur. Les libellés et les icônes de l’emploi du temps s’affichent mieux.",
    "L’inscription et les paramètres du profil reprennent les couleurs du thème choisi."
  ],
  "es": [
    "Tras iniciar sesión y abrir el horario con conexión, puedes volver a abrir la versión guardada sin conexión en el mismo navegador mientras la sesión siga activa.",
    "El horario se carga más rápido y el sitio reintenta automáticamente si hay un error temporal.",
    "En el móvil, los campos del perfil ocupan todo el ancho. Mejoramos la visualización de los textos e iconos del horario.",
    "El registro y los ajustes del perfil usan los colores del tema seleccionado."
  ],
  "pt": [
    "Depois de iniciar sessão e abrir o horário com Internet, pode reabrir a versão guardada offline no mesmo navegador enquanto a sessão estiver ativa.",
    "O horário carrega mais depressa e o site volta a tentar automaticamente em caso de erro temporário.",
    "No telemóvel, os campos do perfil ocupam toda a largura. Melhorámos a apresentação dos textos e ícones do horário.",
    "O registo e as definições do perfil usam as cores do tema selecionado."
  ]
};
 const androidNote={"ru":"В меню сайта доступно приложение «БашГАУ» для Android. Его можно скачать и установить отдельно.","en":"The BashGAU Android app is available to download and install from the site menu.","fr":"L’application Android BashGAU est disponible dans le menu du site pour téléchargement et installation.","es":"La aplicación de BashGAU para Android se puede descargar e instalar desde el menú del sitio.","pt":"A aplicação BashGAU para Android pode ser descarregada e instalada a partir do menu do site."};
 const days=[[SITE_UPDATE_DATE,[...(decemberNotes[state.lang]||decemberNotes.ru),androidNote[state.lang]||androidNote.ru]],['2026-11-24',items.slice(0,3)],['2026-11-23',items.slice(3)]];
 return `<section class="release-notes"><h3>${esc(heading)}</h3>${days.map(([date,lines])=>`<h4><time datetime="${date}">${esc(dateFormat.format(new Date(date)))}</time></h4><ul>${lines.map(line=>`<li>${esc(line)}</li>`).join('')}</ul>`).join('')}</section>`;
}
function renderFreshness(){
 $('modalTitle').textContent=t('freshnessTitle');
 const checked=state.publicationCheckedAt?new Intl.DateTimeFormat(LOCALES[state.lang],{dateStyle:'medium',timeStyle:'short',timeZone:UFATZ}).format(new Date(state.publicationCheckedAt))+' · '+clockLabel():t('notYetChecked');
 $('modalBody').innerHTML=`<div class="freshness-hero" data-freshness="${publicationStatus()}">${uiIcon('verified')}<div><strong role="status">${esc(t(publicationStatusKey()))}</strong><p>${esc(t('dataAsOf',{date:releaseDate()}))}</p></div></div><dl class="freshness-facts">${[['freshnessSourceLabel',t('freshnessSource')],['freshnessPublished',releaseDate()],['freshnessLastCheck',checked],['freshnessAppVersion',APP_RELEASE]].map(([key,value])=>`<div><dt>${esc(t(key))}</dt><dd>${esc(value)}</dd></div>`).join('')}<div><dt>${esc(SITE_UPDATE_LABELS[state.lang]||SITE_UPDATE_LABELS.ru)}</dt><dd>${esc(new Intl.DateTimeFormat(LOCALES[state.lang],{dateStyle:'long',timeZone:'UTC'}).format(new Date(SITE_UPDATE_DATE)))}</dd></div></dl>${releaseNotesMarkup()}<p class="appearance-note">${esc(t('freshnessExplanation'))}</p>${location.protocol==='file:'?`<p class="appearance-note">${esc(t('checkFileHint'))}</p>`:`<button class="primary freshness-check" data-action="${publicationStatus()==='new'?'reloadVersion':'checkFreshness'}" ${versionChecking||navigator.onLine===false?'disabled':''}>${uiIcon('refresh')}<span>${esc(t(publicationStatus()==='new'?'newVersionReady':versionChecking?'checkChecking':'checkNow'))}</span></button>`}<button class="report-issue" data-action="reportIssue">${uiIcon('flag')}${esc(t('reportIssue'))}</button>`;
}

const REPORT_TYPES=['issueTime','issueRoom','issueSubgroup','issueTeacher','issueMissing','issueOther'];
function openReport(index){
 if(inPersonalGroup())return;
 const row=index!==undefined?matchingRows()[Number(index)]:null;
 const context={group:state.group,week:state.week,day:row?row[0]:state.day,subgroup:row?Number(row[7]):state.subgroup,row:row?JSON.parse(JSON.stringify(row)):null};
 const key=JSON.stringify([context.group,context.week,context.day,context.subgroup,context.row?rowId(context.row):'day']);
 const saved=jsonRead('bash_report_draft_v1',null);
 state.report={context,key,type:saved?.key===key&&REPORT_TYPES.includes(saved.type)?saved.type:'issueOther',description:saved?.key===key&&typeof saved.description==='string'?saved.description.slice(0,1000):''};
 openModal('report');
}
function reportMessage(){
 const report=state.report;if(!report)return '';
 const c=report.context,row=c.row;
 const lines=[t('reportContext'),t('group')+': '+DATA.labels[c.group],localeDate(dateOf(c.week,c.day))+' · '+t('week',{n:c.week}),subgroupName(c.subgroup)];
 if(row){
  lines.push(t('pair',{n:row[1]})+' · '+row[9]+'–'+row[10],t('subject')+': '+subject(row),t('room')+': '+(room(row[4])||'—'),t('teacher')+': '+(teacher(row)||t('noTeacher')),t('weeks')+': '+formatWeek(row));
  if(state.lang!=='ru')lines.push('Оригинал: '+DATA.subjects[row[3]]+' · '+(DATA.teachers[row[5]]||'—'));
 }
 lines.push('',t('reportTypeLabel')+': '+t(report.type),t('reportDescription')+'\n'+report.description.trim(),'',t('dataAsOf',{date:releaseDate()})+' · '+APP_RELEASE);
 return lines.join('\n');
}
function syncReportDraft(){
 if(!state.report||!$('reportDescription'))return;
 state.report.description=$('reportDescription').value.slice(0,1000);
 if(REPORT_TYPES.includes($('reportCategory').value))state.report.type=$('reportCategory').value;
 jsonSave('bash_report_draft_v1',{key:state.report.key,type:state.report.type,description:state.report.description});
 $('reportPreview').textContent=reportMessage();$('reportCounter').textContent=state.report.description.length+' / 1000';
 $('reportTelegram').href=SUPPORT_LINKS.telegram+'?text='+encodeURIComponent(reportMessage());
}
function renderReport(){
 if(!state.report)return;
 $('modalTitle').textContent=t('reportIssue');const c=state.report.context,row=c.row;
 $('modalBody').innerHTML=`<div class="report-context"><strong>${esc(row?subject(row):t('reportDayContext'))}</strong><span>${esc(DATA.labels[c.group])} · ${esc(t('week',{n:c.week}))}</span><span>${esc(localeDate(dateOf(c.week,c.day)))}${row?' · '+esc(row[9]+'–'+row[10]):''}</span><span>${esc(subgroupName(c.subgroup))}</span></div><p class="appearance-note">${esc(t('reportHint'))}</p><form class="report-form" id="reportForm"><label class="report-field" for="reportCategory">${esc(t('reportCategory'))}<select id="reportCategory">${REPORT_TYPES.map(key=>`<option value="${key}" ${state.report.type===key?'selected':''}>${esc(t(key))}</option>`).join('')}</select></label><label class="report-field" for="reportDescription">${esc(t('reportDescription'))}<textarea id="reportDescription" maxlength="1000" required placeholder="${esc(t('reportPlaceholder'))}" aria-describedby="reportCounter reportDraftHint">${esc(state.report.description)}</textarea></label><div class="report-counter" id="reportCounter"></div><details><summary>${esc(t('reportPreview'))}</summary><pre class="report-preview" id="reportPreview" tabindex="0"></pre></details><div class="report-actions"><a class="primary report-send" id="reportTelegram" data-action="reportTelegram" href="${SUPPORT_LINKS.telegram}" target="_blank" rel="noopener noreferrer">${uiIcon('share')}<span>${esc(t('reportTelegram'))}</span></a><button class="report-copy" type="button" data-action="copyReport">${uiIcon('copy')}${esc(t('reportCopy'))}</button></div><p class="appearance-note">${esc(t('reportManualHint'))}</p><p class="appearance-note" id="reportDraftHint">${esc(t('reportDraftHint'))}</p></form>`;
 syncReportDraft();
 $('reportForm').addEventListener('submit',event=>event.preventDefault());
}
async function copyReport(){
 if(!$('reportForm')?.reportValidity())return;
 syncReportDraft();const text=reportMessage();let copied=false;
 try{await navigator.clipboard.writeText(text);copied=true}catch{
  const input=document.createElement('textarea');input.value=text;input.setAttribute('readonly','');input.style.cssText='position:fixed;top:0;left:0;opacity:0;pointer-events:none';$('modalBody').append(input);input.select();
  try{copied=document.execCommand('copy')}catch{}input.remove();
 }
 if(!copied){$('reportPreview').closest('details').open=true;const range=document.createRange();range.selectNodeContents($('reportPreview'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);$('reportPreview').focus()}
 toast(t(copied?'reportCopied':'reportCopyFailed'));
}

// One bounded canvas loop. All decoration stays behind protected reading areas.
const backgroundEffects=(()=>{
 const canvas=$('backgroundEffects'),motion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
 let frame=0,last=0,elapsed=0,scenes=[],wheatSprite=null,snowSprites={},resizeTimer=0,maskFrame=0;
 const labels={none:'effectNone',snow:'effectSnow',wheat:'effectWheat',aurora:'effectAurora',waves:'effectWaves',stars:'effectStars'};
 const still=()=>state.appearance.effectMotion==='still'||state.appearance.effectMotion==='auto'&&!!motion?.matches;
 function stop(){cancelAnimationFrame(frame);cancelAnimationFrame(maskFrame);frame=0;maskFrame=0;last=0}
 function wheat(){
  if(wheatSprite)return wheatSprite;
  const sprite=document.createElement('canvas');sprite.width=72;sprite.height=120;const ctx=sprite.getContext('2d');if(!ctx)return null;
  ctx.strokeStyle='#bd872c';ctx.fillStyle='#edc86f';ctx.lineWidth=1.7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(36,111);ctx.quadraticCurveTo(39,70,36,17);ctx.stroke();
  for(let i=0;i<6;i++)for(const side of [-1,1]){const y=24+i*10;ctx.beginPath();ctx.moveTo(36+side*5,y);ctx.lineTo(36+side*(17-i*.8),y-16);ctx.stroke();ctx.save();ctx.translate(36+side*5,y+4);ctx.rotate(side*.62);ctx.beginPath();ctx.ellipse(0,0,3.7,8,0,0,Math.PI*2);ctx.fill();ctx.restore()}
  ctx.beginPath();ctx.moveTo(36,21);ctx.lineTo(36,5);ctx.stroke();wheatSprite=sprite;return sprite;
 }
 function snow(color){
  if(snowSprites[color])return snowSprites[color];
  const sprite=document.createElement('canvas');sprite.width=sprite.height=48;const ctx=sprite.getContext('2d');if(!ctx)return null;
  ctx.strokeStyle=color;ctx.lineWidth=2;ctx.lineCap='round';ctx.translate(24,24);
  for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-19);ctx.moveTo(-5,-10);ctx.lineTo(0,-14);ctx.lineTo(5,-10);ctx.stroke()}
  snowSprites[color]=sprite;return sprite;
 }
 function makeScene(element,preview=false){
  const width=Math.max(1,preview?element.clientWidth:innerWidth),height=Math.max(1,preview?element.clientHeight:innerHeight),ratio=Math.min(devicePixelRatio||1,1.25),p=state.appearance;
  const count=Math.max(8,Math.round((preview?20:innerWidth<761?40:64)*p.effectIntensity/100)),key=[width,height,ratio,count,p.backgroundEffect].join(':');
  const previous=scenes.find(scene=>scene.canvas===element&&scene.key===key);if(previous)return previous;
  const ctx=element.getContext('2d');if(!ctx)return null;
  element.width=Math.round(width*ratio);element.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
  const isWheat=p.backgroundEffect==='wheat';
  return {canvas:element,ctx,width,height,key,preview,particles:Array.from({length:count},(_,i)=>({x:((i*.6180339+.17)%1)*width,y:((i*.381966+.31)%1)*height,size:isWheat?19+(i%7)*2:1.3+(i%5)*.45,speed:18+(i%9)*4,phase:i*2.39,rotation:i*.6,spin:((i%5)-2)*.08,crystal:i%4===0,opacity:.35+(i%6)*.08}))};
 }
 const protectedSelectors='.header,.utility-strip,.update-banner,.toolbar-top,.quick-groups,.day-nav,.current-panel,.week-panel,.notes-cta,.agenda-heading,.filter-summary,.search-field,.card,.empty,.agenda-end,.workspace-foot,.sidebar,.footer,.lesson-gap,.jump-current';
 function protectedAreas(scene){
  if(scene.mask)return scene.mask;
  const root=scene.preview?scene.canvas.closest('.theme-demo'):document,origin=scene.preview?scene.canvas.getBoundingClientRect():{left:0,top:0};
  const nodes=root.querySelectorAll(scene.preview?'.theme-demo-top,.theme-demo-calendar,.theme-sample,.theme-preview-pause':protectedSelectors),inset=scene.preview?2:4;
  scene.mask=[...nodes].map(node=>{const r=node.getBoundingClientRect();return {x:r.left-origin.left-inset,y:r.top-origin.top-inset,w:r.width+inset*2,h:r.height+inset*2}}).filter(r=>r.w>0&&r.h>0&&r.x<scene.width&&r.y<scene.height&&r.x+r.w>0&&r.y+r.h>0);
  return scene.mask;
 }
 function invalidateMasks(){
  for(const scene of scenes)scene.mask=null;
  if(!frame&&!maskFrame&&scenes.length&&!document.hidden)maskFrame=requestAnimationFrame(()=>{maskFrame=0;paint(0)});
 }
 function ambient(scene,kind,light){
  const {ctx,width:w,height:h,preview}=scene,p=state.appearance,phase=elapsed*.13,amount=p.effectIntensity/100;
  const primary=getComputedStyle(document.documentElement).getPropertyValue('--icon-color').trim()||'#a8bdd8',secondary=getComputedStyle(document.documentElement).getPropertyValue('--calendar-active').trim()||'#a8bdd8';
  if(kind==='aurora'){
   for(let i=0;i<3;i++){
    const x=w*(.15+i*.36+.12*Math.sin(phase+i*2)),y=h*(.18+i*.28+.17*Math.cos(phase*.7+i)),radius=Math.max(w*.65,h*.4),g=ctx.createRadialGradient(x,y,0,x,y,radius);
    g.addColorStop(0,(i===1?secondary:primary)+'a0');g.addColorStop(.45,(i===1?primary:secondary)+'48');g.addColorStop(1,primary+'00');
    ctx.globalAlpha=(light?.28:.4)*amount*(preview?1.5:1);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
   }
  }else if(kind==='waves'){
   ctx.lineWidth=preview?1:1.5;
   for(let i=0;i<9;i++){
    const y=h*(.15+i*.095),drift=Math.sin(phase+i*.35)*h*.09;
    ctx.beginPath();ctx.moveTo(-30,y);ctx.bezierCurveTo(w*.22,y-h*.24+drift,w*.65,y+h*.2+drift,w+30,y-h*.08);
    ctx.strokeStyle=i%2?primary:secondary;ctx.globalAlpha=(light?.3:.42)*amount;ctx.stroke();
   }
  }else if(kind==='stars'){
   const points=scene.particles.map(q=>({x:(q.x+Math.sin(phase+q.phase)*13+w)%w,y:(q.y+Math.cos(phase*.8+q.phase)*12+h)%h,q}));
   for(let i=0;i<points.length;i++){
    const a=points[i];ctx.fillStyle=primary;ctx.globalAlpha=(.4+.3*Math.sin(phase*2+a.q.phase)**2)*amount;ctx.beginPath();ctx.arc(a.x,a.y,a.q.size*.7,0,Math.PI*2);ctx.fill();
    for(let j=i+1;j<points.length;j++){
     const b=points[j],distance=Math.hypot(a.x-b.x,a.y-b.y),limit=preview?65:115;if(distance>limit)continue;
     ctx.globalAlpha=(1-distance/limit)*.22*amount;ctx.strokeStyle=secondary;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
   }
  }
 }
 function paint(delta){
  const p=state.appearance,kind=p.backgroundEffect,isWheat=kind==='wheat',bg=appearanceBackground(),light=colorContrast('#000000',bg)>colorContrast('#ffffff',bg),color=light?'#4f6d8d':'#edf5ff',sprite=isWheat?wheat():kind==='snow'?snow(color):null;
  scenes=scenes.filter(scene=>scene.canvas.isConnected&&(!scene.preview||!$('modal').hidden));
  for(const scene of scenes){
   const {ctx,width,height}=scene;ctx.clearRect(0,0,width,height);
   if(['aurora','waves','stars'].includes(kind))ambient(scene,kind,light);
   else{ctx.fillStyle=color;for(const q of scene.particles){
    q.y+=q.speed*delta*p.effectSpeed/100;q.x+=(Math.sin(elapsed+q.phase)*9+4)*delta*p.effectSpeed/100;q.rotation+=q.spin*delta*p.effectSpeed/100;
    if(q.y>height+q.size*2){q.y=-q.size*2;q.x=(q.x+width*.381)%width}if(q.x>width+q.size*2)q.x=-q.size*2;if(q.x<-q.size*2)q.x=width+q.size*2;
    ctx.globalAlpha=q.opacity*(scene.preview?.95:.7);
    if(sprite&&(isWheat||q.crystal)){const w=q.size*(isWheat?.72:3.6),h=q.size*(isWheat?1.2:3.6);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.rotation);ctx.drawImage(sprite,-w/2,-h/2,w,h);ctx.restore()}
    else{ctx.beginPath();ctx.arc(q.x,q.y,q.size,0,Math.PI*2);ctx.fill()}
   }}
   ctx.globalAlpha=1;
   // Smooth light fields do not cross in front of content. Only moving particles
   // need cut-outs; feather these so no rectangular holes appear in the scene.
   if(!['aurora','waves'].includes(kind)){
    ctx.save();ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';ctx.shadowColor='#000';ctx.shadowBlur=scene.preview?10:14;
    for(const r of protectedAreas(scene)){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(r.x,r.y,r.w,r.h,Math.min(12,r.h/2,r.w/2));else ctx.rect(r.x,r.y,r.w,r.h);ctx.fill()}
    ctx.restore();
   }
  }
 }
 function draw(now){frame=requestAnimationFrame(draw);if(last&&now-last<33.3)return;const delta=last?Math.min((now-last)/1000,.07):0;last=now;elapsed+=delta*state.appearance.effectSpeed/100;paint(delta)}
 function sync(){
  const p=state.appearance||APPEARANCE_DEFAULTS,enabled=p.backgroundEffect!=='none'&&!document.hidden,isStill=still(),modalOpen=!$('modal').hidden||!$('onboard').hidden,preview=$('effectPreview');
  if($('effectPreviewCaption'))$('effectPreviewCaption').textContent=t(labels[p.backgroundEffect]||'effectNone');
  if($('effectStatusText'))$('effectStatusText').textContent=t(!enabled?'effectOffPreview':isStill?(p.effectMotion==='auto'?'effectSystemStaticHint':'effectStaticHint'):'effectAnimationHint');
  const pause=$('themePreviewPause');if(pause){pause.hidden=p.backgroundEffect==='none';pause.textContent=t(isStill?'resumeBackground':'pauseBackground');pause.setAttribute('aria-pressed',String(isStill))}
  canvas.hidden=!enabled;canvas.dataset.motion=isStill?'still':'animated';document.documentElement.dataset.backgroundMotion=enabled&&!isStill?'animated':'still';
  if(!enabled){stop();for(const scene of scenes)scene.ctx.clearRect(0,0,scene.width,scene.height);scenes=[];if(preview)preview.getContext('2d')?.clearRect(0,0,preview.width,preview.height);return}
  scenes=[!modalOpen?makeScene(canvas):null,preview&&!$('modal').hidden&&state.modal==='themes'?makeScene(preview,true):null].filter(Boolean);
  for(const scene of scenes)scene.mask=null;paint(0);
  if(isStill||!scenes.length)stop();else if(!frame)frame=requestAnimationFrame(draw);
 }
 window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(sync,120)},{passive:true});
 window.addEventListener('scroll',invalidateMasks,{passive:true,capture:true});
 document.addEventListener('animationend',invalidateMasks,{passive:true,capture:true});
 document.addEventListener('transitionend',invalidateMasks,{passive:true,capture:true});
 new MutationObserver(invalidateMasks).observe($('appShell'),{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
 document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',stop);window.addEventListener('pageshow',sync);
 if(motion?.addEventListener)motion.addEventListener('change',sync);else motion?.addListener?.(sync);
 return {sync,snow};
})();
// Seasonal layer. Only measure ledges after the layout has settled.
const winter=(()=>{
 const layer=document.createElement('canvas'),ctx=layer.getContext('2d');
 layer.id='winterSnow';
 layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:8;width:100%;height:100%';
 layer.hidden=true;document.body.append(layer);
 const key='bgau_winter_v1',motion=matchMedia('(prefers-reduced-motion: reduce)');
 const season=()=>{const d=new Date();return d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=14)};
 const enabled=()=>read(key,'auto')==='auto'?season():read(key)==='1';
 let flakes=[],edges=[],w=0,h=0,frame=0,last=0,measureAt=0,light=false;
 // A single, non-interactive canvas handles both settled snow and the idle scene.
 let idleAt=performance.now(),sceneStart=0,capStart=-10000,previousScroll=scrollY;
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
 function interrupt(){
  idleAt=performance.now();
  if(sceneStart){sceneStart=0;layer.style.zIndex='8';ctx.clearRect(0,0,w,h)}
 }
 for(const type of ['pointerdown','pointermove','touchstart','keydown','wheel','focusin'])
  document.addEventListener(type,interrupt,{passive:true,capture:true});
 function caps(now){
  if(capStart===null)return;
  const depth=smooth((now-capStart)/4200);
  if(!depth)return;
  ctx.save();
  for(const e of edges){
   if(!e.cap)continue;
   const span=e.end-e.x,seed=.5+.5*Math.sin(e.x*3.1+span);
   const length=Math.min(96,span*(e.small?.56:.19+seed*.16));
   ctx.save();ctx.translate(e.x+(span-length)*(e.small?.5:seed*.75),e.y);ctx.scale(length,depth*(e.small?1.4:2.9));
   const shade=ctx.createLinearGradient(0,-1,0,.4);
   shade.addColorStop(0,'#ffffffdd');shade.addColorStop(1,'#c4e6fb77');
   ctx.fillStyle=shade;ctx.beginPath();ctx.moveTo(0,0);
   ctx.bezierCurveTo(.12,-.1,.19,-1.3,.35,-.84);
   ctx.bezierCurveTo(.5,-1.28,.6,-.15,1,0);
   ctx.quadraticCurveTo(.37,.45,0,0);ctx.fill();ctx.restore();
  }
  ctx.restore();
 }
 function ellipse(x,y,rx,ry,fill){
  ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
 }
 function sphere(x,y,r){
  const g=ctx.createRadialGradient(x-r*.32,y-r*.42,r*.04,x,y,r);
  g.addColorStop(0,'#fff');g.addColorStop(.68,'#e6f5ff');g.addColorStop(1,'#98c2e2');
  ellipse(x,y,r,r,g);
 }
 function idleScene(now){
  if(!document.hasFocus()||!$('modal').hidden||!$('onboard').hidden||document.activeElement?.matches('input,textarea,select,[contenteditable=true]')){
   interrupt();return;
  }
  if(!sceneStart){
   if(now-idleAt<60000)return;
   sceneStart=now;layer.style.zIndex='2147483646';
  }
  const t=(now-sceneStart)/1000;
  if(t>4.4){interrupt();capStart=now;return}
  const k=Math.min(1.25,w/340,h/480),cx=w-108*k,cy=h-130*k;
  const windup=smooth((t-.85)/.55),throwing=smooth((t-1.4)/.27);
  const ax=42+windup*20-throwing*84,ay=-57-windup*40+throwing*29;
  ctx.save();ctx.globalAlpha=1;
  if(t<2.35){
   ctx.save();ctx.translate(cx,cy+260*k*(1-smooth(t/.74)));ctx.scale(k,k);
   ctx.rotate(.1*windup-.19*throwing);
   const ink='#142644',scarf='#087a84';
   ctx.lineCap='round';ctx.lineWidth=6;ctx.strokeStyle='#724936';
   ctx.beginPath();ctx.moveTo(-30,12);ctx.lineTo(-69,-13);ctx.lineTo(-74,-28);ctx.moveTo(-69,-13);ctx.lineTo(-84,-16);ctx.stroke();
   sphere(0,24,57);
   for(const y of [5,23,41])ellipse(-5,y,4,4,ink);
   ctx.fillStyle=scarf;ctx.beginPath();ctx.roundRect(15,-26,16,58,8);ctx.fill();
   ellipse(0,-23,41,12,'#075568');sphere(0,-61,42);
   ellipse(-15,-64,4,5,ink);ellipse(12,-64,4,5,ink);
   ctx.fillStyle='#ff923a';ctx.beginPath();ctx.moveTo(1,-60);ctx.lineTo(-24,-52);ctx.lineTo(1,-51);ctx.fill();
   for(let i=-2;i<=2;i++)ellipse(i*6-1,-40-i*i*1.2,1.9,1.9,ink);
   ellipse(0,-94,36,26,ink);ellipse(0,-121,10,10,'#ecfbff');
   ctx.fillStyle=scarf;ctx.beginPath();ctx.roundRect(-41,-100,82,17,8);ctx.fill();
   ctx.strokeStyle='#69d1d1';ctx.lineWidth=1.5;
   for(let i=-32;i<36;i+=8){ctx.beginPath();ctx.moveTo(i,-97);ctx.lineTo(i,-87);ctx.stroke()}
   ctx.strokeStyle='#724936';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(41,8);ctx.quadraticCurveTo(68,0,ax,ay);ctx.stroke();
   ellipse(ax,ay,11,12,scarf);
   if(t<1.67)sphere(ax,ay-14,17);
   ctx.restore();
  }
  if(t>=1.67&&t<2.35){
   const f=clamp((t-1.67)/.68);
   sphere(cx+(ax-7)*k+(w/2-cx-(ax-7)*k)*f,cy-82*k+(h/2-cy+82*k)*f-Math.sin(f*Math.PI)*h*.18,17*k+f**7*Math.hypot(w,h)*.54);
  }
  if(t>=2.35){
   const progress=smooth((t-2.65)/1.75),top=-50+progress*(h+100);
   const fill=ctx.createLinearGradient(0,top,0,top+Math.max(90,h*.75));
   fill.addColorStop(0,'#bbdaef');fill.addColorStop(.065,'#f8fcff');fill.addColorStop(1,'#deeffb');
   ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(0,h+55);
   for(let x=0;x<w+5;x+=4)ctx.lineTo(x,top+14*Math.sin(x*.039+t*3)+9*Math.sin(x*.088-t)+16*Math.cos(x*.012+t));
   ctx.lineTo(w,h+55);ctx.fill();
   for(let i=0;i<20;i++)ellipse((i*137)%w,top-12-((i*43)%78)*progress,2+i%4,3+i%6,'#edf8ff');
  }
  ctx.restore();
 }
 function reset(f,initial=false){
  f.x=Math.random()*w;f.y=initial?Math.random()*h:-12;
  f.r=Math.random()<.24?8+Math.random()*6:1.6+Math.random()*2.6;
  f.v=19+Math.random()*23;f.angle=Math.random()*6.28;f.alpha=.36+Math.random()*.38;f.rest=0;f.wind=0;
  return f;
 }
 function sweep(dir=1){
  if(layer.hidden)return;
  interrupt();
  // Only fresh flakes can settle after a sweep. Remeasuring must not restore the preset layer.
  if(capStart!==null)ctx.clearRect(0,0,w,h);
  capStart=null;
  edges=[];measureAt=performance.now()+360;
  for(const f of flakes)if(f.rest||!f.wind){
   f.wind=dir*(f.rest?170+Math.random()*130:30+Math.random()*45);
   if(f.rest){f.rest=0;f.v=-18-Math.random()*42;f.toss=true}
  }
 }
 function measure(){
  edges=[];
  const dock=$('footer').getBoundingClientRect();
  for(const el of document.querySelectorAll('#dayNav,#footer,#cards .card,.current-panel,#weekOverviewPanel,.weekbar,.subgroups,.utility-strip button,.header-actions .icon,.group-monogram,.remember-filter,.sidebar .nav-item svg,#footer button svg')){
   const b=el.getBoundingClientRect();
   if(b.width<14||b.top<4||b.top>=h||b.right<0||b.left>w)continue;
   if(dock.height&&b.top>=dock.top-8&&!el.closest('#footer'))continue;
   const small=b.width<64,pad=small?b.width*.31:Math.min(24,b.width*.16);
   edges.push({x:b.left+pad,end:b.right-pad,y:b.top+(small?.5:0),small,cap:el.matches('.card,.icon,.group-monogram,#dayNav,.current-panel')});
  }
 }
 function draw(now){
  frame=requestAnimationFrame(draw);
  if(now-last<32)return;
  const dt=Math.min(.06,(now-last)/1000);last=now;
  if(measureAt&&now>=measureAt){
   measureAt=0;measure();
   if($('cards').getAnimations({subtree:true}).some(a=>a.playState==='running'&&a.effect?.getTiming().iterations!==Infinity))measureAt=now+90;
  }
  const sprite=backgroundEffects.snow(light?'#46729d':'#f3fcff');
  ctx.clearRect(0,0,w,h);ctx.fillStyle=light?'#658aad':'#ecfbff';
  ctx.globalAlpha=1;
  caps(now);
  for(const f of flakes){
   if(f.rest){
    if(now>f.rest){f.rest=0;f.toss=true;f.wind=35}
   }else{
    const before=f.y+f.r*.32;
    f.angle+=dt*.64;f.x+=(Math.sin(f.angle)*11+f.wind)*dt;f.wind*=Math.exp(-4*dt);
    if(f.toss)f.v+=dt*350;
    f.y+=dt*f.v;
    if(!f.toss)for(const edge of edges){
     if(before<edge.y&&f.y+f.r*.32>=edge.y&&f.x>edge.x&&f.x<edge.end){
      f.rest=now+3500+Math.random()*5000;f.y=edge.y-f.r*.32;break;
     }
    }
   }
   if(f.y>h+16||f.x<-18||f.x>w+18||(f.toss&&f.v>145)){reset(f);f.toss=false;continue}
   ctx.globalAlpha=f.alpha*(f.toss?Math.min(1,(145-f.v)/125):1);
   if(f.r>6&&sprite){
    ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.angle);ctx.drawImage(sprite,-f.r/2,-f.r/2,f.r,f.r);ctx.restore();
   }else{ctx.beginPath();ctx.arc(f.x,f.y,f.r/2,0,Math.PI*2);ctx.fill()}
  }
  idleScene(now);
 }
 function sync(){
  const p=state.appearance;
  if(!p||!ctx)return;
  interrupt();
  const btn=$('winterToggle');
  if(btn)btn.setAttribute('aria-pressed',String(enabled()));
  const active=enabled()&&!document.hidden&&!reducedMotion()&&p.backgroundEffect!=='snow'&&!document.querySelector('.private-wallpaper')&&!$('appShell').hidden;
  layer.hidden=!active;
  if(!active){cancelAnimationFrame(frame);frame=0;last=0;return}
  light=document.documentElement.style.colorScheme==='light';
  if(w!==innerWidth||h!==innerHeight){
   w=innerWidth;h=innerHeight;const scale=Math.min(1.5,devicePixelRatio||1);
   layer.width=w*scale;layer.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);
   flakes=Array.from({length:Math.min(96,Math.ceil(w*h/10200))},()=>reset({},true));
  }
  measureAt=performance.now()+250;
  if(!frame)measure();
  if(!frame)frame=requestAnimationFrame(draw);
 }
 function control(){
  const b=document.createElement('button');b.id='winterToggle';b.type='button';
  b.textContent='❄  '+({ru:'Зимнее оформление',fr:'Ambiance hivernale',pt:'Tema de inverno',es:'Tema de invierno'}[state.lang]||'Winter theme');
  b.setAttribute('aria-pressed',String(enabled()));
  b.onclick=()=>{save(key,enabled()?'0':'1');sync()};
  const glass=document.createElement('button');
  glass.id='glassOverride';glass.type='button';
  glass.textContent=({ru:'Прозрачное стекло',fr:'Verre transparent',pt:'Vidro transparente',es:'Vidrio transparente'})[state.lang]||'Clear glass';
  glass.setAttribute('aria-pressed',String(read('bgau_clear_glass')==='1'));
  glass.onclick=()=>{
   const on=read('bgau_clear_glass')!=='1';
   save('bgau_clear_glass',on?'1':'0');
   glass.setAttribute('aria-pressed',String(on));
   document.documentElement.toggleAttribute('data-clear-glass',on);
  };
  document.querySelector('.liquid-select')?.after(glass,b);
 }
 let resizeTimer;
 window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(sync,180)});
 window.addEventListener('scroll',()=>{sweep(scrollY>=previousScroll?1:-1);previousScroll=scrollY},{passive:true,capture:true});
 window.addEventListener('blur',interrupt);
 const layoutObserver=new ResizeObserver(()=>{measureAt=performance.now()+220});
 document.addEventListener('animationend',e=>{if(e.target.closest?.('#cards,#dayNav,.header,.schedule-toolbar'))measureAt=performance.now()+20});
 document.addEventListener('transitionend',e=>{if(e.target.matches?.('.card,.icon,.nav-item'))measureAt=performance.now()+20});
 for(const el of [$('dayNav'),$('appShell'),$('cards'),$('footer')])layoutObserver.observe(el);
 document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
 new MutationObserver(sync).observe($('appShell'),{attributes:true,attributeFilter:['hidden']});
 new MutationObserver(()=>{if(last)sweep()}).observe($('cards'),{childList:true});
 return {sync,sweep,control};
})();


state.appearance=normalizeAppearance(jsonRead('bash_appearance_v1',{fontSize:state.textSize==='large'?115:100}));
save('bash_theme','graphite');
if(deviceTheme?.addEventListener)deviceTheme.addEventListener('change',syncDeviceAppearance);else deviceTheme?.addListener?.(syncDeviceAppearance);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncDeviceAppearance()});

state.notifications=read('bash_change_notifications')==='1';
state.changes=[];
state.newVersion=false;
state.updateDismissed=false;
function rememberRecent(key){if(key===DATA.personalGroup)return;state.recent=[key,...state.recent.filter(item=>item!==key)].slice(0,6);jsonSave('bash_recent_groups_v2',state.recent)}
rememberRecent(state.group);
function subgroupName(value=state.subgroup){return t(value===1?'first':value===2?'second':'allGroups')}
function groupPinned(key=state.group){return state.pinned.includes(key)}
function subgroupSaved(){return Object.hasOwn(state.subgroupPrefs,state.group)}
function persistPins(){jsonSave('bash_favorite_groups_v2',state.pinned);state.groupLock=state.pinned[0]||'';save('bash_glock',state.groupLock)}
function toggleGroupPin(key=state.group){
 if(window.bgauStudentPreview||key===window.bgauSandbox)return;
 if(!DATA.groups[key])return;
 const pinned=groupPinned(key);state.pinned=pinned?state.pinned.filter(item=>item!==key):[...state.pinned,key];persistPins();
 renderQuickGroups();renderGroupButton();
 if(state.modal==='groups')renderGroupChoices();else if(state.modal==='menu')renderModal();
 toast(t(pinned?'groupUnpinned':'groupPinned',{group:DATA.labels[key]}));
}
function toggleSubgroupPin(){
 const saved=subgroupSaved();
 if(saved)delete state.subgroupPrefs[state.group];else state.subgroupPrefs[state.group]=state.subgroup;
 jsonSave('bash_subgroup_prefs_v2',state.subgroupPrefs);save('bash_sg_lock','0');
 renderFilterSummary();if(state.modal==='menu')renderModal();toast(t(saved?'filterUnsaved':'filterSaved',{filter:subgroupName()}));
}
function renderGroupButton(){
 const button=$('groupButton');
 button.innerHTML=`<span class="group-monogram">${uiIcon('groups')}</span><span class="group-copy"><strong>${esc(DATA.labels[state.group])}${groupPinned()?' <span class="group-pin-mark" aria-hidden="true">★</span>':''}</strong><small>${esc(t(groupInfo(state.group).education))} · ${esc(t('course',{n:groupInfo(state.group).course}))} · ${esc(t(modeKey(groupInfo(state.group).mode)))}</small></span><span class="chevron">${uiIcon('chevronDown')}</span>`;
 button.setAttribute('aria-label',t('chooseGroup')+' · '+DATA.labels[state.group]);
}
function renderQuickGroups(){
 const element=$('quickGroups');element.hidden=!state.pinned.length;element.setAttribute('aria-label',t('pinnedGroups'));
 element.innerHTML=state.pinned.map(key=>`<button class="quick-group ${key===state.group?'on':''}" data-action="selectGroup" data-value="${esc(key)}" aria-pressed="${key===state.group}">${uiIcon('star')}<span>${esc(DATA.labels[key])}</span></button>`).join('');
}
function renderFilterSummary(){
 const rows=matchingRows(),all=matchingRows(state.week,state.day,'',0),saved=subgroupSaved();
 const different=all.some(row=>row[7]!==0),hasSubgroups=DATA.groups[state.group].some(row=>row[7]!==0);
 const lines=[!state.query&&!different?t('commonLessons'):state.subgroup===0?t('filterAll'):t('selectedFilter',{filter:subgroupName()})];
 if(state.subgroup&&all.length&&!rows.length)lines.push(t('noSubgroupToday'));
 if(saved)lines.push(t('savedForGroup'));
 $('filterSummary').textContent=lines.join(' · ');
 $('rememberSubgroup').setAttribute('aria-pressed',String(saved));
 $('rememberSubgroup').setAttribute('aria-label',t(saved?'unpinSubgroup':'pinSubgroup')+' · '+subgroupName());
 $('rememberSubgroup').innerHTML=uiIcon('bookmark');
}
function renderUtilities(){
 $('teacherShortcut').innerHTML=uiIcon('teachers')+`<span>${esc(t('forTeachers'))}</span>`;
 const accountShortcut=$('accountShortcut');
 if(accountShortcut){accountShortcut.title=t('cloudAccount');accountShortcut.setAttribute('aria-label',t('cloudAccount'))}
 $('supportButton').innerHTML=uiIcon('support');$('supportButton').setAttribute('aria-label',t('support'));
 $('quickToday').innerHTML=uiIcon('today')+`<span>${esc(t('today'))}</span>`;
 renderFreshnessShortcut();
 renderGroupButton();renderQuickGroups();renderFilterSummary();renderInstallButton();renderUpdateBanner();
}
function renderInstallButton(){
 const installed=window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;
 $('installShortcut').hidden=installed||!installPrompt;
 $('installShortcut').innerHTML=uiIcon('download')+`<span>${esc(t('installApp'))}</span>`;
}
function groupChoice(key){
 const g={key,label:DATA.labels[key],...groupInfo(key)},pinned=groupPinned(key),saved=Object.hasOwn(state.subgroupPrefs,key);
 return `<div class="group-entry"><button class="choice ${key===state.group?'on':''}" data-action="selectGroup" data-value="${esc(key)}" aria-pressed="${key===state.group}"><strong>${esc(g.label)}</strong><small>${esc(t(g.education))} · ${esc(t('course',{n:g.course}))} · ${esc(t(modeKey(g.mode)))}</small>${saved?`<small class="saved-badge">${esc(t('savedFilter',{filter:subgroupName(validSubgroup(state.subgroupPrefs[key]))}))}</small>`:''}</button><button class="pin-choice" data-action="toggleFavorite" data-value="${esc(key)}" aria-pressed="${pinned}" aria-label="${esc(t(pinned?'unpinGroup':'pinGroup'))} · ${esc(g.label)}">${uiIcon('star')}</button></div>`;
}
function renderSupport(){
 $('modalTitle').textContent=t('support');
 $('modalBody').innerHTML=`<p class="muted">${esc(t('supportHint'))}</p><button class="menu-item" data-action="reportIssue"><span>${uiIcon('flag')}${esc(t('reportIssue'))}</span>${uiIcon('chevronRight')}</button><a class="menu-item" href="${SUPPORT_LINKS.telegram}" target="_blank" rel="noopener noreferrer"><span>${uiIcon('support')} Telegram · @csenchis</span>${uiIcon('arrowUpRight')}</a><a class="menu-item" href="${SUPPORT_LINKS.max}" target="_blank" rel="noopener noreferrer"><span>${uiIcon('support')} MAX</span>${uiIcon('arrowUpRight')}</a><button class="menu-item" data-action="copyDiagnostic"><span>${uiIcon('copy')}${esc(t('copyDetails'))}</span></button><p class="muted">${esc(t('supportPrivacy'))}</p>`;
}
function renderAccessibility(){renderAppearanceSettings()}
function rowFingerprint(row){return JSON.stringify(row.slice(0,11))}
function inspectScheduleChanges(){
 if(window.bgauStudentPreview||window.bgauSandbox)return [];
 const previous=jsonRead('bash_schedule_snapshot_v1',{}),changes=[];
 for(const [group,rows] of Object.entries(DATA.groups)){
  const current=rows.map(row=>[row[0],row[1],row[2],DATA.subjects[row[3]],row[4],DATA.teachers[row[5]],row[6],row[7],row[8],row[9],row[10]]);
  const old=Array.isArray(previous[group])?previous[group]:null;
  if(old){const oldKeys=new Set(old.map(rowFingerprint)),newKeys=new Set(current.map(rowFingerprint));
   for(const row of current)if(!oldKeys.has(rowFingerprint(row)))changes.push({group,kind:'added',row});
   for(const row of old)if(!newKeys.has(rowFingerprint(row)))changes.push({group,kind:'removed',row});
  }
  previous[group]=current;
 }
 jsonSave('bash_schedule_snapshot_v1',previous);
 const history=jsonRead('bash_schedule_changes_v1',null);
 if(changes.length){state.changes=changes;state.changeDate=new Date().toISOString();jsonSave('bash_schedule_changes_v1',{changes,date:state.changeDate});del('bash_changes_dismissed_v1')}
 else if(history&&Array.isArray(history.changes)){state.changes=history.changes;state.changeDate=history.date}
 state.updateDismissed=read('bash_changes_dismissed_v1')===state.changeDate;
 return changes;
}
function relevantChanges(){return state.changes.filter(item=>item.group===state.group)}
function renderUpdateBanner(){
 const items=relevantChanges(),banner=$('updateBanner');banner.hidden=(!state.newVersion&&(!items.length||state.updateDismissed));
 $('updateDetails').dataset.action=state.newVersion?'reloadVersion':'updates';
 $('updateDetails').innerHTML=uiIcon('bells')+`<span>${esc(t(state.newVersion?'newVersionReady':'scheduleChanged',{n:items.length,group:DATA.labels[state.group]}))}</span>`;
 $('dismissUpdate').setAttribute('aria-label',t('closed'));
}
function tomorrowSchedule(clock=ufaClock()){
 const date=new Date(Date.UTC(clock.year,clock.month-1,clock.day+1));
 const week=Math.floor((date.getTime()-BASE_UTC)/604800000)+1;
 const day=date.getUTCDay();
 return {date,rows:day && week>=1 && week<=MAX_WEEK ? matchingRows(week,day,'') : []};
}
function tomorrowLesson(row){
 return [row[9]+'–'+row[10],subject(row),room(row[4]),row[7]?subgroupName(Number(row[7])):''].filter(Boolean).join(' · ');
}
function renderTomorrow(){
 const {date,rows}=tomorrowSchedule();
 const enabled=read('bash_evening_reminder')==='1' && window.Notification?.permission==='granted';
 $('modalTitle').textContent=t('tomorrow');
 const summary=rows.map(row=>'<article class="change-item"><strong>'+esc(tomorrowLesson(row))+'</strong></article>').join('');
 if(window.bgauStudentPreview||state.group===window.bgauSandbox){
  const count=new Set(rows.map(row=>row[1]+':'+row[9])).size;
  $('modalBody').innerHTML='<p class="muted">'+esc(localeDate(date))+'</p>'+
   (state.group===window.bgauSandbox?'<p><strong>Предпросмотр уведомления</strong><br>'+esc(reminderBody(count))+'</p>':'')+
   (summary||'<p>'+esc(t('noClassesTomorrow'))+'</p>');
  return;
 }
 $('modalBody').innerHTML='<button class="menu-item" data-action="eveningReminder" aria-pressed="'+enabled+'"><span>'+
  esc(t(enabled?'eveningReminder':'enableEveningReminder'))+'<small>'+esc(t(enabled?'notificationsOn':'notificationsOff'))+
  '</small></span>'+uiIcon('bells')+'</button><p class="muted">'+esc(t('reminderScope'))+'</p>'+
  '<p class="muted">'+esc(localeDate(date))+' · '+esc(DATA.labels[state.group])+'</p>'+
  (summary||'<p>'+esc(t('noClassesTomorrow'))+'</p>');
}
async function toggleEveningReminder(){
 if(!window.isSecureContext || !window.Notification || !('serviceWorker' in navigator)){
  toast(t('notificationsUnavailable'));return;
 }
 if(read('bash_evening_reminder')==='1' && Notification.permission==='granted'){
  save('bash_evening_reminder','0');
 }else{
  try{
   if(await Notification.requestPermission()!=='granted'){toast(t('notificationsDenied'));return}
   save('bash_evening_reminder','1');
   void deliverEveningReminder(ufaClock());
  }catch{toast(t('notificationsUnavailable'));return}
 }
 if(state.modal==='tomorrow'){
  renderTomorrow();
  $('modalBody').querySelector('[data-action="eveningReminder"]').focus({preventScroll:true});
 }
}
function reminderBody(count){
 const forms={one:'пара',few:'пары',many:'пар',other:'пар'};
 const summary=!count?t('noClassesTomorrow'):state.lang==='ru'?
  'Завтра '+count+' '+forms[new Intl.PluralRules('ru').select(count)]:t('lessonsCount',{n:count});
 return summary+'. '+t('openTomorrowClasses');
}
let reminderPending=false;
async function deliverEveningReminder(clock){
 if(window.bgauStudentPreview || window.bgauSandbox || clock.hour<19 || reminderPending || read('bash_evening_reminder')!=='1' ||
    window.Notification?.permission!=='granted' || !('serviceWorker' in navigator))return;
 const group=state.group;
 const {date,rows}=tomorrowSchedule(clock);
 const dayKey=date.toISOString().slice(0,10);
 if(read('bash_evening_sent')===dayKey)return;
 reminderPending=true;
 try{
  const registration=await navigator.serviceWorker.getRegistration();
  if(!registration?.active || state.group!==group || read('bash_evening_reminder')!=='1' || read('bash_evening_sent')===dayKey)return;
  const count=new Set(rows.map(row=>row[1]+':'+row[9])).size;
  const body=reminderBody(count);
  await registration.showNotification(t('tomorrow'),{
   body,icon:'./icon-192.png',tag:'bashgau-tomorrow-'+dayKey,data:{tomorrow:true}
  });
  save('bash_evening_sent',dayKey);
 }catch{}finally{reminderPending=false}
}

function renderUpdates(){
 $('modalTitle').textContent=t('updates');const items=relevantChanges();
 const enabled=state.notifications&&'Notification' in window&&Notification.permission==='granted';
 $('modalBody').innerHTML=`<p class="muted">${esc(t('updateHint'))}</p>${state.newVersion?`<button class="primary" data-action="reloadVersion">${esc(t('newVersionReady'))}</button>`:''}<button class="menu-item" data-action="notifications" aria-pressed="${enabled}"><span class="menu-copy">${esc(t('notifyChanges'))}<small>${esc(t(enabled?'notificationsOn':'notificationsOff'))}</small></span>${uiIcon('bells')}</button><p class="muted">${esc(t('notificationScope'))}</p>${state.changeDate&&items.length?`<p class="muted">${esc(new Intl.DateTimeFormat(LOCALES[state.lang],{dateStyle:'medium',timeStyle:'short',timeZone:UFATZ}).format(new Date(state.changeDate)))}</p>`:''}${items.length?items.slice(0,80).map(item=>{const r=item.row,sid=DATA.subjects.indexOf(r[3]),name=state.lang==='ru'?r[3]:SUBJECT_TRANSLATIONS[state.lang]?.[sid]||r[3];return `<article class="change-item"><span class="change-label">${esc(t(item.kind))}</span><strong>${esc(name)}</strong><span>${esc(I18N[state.lang].longDays[r[0]-1])} · ${esc(r[9])}–${esc(r[10])} · ${esc(r[7]?subgroupName(r[7]):t('allGroups'))}</span><small>${esc(t('room'))}: ${esc(room(r[4])||'—')} · ${esc(t('weeks'))}: ${esc(r[8].join(', '))}</small></article>`}).join(''):`<div class="empty"><span class="empty-icon">${uiIcon('schedule')}</span><strong>${esc(t('noChanges'))}</strong><span>${esc(t('firstSnapshot'))}</span></div>`}`;
}
async function toggleNotifications(){
 if(state.notifications){state.notifications=false;save('bash_change_notifications','0');renderUpdates();return}
 if(!window.isSecureContext||!('Notification' in window)||!('serviceWorker' in navigator)){toast(t('notificationsUnavailable'));return}
 try{
  const permission=await Notification.requestPermission();
  state.notifications=permission==='granted';save('bash_change_notifications',state.notifications?'1':'0');
  toast(t(state.notifications?'notificationsEnabled':'notificationsDenied'));renderUpdates();
 }catch{toast(t('notificationsUnavailable'))}
}
async function notifyScheduleChanges(changes){
 const items=changes.filter(item=>item.group===state.group);
 if(!items.length||!state.notifications||!('Notification' in window)||Notification.permission!=='granted'||!('serviceWorker' in navigator))return;
 try{const registration=await navigator.serviceWorker.getRegistration();if(registration?.active)await registration.showNotification(t('app'),{body:t('scheduleChanged',{group:DATA.labels[state.group],n:items.length}),icon:'./icon-192.png',badge:'./icon-192.png',tag:'bashgau-schedule-'+state.group,data:{url:new URL('./',location.href).href}})}catch{}
}
let lastVersionCheck=0,versionChecking=false;
async function checkNewVersion(force=false){
 if(versionChecking||document.hidden||navigator.onLine===false||location.protocol==='file:'||(force!==true&&Date.now()-lastVersionCheck<60000)){renderFreshnessShortcut();return}
 versionChecking=true;lastVersionCheck=Date.now();renderFreshnessShortcut();
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000);
 try{
  const url=new URL('./index.html',location.href);url.searchParams.set('version-check',String(Date.now()));
  const response=await fetch(url,{cache:'no-store',signal:controller.signal});if(!response.ok)throw new Error('Publication unavailable');
  const source=await response.text(),version=source.match(/<meta name="app-version" content="([^"]+)"/);if(!version)throw new Error('Publication version missing');
  const order=compareRelease(version[1],APP_RELEASE);if(order===null)throw new Error('Invalid publication version');
  state.newVersion=order>0;state.publicationStatus=order>0?'new':order<0?'ahead':'current';state.publicationCheckedAt=new Date().toISOString();
  jsonSave('bash_publication_check_v1',{version:APP_RELEASE,checkedAt:state.publicationCheckedAt});renderUpdateBanner();
 }catch{state.publicationStatus='failed'}finally{versionChecking=false;clearTimeout(timeout);renderFreshnessShortcut()}
}
function reloadVersion(){location.reload()}
function initializeGestures(){
 const modal=$('modal'),panel=modal.querySelector('.panel'),body=$('modalBody');let drag=null,ignoreUntil=0;
 const clear=()=>{panel.style.removeProperty('transform');panel.style.removeProperty('transition');panel.style.removeProperty('animation');panel.style.removeProperty('--sheet-offset')};
 modal.addEventListener('touchstart',event=>{
  ignoreUntil=0;
  if(!matchMedia('(max-width:760px)').matches||event.touches.length!==1||event.target.closest('input,textarea,select')||!panel.contains(event.target))return;
  const touch=event.touches[0];drag={x:touch.clientX,y:touch.clientY,at:performance.now(),active:false,dy:0,eligible:!!event.target.closest('.sheet-grip,.panel-head')||body.scrollTop<=1};
 },{passive:true});
 modal.addEventListener('touchmove',event=>{
  if(!drag||event.touches.length!==1||!drag.eligible)return;
  const touch=event.touches[0],dx=touch.clientX-drag.x,dy=touch.clientY-drag.y;
  if(!drag.active){if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)){drag=null;return}if(dy<-10){drag=null;return}if(dy<10||dy<Math.abs(dx)*1.3)return;drag.active=true;panel.style.animation='none';panel.style.transition='none'}
  drag.dy=Math.max(0,dy);if(event.cancelable)event.preventDefault();panel.style.transform=`translateY(${drag.dy*.9}px)`;
 },{passive:false});
 const finish=cancelled=>{
  if(!drag)return;const value=drag;drag=null;if(!value.active)return;
  ignoreUntil=performance.now()+350;const velocity=value.dy/Math.max(1,performance.now()-value.at);
  if(!cancelled&&(value.dy>90||(value.dy>45&&velocity>.5))){panel.style.setProperty('--sheet-offset',value.dy*.9+'px');panel.style.removeProperty('transform');panel.style.removeProperty('animation');closeModal();setTimeout(clear,260)}
  else{panel.style.transition=reducedMotion()?'none':'transform .3s cubic-bezier(.22,1,.36,1)';panel.style.transform='translateY(0)';setTimeout(clear,320)}
 };
 modal.addEventListener('touchend',()=>finish(false),{passive:true});modal.addEventListener('touchcancel',()=>finish(true),{passive:true});
 modal.addEventListener('click',event=>{if(performance.now()<ignoreUntil){event.preventDefault();event.stopImmediatePropagation()}},true);
 let swipe=null,surfaceIgnoreUntil=0;
 const surface=$('appShell');
 const nav=$('dayNav'),cards=$('cards'),footer=$('footer');
 function begin(e){
  if(e.touches.length!==1){endSwipe(null);return}
  if(!glassPhone.matches||e.target.closest('input,textarea,select,.subgroup-tools'))return;
  const zone=e.target.closest('#footer,.agenda,#dayNav');
  if(!zone)return;
  const p=e.touches[0];
  swipe={zone,x:p.clientX,y:p.clientY,dx:0,dy:0};
 }
 function track(e){
  if(!swipe||e.touches.length!==1)return;
  const p=e.touches[0],s=swipe;
  s.dx=p.clientX-s.x;s.dy=p.clientY-s.y;
  if(!s.mode){
   if(Math.max(Math.abs(s.dx),Math.abs(s.dy))<10)return;
   if(s.zone===footer&&s.dy<-Math.abs(s.dx)){
    s.mode='menu';openModal('menu');modal.classList.add('drag-open');
   s.height=panel.offsetHeight;
   }else if(s.zone!==footer&&Math.abs(s.dx)>1.65*Math.abs(s.dy))s.mode='day';
   else if(s.zone===nav&&Math.abs(s.dy)>1.4*Math.abs(s.dx))s.mode='week';
   else {swipe=null;return}
  }
  if(e.cancelable)e.preventDefault();
  if(s.mode==='menu'){
   panel.style.setProperty('--pull',Math.max(0,Math.min(s.height,s.height+s.dy))+'px');
   modal.style.opacity=String(Math.min(1,.25-s.dy/180));
  }else if(!reducedMotion()){
   nav.classList.add('tracking');
   if(s.mode==='day'){
    cards.style.translate=Math.max(-120,Math.min(120,s.dx*.75))+'px 0';
    positionDay(state.day-1-Math.max(-1,Math.min(1,s.dx/120)));
   }else nav.style.translate='0 '+Math.max(-12,Math.min(24,s.dy*.32))+'px';
  }
 }
 function endSwipe(e){
  const s=swipe;swipe=null;
  if(!s?.mode)return;
  const ok=e?.type==='touchend';
  surfaceIgnoreUntil=performance.now()+350;
  nav.classList.remove('tracking');
  if(s.mode==='menu'){
   const from=panel.style.getPropertyValue('--pull');
   modal.classList.remove('drag-open');modal.style.removeProperty('opacity');panel.style.removeProperty('--pull');
   panel.style.animation='none';
   if(!ok||s.dy>-55){panel.style.removeProperty('animation');closeModal()}
   else if(!reducedMotion())panel.animate([{transform:'translateY('+from+')'},{transform:'none'}],{duration:270,easing:'ease-out'});
   return;
  }
  const moving=s.mode==='day'?cards:nav,from=moving.style.translate;
  moving.style.removeProperty('translate');
  const before=state.week*7+state.day;
  if(ok&&s.mode==='day'&&Math.abs(s.dx)>55&&Math.abs(s.dx)>1.5*Math.abs(s.dy))moveDay(s.dx<0?1:-1);
  if(ok&&s.mode==='week'&&Math.abs(s.dy)>38&&(s.dy>0)!==expandedWeek)toggleGlassWeek();
  if(before===state.week*7+state.day&&from&&!reducedMotion())moving.animate([{translate:from},{translate:'0px 0px'}],{duration:230,easing:'ease-out'});
  positionDay(state.day-1);
 }
 for(const zone of [surface,footer]){
  zone.addEventListener('touchstart',begin,{passive:true});
  zone.addEventListener('touchmove',track,{passive:false});
  zone.addEventListener('touchend',endSwipe,{passive:true});
  zone.addEventListener('touchcancel',endSwipe,{passive:true});
 }
 footer.addEventListener('click',event=>{if(performance.now()<surfaceIgnoreUntil){event.preventDefault();event.stopImmediatePropagation()}},true);
 surface.addEventListener('click',event=>{if(performance.now()<surfaceIgnoreUntil){event.preventDefault();event.stopImmediatePropagation()}},true);
 $('dayNav').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();moveDay(event.key==='ArrowRight'?1:-1);$('dayNav').querySelector('[aria-pressed="true"]')?.focus()});
}
function moveDay(direction){
 if(state.query){state.query='';$('lessonSearch').value=''}
 let day=state.day+direction,week=state.week;
 if(day>6){if(week>=MAX_WEEK)return;day=1;week++}else if(day<1){if(week<=1)return;day=6;week--}
 state.week=week;setDay(day,direction);
}

function semesterDateRange(week){
 const f=new Intl.DateTimeFormat(LOCALES[state.lang],{day:'numeric',month:'short',timeZone:'UTC'});
 return f.format(dateOf(week,1))+' – '+f.format(dateOf(week,6));
}
function renderDaySummary(rows){
 let el=$('daySummary');if(!el){el=document.createElement('div');el.id='daySummary';el.className='day-summary';$('summaryCount').after(el)}
 el.hidden=!!state.query||!rows.length;if(el.hidden){el.innerHTML='';return}
 const slots=[...new Map(rows.map(r=>[r[9]+r[10],{start:toMinutes(r[9]),end:toMinutes(r[10])}])).values()].sort((a,b)=>a.start-b.start);
 let duration=0,end=0;for(const slot of slots){duration+=Math.max(0,slot.end-Math.max(slot.start,end));end=Math.max(end,slot.end)}
 const first=rows.reduce((a,b)=>toMinutes(a[9])<toMinutes(b[9])?a:b),last=rows.reduce((a,b)=>toMinutes(a[10])>toMinutes(b[10])?a:b);
 el.innerHTML=`<span>${esc(first[9])}–${esc(last[10])}</span><span>${esc(t('classMinutes',{n:duration}))}</span>`;
}
function lessonGap(rows,index){
 if(state.query||!index)return '';
 const row=rows[index],before=rows.slice(0,index).filter(x=>x[0]===row[0]);if(!before.length)return '';
 const end=Math.max(...before.map(x=>toMinutes(x[10]))),gap=toMinutes(row[9])-end;if(gap<10)return '';
 return `<div class="lesson-gap ${gap>=45?'long':''}">${uiIcon('clock')}<span>${esc(t(gap>=45?'freeWindow':'classBreak',{n:gap}))}</span></div>`;
}
function goToday(scrollToLesson=false){
 state.query='';$('lessonSearch').value='';state.week=currentWeek();state.day=Math.min(today(),6);state.openCard=-1;render(true);
 if(scrollToLesson)requestAnimationFrame(()=>{const card=$('cards').querySelector('.card.live')||$('cards').querySelector('.card');card?.scrollIntoView({behavior:reducedMotion()?'instant':'smooth',block:'center'})});
}
function nextTeachingDay(){
 const from=(state.week-1)*6+state.day;
 for(let slot=from;slot<MAX_WEEK*6;slot++){
  const week=Math.floor(slot/6)+1,day=slot%6+1;if(!matchingRows(week,day,'').length)continue;
  state.query='';$('lessonSearch').value='';state.week=week;state.day=day;state.openCard=-1;render(true);return;
 }
 toast(t('noFurtherLessons'));
}
function syncJumpToCurrent(){
 const el=$('jumpCurrent');if(!el)return;const c=ufaClock(),day=ufaDay(c),minute=c.hour*60+c.minute;
 const current=day?matchingRows(currentWeek(),day,'').find(r=>toMinutes(r[9])<=minute&&minute<toMinutes(r[10])):null;
 if(!current||state.modal||!$('onboard').hidden){el.hidden=true;return}
 const card=$('cards').querySelector('.card.live'),rect=card?.getBoundingClientRect();
 el.hidden=!!(rect&&rect.top>=0&&rect.top<innerHeight-180);el.textContent=t('jumpCurrent');
}
let jumpFrame=0;
window.addEventListener('scroll',()=>{if(!jumpFrame)jumpFrame=requestAnimationFrame(()=>{jumpFrame=0;syncJumpToCurrent()})},{passive:true});
function undoAppearance(){
 if(!state.appearanceAtOpen)return;
 state.appearance=normalizeAppearance(state.appearanceAtOpen);jsonSave('bash_appearance_v1',state.appearance);themeApply();renderAppearanceSettings();toast(t('appearanceUndone'));
}
function compareRelease(a,b){
 const parse=value=>/^\d{4}-\d{2}-\d{2}(?:\.\d+)?$/.test(value)?value.split(/[-.]/).map(Number):null;
 const x=parse(a),y=parse(b);if(!x||!y)return null;
 for(let i=0;i<4;i++){if((x[i]||0)!==(y[i]||0))return (x[i]||0)>(y[i]||0)?1:-1}return 0;
}

const initialChanges=inspectScheduleChanges();
initializeGestures();
setInterval(checkNewVersion,300000);
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',event=>{if(event.data?.type==='OPEN_SCHEDULE_CHANGES')openModal('updates');if(event.data?.type==='OPEN_TOMORROW')openModal('tomorrow')});
if(new URLSearchParams(location.search).get('changes')==='1'&&state.languageChosen){setTimeout(()=>openModal('updates'),350);history.replaceState(null,'',location.pathname+location.hash)}
if(new URLSearchParams(location.search).get('tomorrow')==='1'&&state.languageChosen){
 setTimeout(()=>openModal('tomorrow'),350);
 const url=new URL(location.href);url.searchParams.delete('tomorrow');history.replaceState(null,'',url);
}
window.addEventListener('online',()=>checkNewVersion(true));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkNewVersion()});

if(privateLayoutKey)applyPrivateLayout(read(privateLayoutKey,'mint'));
const brandImage=$('brandIcon');brandImage.addEventListener('load',()=>{brandImage.hidden=false;$('brandFallback').hidden=true});brandImage.addEventListener('error',()=>{brandImage.hidden=true;$('brandFallback').hidden=false});brandImage.src='./icon.png';
render(true);
if(!state.languageChosen){$('onboardLanguages').innerHTML=languageChoices();$('onboard').hidden=false;syncOverlays()}
const tomorrowBadge=$('tomorrowNew');
if(tomorrowBadge && read('bash_tomorrow_feature_opened')!=='1'){
 tomorrowBadge.hidden=false;
 if(read('bash_tomorrow_feature_seen')!=='1'){
  save('bash_tomorrow_feature_seen','1');
  tomorrowBadge.classList.add('feature-pulse');
 }
}
setupOffline();
checkNewVersion();
let lastScheduleMinute='',lastCalendarDay='',trackedWeek=currentWeek(),trackedDay=today();
function tick(){
 if(document.hidden)return;
 renderStatus();refreshTeacherLive();syncJumpToCurrent();const c=ufaClock(),calendar=`${c.year}-${c.month}-${c.day}`,stamp=`${calendar} ${c.hour}:${c.minute}`;
 if(lastCalendarDay&&calendar!==lastCalendarDay){if(state.week===trackedWeek&&state.day===Math.min(trackedDay,6)){state.week=currentWeek();state.day=Math.min(today(),6)}trackedWeek=currentWeek();trackedDay=today();render()}
 if(stamp!==lastScheduleMinute){lastScheduleMinute=stamp;void deliverEveningReminder(c);if(document.activeElement?.id!=='noteText')renderCards()}
 lastCalendarDay=calendar;
}
setInterval(tick,1000);document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('animations-paused',document.hidden);if(!document.hidden){tick();refreshOfflineHint()}});

/* ===== AURORA GLASS: слой движения (свет за курсором, наклон карточек, волны при нажатии, каскад в окнах) ===== */
(()=>{
 try{
  const root=document.documentElement;
  const calm=()=>{try{return typeof reducedMotion==='function'?reducedMotion():matchMedia('(prefers-reduced-motion: reduce)').matches}catch{return false}};

  /* Свет за курсором и мягкий 3D-наклон карточки под мышью (только мышь) */
  let raf=0,px=0,py=0,over=null;
  const tick=()=>{
   raf=0;
   root.style.setProperty('--gx',px+'px');root.style.setProperty('--gy',py+'px');
   const card=over&&over.closest?over.closest('.card'):null;
   if(!card)return;
   const r=card.getBoundingClientRect();
   if(!r.width||!r.height)return;
   const x=(px-r.left)/r.width,y=(py-r.top)/r.height;
   card.style.setProperty('--mx',(x*100).toFixed(1)+'%');
   card.style.setProperty('--my',(y*100).toFixed(1)+'%');
   if(card.querySelector('.detail')){card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');return}
   card.style.setProperty('--ry',((x-.5)*7).toFixed(2)+'deg');
   card.style.setProperty('--rx',((.5-y)*5).toFixed(2)+'deg');
  };
  addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||calm())return;
   px=e.clientX;py=e.clientY;over=e.target;
   if(!raf)raf=requestAnimationFrame(tick);
  },{passive:true});
  addEventListener('pointerout',e=>{
   const card=e.target&&e.target.closest?e.target.closest('.card'):null;
   if(card&&!card.contains(e.relatedTarget instanceof Node?e.relatedTarget:null)){card.style.removeProperty('--rx');card.style.removeProperty('--ry')}
  },{passive:true});

  /* Волна от точки нажатия на кнопках */
  addEventListener('pointerdown',e=>{
   if(calm()||(e.pointerType==='mouse'&&e.button!==0))return;
   const el=e.target&&e.target.closest?e.target.closest('button'):null;
   if(!el||el.querySelector('.fx-ripple')||el.disabled||el.hidden||el.closest('.sheet-grip')||el.matches('.footer .credit'))return;
   const r=el.getBoundingClientRect();if(!r.width)return;
   const d=Math.max(r.width,r.height)*2.2;
   const wave=document.createElement('span');
   wave.className='fx-ripple';wave.setAttribute('aria-hidden','true');
   wave.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
   const wasStatic=getComputedStyle(el).position==='static',prevOverflow=el.style.overflow;
   if(wasStatic)el.style.position='relative';
   el.style.overflow='hidden';
   el.appendChild(wave);
   setTimeout(()=>{
    wave.remove();
    if(!el.querySelector('.fx-ripple')){el.style.overflow=prevOverflow;if(wasStatic)el.style.position=''}
   },800);
  },{passive:true});

  /* Каскадное появление содержимого окон в момент открытия */
  for(const id of ['modal','onboard']){
   const el=document.getElementById(id);if(!el)continue;
   el.classList.remove('fx-open');
   new MutationObserver(()=>{
    if(el.hidden){clearTimeout(el._fx);el.classList.remove('fx-open');return}
    el.classList.remove('fx-open');void el.offsetWidth;el.classList.add('fx-open');
    clearTimeout(el._fx);el._fx=setTimeout(()=>el.classList.remove('fx-open'),1500);
   }).observe(el,{attributes:true,attributeFilter:['hidden']});
  }
 }catch(error){console.warn('Aurora motion layer skipped:',error)}
})();
