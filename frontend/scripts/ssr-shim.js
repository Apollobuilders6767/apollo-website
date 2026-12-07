if (typeof window === "undefined") {
  const storage = {
    getItem() {
      return null;
    },
    setItem() {},
    removeItem() {},
  };
  global.__SSR__ = true;
  global.window = global;
  global.self = global;
  global.addEventListener = () => {};
  global.getBoundingClientRect = () => ({ top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 });
  global.removeEventListener = () => {};
  global.navigator = { userAgent: "node", language: "en-AU" };
  global.localStorage = storage;
  global.sessionStorage = storage;
  global.matchMedia = () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  });
  global.requestAnimationFrame = (fn) => setTimeout(fn, 16);
  global.cancelAnimationFrame = (id) => clearTimeout(id);
  global.scrollTo = () => {};
  global.pageYOffset = 0;
  global.pageXOffset = 0;
  global.location = {
    href: "https://www.apollobuilders.com.au/",
    origin: "https://www.apollobuilders.com.au",
    protocol: "https:",
    host: "www.apollobuilders.com.au",
    hostname: "www.apollobuilders.com.au",
    pathname: "/",
    search: "",
    hash: "",
  };
  global.innerWidth = 1280;
  global.innerHeight = 800;
  global.history = {
    scrollRestoration: "auto",
    pushState() {},
    replaceState() {},
    back() {},
    forward() {},
    go() {},
    state: null,
    length: 1,
  };
  global.getComputedStyle = () => ({ getPropertyValue: () => "" });
  global.Node = class Node {};
  global.Element = class Element extends global.Node {};
  global.HTMLElement = class HTMLElement extends global.Element {};
  global.SVGElement = class SVGElement extends global.Element {};
  function node() {
    return {
      style: {},
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      setAttribute() {},
      getAttribute() { return null; },
      hasAttribute() { return false; },
      removeAttribute() {},
      getBoundingClientRect() {
        return { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };
      },
      appendChild() {},
      removeChild() {},
      addEventListener() {},
      removeEventListener() {},
      childNodes: [],
      children: [],
    };
  }
  global.document = {
    location: global.location,
    documentElement: node(),
    body: node(),
    head: node(),
    createElement: node,
    createElementNS: node,
    createTextNode: node,
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
    removeEventListener() {},
  };
}
