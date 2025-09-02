var common = require('../common.js')
var BaseRequest = require('./baseRequest.js')
var host = common.apiServer;
var token = common.token;
// var encrypt = require('./encrypt.js');

class SignValidatedRequest extends BaseRequest {
  // param为JSON格式的网络请求参数

  constructor(params, pageNum, pageSize) {
    super();
    this.params = params ? params : null
    if (pageNum != undefined) {
      this.pageNum = pageNum;
    }
    if (pageSize != undefined) {
      this.pageSize = pageSize;
    }
    // var encodedSigningStr = encodeURIComponent(this.getSigningStr(token)).replace(/\(/g, "%28").replace(/\)/g, "%29");
    // this.sign = encrypt.hexMD5(encodedSigningStr);
  }
  send(url, method, callback) {
    wx.showLoading({
      title: "正在加载"
    });
    const user = wx.getStorageSync('user')
    console.log("[user]", user)
    wx.request({
      url: host + url,
      data: this.params,
      method: method,
      header: {
        'content-type': 'application/x-www-form-urlencoded',
        'x-token': user ? user.sessionId : undefined,
        'responseType': 'Blob',
        'wx': 1
      },
      success: function (result) {
        console.log("[header]",  {
          'content-type': 'application/x-www-form-urlencoded',
          'x-token': user ? user.sessionId : undefined,
          'responseType': 'Blob',
          'wx': 1
        })
        if (result.statusCode == 200) {
          if (result.data.status == "0") {
            if (result.data.result) {
              callback(result.data.result);
            } else {
              callback(result.data.status);
            }
            wx.hideLoading();
          } else {
            wx.hideLoading();
            console.log(result,'请求错误');
            wx.showModal({
              title: "请求错误",
              content: ' 原因: ' + result.data.reason,
              showCancel: false
            });
          }
        } else
        if (result.statusCode == 403) {
          wx.reLaunch({
            url: '../login/login'
          })
        } else {
          wx.hideLoading();
          wx.showModal({
            title: '错误',
            content: '出现错误，请联系管理员',
            showCancel: false
          });
        }
      },
      fail: function () {
        wx.hideLoading();
        wx.showModal({
          title: '错误',
          content: '出现错误，请检查网络',
          showCancel: false
        });
      }
    });
  }

  // 获得随机字符串
  genNoiseStr(len) {
    len = len || 32;
    let $chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890';
    let maxPos = $chars.length;
    let noiseStr = '';
    for (let i = 0; i < len; i++) {
      noiseStr += $chars.charAt(Math.floor(Math.random() * maxPos));
    }
    return noiseStr;
  }

  // 根据类成员生成待签名字符串
  getSigningStr(token) {
    let str = [];
    // 获取随机字符串
    if (!this.noiseStr) {
      this.noiseStr = this.genNoiseStr(32);
    }
    // 循环对类中的变量进行操作
    this.getValue(str, this);
    str.push(token)

    // 返回待签名的str
    return str.join('');
  }

  getValue(str, obj) {
    let thisFields = [];
    for (const field in obj) {
      const fieldType = typeof obj[field];
      // 跳过obj中的function
      if (fieldType === 'function') {
        continue;
      }
      if (obj[field] === null || obj[field] === undefined) {
        continue;
      }
      thisFields.push(field);
    }
    // 对属性排序，确保结果稳定
    thisFields.sort();

    for (const i in thisFields) {
      const field = thisFields[i];
      const fieldType = typeof obj[field];
      // 如果属性为数组，则递归调用本函数
      if (Array.isArray(obj[field])) {
        for (const index in obj[field]) {
          this.getValue(str, obj[field][index]);
        }
      } else if (fieldType === 'number' || fieldType === 'string' || fieldType === 'boolean') {
        str.push(obj[field]);
      } else {
        this.getValue(str, obj[field]);
      }
    }
  }
}

module.exports = SignValidatedRequest;