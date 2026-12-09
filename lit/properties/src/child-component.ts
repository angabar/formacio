import { LitElement, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("child-component")
export class ChildComponent extends LitElement {
    @property()
    users = [];

    @property({ type: Boolean })
    disableBack = false;

    render() {
        return html`<div
            style=${this.disableBack ? "background-color: red" : nothing}
        >
            ${this.users.map((user) => html`<div>${user}</div>`)}
        </div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "child-component": ChildComponent;
    }
}
