// pages/zhuliTaskDetail/index.js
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
    tabIndx: '1',
    show: false, //控制下拉列表的显示隐藏，false隐藏、true显示
    selectData: [], //下拉列表的数据
    index: 0, //选择的下拉列表下标
    isHover: false,
    tjdtDate: [

      {
        text: '2024-11-29 10:24',
        desc: '原告坤坤上传了文书'
      },
      {
        text: '2024-11-29 10:24',
        desc: '原告鸡哥签署了文书'
      },
      {
        text: '2024-11-29 10:24',
        desc: '原告鸡哥签署了文书'
      },
      {
        text: '2024-11-29 10:24',
        desc: '原告鸡哥签署了文书'
      },
      {
        text: '2024-11-29 10:24',
        desc: '原告当事人凉凉'
      },


    ],
    pageNo: 1,
    pageSize: 10,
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
      12: '送达中',
      13: '送达成功',
      14: '送达失败',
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
    bgcMap: {
      3: '#c4deff',
      5: '#e5fbf1',
      9: '#f8e1e4',
    },
    colorMap: {
      3: '#438feb',
      5: '#1bab6a',
      9: '#F95566',
    },
    petitionDsrStatus: {
      12: '送达中',
      13: '送达成功',
      14: '送达失败',
    },
    DzSedWay: {
      '1': '微信送达',
      '2': '短信送达',
      '3': '邮箱送达',
      '4': '短信直发',
      '5': '闪信送达',
      '6': '国际短信',
    },

    // 文书笔录/静态数据
    documentTrans: [],
    tokenDate: '', //token
    rwid: '', //任务id
    sendTeskDetailData: '', //送达任务详情
    dsRzList: [{}],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const token = wx.getStorageSync('user')
    this.setData({
      tokenDate: token.sessionId,
      rwid: options.rwid,
      sendId: options.id,
      type:token.type
    })
    this.sendTeskDetail()
    this.sendSteps()
    this.sendWrittenFun()
  },
  // 送达任务详情
  sendTeskDetail() {
    let _this = this
    let obj = {
      rwid: _this.data.rwid || _this.data.sendId
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSdRw", "POST", function (res) {
      _this.setData({
        sendTeskDetailData: res,
      })
    })
  },
  // 送达报告任务流程数据
  sendSteps(index) {
    console.log(index);
    let _this = this
    let obj = {
      id: _this.data.rwid || _this.data.sendId,
      sdfs: index || ''
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSdRzList", "POST", function (res) {
      const selectDa = _this.data.selectData
      _this.setData({
        dsRzList: res.sdRzList,
        selectData: index ? selectDa : res.sdfsMap
      })
    })
  },
  // 送达任务文书笔录数据
  sendWrittenFun() {
    const _this = this
    let obj = {
      rwid: _this.data.rwid || _this.data.sendId,
      wjlx: '4', //文书类型
      pageNo: _this.data.pageNo,
      pageSize: _this.data.pageSize
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getWsxxPage", "POST", function (res) {
      const newZhuliPetitionList = [..._this.data.documentTrans, ...res.list] //列表替换
      const hasMore = res.list.hasMore || (res.list.length === 0) //判断是否有更多的数据
      _this.setData({
        documentTrans: newZhuliPetitionList,
        pageNo: _this.data.pageNo + 1,
        hasMore: hasMore,
        isRefreshing: false,
        loading: false,
        hasMore: hasMore
      })
    })
  },
  // 送达任务tab切换
  taskDetailTab(e) {
    const tabIndex = e.detail.index
    if (tabIndex == 1) {
      this.sendWrittenFun()
    }
  },
  // 
  onScrollToLower() {
    if (this.data.hasMore === true) {
      wx.showToast({
        title: '暂无更多',
        icon: 'none',
        duration: 1000
      })
      return
    } else {
      this.sendWrittenFun()
    }
  },
  // 点击下拉列表
  optionTap(e) {
    console.log(e);
    let Index = e.currentTarget.dataset.index; //获取点击的下拉列表的下标
    this.setData({
      index: Index,
      show: !this.data.show
    });
    this.sendSteps(Index)
  },

  clickSelect(e) {
    console.log(e);
    if (e.target.dataset.index === '1') {
      this.setData({
        tabIndx: e.target.dataset.index,
        show: false,
        sdfs: ''
      });
      this.sendSteps()
    } else if (e.target.dataset.index === '2') {
      this.setData({
        tabIndx: e.target.dataset.index,
        show: !this.data.show
      })
      // this.sendSteps(this.data.tabIndx)
    }
  },
  // 跳转到送达详情页面的函数
  sedDetailFun(e) {
    const encodeData = e.currentTarget.dataset.item.rwid
    wx.navigateTo({
      url: `/pages/zhuliSedTaskDetail/index?rwid=${encodeData}`
    })
    // const sdString = e.currentTarget.dataset.item
    // const sdPenson = e.currentTarget.dataset.sdpenson
    // // console.log('eccc',s);
    // const data = JSON.stringify(sdString)
    // const encodeData = encodeURIComponent(data)
    // wx.navigateTo({
    //   url: `/pages/zhuliSedTaskDetail/index?data=${encodeData}&sdPenson=${sdPenson}`
    // })
  },
  // 点击文书跳转
  zhuliWsPreview(e) {
    console.log(e);
    //  console.log;
    const ajid = e.currentTarget.dataset.item.ajid
    const wsid = e.currentTarget.dataset.item.id
    const fileName = e.currentTarget.dataset.item.wjmc
    wx.navigateTo({
      url: '/pages/zhuliPdfPre/index?wsid=' + wsid + '&fileName=' + fileName + '&ajid=' + ajid,
    })
  },
  // /按钮点击提示
  clickBtn() {
    wx.showToast({
      title: '功能暂未开放',
      icon: 'none',
      duration: 1000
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