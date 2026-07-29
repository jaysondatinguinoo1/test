// Typing animation in the hero terminal
  const typedBox = document.getElementById('typedBox');
  const lines = [
    { text: 'const developer = {', cls: '' },
    { text: '  name: "Miguel Santos",', cls: 'str-line' },
    { text: '  role: "CompEng Student",', cls: 'str-line' },
    { text: '  based: "Philippines",', cls: 'str-line' },
    { text: '  stack: ["React", "Python", "Node.js"],', cls: 'str-line' },
    { text: '  currentlyLearning: "System Design"', cls: 'str-line' },
    { text: '};', cls: '' }
  ];

  function highlight(line) {
    return line
      .replace(/(".*?")/g, '<span class="str">$1</span>')
      .replace(/^(\s*)(\w+)(:)/, '$1<span class="key">$2</span>$3');
  }

  async function typeLines() {
    typedBox.innerHTML = '';
    for (const line of lines) {
      const div = document.createElement('div');
      typedBox.appendChild(div);
      let current = '';
      for (const ch of line.text) {
        current += ch;
        div.innerHTML = highlight(current);
        await new Promise(r => setTimeout(r, 14));
      }
      await new Promise(r => setTimeout(r, 60));
    }
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    typedBox.appendChild(cursor);
  }

  window.addEventListener('load', typeLines);

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // Contact form (static demo)
  function handleSubmit(e) {
    e.preventDefault();
    const note = document.getElementById('formNote');
    note.textContent = 'Thanks! This is a static demo, so nothing was actually sent.';
    note.style.color = 'var(--accent)';
    e.target.reset();
    return false;
  }

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }
