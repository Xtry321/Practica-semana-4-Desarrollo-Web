/* ============================================================
   terminal.js
   PASO 3 — Animación del terminal en el Hero
   Inserta líneas de log IDS de forma cíclica simulando
   actividad de monitoreo en tiempo real.
   ============================================================ */

(function initTerminal() {
  const terminal = document.querySelector('.terminal-box > div');
  if (!terminal) return;

  // Pool de líneas simuladas del IDS
  const logLines = [
    { cls: 'ok',    txt: '[ SCAN ] Paquetes analizados: 1,204,832' },
    { cls: 'err',   txt: '[ ALRT ] SYN flood detectado: 185.220.101.9' },
    { cls: 'ok',    txt: '[ BLK  ] Bloqueado: 185.220.101.9 ✓' },
    { cls: 'muted', txt: '[ INFO ] CPU: 12% | RAM: 340 MB | Uptime: 99.97%' },
    { cls: 'err',   txt: '[ ALRT ] SQL injection attempt: 91.108.4.1' },
    { cls: 'ok',    txt: '[ BLK  ] Regla #2034 aplicada ✓' },
    { cls: 'cmd',   txt: '[ NET  ] Nuevos flujos: 4,821/seg' },
    { cls: 'ok',    txt: '[ ML   ] Modelo actualizado: accuracy 98.4%' },
    { cls: 'err',   txt: '[ ALRT ] Exfiltración DNS: 172.16.0.99' },
    { cls: 'ok',    txt: '[ RPT  ] Reporte generado: report_2025_04.pdf' },
  ];

  let idx = 0;
  const MAX_LINES = 11; // Máximo de líneas visibles

  setInterval(() => {
    const entry = logLines[idx % logLines.length];

    // Crear nueva línea
    const el = document.createElement('div');
    el.className = 'terminal-line';
    el.innerHTML = `<span class="${entry.cls}">${entry.txt}</span>`;

    // Insertar antes del cursor (última línea)
    const allLines = terminal.querySelectorAll('.terminal-line');
    const cursorLine = allLines[allLines.length - 1];
    terminal.insertBefore(el, cursorLine);

    // Remover líneas antiguas si se supera el límite
    const updated = terminal.querySelectorAll('.terminal-line');
    if (updated.length > MAX_LINES) {
      updated[0].remove();
    }

    idx++;
  }, 2800); // cada 2.8 segundos
})();
