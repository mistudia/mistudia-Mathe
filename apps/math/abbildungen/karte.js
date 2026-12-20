// abbildungen/karte.js – 20.12.2026: Abbildungen im Koordinatensystem in der Aufgaben-Karte (MS_KARTE.einfach).
// Stufen: 1 Verschieben & an Achsen spiegeln · 2 Drehen & Strecken am Ursprung · 3 Beliebige Zentren & rückwärts
// Arten:  Verschiebung · Achsenspiegelung · Punktspiegelung · Drehung · Zentrische Streckung · Vektor bzw. Urbild
(function(){
  "use strict";
  var P = {
    de: { st: ["Verschieben & an Achsen spiegeln", "Drehen & Strecken am Ursprung", "Beliebige Zentren & rückwärts"], a: ["Verschiebung", "Achsenspiegelung", "Punktspiegelung", "Drehung", "Zentrische Streckung", "Rückwärts"],
      tipp: "Schreib den Punkt so: (3 | −2)", q_v: "Verschiebe {p} um den Vektor {v}. Wo liegt der Bildpunkt P′?", q_sx: "Spiegle {p} an der x-Achse.", q_sy: "Spiegle {p} an der y-Achse.", q_sd: "Spiegle {p} an der Geraden y = x.", q_sg: "Spiegle {p} an der Geraden x = {c}.",
      q_pu: "Spiegle {p} am Ursprung O(0 | 0).", q_pz: "Spiegle {p} am Punkt Z{z}.", q_d: "Drehe {p} um {w}° gegen den Uhrzeigersinn um den Ursprung.", q_dz: "Drehe {p} um {w}° gegen den Uhrzeigersinn um Z{z}.", q_s: "Strecke {p} vom Ursprung aus mit dem Faktor k = {k}.", q_sz: "Strecke {p} vom Zentrum Z{z} aus mit dem Faktor k = {k}.",
      q_vek: "Bei einer Verschiebung wird {p} auf {q} abgebildet. Wie lautet der Verschiebungsvektor? (als (x | y))", q_ur: "Bei einer Verschiebung um {v} entsteht der Bildpunkt {q}. Wo lag der Punkt P?", q_urs: "Bei einer zentrischen Streckung am Ursprung mit k = {k} entsteht {q}. Wo lag P?",
      h_v: "P′ = (x + a | y + b)", h_s: "x-Achse: (x | −y) · y-Achse: (−x | y) · y = x: (y | x) · x = c: (2c − x | y)", h_p: "Punktspiegelung an Z: P′ = 2Z − P (am Ursprung: (−x | −y)).", h_d: "Um O: 90° → (−y | x), 180° → (−x | −y), 270° → (y | −x). Um Z: erst nach O verschieben.", h_st: "P′ = Z + k · (P − Z); am Ursprung: (k·x | k·y).", h_r: "Rückwärts: Vektor = Bild − Urbild; Urbild = Bild − Vektor bzw. Bild : k." },
    en: { st: ["Translations & reflections in axes", "Rotations & enlargements about the origin", "Any centre & backwards"], a: ["Translation", "Line reflection", "Point reflection", "Rotation", "Enlargement", "Backwards"],
      tipp: "Write the point like this: (3 | −2)", q_v: "Translate {p} by the vector {v}. Where is the image P′?", q_sx: "Reflect {p} in the x-axis.", q_sy: "Reflect {p} in the y-axis.", q_sd: "Reflect {p} in the line y = x.", q_sg: "Reflect {p} in the line x = {c}.",
      q_pu: "Reflect {p} in the origin O(0 | 0).", q_pz: "Reflect {p} in the point Z{z}.", q_d: "Rotate {p} by {w}° anticlockwise about the origin.", q_dz: "Rotate {p} by {w}° anticlockwise about Z{z}.", q_s: "Enlarge {p} from the origin with scale factor k = {k}.", q_sz: "Enlarge {p} from the centre Z{z} with scale factor k = {k}.",
      q_vek: "A translation maps {p} to {q}. What is the translation vector? (as (x | y))", q_ur: "A translation by {v} gives the image {q}. Where was P?", q_urs: "An enlargement about the origin with k = {k} gives {q}. Where was P?",
      h_v: "P′ = (x + a | y + b)", h_s: "x-axis: (x | −y) · y-axis: (−x | y) · y = x: (y | x) · x = c: (2c − x | y)", h_p: "Point reflection in Z: P′ = 2Z − P (in the origin: (−x | −y)).", h_d: "About O: 90° → (−y | x), 180° → (−x | −y), 270° → (y | −x). About Z: first move to O.", h_st: "P′ = Z + k · (P − Z); about the origin: (k·x | k·y).", h_r: "Backwards: vector = image − original; original = image − vector or image : k." },
    es: { st: ["Traslaciones y simetrías axiales", "Giros y homotecias en el origen", "Cualquier centro y al revés"], a: ["Traslación", "Simetría axial", "Simetría central", "Giro", "Homotecia", "Al revés"],
      tipp: "Escribe el punto así: (3 | −2)", q_v: "Traslada {p} con el vector {v}. ¿Dónde está la imagen P′?", q_sx: "Refleja {p} respecto al eje x.", q_sy: "Refleja {p} respecto al eje y.", q_sd: "Refleja {p} respecto a la recta y = x.", q_sg: "Refleja {p} respecto a la recta x = {c}.",
      q_pu: "Refleja {p} respecto al origen O(0 | 0).", q_pz: "Refleja {p} respecto al punto Z{z}.", q_d: "Gira {p} {w}° en sentido antihorario alrededor del origen.", q_dz: "Gira {p} {w}° en sentido antihorario alrededor de Z{z}.", q_s: "Aplica a {p} una homotecia de centro el origen y razón k = {k}.", q_sz: "Aplica a {p} una homotecia de centro Z{z} y razón k = {k}.",
      q_vek: "Una traslación lleva {p} a {q}. ¿Cuál es el vector de traslación? (como (x | y))", q_ur: "Una traslación con {v} da la imagen {q}. ¿Dónde estaba P?", q_urs: "Una homotecia de centro el origen y k = {k} da {q}. ¿Dónde estaba P?",
      h_v: "P′ = (x + a | y + b)", h_s: "Eje x: (x | −y) · eje y: (−x | y) · y = x: (y | x) · x = c: (2c − x | y)", h_p: "Simetría central en Z: P′ = 2Z − P (en el origen: (−x | −y)).", h_d: "Alrededor de O: 90° → (−y | x), 180° → (−x | −y), 270° → (y | −x). Alrededor de Z: primero lleva a O.", h_st: "P′ = Z + k · (P − Z); en el origen: (k·x | k·y).", h_r: "Al revés: vector = imagen − original; original = imagen − vector o imagen : k." },
    zh: { st: ["平移与轴对称", "绕原点旋转与位似", "任意中心与反求"], a: ["平移", "轴对称", "中心对称", "旋转", "位似", "反求"],
      tipp: "这样写点：(3 | −2)", q_v: "把 {p} 按向量 {v} 平移。像点 P′ 在哪里？", q_sx: "作 {p} 关于 x 轴的对称点。", q_sy: "作 {p} 关于 y 轴的对称点。", q_sd: "作 {p} 关于直线 y = x 的对称点。", q_sg: "作 {p} 关于直线 x = {c} 的对称点。",
      q_pu: "作 {p} 关于原点 O(0 | 0) 的对称点。", q_pz: "作 {p} 关于点 Z{z} 的对称点。", q_d: "把 {p} 绕原点逆时针旋转 {w}°。", q_dz: "把 {p} 绕 Z{z} 逆时针旋转 {w}°。", q_s: "以原点为位似中心，把 {p} 按 k = {k} 放缩。", q_sz: "以 Z{z} 为位似中心，把 {p} 按 k = {k} 放缩。",
      q_vek: "平移把 {p} 变到 {q}。平移向量是多少？（写成 (x | y)）", q_ur: "按 {v} 平移后得到像点 {q}。原来的点 P 在哪里？", q_urs: "以原点为中心、k = {k} 的位似变换得到 {q}。原来的点 P 在哪里？",
      h_v: "P′ = (x + a | y + b)", h_s: "x 轴：(x | −y) · y 轴：(−x | y) · y = x：(y | x) · x = c：(2c − x | y)", h_p: "关于 Z 中心对称：P′ = 2Z − P（关于原点：(−x | −y)）。", h_d: "绕 O：90° → (−y | x)，180° → (−x | −y)，270° → (y | −x)。绕 Z：先平移到 O。", h_st: "P′ = Z + k · (P − Z)；以原点为中心：(k·x | k·y)。", h_r: "反求：向量 = 像 − 原像；原像 = 像 − 向量 或 像 ÷ k。" },
    fr: { st: ["Translations et symétries axiales", "Rotations et homothéties en O", "Centre quelconque et à l’envers"], a: ["Translation", "Symétrie axiale", "Symétrie centrale", "Rotation", "Homothétie", "À l’envers"],
      tipp: "Écris le point ainsi : (3 | −2)", q_v: "Translate {p} selon le vecteur {v}. Où est l’image P′ ?", q_sx: "Symétrique de {p} par rapport à l’axe des x.", q_sy: "Symétrique de {p} par rapport à l’axe des y.", q_sd: "Symétrique de {p} par rapport à la droite y = x.", q_sg: "Symétrique de {p} par rapport à la droite x = {c}.",
      q_pu: "Symétrique de {p} par rapport à l’origine O(0 | 0).", q_pz: "Symétrique de {p} par rapport au point Z{z}.", q_d: "Fais tourner {p} de {w}° dans le sens inverse des aiguilles d’une montre autour de l’origine.", q_dz: "Fais tourner {p} de {w}° dans le sens inverse des aiguilles d’une montre autour de Z{z}.", q_s: "Image de {p} par l’homothétie de centre O et de rapport k = {k}.", q_sz: "Image de {p} par l’homothétie de centre Z{z} et de rapport k = {k}.",
      q_vek: "Une translation envoie {p} sur {q}. Quel est le vecteur ? (sous la forme (x | y))", q_ur: "Une translation de vecteur {v} donne l’image {q}. Où était P ?", q_urs: "Une homothétie de centre O et de rapport k = {k} donne {q}. Où était P ?",
      h_v: "P′ = (x + a | y + b)", h_s: "Axe des x : (x | −y) · axe des y : (−x | y) · y = x : (y | x) · x = c : (2c − x | y)", h_p: "Symétrie de centre Z : P′ = 2Z − P (centre O : (−x | −y)).", h_d: "Autour de O : 90° → (−y | x), 180° → (−x | −y), 270° → (y | −x). Autour de Z : se ramener d’abord à O.", h_st: "P′ = Z + k · (P − Z) ; centre O : (k·x | k·y).", h_r: "À l’envers : vecteur = image − antécédent ; antécédent = image − vecteur ou image : k." },
    ru: { st: ["Параллельный перенос и осевая симметрия", "Поворот и гомотетия относительно O", "Любой центр и обратные задачи"], a: ["Перенос", "Осевая симметрия", "Центральная симметрия", "Поворот", "Гомотетия", "Обратная задача"],
      tipp: "Запиши точку так: (3 | −2)", q_v: "Перенеси {p} на вектор {v}. Где образ P′?", q_sx: "Отрази {p} относительно оси x.", q_sy: "Отрази {p} относительно оси y.", q_sd: "Отрази {p} относительно прямой y = x.", q_sg: "Отрази {p} относительно прямой x = {c}.",
      q_pu: "Отрази {p} относительно начала координат O(0 | 0).", q_pz: "Отрази {p} относительно точки Z{z}.", q_d: "Поверни {p} на {w}° против часовой стрелки вокруг начала координат.", q_dz: "Поверни {p} на {w}° против часовой стрелки вокруг Z{z}.", q_s: "Гомотетия с центром O и k = {k}: найди образ {p}.", q_sz: "Гомотетия с центром Z{z} и k = {k}: найди образ {p}.",
      q_vek: "Перенос переводит {p} в {q}. Каков вектор переноса? (в виде (x | y))", q_ur: "Перенос на {v} даёт образ {q}. Где была точка P?", q_urs: "Гомотетия с центром O и k = {k} даёт {q}. Где была P?",
      h_v: "P′ = (x + a | y + b)", h_s: "Ось x: (x | −y) · ось y: (−x | y) · y = x: (y | x) · x = c: (2c − x | y)", h_p: "Центральная симметрия относительно Z: P′ = 2Z − P (относительно O: (−x | −y)).", h_d: "Вокруг O: 90° → (−y | x), 180° → (−x | −y), 270° → (y | −x). Вокруг Z: сначала перенести в O.", h_st: "P′ = Z + k · (P − Z); с центром O: (k·x | k·y).", h_r: "Обратно: вектор = образ − прообраз; прообраз = образ − вектор или образ : k." },
    ar: { st: ["الإزاحة والتماثل حول المحورين", "الدوران والتحاكي حول الأصل", "أي مركز وعكسيًا"], a: ["الإزاحة", "التماثل المحوري", "التماثل المركزي", "الدوران", "التحاكي", "عكسيًا"],
      tipp: "اكتب النقطة هكذا: (3 | −2)", q_v: "أزح {p} بالمتجه {v}. أين الصورة P′؟", q_sx: "انعكاس {p} حول محور x.", q_sy: "انعكاس {p} حول محور y.", q_sd: "انعكاس {p} حول المستقيم y = x.", q_sg: "انعكاس {p} حول المستقيم x = {c}.",
      q_pu: "انعكاس {p} حول الأصل O(0 | 0).", q_pz: "انعكاس {p} حول النقطة Z{z}.", q_d: "أدِر {p} بزاوية {w}° عكس عقارب الساعة حول الأصل.", q_dz: "أدِر {p} بزاوية {w}° عكس عقارب الساعة حول Z{z}.", q_s: "حاكِ {p} من الأصل بمعامل k = {k}.", q_sz: "حاكِ {p} من المركز Z{z} بمعامل k = {k}.",
      q_vek: "إزاحة تنقل {p} إلى {q}. ما متجه الإزاحة؟ (على شكل (x | y))", q_ur: "إزاحة بالمتجه {v} تعطي الصورة {q}. أين كانت P؟", q_urs: "تحاكٍ مركزه الأصل وk = {k} يعطي {q}. أين كانت P؟",
      h_v: "P′ = (x + a | y + b)", h_s: "محور x: (x | −y) · محور y: (−x | y) · y = x: (y | x) · x = c: (2c − x | y)", h_p: "التماثل حول Z: P′ = 2Z − P (حول الأصل: (−x | −y)).", h_d: "حول O: 90° → (−y | x)، 180° → (−x | −y)، 270° → (y | −x). حول Z: انقل أولًا إلى O.", h_st: "P′ = Z + k · (P − Z)؛ من الأصل: (k·x | k·y).", h_r: "عكسيًا: المتجه = الصورة − الأصل؛ الأصل = الصورة − المتجه أو الصورة : k." },
    ja: { st: ["平行移動と軸対称", "原点中心の回転と拡大", "任意の中心と逆算"], a: ["平行移動", "線対称", "点対称", "回転", "拡大・縮小", "逆算"],
      tipp: "点はこう書こう：(3 | −2)", q_v: "{p} をベクトル {v} だけ平行移動する。像 P′ は？", q_sx: "{p} を x 軸について対称移動しよう。", q_sy: "{p} を y 軸について対称移動しよう。", q_sd: "{p} を直線 y = x について対称移動しよう。", q_sg: "{p} を直線 x = {c} について対称移動しよう。",
      q_pu: "{p} を原点 O(0 | 0) について点対称移動しよう。", q_pz: "{p} を点 Z{z} について点対称移動しよう。", q_d: "{p} を原点のまわりに反時計回りに {w}° 回転しよう。", q_dz: "{p} を Z{z} のまわりに反時計回りに {w}° 回転しよう。", q_s: "原点を中心に {p} を k = {k} 倍しよう。", q_sz: "Z{z} を中心に {p} を k = {k} 倍しよう。",
      q_vek: "平行移動で {p} が {q} にうつる。移動のベクトルは？（(x | y) の形で）", q_ur: "{v} の平行移動で像は {q}。もとの点 P は？", q_urs: "原点中心 k = {k} の拡大で像は {q}。もとの点 P は？",
      h_v: "P′ = (x + a | y + b)", h_s: "x 軸：(x | −y) · y 軸：(−x | y) · y = x：(y | x) · x = c：(2c − x | y)", h_p: "Z について点対称：P′ = 2Z − P（原点：(−x | −y)）。", h_d: "O のまわり：90° → (−y | x)、180° → (−x | −y)、270° → (y | −x)。Z のまわり：まず O にうつす。", h_st: "P′ = Z + k · (P − Z)、原点中心：(k·x | k·y)。", h_r: "逆算：ベクトル = 像 − もと、もと = 像 − ベクトル または 像 ÷ k。" },
    pt: { st: ["Translações e reflexões nos eixos", "Rotações e homotetias na origem", "Qualquer centro e ao contrário"], a: ["Translação", "Reflexão em reta", "Reflexão em ponto", "Rotação", "Homotetia", "Ao contrário"],
      tipp: "Escreva o ponto assim: (3 | −2)", q_v: "Translade {p} pelo vetor {v}. Onde fica a imagem P′?", q_sx: "Reflita {p} no eixo x.", q_sy: "Reflita {p} no eixo y.", q_sd: "Reflita {p} na reta y = x.", q_sg: "Reflita {p} na reta x = {c}.",
      q_pu: "Reflita {p} na origem O(0 | 0).", q_pz: "Reflita {p} no ponto Z{z}.", q_d: "Gire {p} {w}° no sentido anti-horário em torno da origem.", q_dz: "Gire {p} {w}° no sentido anti-horário em torno de Z{z}.", q_s: "Aplique a {p} uma homotetia de centro na origem e razão k = {k}.", q_sz: "Aplique a {p} uma homotetia de centro Z{z} e razão k = {k}.",
      q_vek: "Uma translação leva {p} em {q}. Qual é o vetor? (como (x | y))", q_ur: "Uma translação pelo vetor {v} dá a imagem {q}. Onde estava P?", q_urs: "Uma homotetia de centro na origem e k = {k} dá {q}. Onde estava P?",
      h_v: "P′ = (x + a | y + b)", h_s: "Eixo x: (x | −y) · eixo y: (−x | y) · y = x: (y | x) · x = c: (2c − x | y)", h_p: "Reflexão no ponto Z: P′ = 2Z − P (na origem: (−x | −y)).", h_d: "Em torno de O: 90° → (−y | x), 180° → (−x | −y), 270° → (y | −x). Em torno de Z: primeiro leve a O.", h_st: "P′ = Z + k · (P − Z); na origem: (k·x | k·y).", h_r: "Ao contrário: vetor = imagem − original; original = imagem − vetor ou imagem : k." },
    it: { st: ["Traslazioni e simmetrie assiali", "Rotazioni e omotetie nell’origine", "Centro qualsiasi e al contrario"], a: ["Traslazione", "Simmetria assiale", "Simmetria centrale", "Rotazione", "Omotetia", "Al contrario"],
      tipp: "Scrivi il punto così: (3 | −2)", q_v: "Trasla {p} del vettore {v}. Dove si trova l’immagine P′?", q_sx: "Simmetrico di {p} rispetto all’asse x.", q_sy: "Simmetrico di {p} rispetto all’asse y.", q_sd: "Simmetrico di {p} rispetto alla retta y = x.", q_sg: "Simmetrico di {p} rispetto alla retta x = {c}.",
      q_pu: "Simmetrico di {p} rispetto all’origine O(0 | 0).", q_pz: "Simmetrico di {p} rispetto al punto Z{z}.", q_d: "Ruota {p} di {w}° in senso antiorario intorno all’origine.", q_dz: "Ruota {p} di {w}° in senso antiorario intorno a Z{z}.", q_s: "Omotetia di centro O e k = {k}: trova l’immagine di {p}.", q_sz: "Omotetia di centro Z{z} e k = {k}: trova l’immagine di {p}.",
      q_vek: "Una traslazione porta {p} in {q}. Qual è il vettore? (come (x | y))", q_ur: "Una traslazione del vettore {v} dà l’immagine {q}. Dove si trovava P?", q_urs: "Un’omotetia di centro O e k = {k} dà {q}. Dove si trovava P?",
      h_v: "P′ = (x + a | y + b)", h_s: "Asse x: (x | −y) · asse y: (−x | y) · y = x: (y | x) · x = c: (2c − x | y)", h_p: "Simmetria di centro Z: P′ = 2Z − P (origine: (−x | −y)).", h_d: "Intorno a O: 90° → (−y | x), 180° → (−x | −y), 270° → (y | −x). Intorno a Z: prima porta in O.", h_st: "P′ = Z + k · (P − Z); centro O: (k·x | k·y).", h_r: "Al contrario: vettore = immagine − originale; originale = immagine − vettore o immagine : k." }
  };
  var K = window.MS_KARTE, T = function(k, v, l){ return K.txt(P, k, v, l); }, E = K.esc;
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function wahl(L){ return L[Math.floor(Math.random() * L.length)]; }
  function z(x, l){ return K.zahl(Math.round(x * 1000) / 1000, l); }
  function pt(p, l, n){ return '<bdi dir="ltr">' + (n || "") + "(" + z(p[0], l) + " | " + z(p[1], l) + ")</bdi>"; }
  function vk(v, l){ return '<bdi dir="ltr">(' + z(v[0], l) + " | " + z(v[1], l) + ")</bdi>"; }
  function rp(){ var p; do { p = [rnd(-6, 6), rnd(-6, 6)]; } while(!p[0] || !p[1]); return p; }
  function zent(p){ var Z0; do { Z0 = [rnd(-3, 3), rnd(-3, 3)]; } while(Z0[0] === p[0] && Z0[1] === p[1]); return Z0; }
  function dreh(p, w){ return w === 90 ? [-p[1], p[0]] : w === 180 ? [-p[0], -p[1]] : [p[1], -p[0]]; }
  function gen(st, art){
    var A = { ein: "text" }, p = rp(), Zp;
    A.p = p;
    switch(art){
      case "v": A.v = [rnd(-6, 6) || 2, rnd(-6, 6) || -3]; if(st > 1) A.v = A.v.map(function(x){ return x + (st === 3 ? rnd(-1, 1) * 0.5 : 0); }); A.lsg = [p[0] + A.v[0], p[1] + A.v[1]]; return A;
      case "s": { var t = st === 1 ? wahl(["sx", "sy"]) : st === 2 ? wahl(["sx", "sy", "sd"]) : wahl(["sd", "sg"]); A.t = t; if(t === "sg") A.c = rnd(-3, 4) || 2; A.lsg = t === "sx" ? [p[0], -p[1]] : t === "sy" ? [-p[0], p[1]] : t === "sd" ? [p[1], p[0]] : [2 * A.c - p[0], p[1]]; return A; }
      case "pu": if(st < 3){ A.t = "pu"; A.lsg = [-p[0], -p[1]]; return A; } A.t = "pz"; A.Z = zent(p); A.lsg = [2 * A.Z[0] - p[0], 2 * A.Z[1] - p[1]]; return A;
      case "d": A.w = st === 1 ? 180 : wahl([90, 180, 270]); if(st < 3){ A.t = "d"; A.lsg = dreh(p, A.w); return A; } A.t = "dz"; A.Z = zent(p); var q = dreh([p[0] - A.Z[0], p[1] - A.Z[1]], A.w); A.lsg = [q[0] + A.Z[0], q[1] + A.Z[1]]; return A;
      case "st": A.k = st === 1 ? wahl([2, 3]) : wahl([2, 3, 0.5, -1, -2, 1.5]); if(st < 3){ A.t = "s"; A.lsg = [A.k * p[0], A.k * p[1]]; return A; } A.t = "sz"; A.Z = zent(p); A.lsg = [A.Z[0] + A.k * (p[0] - A.Z[0]), A.Z[1] + A.k * (p[1] - A.Z[1])]; return A;
      default: if(st === 1){ A.t = "vek"; A.q = [p[0] + rnd(-5, 5), p[1] + rnd(-5, 5)]; A.lsg = [A.q[0] - p[0], A.q[1] - p[1]]; return A; }
        if(st === 2){ A.t = "ur"; A.v = [rnd(-6, 6), rnd(-6, 6)]; A.q = [p[0] + A.v[0], p[1] + A.v[1]]; A.lsg = p.slice(); return A; }
        A.t = "urs"; A.k = wahl([2, 3, -2, 0.5]); A.q = [A.k * p[0], A.k * p[1]]; A.lsg = p.slice(); return A;
    }
  }
  function liesP(s){ s = String(s).trim().replace(/[−–]/g, "-").replace(/^[A-Za-z]′?\s*/, "").replace(/^\(|\)$/g, "").trim(); var T0; if(/[|;]/.test(s)) T0 = s.split(/[|;]/); else if(/\s/.test(s.replace(/,\s+/g, ";"))) T0 = s.replace(/,\s+/g, " ").split(/\s+/); else T0 = s.split(","); T0 = T0.map(function(x){ return x.trim(); }).filter(Boolean); if(T0.length !== 2) return null; var v = T0.map(function(x){ return MS_KARTE.lies(x); }); return v.every(isFinite) ? v : null; }
  function pruefe(A, ans){ var s = String(ans == null ? "" : ans).trim(); if(!s) return { ok: false, ungueltig: "leer" }; var v = liesP(s); if(!v) return { ok: false, fast: MS_KARTE.alle(P, "tipp") }; return { ok: Math.abs(v[0] - A.lsg[0]) < 1e-6 && Math.abs(v[1] - A.lsg[1]) < 1e-6 }; }
  function frage(A, l){
    var q = function(k, v){ var s = E(T(k, null, l)); for(var x in v) s = s.split("{" + x + "}").join(v[x]); return "<p>" + s + "</p>"; }, P0 = pt(A.p, l, "P"), tipp = '<p class="mk-tipp">' + E(T("tipp", null, l)) + "</p>";
    switch(A.art){
      case "v": return q("q_v", { p: P0, v: vk(A.v, l) }) + tipp;
      case "s": return q("q_" + A.t, { p: P0, c: A.c }) + tipp;
      case "pu": return q("q_" + A.t, { p: P0, z: A.Z ? pt(A.Z, l) : "" }) + tipp;
      case "d": return q("q_" + A.t, { p: P0, w: A.w, z: A.Z ? pt(A.Z, l) : "" }) + tipp;
      case "st": return q("q_" + A.t, { p: P0, k: z(A.k, l), z: A.Z ? pt(A.Z, l) : "" }) + tipp;
      default: return q("q_" + A.t, { p: P0, q: pt(A.q, l, "P′"), v: A.v ? vk(A.v, l) : "", k: z(A.k, l) }) + tipp;
    }
  }
  function weg(A, l){
    var Z = K.zeile, p = A.p, L = function(){ return "<b>" + pt(A.lsg, l, A.art === "r" && A.t !== "vek" ? "P" : A.t === "vek" ? "" : "P′") + "</b>"; }, k = function(x){ return x < 0 ? "(" + z(x, l) + ")" : z(x, l); };
    switch(A.t || A.art){
      case "v": return Z("P′ = (x + a | y + b)", "(" + z(p[0], l) + " + " + k(A.v[0]) + " | " + z(p[1], l) + " + " + k(A.v[1]) + ") = " + L());
      case "sx": return Z("(x | −y)", L()); case "sy": return Z("(−x | y)", L()); case "sd": return Z("(y | x)", L());
      case "sg": return Z("(2c − x | y)", "(2 · " + k(A.c) + " − " + k(p[0]) + " | " + z(p[1], l) + ") = " + L());
      case "pu": return Z("(−x | −y)", L());
      case "pz": return Z("2Z − P", "(2 · " + k(A.Z[0]) + " − " + k(p[0]) + " | 2 · " + k(A.Z[1]) + " − " + k(p[1]) + ") = " + L());
      case "d": return Z(A.w + "°: " + (A.w === 90 ? "(−y | x)" : A.w === 180 ? "(−x | −y)" : "(y | −x)"), L());
      case "dz": { var r0 = [p[0] - A.Z[0], p[1] - A.Z[1]], r1 = dreh(r0, A.w); return Z("P − Z", vk(r0, l)) + Z(A.w + "°", vk(r1, l)) + Z("+ Z", L()); }
      case "s": return Z("(k·x | k·y)", "(" + z(A.k, l) + " · " + k(p[0]) + " | " + z(A.k, l) + " · " + k(p[1]) + ") = " + L());
      case "sz": return Z("Z + k · (P − Z)", pt(A.Z, l) + " + " + z(A.k, l) + " · " + vk([p[0] - A.Z[0], p[1] - A.Z[1]], l) + " = " + L());
      case "vek": return Z("P′ − P", "(" + z(A.q[0], l) + " − " + k(p[0]) + " | " + z(A.q[1], l) + " − " + k(p[1]) + ") = <b>" + vk(A.lsg, l) + "</b>");
      case "ur": return Z("P′ − v", "(" + z(A.q[0], l) + " − " + k(A.v[0]) + " | " + z(A.q[1], l) + " − " + k(A.v[1]) + ") = <b>" + pt(A.lsg, l, "P") + "</b>");
      default: return Z("P′ : k", "(" + z(A.q[0], l) + " : " + k(A.k) + " | " + z(A.q[1], l) + " : " + k(A.k) + ") = <b>" + pt(A.lsg, l, "P") + "</b>");
    }
  }
  function hinweise(A, l){ return [T({ v: "h_v", s: "h_s", pu: "h_p", d: "h_d", st: "h_st", r: "h_r" }[A.art], null, l)]; }
  K.einfach({ id: "abK", typ: "math.abbildungen.mix", alt: ["math.abbildungen"], topics: ["abbildungen"], P: P, arten: ["v", "s", "pu", "d", "st", "r"], gen: gen, frage: frage, weg: weg, hinweise: hinweise, pruefe: pruefe,
    antwort: function(A){ return "(" + A.lsg.map(function(x){ return String(Math.round(x * 1000) / 1000).replace(".", ","); }).join(" | ") + ")"; },
    antwortText: function(A){ var l = K.sprache(); return "(" + z(A.lsg[0], l) + " | " + z(A.lsg[1], l) + ")"; } });
})();
