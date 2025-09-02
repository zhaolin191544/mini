// pages/message/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    tabs: [{
        id: 0,
        name: 'Tab1'
      },
      {
        id: 1,
        name: 'Tab2'
      }
      // 其他tabs
    ],
    dongtaiList: [{
        info: '您调解的[(2021)粤03民特7765689号]原告张三与被告李四合同纠纷一案将于10分钟后开始视频调解，请准时加入视频调解。',
        id: '1'
      },
      {
        info: '您调解的[(2021)粤03民特7765689号]原告张三与被告李四合同纠纷一案将于10分钟后开始视频调解，请准时加入视频调解。',
        id: '2'
      },
      {
        info: '您调解的[(2021)粤03民特7765689号]原告张三与被告李四合同纠纷一案将于10分钟后开始视频调解，请准时加入视频调解。',
        id: '3'
      },
      {
        info: '您调解的[(2021)粤03民特7765689号]原告张三与被告李四合同纠纷一案将于10分钟后开始视频调解，请准时加入视频调解。',
        id: '4'
      },
    ],
    currentTab: 0, // 当前激活的tab索引
    messgeListData: [], //我的消息列表数据
    targetTime: '2025-05-08 12:12:20',
    currentTime: '',
    diffMinutes: 0,
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.messgeList()
  },
  //消息列表
  messgeList() {
    const _this = this
    const reuqest = new sendRequest({})
    reuqest.send("a/xf/oaLog/getMsgListData", "POST", function (res) {
      const updateMessage = res?.map((e) => {
        const computedTims = e.oaMediation ? _this.calculateTimeDifference(e.oaMediation?.mediationTime) : ''
        return {
          ...e,
          mediationTimeComputed: computedTims,
        }
      })
     
      _this.setData({
        messgeListData: updateMessage,
      })
    })
  },
  formTimeIOS(timStr) {
    return timStr?.replace(/-/g, "/");
  },
  //时间差计算
  calculateTimeDifference(mediationTimePar) {
    const targetTime = this.formTimeIOS(mediationTimePar);
    const currentTime = new Date();
    const targetTimestamp = new Date(targetTime).getTime();
    const currentTimestamp = new Date(currentTime).getTime();
    const diffMilliseconds = currentTimestamp - targetTimestamp;
    const diffMinutes = Math.floor(diffMilliseconds / 60000);
    const hours = Math.floor(diffMinutes / 60)
    const min = diffMinutes % 60
    const filterTimer = `${hours}小时${min}分钟`
    return filterTimer
  },

  fileSend(e, sedFileParmas) {
    const uploadPrams = e.currentTarget?.dataset.item
    const fieldId = uploadPrams?.fileUpload.fileEntity.fileId || sedFileParmas?.fileUpload.fileEntity.fileId
    const fileName = uploadPrams?.fileUpload?.fileName || sedFileParmas?.fileUpload?.fileName
    const petition = uploadPrams?.petitionCode?.id || sedFileParmas?.petitionCode?.id
    const uploadId = uploadPrams?.fileUpload?.bizType || sedFileParmas?.fileUpload?.bizType
    const url = uploadPrams?.fileUpload?.fileUrl || sedFileParmas?.fileUpload?.fileUrl
    wx.navigateTo({
      url: '/pages/dsrTjFile/index?fileId=' + fieldId + '&fileName=' + fileName + '&petition=' + petition + '&uploadId=' +
        uploadId + '&url=' + url,
    })
  },
  //调解参数
  medationFun(oaMediationData, sedFileParmas) {
    const oaMediation = oaMediationData?.currentTarget?.dataset.item
    const oaMediationId = oaMediation?.id || sedFileParmas.id
    const oaMediationMediationWay = oaMediation?.mediationWay || sedFileParmas.mediationWay
    wx.navigateTo({
      url: '/pages/tiaojieInfo/index?id=' + oaMediationId + '&type=' + oaMediationMediationWay + '',
    })
  },
  
  clickView(e) {
    const optypeMyMessgae = e.currentTarget.dataset.item.opType
    const sedFileParmas = e.currentTarget.dataset.item
    optypeMyMessgae == 15 ? this.fileSend('', sedFileParmas) : this.medationFun('', sedFileParmas.oaMediation)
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