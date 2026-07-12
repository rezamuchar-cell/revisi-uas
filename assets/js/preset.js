function togglePresets() {
            const menu = document.getElementById('preset-menu');
            menu.classList.toggle('hidden');
        }

        // Terapkan preset data uji
        function applyPreset(fx, a, b, h) {
            inputFx.value = fx;
            inputA.value = a;
            inputB.value = b;
            inputH.value = h;
            labelH.innerText = h;
            document.getElementById('preset-menu').classList.add('hidden');
            handleInputChange();
        }