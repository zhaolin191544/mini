// pages/tjCondition/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    spId:'',
    ajType:'',
    radio: '1',
    petitionStatus: '',
    mediationDetail: undefined,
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
    cyrYg: [],
    cyrBg: [],
    petitionCode: '',
    clerk: '', // 调解员
    dept: '', // 领导
    icon: {
      normal: '/static/images/gouxuan-icon-l.png',
      active: '/static/images/gouxuan-icon-b.png'
    },
    showSpPop: false,
    showSpPopXq: false,
    reviewResult: '',
    banjieComment: ''
  },
  // 获取调解记录详情
  getQueryMediationDetail() {
    let _this = this
    let reuqest = new sendRequest({
      petitionCode: _this.data.petitionCode
    })

    reuqest.send("a/xf/oaPetition/wxGetAjDetail", "POST", function (res) {
      _this.setData({
        mediationDetail: res ? res : {}
      })

    });
  },
  onCloseSpXq() {
    this.setData({
      showSpPopXq: false
    })
  },
  // 审批弹窗详情
  handleSpPopXq() {
    this.setData({
      showSpPopXq: true
    })
  },
  onCloseSp() {
    this.setData({
      showSpPop: false
    })
  },
  // 审批弹窗详情
  handleSpPop() {
    this.setData({
      showSpPop: true
    })
  },
  handleInput(e) {
    this.setData({
      banjieComment: e.detail.value,
    })
  },
  handleChange(event) {
    const value = event.detail;
    this.setData({
      reviewResult: value,
    });
  },
  handleSubmit() {
    let _this = this
    if (!_this.data.reviewResult || !_this.data.banjieComment) {
      wx.showToast({
        title: '审批结果、审批意见、不能为空!',
        icon: "none"
      })
      return false;
    }
    const auditResult = _this.data.reviewResult == '2' ? 0 : +_this.data.reviewResult
    const payload = {
      id: _this.data.spId, //案件id
      type: _this.data.ajType, //案件类型
      opinion: _this.data.banjieComment, //审批意见
      auditResult //审批是否同意 1同意 0不同意
    }
    let reuqest = new sendRequest(payload)
    reuqest.send("a/xf/xfOaAudit/wxAudit", "POST", function (res) {
      _this.setData({
        showSpPop: false,
      })
      _this.getQueryMediationDetail()
    })

    // let obj = {
    //   petitionCode: _this.data.mediationDetail.petitionCode,
    //   'oaBanxin.banxinCode': _this.data.mediationDetail.oaBanxin.banxinCode,
    //   'oaBanxin.reviewResult': _this.data.reviewResult,
    //   'oaBanxin.banjieComment': _this.data.banjieComment
    // }
    // let reuqest = new sendRequest(obj)
    // reuqest.send("a/xf/oaPetition/wxReview", "POST", function (res) {
    //     wx.showToast({
    //       title: '保存调解成功！',
    //       icon: "none"
    //     })
    //     _this.setData({
    //       showSpPop: false,
    //     })
    //     _this.getQueryMediationDetail()
    // })
  },
  onChange(e) {

    this.setData({
      radio: e.detail
    })
  },
  onChangeResult(e) {

    this.setData({
      radioResult: e.detail
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const user = wx.getStorageSync('user')
    for (let i = 0; i < user.roles?.length; i++) {
      if (user.roles[i] === 'clerk') {
        this.data.clerk = user.roles[i]
      }
      if (user.roles[i] === 'dept') {
        this.data.dept = user.roles[i]
      }
    }
    this.setData({
      petitionCode: options.code,
      clerk: this.data.clerk,
      dept: this.data.dept,
      spId: options.id ?? '',
      ajType: options.type ?? ''
    })
    this.getQueryMediationDetail()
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