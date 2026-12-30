const button = document.querySelector('.share-button');

button.addEventListener('click', async () => {
    const url = window.location.origin + window.location.pathname;
    if (navigator.share) {
        try {
            await navigator.share({ title: document.querySelector('h1')?.textContent ?? document.title, url });
        } catch (err) {
            if (err.name !== 'AbortError') console.error(err);
        }
        return;
    }
    await navigator.clipboard.writeText(url);
    button.classList.add('copied');
    button.textContent = '✓ Copied';
    setTimeout(() => {
        button.classList.remove('copied');
        button.textContent = '↗ Share';
    }, 2000);
});
