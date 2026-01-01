var btn = document.querySelector("button")
var main = document.querySelector('main')

const quotes = [
    "Small steps lead to big results.",
    "Practice makes progress.",
    "Learning never stops.",
    "Consistency builds success.",
    "Simple ideas create change.",
    "Hard work beats talent.",
    "Focus brings clarity.",
    "Mistakes help us grow.",
    "Time is always valuable.",
    "Believe in your journey."
];

btn.addEventListener("click", function () {
    var h1 = document.createElement("h1")
    var a = Math.floor(Math.random() * quotes.length)

    var x = Math.random() * 90;
    var y = Math.random() * 90;
    var rot = Math.random() * 180
    var scle = Math.random() * 3

    h1.innerHTML = quotes[a]

    var c1 = Math.random() * 256
    var c2 = Math.random() * 256
    var c3 = Math.random() * 256

    h1.style.color = `rgb(${c1},${c2},${c3})`
    h1.style.left = x + '%';
    h1.style.left = y + '%';
    h1.style.rotate = rot + 'deg'
    h1.style.scale = scle

    main.appendChild(h1)
})