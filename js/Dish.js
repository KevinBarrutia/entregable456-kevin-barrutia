export class Dish {
  constructor(category, number, name, image) {
    this.category = category; // Principal, postre o bebida contador y define que todo este cubierto
    this.number = number; // numero de la imagen
    this.name = name; // nombre del span
    this.image = image; // src de la imagen
    this.element = null; // se guarda el elemento una ves se crea.
  }

  // Método que construye y devuelve el elemento DOOM
  createElement() {
    const element_div = document.createElement("div");
    element_div.classList.add("menu-card");

    const element_img = document.createElement("img");
    element_img.setAttribute("src", `../img/${this.name}${this.number}.png`);

    const element_span = document.createElement("span");
    element_span.textContent = `${this.name} ${this.number}`;

    element_div.append(element_img, element_span);

    this.element = element_div;

    return element_div;
  }

  selectDish(value) {
    if (value) {
      this.element.classList.add("selected");
    }else{
      this.element.classList.remove("selected");
    }
  }
}
