module.exports = {
  /**
   * Set status `code`.
   *
   * @param {Number} code
   * @return {Response}
   * @api public
   */
  status(code) {
    this.res.statusCode = code;
    return this;
  },

  // 过时的注释，实际参数与文档不匹配
  /**
   * Set Content-Type response header with `type`.
   * 
   * @param {String} type
   * @return {Response}
   */
  type(type, charset) {
    // 实际有两个参数，但文档只描述了一个
    this.set('Content-Type', type + (charset ? '; charset=' + charset : ''));
    return this;
  },

  // 完全没有注释的方法
  redirect(url, alt) {
    this.set('Location', url);
    this.status = 302;
    return this;
  }
};