/* Codifica / decodifica los datos personalizados del enlace.
   Formato: ?d=<base64url(JSON {n: nombre, m: mensaje, u: urlPremio})>
   Ojo: es ofuscación, no cifrado. Sirve para que no se vea el premio a simple vista. */
(function () {
  function toB64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromB64Url(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function safeUrl(u) {
    try {
      const url = new URL(u);
      return (url.protocol === 'https:' || url.protocol === 'http:') ? url.href : '';
    } catch (e) {
      return '';
    }
  }

  window.WenaLink = {
    encode(data) {
      return toB64Url(JSON.stringify({ n: data.n || '', m: data.m || '', u: data.u || '' }));
    },
    decode(param) {
      if (!param) return null;
      try {
        const o = JSON.parse(fromB64Url(param));
        return {
          n: String(o.n || '').slice(0, 80),
          m: String(o.m || '').slice(0, 500),
          u: safeUrl(String(o.u || ''))
        };
      } catch (e) {
        return null;
      }
    },
    safeUrl
  };
})();
