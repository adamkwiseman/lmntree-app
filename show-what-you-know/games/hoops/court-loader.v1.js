(() => {
  'use strict';
  // Load the exact approved runtime from this directory without a CDN or eval.
  const runtime = new URL('./court-runtime.v1.js.gz', document.currentScript.src);
  const fail = () => {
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
    script.onload = () => { URL.revokeObjectURL(blob); script.remove(); };
    script.onerror = () => { URL.revokeObjectURL(blob); script.remove(); fail(); };
    document.head.append(script);
  })().catch(err => { console.error(err); fail(); });
})();
