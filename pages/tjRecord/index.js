// pages/tjRecord/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js');
var host = common.apiServer;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    dsrLx: {
      1: '自然人',
      2: '法人',
      3: '非法人组织',
    },
    petitionStatusBgc: {
      3: '#ffe8c5',
      5: '#e2e9fc',
      11: '#e6e2e2',
      12: '#c4deff',
      13: '#e5fbf1',
      14: '#f8e1e4',
    },
    petitionStatusColor: {
      3: '#fa9835',
      5: '#011a58',
      11: '#323233',
      12: '#438feb',
      13: '#1bab6a',
      14: '#f95566',
    },
    petitionStatus: {
      3: '待审批',
      5: '退回',
      11: '未调解',
      12: '调解中',
      13: '调解成功',
      14: '调解失败',
    },
    petitionDsrStatusBgc: {
      3: '#c4deff',
      5: '#c4deff',
      11: '#e6e2e2',
      12: '#c4deff',
      13: '#e5fbf1',
      14: '#f8e1e4',
    },
    petitionDsrStatusColor: {
      3: '#438feb',
      5: '#438feb',
      11: '#323233',
      12: '#438feb',
      13: '#1bab6a',
      14: '#f95566',
    },
    petitionDsrStatus: {
      3: '调解中',
      5: '调解中',
      11: '未调解',
      12: '调解中',
      13: '调解成功',
      14: '调解失败',
    },
    applyRecords: '', // 调解记录列表,
    petitionCodeList: undefined,
    roleChange: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const user = wx.getStorageSync('user')
    this.setData({
      roleChange: user.type
    })
    this.xiangqingInfo(options.code)
    this.getQueryAjMediationPage(options.code, options.banxinCode)
  },
  // 案件详情接口
  xiangqingInfo(petitionCode) {
    let _this = this
    var reuqest = new sendRequest({
      petitionCode
    })
    reuqest.send("a/xf/oaPetition/wxGetAjDetail", "POST", function (res) {
      _this.setData({
        petitionCodeList: res
      })
    })
  },
  // 获取调解记录列表
  getQueryAjMediationPage(petitionCode,banxinCode) {
      let _this = this
      let obj = {
        petitionCode: petitionCode,
        'oaMediation.banxinCode': banxinCode,
        pageSize: 100
      }
      let reuqest = new sendRequest(obj)
      reuqest.send("a/xf/mediation/queryAjMediationPage", "POST", function (res) {
        _this.setData({
          applyRecords: res ? res.list : []
        })
      });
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