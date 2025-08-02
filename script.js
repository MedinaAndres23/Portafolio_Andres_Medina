// Archivo JavaScript simplificado para el portafolio.
// Este código intenta ser lo más básico posible, evitando modularización
// compleja y librerías adicionales.  Aún así mantiene las mismas
// funcionalidades visibles que el código original: menú móvil, scroll
// suave, efecto de escritura, contadores, barras de progreso, visualización
// 3D, formulario de contacto y fondo animado con Vanta.

window.addEventListener('DOMContentLoaded', function() {
  // === Menú móvil ===
  var toggle = document.getElementById('menu-toggle');
  var navMenu = document.getElementById('nav-menu');
  if (toggle && navMenu) {
    toggle.addEventListener('click', function() {
      // Añadimos o removemos la clase 'active' para mostrar/ocultar el menú
      navMenu.classList.toggle('active');
    });
  }

  // Cerrar menú y hacer scroll suave
  var navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var targetId = this.getAttribute('href');
      var targetSection = document.querySelector(targetId);
      if (targetSection) {
        var offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
      if (navMenu) navMenu.classList.remove('active');
    });
  });

  // === Efecto de escritura ===
  var typingEl = document.querySelector('.typing-text');
  if (typingEl) {
    var originalText = typingEl.innerText;
    typingEl.innerText = '';
    var idx = 0;
    function type() {
      if (idx < originalText.length) {
        typingEl.innerText += originalText.charAt(idx);
        idx++;
        setTimeout(type, 100);
      }
    }
    setTimeout(type, 500);
  }

  // === Contadores animados ===
  var counters = document.querySelectorAll('.stat-number');
  counters.forEach(function(counter) {
    var target = parseInt(counter.getAttribute('data-target'), 10);
    var current = 0;
    var step = target / 60;
    var timer = setInterval(function() {
      current += step;
      if (current >= target) {
        counter.innerText = target;
        clearInterval(timer);
      } else {
        counter.innerText = Math.floor(current);
      }
    }, 50);
  });

  // === Barras de progreso ===
  var progressBars = document.querySelectorAll('.progress, .skill-progress');
  progressBars.forEach(function(bar) {
    var width = bar.getAttribute('data-width');
    if (width) {
      bar.style.width = width + '%';
    }
  });

  // === Visualización 3D con Three.js ===
  var container3D = document.getElementById('network-visualization');
  if (container3D && typeof THREE !== 'undefined') {
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(400, 400);
    renderer.setClearColor(0x000000, 0);
    container3D.appendChild(renderer.domElement);
    var group = new THREE.Group();
    scene.add(group);
    // Crear nodos y halos
    var nodeGeometry = new THREE.SphereGeometry(0.1, 16, 16);
    var nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff88 });
    var positions = [
      [0, 0, 0], [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0],
      [0, 1.5, 0], [1.5, 0, 0], [0, -1.5, 0], [-1.5, 0, 0]
    ];
    var nodes = [];
    positions.forEach(function(pos) {
      var node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.set(pos[0], pos[1], pos[2]);
      group.add(node);
      nodes.push(node);
      // Halo
      var glowGeo = new THREE.SphereGeometry(0.15, 16, 16);
      var glowMat = new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.3 });
      var glow = new THREE.Mesh(glowGeo, glowMat);
      glow.position.copy(node.position);
      group.add(glow);
    });
    // Conexiones
    var lineMat = new THREE.LineBasicMaterial({ color: 0x0066ff, opacity: 0.6, transparent: true });
    for (var i = 1; i < nodes.length; i++) {
      var geometry = new THREE.BufferGeometry().setFromPoints([
        nodes[0].position, nodes[i].position
      ]);
      var line = new THREE.Line(geometry, lineMat);
      group.add(line);
    }
    camera.position.z = 3;
    function animate() {
      requestAnimationFrame(animate);
      group.rotation.y += 0.01;
      group.rotation.x += 0.005;
      nodes.forEach(function(n, index) {
        var time = Date.now() * 0.001 + index;
        var scale = 1 + Math.sin(time * 2) * 0.1;
        n.scale.set(scale, scale, scale);
      });
      renderer.render(scene, camera);
    }
    animate();
  }

  // === Formulario de contacto ===
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var name = document.getElementById('name').value;
      var email = document.getElementById('email').value;
      var subject = document.getElementById('subject').value;
      var message = document.getElementById('message').value;
      if (!name || !email || !subject || !message) {
        alert('Por favor completa todos los campos');
        return;
      }
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Por favor ingresa un email válido');
        return;
      }
      var submitBtn = form.querySelector('button[type="submit"]');
      var originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Enviando...';
      setTimeout(function() {
        alert('¡Mensaje enviado correctamente! Te contactaré pronto.');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }

  // === Fondo animado con Vanta Globe ===
  if (typeof VANTA !== 'undefined' && VANTA.GLOBE) {
    VANTA.GLOBE({
      el: '#particles-js',
      color: 0x00ff88,
      color2: 0x0066ff,
      backgroundColor: 0x0a0a0a,
      size: 1.0,
      shininess: 40.0,
      waveSpeed: 0.2,
      minHeight: 0.2,
      maxHeight: 1.0
    });
  }
});