// /pfeil.js – 10.12.2026 (Wunsch Markus): einheitliche, saubere Pfeile für alle Kacheln
// MS_PFEIL.bogen(x1, y1, x2, y2, o) → { linie, spitze, mitte:{x,y} }  (Pfad-Strings für <path>)
//   o.hoehe: Höhe des Bogens (positiv = nach oben, negativ = nach unten), Standard: passend zur Länge
//   o.luecke: Abstand an Start und Ende (px), damit der Pfeil Zahlen/Kreise nicht berührt (Standard 2)
//   o.spitze: Länge der Pfeilspitze (Standard 9), o.breite: halbe Breite (Standard 4.5)
// MS_PFEIL.spitze(x, y, vonX, vonY, L, B) → { d, basis:{x,y} }  gefüllte Spitze in Richtung (vonX,vonY) → (x,y)
// MS_PFEIL.svg(parent, bogen, cls) hängt Linie + Spitze als <path class="cls"> / <path class="cls spitze"> an.
(function(){
  "use strict";
  function f(n){ return (Math.round(n * 10) / 10).toString(); }
  function spitze(x, y, vx, vy, L, B){
    L = L || 9; B = B || 4.5;
    var dx = x - vx, dy = y - vy, l = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / l, uy = dy / l;
    var bx = x - ux * L, by = y - uy * L;
    // leicht eingezogene Rückseite – wirkt wie von Hand und weniger klobig
    var ix = x - ux * L * 0.72, iy = y - uy * L * 0.72;
    return { d: "M" + f(x) + " " + f(y) + " L" + f(bx - uy * B) + " " + f(by + ux * B) + " L" + f(ix) + " " + f(iy) + " L" + f(bx + uy * B) + " " + f(by - ux * B) + "Z",
      basis: { x: ix + ux * 0.8, y: iy + uy * 0.8 } };
  }
  function bogen(x1, y1, x2, y2, o){
    o = o || {};
    var lu = o.luecke == null ? 2 : o.luecke;
    var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy) || 1;
    var h = o.hoehe == null ? Math.min(40, l * 0.3 + 8) : o.hoehe;
    // Kontrollpunkt: Mitte, senkrecht zur Verbindungslinie verschoben („oben“ = kleineres y)
    var nx = dy / l, ny = -dx / l; if(ny > 0){ nx = -nx; ny = -ny; }
    var cx = (x1 + x2) / 2 + nx * h * 2, cy = (y1 + y2) / 2 + ny * h * 2;
    // Start und Ende um die Lücke Richtung Kontrollpunkt einrücken
    function rein(px, py){ var ex = cx - px, ey = cy - py, el = Math.sqrt(ex * ex + ey * ey) || 1; return { x: px + ex / el * lu, y: py + ey / el * lu }; }
    var A = rein(x1, y1), E = rein(x2, y2);
    var s = spitze(E.x, E.y, cx, cy, o.spitze, o.breite);
    // Scheitel der quadratischen Kurve (t = 0.5)
    var mx = 0.25 * A.x + 0.5 * cx + 0.25 * E.x, my = 0.25 * A.y + 0.5 * cy + 0.25 * E.y;
    return { linie: "M" + f(A.x) + " " + f(A.y) + " Q" + f(cx) + " " + f(cy) + " " + f(s.basis.x) + " " + f(s.basis.y), spitze: s.d, mitte: { x: mx, y: my }, start: A };
  }
  function svg(parent, b, cls){
    var NS = "http://www.w3.org/2000/svg";
    var p1 = document.createElementNS(NS, "path"); p1.setAttribute("d", b.linie); p1.setAttribute("class", cls || ""); p1.setAttribute("fill", "none"); parent.appendChild(p1);
    var p2 = document.createElementNS(NS, "path"); p2.setAttribute("d", b.spitze); p2.setAttribute("class", (cls ? cls + " " : "") + "spitze"); parent.appendChild(p2);
    return [p1, p2];
  }
  window.MS_PFEIL = { bogen: bogen, spitze: spitze, svg: svg };
})();
