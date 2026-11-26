
import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { SaakhtNode } from "../../src/core/Node.js";

describe("SaakhtNode", () => {

    it("should create a node", () => {
        const node = new SaakhtNode("element");

        assert.equal(node.type, "element");
        assert.equal(node.parent, null);
        assert.deepEqual(node.children, []);
    });

    it("should append a child", () => {
        const parent = new SaakhtNode("parent");
        const child = new SaakhtNode("child");

        parent.appendChild(child);

        assert.equal(child.parent, parent);
        assert.deepEqual(parent.children, [child]);
    });

    it("should remove a child", () => {
        const parent = new SaakhtNode("parent");
        const child = new SaakhtNode("child");

        parent.appendChild(child);
        parent.removeChild(child);

        assert.equal(child.parent, null);
        assert.deepEqual(parent.children, []);
    });

    it("should move a node between parents", () => {
        const first = new SaakhtNode("first");
        const second = new SaakhtNode("second");
        const child = new SaakhtNode("child");

        first.appendChild(child);
        second.appendChild(child);

        assert.deepEqual(first.children, []);
        assert.deepEqual(second.children, [child]);
        assert.equal(child.parent, second);
    });

    it("should prevent circular references", () => {
        const parent = new SaakhtNode("parent");
        const child = new SaakhtNode("child");

        parent.appendChild(child);

        assert.throws(
            () => child.appendChild(parent),
            /circular tree/
        );
    });

    it("should prevent direct self-reference", () => {
        const node = new SaakhtNode("node");

        assert.throws(
            () => node.appendChild(node),
            /itself/
        );
    });

    it("should not expose the internal children array", () => {
        const parent = new SaakhtNode("parent");
        const child = new SaakhtNode("child");

        parent.appendChild(child);

        const children = parent.children;
        children.pop();

        assert.equal(parent.children.length, 1);
        assert.equal(child.parent, parent);
    });

});
