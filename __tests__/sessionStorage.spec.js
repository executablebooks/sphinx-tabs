const { changeTabs } = require("../sphinx_tabs/static/tabs");

describe("group tabs with full session storage", () => {
    afterEach(() => {
        jest.restoreAllMocks();
        document.body.innerHTML = "";
    });

    it("synchronizes panels and adjusts scrolling even when saving fails", () => {
        document.body.innerHTML = [1, 2].map(id => `
            <div>
                <div role="tablist">
                    <button class="sphinx-tabs-tab group-tab" name="a" id="a${id}"
                        aria-selected="true" aria-controls="first${id}">A</button>
                    <button class="sphinx-tabs-tab group-tab" name="b" id="b${id}"
                        aria-selected="false" aria-controls="second${id}">B</button>
                </div>
                <div id="first${id}">First</div>
                <div id="second${id}" hidden>Second</div>
            </div>
        `).join("");
        const save = jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new DOMException("Storage full", "QuotaExceededError");
        });
        const scroll = jest.spyOn(window, "scrollTo").mockImplementation(() => {});

        changeTabs.call(document.getElementById("b2"));

        expect(save).toHaveBeenCalledWith("sphinx-tabs-last-selected", "b");
        expect(scroll).toHaveBeenCalledTimes(1);
        for (const id of [1, 2]) {
            expect(document.getElementById("b" + id).getAttribute("aria-selected")).toBe("true");
            expect(document.getElementById("first" + id).hidden).toBe(true);
            expect(document.getElementById("second" + id).hidden).toBe(false);
        }
    });
});
