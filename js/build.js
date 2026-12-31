(() => {
  const version = '0.4.6';
  const build = version + '-b001';
  const production = 'https://mabsam51.github.io';
  const testing = 'https://nutritrack-testing.github.io';
  const loopback = ['localhost', '127.0.0.1', '[::1]'];

  function detectEnvironment(address) {
    const url = new URL(address);
    const {origin, pathname, protocol, hostname, port, username, password} = url;
    if (!username && !password) {
      if (['/nutritrack/', '/nutritrack/index.html'].includes(pathname)) {
        if (origin === production) return {name: 'PROD', address: production + '/nutritrack/'};
        if (origin === testing) return {name: 'TEST', address: testing + '/nutritrack/'};
      }
      if (protocol === 'http:' && ['3000','48080'].includes(port) && loopback.includes(hostname) &&
          ['/', '/index.html'].includes(pathname)) {
        return {name: 'DEV', address: origin + '/'};
      }
    }
    return {name: 'UNKNOWN'};
  }

  Object.defineProperty(globalThis, 'NutriTrackBuild', {
    value: Object.freeze({version, build, detectEnvironment})
  });
  if (typeof document === 'undefined') return;

  const environment = detectEnvironment(location.href).name;
  document.documentElement.dataset.environment = environment;
  if (environment === 'TEST') {
    document.title = 'NutriTrack TEST';
    document.querySelector('link[rel="manifest"]').href = './manifest-test.json';
    document.querySelector('link[rel="apple-touch-icon"]').href = './assets/icons/icon-test-180.png';
    document.querySelector('link[rel="icon"]').href = './assets/icons/icon-test-192.png';
  }
})();
