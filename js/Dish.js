export class Dish{
    constructor(category, number, name, image){
        this.category = category; // Principal, postre o bebida contador y define que todo este cubierto
        this.number = number; // numero de la imagen
        this.name = name; // nombre del span
        this.image = image; // src de la imagen
    }

    // Método que construye y devuelve el elemento DOOM
    crearElemento(){
        const elemento_div = document.createElement("div");
        elemento_div.classList.add(".carta-card");

        const elemento_img = document.createElement("img");
        elemento_img.setAttribute("src",`../img/${this.name}${this.number}.png`);

        const elemento_span = document.createElement("span");
        elemento_span.textContent = `${this.name} ${this.number}`;

        elemento_div.append(elemento_img, elemento_span);

        return elemento_div;
    }


    // Método que marque o desmarque el plato como seleccionado, actualizando su aspecto.

    /* marcarElemento(elemento, categoria){

        const categoria = document.querySelectorAll(`.${categoria}`);
        
        categoria.forEach(element => {
            element.classList.remove("selected");
        });

        elemento.classList.add("selected")
    } */

}