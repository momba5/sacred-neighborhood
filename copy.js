for (const button of document.querySelectorAll('button[data-copy]')) {
  const content = document.getElementById(button.dataset.copy);
  const status = button.parentElement.nextElementSibling;
  if (!content || !status || !navigator.clipboard) continue;

  button.hidden = false;
  button.addEventListener('click', async () => {
    const paragraphs = [...content.querySelectorAll('p')];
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
