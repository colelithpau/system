    var TOOLS = [
      { name: 'HTML', label: 'HTML', blurb: 'The structure behind everything I build.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
      { name: 'CSS', label: 'CSS', blurb: 'Layout, color, and motion that make pages feel alive.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      { name: 'JavaScript', label: 'JS', blurb: 'Interactive logic, from games to galleries.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
      { name: 'Java', label: 'Java', blurb: 'Object-oriented programming and data structures.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
      { name: 'Python', label: 'Py', blurb: 'Scripts, automation, and data work.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
      { name: 'Redis', label: 'Redis', blurb: 'Fast in-memory data for caching and real-time features.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
      { name: 'MySQL', label: 'SQL', blurb: 'Relational databases, tables, and queries.',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' }
    ];

    (function () {
      var sphere = document.getElementById('sphere');
      var grid   = document.getElementById('grid');
      var zoom   = document.getElementById('zoom');
      var card   = document.getElementById('zoomCard');
      var RADIUS = 150;     // sphere size in px
      var COUNT  = 28;      // number of icons on the sphere

      document.getElementById('year').textContent = new Date().getFullYear();

      // Build a logo image; if it fails to load, show the text label instead
      function logo(tool, cls) {
        var img = document.createElement('img');
        img.src = tool.icon;
        img.alt = '';
        img.loading = 'lazy';
        img.onerror = function () {
          var s = document.createElement('span');
          s.className = 'label';
          s.textContent = tool.label;
          img.replaceWith(s);
        };
        return img;
      }

      // Open the zoom overlay with one tool's details
      function openZoom(tool) {
        card.innerHTML = '';
        var big = document.createElement('div');
        big.className = 'big';
        big.appendChild(logo(tool));
        var h = document.createElement('h2');
        h.textContent = tool.name;
        var tag = document.createElement('span');
        tag.className = 'zoom-tag';
        tag.textContent = 'in my toolkit';
        var p = document.createElement('p');
        p.textContent = tool.blurb;
        var hint = document.createElement('span');
        hint.className = 'zoom-hint';
        hint.textContent = 'click anywhere to close';
        card.appendChild(big);
        card.appendChild(h);
        card.appendChild(tag);
        card.appendChild(p);
        card.appendChild(hint);

        zoom.classList.add('open');
        zoom.setAttribute('aria-hidden', 'false');
        document.body.classList.add('zooming');
      }

      function closeZoom() {
        zoom.classList.remove('open');
        zoom.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('zooming');
      }

      zoom.addEventListener('click', closeZoom);
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeZoom();
      });

      // ---------- Place icons on the sphere (Fibonacci spiral) ----------
      // Points are spread evenly over the sphere. Each one becomes a
      // rotation (lon, lat), then the tile is pushed out to the radius.
      var golden = Math.PI * (3 - Math.sqrt(5));
      var RAD = 180 / Math.PI;

      for (var i = 0; i < COUNT; i++) {
        var y = 1 - (i / (COUNT - 1)) * 2;
        var ring = Math.sqrt(1 - y * y);
        var theta = golden * i;
        var x = Math.cos(theta) * ring;
        var z = Math.sin(theta) * ring;
        var lon = Math.atan2(x, z) * RAD;
        var lat = -Math.asin(y) * RAD;

        var tool = TOOLS[i % TOOLS.length];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tile';
        btn.setAttribute('aria-label', tool.name + '. Click to zoom in.');
        btn.style.transform =
          'rotateY(' + lon.toFixed(2) + 'deg) rotateX(' + lat.toFixed(2) + 'deg) translateZ(' + RADIUS + 'px)';
        btn.appendChild(logo(tool));
        btn.addEventListener('click', (function (t) {
          return function () { openZoom(t); };
        })(tool));
        sphere.appendChild(btn);
      }

      // ---------- Tool cards ----------
      TOOLS.forEach(function (tool) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'card';
        b.setAttribute('aria-label', tool.name + '. Click to zoom in.');

        var icon = document.createElement('span');
        icon.className = 'icon';
        icon.appendChild(logo(tool));

        var text = document.createElement('span');
        var name = document.createElement('strong');
        name.textContent = tool.name;
        var blurb = document.createElement('small');
        blurb.textContent = tool.blurb;
        text.appendChild(name);
        text.appendChild(blurb);

        b.appendChild(icon);
        b.appendChild(text);
        b.addEventListener('click', function () { openZoom(tool); });
        grid.appendChild(b);
      });
    })();
