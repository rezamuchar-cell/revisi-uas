
        // DOM Elements
        const inputFx = document.getElementById('input-fx');
        const inputA = document.getElementById('input-a');
        const inputB = document.getElementById('input-b');
        const inputH = document.getElementById('input-h');
        const inputMetode = document.getElementById('input-metode');
        
        const labelH = document.getElementById('h-display-val');
        const valNResult = document.getElementById('val-n-result');
        const valNCalc = document.getElementById('val-n-calc');
        const valHActualText = document.getElementById('val-h-actual-text');
        const valNRoundedInfo = document.getElementById('val-n-rounded-info');
        
        const nodeTableBody = document.getElementById('node-table-body');
        const nodeTableContainer = document.getElementById('node-table-container');
        const tableArrow = document.getElementById('table-arrow');
        
        // Validation DOM Elements
        const valFxRow = document.getElementById('val-fx-row');
        const valFxIcon = document.getElementById('val-fx-icon');
        const valFxTitle = document.getElementById('val-fx-title');
        const valFxDesc = document.getElementById('val-fx-desc');
        
        const valBoundsRow = document.getElementById('val-bounds-row');
        const valBoundsIcon = document.getElementById('val-bounds-icon');
        const valBoundsTitle = document.getElementById('val-bounds-title');
        const valBoundsDesc = document.getElementById('val-bounds-desc');
        
        const valHRow = document.getElementById('val-h-row');
        const valHIcon = document.getElementById('val-h-icon');
        const valHTitle = document.getElementById('val-h-title');
        const valHDesc = document.getElementById('val-h-desc');
        
        const validationBar = document.getElementById('validation-bar');
        const validationAlert = document.getElementById('validation-alert');
        const validationAlertText = document.getElementById('validation-alert-text');

        // Results DOM Elements
        const resSegiEmpat = document.getElementById('res-segiempat');
        const resMidpoint = document.getElementById('res-midpoint');
        const resTrapesium = document.getElementById('res-trapesium');

        const tableSegiempatVal = document.getElementById('table-segiempat-val');
        const tableSegiempatDiff = document.getElementById('table-segiempat-diff');
        const tableSegiempatError = document.getElementById('table-segiempat-error');
        
        const tableMidpointVal = document.getElementById('table-midpoint-val');
        const tableMidpointDiff = document.getElementById('table-midpoint-diff');
        const tableMidpointError = document.getElementById('table-midpoint-error');

        const tableTrapesiumVal = document.getElementById('table-trapesium-val');
        const tableTrapesiumDiff = document.getElementById('table-trapesium-diff');
        const tableTrapesiumError = document.getElementById('table-trapesium-error');
        
        const analysisTextBox = document.getElementById('analysis-text-box');
        const visualLabel = document.getElementById('visual-label');
        const visualNText = document.getElementById('visual-n-text');

        // Wrapper Results & Placeholder
        const resultsPlaceholder = document.getElementById('results-placeholder');
        const resultsWrapper = document.getElementById('results-wrapper');

        // Menandakan apakah tombol "Mulai Hitung" sudah diklik sekurangnya sekali
        let hasCalculatedAtLeastOnce = false;

       
        // Jalankan validasi input secara pasif setiap input berubah
        function handleInputChange() {
            // Update visual indicator input H
            const hVal = parseFloat(inputH.value);
            labelH.innerText = isNaN(hVal) ? "0" : hVal.toString();
            
            validateInputsPassively();
            
            // Jika user pernah menekan "Mulai Hitung" sebelumnya, perbarui hasil secara otomatis (reactive)
            if (hasCalculatedAtLeastOnce) {
                executeCalculation();
            }
        }

        // Penulisan analisis otomatis cerdas
        function writeAnalysisText(exact, segiEmpat, midpoint, trapesium, errSegi, errMid, errTrap) {
            let bestMethod = "Trapesium";
            let minErr = errTrap;
            
            if (errMid < minErr) {
                bestMethod = "Titik Tengah";
                minErr = errMid;
            }
            if (errSegi < minErr) {
                bestMethod = "Segi Empat";
                minErr = errSegi;
            }

            analysisTextBox.innerHTML = `
                <p>
                    Berdasarkan perhitungan integrasi numerik untuk fungsi yang dimasukkan pada interval yang ditentukan:
                </p>
                <ul class="list-disc pl-5 mt-2 space-y-1.5">
                    <li>
                        <strong>Kaidah Segi Empat Kiri</strong> menghasilkan nilai integrasi sebesar <span class="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200/50 font-bold">${segiEmpat.toFixed(6)}</span> dengan selisih mutlak terhadap eksak sebesar <span class="font-mono text-amber-600 font-semibold">${errSegi.toFixed(6)}</span>.
                    </li>
                    <li>
                        <strong>Kaidah Titik Tengah (Midpoint)</strong> menghasilkan nilai integrasi sebesar <span class="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200/50 font-bold">${midpoint.toFixed(6)}</span> dengan selisih mutlak terhadap eksak sebesar <span class="font-mono text-emerald-600 font-semibold">${errMid.toFixed(6)}</span>.
                    </li>
                    <li>
                        <strong>Kaidah Trapesium</strong> menghasilkan nilai integrasi sebesar <span class="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200/50 font-bold">${trapesium.toFixed(6)}</span> dengan selisih mutlak terhadap eksak sebesar <span class="font-mono text-indigo-600 font-semibold">${errTrap.toFixed(6)}</span>.
                    </li>
                </ul>
                <p class="mt-3 text-slate-700">
                    <span class="inline-block px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded text-[10px] font-bold uppercase mr-1.5">Kesimpulan</span>
                    Metode dengan galat terendah dalam uji coba parameter ini adalah <strong>Kaidah ${bestMethod}</strong> (galat selisih sebesar <span class="font-mono text-brand-600 font-bold">${minErr.toFixed(6)}</span>). 
                    Kaidah Titik Tengah sering kali menghasilkan hasil yang mengejutkan lebih akurat dibanding Trapesium pada jenis kurva parabola karena perataan pias tengah yang saling menyeimbangkan margin kesalahan f(x).
                </p>
            `;
        }  

        // Jalankan verifikasi pasif saat pertama kali web dimuat
        window.onload = function() {
            validateInputsPassively();
        };

        // Mengatur ulang skala SVG jika layar di-resize
        window.addEventListener('resize', function() {
            if (hasCalculatedAtLeastOnce) {
                executeCalculation();
            }
        });
