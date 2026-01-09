class Application extends Emitter {
  constructor(options) {
    super();
    this.middleware = [];
    this.context = Object.create(context);
    this.request = Object.create(request);
    this.response = Object.create(response);
  }

  /**
   * Use the given middleware `fn`.
   * 
   * @param {Function} fn
   * @return {Application} self
   * @api public
   */
  use(fn) {
    this.middleware.push(fn);
    return this;
  }

  // 缺少注释的方法
  callback() {
    const fn = compose(this.middleware);
    return (req, res) => {
      const ctx = this.createContext(req, res);
      return this.handleRequest(ctx, fn);
    };
  }

  listen(...args) {
    const server = http.createServer(this.callback());
    return server.listen(...args);
  }
}