// Tiny custom store (no Redux/Zustand)
const store = {
  state: { posts: [] },
  listeners: [],
  setState(next) {
    this.state = { ...this.state, ...next };
    this.listeners.forEach((l) => l(this.state));
  },
  subscribe(fn) {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter((x) => x !== fn);
    };
  },
};

export default store;
