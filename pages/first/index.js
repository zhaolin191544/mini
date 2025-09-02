// pages/first/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    information: [{
        id: '1',
        name: '(2021)粤03名特7765689号 101',
        info: '案由: 合作、合资开发房地产合同纠纷',
        time: '2024-04-12 14:12:00',
        person: '张三、王五'

      },
      {
        id: '2',
        name: '(2021)粤03名特7765689号 102',
        info: '案由: 合作、合资开发房地产合同纠纷',
        time: '2024-04-12 14:12:00',
        person: '张三、李四、王五'
      },
      {
        id: '3',
        name: '(2021)粤03名特7765689号 103',
        info: '案由: 合作、合资开发房地产合同纠纷',
        time: '2024-04-12 14:12:00',
        person: '张三、李四、王五'
      },
      {
        id: '4',
        name: '(2021)粤03名特7765689号 104',
        info: '案由: 合作、合资开发房地产合同纠纷',
        time: '2024-04-12 14:12:00',
        person: '张三、李四、王五'
      },
      {
        id: '5',
        name: '(2021)粤03名特7765689号 105',
        info: '案由: 合作、合资开发房地产合同纠纷',
        time: '2024-04-12 14:12:00',
        person: '王五'
      },

    ],
  },
  anjian() {
    wx.reLaunch({
      url: '/pages/mytest/index',
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getNotices();
  },
  async getNotices() {
    // const {
    //   code,
    //   data
    // } = await wx.http.get('/announcement')
    // if (code !== 10000) {
    //   return wx.utils.toast('加载错误')
    // }
    // this.setData({
    //   information: data
    // })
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