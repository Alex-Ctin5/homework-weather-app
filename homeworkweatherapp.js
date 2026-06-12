const inputOras = document.getElementById('input_oras');
const btnVremea = document.getElementById('btn_vremea');
const btnPrognoza = document.getElementById('btn_prognoza');

const vremeDescriere = document.getElementById('vreme_descriere');
const vremeUmiditate = document.getElementById('vreme_umiditate');
const vremePresiune = document.getElementById('vreme_presiune');
const vremeTemp = document.getElementById('vreme_temp');
const vremeMin = document.getElementById('vreme_min');
const vremeMax = document.getElementById('vreme_max');
const datePrognoza = document.getElementById('date_prognoza');

btnVremea.addEventListener('click', () => {
    const oras = inputOras.value.trim();
    if (oras === '') {
        alert('Va rugam sa introduceti un oras!');
        return;
    }
    
    vremeDescriere.textContent = "Cer senin";
    vremeUmiditate.textContent = "55%";
    vremePresiune.textContent = "1013 hPa";
    vremeTemp.textContent = "24°C";
    vremeMin.textContent = "18°C";
    vremeMax.textContent = "27°C";
});

btnPrognoza.addEventListener('click', () => {
    const oras = inputOras.value.trim();
    if (oras === '') {
        alert('Va rugam sa introduceti un oras!');
        return;
    }

    datePrognoza.innerHTML = '';

    const zileSimulate = [
        { zi: "Maine", temp: "22°C", desc: "Partial noros" },
        { zi: "Poimaine", temp: "25°C", desc: "Cer senin" },
        { zi: "In 3 zile", temp: "20°C", desc: "Averse de ploaie" }
    ];

    zileSimulate.forEach(item => {
        const p = document.createElement('p');
        p.innerHTML = `<strong>${item.zi}:</strong> ${item.temp} - ${item.desc}`;
        datePrognoza.appendChild(p);
    });
});