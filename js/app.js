window.addEventListener("load", initScene); // Evento para que cuando se cargue se inicie la escena

//Array de meteoritos en diferentes posiciones
const meteors = [
    { x: 0, y: 0, z: -40 },
    { x: 0, y: 0, z: 40 },
    { x: 40, y: 0, z: 0 },
    { x: -40, y: 0, z: 0 },
    { x: 28, y: 0, z: 28 },
    { x: 28, y: 0, z: -28 },
    { x: -28, y: 0, z: -28 },
    { x: -28, y: 0, z: 28 }
];

//Texturas de los planetas
const planets = ["#mars", "#jupiter", "#neptune"];

//Variables para los meteoritos y la puntuación
let meteor,
    score = 0;

//Función para lanzar la escena principal
function initScene() {
    //Definimos una variable orbitas en la que añadimos todas las órbitas
    let orbits = document.querySelectorAll(".orbit");

    //Para cada órbita definiermos los meteoritos
    orbits.forEach((orbit) => {
        //Para cada meteorito (en la posición del array superior), declaramos una entidad con cada uno de ellos
        meteors.forEach((pos, i) => {
            meteor = document.createElement("a-entity");
            let radius = Math.random() * 3 + 0.5;

            //Alternamos entre los 2 tipos de meteorito
            if (i % 2 === 0) {
                //Meteorito con modelo 3D
                meteor.setAttribute("gltf-model", "#asteroidModel");
                meteor.setAttribute("scale", { x: radius, y: radius, z: radius });
            } else {
                //Planeta con textura aleatoria
                let texture = planets[Math.floor(Math.random() * planets.length)];
                meteor.setAttribute("geometry", { primitive: "sphere", radius: radius });
                meteor.setAttribute("material", { shader: "flat", src: texture });
            }

            meteor.setAttribute("class", "meteor");
            meteor.object3D.position.set(pos.x, pos.y, pos.z);

            meteor.setAttribute("shootable", ""); //Añadimos atributo del componente creado más abajo para interactuar con el meteorito

            orbit.appendChild(meteor); //Añadimos el meteorito
        });
    });

    //Añadimos la lluvia de cada isla
    document.querySelectorAll(".rain").forEach(createRain);
}

//Función para crear 30 gotas que caen en bucle sobre una isla
function createRain(rain) {
    for (let i = 0; i < 30; i++) {
        let drop = document.createElement("a-cylinder");
        let x = Math.random() * 0.8 - 0.4;
        let z = Math.random() * 0.8 - 0.4;

        drop.setAttribute("radius", 0.003);
        drop.setAttribute("height", 0.05);
        drop.setAttribute("color", "#8ECFFF");
        drop.setAttribute("position", { x: x, y: 1, z: z });
        drop.setAttribute("animation", {
            property: "position",
            to: `${x} 0 ${z}`,
            dur: 800 + Math.random() * 800, //Cada gota cae a distinta velocidad
            delay: Math.random() * 1000, //Y empieza en distinto momento
            loop: true,
            easing: "linear"
        });

        rain.appendChild(drop);
    }
}

//Función para registrar un nuevo componente a nuestra escena: Shootable
AFRAME.registerComponent("shootable", {
    init: function () {
        this.el.addEventListener("click", () => {
            this.el.parentNode.removeChild(this.el); //Eliminamos el elemento del DOM (se podría ocultar, pero estaría siempre ahí)
            document.querySelector("[text]").setAttribute("value", `${++score} OBJETOS DESTRUIDOS`);
        });
    }
});
