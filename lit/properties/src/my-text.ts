import { LitElement, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";

@customElement("my-text")
export class MyText extends LitElement {
    @property({
        // attribute: Nos permite definir el nombre del atributo que quedará
        // vinculado a esta propiedad, si es false, no tendrá atributo

        // converter: Define la función que se encarga de convertir el atributo
        // a propiedad y la propiedad a atributo, recibe un objeto con
        // fromAttribute y toAttribute o una función que representa
        // fromAttribute

        // hasChanged: Define la función que se encarga de comprobar si la
        // propiedad a cambiado (true) o no (false) en caso de hacerlo, se
        // lanzará un update del componente

        // reflect: Booleano que determina si el valor que cambie en la
        // propiedad tiene que verse reflejado en el atributo, se recomienda
        // usar junto con useDefault, por defecto es false

        // noAccesor: Determina si la propiedad tendrá o no accessors, esto es
        // set y get, por defecto es true

        // state: Determina si una propiedad se debe comportar como estado, no
        // usar, mejor optar por @state

        // type: Determina el tipo de propiedad que reflejará el atributo,
        // recibe un valor primitivo: Number, Boolean, String, Object

        // useDefault: Determina si la propiedad se materializará al inicio como
        // atributo en el componente, también permite definir el valor por
        // defecto en caso de borrado de la propiedad (evita que sea null o
        // undefined)
    })
    name = "test";

    // Orden cuando una propiedad cambia
    // 1. Se llama al set
    // 2. Se lanza el requestUpdate
    // 3. Se llama al hasChanged
    // 4. Se prepara la actualización, si ya había alguna se fusiona para lanzar
    //    una sola
    // 5. Se llama al método update

    // Una propiedad de una clase sobre-escribe las definidas por Lit como
    // @property, por lo que tenemos que evitarlas en la medida de lo posible
    name = "my-example";

    @state()
    _open = false;

    render() {
        return html`<span>hola! ${this.name}</span>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "my-text": MyText;
    }
}
