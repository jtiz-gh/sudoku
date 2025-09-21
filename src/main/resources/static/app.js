(function() {
  const GRID_SIZE = 9;
  const sudokuEl = document.getElementById('sudoku');
  const clearBtn = document.getElementById('clearBtn');
  const sampleBtn = document.getElementById('sampleBtn');

  function buildGrid() {
    sudokuEl.innerHTML = '';
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cell = document.createElement('div');
        cell.className = `cell row-${r} col-${c}`;
        cell.setAttribute('role', 'gridcell');

        const input = document.createElement('input');
        input.setAttribute('inputmode', 'numeric');
        input.setAttribute('aria-label', `Row ${r + 1}, Column ${c + 1}`);
        input.maxLength = 1;
        input.pattern = "[1-9]";

        input.addEventListener('input', () => {
          // Keep only digits 1-9
          const val = input.value.replace(/[^1-9]/g, '');
          input.value = val.slice(0, 1);
        });

        input.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' || e.key === 'Delete' || e.key === 'Tab' || e.key.startsWith('Arrow')) return;
          if (!/^[1-9]$/.test(e.key)) {
            e.preventDefault();
          }
        });

        cell.appendChild(input);
        sudokuEl.appendChild(cell);
      }
    }
  }

  function clearGrid() {
    sudokuEl.querySelectorAll('input').forEach(inp => inp.value = '');
  }

  function fillSample() {
    // A simple sample puzzle (0 = empty)
    const puzzle = [
      [5,3,0, 0,7,0, 0,0,0],
      [6,0,0, 1,9,5, 0,0,0],
      [0,9,8, 0,0,0, 0,6,0],

      [8,0,0, 0,6,0, 0,0,3],
      [4,0,0, 8,0,3, 0,0,1],
      [7,0,0, 0,2,0, 0,0,6],

      [0,6,0, 0,0,0, 2,8,0],
      [0,0,0, 4,1,9, 0,0,5],
      [0,0,0, 0,8,0, 0,7,9],
    ];
    const inputs = sudokuEl.querySelectorAll('input');
    let idx = 0;
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const v = puzzle[r][c];
        inputs[idx++].value = v ? String(v) : '';
      }
    }
  }

  clearBtn?.addEventListener('click', clearGrid);
  sampleBtn?.addEventListener('click', fillSample);

  // Chat UI - local only
  const chatForm = document.getElementById('chatForm');
  const chatText = document.getElementById('chatText');
  const chatHistoryEl = document.getElementById('chatHistory');

  function loadHistory() {
    try {
      const raw = localStorage.getItem('chatHistory') || '[]';
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  function saveHistory(history) {
    localStorage.setItem('chatHistory', JSON.stringify(history));
  }

  function formatTime(d) {
    const dt = (d instanceof Date) ? d : new Date(d);
    return dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function renderHistory(history) {
    chatHistoryEl.innerHTML = '';
    history.forEach(m => {
      const wrap = document.createElement('div');
      wrap.className = 'message';
      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.textContent = `${m.author} • ${formatTime(m.time)}`;
      const text = document.createElement('div');
      text.className = 'text';
      text.textContent = m.text;
      wrap.appendChild(meta);
      wrap.appendChild(text);
      chatHistoryEl.appendChild(wrap);
    });
    chatHistoryEl.scrollTop = chatHistoryEl.scrollHeight;
  }

  const chatHistory = loadHistory();
  renderHistory(chatHistory);

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = (chatText.value || '').trim();
    if (!text) return;
    const entry = { author: 'You', text, time: new Date().toISOString() };
    chatHistory.push(entry);
    saveHistory(chatHistory);
    renderHistory(chatHistory);
    chatText.value = '';
  });

  // Init
  buildGrid();
})();
