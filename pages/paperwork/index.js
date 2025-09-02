// pages/paperwork/index.js
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    zjhm: '',
    name: '',
    encryptedData: '',
    type:'',
    iv: '',
    openid: '',
    code: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {


     this.setData({
       openid:options.openid,
       iv: options.iv,
       encryptedData: options.encryptedData,
       type: options.type,
       code: options.code
     })
  },
  handleSbumit(){
    let _this = this
    if(!_this.data.zjhm || !_this.data.name) {
      wx.showToast({
        title: "证件号码与姓名必填!",
        icon: "none"
      })
      return
    }
    wx.request({
      method: 'post',
      url: common.apiServer + 'wx/user/register',
      data: {
        appid: common.appid,
        openid:  _this.data.openid, // _this.data.openid
        encryptedData: _this.data.encryptedData, // _this.data.encryptedData
        iv: _this.data.iv, // _this.data.iv
        code: _this.data.code,
        type: _this.data.type, //_this.data.type
        zjhm: _this.data.zjhm, //_this.data.zjhm
        name: _this.data.name //_this.data.name
      },
      header: {
        'x-token': wx.getStorageSync('user')?.sessionId??'',
        'content-type': 'application/x-www-form-urlencoded' // 默认值
      },
      success(res) {
        var result = res.data;

        if (result.status == '0') {
          let user = {
            name: result.result.name,
            type: _this.data.type,
            sessionId: result.result.sessionId,
            roles: result.result.roles
          }
          wx.setStorageSync('user', user)
          if (result.result.loginSuccess) {
            wx.reLaunch({
              url: '../home/index'
            })
          } else {
            wx.showToast({
              title: "查不到您的信息，请联系管理员添加。",
              icon: "none"
            })
          }
        } else {
          wx.showToast({
            title: '登陆失败!',
          })
        }
      },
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
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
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