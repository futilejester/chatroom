/**
 * CSS variable definitions for dark (default) and light themes.
 * Injected as a <style> block into every page.
 */
export const themeVars = `
  :root {
    --bg:       #0a0a0f;
    --bg-2:     #0d0d18;
    --bg-3:     #13131f;
    --bg-4:     #1a1a2e;
    --border:   #1e1e35;
    --border-2: #2a2a45;
    --text:     #e5e7eb;
    --text-2:   #9ca3af;
    --text-3:   #6b7280;
    --text-4:   #4b5563;
    --text-5:   #374151;
    --text-6:   #2a2a45;
    --accent:   #6366f1;
    --accent-h: #4f46e5;
    --accent-bg: rgba(99,102,241,0.15);
    --accent-glow: rgba(99,102,241,0.08);
    --shadow:   rgba(0,0,0,0.55);
    --online:   #10b981;
    --online-glow: rgba(16,185,129,0.55);
  }
  :root[data-theme="light"] {
    --bg:       #f4f4fb;
    --bg-2:     #ebebf6;
    --bg-3:     #ffffff;
    --bg-4:     #e4e4f0;
    --border:   #dcdcee;
    --border-2: #c8c8e0;
    --text:     #0f0f1a;
    --text-2:   #374151;
    --text-3:   #4b5563;
    --text-4:   #6b7280;
    --text-5:   #9ca3af;
    --text-6:   #c8c8e0;
    --accent:   #6366f1;
    --accent-h: #4f46e5;
    --accent-bg: rgba(99,102,241,0.10);
    --accent-glow: rgba(99,102,241,0.10);
    --shadow:   rgba(0,0,0,0.08);
    --online:   #059669;
    --online-glow: rgba(5,150,105,0.4);
  }
`;

/**
 * Inline script that runs BEFORE first paint to apply the correct theme
 * without a flash of wrong colours. Paste into <head> as a raw script tag.
 */
export const antiFlashScript = `
(function(){
  var s = localStorage.getItem('theme');
  if (s === 'light' || s === 'dark') {
    document.documentElement.setAttribute('data-theme', s);
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

/**
 * The toggle button SVG icons and JS — paste into <body>.
 * Uses a single <button id="theme-toggle"> positioned fixed top-right.
 */
export const toggleButtonHtml = `
<button id="theme-toggle" aria-label="Toggle theme" title="Toggle light / dark mode">
  <svg class="icon-moon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
  <svg class="icon-sun" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
</button>
<script>
(function(){
  function getTheme(){ return document.documentElement.getAttribute('data-theme') || 'dark'; }
  function applyTheme(t){
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('theme', t);
    document.getElementById('theme-toggle').setAttribute('data-theme', t);
  }
  // Set initial button state
  document.getElementById('theme-toggle').setAttribute('data-theme', getTheme());
  document.getElementById('theme-toggle').addEventListener('click', function(){
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });
  // Also respond to OS-level changes if user hasn't manually set a preference
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function(e){
    if (!localStorage.getItem('theme')) applyTheme(e.matches ? 'light' : 'dark');
  });
})();
<\/script>
`;

/**
 * Shared toggle button CSS — paste into <style>.
 */
export const toggleButtonCss = `
  #theme-toggle {
    position: fixed;
    top: 10px;
    right: 12px;
    z-index: 999;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    border: 1px solid var(--border-2);
    background: var(--bg-3);
    color: var(--text-3);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    transition: background 0.15s, border-color 0.15s, color 0.15s;
  }
  #theme-toggle:hover { border-color: var(--accent); color: var(--accent); }
  /* Show moon in dark mode, sun in light mode */
  #theme-toggle[data-theme="dark"]  .icon-sun  { display: none; }
  #theme-toggle[data-theme="light"] .icon-moon { display: none; }
  #theme-toggle:not([data-theme])   .icon-sun  { display: none; }
`;
