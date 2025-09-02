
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
    ktData: {},
    dsrAll: false,
    isDsrList: true,
    dsrAllList: ['广东文的的','胡八一离开','雷布斯','李四'], // 全部当事人
    plaintiffList: ['李四1','王无1','张三1','王朝1'], // 原告
    defendantList: ['李四2','王无2','张三2','王朝2'], // 被告
    applicantList: ['李四3','王无3','张三3','王朝3'], // 申请人
    quiltApplicantList: ['李四4','王无4','张三4','王朝4'], // 被申请人
    agentList: ['李四5','王无5'], // 代理人
    otherList: ['李四6','王无6','张三6','王朝6'], // 其他
    action: 0,
    isDsrAll: false,
    isPlaintiff: false,
    isDefendant: false,
    isApplicant: false,
    isQuiltApplicant: false,
    isOther: false,
    isAgent: false,
    sendLoding: [],
    zjhm: ''
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let data = JSON.parse(options.data)
    this.setData({
      ktData: data
    })
    this.getSdDsrListInfo()
    this.sendSteps()
  },
  onOpenDsr(){
    this.setData({
      dsrAll: true,
      isDsrList: false
    })
  },
  onCloseDsr(){
    this.setData({
      dsrAll: false,
      isDsrList: true
    })
  },
  getSdDsrListInfo() {
    const _this = this
    const reuqest = new sendRequest({
      ajid: _this.data.ktData.ajid
    })
    reuqest.send("a/xf/sdInfo/getSdDsrList", "POST", function (res) {
      let array = res ? res : []
      let plaintiffList = []
      let defendantList = []
      let applicantList = []
      let quiltApplicantList = []
      let agentList = []
      let otherList = []
      for(let i=0; i< array.length; i++) {
        switch(array[i].ssdwStr){
          case '原告':
            plaintiffList.push(array[i])
            break
          case '被告':
            defendantList.push(array[i])
            break
          case '申请人':
            applicantList.push(array[i])
            break
          case '被申请人':
            quiltApplicantList.push(array[i])
            break
          case '代理人':
            agentList.push(array[i])
            break
          default:
          otherList.push(array[i]);
        }
      }
      console.log(111,array,plaintiffList, otherList)
      _this.setData({
        dsrAllList: res ? res : [],
        plaintiffList: plaintiffList,
        defendantList: defendantList,
        applicantList: applicantList,
        quiltApplicantList: quiltApplicantList,
        agentList: agentList,
        otherList: otherList,
      })
    })
  },
  // 切换当事人
  handleDsrChange(e) {
    console.log(e.target.dataset.item.zjhm)
    let zjhm = e.target.dataset.item.zjhm
    let name = e.target.dataset.name
    this.setData({
      action: e.target.dataset.index,
      isDsrAll:name==='isDsrAll'? true : false,
      isPlaintiff:name==='isPlaintiff'? true : false,
      isDefendant:name==='isDefendant'? true : false,
      isApplicant:name==='isApplicant'? true : false,
      isQuiltApplicant:name==='isQuiltApplicant'? true : false,
      isOther:name==='isOther'? true : false,
      isAgent:name==='isAgent'? true : false,
      zjhm: zjhm
    })
    this.sendSteps()
  },
  // 送达报告任务流程数据
  sendSteps() {
    let _this = this
    let obj = {
      ajid: _this.data.ktData.ajid,
      zjhm: _this.data.zjhm,
      pageNo: 1,
      pageSize: 99
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSdRwPage", "POST", function (res) {
      _this.setData({
        sendLoding: res.list
      })
    })
  },
  // 跳转到送达详情页面的函数
  sedDetailFun(e) {
    const sednId = e.currentTarget.dataset.item
    wx.navigateTo({
      url: '/pages/zhuliTaskDetail/index?id=' + sednId
    })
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
