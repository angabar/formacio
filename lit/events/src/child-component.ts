import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";

/**
 * An example element.
 *
 * @slot - This element has a slot
 * @csspart button - The button
 */
@customElement("child-component")
export class ChildComponent extends LitElement {
    private handelClick() {
        this.dispatchEvent(
            new CustomEvent("my-custom-click", {
                detail: {
                    test: "123avc",
                },
                bubbles: true,
                composed: true,
            }),
        );
    }

    render() {
        return html`<div @click=${this.handelClick}>
            Click here to launch an event
        </div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "child-component": ChildComponent;
    }
}
