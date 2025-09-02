// pages/dsrProblemFeed/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    recordDate: [{
        id: 1,
        version: '功能异常'
      },
      {
        id: 2,
        version: '产品建议'
      },
    ]

  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },
  funcUnusual(e) {
    const selectId = e.currentTarget.dataset.id
    if (selectId == 1) {
      wx.navigateTo({
        url: '/pages/dsrFunUnusual/index',
      })
    } else if (selectId == 2) {
      wx.navigateTo({
        url: '/pages/dsrProWrite/index?test=' + '1',
      })
    }
  },
  wgjb(e) {
    console.log('33333', e);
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