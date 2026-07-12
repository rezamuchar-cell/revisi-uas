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

        // Validasi input pasif tanpa menampilkan hasil pias
        function validateInputsPassively() {
            const fx = inputFx.value.trim();
            const a = parseFloat(inputA.value);
            const b = parseFloat(inputB.value);
            const h = parseFloat(inputH.value);
            
            let fxValid = true;
            let boundsValid = true;
            let hValid = true;

            // Tes parse fungsi matematika
            try {
                const testVal = parseAndEvaluate(fx, isNaN(a) ? 0 : a);
                if (isNaN(testVal) || testVal === null) {
                    fxValid = false;
                }
            } catch(e) {
                fxValid = false;
            }
            if (fx === "") fxValid = false;

            // Validasi f(x) visual
            if (fxValid) {
                valFxRow.className = "p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start space-x-3 text-xs text-emerald-700";
                valFxIcon.innerHTML = '<i class="fa-solid fa-circle-check text-emerald-500"></i>';
                valFxTitle.innerText = "Sintaks f(x) Valid";
                valFxDesc.innerText = "Fungsi matematika berhasil diproses.";
            } else {
                valFxRow.className = "p-4 bg-red-50 rounded-xl border border-red-100 flex items-start space-x-3 text-xs text-red-700";
                valFxIcon.innerHTML = '<i class="fa-solid fa-circle-xmark text-red-500"></i>';
                valFxTitle.innerText = "Sintaks f(x) Error";
                valFxDesc.innerText = "Periksa penulisan rumus (contoh: x^2 + 2*x).";
            }

            // Validasi Batas a < b
            if (!isNaN(a) && !isNaN(b) && a < b) {
                valBoundsRow.className = "p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start space-x-3 text-xs text-emerald-700";
                valBoundsIcon.innerHTML = '<i class="fa-solid fa-circle-check text-emerald-500"></i>';
                valBoundsTitle.innerText = "Batas Integrasi OK";
                valBoundsDesc.innerText = `Batas: ${a} < ${b}.`;
            } else {
                valBoundsRow.className = "p-4 bg-red-50 rounded-xl border border-red-100 flex items-start space-x-3 text-xs text-red-700";
                valBoundsIcon.innerHTML = '<i class="fa-solid fa-circle-xmark text-red-500"></i>';
                valBoundsTitle.innerText = "Batas Integrasi Salah";
                valBoundsDesc.innerText = "Batas (a) harus < batas (b).";
                boundsValid = false;
            }

            // Validasi h > 0 dan h < total range
            const maxRange = isNaN(b) || isNaN(a) ? 100 : (b - a);
            if (!isNaN(h) && h > 0 && h <= maxRange) {
                valHRow.className = "p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start space-x-3 text-xs text-emerald-700";
                valHIcon.innerHTML = '<i class="fa-solid fa-circle-check text-emerald-500"></i>';
                valHTitle.innerText = "Lebar Pias OK";
                valHDesc.innerText = `Nilai h = ${h} aman dihitung.`;
            } else {
                valHRow.className = "p-4 bg-red-50 rounded-xl border border-red-100 flex items-start space-x-3 text-xs text-red-700";
                valHIcon.innerHTML = '<i class="fa-solid fa-circle-xmark text-red-500"></i>';
                valHTitle.innerText = "Lebar Pias Salah";
                if (h <= 0) {
                    valHDesc.innerText = "Lebar pias harus lebih besar dari 0.";
                } else {
                    valHDesc.innerText = "Lebar pias tidak boleh melebihi batas interval [a, b].";
                }
                hValid = false;
            }

            const totalValid = fxValid && boundsValid && hValid;

            // Update warning visual global bar
            if (totalValid) {
                validationBar.className = "absolute top-0 left-0 w-2 h-full bg-emerald-500";
                validationAlert.classList.add('hidden');
            } else {
                validationBar.className = "absolute top-0 left-0 w-2 h-full bg-red-500";
                validationAlert.classList.remove('hidden');
                if (!fxValid) {
                    validationAlertText.innerText = "Perbaiki ekspresi f(x). Pastikan operator penulisan matematika lengkap.";
                } else if (!boundsValid) {
                    validationAlertText.innerText = "Batas integrasi bawah (a) harus lebih kecil dibanding batas atas (b).";
                } else if (!hValid) {
                    validationAlertText.innerText = `Batas lebar pias tidak valid. Harus bernilai positif dan lebih kecil dari ${(b-a).toFixed(4)}.`;
                }
            }

            return totalValid;
        }

        // Dipanggil saat tombol "Mulai Hitung" diklik
        function calculateAndReveal() {
            const isValid = validateInputsPassively();
            
            if (!isValid) {
                validationAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }

            hasCalculatedAtLeastOnce = true;
            
            // Sembunyikan placeholder, tampilkan area hasil
            resultsPlaceholder.classList.add('hidden');
            resultsWrapper.classList.remove('hidden');

            // Jalankan kalkulasi
            executeCalculation();

            // Gulir layar dengan mulus langsung ke visualisasi hasil
            resultsWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }function handleInputChange() {
            // Update visual indicator input H
            const hVal = parseFloat(inputH.value);
            labelH.innerText = isNaN(hVal) ? "0" : hVal.toString();
            
            validateInputsPassively();
            
            // Jika user pernah menekan "Mulai Hitung" sebelumnya, perbarui hasil secara otomatis (reactive)
            if (hasCalculatedAtLeastOnce) {
                executeCalculation();
            }
        }

        // Validasi input pasif tanpa menampilkan hasil pias
        function validateInputsPassively() {
            const fx = inputFx.value.trim();
            const a = parseFloat(inputA.value);
            const b = parseFloat(inputB.value);
            const h = parseFloat(inputH.value);
            
            let fxValid = true;
            let boundsValid = true;
            let hValid = true;

            // Tes parse fungsi matematika
            try {
                const testVal = parseAndEvaluate(fx, isNaN(a) ? 0 : a);
                if (isNaN(testVal) || testVal === null) {
                    fxValid = false;
                }
            } catch(e) {
                fxValid = false;
            }
            if (fx === "") fxValid = false;

            // Validasi f(x) visual
            if (fxValid) {
                valFxRow.className = "p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start space-x-3 text-xs text-emerald-700";
                valFxIcon.innerHTML = '<i class="fa-solid fa-circle-check text-emerald-500"></i>';
                valFxTitle.innerText = "Sintaks f(x) Valid";
                valFxDesc.innerText = "Fungsi matematika berhasil diproses.";
            } else {
                valFxRow.className = "p-4 bg-red-50 rounded-xl border border-red-100 flex items-start space-x-3 text-xs text-red-700";
                valFxIcon.innerHTML = '<i class="fa-solid fa-circle-xmark text-red-500"></i>';
                valFxTitle.innerText = "Sintaks f(x) Error";
                valFxDesc.innerText = "Periksa penulisan rumus (contoh: x^2 + 2*x).";
            }

            // Validasi Batas a < b
            if (!isNaN(a) && !isNaN(b) && a < b) {
                valBoundsRow.className = "p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start space-x-3 text-xs text-emerald-700";
                valBoundsIcon.innerHTML = '<i class="fa-solid fa-circle-check text-emerald-500"></i>';
                valBoundsTitle.innerText = "Batas Integrasi OK";
                valBoundsDesc.innerText = `Batas: ${a} < ${b}.`;
            } else {
                valBoundsRow.className = "p-4 bg-red-50 rounded-xl border border-red-100 flex items-start space-x-3 text-xs text-red-700";
                valBoundsIcon.innerHTML = '<i class="fa-solid fa-circle-xmark text-red-500"></i>';
                valBoundsTitle.innerText = "Batas Integrasi Salah";
                valBoundsDesc.innerText = "Batas (a) harus < batas (b).";
                boundsValid = false;
            }

            // Validasi h > 0 dan h < total range
            const maxRange = isNaN(b) || isNaN(a) ? 100 : (b - a);
            if (!isNaN(h) && h > 0 && h <= maxRange) {
                valHRow.className = "p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start space-x-3 text-xs text-emerald-700";
                valHIcon.innerHTML = '<i class="fa-solid fa-circle-check text-emerald-500"></i>';
                valHTitle.innerText = "Lebar Pias OK";
                valHDesc.innerText = `Nilai h = ${h} aman dihitung.`;
            } else {
                valHRow.className = "p-4 bg-red-50 rounded-xl border border-red-100 flex items-start space-x-3 text-xs text-red-700";
                valHIcon.innerHTML = '<i class="fa-solid fa-circle-xmark text-red-500"></i>';
                valHTitle.innerText = "Lebar Pias Salah";
                if (h <= 0) {
                    valHDesc.innerText = "Lebar pias harus lebih besar dari 0.";
                } else {
                    valHDesc.innerText = "Lebar pias tidak boleh melebihi batas interval [a, b].";
                }
                hValid = false;
            }

            const totalValid = fxValid && boundsValid && hValid;

            // Update warning visual global bar
            if (totalValid) {
                validationBar.className = "absolute top-0 left-0 w-2 h-full bg-emerald-500";
                validationAlert.classList.add('hidden');
            } else {
                validationBar.className = "absolute top-0 left-0 w-2 h-full bg-red-500";
                validationAlert.classList.remove('hidden');
                if (!fxValid) {
                    validationAlertText.innerText = "Perbaiki ekspresi f(x). Pastikan operator penulisan matematika lengkap.";
                } else if (!boundsValid) {
                    validationAlertText.innerText = "Batas integrasi bawah (a) harus lebih kecil dibanding batas atas (b).";
                } else if (!hValid) {
                    validationAlertText.innerText = `Batas lebar pias tidak valid. Harus bernilai positif dan lebih kecil dari ${(b-a).toFixed(4)}.`;
                }
            }

            return totalValid;
        }

        // Dipanggil saat tombol "Mulai Hitung" diklik
        function calculateAndReveal() {
            const isValid = validateInputsPassively();
            
            if (!isValid) {
                validationAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }

            hasCalculatedAtLeastOnce = true;
            
            // Sembunyikan placeholder, tampilkan area hasil
            resultsPlaceholder.classList.add('hidden');
            resultsWrapper.classList.remove('hidden');

            // Jalankan kalkulasi
            executeCalculation();

            // Gulir layar dengan mulus langsung ke visualisasi hasil
            resultsWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }