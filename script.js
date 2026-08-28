const shelfBooksData = [
  { id: 'b1', title: 'The Shadow of the Wind', author: 'Carlos Ruiz Zafón', genre: 'Mystery & Gothic', height: 215, width: 34, color: '#4A1521', quote: 'Every book has a soul. The soul of the person who wrote it and of those who read it and lived and dreamed with it.', desc: 'An unforgettable gothic mystery set in post-war Barcelona centered around the Cemetery of Forgotten Books, where books choose their readers.' },
  { id: 'b2', title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Classics', height: 230, width: 38, color: '#1E382B', quote: 'I declare after all there is no enjoyment like reading! How much sooner one tires of any thing than of a book!', desc: 'A witty, sparkling romance observing society, misunderstandings, and the vulnerability of true love.' },
  { id: 'b3', title: 'The Night Circus', author: 'Erin Morgenstern', genre: 'Fantasy & Wonder', height: 220, width: 36, color: '#1A202C', quote: 'The circus arrives without warning. It simply appears where yesterday there was nothing.', desc: 'A breathtaking, sensory duel of magical enchantment set within a mysterious black-and-white circus that opens only at night.' },
  { id: 'b4', title: 'Jane Eyre', author: 'Charlotte Brontë', genre: 'Gothic Romance', height: 240, width: 42, color: '#581825', quote: 'I am no bird; and no net ensnares me; I am a free human being with an independent will.', desc: 'A passionate journey of a resilient orphan who becomes a governess at mysterious Thornfield Hall.' },
  { id: 'b5', title: 'The Little Prince', author: 'Antoine de Saint-Exupéry', genre: 'Philosophical Tale', height: 180, width: 28, color: '#C59B27', quote: 'And now here is my secret, a very simple secret: It is only with the heart that one can see rightly; what is essential is invisible to the eye.', desc: 'A poetically profound story about love, innocence, friendship, and remembering the child within.' },
  { id: 'b6', title: 'The Secret History', author: 'Donna Tartt', genre: 'Dark Academia', height: 235, width: 40, color: '#0F251A', quote: 'Beauty is terror. Whatever we call beautiful, we quiver before it.', desc: 'Under the influence of their charismatic classics professor, a group of eccentric misfits at an elite New England college discover a way of thinking that is far from mundane.' },
  
  { id: 'b7', title: 'Circe', author: 'Madeline Miller', genre: 'Mythological Fiction', height: 225, width: 35, color: '#7A5B1E', quote: 'I will not be like a bird looking round for crumbs. I will make my own songs.', desc: 'A vivid, empowering reimagining of the Greek witch-goddess who finds strength in solitude and defiance.' },
  { id: 'b8', title: 'The Book Thief', author: 'Markus Zusak', genre: 'Historical Fiction', height: 230, width: 42, color: '#442315', quote: 'I have hated the words and I have loved them, and I hope I have made them right.', desc: 'Narrated by Death itself, this is the story of a brave young foster girl in Nazi Germany who steals books to share light in darkness.' },
  { id: 'b9', title: 'Kafka on the Shore', author: 'Haruki Murakami', genre: 'Magical Realism', height: 210, width: 36, color: '#1B2A4A', quote: 'Memories warm you up from the inside. But they also tear you apart.', desc: 'A mesmerizing tapestry of fish raining from the sky, cats that converse, and a boy searching for his destiny.' },
  { id: 'b10', title: 'Little Women', author: 'Louisa May Alcott', genre: 'Family & Heart', height: 225, width: 38, color: '#6A2A38', quote: 'I want to do something splendid... something heroic or wonderful that won\'t be forgotten after I\'m dead.', desc: 'The heartwarming coming-of-age story of the March sisters filled with sisterhood, warmth, and ambition.' },
  { id: 'b11', title: 'The Picture of Dorian Gray', author: 'Oscar Wilde', genre: 'Victorian Gothic', height: 215, width: 32, color: '#241228', quote: 'It is what you read when you don\'t have to that determines what you will be when you can\'t help it.', desc: 'A devastating and lyrical cautionary tale about beauty, youth, art, and the corruption of the soul.' },
  { id: 'b12', title: 'Wuthering Heights', author: 'Emily Brontë', genre: 'Classic Tragedy', height: 235, width: 37, color: '#2E1A11', quote: 'Whatever our souls are made of, his and mine are the same.', desc: 'A turbulent, wild romance set amidst the windswept Yorkshire moors.' },
  
  { id: 'b13', title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Inspirational Fable', height: 185, width: 26, color: '#D4AF37', quote: 'When you want something, all the universe conspires in helping you to achieve it.', desc: 'A magical journey of a young Andalusian shepherd boy following his personal legend across the desert.' },
  { id: 'b14', title: 'Rebecca', author: 'Daphne du Maurier', genre: 'Psychological Suspense', height: 220, width: 36, color: '#152520', quote: 'Last night I dreamt I went to Manderley again.', desc: 'A young bride finds herself haunted by the lingering memory of her husband\'s first wife at an isolated seaside estate.' },
  { id: 'b15', title: 'Persuasion', author: 'Jane Austen', genre: 'Second Chances', height: 205, width: 30, color: '#4D2A35', quote: 'You pierce my soul. I am half agony, half hope... I have loved none but you.', desc: 'Austen\'s most mature and tender romance exploring enduring love, regret, and patient fidelity.' },
  { id: 'b16', title: 'A Tree Grows in Brooklyn', author: 'Betty Smith', genre: 'Coming of Age', height: 230, width: 40, color: '#26382B', quote: 'The world was hers for the reading. She would never be lonely again.', desc: 'The poignant story of young Francie Nolan discovering the transformative superpower of books and perseverance.' },
  { id: 'b17', title: 'Never Let Me Go', author: 'Kazuo Ishiguro', genre: 'Literary Sci-Fi', height: 210, width: 32, color: '#2E3548', quote: 'I keep thinking about this river somewhere, with the water moving very fast. And two people in the water, trying to hold onto each other.', desc: 'A quiet, heartbreaking reflection on memory, love, art, and what makes human life precious.' },
  { id: 'b18', title: 'Good Omens', author: 'Neil Gaiman & Terry Pratchett', genre: 'Comedy & Fantasy', height: 225, width: 38, color: '#664A1B', quote: 'It may help to understand human affairs to be clear that most of the great triumphs and tragedies of history are caused not by people being fundamentally good or fundamentally bad, but by people being fundamentally people.', desc: 'A delightfully witty tale of an angel and a demon teaming up to avert the apocalypse.' }
];

const moodCategories = [
  { id: 'cozy', name: 'Cozy & Gentle', icon: '☕', color: '#D97724', tagline: 'Warm blankets, comforting prose, and soft quiet moments', books: ['Pride and Prejudice', 'Little Women', 'The Little Prince', 'A Tree Grows in Brooklyn'] },
  { id: 'romance', name: 'Poetic Romance', icon: '💌', color: '#7A2636', tagline: 'Enduring devotion, unspoken letters, and beating hearts', books: ['Persuasion', 'Jane Eyre', 'Wuthering Heights', 'The Shadow of the Wind'] },
  { id: 'mystery', name: 'Gothic Mystery', icon: '🕯️', color: '#271A11', tagline: 'Shadowy libraries, old secrets, and thrilling discoveries', books: ['The Shadow of the Wind', 'The Secret History', 'Rebecca', 'The Picture of Dorian Gray'] },
  { id: 'fantasy', name: 'Pure Wonder', icon: '🌌', color: '#C59B27', tagline: 'Enchanting worlds, magical duels, and luminous dreams', books: ['The Night Circus', 'Circe', 'The Alchemist', 'Good Omens'] },
  { id: 'adventure', name: 'Wanderlust Quest', icon: '🧭', color: '#1E382B', tagline: 'Crossing deserts, answering the call, and finding courage', books: ['The Alchemist', 'Kafka on the Shore', 'The Book Thief', 'Good Omens'] },
  { id: 'emotional', name: 'Deeply Moving', icon: '🌧️', color: '#581825', tagline: 'Stories that make you weep softly and feel profoundly alive', books: ['The Book Thief', 'Never Let Me Go', 'A Tree Grows in Brooklyn', 'Jane Eyre'] },
  { id: 'comfort', name: 'Soul Comfort', icon: '🛋️', color: '#2E5240', tagline: 'A reassuring hug on evenings when the world is too loud', books: ['The Little Prince', 'Little Women', 'Pride and Prejudice', 'The Alchemist'] },
  { id: 'thoughts', name: 'Deep Reflections', icon: '📜', color: '#152238', tagline: 'Philosophical depths that expand how you view the universe', books: ['Kafka on the Shore', 'The Picture of Dorian Gray', 'Never Let Me Go', 'Circe'] }
];

const literaryQuotes = [
  { quote: 'I have always imagined that Paradise will be a kind of a library.', author: 'Jorge Luis Borges', source: 'Poem of the Gifts' },
  { quote: 'A reader lives a thousand lives before he dies. The man who never reads lives only one.', author: 'George R.R. Martin', source: 'A Dance with Dragons' },
  { quote: 'Books are a uniquely portable magic.', author: 'Stephen King', source: 'On Writing' },
  { quote: 'You can never get a cup of tea large enough or a book long enough to suit me.', author: 'C.S. Lewis', source: 'Collected Letters' },
  { quote: 'There is no friend as loyal as a book.', author: 'Ernest Hemingway', source: 'Selected Essays' },
  { quote: 'The world was hers for the reading. She would never be lonely again.', author: 'Betty Smith', source: 'A Tree Grows in Brooklyn' },
  { quote: 'She read books as one would breathe air, to fill up and live.', author: 'Annie Dillard', source: 'The Living' },
  { quote: 'Whatever our souls are made of, his and mine are the same.', author: 'Emily Brontë', source: 'Wuthering Heights' },
  { quote: 'We read to know that we are not alone.', author: 'William Nicholson', source: 'Shadowlands' },
  { quote: 'I declare after all there is no enjoyment like reading!', author: 'Jane Austen', source: 'Pride and Prejudice' },
  { quote: 'It is what you read when you don\'t have to that determines what you will be when you can\'t help it.', author: 'Oscar Wilde', source: 'Essays and Lectures' },
  { quote: 'Until I feared I would lose it, I never loved to read. One does not love breathing.', author: 'Harper Lee', source: 'To Kill a Mockingbird' }
];

const quizQuestions = [
  {
    question: 'What kind of story realm would you disappear into first?',
    options: [
      { text: 'A hidden Victorian academy full of mysterious manuscripts', archetype: 'detective' },
      { text: 'A magical night market under a star-filled velvet sky', archetype: 'dreamer' },
      { text: 'A quiet English countryside manor with unspoken romantic tension', archetype: 'romantic' },
      { text: 'A vast desert journey across uncharted ancient lands', archetype: 'explorer' },
      { text: 'A quiet seaside house reflecting on the bittersweet passage of time', archetype: 'thinker' }
    ]
  },
  {
    question: 'Pick your ultimate reading sanctuary:',
    options: [
      { text: 'A deep velvet armchair beside a roaring fireplace and rain', archetype: 'romantic' },
      { text: 'A candlelit mahogany study surrounded by antique volumes', archetype: 'detective' },
      { text: 'A cozy window seat overlooking a misty forest at dusk', archetype: 'dreamer' },
      { text: 'A secluded campsite beneath constellations after a long trek', archetype: 'explorer' },
      { text: 'A quiet sunlit wooden desk with an endless cup of coffee', archetype: 'thinker' }
    ]
  },
  {
    question: 'Which companion would you want beside you on your journey?',
    options: [
      { text: 'An enigmatic conversationalist with a witty, sharp mind', archetype: 'thinker' },
      { text: 'A mysterious black cat that appears and disappears at will', archetype: 'dreamer' },
      { text: 'A brave partner who would travel to the ends of the earth for you', archetype: 'romantic' },
      { text: 'A keen-eyed investigator who notices every forgotten detail', archetype: 'detective' },
      { text: 'A spirited wanderer with an ancient brass compass and a map', archetype: 'explorer' }
    ]
  },
  {
    question: 'Which scent brings you the deepest sense of peace?',
    options: [
      { text: 'Old paper, vanilla extract, and dried lavender leaves', archetype: 'romantic' },
      { text: 'Smoky firewood, dark roasted coffee, and autumn rain', archetype: 'detective' },
      { text: 'Midnight jasmine, starlight mist, and sweet roasted almonds', archetype: 'dreamer' },
      { text: 'Pine needles, sea salt breeze, and damp morning earth', archetype: 'explorer' },
      { text: 'Aged leather binding, ink, and hot earl grey tea with honey', archetype: 'thinker' }
    ]
  }
];

const quizArchetypes = {
  dreamer: {
    title: 'The Dreamer',
    icon: '🌌',
    desc: 'You read to touch the infinite and escape the mundane. You are drawn to luminous atmosphere, magical realism, poetic prose, and stories that leave a golden glow in your heart.',
    book: { title: 'The Night Circus', author: 'Erin Morgenstern', desc: 'A sensory marvel of black-and-white tents, clockwork dreams, and gentle magic.' }
  },
  romantic: {
    title: 'The Romantic',
    icon: '💌',
    desc: 'You understand the profound beauty of human connection. You treasure witty banter, slow-burning devotion, quiet sacrifices, and the emotional resonance of heartfelt writing.',
    book: { title: 'Pride and Prejudice', author: 'Jane Austen', desc: 'The timeless masterpiece of misunderstandings, pride, and transformative true love.' }
  },
  detective: {
    title: 'The Detective',
    icon: '🕯️',
    desc: 'You crave intricate puzzles, dark academia, atmospheric tension, and layers of hidden truth. You love unraveling secrets page by page late into the quiet hours.',
    book: { title: 'The Shadow of the Wind', author: 'Carlos Ruiz Zafón', desc: 'A gothic labyrinth of forgotten books, hidden identities, and Barcelona mist.' }
  },
  explorer: {
    title: 'The Explorer',
    icon: '🧭',
    desc: 'You have a wild, courageous heart. You read to embark on daring voyages, discover ancient wisdom, face impossible odds, and return with a renewed spirit.',
    book: { title: 'The Alchemist', author: 'Paulo Coelho', desc: 'A poetic testament to following your dreams, destiny, and the omens of the universe.' }
  },
  thinker: {
    title: 'The Thinker',
    icon: '📜',
    desc: 'You seek depth, introspection, and questions that linger long after the final page. You appreciate profound philosophical insights and the nuances of the human condition.',
    book: { title: 'Never Let Me Go', author: 'Kazuo Ishiguro', desc: 'A quiet, heartbreaking inquiry into memory, artistic expression, and mortality.' }
  }
};

const defaultJournal = [
  { id: 1, title: 'The Shadow of the Wind', author: 'Carlos Ruiz Zafón', shelf: 'current', rating: '5', notes: 'Completely captivated by the Cemetery of Forgotten Books.' },
  { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', shelf: 'finished', rating: '5', notes: 'Mr. Darcy’s letter remains unmatched in literature.' },
  { id: 3, title: 'The Night Circus', author: 'Erin Morgenstern', shelf: 'want', rating: '5', notes: 'Recommended for cozy late-night reading.' }
];

const defaultBookmarks = [
  { id: 1, text: '“I have always imagined that Paradise will be a kind of a library.”', source: 'Jorge Luis Borges', color: 'burgundy' },
  { id: 2, text: '“The world was hers for the reading. She would never be lonely again.”', source: 'Betty Smith', color: 'gold' },
  { id: 3, text: '“It is only with the heart that one can see rightly.”', source: 'The Little Prince', color: 'forest' }
];

let audioCtx = null;
let audioGain = null;
let isAudioPlaying = false;

function initAudioSynthesizer() {
  if (audioCtx) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    audioGain = audioCtx.createGain();
    audioGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    audioGain.connect(audioCtx.destination);

    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, audioCtx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(audioGain);
    whiteNoise.start();
  } catch (e) {
  }
}

function toggleAudio() {
  const btn = document.getElementById('ambient-audio-btn');
  const statusText = btn.querySelector('.audio-status-text');
  
  if (!audioCtx) {
    initAudioSynthesizer();
    isAudioPlaying = true;
    btn.classList.add('active');
    statusText.textContent = 'Ambiance On';
  } else if (audioCtx.state === 'suspended') {
    audioCtx.resume();
    isAudioPlaying = true;
    btn.classList.add('active');
    statusText.textContent = 'Ambiance On';
  } else if (isAudioPlaying) {
    audioCtx.suspend();
    isAudioPlaying = false;
    btn.classList.remove('active');
    statusText.textContent = 'Ambiance Off';
  } else {
    audioCtx.resume();
    isAudioPlaying = true;
    btn.classList.add('active');
    statusText.textContent = 'Ambiance On';
  }
}

function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < 45; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.5 - 0.2,
      alpha: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * 0.02 + 0.005
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha += Math.sin(Date.now() * p.pulse) * 0.005;
      if (p.alpha < 0.1) p.alpha = 0.1;
      if (p.alpha > 0.8) p.alpha = 0.8;

      if (p.y < 0) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(232, 168, 84, 0.4)';
      ctx.fill();
    }
    requestAnimationFrame(render);
  }
  render();
}

function initIntroCurtain() {
  const introOverlay = document.getElementById('intro-overlay');
  const enterBtn = document.getElementById('enter-btn');
  const introBook = document.getElementById('intro-book');

  if (introBook) {
    introBook.addEventListener('click', () => {
      introBook.classList.toggle('open');
    });
  }

  if (enterBtn && introOverlay) {
    enterBtn.addEventListener('click', () => {
      if (introBook) introBook.classList.add('open');
      setTimeout(() => {
        introOverlay.classList.add('hide');
      }, 500);
    });
  }
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle-btn');
  btn.addEventListener('click', () => {
    document.body.classList.toggle('theme-night');
    const isNight = document.body.classList.contains('theme-night');
    const cornerCard = document.getElementById('corner-card');
    const modeLabel = document.getElementById('corner-mode-label');
    if (cornerCard && modeLabel) {
      if (isNight) {
        cornerCard.classList.add('night-atmosphere');
        modeLabel.textContent = 'Atmosphere: Midnight Moonlight & Lamplight';
      } else {
        cornerCard.classList.remove('night-atmosphere');
        modeLabel.textContent = 'Atmosphere: Warm Afternoon Sunlight';
      }
    }
  });
}

function initMobileDrawer() {
  const openBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-close-btn');
  const drawer = document.getElementById('mobile-drawer');
  const links = drawer.querySelectorAll('.mob-link');

  openBtn.addEventListener('click', () => drawer.classList.add('open'));
  closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
  links.forEach(link => {
    link.addEventListener('click', () => drawer.classList.remove('open'));
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('main section');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-scroll-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => observer.observe(el));
}

function initBookshelf() {
  const row1 = document.getElementById('shelf-row-1');
  const row2 = document.getElementById('shelf-row-2');
  const row3 = document.getElementById('shelf-row-3');

  const rows = [row1, row2, row3];
  
  shelfBooksData.forEach((book, index) => {
    const targetRow = rows[Math.floor(index / 6)];
    if (!targetRow) return;

    const spine = document.createElement('div');
    spine.className = 'book-spine-item';
    spine.style.height = `${book.height}px`;
    spine.style.width = `${book.width}px`;
    spine.style.backgroundColor = book.color;
    spine.style.borderLeft = '2px solid rgba(255,255,255,0.18)';
    spine.style.borderRight = '2px solid rgba(0,0,0,0.35)';

    const hasRibbon = index % 3 === 0;
    spine.innerHTML = `
      ${hasRibbon ? '<div class="spine-ribbon-tag"></div>' : ''}
      <span class="spine-title-vertical">${book.title}</span>
      <span style="font-size: 0.7rem; color: var(--accent-gold);">❦</span>
    `;

    spine.addEventListener('click', () => openBookModal(book));
    targetRow.appendChild(spine);
  });
}

let activeModalBook = null;

function openBookModal(book) {
  activeModalBook = book;
  const modal = document.getElementById('book-detail-modal');
  document.getElementById('modal-genre').textContent = book.genre;
  document.getElementById('modal-title').textContent = book.title;
  document.getElementById('modal-author').textContent = `by ${book.author}`;
  document.getElementById('modal-quote').textContent = book.quote;
  document.getElementById('modal-description').textContent = book.desc;
  
  document.getElementById('modal-jacket-genre').textContent = book.genre;
  document.getElementById('modal-jacket-title').textContent = book.title;
  document.getElementById('modal-jacket-author').textContent = book.author;
  document.getElementById('modal-book-jacket').style.background = `linear-gradient(135deg, ${book.color}, #0D090B)`;

  modal.classList.add('active');
}

function initModalActions() {
  const modal = document.getElementById('book-detail-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const addJournalBtn = document.getElementById('modal-add-journal-btn');
  const addBookmarkBtn = document.getElementById('modal-bookmark-btn');

  closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  addJournalBtn.addEventListener('click', () => {
    if (!activeModalBook) return;
    addJournalEntryDirect(activeModalBook.title, activeModalBook.author, 'want', '5', `Found on the library shelves.`);
    modal.classList.remove('active');
    document.getElementById('journal').scrollIntoView({ behavior: 'smooth' });
  });

  addBookmarkBtn.addEventListener('click', () => {
    if (!activeModalBook) return;
    saveBookmarkDirect(`“${activeModalBook.quote}”`, activeModalBook.title, 'gold');
    modal.classList.remove('active');
    document.getElementById('bookmarks').scrollIntoView({ behavior: 'smooth' });
  });
}

function initMoods() {
  const grid = document.getElementById('mood-buttons-grid');
  const titleEl = document.getElementById('mood-display-title');
  const descEl = document.getElementById('mood-display-desc');
  const booksGrid = document.getElementById('mood-books-grid');

  moodCategories.forEach((mood, index) => {
    const card = document.createElement('div');
    card.className = `mood-card-button ${index === 0 ? 'active' : ''}`;
    card.style.setProperty('--card-accent', mood.color);
    card.innerHTML = `
      <span class="mood-btn-icon">${mood.icon}</span>
      <h3 class="mood-btn-title">${mood.name}</h3>
      <p class="mood-btn-tagline">${mood.tagline}</p>
    `;
    card.addEventListener('click', () => {
      document.querySelectorAll('.mood-card-button').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      renderMoodBooks(mood);
    });
    grid.appendChild(card);
  });

  function renderMoodBooks(mood) {
    titleEl.textContent = `${mood.name} Collection`;
    descEl.textContent = mood.tagline;
    booksGrid.innerHTML = '';

    mood.books.forEach(bookTitle => {
      const match = shelfBooksData.find(b => b.title === bookTitle) || {
        title: bookTitle,
        author: 'Beloved Author',
        genre: mood.name,
        desc: 'A story brimming with emotion, wonder, and prose that speaks directly to the soul.',
        quote: 'A book is a dream that you hold in your hand.'
      };

      const bookCard = document.createElement('div');
      bookCard.className = 'mood-book-card';
      bookCard.innerHTML = `
        <div class="mood-book-card-header">
          <span class="mood-book-badge">${match.genre}</span>
          <span>✦</span>
        </div>
        <h4 class="mood-book-card-title">${match.title}</h4>
        <p class="mood-book-card-author">by ${match.author}</p>
        <p class="mood-book-card-desc">${match.desc}</p>
        <div class="mood-book-card-quote">“${match.quote}”</div>
      `;
      bookCard.addEventListener('click', () => openBookModal(match));
      booksGrid.appendChild(bookCard);
    });
  }

  renderMoodBooks(moodCategories[0]);
}

function initQuotes() {
  const quoteText = document.getElementById('dynamic-quote-text');
  const quoteAuthor = document.getElementById('dynamic-quote-author');
  const quoteSource = document.getElementById('dynamic-quote-source');
  const nextBtn = document.getElementById('next-quote-btn');
  const saveBtn = document.getElementById('save-current-quote-btn');

  let currentIndex = 0;

  function displayQuote(index) {
    const item = literaryQuotes[index];
    quoteText.style.opacity = '0';
    quoteText.style.transform = 'translateY(10px)';

    setTimeout(() => {
      quoteText.textContent = item.quote;
      quoteAuthor.textContent = item.author;
      quoteSource.textContent = item.source;
      quoteText.style.opacity = '1';
      quoteText.style.transform = 'translateY(0)';
    }, 300);
  }

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % literaryQuotes.length;
    displayQuote(currentIndex);
  });

  saveBtn.addEventListener('click', () => {
    const current = literaryQuotes[currentIndex];
    saveBookmarkDirect(`“${current.quote}”`, `${current.author}`, 'burgundy');
    document.getElementById('bookmarks').scrollIntoView({ behavior: 'smooth' });
  });
}

function initFlipbook() {
  const sheets = [
    document.getElementById('sheet-1'),
    document.getElementById('sheet-2'),
    document.getElementById('sheet-3')
  ];
  const prevBtn = document.getElementById('flipbook-prev');
  const nextBtn = document.getElementById('flipbook-next');
  const pageLabel = document.getElementById('flipbook-current-page');

  let currentSpread = 1;
  const totalSpreads = 4;

  function updateSpread() {
    pageLabel.textContent = `Spread ${currentSpread}`;
    sheets.forEach((sheet, idx) => {
      if (idx < currentSpread - 1) {
        sheet.classList.add('flipped');
        sheet.style.zIndex = idx + 1;
      } else {
        sheet.classList.remove('flipped');
        sheet.style.zIndex = sheets.length - idx;
      }
    });
  }

  nextBtn.addEventListener('click', () => {
    if (currentSpread < totalSpreads) {
      currentSpread++;
      updateSpread();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentSpread > 1) {
      currentSpread--;
      updateSpread();
    }
  });

  document.querySelectorAll('.page-corner-curl').forEach(curl => {
    curl.addEventListener('click', () => {
      if (currentSpread < totalSpreads) {
        currentSpread++;
        updateSpread();
      }
    });
  });

  updateSpread();
}

function initReadingCorner() {
  const card = document.getElementById('corner-card');
  const timeToggle = document.getElementById('corner-time-toggle');
  const lampToggle = document.getElementById('corner-lamp-toggle');
  const lampWrapper = document.getElementById('scene-lamp');
  const modeLabel = document.getElementById('corner-mode-label');
  const rainContainer = document.getElementById('window-rain');

  for (let i = 0; i < 20; i++) {
    const drop = document.createElement('div');
    drop.className = 'rain-drop-line';
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
    drop.style.animationDelay = `${Math.random() * 1}s`;
    rainContainer.appendChild(drop);
  }

  timeToggle.addEventListener('click', () => {
    card.classList.toggle('night-atmosphere');
    const isNight = card.classList.contains('night-atmosphere');
    modeLabel.textContent = isNight ? 'Atmosphere: Midnight Moonlight & Rain' : 'Atmosphere: Warm Afternoon Sunlight';
  });

  lampToggle.addEventListener('click', () => {
    lampWrapper.classList.toggle('off');
  });
}

function initOracle() {
  const questionStep = document.getElementById('oracle-question-step');
  const resultStep = document.getElementById('oracle-result-step');
  const choicesGrid = document.getElementById('oracle-choices');
  const restartBtn = document.getElementById('oracle-restart-btn');
  const saveBtn = document.getElementById('oracle-save-journal-btn');

  const oracleOptions = [
    { title: 'Something Emotional', icon: '🌧️', match: shelfBooksData[7], vibe: 'For when you need catharsis and deep beauty' },
    { title: 'A Grand Adventure', icon: '🧭', match: shelfBooksData[12], vibe: 'For when your spirit craves unknown horizons' },
    { title: 'Poetic Romance', icon: '💌', match: shelfBooksData[1], vibe: 'For when you believe in patient, enduring love' },
    { title: 'Atmospheric Mystery', icon: '🕯️', match: shelfBooksData[0], vibe: 'For when you wish to wander foggy, secret alleys' },
    { title: 'Pure Enchantment', icon: '🌌', match: shelfBooksData[2], vibe: 'For when reality needs a touch of impossible wonder' },
    { title: 'Gentle Comfort', icon: '☕', match: shelfBooksData[4], vibe: 'For when your heart desires simple, luminous peace' }
  ];

  let selectedOracleMatch = null;

  oracleOptions.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'oracle-choice-btn';
    btn.innerHTML = `
      <span class="oracle-choice-icon">${opt.icon}</span>
      <span class="oracle-choice-label">${opt.title}</span>
    `;
    btn.addEventListener('click', () => {
      selectedOracleMatch = opt.match;
      document.getElementById('oracle-result-vibe').textContent = opt.vibe;
      document.getElementById('oracle-result-title').textContent = opt.match.title;
      document.getElementById('oracle-result-author').textContent = `by ${opt.match.author}`;
      document.getElementById('oracle-result-synopsis').textContent = opt.match.desc;
      document.getElementById('oracle-result-quote').textContent = `“${opt.match.quote}”`;
      document.getElementById('oracle-result-cover-title').textContent = opt.match.title;
      document.getElementById('oracle-result-cover-author').textContent = opt.match.author;
      document.getElementById('oracle-result-jacket').style.background = `linear-gradient(135deg, ${opt.match.color}, #090B0E)`;

      questionStep.style.display = 'none';
      resultStep.style.display = 'block';
    });
    choicesGrid.appendChild(btn);
  });

  restartBtn.addEventListener('click', () => {
    resultStep.style.display = 'none';
    questionStep.style.display = 'block';
  });

  saveBtn.addEventListener('click', () => {
    if (!selectedOracleMatch) return;
    addJournalEntryDirect(selectedOracleMatch.title, selectedOracleMatch.author, 'want', '5', 'Recommended by the Library Oracle.');
    document.getElementById('journal').scrollIntoView({ behavior: 'smooth' });
  });
}

let journalEntries = [];

function loadJournal() {
  const saved = localStorage.getItem('library_reading_journal');
  journalEntries = saved ? JSON.parse(saved) : [...defaultJournal];
  renderJournal();
}

function saveJournal() {
  localStorage.setItem('library_reading_journal', JSON.stringify(journalEntries));
  renderJournal();
}

function addJournalEntryDirect(title, author, shelf, rating, notes) {
  const newEntry = {
    id: Date.now(),
    title,
    author,
    shelf: shelf || 'current',
    rating: rating || '5',
    notes: notes || ''
  };
  journalEntries.unshift(newEntry);
  saveJournal();
}

let currentJournalShelf = 'current';

function renderJournal() {
  const list = document.getElementById('journal-entries-list');
  const countCurrent = document.getElementById('count-current');
  const countWant = document.getElementById('count-want');
  const countFinished = document.getElementById('count-finished');

  const filtered = journalEntries.filter(e => e.shelf === currentJournalShelf);

  countCurrent.textContent = journalEntries.filter(e => e.shelf === 'current').length;
  countWant.textContent = journalEntries.filter(e => e.shelf === 'want').length;
  countFinished.textContent = journalEntries.filter(e => e.shelf === 'finished').length;

  list.innerHTML = '';

  if (filtered.length === 0) {
    list.innerHTML = `<div style="text-align:center; padding: 2rem; color: #8C6D58; font-style: italic;">No books in this shelf yet. Inscribe one on the left!</div>`;
    return;
  }

  filtered.forEach(entry => {
    const card = document.createElement('div');
    card.className = 'journal-entry-card';
    const stars = '★'.repeat(parseInt(entry.rating || 5)) + '☆'.repeat(5 - parseInt(entry.rating || 5));
    card.innerHTML = `
      <div class="entry-header-row">
        <h4 class="entry-title">${entry.title}</h4>
        <button class="entry-delete-btn" data-id="${entry.id}" title="Remove entry">✕</button>
      </div>
      <p class="entry-author">by ${entry.author}</p>
      <div class="entry-rating">${stars}</div>
      ${entry.notes ? `<div class="entry-note">${entry.notes}</div>` : ''}
    `;
    card.querySelector('.entry-delete-btn').addEventListener('click', () => {
      journalEntries = journalEntries.filter(e => e.id !== entry.id);
      saveJournal();
    });
    list.appendChild(card);
  });
}

function initJournal() {
  const form = document.getElementById('journal-form');
  const tabs = document.querySelectorAll('.journal-tab-btn');
  const dateEl = document.getElementById('journal-today-date');

  const options = { month: 'long', day: 'numeric' };
  dateEl.textContent = new Date().toLocaleDateString('en-US', options);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('book-title-input').value.trim();
    const author = document.getElementById('book-author-input').value.trim();
    const shelf = document.getElementById('book-status-select').value;
    const rating = document.getElementById('book-rating-select').value;
    const notes = document.getElementById('book-notes-input').value.trim();

    if (!title || !author) return;
    addJournalEntryDirect(title, author, shelf, rating, notes);
    form.reset();
  });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentJournalShelf = tab.getAttribute('data-shelf');
      renderJournal();
    });
  });

  loadJournal();
}

let bookmarkItems = [];

function loadBookmarks() {
  const saved = localStorage.getItem('library_bookmarks');
  bookmarkItems = saved ? JSON.parse(saved) : [...defaultBookmarks];
  renderBookmarks();
}

function saveBookmarks() {
  localStorage.setItem('library_bookmarks', JSON.stringify(bookmarkItems));
  renderBookmarks();
}

function saveBookmarkDirect(text, source, color) {
  bookmarkItems.unshift({
    id: Date.now(),
    text,
    source: source || 'Personal Reflection',
    color: color || 'gold'
  });
  saveBookmarks();
}

function renderBookmarks() {
  const rack = document.getElementById('bookmarks-rack');
  const countEl = document.getElementById('bookmark-total-count');
  countEl.textContent = bookmarkItems.length;
  rack.innerHTML = '';

  bookmarkItems.forEach(bm => {
    const ribbon = document.createElement('div');
    ribbon.className = `bookmark-ribbon-item bm-${bm.color}`;
    ribbon.innerHTML = `
      <div class="bm-text-body">${bm.text}</div>
      <div class="bm-footer-row">
        <span class="bm-source-name">${bm.source}</span>
        <button class="bm-delete-btn" data-id="${bm.id}" title="Remove bookmark">✕</button>
      </div>
    `;
    ribbon.querySelector('.bm-delete-btn').addEventListener('click', () => {
      bookmarkItems = bookmarkItems.filter(b => b.id !== bm.id);
      saveBookmarks();
    });
    rack.appendChild(ribbon);
  });
}

function initBookmarks() {
  const createBtn = document.getElementById('create-custom-bookmark-btn');
  const creatorBox = document.getElementById('custom-bookmark-box');
  const saveBtn = document.getElementById('custom-bm-save-btn');
  const cancelBtn = document.getElementById('custom-bm-cancel-btn');
  const textInput = document.getElementById('custom-bm-text');
  const colorSelect = document.getElementById('custom-bm-color');

  createBtn.addEventListener('click', () => {
    creatorBox.style.display = 'block';
    textInput.focus();
  });

  cancelBtn.addEventListener('click', () => {
    creatorBox.style.display = 'none';
    textInput.value = '';
  });

  saveBtn.addEventListener('click', () => {
    const text = textInput.value.trim();
    if (!text) return;
    saveBookmarkDirect(text, 'Custom Ribbon', colorSelect.value);
    textInput.value = '';
    creatorBox.style.display = 'none';
  });

  loadBookmarks();
}

function initQuiz() {
  let currentQ = 0;
  const scores = { dreamer: 0, romantic: 0, detective: 0, explorer: 0, thinker: 0 };

  const stageBody = document.getElementById('quiz-stage-body');
  const resultBody = document.getElementById('quiz-result-body');
  const stepNum = document.getElementById('quiz-step-num');
  const questionText = document.getElementById('quiz-question-text');
  const optionsContainer = document.getElementById('quiz-options-container');
  const progressFill = document.getElementById('quiz-progress-fill');
  const retakeBtn = document.getElementById('quiz-retake-btn');

  function renderQuestion() {
    const q = quizQuestions[currentQ];
    stepNum.textContent = `Question ${currentQ + 1} of ${quizQuestions.length}`;
    questionText.textContent = q.question;
    progressFill.style.width = `${((currentQ + 1) / quizQuestions.length) * 100}%`;
    optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D', 'E'];
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option-btn';
      btn.innerHTML = `
        <span class="quiz-option-bullet">${letters[idx]}</span>
        <span>${opt.text}</span>
      `;
      btn.addEventListener('click', () => {
        scores[opt.archetype] = (scores[opt.archetype] || 0) + 1;
        if (currentQ < quizQuestions.length - 1) {
          currentQ++;
          renderQuestion();
        } else {
          showResult();
        }
      });
      optionsContainer.appendChild(btn);
    });
  }

  function showResult() {
    let topArchetype = 'dreamer';
    let max = -1;
    for (const key in scores) {
      if (scores[key] > max) {
        max = scores[key];
        topArchetype = key;
      }
    }

    const data = quizArchetypes[topArchetype];
    document.getElementById('quiz-archetype-icon').textContent = data.icon;
    document.getElementById('quiz-archetype-title').textContent = data.title;
    document.getElementById('quiz-archetype-desc').textContent = data.desc;
    document.getElementById('quiz-rec-title').textContent = data.book.title;
    document.getElementById('quiz-rec-author').textContent = `by ${data.book.author}`;
    document.getElementById('quiz-rec-desc').textContent = data.book.desc;

    stageBody.style.display = 'none';
    resultBody.style.display = 'block';
  }

  retakeBtn.addEventListener('click', () => {
    currentQ = 0;
    for (const key in scores) scores[key] = 0;
    resultBody.style.display = 'none';
    stageBody.style.display = 'block';
    renderQuestion();
  });

  renderQuestion();
}

function initClosingScene() {
  const closeBtn = document.getElementById('close-book-interaction-btn');
  const btnLabel = document.getElementById('final-btn-label');
  const finalBook = document.getElementById('final-book');
  const topBtn = document.getElementById('scroll-to-top-btn');

  let isClosed = false;

  closeBtn.addEventListener('click', () => {
    isClosed = !isClosed;
    if (isClosed) {
      finalBook.classList.add('closed');
      btnLabel.textContent = 'Reopen The Story';
    } else {
      finalBook.classList.remove('closed');
      btnLabel.textContent = 'Close The Book';
    }
  });

  if (finalBook) {
    finalBook.addEventListener('click', () => {
      isClosed = !isClosed;
      if (isClosed) {
        finalBook.classList.add('closed');
        btnLabel.textContent = 'Reopen The Story';
      } else {
        finalBook.classList.remove('closed');
        btnLabel.textContent = 'Close The Book';
      }
    });
  }

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initParallaxHero() {
  const stage = document.getElementById('hero-stage');
  const book = document.getElementById('hero-book');
  if (!stage || !book) return;

  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotX = -(y / 20);
    const rotY = (x / 20) - 20;
    book.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.05)`;
  });

  stage.addEventListener('mouseleave', () => {
    book.style.transform = `rotateX(12deg) rotateY(-28deg) scale(1)`;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initAmbientCanvas();
  initIntroCurtain();
  initThemeToggle();
  initMobileDrawer();
  initScrollSpy();
  initScrollReveal();
  initBookshelf();
  initModalActions();
  initMoods();
  initQuotes();
  initFlipbook();
  initReadingCorner();
  initOracle();
  initJournal();
  initBookmarks();
  initQuiz();
  initClosingScene();
  initParallaxHero();

  const audioBtn = document.getElementById('ambient-audio-btn');
  if (audioBtn) {
    audioBtn.addEventListener('click', toggleAudio);
  }
});
