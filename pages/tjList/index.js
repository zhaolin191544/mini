var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    tjList: [],
    mediationWay: '1',
    orderBy: 'a.update_date desc',
    searchStr: '',
    dateTime: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.passWdInput = common.throttle(this.passWdInput,1000)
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
      'oaMediation.mediationWay': _this.data.mediationWay,
      'oaMediation.mediationTime': _this.data.dateTime ? _this.data.dateTime : currentDate
    }
    if (_this.data.searchStr) {
      obj['oaMediation.dsrstr'] = _this.data.searchStr
    }
    if (_this.data.orderBy) {
      obj.orderBy = _this.data.orderBy
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/mediation/queryAjMediationPage", "POST", function (res) {
      const list = res?.list
      _this.setData({
        tjList: res ? res.list : []
      })
    });
  },
  passWdInput(e) {
    let _this = this
    _this.setData({
      searchStr: e.detail.value
    })
    _this.getQueryAjMediationPage()
  },
  handleClickSerch() {
    let _this = this
    _this.getQueryAjMediationPage()
  },
  // 切换调解方式
  handleSelect(e) {
    let _this = this
    _this.setData({
      mediationWay: e.target.dataset ? e.target.dataset.index : '1'
    })
    _this.getQueryAjMediationPage()
  },
  // 排序
  handleSort() {
    let _this = this
    _this.setData({
      orderBy: this.data.orderBy == 'a.update_date desc' ? 'a.update_date' : 'a.update_date desc'
    })
    _this.getQueryAjMediationPage()
  },
  handleLink(e) {
    let id = e.currentTarget.dataset.item.oaMediation.id
    wx.navigateTo({
      url: '../tiaojieInfo/index?id=' + id + '&type=' + this.data.mediationWay + '',
    })
  },
   // 查看详情
 handleLookDe(e) {
  let id = e.currentTarget.dataset.item.oaMediation.id
  let type = e.currentTarget.dataset.item.oaMediation.mediationWay
  wx.navigateTo({
    url: '../tiaojieInfo/index?id=' + id + '&type=' + type + '',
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