function calculateSpeed() {
    const s = parseFloat(document.getElementById('distance').value);
    const t = parseFloat(document.getElementById('time').value);
    const output = document.getElementById('output');

    // Pārbauda, vai ir ievadīti derīgi skaitļi
    if (isNaN(s) || isNaN(t)) {
        output.innerHTML = '<span class="error">Lūdzu, ievadi abus lielumus!</span>';
        return;
    }

    // Pārbauda, vai distance nav negatīva un laiks ir lielāks par 0
    if (s < 0 || t <= 0) {
        output.innerHTML = '<span class="error">Distancei jābūt ≥ 0, bet laikam > 0!</span>';
        return;
    }

    // Aprēķina vidējo ātrumu v = s / t un noapaļo līdz 2 zīmēm aiz komata
    const v = (s / t).toFixed(2);

    output.textContent = `Vidējais ātrums: ${v} m/s`;
}

// Piesaista funkciju pogas klikšķim
document.getElementById('calcBtn').addEventListener('click', calculateSpeed);
