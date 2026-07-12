function renderSVGPlot(fx, a, b, n, nodePoints, focusMethod) {
            const container = document.getElementById('svg-container');
            container.innerHTML = ''; // bersihkan kanvas

            const width = container.clientWidth || 600;
            const height = container.clientHeight || 350;
            const padding = { top: 30, right: 30, bottom: 40, left: 50 };

            // Ambil 100 sampel kurva kontinu f(x)
            let curvePoints = [];
            const step = (b - a) / 100;
            let yMin = Infinity;
            let yMax = -Infinity;

            for (let i = 0; i <= 100; i++) {
                const x = a + i * step;
                const y = parseAndEvaluate(fx, x);
                if (!isNaN(y) && isFinite(y)) {
                    curvePoints.push({ x, y });
                    if (y < yMin) yMin = y;
                    if (y > yMax) yMax = y;
                }
            }

            if (yMin === yMax) {
                yMin -= 1;
                yMax += 1;
            }
            const yRange = yMax - yMin;
            yMin -= yRange * 0.15;
            yMax += yRange * 0.15;

            // Skala koordinat X dan Y ke Pixel SVG
            const scaleX = (x) => padding.left + ((x - a) / (b - a)) * (width - padding.left - padding.right);
            const scaleY = (y) => height - padding.bottom - ((y - yMin) / (yMax - yMin)) * (height - padding.top - padding.bottom);

            let svgContent = `<svg width="100%" height="100%" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">`;

            // 1. Gambar Grid Latar Belakang
            svgContent += `<g stroke="#2d3748" stroke-width="0.5" stroke-dasharray="3,3">`;
            for (let i = 0; i <= 5; i++) {
                const gridY = yMin + (i / 5) * (yMax - yMin);
                const py = scaleY(gridY);
                svgContent += `<line x1="${padding.left}" y1="${py}" x2="${width - padding.right}" y2="${py}" />`;
            }
            for (let i = 0; i <= n; i++) {
                const gridX = a + (i / n) * (b - a);
                const px = scaleX(gridX);
                svgContent += `<line x1="${px}" y1="${padding.top}" x2="${px}" y2="${height - padding.bottom}" />`;
            }
            svgContent += `</g>`;

            // 2. Gambar Sumbu X = 0 (Jika masuk range)
            if (yMin <= 0 && yMax >= 0) {
                const yZeroPx = scaleY(0);
                svgContent += `<line x1="${padding.left}" y1="${yZeroPx}" x2="${width - padding.right}" y2="${yZeroPx}" stroke="#4a5568" stroke-width="1.5" />`;
            }

            // 3. Gambar Pias Integrasi sesuai Metode Fokus
            svgContent += `<g opacity="0.45">`;
            const zeroYPixel = scaleY(Math.max(yMin, Math.min(0, yMax)));

            for (let i = 0; i < n; i++) {
                const xi = nodePoints[i].x;
                const xNext = nodePoints[i+1].x;
                const px = scaleX(xi);
                const pxNext = scaleX(xNext);

                let pointsString = "";

                if (focusMethod === 'segi-empat') {
                    const py = scaleY(nodePoints[i].y);
                    pointsString = `${px},${zeroYPixel} ${px},${py} ${pxNext},${py} ${pxNext},${zeroYPixel}`;
                } 
                else if (focusMethod === 'titik-tengah') {
                    const pyMid = scaleY(nodePoints[i].yMid);
                    pointsString = `${px},${zeroYPixel} ${px},${pyMid} ${pxNext},${pyMid} ${pxNext},${zeroYPixel}`;
                } 
                else {
                    const py = scaleY(nodePoints[i].y);
                    const pyNext = scaleY(nodePoints[i+1].y);
                    pointsString = `${px},${zeroYPixel} ${px},${py} ${pxNext},${pyNext} ${pxNext},${zeroYPixel}`;
                }

                let fillColor = "rgba(99, 102, 241, 0.4)";
                let strokeColor = "#6366f1";
                if (focusMethod === 'segi-empat') {
                    fillColor = "rgba(245, 158, 11, 0.4)";
                    strokeColor = "#f59e0b";
                } else if (focusMethod === 'titik-tengah') {
                    fillColor = "rgba(16, 185, 129, 0.4)";
                    strokeColor = "#10b981";
                }

                svgContent += `<polygon points="${pointsString}" fill="${fillColor}" stroke="${strokeColor}" stroke-width="1.5" />`;
            }
            svgContent += `</g>`;

            // 4. Gambar Garis Kurva Utama f(x) Kontinu
            if (curvePoints.length > 1) {
                let pathD = `M ${scaleX(curvePoints[0].x)} ${scaleY(curvePoints[0].y)}`;
                for (let i = 1; i < curvePoints.length; i++) {
                    pathD += ` L ${scaleX(curvePoints[i].x)} ${scaleY(curvePoints[i].y)}`;
                }
                svgContent += `<path d="${pathD}" fill="none" stroke="#f43f5e" stroke-width="3" stroke-linecap="round" />`;
            }

            // 5. Gambar Titik Bulat Evaluasi (Node Points)
            for (let i = 0; i <= n; i++) {
                const px = scaleX(nodePoints[i].x);
                const py = scaleY(nodePoints[i].y);
                svgContent += `<circle cx="${px}" cy="${py}" r="4.5" fill="#fff" stroke="#f43f5e" stroke-width="2.5" />`;
                
                if (n <= 10) {
                    svgContent += `<text x="${px}" y="${height - 20}" fill="#94a3b8" font-size="9" text-anchor="middle" font-family="monospace">x${i}</text>`;
                }
            }

            // 6. Gambar Label Axis Batas a & b
            svgContent += `<text x="${scaleX(a)}" y="${height - 5}" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">a = ${a}</text>`;
            svgContent += `<text x="${scaleX(b)}" y="${height - 5}" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">b = ${b}</text>`;

            svgContent += `</svg>`;
            container.innerHTML = svgContent;
        }