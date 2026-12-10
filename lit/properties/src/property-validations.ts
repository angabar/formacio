import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("property-validations")
export class PropertyValidations extends LitElement {
    private _age = 0;

    @property()
    get age() {
        return this._age;
    }

    set age(newValue: number) {}

    render() {
        return html`<div>${this._age}</div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "property-validations": PropertyValidations;
    }
}
