document.addEventListener('DOMContentLoaded', () => {

    const btnAjouter = document.getElementById('button');

    const tbodyLeft = document.getElementById('tbodyLeft');
    const tbodyRight = document.getElementById('tbodyRight');
    const btnPrint = document.getElementById('btnPrint');

    const inputs = {
        devi: document.getElementById('devi'),
        date: document.getElementById('date'),
        nom: document.getElementById('nom'),
        adresse: document.getElementById('Adresse'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        tva: document.getElementById('tva')
    };

    const previews = {
        devi: document.getElementById('deviPdf'),
        date: document.getElementById('datepdf'),
        nom: document.getElementById('nompdf'),
        adresse: document.getElementById('Adressepdf'),
        email: document.getElementById('emailpdf'),
        phone: document.getElementById('phonepdf')
    };

    function updateAll() {
        previews.devi.textContent = inputs.devi.value;
        previews.nom.textContent = inputs.nom.value;
        previews.adresse.textContent = inputs.adresse.value;
        previews.email.textContent = inputs.email.value;
        previews.phone.textContent = inputs.phone.value;
        previews.date.textContent = 'jj/mm/aaaa';

        if (inputs.date.value) {
            previews.date.textContent = inputs.date.value;
        }

        updatePreview();
    }

    Object.values(inputs).forEach(input => {
        input.addEventListener('input', updateAll);
    });

    function ajouterLigne() {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="text" class="ligne-desc" placeholder="Description"></td>
            <td><input type="number" class="ligne-qte" placeholder="0" min="0" value="1"></td>
            <td><input type="number" class="ligne-prix" placeholder="0.00" min="0" step="0.01" value="0"></td>
            <td><button type="button" class="btnDelete">Supprimer</button></td>
        `;
        tbodyLeft.appendChild(row);
        updatePreview();
    }

    function updatePreview() {
        tbodyRight.innerHTML = '';
        let totalHT = 0;

        tbodyLeft.querySelectorAll('tr').forEach(row => {
            const desc = row.querySelector('.ligne-desc').value;
            const qte = parseFloat(row.querySelector('.ligne-qte').value) || 0;
            const prix = parseFloat(row.querySelector('.ligne-prix').value) || 0;
            const totalLigne = qte * prix;
            totalHT += totalLigne;

            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td>${desc}</td>
                <td>${qte}</td>
                <td>${prix.toFixed(2)}</td>
                <td>${totalLigne.toFixed(2)}</td>
            `;
            tbodyRight.appendChild(newRow);
        });
        calculerTotaux(totalHT);
    }

    function calculerTotaux(totalHT) {
        const taux = parseFloat(inputs.tva.value) / 100;
        const tva = totalHT * taux;
        const ttc = totalHT + tva;


        document.getElementById('totalHT').textContent = totalHT.toFixed(2);
        document.getElementById('totalTVA').textContent = tva.toFixed(2);
        document.getElementById('totalTTC').textContent = ttc.toFixed(2);
        document.getElementById('labelTVA').textContent = `TVA (${inputs.tva.value}%)`;

        document.getElementById('previewTotalHT').textContent = totalHT.toFixed(2);
        document.getElementById('previewTotalTVA').textContent = tva.toFixed(2);
        document.getElementById('previewTotalTTC').textContent = ttc.toFixed(2);
        document.getElementById('previewLabelTVA').textContent = `TVA (${inputs.tva.value}%)`;
    }


    tbodyLeft.addEventListener('click', (e) => {
        if (e.target.classList.contains('btnDelete')) {
            e.target.closest('tr').remove();
            updatePreview();
        }
    });


    tbodyLeft.addEventListener('input', updatePreview);


    btnAjouter.addEventListener('click', ajouterLigne);
    inputs.tva.addEventListener('change', updateAll);


    btnPrint.addEventListener('click', () => {
        window.print();
    });

    ajouterLigne();
    updateAll();
});