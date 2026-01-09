const delegate = require('delegates');

const proto = module.exports = {
  /**
   * Throw an error with `msg` and optional `status`
   * 
   * @param {Number} status
   * @param {String} msg
   */
  throw(status, msg) {
    err = new Error(msg);
    err.status = status;
    throw err;
  },

  // 参数文档不完整的方法
  onerror(err) {
    if (null == err.status) err.status = 500;
    const msg = err.expose ? err.message : http.STATUS_CODES[err.status];
    this.res.end(msg);
  }
};

delegate(proto, 'response')
  .method('attachment')
  .access('status');

delegate(proto, 'request')
  .access('href');