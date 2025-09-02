// pages/dsrUpdateRecord/updateRecord.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    recordDate: []

  },
  updateFun() {
    let _this =this
    const reuqest = new sendRequest({})
    reuqest.send("a/wx/wxVersion/mp/listData", "GET", function (res) {
      if(res.list){
        _this.setData({
          recordDate:res.list
        })
        wx.showToast({
          title: '加载完成！',
        })
      }else{
        wx.showToast({
          title: '加载失败！',
        })
      }
    

    })
    // console.log('res', res);
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.updateFun()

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