import type { Question } from './types';

export const questions: Question[] = [
  // GENERAL
  {
    id: 'gen-1',
    category: 'General',
    question: '¿Tecnologías usadas? (Si no las ha respondido en resumen)',
  },
  {
    id: 'gen-2',
    category: 'General',
    question: '¿Has estado en cliente alguna vez? (Oficinas directamente)',
  },
  {
    id: 'gen-3',
    category: 'General',
    question: 'Para ti ¿Cuál es la diferencia entre ser Junior o Senior?',
  },
  {
    id: 'gen-4',
    category: 'General',
    question: '¿Cuál es tu motivo para el cambio? ¿Qué nuevas tecnologías buscas?',
  },
  {
    id: 'gen-5',
    category: 'General',
    question: '¿Cuál es tu lenguaje de programación con el que mejor te manejas y por qué?',
  },
  {
    id: 'gen-6',
    category: 'General',
    question: 'De las tecnologías y lenguajes que conoces ¿Cuál crees que es la que más deberías mejorar o la que menos cómo te sientas y por qué?',
  },
  {
    id: 'gen-7',
    category: 'General',
    question: '¿Cuál es tu definición de trabajo en equipo?',
  },
  {
    id: 'gen-8',
    category: 'General',
    question: 'En el caso de que no sea estable en el trabajo porque haya rotado en poco tiempo preguntar el por qué.',
  },
  {
    id: 'gen-9',
    category: 'General',
    question: '¿Has trabajado con la nube? Azure o AWS ¿Cuál preferirías?',
  },
  {
    id: 'gen-10',
    category: 'General',
    question: '¿Cuántos años llevas trabajando orientando a resultados a cliente? (Entregas al cliente, preocupación por los resultados)',
  },
  {
    id: 'gen-11',
    category: 'General',
    question: 'Si tuvieras que crear una ventana con un panel de búsqueda:',
    details: (
      <ul className="list-disc pl-5 space-y-2">
        <li>¿Qué componentes y servicios necesitarás crear en angular?</li>
        <li>¿Qué clases necesitas en el backend?</li>
        <li>¿Qué necesitas en BD?</li>
      </ul>
    ),
  },

  // BECARIO
  {
    id: 'bec-1',
    category: 'Becario',
    question: '¿Qué asignatura te ha gustado más? Con la que te hayas sentido mas como y te hubiera gustado dedicar más tiempo. Si muestra interés intentar indagar un poco más.',
  },
  {
    id: 'bec-2',
    category: 'Becario',
    question: '¿Qué práctica es la que más te ha gustado en la carrera?',
  },
  {
    id: 'bec-3',
    category: 'Becario',
    question: '¿Has realizado prácticas en grupo?',
    details: (
      <ul className="list-disc pl-5 space-y-2">
        <li>¿Cómo os organizabais en el grupo para hacer los trabajos?</li>
        <li>Cómo te organizabas tu personalmente para cumplir con tus responsabilidades en el grupo.</li>
      </ul>
    ),
  },

  // JUNIOR
  {
    id: 'jun-1',
    category: 'Junior',
    question: '¿Cuál ha sido el problema más grande que te hayas enfrentado? (Ej: Fuego en producción, desarrollo que no funciona, comprometerte a algo que no llegas a tiempo, etc)',
  },
  {
    id: 'jun-2',
    category: 'Junior',
    question: '¿Cuál ha sido el desarrollo más grande al que te hayas enfrentado? (Ej: desarrollo complejo, aplicación compleja, arquitectura compleja, solución innovadora)',
  },
  {
    id: 'jun-3',
    category: 'Junior',
    question: '¿Qué sueles hacer en los ratos libres? (Ej: tu responsable no te ha dado tareas y estas libre - mejorar querys, cursos, mejorar rendimiento aplicación, buscar puntos débiles en la aplicación)',
  },
  {
    id: 'jun-4',
    category: 'Junior',
    question: '¿Cómo te sueles organizar las tareas de desarrollo? Prioridad, duración, etc (Ej: te llegan 3 tareas de larga duración, 1 corta y tienes que contestar a 2 correos)',
  },

  // SENIOR
  {
    id: 'sen-1',
    category: 'Senior',
    question: '¿Qué te parece Entity Framework? Te gusta sql? ¿Qué preferirías o en qué situación lo utilizarías?',
  },
  {
    id: 'sen-2',
    category: 'Senior',
    question: '¿Te gustan los frameworks o librerías? Prefieres utilizar html, css y javascript o una capa por encima como angular, react, vue.',
  },
  {
    id: 'sen-3',
    category: 'Senior',
    question: '¿Para ti es importante intentar estar actualizado en cuanto a otras tecnologías o nuevos avances en técnicas de desarrollo, metodologías?',
  },
  {
    id: 'sen-4',
    category: 'Senior',
    question: '¿Sueles interesarte por otras tecnologías en las que no sueles trabajar? Si sueles trabajar con .NET, ¿le echas un vistazo a Java?',
  },
  {
    id: 'sen-5',
    category: 'Senior',
    question: '¿Sueles tener en cuenta los principios SOLID?',
  },
  {
    id: 'sen-6',
    category: 'Senior',
    question: '¿Sueles utilizar los patrones de diseño? ¿Sueles tenerlos en cuenta?',
  },

  // A PILLAR
  {
    id: 'pill-1',
    category: 'A Pillar',
    question: 'Diferencias entre framework y librería?',
    details: 'Solución: Framework proporciona un marco de trabajo para construir aplicaciones y librerías únicamente solucionan problemas concretos (gráficos, traducciones, etc).',
  },
  {
    id: 'pill-2',
    category: 'A Pillar',
    question: 'Diferencias entre GIT y TFS?',
    details: (
      <div>
        <p>Solución:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>TFS es un control de versiones centralizado (Git contiene ramas locales y de repositorio).</li>
          <li>TFS no atiende a los tipos de archivo para realizar el merge. Git diferencia los tipos de archivos para realizar los merge de una forma u otra.</li>
          <li>Git tiene más potencia por numerosas funciones como rebase.</li>
          <li>Git proporciona más flexibilidad de gestión de ramas.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'pill-3',
    category: 'A Pillar',
    question: '¿Cuáles son los principios SOLID?',
    details: (
      <div className="space-y-3">
        <p><strong>S: Single responsibility principle o Principio de responsabilidad única:</strong> Como supropio nombre indica, establece que una clase, componente o microservicio debe ser responsable de una sola cosa (el tan aclamado término “decoupled” en inglés). Si por el contrario, una clase tiene varias responsabilidades, esto implica que el cambio en una responsabilidad provocará la modificación en otra responsabilidad.</p>
        <p><strong>O: Open/closed principle o Principio de abierto/cerrado:</strong> Establece que las entidades software (clases, módulos y funciones) deberían estar abiertos para su extensión, pero cerrados para su modificación.</p>
        <p><strong>L: Liskov substitution principle o Principio de sustitución de Liskov:</strong> Declara que una subclase debe ser sustituible por su superclase, y si al hacer esto, el programa falla, estaremos violando este principio. Cumpliendo con este principio se confirmará que nuestro programa tiene una jerarquía de clases fácil de entender y un código reutilizable.</p>
        <p><strong>I: Interface segregation principle o Principio de segregación de la interfaz:</strong> Este principio establece que los clientes no deberían verse forzados a depender de interfaces que no usan. Dicho de otra manera, cuando un cliente depende de una clase que implementa una interfaz cuya funcionalidad este cliente no usa, pero que otros clientes sí usan, este cliente estará siendo afectado por los cambios que fuercen otros clientes en dicha interfaz.</p>
        <p><strong>D: Dependency inversion principle o Principio de inversión de dependencia:</strong> Establece que las dependencias deben estar en las abstracciones, no en las concreciones. Es decir: Los módulos de alto nivel no deberían depender de módulos de bajo nivel. Ambos deberían depender de abstracciones. Las abstracciones no deberían depender de detalles. Los detalles deberían depender de abstracciones. En algún momento nuestro programa o aplicación llegará a estar formado por muchos módulos. Cuando esto pase, es cuando debemos usar inyección de dependencias, lo que nos permitirá controlar las funcionalidades desde un sitio concreto en vez de tenerlas esparcidas por todo el programa. Además, este aislamiento nos permitirá realizar testing mucho más fácilmente.</p>
      </div>
    ),
  },
  {
    id: 'pill-4',
    category: 'A Pillar',
    question: '¿Cuál es la diferencia entre concurrencia y paralelismo?',
    details: (
      <div className="space-y-2">
        <p><strong>Concurrencia:</strong> La concurrencia es la capacidad del CPU para procesar más de un proceso al mismo tiempo. Cada uno de los procesos no tiene porque estar relacionados unos con otros.</p>
        <p><strong>Paralelismo:</strong> El paralelismo es la capacidad de dividir una tarea en fracciones mas pequeñas y ejecutarlas de forma concurrente. Al final se deben juntar todos resultado de tal manera que cada uno de los procesos afecta al resultado final.</p>
      </div>
    ),
  },

  // FRONTEND
  {
    id: 'front-1',
    category: 'Frontend',
    subCategory: 'Angular',
    question: 'Diferencias entre promesa y observable.',
    details: 'Solución: Ambos son peticiones asíncronas pero la promesa devuelve un único resultado mientras que el observable permite escuchar a los cambios de una variable a voluntad de los métodos suscritos.',
  },
  {
    id: 'front-2',
    category: 'Frontend',
    subCategory: 'Angular',
    question: 'Diferencias entre AngularJS y Angular.',
    details: (
        <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Angular usa typescript que es un conjunto del transpilado de javascript ES6 y compatible con el ES5.</li>
            <li>Angular JS esta basado en javascript y se basa en controladores y directivas (Modelo Vista Controlador). Controlador componente central y administra la lógica.</li>
            <li>Angular está basado en componentes que son directivas modeladas. Dos tipos estructurales (cambian el diseño del DOM) y de asignación (cambia el comportamiento del DOM).</li>
            <li>Angular js no soporta los dispositivos móviles y ANGULAR si.</li>
            <li>Angular tiene mejor rendimiento por su nuevo marco de trabajo.</li>
        </ul>
    )
  },
  {
    id: 'front-3',
    category: 'Frontend',
    subCategory: 'Angular',
    question: '¿Qué es un servicio y para que se usa?',
    details: 'Solución: Es una capa encargada de gestionar los datos de nuestra aplicación. Es posible heredarla en todo el scope de la aplicación y permite conectarse a un backend.',
  },
  {
    id: 'front-4',
    category: 'Frontend',
    subCategory: 'Angular',
    question: '¿Ventajas de usar componentes?',
    details: 'Solución: Código reutilizable, ahorras tiempo de desarrollo.',
  },
  {
    id: 'front-5',
    category: 'Frontend',
    subCategory: 'Javascript',
    question: '¿Diferencia entre Javascript y Typescript?',
    details: (
        <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Javascript lenguaje de secuencias de comandos dinámico que se utiliza para crear páginas web interactivas por lo que no está diseñado para aplicaciones complejas.</li>
            <li>Typescript es un lenguaje estático orientado solamente a objetos. Se transpila para convertirlo en JS.</li>
        </ul>
    )
  },
  {
    id: 'front-6',
    category: 'Frontend',
    subCategory: 'CSS',
    question: 'Cómo dibujarías (más o menos) el símbolo de wifi solo con css.',
    details: (
        <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Varios div anidados.</li>
            <li>El div del dentro un background negro.</li>
            <li>Los div de fuera un border top negro y un border radius 50%.</li>
        </ul>
    )
  },

  // BACKEND
  {
    id: 'back-1',
    category: 'Backend',
    question: 'Tienes una aplicación con una potencia de negocio compleja. ¿Cómo balancearías los desarrollos que contienen lógica de negocio entre el back y el front?',
    details: (
        <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Situación de un entorno de microservicios.</li>
            <li>Situación de un api para un front.</li>
        </ul>
    )
  },
  {
    id: 'back-2',
    category: 'Backend',
    question: 'Cuando introdujeron en el compilador de .net el tratamiento de llamadas asíncronas con el await y async ¿ qué te pareció esa solución? ¿La sueles utilizar? ¿Crees que es útil?',
  },
  {
    id: 'back-3',
    category: 'Backend',
    subCategory: 'Servicios',
    question: '¿Qué relación hay entre un api y un endpoint?',
    details: 'Solución: Un servicio web facilita la comunicación entre dos equipos y el api es la interfaz y conjunto de accesos a la aplicación. Realmente es el conjunto de endpoints. El endpoint es la ubicación donde se publica la entrada al servicio.',
  },
  {
    id: 'back-4',
    category: 'Backend',
    subCategory: 'Servicios',
    question: '¿Diferencias entre APIs y Microservicios?',
    details: (
        <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Un api es un contrato que proporciona orientación para que un consumidor use un determinado servicio. Uso en aplicaciones monolíticas o consumo de datos de otro servicios.</li>
            <li>Un microservicio es un diseño arquitectónico que separa las partes de una aplicación en pequeños servicios independientes.</li>
        </ul>
    )
  },
  {
    id: 'back-5',
    category: 'Backend',
    subCategory: 'Servicios',
    question: '¿Diferencias entre SOAP y REST?',
    details: (
        <div className="space-y-3">
            <p><strong>REST:</strong></p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
                <li>Conjunto de principios arquitectónicos que se ajusta a las necesidades de servicios web y aplicaciones móviles.</li>
                <li>Se realiza una solicitud con protocolo de transferencia de hipertexto (http).</li>
                <li>Se puede enviar cualquier formato (html, xml, texto, json). El más común es JSON.</li>
                <li>Son más flexibles y se pueden configurar con mayor flexibilidad.</li>
            </ul>
            <p><strong>SOAP:</strong></p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
                <li>Protocolo simple de acceso a objetos es un protocolo oficial de cuyo mantenimiento se encarga el Consorcio World Wide Web (W3C).</li>
                <li>Al ser un protocolo que se encarga de comunicar información entre 2 aplicaciones de distintos lenguajes, es más lento de procesar y desarrollar.</li>
                <li>Tiene estándares para validar la seguridad los usuarios (WS-Security).</li>
                <li>Lenguaje de descripción de servicios web (WSDL). Definición de todo el servicio por validación de contrato.</li>
                <li>La petición puede ser por http, SMTP, TCP pero el lenguaje de comunicación es siempre XML.</li>
            </ul>
        </div>
    )
  },
  {
    id: 'back-6',
    category: 'Backend',
    subCategory: '.NET',
    question: '¿Diferencias entre lambda y linq?',
    details: 'Solución: La lambda es un delegado anónimo. La linq es una biblioteca que contiene un conjunto de métodos de extensión (Ienumerable) que hace uso extensión de lambdas.',
  },
  {
    id: 'back-7',
    category: 'Backend',
    subCategory: '.NET',
    question: '¿Qué es un delegado?',
    details: 'Solución: Es una referencia a un método con parámetros de entrada y un valor de retorno.',
  },
  {
    id: 'back-8',
    category: 'Backend',
    subCategory: '.NET',
    question: '¿Cuándo utilizarías una transacción de SQL?',
    details: 'Solución: Cuando quieres guardar datos en distintas tablas con la opción de poder deshacer los cambios si en algún caso falla el guardado. Un ejemplo puede ser al implementar una transferencia entre 2 cuentas en una banca online.',
  },
  {
    id: 'back-9',
    category: 'Backend',
    subCategory: '.NET',
    question: '¿En qué casos se utiliza la inyección de dependencias?',
    details: 'Solución: Es un diseño de patrones utilizado para implementar el principio SOLID de inversión de dependencia.',
  },

  // BASES DE DATOS
  {
    id: 'db-1',
    category: 'Bases de datos',
    question: '¿Diferencia entre INNER y LEFT JOIN?',
    details: 'Se diferencian en el conjunto de datos que devuelven. El inner join devuelve la intersección entre ambas tablas. El left join devuelve los datos de la primera tabla y los que coinciden con la segunda.',
  },
  {
    id: 'db-2',
    category: 'Bases de datos',
    question: '¿Para qué sirven los índices?',
    details: 'Es una estructura de datos definida sobre una columna o tabla y que permite localizar de forma rápida las filas de la tabla en base a los contenidos de la columna indexada.',
  },
  {
    id: 'db-3',
    category: 'Bases de datos',
    question: '¿Diferencias entre tablas y vistas?',
    details: 'La tabla es un conjunto de datos reales y las vista es una tabla temporal que suele construirse con la unión de varias columnas de varias tablas.',
  },
  {
    id: 'db-4',
    category: 'Bases de datos',
    question: '¿Para qué sirven los procedimientos almacenados?',
    details: 'Se utiliza para agrupar las instrucciones de SQL y aplicar lógica necesaria para llevar a cabo una tarea.',
  },
  {
    id: 'db-5',
    category: 'Bases de datos',
    question: '¿Qué opinas de NoSQL (bases de datos no relacionales)? ¿Qué prefieres utilizar o en qué momentos crees que es más útil cada una?',
  },

  // DOCKER
  {
    id: 'doc-1',
    category: 'Docker',
    question: '¿Qué es docker?',
    details: 'Docker es un proyecto de código abierto que automatiza el despliegue de aplicaciones dentro de contenedores de software, proporcionando una capa adicional de abstracción y automatización de virtualización de aplicaciones en múltiples sistemas operativos.',
  },
  {
    id: 'doc-2',
    category: 'Docker',
    question: '¿Cuál es la diferencia entre una máquina virtual y un contenedor? (o Ventajas/desventajas)',
    details: (
        <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>La naturaleza ligera de los contenedores y su sistema operativo (SO) compartido permiten trasladarlos entre los distintos entornos con mucha facilidad.</li>
            <li>Las máquinas virtuales cuentan con una mayor cantidad de recursos disponibles, lo que les permite extraer, dividir, duplicar y simular sistemas operativos, escritorios, bases de datos, conexiones de red y servidores completos.</li>
        </ul>
    )
  },
  {
    id: 'doc-3',
    category: 'Docker',
    question: '¿Qué es una imagen?',
    details: 'Una imagen Docker es un archivo, compuesto por múltiples capas, que se utiliza para ejecutar código en un contenedor Docker. Estas imágenes son las plantillas base desde la que partimos ya sea para crear una nueva imagen o crear nuevos contenedores para ejecutar las aplicaciones.',
  },
  {
    id: 'doc-4',
    category: 'Docker',
    question: '¿Qué es un contenedor?',
    details: 'Un contenedor de Docker es una imagen de Docker instanciada (en ejecución).',
  },

  // CLOUD
  {
    id: 'cloud-1',
    category: 'Cloud',
    question: 'En el caso de que haya trabajado con CI/CD. ¿En qué medida o cómo has utilizado la herramienta de CI/CD? ¿Has participado en la construcción de un entorno con CI/CD o sólo lo has utilizado? (Jenkins o Azure)',
  },
  {
    id: 'cloud-2',
    category: 'Cloud',
    question: 'Sobre los servidores cloud ¿En qué medida o cómo has utilizado los servidores en la nube? ¿Has participado en la preparación de un servidor en la nube o sólo lo has utilizado? (AWS o Azure)',
  },

  // TESTING
  {
    id: 'test-1',
    category: 'Testing',
    question: '¿Crees que son los test útiles? ¿Para qué situaciones crees que son importantes los tests?',
    details: (
        <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Para asegurar la calidad del código.</li>
            <li>Para reducir el tiempo de pruebas y el riesgo de errores de regresión.</li>
            <li>Para aumentar la confianza del programador para modificar bloques complejos.</li>
            <li>Para ayudar a establecer capas y mantener la arquitectura separada entre las capas.</li>
        </ul>
    )
  },
  {
    id: 'test-2',
    category: 'Testing',
    question: 'En la parte front-end ¿has participado en la preparación y uso de los test? ¿con qué tecnología? (Jasmine, Karma, Selenium)',
  },
  {
    id: 'test-3',
    category: 'Testing',
    question: 'En la parte back-end ¿has participado en la preparación y uso de los test? ¿con qué tecnología? (Nunit, Moc, Postman)',
  },
];
