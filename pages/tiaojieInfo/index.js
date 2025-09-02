var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js');
Page({

  /**
   * 页面的初始数据
   */
  data: {
    mediationId: '',
    modalVisible: false,
    mediationWayTjdd: '',
    mediationDetails: undefined,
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
    cyrYg: [],
    cyrBg: [],
    show: false,
    oaMediationDsrList: [],
    icon: {
      normal: '/static/images/gouxuan-icon-l.png',
      active: '/static/images/gouxuan-icon-b.png'
    },
    showinfo: false,
    result: ['a', 'b'],
    letterProcessOption: '1', //调解结果
    banxinMode: '', // 当事人和解
    banxinComment: '', // 调解情况
    buttonInfo: '',
    dateLayerVisible: "",
    maxLength: 2000, // 最大字数限制  
    currentLength: 0, // 当前字数  
    buttons: ['联系不到当事人', '当事人撤回调解请求', '当事人明确表示不接受调解', '双方分歧较大且难以达成调解协议'], // 按钮文本数组  
    buttonsSuccess: ['当事人达成和解', '当事人撤诉'], // 按钮文本数组  
    mediationId: '',
    type: '',
    roleChange: '',
    mediationDetail: undefined,
    showMeeting: false,
    meetingTitle: '', //会议名称
    meetingCode: '', // 会议号
    userName: '',
    mettingType: '', //登录地位
    tjjgFile: [{}], //调解笔录文书列表
    errorTost: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  changeOffline() {
    const _this = this
    const data = JSON.stringify(_this.data.mediationDetail)
    const encodeData = encodeURIComponent(data)

    wx.navigateTo({
      url: `/pages/viewDetail/index?type=1&data=${encodeData}`
    })
  },
  changeXianxia() {
    const _this = this
    const data = JSON.stringify(_this.data.mediationDetail)
    const encodeData = encodeURIComponent(data)
    wx.navigateTo({
      url: `/pages/viewDetail/index?type=2&data=${encodeData}`,
    })
  },
  onLoad(options) {
    const user = wx.getStorageSync('user')
    const userTypeName = user.type == 0 ? '调解员' : '当事人'
    const mettingAll = userTypeName + '-' + user.name
    this.setData({
      mediationId: options.id,
      type: options.type,
      roleChange: user.type,
      userName: user.name,
      meetingTitle: mettingAll,
      mettingType: user.type == 0 ? '调解员' : '当事人',
      tokenDateList: user.sessionId
    })
  },
  // 获取调解记录详情
  getQueryMediationDetail() {
    let _this = this
    let reuqest = new sendRequest({
      mediationId: _this.data.mediationId
    })
    reuqest.send("a/xf/mediation/queryMediationDetail", "POST", function (res) {
      _this.setData({
        mediationDetail: res ? res : [],
        oaMediationDsrList: res.oaMediation?.oaMediationDsrList,
        mediationWayTjdd: res.oaMediation?.mediationWay,
        meetingCode: res.oaMediation?.meetingCode,
        mediationId: res.oaMediation?.id
      })
      _this.wsList();
      const cyrYg = []
      const cyrBg = []
      const ygDlyList = []
      const bgDlyList = []
      for (let index = 0; index < _this.data.oaMediationDsrList?.length; index++) {
        const element = _this.data.oaMediationDsrList[index];
        if (element.personType !== '2' || element.containDlrFlag == 0) {
          if (element.ssdw === '申请人' || element.ssdw === '原告') {
            cyrYg.push(element)
          } else {
            cyrBg.push(element)
          }
        }
      }
      _this.setData({
        cyrYg: cyrYg,
        cyrBg: cyrBg
      })
    });
  },
  handleClick: function (e) {
    const item = e.currentTarget.dataset.item
    this.setData({
      banxinMode: item,

    })
  },
  stripHTML: function (html) {
    var tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  },
  toggleButtonColor: function (e) {
    this.setData({
      button1Active: !this.data.button1Active,
      button2Active: false,
      buttonInfoDate: e._relatedInfo.anchorTargetText
    });
  },
  toggleButtonColor2: function (e) {
    this.setData({
      button2Active: !this.data.button2Active,
      button1Active: false,
      buttonInfo: e._relatedInfo.anchorTargetText
    });
  },
  handleChange(event) {
    const value = event.detail;
    this.setData({
      letterProcessOption: value,
      banxinMode: ''
    });
  },
  onChange(event) {
    this.setData({
      result: event.detail
    });
  },
  showPopupQingkuang() {
    let _this = this
    _this.setData({
      showinfo: true,
      letterProcessOption: _this.data.mediationDetail.oaMediation.letterProcessOption ? _this.data.mediationDetail.oaMediation.letterProcessOption : '1',
      banxinComment: _this.data.mediationDetail.oaMediation.banxinComment ? _this.data.mediationDetail.oaMediation.banxinComment : '',
      banxinMode: _this.data.mediationDetail.oaMediation.banxinMode ? _this.data.mediationDetail.oaMediation.banxinMode : '',
    });
    this.wsList()
  },
  onClose() {
    this.setData({
      showinfo: false
    });
  },
  onCloseMeeting() {
    this.setData({
      showMeeting: false
    });
  },
  wsList() {
    const _this = this
    let obj = {
      showFolder: 0,
      petitionCode: _this.data.mediationDetail?.petitionCode,
      mediationId: this.data.mediationId
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/oaFilemanager/findAjFileList", "POST", function (res) {
 
      

      const tjblList = ( res instanceof Array ) && res.filter((i) => !!(+i.isRecord));
      console.log(res, '文书列表', tjblList);

      _this.setData({
        tjjgFile: tjblList,
      })
    })
  },
  uploadFileTjqk() {
    const _this = this
    wx.chooseMessageFile({
      count: 1,
      type: 'all',
      extension: ['doc', 'docx', 'xls', 'xlsx', 'pdf'],
      success(res) {
        console.log('33333', res);
        wx.uploadFile({
          url: common.apiServer + 'a/file/oa/uploadAndSaveBiz',
          filePath: res.tempFiles[0].path,
          header: {
            'x-token': _this.data.tokenDateList,
            'content-Type': 'application/form-data'
          },
          name: 'file',
          formData: {
            bizType: _this.data.mediationDetail.petitionCode,
            uploadType: 'all',
            fileName: res.tempFiles[0].name,
          },
          success: function (res) {
            if (res.statusCode) {
              wx.showToast({
                title: '上传成功',
                icon: 'success'
              })
            }
            _this.wsList()
          },
          fail: function (error) {
            wx.showToast({
              title: '上传失败',
              icon: ''
            })
          },
        })
      },
    })
  },

  delBluFile(e) {
    const _this = this
    const delId = e.currentTarget.dataset.item
    const deletable = e.currentTarget.dataset.deletable
    try {
      let obj = {
        ids: delId
      }
      if (deletable == false) {
        wx.showToast({
          title: '无权限删除',
          icon: 'none'
        })
      } else {
        let request = new sendRequest(obj)
        request.send("a/oaFilemanager/wxDeleteFile", "POST", function (res) {
          if (res) {
            _this.wsList()
          }
          wx.showToast({
            title: res,
            icon: 'none'
          })
        })
      }

    } catch (error) {
      wx.showToast({
        title: error,
      })
    }
  },
  tjblPdfPre(e) {
    const tjblPdfData = e.currentTarget.dataset.item
    const fileName = tjblPdfData.name
    const url = tjblPdfData.url
    const fileId = tjblPdfData.id
    const petition = this.data.mediationDetail.petitionCode
    wx.navigateTo({
      url: '/pages/dsrTjFile/index?fileName=' + fileName + '&url=' + url + '&fileId=' + fileId + '&petition=' + petition,
    })
  },
  // 保存会议号
  saveMeeting() {
    let _this = this
    let obj = {
      id: _this.data.mediationId,
      meetingCode: _this.data.meetingCode
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/mediation/saveMeetInfo", "POST", function (res) {
      if (res) {
        wx.showModal({
          title: '保存腾讯会议成功！',
          icon: "none",
          duration: 2000
        })
        _this.setData({
          meetingCode: _this.data.meetingCode
        })
      }
    })
  },
  // 跳转腾讯会议
  handleClickEntry() {
    const meetingCode = this.data.meetingCode //会议码
    const channel = 'e助手'; // 来源渠道
    const password = ''
    const mettingAll = this.data.meetingTitle
    this.setData({
      meetingTitle: mettingAll
    })
    const nickname = encodeURIComponent(this.data.meetingTitle)
    wx.navigateToMiniProgram({
      appId: 'wx33fd6cdc62520063',
      path: `pages/index/index?chn=${channel}&code=${meetingCode}&pwd=${password}&nm=${nickname}`,
      extraData: {},
      envVersion: 'release',
      success(res) {

      },
      fail(err) {

      }
    })
  },
  onMeetingCode(e) {
    let value = e.detail.value.replace(/\D/g, '')
    this.setData({
      meetingCode: value
    });
  },
  // 复制会议号
  onCopyClick() {
    let _this = this
    wx.setClipboardData({
      data: _this.data.meetingCode,
      success: function () {
        wx.getClipboardData({
          success: function (res) {}
        })
      }
    })
  },
  handleReserve() {
    this.setData({
      showMeeting: true
    });
  },
  changeBtn() {
    wx.reLaunch({
      url: '/pages/yulanpdf/yulanpdf',
    })
  },

  //提交调解结果
  handleSubmit() {
    let _this = this
    if (!_this.data.banxinMode ||
      !_this.data.letterProcessOption) {
      wx.showToast({
        title: '调查结果、结案方式、调解情况、不能为空!',
        icon: "none"
      })
      return false
    } else if (!_this.data.banxinComment && _this.data.tjjgFile == 0) {
      _this.setData({
        errorTost: true
      })
      setTimeout(() => {
        _this.setData({
          errorTost: false
        })
      }, 2000);
      return
    }
    let obj = {
      id: _this.data.mediationId,
      banxinMode: _this.data.banxinMode,
      banxinComment: _this.data.banxinComment || '',
      letterProcessOption: _this.data.letterProcessOption
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/mediation/saveMediationResult", "POST", function (res) {
      if (res == '0') {
        wx.showToast({
          title: '保存调解成功！',
          icon: "none"
        })
        _this.setData({
          showinfo: false
        })
        _this.getQueryMediationDetail()
      }
    })
  },
  handleInput(e) {
    this.setData({
      banxinComment: e.detail.value,
      currentLength: e.detail.cursor
    })
  },
  clearRichText() {
    this.setData({
      banxinMode: '',
      banxinComment: '',
      letterProcessOption: '',
      currentLength: 0
    })
  },

  cancelFoot() {
    this.setData({
      modalVisible: true
    })
  },
  resetConfirm() {
    let _this = this
    let reuqest = new sendRequest({
      id: _this.data.mediationId
    })
    reuqest.send("a/xf/mediation/cancelMediation", "POST", function (res) {
      if (res == '0') {
        wx.navigateBack()
        setTimeout(() => {
          wx.showToast({
            title: '撤销成功!',
            icon: "none"
          })
        }, 1000);
      } else {
        wx.showToast({
          title: res,
          icon: "none"
        })
      }
    });
  },
  onShow() {
    this.getQueryMediationDetail();
    this.setData({
      showMeeting: false
    });
  }
})