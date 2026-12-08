import { LitElement, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";

@customElement("my-text")
export class MyText extends LitElement {
    @property({})
    name = "test";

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
