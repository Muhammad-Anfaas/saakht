
export class SaakhtNode {
    #parent = null;
    #children = [];

    constructor(type, value = null) {
        if (typeof type !== "string" || type.trim().length === 0) {
            throw new TypeError("Node type must be a non-empty string");
        }

        this.type = type;
        this.value = value;
    }

    get parent() {
        return this.#parent;
    }

    get children() {
        // Return a copy to protect internal tree structure.
        return [...this.#children];
    }

    appendChild(node) {
        if (!(node instanceof SaakhtNode)) {
            throw new TypeError(
                "Child node must be an instance of SaakhtNode"
            );
        }

        // A node cannot be its own child.
        if (node === this) {
            throw new Error("A node cannot be a child of itself");
        }

        // Prevent circular references.
        let current = this;

        while (current !== null) {
            if (current === node) {
                throw new Error("Cannot create a circular tree");
            }

            current = current.parent;
        }

        // Detach from previous parent, if any.
        if (node.parent !== null) {
            node.parent.removeChild(node);
        }

        // Attach to the new parent.
        this.#children.push(node);
        node.#parent = this;

        return node;
    }

    removeChild(node) {
        if (!(node instanceof SaakhtNode)) {
            throw new TypeError(
                "Child node must be an instance of SaakhtNode"
            );
        }

        const index = this.#children.indexOf(node);

        if (index === -1) {
            throw new Error(
                "The specified node is not a child of this node"
            );
        }

        this.#children.splice(index, 1);
        node.#parent = null;

        return node;
    }
}
