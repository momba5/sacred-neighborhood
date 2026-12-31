for (const button of document.querySelectorAll('button[data-copy]')) {
  const sections = button.dataset.copy.split(/\s+/).map(id => document.getElementById(id));
  const status = button.parentElement.nextElementSibling;
  if (sections.some(section => !section) || !status || !navigator.clipboard) continue;

  button.hidden = false;
  button.addEventListener('click', async () => {
    const paragraphs = sections.flatMap(section => [...section.querySelectorAll('h2, p')]);
    const text = paragraphs.map((paragraph) => {
      const copy = paragraph.cloneNode(true);
      for (const link of copy.querySelectorAll('a[href]')) {
        link.append(' (' + link.href + ')');
      }
      return copy.textContent.trim();
    }).join('\n\n');

    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied.';
    } catch {
      status.textContent = 'Clipboard access is unavailable. Select the text or use the plain-text link.';
    }
  });
}
