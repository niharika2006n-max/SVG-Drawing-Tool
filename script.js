const svg = document.getElementById("drawingArea");

let isDrawing = false;
let currentLine = null;

svg.addEventListener("mousedown", (e) => {
    isDrawing = true;

    const x = e.offsetX;
    const y = e.offsetY;

    currentLine = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "line"
    );

    currentLine.setAttribute("x1", x);
    currentLine.setAttribute("y1", y);
    currentLine.setAttribute("x2", x);
    currentLine.setAttribute("y2", y);
    currentLine.setAttribute("stroke", "#0f172a");
    currentLine.setAttribute("stroke-width", "2");

    svg.appendChild(currentLine);
});

svg.addEventListener("mousemove", (e) => {
    if (!isDrawing) return;

    const x = e.offsetX;
    const y = e.offsetY;

    currentLine.setAttribute("x2", x);
    currentLine.setAttribute("y2", y);
});

svg.addEventListener("mouseup", () => {
    isDrawing = false;
    currentLine = null;
});

svg.addEventListener("mouseleave", () => {
    isDrawing = false;
    currentLine = null;
});
