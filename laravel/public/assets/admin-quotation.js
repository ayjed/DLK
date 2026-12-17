const lines = document.getElementById("quote-lines");
const template = document.getElementById("quote-line-template");
const addLine = document.getElementById("quote-add-line");

if (lines && template && addLine) {
    let nextIndex = 0;
    for (const input of lines.querySelectorAll("input")) {
        const index = Number(input.name.match(/^items\[(\d+)\]/)?.[1] ?? -1);
        nextIndex = Math.max(nextIndex, index + 1);
    }

    function syncButtons() {
        addLine.disabled = lines.children.length >= 100;
        for (const button of lines.querySelectorAll("[data-remove-line]")) {
            button.disabled = lines.children.length === 1;
        }
    }

    addLine.addEventListener("click", () => {
        if (lines.children.length >= 100) return;
        const row = template.content.cloneNode(true);
        for (const input of row.querySelectorAll("input")) {
            input.name = input.name.replace("[INDEX]", "[" + nextIndex + "]");
        }
        nextIndex++;
        lines.append(row);
        lines.lastElementChild.querySelector("input").focus();
        syncButtons();
    });

    lines.addEventListener("click", (event) => {
        const button = event.target.closest("[data-remove-line]");
        if (!button || lines.children.length <= 1) return;
        button.closest("[data-quote-line]").remove();
        addLine.focus();
        syncButtons();
    });

    syncButtons();
}
