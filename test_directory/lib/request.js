module.exports = {
  /**
   * Return request header.
   *
   * @return {Object}
   * @api public
   */
  get header() {
    return this.req.headers;
  },

  // 缺少返回值说明
  get headers() {
    return this.req.headers;
  },

  /**
   * Get request URL.
   *
   * @return {String}
   * @api public
   */
  get url() {
    return this.req.url;
  },

  set url(val) {
    this.req.url = val;
  }
};