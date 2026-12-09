import { LitElement, html } from "lit";
import { customElement, state } from "lit/decorators.js";

@customElement("parent-component")
export class ParentComponent extends LitElement {
    @state()
    users = ["user1", "user2", "user3"];

    private deleteUser() {
        // Hay que tratar los objetos y los arrays como inmutables, modificarlos
        // directamente no hará nada salvo que hagamos this.requestUpdate
        // después (pero esta solución requiere hacerlo en todas partes donde se
        // consulta)

        // this.users.slice(0, this.users.length);

        this.users = this.users.slice(0, this.users.length - 1);
    }

    render() {
        return html`<button @click=${this.deleteUser}>Borrar elemento!</button
            ><child-component disableback .users=${this.users}></child-component>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "parent-component": ParentComponent;
    }
}
