var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // 搜索框字段
    searchString: '',
    ktList: [],
    orderBy: '1',
    dateTime: ''

  },
  // 点击开庭card，跳转
  sendDetail(e) {
    let item = JSON.stringify(e.currentTarget.dataset.item)
    console.log(e)
    wx.navigateTo({
      url: `/pages/zhuliSendDetail/index?data=${item}`,
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.passWdInput = common.throttle(this.passWdInput,1000)
    console.log(options.time)
    this.setData({
      dateTime: options.time ? options.time : ''
    })
  },
  // 分页查询调解记录
  getQueryAjMediationPage() {
    let _this = this
    const today = new Date();
    const currentDate = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate()
    let obj = {
      startDate: _this.data.dateTime ? _this.data.dateTime : currentDate +' '+ '00:00:00',
      endDate: _this.data.dateTime ? _this.data.dateTime : currentDate +' '+ '00:00:00',
      pageNo:1,
      pageSize: 100,
      orderBy: _this.data.orderBy,
      ah: _this.data.searchString
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSpKtqkPage", "POST", function (res) {
      _this.setData({
        ktList: res ? res.list : []
      })
    });
  },
  passWdInput(e) {
    let _this = this
    _this.setData({
      searchString: e.detail.value
    })
    _this.getQueryAjMediationPage()
  },
  handleClickSerch() {
    let _this = this
    _this.getQueryAjMediationPage()
  },
  // 助理端对开庭列表进行倒序和顺序展示
  handleSortZli() {
    // TODO
    this.setData({
      orderBy: this.data.orderBy === '1' ? this.data.orderBy = '2' : this.data.orderBy = '1'
    })
    this.getQueryAjMediationPage()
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
    this.getQueryAjMediationPage()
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