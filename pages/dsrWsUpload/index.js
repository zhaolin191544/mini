// pages/yulanpdf/yulanpdf.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
var host = common.apiServer;
Page({
  /**
   * 页面的初始数据
   */
  data: {
    mediationId: '',
    sourceType: '',
    pageTitle: '',
    isPc: '', //初始化是手机端
    fileName: '',
    sqrChecked: false,
    dsrListArray: [],
    //代理人列表
    ygDlrListDate: [],
    //新增时长
    timeHourDateXz: '',
    //新增标识
    tjsc: '',
    currentDateRight: '',
    tjsjscPage: false,
    tjsjRight: false,
    time: '',
    //city
    mediationAddress: '',
    changeId: '',
    changePetitionCode: '',
    //回显的年月
    yearTime: '', //年
    monthTime: '', //月
    // 案件所有信息
    allPensonData: '',
    //地点类型
    mediationWay: '',
    activeIcon: '/static/images/gouxuan-icon-l.png',
    inactiveIcon: '/static/images/gouxuan-icon-b.png',
    petitionCode: '',
    checkedDefaultCheck: false,
    tokenDate: '',
    viewInfoDate: '',
    beiPensonDate: [],
    yuanPensonDate: [],
    pensonList: [],
    showTwo: '',
    changePop: '',
    timeIndexCity: '',
    date: '',
    timeIndex: '',
    timeIndexHour: '',
    checked: false,
    checkedTwo: true,
    checkedThrr: true,
    checkedFou: true,
    checkedSix: false,
    result: ['a', 'b'],
    show: false,
    fileList: [],
    platformPd: '',
    reloadFlag: '0'
  },
  choose(e) {

  },
  // upload
  wsUploadPc(e) {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['pdf'],
      success(res) {

        let fileList = _this.data.fileList
        fileList.push(res.tempFiles[0])
        _this.setData({
          fileList: fileList,
        })
      }
    })

    const _this = this
    // if (e.detail.file.type !=='file') {
    //   wx.showToast({
    //     title: '请上传pdf文件',
    //     icon:'error'
    //   })
    //   return
    // } else {
    //   let fileList = _this.data.fileList
    //   fileList.push(e.detail.file)
    //   _this.setData({
    //     fileList: fileList,
    //   })
    // }

  },
  uploadFileBtn(e) {

    const _this = this
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['pdf'],
      success(res) {
        let fileList = _this.data.fileList
        fileList.push(res.tempFiles[0])
        _this.setData({
          fileList: fileList,
        })
      }
    })
  },
  //全选按钮
  qxDsr() {
    let _this = this
    for (let i = 0; i < _this.data.beiPensonDate.length; i++) {
      _this.data.beiPensonDate[i].checked = true
      if (_this.data.beiPensonDate[i].dlrList && _this.data.beiPensonDate[i].dlrList.length > 0) {
        for (let j = 0; j < _this.data.beiPensonDate[i].dlrList.length; j++) {
          _this.data.beiPensonDate[i].dlrList[j].checked = true
        }
      }
    }
    for (let i = 0; i < _this.data.yuanPensonDate.length; i++) {
      _this.data.yuanPensonDate[i].checked = true
      if (_this.data.yuanPensonDate[i].dlrList && _this.data.yuanPensonDate[i].dlrList.length > 0) {
        for (let j = 0; j < _this.data.yuanPensonDate[i].dlrList.length; j++) {
          _this.data.yuanPensonDate[i].dlrList[j].checked = true
        }
      }
    }
    _this.setData({
      yuanPensonDate: _this.data.yuanPensonDate,
      beiPensonDate: _this.data.beiPensonDate
    })
  },

  timeChangeCity: function (e) {

    this.setData({
      timeIndexCity: e.detail.value
    });
  },

  onInput(event) {

    this.setData({
      currentDate: event.detail,
    });
  },

  onCloseshowTwo() {
    this.setData({
      showTwo: false
    });
    wx.reLaunch({
      url: '/pages/myPetition/index',
    })
  },
  //弹窗打开
  onChange(event) {

    const _this = this
    for (const item of _this.data.yuanPensonDate) {
      if (item.personCode === event.currentTarget.dataset.text.personCode) {
        item.checked = !item.checked;
      }
    }
    _this.setData({
      yuanPensonDate: _this.data.yuanPensonDate
    });
  },
  onChangeTwo(event) {
    this.setData({
      checkedTwo: event.detail
    });
  },
  onChangeThrr(event) {
    this.setData({
      checkedThrr: event.detail
    });
  },

  // 代理人
  onChangeFou(event) {
    const _this = this
    for (const item of _this.data.yuanPensonDate) {
      if (item.dlrList) {
        for (const dlrItem of item.dlrList) {
          if (dlrItem.personCode === event.currentTarget.dataset.text.personCode) {
            dlrItem.checked = !dlrItem.checked;
          }
        }
      }
    }
    _this.setData({
      yuanPensonDate: _this.data.yuanPensonDate
    });
  },

  onChangeSixYg(event) {
    const _this = this
    for (const item of _this.data.beiPensonDate) {
      if (item.personCode === event.currentTarget.dataset.text.personCode) {
        item.checked = !item.checked;
      }
    }
    _this.setData({
      beiPensonDate: _this.data.beiPensonDate
    });
  },
  onChangeSix(event) {
    const _this = this
    for (const item of _this.data.beiPensonDate) {
      if (item.dlrList) {
        for (const dlrItem of item.dlrList) {
          if (dlrItem.personCode === event.currentTarget.dataset.text.personCode) {
            dlrItem.checked = !dlrItem.checked;
          }
        }
      }
    }
    _this.setData({
      beiPensonDate: _this.data.beiPensonDate
    });
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    wx.setStorageSync('key', '2')
    // getAppAuthorizeSetting
    // getWindowInfo
    // getAppBaseInfo 

    const isPcDate = wx.getDeviceInfo()
    const _this = this
    _this.setData({
      changePop: true,
      isPc: isPcDate.platform,
      mediationId: options.mediationId,
      sourceType: options.sourceType,
      pageTitle: options.sourceType === 'tjjg' ? "上传调解笔录" : "上传签署文书"
    })
    const token = wx.getStorageSync('user')
    this.setData({
      viewInfoDate: options,
      tokenDate: token.sessionId
    })
    this.getPeosionList(options);
  },
  uploadFile(e) {
    wx.chooseMedia({
      count: '1',
      type: 'file',
      success: chooseResult => {

      }
    })
  },
  getPeosionList(options) {
    this.setData({
      viewInfoDate: options
    })
    const _this = this
    const reuqest = new sendRequest({
      petitionCode: options.petitionCode || this.data.changePetitionCode,
      id: options.id || this.data.changeId,
    })
    reuqest.send("a/xf/mediation/getSelectMediationDsrList", "POST", function (res) {
      const beiPenson = []
      const yuanPenson = []
      for (let i = 0; i < res?.length; i++) {
        var element = res[i];
        if (element.ssdw === '申请人') {
          yuanPenson.push(element)
        } else if (element.ssdw === "被申请人") {
          beiPenson.push(element)
        } else if (element.ssdw === '被告') {
          beiPenson.push(element)
        } else if (element.ssdw === '原告') {
          yuanPenson.push(element)
        }
      }
      _this.setData({
        pensonList: res || [],
        beiPensonDate: beiPenson || [],
        beiPensonDateDlr: beiPenson.dlrList || [],
        yuanPensonDate: yuanPenson || [],
        yuanPensonDateDlr: yuanPenson.dlrList || [],
        ygDlrListDate: dlrList || []
      })
      // 代理人筛选
      const dlrList = []
      for (let i = 0; i < _this.data.yuanPensonDate.length; i++) {
        const ele = _this.data.yuanPensonDate[i];
        if (ele.dlrList) {
          _this.data.ygDlrListDate.push(ele.dlrList)
        }
      }
    })
  },
  showPopupTwo: common.debounce(function () {
    const _this = this
    let mediationDsrList = '';
    [_this.data.beiPensonDate, _this.data.yuanPensonDate].forEach((array) => {
      array.forEach((item) => {
        if (item.checked == true || item.oaMediationDsr) {
          mediationDsrList = mediationDsrList + item.personCode + ','
        }
        if (item.dlrList) {
          for (const dlrItem of item.dlrList) {
            if (dlrItem.checked == true || dlrItem.oaMediationDsr) {
              mediationDsrList = mediationDsrList + dlrItem.personCode + ','
            }
          }
        }
      })
    })
    if (mediationDsrList) {
      mediationDsrList = mediationDsrList.substring(0, mediationDsrList.length - 1)
    }
    if (!mediationDsrList || mediationDsrList.length == 0) {
      // 报错
      wx.showToast({
        title: '请选择签署人员',
        icon: 'error'
      })
      return
    }
    for (let i = 0; i < _this.data.fileList.length; i++) {
      console.log(i, _this.data.fileList.length, i >= _this.data.fileList.length)
      console.log(_this.data.fileList[i],'22222222222上传',i);
      console.log(_this.data,'22222222222上传data',i);
      wx.uploadFile({
        url: common.apiServer + 'a/xf/fileSign/wxUploadSignFile',
        filePath: _this.data.fileList[i].path,
        header: {
          'x-token': _this.data.tokenDate,
          'content-Type': 'application/form-data'
        },
        name: 'file',
        formData: {
          bizType: _this.data.viewInfoDate.petitionCode,
          uploadType: 'all',
          personCodeStr: mediationDsrList,
          fileName: _this.data.fileList[i].name,
          isRecord: _this.data.sourceType === 'tjjg' ? '1' : '',
          mediationId: _this.data.mediationId
        },
        success: function (res) {
          let data = JSON.parse(res.data)
          if ((i + 1) >= _this.data.fileList.length) {
            if (res.statusCode == 200) {
              if (data.status == '0') {
                wx.showToast({
                  title: '上传成功',
                  icon: '',
                })
                wx.navigateBack()
                _this.setData({
                  savBollon: true
                })
              } else {
                wx.showToast({
                  title: data.reason,
                  icon: 'error',
                })
              }
            }
          }
        },
      })
    }
  }, 1000, true),

  uploadScDe(e) {
    let fileList = this.data.fileList
    fileList.splice(e.currentTarget.dataset.index, 1)
    this.setData({
      fileList: fileList
    })
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // this.showPopupTwo()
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