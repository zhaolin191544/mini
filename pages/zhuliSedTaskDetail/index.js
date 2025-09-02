// pages/zhuliSendDetail/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js');
var host = common.apiServer;
const {
  token
} = require('../../common.js');
Page({

  /**
   * 页面的初始数据
   */
  data: {
    tjdtDate: [],
    // 调解动态展示字段
    dtSendOpen: false,
    sendDetailAllData: [],
    sdSdjdsStepData: [], //流程图数据
    sdPenson: '',
    sdFileUrl: '',
    pdfUrl: '', // 存储PDF文件的URL
    filePath: '' // 存储本地文件路径
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const uploadIdUrl = common.apiServer + 'a/xf/sdInfo/downloadReportPDFByRwId?rwId=' + options.rwid + '&preview=true' + "&fileName=" + '送达报告' 
    console.log('uploadIdUrl', uploadIdUrl);
    this.setData({
      sdFileUrl:uploadIdUrl
    })
  },

  // 动态展开与否
  onSendDt() {
    const _this = this
    _this.setData({
      dtSendOpen: !_this.data.dtSendOpen
    })
    // TODO
  },
  // 点击返回按钮
  sdDetailBack() {
    wx.navigateBack()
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