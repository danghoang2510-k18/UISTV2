/* Khuôn viên 3D (Three.js r128). Mỗi công trình ứng với một sản phẩm trong data/products.js.
   File này không phải component: nó tự vẽ lên thẻ canvas, còn React chỉ ra lệnh qua các hàm trả về:
   focus(id), home(), night(true/false), destroy().
   onPick(id) được gọi khi bấm vào công trình, onStep(1 hoặc -1) khi vuốt ngang lúc đang xem một sản phẩm. */
import * as THREE from 'three';

// Trả về null nếu máy không hỗ trợ 3D. pinOf: { ams: <button>, ... }
export function createCampus({ hero, host, pinOf, onPick, onStep }) {
  var api = { onPick: onPick, onStep: onStep };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dead = false;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    return null;
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);
  var cv = renderer.domElement;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(30, 1, 1, 400);
  var hemi = new THREE.HemisphereLight(0xffffff, 0xcfe6ff, 0.74);
  var sun = new THREE.DirectionalLight(0xffffff, 0.5);
  sun.position.set(18, 30, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0008;
  var sc = sun.shadow.camera;
  sc.left = sc.bottom = -21; sc.right = sc.top = 21; sc.far = 90;
  scene.add(hemi, sun);

  /* ---------- Đồ nghề dựng hình ---------- */
  var mats = {};
  function mat(c) { return mats[c] || (mats[c] = new THREE.MeshLambertMaterial({ color: c })); }
  var glass = new THREE.MeshLambertMaterial({ color: 0x9fdcf5 }); // cửa sổ, sáng đèn vào buổi tối
  var glow = new THREE.MeshBasicMaterial({ color: 0x2fd6f5 });
  function put(geo, m, x, y, z, parent) {
    var o = new THREE.Mesh(geo, typeof m === 'number' ? mat(m) : m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  }
  // y luôn là mặt đáy của khối
  function box(w, h, d, m, x, y, z, p) { return put(new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z, p); }
  function cyl(rt, rb, h, m, x, y, z, p, s) { return put(new THREE.CylinderGeometry(rt, rb, h, s || 20), m, x, y + h / 2, z, p); }
  function ball(r, m, x, y, z, p, d) { return put(new THREE.IcosahedronGeometry(r, d || 1), m, x, y, z, p); }
  function roof(w, h, d, m, x, y, z, p) {
    var s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0);
    var g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
    g.translate(0, 0, -d / 2);
    return put(g, m, x, y, z, p);
  }
  function paint(w, h, fn) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    fn(c.getContext('2d'));
    return new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide });
  }

  var W = 0xffffff, ROOF = 0x0b5cff, BLUE = 0x1a4fd0, INK = 0x0b1f4d, CYAN = 0x2fd6f5, LEAF = 0x25b4dc, SKY = 0x7cc8ff, WALL = 0xeaf5ff;
  var world = new THREE.Group();
  scene.add(world);
  var ticks = []; // các hàm chuyển động, nhận thời gian t (giây)

  /* ---------- Đảo ---------- */
  cyl(17, 17, 1, 0x9ccdf0, 0, -1, 0, world, 48);
  cyl(17, 12.5, 3, 0x3f8ff0, 0, -4, 0, world, 14);
  cyl(12.5, 5, 3.4, 0x1f5fd0, 0, -7.4, 0, world, 11);
  cyl(5.4, 5.4, 0.12, 0xffffff, 0, 0, 0, world, 40);

  /* ---------- Các công trình ---------- */
  var RING = ['ams', 'dms', 'cbvc', 'tmis', 'dti', 'edis', 'lms'];
  var builds = {};
  function place(id, i, top) {
    var g = new THREE.Group(), a = i < 0 ? 0 : (i / RING.length) * Math.PI * 2, r = i < 0 ? 0 : 11.2;
    g.position.set(Math.sin(a) * r, 0, Math.cos(a) * r);
    g.rotation.y = a;
    g.userData = { id: id, a: a, top: top, lift: 0, i: i };
    world.add(g);
    builds[id] = g;
    return g;
  }

  var make = {
    ams: function (g) { // cổng trường, học sinh đi vào
      [-2.5, 2.5].forEach(function (x) {
        box(1, 4, 1, WALL, x, 0, 0, g);
        box(1.4, 0.35, 1.4, ROOF, x, 4, 0, g);
      });
      box(6.6, 1.1, 0.7, BLUE, 0, 4.3, 0, g);
      roof(7.4, 1.1, 1.6, ROOF, 0, 5.4, 0, g);
      var sign = paint(512, 84, function (c) {
        c.fillStyle = '#1a4fd0'; c.fillRect(0, 0, 512, 84);
        c.fillStyle = '#fff'; c.font = '700 46px Lexend, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('TUYỂN SINH', 256, 46);
      });
      put(new THREE.PlaneGeometry(5.8, 0.95), sign, 0, 4.85, 0.37, g);
      box(3.4, 0.1, 9, 0xffffff, 0, 0, -1, g);
      [-4.4, 4.4].forEach(function (x) { box(2.6, 1.2, 0.35, WALL, x, 0, 0, g); box(2.7, 0.2, 0.5, ROOF, x, 1.2, 0, g); });
      var tops = [ROOF, CYAN, INK, SKY, 0xffffff, LEAF];
      for (var k = 0; k < 6; k++) (function (k) {
        var kid = new THREE.Group();
        cyl(0.2, 0.3, 0.75, tops[k], 0, 0.1, 0, kid, 10);
        ball(0.24, 0xf6c29b, 0, 1.08, 0, kid);
        ball(0.25, 0x2a1c14, 0, 1.15, 0.05, kid).scale.y = 0.75;
        box(0.36, 0.42, 0.2, INK, 0, 0.35, 0.3, kid);
        g.add(kid);
        ticks.push(function (t) {
          var u = (t * 0.09 + k / 6) % 1;
          kid.position.set(k % 2 ? 0.65 : -0.65, 0.1 + Math.abs(Math.sin(t * 7 + k)) * 0.14, 3.6 - u * 8.6);
          kid.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12) + 0.001);
        });
      })(k);
    },
    dms: function (g) { // nhà văn bằng, con dấu quay trên mái
      box(6, 0.4, 4.4, W, 0, 0, 0, g);
      box(5, 3, 3.2, W, 0, 0.4, -0.3, g);
      [-2.2, -0.75, 0.75, 2.2].forEach(function (x) { cyl(0.2, 0.24, 3, 0xffffff, x, 0.4, 1.7, g, 12); });
      roof(6.4, 1.7, 4.6, ROOF, 0, 3.4, 0, g);
      var qr = paint(210, 210, function (c) {
        c.fillStyle = '#fff'; c.fillRect(0, 0, 210, 210); c.fillStyle = '#0b1f4d';
        for (var y = 0; y < 13; y++) for (var x = 0; x < 13; x++) if ((x * 7 + y * 11 + x * y) % 5 < 2) c.fillRect(8 + x * 15, 8 + y * 15, 15, 15);
        [[8, 8], [143, 8], [8, 143]].forEach(function (p) { c.fillStyle = '#0b1f4d'; c.fillRect(p[0], p[1], 60, 60); c.fillStyle = '#fff'; c.fillRect(p[0] + 10, p[1] + 10, 40, 40); c.fillStyle = '#0b1f4d'; c.fillRect(p[0] + 20, p[1] + 20, 20, 20); });
      });
      put(new THREE.PlaneGeometry(1.9, 1.9), qr, 0, 1.8, 1.32, g);
      var seal = new THREE.Group();
      var disc = cyl(1.05, 1.05, 0.28, ROOF, 0, -0.14, 0, seal, 12); disc.rotation.x = Math.PI / 2; disc.position.y = 0;
      var inner = cyl(0.72, 0.72, 0.34, CYAN, 0, 0, 0, seal, 24); inner.rotation.x = Math.PI / 2; inner.position.y = 0;
      [-0.4, 0.4].forEach(function (x) { box(0.42, 1.3, 0.1, BLUE, x, -2, 0, seal).rotation.z = x * 0.6; });
      seal.position.set(0, 6.9, 0);
      g.add(seal);
      ticks.push(function (t) { seal.rotation.y = t * 0.9; seal.position.y = 6.9 + Math.sin(t * 1.4) * 0.15; });
    },
    cbvc: function (g) { // nhà hồ sơ là một tủ ngăn kéo khổng lồ
      box(4.8, 6, 3.4, BLUE, 0, 0, 0, g);
      box(5.2, 0.4, 3.8, INK, 0, 6, 0, g);
      for (var r = 0; r < 4; r++) for (var c = 0; c < 2; c++) (function (r, c) {
        var d = new THREE.Group();
        box(2, 1.15, 2.6, c + r & 1 ? W : 0xcfe0ff, 0, 0, -1.2, d);
        box(0.8, 0.16, 0.2, INK, 0, 0.5, 0.18, d);
        box(1.6, 0.35, 1.8, CYAN, 0, 1, -1.1, d);
        d.position.set(c ? 1.12 : -1.12, 0.35 + r * 1.4, 1.68);
        g.add(d);
        ticks.push(function (t) { d.position.z = 1.68 + Math.max(0, Math.sin(t * 0.8 + r * 1.9 + c * 3.1) - 0.45) * 2; });
      })(r, c);
    },
    tmis: function (g) { // dãy lớp học tường sáng mái xanh, cột cờ
      box(8.4, 2, 2.8, WALL, 0, 0.3, -0.6, g);
      box(8.4, 2, 2.8, WALL, 0, 2.5, -0.6, g);
      box(9, 0.3, 4.2, W, 0, 0, 0, g); box(9, 0.2, 4.2, W, 0, 2.3, 0, g);
      roof(5, 1.7, 9.2, ROOF, 0, 4.5, -0.2, g).rotation.y = Math.PI / 2;
      for (var f = 0; f < 2; f++) for (var i = 0; i < 5; i++) {
        var x = -3.3 + i * 1.65, y = 0.65 + f * 2.2;
        if (i === 2 && !f) { box(1.1, 1.6, 0.12, LEAF, x, 0.3, 0.84, g); continue; }
        box(0.7, 1, 0.1, glass, x, y, 0.84, g);
        box(0.26, 1.06, 0.12, LEAF, x - 0.5, y, 0.86, g); box(0.26, 1.06, 0.12, LEAF, x + 0.5, y, 0.86, g);
      }
      [-4.2, -1.4, 1.4, 4.2].forEach(function (x) { box(0.22, 4.3, 0.22, W, x, 0.3, 1.9, g); });
      cyl(0.07, 0.09, 8, 0xffffff, 0, 0, 4, g, 8);
      var fg = new THREE.PlaneGeometry(2.4, 1.6, 12, 4); fg.translate(1.2, 0, 0);
      var flag = put(fg, paint(240, 160, function (c) {
        c.fillStyle = '#da251d'; c.fillRect(0, 0, 240, 160); c.fillStyle = '#ffff00'; c.beginPath();
        for (var k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, q = k & 1 ? 18.3 : 48; c.lineTo(120 + Math.cos(a) * q, 80 + Math.sin(a) * q); }
        c.fill();
      }), 0, 7.1, 4, g);
      ticks.push(function (t) {
        var p = fg.attributes.position;
        for (var k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getX(k) * 2.6 - t * 5) * 0.13 * p.getX(k));
        p.needsUpdate = true;
      });
    },
    dti: function (g) { // đài quan sát với biểu đồ cột và vòng chỉ số
      cyl(3.4, 3.7, 0.6, INK, 0, 0, 0, g, 28);
      [[-2, 2.2, BLUE], [-1, 3.6, 0x2fd6f5], [0, 2.9, SKY], [1, 4.8, 0x0b5cff], [2, 5.8, 0xffffff]].forEach(function (b, k) {
        var m = box(0.72, 1, 0.9, b[2], b[0], 0, 0.5, g);
        ticks.push(function (t) { var h = b[1] * (0.86 + 0.14 * Math.sin(t * 1.3 + k)); m.scale.y = h; m.position.y = 0.6 + h / 2; });
      });
      var ring = put(new THREE.TorusGeometry(2.7, 0.24, 10, 48), 0xffffff, 0, 4.4, -1.2, g);
      var arc = put(new THREE.TorusGeometry(2.7, 0.32, 10, 48, Math.PI * 1.5), glow, 0, 4.4, -1.2, g);
      ring.castShadow = false;
      ticks.push(function (t) { arc.rotation.z = -t * 0.6; });
      box(0.5, 2, 0.5, INK, 0, 0.4, -1.2, g);
    },
    edis: function (g) { // máy quét, giấy bay ra thành tài liệu số
      box(6, 1.8, 3.6, W, 0, 0, 0, g);
      box(5.4, 1, 2.6, 0xdfe7f5, 0, 1.8, -0.3, g);
      box(4.4, 0.24, 0.3, INK, 0, 1.3, 1.75, g);
      var beam = box(0.3, 0.12, 2.4, glow, 0, 2.82, -0.3, g);
      ticks.push(function (t) { beam.position.x = Math.sin(t * 1.7) * 2.4; });
      for (var k = 0; k < 5; k++) (function (k) {
        var s = new THREE.Group();
        var a = box(1.5, 0.05, 1.9, 0xffffff, 0, 0, 0, s);
        box(1, 0.07, 0.12, BLUE, 0, 0, -0.5, s); box(1, 0.07, 0.12, 0x9fb4e0, 0, 0, -0.1, s); box(0.7, 0.07, 0.12, 0x9fb4e0, -0.15, 0, 0.3, s);
        a.castShadow = false;
        g.add(s);
        ticks.push(function (t) {
          var u = (t * 0.13 + k / 5) % 1;
          s.position.set(Math.sin(u * 7 + k) * 1.1, 3 + u * 5.4, -0.4 + Math.cos(u * 5) * 0.8);
          s.rotation.set(0.5 + u, u * 5, 0.2);
          s.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) + 0.001);
        });
      })(k);
    },
    lms: function (g) { // chồng sách, trên cùng là sách mở và mũ tốt nghiệp
      [[5.4, 3.8, ROOF, 0.1], [5, 3.6, BLUE, -0.16], [4.6, 3.4, LEAF, 0.2]].forEach(function (b, k) {
        var v = new THREE.Group();
        box(b[0], 0.16, b[1], b[2], 0, 0, 0, v); box(b[0], 0.16, b[1], b[2], 0, 1, 0, v);
        box(0.2, 1.16, b[1], b[2], -b[0] / 2, 0, 0, v);
        box(b[0] - 0.35, 0.86, b[1] - 0.35, W, 0.05, 0.15, 0, v);
        v.position.y = k * 1.17; v.rotation.y = b[3];
        g.add(v);
      });
      [-1, 1].forEach(function (s) {
        box(2.1, 0.18, 2.8, INK, s * 1.02, 3.75, 0, g).rotation.z = s * 0.2;
        box(1.95, 0.22, 2.6, 0xffffff, s * 1, 3.9, 0, g).rotation.z = s * 0.2;
      });
      var cap = new THREE.Group();
      cyl(0.62, 0.68, 0.55, INK, 0, 0, 0, cap, 16); box(2, 0.14, 2, INK, 0, 0.55, 0, cap);
      box(0.08, 0.9, 0.08, CYAN, 0.9, -0.2, 0.9, cap); ball(0.16, CYAN, 0.9, -0.25, 0.9, cap);
      g.add(cap);
      ticks.push(function (t) { cap.position.y = 5.7 + Math.sin(t * 1.6) * 0.22; cap.rotation.y = t * 0.5; });
    },
    ems: function (g) { // trạm kết nối ở giữa, mang logo STTech
      cyl(2.5, 2.9, 0.7, INK, 0, 0, 0, g, 24);
      cyl(1.5, 1.8, 1, BLUE, 0, 0.7, 0, g, 24);
      cyl(0.18, 0.18, 1.6, 0xffffff, 0, 1.7, 0, g, 10);
      var rings = [2.6, 3.1].map(function (r, k) {
        var o = put(new THREE.TorusGeometry(r, 0.07, 8, 60), k ? mat(0xffffff) : glow, 0, 5.4, 0, g);
        o.castShadow = false; return o;
      });
      var im = new Image();
      im.onload = function () { var tx = new THREE.Texture(im); tx.needsUpdate = true; logo.material.map = tx; logo.material.opacity = 1; logo.material.needsUpdate = true; wake(); };
      var logo = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, opacity: 0 }));
      logo.scale.set(3.1, 3.76, 1); logo.position.y = 5.4;
      g.add(logo);
      im.src = 'images/logo-sttech.png';
      ticks.push(function (t) {
        rings[0].rotation.set(1.2, t * 0.7, 0); rings[1].rotation.set(1.9, -t * 0.5, 0.4);
        logo.position.y = 5.4 + Math.sin(t * 1.2) * 0.16;
      });
    }
  };
  var TOPS = { ams: 7.4, dms: 9, cbvc: 7.4, tmis: 9, dti: 8.2, edis: 6, lms: 7.8, ems: 8.4 };
  RING.forEach(function (id, i) { make[id](place(id, i, TOPS[id])); });
  make.ems(place('ems', -1, TOPS.ems));

  // Đường nối và gói dữ liệu chạy từ trạm kết nối tới các công trình
  RING.forEach(function (id, i) {
    var a = i / RING.length * Math.PI * 2;
    var road = box(0.9, 0.08, 6, 0xffffff, Math.sin(a) * 6, 0, Math.cos(a) * 6, world);
    road.rotation.y = a;
    var dot = ball(0.24, glow, 0, 0, 0, world); dot.castShadow = false;
    ticks.push(function (t) {
      var u = (t * 0.32 + i * 0.37) % 2, k = u < 1 ? u : 2 - u, r = 3 + k * 6;
      dot.position.set(Math.sin(a) * r, 0.5 + Math.sin(k * Math.PI) * 0.8, Math.cos(a) * r);
    });
  });

  // Cây hai sắc xanh xen giữa
  function tree(x, z, red, s) {
    var g = new THREE.Group();
    cyl(0.16, 0.26, 1.6, 0x4a6fae, 0, 0, 0, g, 7);
    if (red) {
      ball(1.2, LEAF, 0, 2.1, 0, g).scale.y = 0.5;
      ball(1.45, ROOF, 0.1, 2.6, 0, g).scale.y = 0.55; ball(0.9, 0x4f93ff, -0.7, 2.9, 0.4, g).scale.y = 0.6;
    } else { ball(1.05, LEAF, 0, 2.3, 0, g); ball(0.75, 0x6fdcf5, 0.5, 2.9, 0.2, g); }
    g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = x * 3;
    world.add(g);
  }
  for (var n = 0; n < 7; n++) {
    var ta = (n + 0.5) / 7 * Math.PI * 2;
    tree(Math.sin(ta) * 14.6, Math.cos(ta) * 14.6, n % 2 === 0, 1.15);
    tree(Math.sin(ta + 0.13) * 12.4, Math.cos(ta + 0.13) * 12.4, n % 2 === 1, 0.85);
    if (n % 2) tree(Math.sin(ta) * 6.8, Math.cos(ta) * 6.8, false, 0.7);
  }

  // Mây
  var cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  for (var q = 0; q < 6; q++) (function (q) {
    var g = new THREE.Group();
    [[0, 0, 1.3], [1.4, -0.2, 1], [-1.4, -0.25, 0.95], [0.6, 0.6, 0.9]].forEach(function (c) {
      var b = ball(c[2], cloudMat, c[0], c[1], 0, g, 2); b.castShadow = b.receiveShadow = false;
    });
    scene.add(g);
    var r = 19 + q % 3 * 2, y = q % 2 ? -5 : 11 + q % 3;
    ticks.push(function (t) { var a = q * 1.05 + t * 0.025; g.position.set(Math.sin(a) * r, y + Math.sin(t * 0.5 + q) * 0.3, Math.cos(a) * r); g.rotation.y = a; });
  })(q);

  // Máy bay giấy lượn quanh trường
  for (var v = 0; v < 3; v++) (function (v) {
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 1.3, -0.8, 0.15, -0.9, 0, 0, -0.9, 0, 0, 1.3, 0, 0, -0.9, 0.8, 0.15, -0.9, 0, 0, 1.3, 0, 0, -0.9, 0, -0.45, -0.9], 3));
    geo.computeVertexNormals();
    var m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: [0xffffff, 0x2fd6f5, 0xffffff][v], side: THREE.DoubleSide }));
    m.castShadow = true;
    scene.add(m);
    function at(a) { return new THREE.Vector3(Math.sin(a) * (13 + v * 2.2), 9.6 + v * 1.3 + Math.sin(a * 3 + v) * 1.2, Math.cos(a) * (13 + v * 2.2)); }
    ticks.push(function (t) { var a = t * (0.22 + v * 0.05) + v * 2.2; m.position.copy(at(a)); m.lookAt(at(a + 0.08)); m.rotateZ(-0.4); });
  })(v);

  /* ---------- Máy quay ---------- */
  var view = { th: 0.5, el: 0.52, dist: 60, tx: 0, tz: 0 }, goal = { th: 0.5, el: 0.52, zoom: 1, tx: 0, tz: 0 };
  var base = 60, wide = true, size = { w: 1, h: 1 }, picked = null, hover = null, spin = !calm;
  function resize() {
    var w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    size.w = w; size.h = h; wide = innerWidth > 860;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    camera.aspect = w / h;
    var part = wide ? 0.62 : 0.98;
    base = Math.max(18 / (Math.tan(Math.PI / 12) * camera.aspect * part), 58);
    if (wide) camera.setViewOffset(w, h, -w * 0.18, -h * 0.03, w, h); else camera.setViewOffset(w, h, 0, 0, w, h);
    camera.updateProjectionMatrix();
    wake();
  }
  var sizeWatch = new ResizeObserver(resize);
  sizeWatch.observe(host);

  function near(from, to) { return from + Math.atan2(Math.sin(to - from), Math.cos(to - from)); } // quay theo đường ngắn nhất
  api.focus = function (id) {
    var g = builds[id]; if (!g) return;
    picked = id; spin = false;
    goal.th = near(view.th, g.userData.i < 0 ? view.th : g.userData.a + 0.42);
    goal.el = 0.36; goal.zoom = 0.52;
    goal.tx = g.position.x * 0.86; goal.tz = g.position.z * 0.86;
    mark(); wake();
  };
  api.home = function () {
    picked = null; spin = !calm;
    goal.el = 0.52; goal.zoom = 1; goal.tx = goal.tz = 0; mark(); wake();
  };
  var night = 0, nightGoal = 0;
  api.night = function (on) { nightGoal = on ? 1 : 0; wake(); };
  function mark() { for (var k in pinOf) pinOf[k].classList.toggle('on', k === picked); }

  /* ---------- Chuột và cảm ứng ---------- */
  var ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), drag = null;
  function hit(e) {
    var r = cv.getBoundingClientRect();
    mouse.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(mouse, camera);
    var list = ray.intersectObjects(world.children, true);
    for (var o = list.length ? list[0].object : null; o; o = o.parent) if (o.userData.id) return o.userData.id;
    return null;
  }
  cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, th: goal.th, el: goal.el, far: false }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', function (e) {
    if (drag) {
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) drag.far = true;
      goal.th = drag.th - dx * 0.007;
      if (e.pointerType === 'mouse') goal.el = Math.max(0.2, Math.min(1.1, drag.el + dy * 0.005));
    } else if (e.pointerType === 'mouse') { hover = hit(e); cv.classList.toggle('hot', !!hover); }
    wake();
  });
  cv.addEventListener('pointerup', function (e) {
    var d = drag; drag = null;
    if (!d) return;
    if (!d.far) { var id = hit(e); if (id && api.onPick) api.onPick(id); return; }
    if (!picked) return;
    var dx = e.clientX - d.x;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - d.y) && api.onStep) api.onStep(dx < 0 ? 1 : -1);
    else api.focus(picked); // kéo chưa đủ xa thì trả máy quay về chỗ cũ
  });
  cv.addEventListener('pointercancel', function () { drag = null; if (picked) api.focus(picked); });

  // Touchpad lướt ngang (hoặc Shift + con lăn). Lướt dọc vẫn cuộn trang như bình thường.
  var sum = 0, lock = false, lockAt = 0, lastAt = 0, lastAbs = 0;
  hero.addEventListener('wheel', onWheel, { passive: false });
  function onWheel(e) {
    var dx = e.deltaX || (e.shiftKey ? e.deltaY : 0), dy = e.shiftKey ? 0 : e.deltaY;
    if (Math.abs(dx) <= Math.abs(dy)) return;
    e.preventDefault();
    if (e.deltaMode) dx *= 30;
    if (!picked) { goal.th += dx * 0.002; wake(); return; } // đang ở toàn cảnh: xoay khuôn viên
    var now = performance.now(), abs = Math.abs(dx);
    // Touchpad còn gửi tín hiệu theo quán tính sau khi nhấc tay: mỗi lần lướt chỉ tính một bước
    if (now - lastAt > 160) { lock = false; sum = 0; }
    else if (lock && now - lockAt > 450 && abs > lastAbs * 1.6 + 8) { lock = false; sum = 0; }
    lastAt = now; lastAbs = abs;
    if (lock) return;
    sum += dx;
    if (Math.abs(sum) > 40) { lock = true; lockAt = now; if (api.onStep) api.onStep(sum > 0 ? 1 : -1); sum = 0; }
  }
  cv.addEventListener('pointerleave', function () { hover = null; });
  for (var key in pinOf) (function (k) {
    pinOf[k].onmouseenter = function () { hover = k; wake(); };
    pinOf[k].onmouseleave = function () { hover = null; wake(); };
  })(key);

  /* ---------- Vòng lặp vẽ ---------- */
  var seen = true, running = false, t0 = null, last = 0, time = calm ? 6 : 0, still = 0, tmp = new THREE.Vector3();
  var day = new THREE.Color(0xffffff), dusk = new THREE.Color(0x7f9cff), lamp = new THREE.Color(0xffc24a), black = new THREE.Color(0);
  var viewWatch = new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen) wake(); });
  viewWatch.observe(host);
  function wake() { still = 0; if (!running && seen) { running = true; last = 0; requestAnimationFrame(frame); } }
  function pop(x) { if (x <= 0) return 0.001; if (x >= 1) return 1; var c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }

  function frame(now) {
    if (dead || !seen || (calm && still++ > 90)) { running = false; return; }
    var dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
    if (!calm) time += dt;
    if (spin && !drag && !hover) goal.th += dt * 0.07;
    var k = calm ? 1 : 1 - Math.exp(-dt * 4.2);
    view.th += (goal.th - view.th) * k; view.el += (goal.el - view.el) * k;
    view.tx += (goal.tx - view.tx) * k; view.tz += (goal.tz - view.tz) * k;
    view.dist += (base * goal.zoom - view.dist) * k;
    var ty = 2.2 + (1 - goal.zoom) * 1.6, ce = Math.cos(view.el) * view.dist;
    camera.position.set(view.tx + Math.sin(view.th) * ce, ty + Math.sin(view.el) * view.dist, view.tz + Math.cos(view.th) * ce);
    camera.lookAt(view.tx, ty, view.tz);

    // nắng luôn chiếu từ phía người xem để mặt tiền công trình không bị tối
    sun.position.set(Math.sin(view.th + 0.7) * 23, 30, Math.cos(view.th + 0.7) * 23);

    ticks.forEach(function (f) { f(time); });
    for (var id in builds) {
      var g = builds[id], u = g.userData, on = id === hover || id === picked;
      u.lift += ((on ? 1 : 0) - u.lift) * k;
      var s = calm ? 1 : pop((time - 0.25 - (u.i + 1) * 0.13) / 0.7);
      g.scale.set(s * (1 + u.lift * 0.07), s * (1 + u.lift * 0.07), s * (1 + u.lift * 0.07));
      g.position.y = u.lift * 0.35;
    }
    night += (nightGoal - night) * k;
    hemi.intensity = 0.74 - night * 0.2; hemi.color.copy(day).lerp(dusk, night);
    sun.intensity = 0.5 - night * 0.16; glass.emissive.copy(black).lerp(lamp, night);
    cloudMat.color.copy(day).lerp(dusk, night * 0.8);

    renderer.render(scene, camera);
    pinsUpdate();
    requestAnimationFrame(frame);
  }
  function pinsUpdate() {
    for (var id in builds) {
      var g = builds[id], el = pinOf[id];
      tmp.set(g.position.x, g.userData.top, g.position.z);
      var d = tmp.distanceTo(camera.position); tmp.project(camera);
      var x = (tmp.x + 1) / 2 * size.w, y = (1 - tmp.y) / 2 * size.h;
      var hide = picked && picked !== id;
      el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-100%)';
      el.classList.toggle('far', d > view.dist - 5); // công trình ở xa chỉ hiện mã
      el.style.zIndex = Math.round(400 - d);
      el.style.opacity = hide ? 0 : time < 1.4 && !calm ? 0 : 1;
      el.style.visibility = hide ? 'hidden' : '';
    }
  }
  // Rời trang chủ thì dọn sạch, nếu không cảnh cũ vẫn chạy ngầm
  api.destroy = function () {
    dead = true;
    sizeWatch.disconnect(); viewWatch.disconnect();
    hero.removeEventListener('wheel', onWheel);
    scene.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
    });
    renderer.dispose();
    renderer.forceContextLoss();
    cv.remove();
  };

  resize();
  return api;
}
