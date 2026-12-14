const footerContainer = document.getElementById("footer-placeholder");
if (footerContainer) {
    footerContainer.innerHTML = `
    <footer class="footer">
        <div class="footer-content">
            <div class="footer-info">
                <h3>MASTECI</h3>
                <div class="student-badge">
                    <p><i class="fa-solid fa-user-graduate"></i> <strong>Nombre Completo:</strong> Jacobo Bautista Estrada</p>
                    <p><i class="fa-solid fa-envelope"></i> <strong>Correo Institucional:</strong> <a href="mailto:jacobo.bautista@estudiantxs.uacm.edu.mx">jacobo.bautista@estudiantxs.uacm.edu.mx</a></p>
                    <p><i class="fa-solid fa-building-columns"></i> <strong>Universidad:</strong> UACM — Computación II</p>
                </div>
                <p>📍 <strong>Plantel Casa Libertad:</strong> Calzada Ermita Iztapalapa 4163, Col. Lomas de Zaragoza, Alcaldía Iztapalapa, C.P. 09620, CDMX. </p>

                <div class="social-bar">
                    <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" class="social-icon" title="Facebook Grupo Temático"><i class="fa-brands fa-facebook-f"></i></a>
                    <a href="https://www.youtube.com/results?search_query=automatizacion+industrial" target="_blank" rel="noopener noreferrer" class="social-icon" title="YouTube Industrial"><i class="fa-brands fa-youtube"></i></a>
                    <a href="https://www.linkedin.com/search/results/groups/?keywords=automatizacion" target="_blank" rel="noopener noreferrer" class="social-icon" title="LinkedIn Ingeniería"><i class="fa-brands fa-linkedin-in"></i></a>
                    <a href="https://www.instagram.com/explore/tags/automatizacionindustrial/" target="_blank" rel="noopener noreferrer" class="social-icon" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
                    <a href="https://www.tiktok.com/tag/automatizacionindustrial" target="_blank" rel="noopener noreferrer" class="social-icon" title="TikTok"><i class="fa-brands fa-tiktok"></i></a>
                    <a href="contacto.html" class="social-icon info-icon" title="Formulario de Contacto"><i class="fa-solid fa-info"></i></a>
                    <a href="https://maps.google.com/?q=UACM+Plantel+Casa+Libertad" target="_blank" rel="noopener noreferrer" class="social-icon location-icon" title="Ubicación: UACM Plantel Casa Libertad"><i class="fa-solid fa-location-dot"></i></a>
                    <a href="https://wa.me/525581733162" target="_blank" rel="noopener noreferrer" class="social-icon whatsapp-icon" title="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                </div>
            </div>

            <div class="footer-map">
                <iframe src="https://www.openstreetmap.org/export/embed.html?bbox=-99.00%2C19.58%2C-98.999%2C19.61&amp;layer=mapnik&amp;marker=19.35%2C-98.915" width="100%" height="220" style="border:0;" loading="lazy" title="Mapa"></iframe>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 MASTECI — Jacobo Bautista Estrada (UACM). Todos los derechos reservados.</p>
        </div>
    </footer>
    `;
}

(function () {
    const canvas = document.createElement("canvas");
    canvas.id = "electric-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    let width, height;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    const particles = Array.from({ length: 32 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 15,
        maxRadius: Math.random() * 20 + 12,
        speed: Math.random() * 0.25 + 0.12
    }));

    function animate() {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
            p.radius += p.speed;
            if (p.radius > p.maxRadius) {
                p.radius = 1;
                p.x = Math.random() * width;
                p.y = Math.random() * height;
            }

            const alpha = (1 - p.radius / p.maxRadius) * 0.65;
	    ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(2, 132, 199, ${alpha})`;
            ctx.lineWidth = 1.6;
            ctx.stroke();

            // Punto central fijo del sensor
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 180, 216, ${alpha})`;
            ctx.fill();
        }
        requestAnimationFrame(animate);
    }
    animate();
})();