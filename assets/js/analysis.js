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