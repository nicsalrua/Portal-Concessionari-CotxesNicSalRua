const coches = [
    // --- TESLA ---
    { 
        marca: "TESLA", 
        modelo: "Model S", 
        imagen: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
        marca: "TESLA", 
        modelo: "Model 3", 
        imagen: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },

    // --- AUDI ---
    { 
        marca: "AUDI", 
        modelo: "R8 Spyder", 
        imagen: "https://s1.cdn.autoevolution.com/images/models/AUDI_R8-V10-performance-RWD-Spyder-2021_main.jpg" 
    },
    { 
        marca: "AUDI", 
        modelo: "RS e-tron GT", 
        imagen: "https://hips.hearstapps.com/hmg-prod/images/rs-e-tron-gt-mov-06-1619086821.jpg?crop=1.00xw:1.00xh;0,0&resize=640:*" 
    },

    // --- BMW ---
    { 
        marca: "BMW", 
        modelo: "M5 Competition", 
        imagen: "https://www.cnet.com/a/img/resize/51e62d264c87e27e3d9ab0b81d129120c03efd06/hub/2021/10/13/0652789e-b01c-4c7f-afd5-a61762a4ebab/ogi1-2022-bmw-m5-cs-011.jpg?auto=webp&fit=crop&height=900&width=1200" 
    },
    { 
        marca: "BMW", 
        modelo: "i8 Roadster", 
        imagen: "https://images.unsplash.com/photo-1667551181687-e3eb9babf037?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },

    // --- MERCEDES-BENZ ---
    { 
        marca: "MERCEDES-BENZ", 
        modelo: "Clase A AMG", 
        imagen: "https://www.mercedes-benz.es/content/dam/hq/passengercars/cars/a-class/hatchback-w177-fl-pi/amg/spa/05-2025/images/mercedes-amg-a-class-w177-spa-highlights-amg-design-plus-package-2400x2400-05-2025.jpg?im=Resize,width=1184" 
    },
    { 
        marca: "MERCEDES-BENZ", 
        modelo: "AMG GT", 
        imagen: "https://www.tomhartleyjnr.com/wp-content/uploads/2019/05/AMG15-000_1024x768.jpg" 
    }
];

function cargarCoches() {
    const contenedor = document.getElementById("catalogo");
    if(!contenedor) return;
    contenedor.innerHTML = ""; 

    coches.forEach(coche => {
        const card = document.createElement("div");
        card.classList.add("car-card");

        card.innerHTML = `
            <span class="car-brand">${coche.marca}</span>
            <div class="car-image-container">
                <img src="${coche.imagen}" class="car-image" alt="${coche.marca} ${coche.modelo}">
            </div>
            <h2 class="car-model">${coche.modelo}</h2>
        `;
        contenedor.appendChild(card);
    });
}

window.onload = cargarCoches;