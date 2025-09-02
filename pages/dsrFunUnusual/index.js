// pages/dsrFunUnusual/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    cellDate: [{
        id: 1,
        label: '无法打开小程序'
      },
      {
        id: 2,
        label: '小程序闪退'
      },
      {
        id: 3,
        label: '卡顿'
      },
      {
        id: 4,
        label: '黑白分屏'
      },
      {
        id: 5,
        label: '死机'
      },
      {
        id: 6,
        label: '界面错位'
      },
      {
        id: 7,
        label: '界面加载慢'
      },
      {
        id: 8,
        label: '其他异常'
      },

    ],
    cellTsDate: [{
        id: 11,
        label: '欺诈'
      },
      {
        id: 2,
        label: '色情低俗'
      },
      {
        id: 3,
        label: '诱导'
      },
      {
        id: 4,
        label: '传播不实信息'
      },
      {
        id: 5,
        label: '违法犯罪'
      },
      {
        id: 6,
        label: '骚扰'
      },
      {
        id: 7,
        label: '侵权（诽谤、抄袭）'
      },
      {
        id: 8,
        label: '混淆他人诉讼'
      },
      {
        id: 9,
        label: '恶意营销'
      },
      {
        id: 10,
        label: '与服务类目不符'
      },
      {
        id: 11,
        label: '隐私信息收集'
      },
      {
        id: 12,
        label: '其他'
      },

    ],
    fkContent: '', //反馈文字
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('oooooo', options.flag);
    this.setData({
      fkContent: options.flag ? '请选择投诉原因' : '请选择反馈内容',
      cellDate: options.flag ? this.data.cellTsDate : this.data.cellDate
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
  openFeat(e) {
    const cellSelect = e.currentTarget.dataset.id
    console.log('222222', cellSelect);
    if (cellSelect == 1) {
      wx.navigateTo({
        url: '/pages/dsrProWrite/index',
      })
    } else if (cellSelect == 11) {
      wx.navigateTo({
        url: '/pages/dsrProWrite/index?test=11',
      })
    }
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