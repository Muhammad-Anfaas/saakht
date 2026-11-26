
import { SaakhtNode } from "../core/Node.js";

export class TextNode extends SaakhtNode {

    constructor(data = "") {
        super("text", data);
    }

    get data() {
        return this.value;
    }

    set data(value) {
        if (typeof value !== "string") {
            throw new TypeError("Text data must be a string");
        }

        this.value = value;
    }
}
