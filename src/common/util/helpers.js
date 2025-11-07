export function openLink({href, download}) {
  const a = document.createElement('a');
  a.target = '_blank';
  a.rel = 'noreferrer';
  a.href = href;

  if (!!download) {
    a.download = download;
  }

  a.click();
}
