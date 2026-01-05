const GRID_SIZE = 150;
const CELL_SIZE = 4;
let states = [];
let possible_states = 5;
let temperature = 0.5;
let J = 1;

let tSlider, qSlider, speedSlider;
let tDisplay, qDisplay, sDisplay; // Zmienne do przechowywania elementów tekstowych

function setup() {
    createCanvas(GRID_SIZE * CELL_SIZE, GRID_SIZE * CELL_SIZE + 60);

    // Sekcja Sliderów z wyświetlaniem wartości
    createP('Temperature (Chaos): ').child(tDisplay = createSpan());
    tSlider = createSlider(0.01, 2.5, 0.7, 0.01);

    createP('Number of States (q): ').child(qDisplay = createSpan());
    qSlider = createSlider(2, 10, 4, 1);

    createP('Speed (Steps per frame): ').child(sDisplay = createSpan());
    speedSlider = createSlider(100, 10000, 1000, 100);

    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
        states.push(floor(random(qSlider.value())));
    }
}

function draw() {
    // Aktualizacja wartości parametrów
    temperature = tSlider.value();
    let currentQ = qSlider.value();
    let steps = speedSlider.value();

    // Aktualizacja tekstu na ekranie
    tDisplay.html(temperature.toFixed(2));
    qDisplay.html(currentQ);
    sDisplay.html(steps);

    background(255);

    if (currentQ !== possible_states) {
        possible_states = currentQ;
        for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) states[i] = floor(random(possible_states));
    }

    // Algorytm Metropolis
    for (let s = 0; s < steps; s++) {
        let i = floor(random(GRID_SIZE));
        let j = floor(random(GRID_SIZE));
        let index = i + j * GRID_SIZE;

        let currentState = states[index];
        let newState = floor(random(possible_states));

        if (currentState !== newState) {
            let dE = calculateEnergyChange(i, j, currentState, newState);

            if (dE <= 0 || random() < exp(-dE / temperature)) {
                states[index] = newState;
            }
        }
    }

    // Rysowanie siatki
    noStroke();
    for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
            let val = states[i + j * GRID_SIZE];
            colorMode(HSB, possible_states);
            fill(val, possible_states * 0.8, possible_states * 0.9);
            rect(i * CELL_SIZE, j * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
    }
    colorMode(RGB, 255);
}

function calculateEnergyChange(x, y, oldS, newS) {
    let energyOld = 0;
    let energyNew = 0;

    let neighbors = [
        {dx: 0, dy: 1}, {dx: 0, dy: -1},
        {dx: 1, dy: 0}, {dx: -1, dy: 0}
    ];

    for (let n of neighbors) {
        let nx = (x + n.dx + GRID_SIZE) % GRID_SIZE;
        let ny = (y + n.dy + GRID_SIZE) % GRID_SIZE;
        let neighborState = states[nx + ny * GRID_SIZE];

        if (neighborState === oldS) energyOld -= J;
        if (neighborState === newS) energyNew -= J;
    }

    return energyNew - energyOld;
}