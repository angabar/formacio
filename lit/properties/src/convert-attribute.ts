import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("convert-attribute")
export class ConvertAttribute extends LitElement {
    @property({
        converter: {
            fromAttribute(value) {
                return Boolean(value);
            },
        },
    })
    name: string = "";

    @property({
        // Buenas prácticas al usar reflect

        // 1. Los atributos deben considerarse como puntos de entrada de
        //    información no de salida, por lo que el reflect debe usarse cuando
        //    sea necesario
        // 2. En caso de usarse, en la mayoría de veces lo usaremos junto con
        //    useDefault
        // 3. No hacer reflects de arrays y objetos
        reflect: true,
    })
    // No se deben iniciar las propiedades booleanas a true porque el estado
    // nunca podrá a volver a ser false, si se borra se toma este valor true y
    // si se activa es true...
    myToggle = true;

    render() {
        return html`<div>${this.name}</div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "convert-attribute": ConvertAttribute;
    }
}
