/* Face ID or fingerprint sign-in (passkeys) for the study library, shared by /redeem/ and /library/.
   Options come from the vcode function ahead of the tap, so the browser prompt opens straight from the tap
   (iPhone Safari needs that). The face or fingerprint never leaves the device. */
var PK = (function () {
  function b2u(buf) { var s = '', b = new Uint8Array(buf); for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function u2b(str) { str = String(str).replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '='; var s = atob(str), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; }
  function ids(list) { return (list || []).map(function (c) { return Object.assign({}, c, { id: u2b(c.id) }); }); }
  function available() {
    if (!window.PublicKeyCredential || !PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable || !window.isSecureContext) return Promise.resolve(false);
    return PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(function () { return false; });
  }
  /* What the device calls it. */
  function name() {
    var ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'Face ID or Touch ID';
    if (/Macintosh/.test(ua)) return 'Touch ID';
    if (/Android/.test(ua)) return 'fingerprint or face unlock';
    if (/Windows/.test(ua)) return 'Windows Hello';
    return 'Face ID or fingerprint';
  }
  function create(o) {
    var pk = Object.assign({}, o, { challenge: u2b(o.challenge), user: Object.assign({}, o.user, { id: u2b(o.user.id) }), excludeCredentials: ids(o.excludeCredentials) });
    return navigator.credentials.create({ publicKey: pk }).then(function (c) {
      var r = c.response;
      return { id: c.id, rawId: b2u(c.rawId), type: c.type, authenticatorAttachment: c.authenticatorAttachment || undefined,
        clientExtensionResults: c.getClientExtensionResults ? c.getClientExtensionResults() : {},
        response: { clientDataJSON: b2u(r.clientDataJSON), attestationObject: b2u(r.attestationObject), transports: r.getTransports ? r.getTransports() : [] } };
    });
  }
  function get(o) {
    var pk = Object.assign({}, o, { challenge: u2b(o.challenge), allowCredentials: ids(o.allowCredentials) });
    return navigator.credentials.get({ publicKey: pk }).then(function (c) {
      var r = c.response;
      return { id: c.id, rawId: b2u(c.rawId), type: c.type, authenticatorAttachment: c.authenticatorAttachment || undefined,
        clientExtensionResults: c.getClientExtensionResults ? c.getClientExtensionResults() : {},
        response: { clientDataJSON: b2u(r.clientDataJSON), authenticatorData: b2u(r.authenticatorData), signature: b2u(r.signature), userHandle: r.userHandle ? b2u(r.userHandle) : undefined } };
    });
  }
  /* Options are fetched ahead and kept for 4 minutes (the server's challenge lasts 5). */
  function prefetch(fetchOpts) {
    var cur = null, at = 0, busy = null;
    function load() { busy = fetchOpts().then(function (o) { cur = o; at = Date.now(); busy = null; return o; }, function (e) { busy = null; throw e; }); return busy; }
    return {
      load: load,
      ready: function () { return cur && Date.now() - at < 4 * 60 * 1000; },
      take: function () { var o = cur; cur = null; return o; },
      wait: function () { return busy || load(); },
      warm: function () { if (!busy && !(cur && Date.now() - at < 4 * 60 * 1000)) load().catch(function () {}); }
    };
  }
  /* Canceled, timed out, or no passkey on this device. */
  function canceled(e) { return e && (e.name === 'NotAllowedError' || e.name === 'AbortError'); }
  return { available: available, name: name, create: create, get: get, prefetch: prefetch, canceled: canceled };
})();
