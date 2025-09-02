var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    active: '2',
    zjhm: '',
    name: '',
    openid: '',
    initFlag: ''
  },
  onLoad(options) {
    let role = wx.getStorageSync('role')
    this.setData({
      openid: role.openid,
      initFlag: role.initFlag
    })
  },
  onSelectDsr() {
    this.setData({
      active: '2'
    })
  },
  onSelectDlr() {
    this.setData({
      active: '3'
    })
  },
  onLoginTo() {
    let _this = this
    let loginParam = {
      type: _this.data.active,
      openid: _this.data.openid,
      name: _this.data.name,
      zjhm: _this.data.zjhm
    }
    wx.request({
      method: 'post',
      url: common.apiServer + 'wx/user/selectWxType',
      data: loginParam,
      header: {
        'x-token': wx.getStorageSync('user')?.sessionId ?? '',
        'content-type': 'application/x-www-form-urlencoded' // 默认值
      },
      success(res) {
        let result = res.data;
        if (result.status == '0') {
          if (result.result.loginSuccess) {
            let user = {
              name: result.result.name,
              type: '2' || _this.data.active,
              trueType: _this.data.active,
              sessionId: result.result.sessionId,
              roles: result.result.roles
            }
            wx.setStorageSync('user', user)
            wx.reLaunch({
              url: '../home/index'
            })
          } else {
            wx.showToast({
              title: result.result.remark,
              icon: "none"
            });
            wx.hideLoading();
          }
        } else {
          wx.showToast({
            title: '进入平台失败!',
            icon: "none"
          })
        }
        wx.hideLoading();
      },
      fail: () => {
        wx.showToast({
          title: "网络请求失败",
          icon: "none"
        });
        wx.hideLoading();
      }
    })
  },
  zjhmInput(e) {
    this.setData({
      zjhm: e.detail.value
    })
  },
  nameInput(e) {
    this.setData({
      name: e.detail.value
    })
  },
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})