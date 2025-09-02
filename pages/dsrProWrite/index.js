// pages/dsrProWrite/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    maxLength: 2000, // 最大字数限制 
    currentLength: 0, // 当前字数  
    resultComment: '', //打开失败原因
    textareaTex: '请填写10个字以上的问题描述以便我们提供更好的帮助',
    checked: true,
    topTest: '', //顶部文字判断
    jtSelect: '', //截图判断
    testAreaDate:'',//富文本数据
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('33333', options);
    this.setData({
      qzFlg: options.test,
      topTest: options.test == 1 ? '产品建议' : (options.test == '11' ? '欺诈' : '无法打开小程序'),
      jtSelect: options.test == 1 ? '相关截图 (选填)  （0/4）' : (options.test == '11' ? '证据截图 （0/4）' : '截图   （0/4）'),
      textareaTex: options.test == 11 ? '请输入投诉内容' : this.data.textareaTex,
      fllowTest: options.test == '11' ? '允许微信小程序当前页面的数据和截图作为投诉证据.' : '允许开发者在48小时内通过客服消息联系我'
    })
  },
  onChange(e) {
    this.setData({
      checked: e.detail
    })
  },
  handleInput(e){
    this.setData({
      testAreaDate:e.detail.value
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