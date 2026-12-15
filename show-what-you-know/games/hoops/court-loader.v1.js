(() => {
  'use strict';
  // Load the exact approved runtime from this directory without a CDN or eval.
  const runtime = new URL('./court-runtime.v1.js.gz?v=keys-fda1', document.currentScript.src);
  // The parent may post carry from iframe.onload while the compressed runtime
  // is still fetching. Hold one matching same-origin initialization message
  // until the original runtime listener is installed; its own validation still
  // enforces score bounds, unique roster, size and ready state.
  const q = new URLSearchParams(location.search);
  const wanted = q.get('embed') === 'assessment' ? Number(q.get('period')) : 0;
  let pending = null;
  const rememberInit = (event) => {
    if (parent === window || event.source !== parent || event.origin !== location.origin) return;
    const d = event.data;
    if ([1,2,3].includes(wanted) && d?.type === 'lmn-hoops-period-init' &&
        d.version === 1 && d.period === wanted) pending = event;
  };
  addEventListener('message', rememberInit);
  const forget = () => removeEventListener('message', rememberInit);
  const fail = () => {
    forget();
    pending = null;
    document.getElementById('loading').hidden = true;
    document.getElementById('unsupported').hidden = false;
  };
  (async () => {
    if (!window.HOOPS_ASSETS) throw new Error('Court assets did not load');
    const response = await fetch(runtime, {credentials: 'same-origin'});
    if (!response.ok) throw new Error('Court runtime did not load');
    const bytes = new Uint8Array(await response.arrayBuffer());
    const input = new Blob([bytes]);
    // Servers sometimes decode Content-Encoding automatically. The magic byte
    // check supports both raw .gz files and a server delivering decoded JS.
    const decoded = bytes[0] === 31 && bytes[1] === 139
      ? await new Response(input.stream().pipeThrough(new DecompressionStream('gzip'))).blob()
      : input;
    const blob = URL.createObjectURL(new Blob([decoded], {type:'text/javascript'}));
    const script = document.createElement('script');
    script.src = blob;
    script.onload = () => {
      URL.revokeObjectURL(blob);
      script.remove();
      forget();
      if (pending) {
        const {data, origin, source} = pending;
        pending = null;
        dispatchEvent(new MessageEvent('message', {data, origin, source}));
      }
    };
    script.onerror = () => { URL.revokeObjectURL(blob); script.remove(); fail(); };
    document.head.append(script);
  })().catch(err => { console.error(err); fail(); });
})();
