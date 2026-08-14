// =========================================================
// CONFIGURAÇÃO DO CANVAS DO PAINEL
// =========================================================
 
const pixelCanvas = document.getElementById("pixelGrid");
const pixelCtx = pixelCanvas.getContext("2d");
 
 
// Tamanho de cada quadrado da grade
const pixelSquareSize = 18;
 
const pixelGrid = [];
 
 
// =========================================================
// AJUSTE DE TAMANHO
// =========================================================
 
function resizePixelCanvas() {
 
    // Usa o tamanho real do contêiner
    const rect = pixelCanvas.parentElement.getBoundingClientRect();
 
    pixelCanvas.width = rect.width;
    pixelCanvas.height = rect.height;
 
 
    // Recria a grade com o novo tamanho
    initPixelGrid();
 
}
 
 
// =========================================================
// INICIALIZAÇÃO DA GRADE
// =========================================================
 
function initPixelGrid() {
 
    // Limpa a grade atual
    pixelGrid.length = 0;
 
 
    // Cria os quadrados da grade
    for (let x = 0; x < pixelCanvas.width; x += pixelSquareSize) {
 
        for (let y = 0; y < pixelCanvas.height; y += pixelSquareSize) {
 
            pixelGrid.push({
 
                x,
                y,
 
                alpha: 0,
 
                fading: false,
 
                // Momento em que este quadrado vai acender
                nextTrigger: Math.random() * 4000
 
            });
 
        }
 
    }
 
}
 
 
// =========================================================
// DESENHO DA GRADE
// =========================================================
 
let pixelLastFrame = Date.now();
 
function drawPixelGrid() {
 
    const now = Date.now();
 
    const delta = now - pixelLastFrame;
 
    pixelLastFrame = now;
 
 
    // Limpa o Canvas
    pixelCtx.clearRect(0, 0, pixelCanvas.width, pixelCanvas.height);
 
 
    // Percorre todos os quadrados
    for (let i = 0; i < pixelGrid.length; i++) {
 
        const cell = pixelGrid[i];
 
 
        // =====================================================
        // DISPARO ALEATÓRIO
        // =====================================================
 
        cell.nextTrigger -= delta;
 
        if (cell.nextTrigger <= 0 && cell.alpha === 0) {
 
            cell.alpha = 1;
 
            cell.fading = false;
 
 
            // Agenda o próximo acendimento deste quadrado
            cell.nextTrigger = 1500 + Math.random() * 4500;
 
        }
 
 
        // =====================================================
        // INÍCIO DO DESAPARECIMENTO
        // =====================================================
 
        if (cell.alpha >= 1 && !cell.fading) {
 
            cell.fading = true;
 
        }
 
 
        // =====================================================
        // EFEITO DE FADE
        // =====================================================
 
        if (cell.fading) {
 
            cell.alpha -= 0.012;
 
 
            // Quando desaparecer completamente
            if (cell.alpha <= 0) {
 
                cell.alpha = 0;
 
                cell.fading = false;
 
            }
 
        }
 
 
        // =====================================================
        // DESENHO DO QUADRADO
        // =====================================================
 
        if (cell.alpha > 0) {
 
            const centerX = cell.x + pixelSquareSize / 2;
            const centerY = cell.y + pixelSquareSize / 2;
 
 
            // Cria o brilho radial
            const gradient = pixelCtx.createRadialGradient(
 
                centerX,
                centerY,
                1,
 
                centerX,
                centerY,
                pixelSquareSize
 
            );
 
 
            // Cor central do brilho
            gradient.addColorStop(
                0,
                `rgba(0, 229, 195, ${cell.alpha * 0.55})`
            );
 
 
            // Transparência nas extremidades
            gradient.addColorStop(
                1,
                `rgba(0, 229, 195, 0)`
            );
 
 
            // Preenche o quadrado
            pixelCtx.fillStyle = gradient;
 
            pixelCtx.fillRect(
                cell.x,
                cell.y,
                pixelSquareSize,
                pixelSquareSize
            );
 
 
            // Contorno sutil
            pixelCtx.strokeStyle = `rgba(0, 229, 195, ${cell.alpha * 0.5})`;
 
            pixelCtx.lineWidth = 1;
 
            pixelCtx.strokeRect(
                cell.x + 0.5,
                cell.y + 0.5,
                pixelSquareSize - 1,
                pixelSquareSize - 1
            );
 
        }
 
    }
 
 
    // Continua a animação
    requestAnimationFrame(drawPixelGrid);
 
}
 
 
// =========================================================
// INICIALIZAÇÃO
// =========================================================
 
window.addEventListener("resize", resizePixelCanvas);
 
resizePixelCanvas();
 
drawPixelGrid();