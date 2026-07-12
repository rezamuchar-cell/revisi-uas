function parseAndEvaluate(funcStr, xValue) {
            try {
                const compiled = math.compile(funcStr);
                const scope = { x: xValue };
                return compiled.evaluate(scope);
            } catch (error) {
                return NaN;
            }
        }

        // Menghitung referensi eksak (dengan Simpson adaptif 1000 iterasi)
        function calculateExactReference(funcStr, a, b) {
            const N = 1000;
            const h = (b - a) / N;
            let sum1 = 0;
            let sum2 = 0;
            
            for (let i = 1; i < N; i++) {
                const x = a + i * h;
                if (i % 2 === 0) {
                    sum2 += parseAndEvaluate(funcStr, x);
                } else {
                    sum1 += parseAndEvaluate(funcStr, x);
                }
            }
            
            const fa = parseAndEvaluate(funcStr, a);
            const fb = parseAndEvaluate(funcStr, b);
            
            return (h / 3) * (fa + 4 * sum1 + 2 * sum2 + fb);
        }

        // Jalankan validasi input secara pasif setiap input berubah
        

        // Eksekusi kalkulasi utama
        function executeCalculation() {
            const fx = inputFx.value.trim();
            const a = parseFloat(inputA.value);
            const b = parseFloat(inputB.value);
            const h_input = parseFloat(inputH.value);
            const focusMethod = inputMetode.value;

            // TAHAP 3: KONVERSI h MENJADI n
            // n = (b - a) / h_input, dibulatkan ke bilangan bulat terdekat
            let n = Math.round((b - a) / h_input);
            
            // Batasi n minimal 2 dan maksimal 200 (untuk perlindungan crash jika h terlalu kecil)
            if (n < 2) {
                n = 2;
                valNRoundedInfo.innerText = "*Nilai h disesuaikan karena jumlah pias minimum adalah 2.";
                valNRoundedInfo.classList.remove('text-slate-500');
                valNRoundedInfo.classList.add('text-amber-500');
            } else if (n > 200) {
                n = 200;
                valNRoundedInfo.innerText = "*Dibatasi maksimal 200 pias untuk menjaga kestabilan performa browser.";
                valNRoundedInfo.classList.remove('text-slate-500');
                valNRoundedInfo.classList.add('text-amber-500');
            } else {
                valNRoundedInfo.innerText = "*Dibulatkan ke integer terdekat agar pias bernilai utuh.";
                valNRoundedInfo.className = "text-[10px] text-slate-500 mt-1 font-medium italic";
            }

            // Hitung h aktual berdasarkan n yang terpilih agar ujung pias pas berakhir di batas b
            const h_actual = (b - a) / n;

            // Tampilkan hasil konversi h ke n di layar
            valNResult.innerText = n;
            valNCalc.innerText = `n = round((${b} - ${a}) / ${h_input.toFixed(4)}) = ${n}`;
            valHActualText.innerText = `h (aktual) = ${h_actual.toFixed(6)}`;
            visualNText.innerText = n;

            // Update Label visualisasi fokus
            if (focusMethod === 'segi-empat') {
                visualLabel.innerText = "Kaidah Segi Empat (Kiri)";
            } else if (focusMethod === 'titik-tengah') {
                visualLabel.innerText = "Kaidah Titik Tengah";
            } else {
                visualLabel.innerText = "Kaidah Trapesium";
            }

            // Kosongkan baris tabel node lama
            nodeTableBody.innerHTML = '';

            // Siapkan array data titik untuk menggambar visualisasi
            let nodePoints = [];
            
            // Loop data untuk tabel & visualisasi
            for (let i = 0; i <= n; i++) {
                const x_curr = a + i * h_actual;
                const f_curr = parseAndEvaluate(fx, x_curr);
                
                let x_mid = "";
                let f_mid_val = "";
                let f_mid = NaN;

                if (i < n) {
                    const x_mid_val = a + (i + 0.5) * h_actual;
                    f_mid = parseAndEvaluate(fx, x_mid_val);
                    x_mid = x_mid_val.toFixed(5);
                    f_mid_val = f_mid.toFixed(5);
                }

                nodePoints.push({
                    i: i,
                    x: x_curr,
                    y: f_curr,
                    xMid: x_mid !== "" ? parseFloat(x_mid) : null,
                    yMid: f_mid
                });

                // Tambahkan baris tabel node detail
                const row = document.createElement('tr');
                row.className = "hover:bg-slate-50 transition border-b border-slate-100/50";
                row.innerHTML = `
                    <td class="px-4 py-2.5 font-semibold text-slate-500">${i}</td>
                    <td class="px-4 py-2.5">${x_curr.toFixed(5)}</td>
                    <td class="px-4 py-2.5 font-bold text-brand-600">${isNaN(f_curr) ? 'N/A' : f_curr.toFixed(5)}</td>
                    <td class="px-4 py-2.5 text-slate-500">${x_mid !== "" ? x_mid : '-'}</td>
                    <td class="px-4 py-2.5 text-emerald-600 font-bold">${f_mid_val !== "" ? f_mid_val : '-'}</td>
                `;
                nodeTableBody.appendChild(row);
            }

            // Hitung nilai integrasi eksak pembanding
            const exactValue = calculateExactReference(fx, a, b);

            // A. Kaidah Segi Empat Kiri (Left Riemann)
            let sumSegiEmpat = 0;
            for (let i = 0; i < n; i++) {
                sumSegiEmpat += nodePoints[i].y;
            }
            const integrationSegiEmpat = h_actual * sumSegiEmpat;

            // B. Kaidah Titik Tengah (Midpoint)
            let sumMidpoint = 0;
            for (let i = 0; i < n; i++) {
                sumMidpoint += nodePoints[i].yMid;
            }
            const integrationMidpoint = h_actual * sumMidpoint;

            // C. Kaidah Trapesium (Trapezoid)
            let sumTrapesium = 0.5 * (nodePoints[0].y + nodePoints[n].y);
            for (let i = 1; i < n; i++) {
                sumTrapesium += nodePoints[i].y;
            }
            const integrationTrapesium = h_actual * sumTrapesium;

            // TAHAP 4: OUTPUT HASIL & TAMPILKAN KE SCREEN
            resSegiEmpat.innerText = integrationSegiEmpat.toFixed(6);
            resMidpoint.innerText = integrationMidpoint.toFixed(6);
            resTrapesium.innerText = integrationTrapesium.toFixed(6);

            // Tampilkan rincian tabel perbandingan
            tableSegiempatVal.innerText = integrationSegiEmpat.toFixed(6);
            const diffSegi = Math.abs(integrationSegiEmpat - exactValue);
            tableSegiempatDiff.innerText = diffSegi.toFixed(6);
            tableSegiempatError.innerText = (exactValue !== 0 ? (diffSegi / Math.abs(exactValue)) * 100 : diffSegi * 100).toFixed(4) + "%";

            tableMidpointVal.innerText = integrationMidpoint.toFixed(6);
            const diffMid = Math.abs(integrationMidpoint - exactValue);
            tableMidpointDiff.innerText = diffMid.toFixed(6);
            tableMidpointError.innerText = (exactValue !== 0 ? (diffMid / Math.abs(exactValue)) * 100 : diffMid * 100).toFixed(4) + "%";

            tableTrapesiumVal.innerText = integrationTrapesium.toFixed(6);
            const diffTrap = Math.abs(integrationTrapesium - exactValue);
            tableTrapesiumDiff.innerText = diffTrap.toFixed(6);
            tableTrapesiumError.innerText = (exactValue !== 0 ? (diffTrap / Math.abs(exactValue)) * 100 : diffTrap * 100).toFixed(4) + "%";

            // Tulis Analisis Komparasi
            writeAnalysisText(exactValue, integrationSegiEmpat, integrationMidpoint, integrationTrapesium, diffSegi, diffMid, diffTrap);

            // Gambar SVG Visualisasi
            renderSVGPlot(fx, a, b, n, nodePoints, focusMethod);
        }