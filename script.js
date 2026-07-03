 // Navbar shadow on scroll
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // Collapse mobile nav on link click
  document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const menu = document.getElementById('navMenu');
      if (menu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Contact form — sends data to the backend API (falls back to mailto if the API is unreachable)
  // Change API_BASE to your deployed backend URL once it's hosted (e.g. "https://your-api.onrender.com")
  const API_BASE = 'http://localhost:5000';

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submitBtn = form.querySelector('.btn-submit');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      status.style.color = '#FF8A8A';
      status.textContent = 'Please fill all required fields correctly.';
      return;
    }

    const payload = {
      name: document.getElementById('cName').value,
      email: document.getElementById('cEmail').value,
      mobile: document.getElementById('cMobile').value,
      subject: document.getElementById('cSubject').value || 'Portfolio Contact',
      message: document.getElementById('cMessage').value,
    };

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    status.style.color = '#B9C2D9';
    status.textContent = '';

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send message.');
      }

      status.style.color = '#93E8A0';
      status.textContent = 'Thanks! Your message has been sent successfully.';
      form.reset();
      form.classList.remove('was-validated');
    } catch (err) {
      // Backend unreachable or errored — fall back to opening the visitor's email client
      console.warn('Contact API unavailable, falling back to mailto:', err.message);
      const body = `Name: ${payload.name}%0AMobile: ${payload.mobile}%0A%0A${payload.message}`;
      window.location.href = `mailto:gajenderyadav644@gmail.com?subject=${encodeURIComponent(payload.subject)}&body=${body}&reply-to=${payload.email}`;

      status.style.color = '#FFD166';
      status.textContent = 'Server unavailable — opening your email app instead.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });