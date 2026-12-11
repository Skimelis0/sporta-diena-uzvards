function calculateSpeed() {
    const s = parseFloat(document.getElementById('distance').value);
    const t = parseFloat(document.getElementById('time').value);
    const output = document.getElementById('output');

    if (isNaN(s) || isNaN(t)) {
        output.innerHTML = '<span class="error">Lūdzu, ievadi abus lielumus!</span>';
        return;
    }

    if (t <= 0) {
        output.innerHTML = '<span class="error">Laiks nevar būt 0 sekundes!</span>';
        return;
    }

    if (s < 0) {
        output.innerHTML = '<span class="error">Distance nevar būt negatīva!</span>';
        return;
    }

    const v = (s / t).toFixed(2);
    output.textContent = `Vidējais ātrums: ${v} m/s`;
}

document.getElementById('calcBtn').addEventListener('click', calculateSpeed);
