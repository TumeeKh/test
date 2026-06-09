// ===== TAB SWITCHING =====
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
  const content = document.getElementById('tab-' + tabId);
  if (content) content.classList.add('active');
  const btn = document.querySelector('[data-tab="' + tabId + '"]');
  if (btn) btn.classList.add('active');
  const navLink = document.querySelector('[data-nav="' + tabId + '"]');
  document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
  if (navLink) navLink.classList.add('active');
}

// ===== AI INTEGRATION =====
async function askAI(question) {
  if (!question || !question.trim()) return;
  const resultEl = document.getElementById('ai-result');
  const dot = document.getElementById('ai-dot');
  const btn = document.getElementById('ai-send');
  const input = document.getElementById('ai-input');

  dot.classList.add('thinking');
  btn.disabled = true;
  input.value = '';
  resultEl.innerHTML = '<div class="thinking-dots"><span></span><span></span><span></span></div>';

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: `Та "Германд.мн" платформын AI туслах юм. Монгол улсын 16–40 насны залуучуудад Германд ажиллах, суралцах, амьдрах талаар практик, үнэн зөв мэдээлэл өгнө. Монгол хэлээр товч, практик хариулна. Хариултыг дараах загвараар өг:

**Хариулт:** товч тайлбар

**Алхамууд:**
• алхам 1
• алхам 2
• алхам 3

**Анхаар:** нэг чухал зүйл

Мэдэхгүй зүйлдээ "элчин яаманд лавлаарай" гэж хэлнэ. Худал мэдээлэл өгөхгүй.`,
        messages: [{ role: 'user', content: question }]
      })
    });
    const data = await res.json();
    const text = data.content?.map(b => b.text || '').join('') || 'Хариулт авч чадсангүй.';
    resultEl.innerHTML = formatAIText(text);
  } catch (e) {
    resultEl.innerHTML = '<p style="color:var(--red-text)">Холболтын алдаа. Дахин оролдоно уу.</p>';
  } finally {
    dot.classList.remove('thinking');
    btn.disabled = false;
  }
}

function formatAIText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^• (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/gs, m => '<ul style="padding-left:16px;margin:6px 0;">' + m + '</ul>')
    .replace(/\n\n/g, '</p><p style="margin-top:8px;">')
    .replace(/\n/g, '<br>');
}

function sendQuestion(q) {
  document.getElementById('ai-input').value = q;
  askAI(q);
}

// ===== INPUT ENTER KEY =====
document.addEventListener('DOMContentLoaded', function () {
  const input = document.getElementById('ai-input');
  const btn = document.getElementById('ai-send');

  if (input) {
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        askAI(input.value);
      }
    });
  }

  if (btn) {
    btn.addEventListener('click', function () {
      askAI(document.getElementById('ai-input').value);
    });
  }

  // Default tab
  switchTab('visa');
});
