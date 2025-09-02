// pages/mytest/index.js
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
    uploadPenson: '',
    activeKey: ['1', '2'],
    isBack: false,
    sltzhSlice: [],
    pensonList: [],
    expanded: false,
    displayedItems: [],
    folderId: '',
    openChange: true,
    diaplayData: [],
    openMessage: '批量删除',
    toggleMessage: '退出删除',
    fileCount: '',
    firstDlr: '',
    selectIndex: 0,
    dlr_dsr_list: [],
    signColor: {

      0: '#ea3323',
      1: '#41c88b',
    },
    dlrColor: {
      0: '#ff4d4f',
      1: '#41c88b',
    },
    // 材料笔录
    lianFile: '',
    newLianFile: '',
    //角色区分
    roleChange: '',
    // tjdtInformation: '',
    pageNo: 1,
    pageSize: 20,
    isLoading: false,
    tjdtDate: [],
    currentDateRight: '',
    sltzh: [],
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
    timeIndexSc: '',
    tjsjsc: false,
    currentDateTjsjLeft: new Date().getTime(),
    tjsjLeft: false,
    dsrlx: '',
    ajzlList: '',
    dsrYgList: '',
    dsrBgList: '',
    dlrList: '',
    yuanPensonDate: '',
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
    mediationDetail: {},
    // 
    // dlrList,
    sqjanPop: false,
    DialogShow: false,
    bgc: '',
    mediationWay: '',
    timeIndexs: '',
    beiPensonListDate: [],
    yuanPensonListDate: [],
    tokenDateList: '',
    open: true,
    activeIcon: '/static/images/gouxuan-icon-b.png',
    inactiveIcon: '/static/images/gouxuan-icon-l@2x.png',
    opneOn: true,
    openTw: 'false',
    openTwDl: 'false',
    resultThrr: '',
    date: '',
    timeIndex: 0,
    times: ['', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    timeHour: ['30分钟', '1小时', '1小时30分钟', '2小时', '2小时30分钟', '3小时', '3小时30分钟', '4小时'],
    show: false,
    shows: false,
    modalVisible: false,
    locations: ['北京', '上海', '广州', '深圳'],
    locationIndex: 0,
    icon: {
      normal: '/static/images/gouxuan-icon-l.png',
      active: '/static/images/gouxuan-icon-b.png'
    },
    show: false,
    activeButton: '', // 当前激活的按钮名称  
    // 控制信息框是否展开
    isExpandedTwo: false, // 控制信息框是否展开
    isExpandedDetail: false, // 控制信息框是否展开
    isExpandedDetailTree: false, // 控制信息框是否展开
    isExpandedDetailFour: false, // 控制信息框是否展开
    isExpandedDetailSslu: false, // 控制事实与理由框是否展开
    activeName: [],
    nbFrontColor: '#000000',
    nbBackgroundColor: '#ffffff',
    active: 0,
    actives: 1,
    petitionCode: '', // 案件code
    steps: [{
        text: '2023-12-12 12:12:00',
        id: '1',
        desc: '调解员刘英提醒您的视频调解已开始，请尽快加入视频调解 ',
        info: '加入视频'
      },
      {
        id: '2',
        text: '2024-04-12 13:12:01',
        desc: '调解员刘英提醒您的视频调解已开始，请尽快加入视频调解 ',
        info: '查看'
      },

    ],
    //立案file
    timeSelect: [],
    materList: [],
    //案件详情
    petitionCodeList: undefined,
    dsrInfo: ['', ''],
    activeNames: ['1', '2'],
    currentTab: 1, // 当前激活的tab索引
    xaingqingInfo: '',
    tjdtPetitionCode: '',
    applyRecords: '', // 调解记录列表,
    caseClosedList: '',
    backgroundImage: '/static/images/1-shouye-icon-b.png',
    isTjTrue: true,
    isElosed: false,
    showSpPop: false,
    spDetail: {},
    userName: '',
    scCurrntDate: '', //文件上传时间
    resultB: '',
    isExpanded: false, // 是否展开
    isExpandedSsly: false, // 事实与理由是否展开
    tjjgFile: [],
    sqLstData: '' //申请参数携带
  },

  toggleExpandSsQu: function () {
    this.setData({
      isExpanded: !this.data.isExpanded
    });
  },
  toggleExpandSsLy: function () {
    this.setData({
      isExpandedSsly: !this.data.isExpandedSsly
    });
  },
  // 文书列表
  wsList() {
    const _this = this
    let obj = {
      showFolder: 1,
      petitionCode: _this.data.petitionCodeList?.petitionCode,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/oaFilemanager/findFileListByClerk", "POST", function (res) {
      console.log('eeeeeee', res);
      let wsListData;
      if (res && res.length && (res instanceof Array)) {
        wsListData = res.map((i) => {
          let newChidren;
          if (i.children?.length) {
            newChidren = i.children.map((v) => {
              return Object.assign(v, {
                checked: false
              })
            })
          }
          i.children = newChidren;
          return i;
        })
      }
      console.log('eeeeeee', res, '--------', wsListData);
      _this.setData({
        tjjgFile: wsListData,
      })
    })
  },
  xxtjZhuanHuan(event) {
    this.setData({
      mediationWay: event.target.dataset.change
    })
  },
  sptjZhuanHuan(event) {
    this.setData({
      mediationWay: event.target.dataset.change
    })
  },
  // 
  onInputTjsjLeft(event) {
    const timestamp = event.detail
    if (typeof timestamp === 'number') {
      let date = new Date(timestamp);
      let formattedDate = this.formatDate(date);
      this.setData({
        date: formattedDate,
        tjsjLeft: false
      });
    } else {
      this.setData({
        date: timestamp,
        tjsjLeft: false
      });
    }
  },
  onInputTjsjRight(event) {

    this.setData({
      timeIndex: event.detail,
      tjsjRight: false
    })
  },

  //时长修改，
  coverTimeInterval(timeInterval) {
    const regex = /^(?:(\d+)小时)?((\d+)分钟)?$/
    const match = timeInterval.match(regex)
    if (match) {
      const hours = match[1] ? parseInt(match[1], 10) : 0;
      const minutes = parseInt(match[2], 10)
      const totalMinutes = hours * 60 + minutes || hours * 60
      return totalMinutes
    } else {
      throw new Error('格式错误，请检查')
    }
  },
  onInputTjsjRightSc(event) {
    this.setData({
      timeIndexSc: event.detail.value,
      tjsjsc: false
    })
  },

  formatDate(date) {
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, '0');
    let day = String(date.getDate()).padStart(2, '0');
    let hours = String(date.getHours()).padStart(2, '0');
    let minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} `;
  },
  timeChangeCity: function (e) {
    this.setData({
      timeIndexCity: e.detail.value
    });
  },
  onChangeSixData(event) {
    const _this = this
    this.setData({
      openTwYg: event.detail
    })
    for (const item of _this.data.yuanPensonDate) {
      if (item.personCode === event.currentTarget.dataset.text.personCode) {
        item.checked = !item.checked;
      }
    }
    _this.setData({
      yuanPensonDate: _this.data.yuanPensonDate
    });
  },
  clearRichText() {
    this.setData({
      banxinMode: '',
      banxinComment: '',
      letterProcessOption: '',
      currentLength: 0
    })
  },
  handleInput(e) {
    this.setData({
      banxinComment: e.detail.value,
      currentLength: e.detail.cursor
    })
  },
  handleClick: function (e) {
    const item = e.currentTarget.dataset.item;
    this.setData({
      banxinMode: item,
    });
  },
  handleChange(event) {
    const value = event.detail;
    this.setData({
      letterProcessOption: value,
      banxinMode: ''
    });
  },
  // 审批弹窗详情
  handleSpPop(e) {
    this.setData({
      spDetail: e.currentTarget.dataset.item,
      showSpPop: true
    })
  },
  handelLinkTj(e) {
    let banxinCode = e.currentTarget.dataset.item.banxinCode
    let code = e.currentTarget.dataset.item.petitionCode.petitionCode
    wx.navigateTo({
      url: `../tjRecord/index?code=${code}&banxinCode=${banxinCode}`,
    })
  },
  onCloseSp() {
    this.setData({
      showSpPop: false
    })
  },
  onClosePop() {
    this.setData({
      showSpPop: false
    })
  },
  onCloseTj() {
    this.setData({
      showinfo: false
    })
  },
  sqjaBtnPop() {
    let _this = this
    for (let i = 0; i < _this.data.applyRecords.length; i++) {
      if (!_this.data.applyRecords[i].oaMediation.letterProcessOption) {
        wx.showToast({
          title: '存在未调解记录，不能申请结案',
          duration: 1500,
          icon: "none"
        })
        return
      }
    }
    this.setData({
      showinfo: true,
      letterProcessOption: this.data.sqLstData.oaMediation.letterProcessOption,
      banxinMode: this.data.sqLstData.oaMediation.banxinMode,
      banxinComment: this.data.sqLstData.oaMediation.banxinComment
    })
    this.xiangqingInfo(this.data.petitionCode);
    this.wsList();
  },
  showDialog() {
    this.setData({
      DialogShow: true,
    });
  },
  onClose() {
    this.setData({
      DialogShow: false,
    });
  },
  onCloseSq() {
    this.setData({
      sqjanPop: false,
    });
  },
  // 文书上传
  uploadFileTjqk() {
    const _this = this
    console.log(' _this.data.petitionCode,', _this.data.tokenDateList, );

    wx.chooseMessageFile({
      count: 1,
      type: 'all',
      extension: ['doc', 'docx', 'xls', 'xlsx', 'pdf'],
      success(res) {
        wx.uploadFile({
          url: common.apiServer + 'a/file/oa/uploadAndSaveBiz',
          filePath: res.tempFiles[0].path,
          header: {
            'x-token': _this.data.tokenDateList,
            'content-Type': 'application/form-data'
          },
          name: 'file',
          formData: {
            bizType: _this.data.petitionCode,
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
  // 文书删除
  delBluFile(e) {
    const _this = this
    const delId = e.currentTarget.dataset.item
    const deletable = e.currentTarget.dataset.deletable
    try {
      let obj = {
        ids: delId
      }
      let request = new sendRequest(obj)
      if (deletable == false) {
        wx.showToast({
          title: '无权限删除',
          icon: 'none'
        })
      } else {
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
  confirm() {
    // 确认操作  
    wx.showToast({
      title: '22',
      icon: 'success',
      duration: 2000
    });
    this.onClose(); // 可以选择关闭Dialog  
  },
  onChangesTwoDai(e) {
    this.setData({
      resultTwoDai: e.detail
    })
  },
  onChangesTwoXia(e) {

    this.setData({
      resultThrr: e.detail
    })
    const _this = this
    for (const item of _this.data.yuanPensonListDate) {
      for (const ele of item.dlrList) {
        if (ele.personCode === e.currentTarget.dataset.change) {
          ele.dlrList.checked = !ele.checked;

        }
      }
    }
    _this.setData({
      yuanPensonListDate: _this.data.yuanPensonListDate
    });
  },
  onChangesTwoXiaOth(e) {
    this.setData({
      resultThrrOth: e.detail
    })
  },
  onChangeSixOpenTw(event) {

    this.setData({
      openTw: event.detail
    })

    const _this = this
    for (const item of _this.data.beiPensonListDate) {
      if (item.personCode === event.currentTarget.dataset.text.personCode) {
        item.checked = !item.checked;

      }
    }
    _this.setData({
      beiPensonListDate: _this.data.beiPensonListDate
    });

  },
  //提交调解结果
  handleSubmit() {
    let _this = this
    if (!_this.data.isTjTrue) {
      return false
    }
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
      petitionCode: _this.data.petitionCode,
      'oaBanxin.banxinMode': _this.data.banxinMode,
      'oaBanxin.banxinComment': _this.data.banxinComment,
      'oaBanxin.letterProcessOption': _this.data.letterProcessOption
    }
    let reuqest = new sendRequest(obj)
    _this.setData({
      isTjTrue: false
    })
    reuqest.send("a/xf/oaPetition/wxClerkSubmit", "POST", function (res) {
      wx.showToast({
        title: '保存调解成功！',
        icon: "none"
      })
      _this.setData({
        showinfo: false,
        isTjTrue: true
      })
      _this.getQueryAjMediationPage()
      _this.getWxGetBanxinPage()
    })
  },

  //全选
  onChangeSixOpenTwYg(event) {

    this.setData({
      openTwYg: event.detail
    })

    const _this = this
    for (const item of _this.data.yuanPensonListDate) {
      if (item.personCode === event.currentTarget.dataset.text.personCode) {
        item.checked = !item.checked;

      }
    }
    _this.setData({
      yuanPensonListDate: _this.data.yuanPensonListDate
    });

  },
  qxCheckbox(e) {
    this.setData({
      openTwYg: !true
    })
  },
  onChangesTwo(event) {
    this.setData({
      openTwDl: event.detail
    })
  },
  onChangesTwoGli(event) {
    console.log('33333333', event);
    if (event.currentTarget.dataset.text.signStatus == 1) {
      wx.showToast({
        title: '已签署不能删除',
        icon: 'none'
      })
      return
    } else if (event.currentTarget.dataset.text.deletable == false) {
      wx.showToast({
        title: '无权限删除',
        icon: 'none'
      })
      return
    }
    const dataset = event.currentTarget.dataset.text;
    const newTjjgFile = this.data.tjjgFile.map((i) => {
      let newChidren;
      if (i.children?.length) {
        newChidren = i.children.map((v, i) => {
          console.log(dataset, v, i);
          if (dataset.id === v.id) {
            return Object.assign(v, {
              checked: event.detail
            })
          } else {
            return Object.assign(v, {
              checked: v.checked
            })
          }

        })
      }
      i.children = newChidren;
      return i;
    })

    this.setData({
      tjjgFile: newTjjgFile
    })

    // const _this = this

    // if (_this.data.openIndex == 1) {
    //   for (const item of _this.data.newLianFile) {
    //     if (item.children) {
    //       for (const el of item.children) {
    //         if (el.id === event.currentTarget.dataset.text.id) {
    //           el.checked = !el.checked;
    //         }
    //       }
    //     }
    //   }
    // } else {
    //   for (const item of _this.data.lianFile) {
    //     if (item.children) {
    //       for (const el of item.children) {
    //         if (el.id === event.currentTarget.dataset.text.id) {
    //           el.checked = !el.checked;
    //         }
    //       }
    //     }
    //   }
    // }
    // _this.setData({
    //   lianFile: _this.data.lianFile,
    //   newLianFile: _this.data.newLianFile,
    // });

  },
  onChangeSixOpneOn(e) {
    this.setData({
      opneOn: e.detail
    })
  },
  bindDateChange: function (e) {
    this.setData({
      tjsjLeft: true,
    });
  },
  tjsjLeftLeft() {
    this.setData({
      tjsjLeft: false,
    });
  },
  bindTimeChange: function (e) {
    this.setData({
      tjsjRight: true,
      timeIndex: e.detail.value
    });
  },
  tjsjLeftRight() {
    this.setData({
      tjsjRight: false,
    })
  },
  bindTimeChangeCity: function (e) {
    this.setData({
      timeIndexCity: e.detail.value
    });
  },
  bindTimeChanges: function (e) {

    this.setData({
      tjsjsc: true,
      timeIndexs: e.detail.value
    });
  },
  showPopups() {

    this.setData({
      show: true
    });
  },
  viewTiao() {

    wx.navigateTo({
      url: '/pages/viewDetail/index',
    })
  },
  showPopupViow() {

    wx.navigateTo({
      url: '/pages/tiaojieInfo/index',
    })
  },
  noShowPopupViow() {
    this.setData({
      shows: false
    });
  },
  //
  onLoad(options) {
    const currentDate = new Date().toISOString().substring(0, 10)
    this.upadataCurrentTiem();
    this.required(options.petitionCode)
    const token = wx.getStorageSync('user')
    this.setData({
      scCurrntDate: currentDate,
      displayedItems: this.data.pensonList?.slice(1, 4),
      xaingqingInfo: options.petitionCode,
      tokenDateList: token.sessionId,
      userName: token.name,
      petitionCode: options.petitionCode,
      roleChange: token.type,
      sltzhSlice: this.data.sltzh.slice(0, 2),
      userType: token.type == '2' ? '当事人' : '调解员'
    })
  },
  fileCount(code) {
    const _this = this
    let obj = {
      petitionCode: code,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/fileSign/wxDqsFileCount", "POST", function (res) {
      _this.setData({
        fileCount: res
      })
    })
  },
  //调解动态
  tjDtRequest(code) {
    const _this = this
    const reuqest = new sendRequest({
      petitionCode: code || '',
      pageNo: this.data.pageNo,
      pageSize: this.data.pageSize,
    })
    reuqest.send("a/xf/mediation/getLogPage", "POST", function (res) {
      const getLogPageList = res.list
      let processedIds = {}
      const tjdtStep = res.list.map((element) => {
        if (element.opType == 13) {
          if (!processedIds[element.bizId]) {
            processedIds[element.bizId] = true
            return {
              text: element.createDate,
              id: element.id,
              desc: element.opTitle,
              info: '加入视频',
              meetingCode: element.oaMediation?.meetingCode ? element.oaMediation.meetingCode : '',
              bizId: element.bizId,
            }
          } else {
            return {
              text: element.createDate,
              id: element.id,
              desc: element.opTitle,
              bizId: element.bizId,
              info: '加入视频',
            }
          }
        } else if (element.opType == 12) {
          return {
            text: element.createDate,
            id: element.id,
            bizId: element.bizId,
            desc: element.opTitle,
            info: '进入调解',
          }
        } else {
          return {
            text: element.createDate,
            id: element.id,
            bizId: element.bizId,
            desc: element.opTitle,
            ...element,
          }
        }
      })
      if (getLogPageList.length > 0) {
        _this.setData({
          tjdtDate: [..._this.data.tjdtDate, ...tjdtStep],
          pageNo: _this.data.pageNo + 1,
        });
      }
    })
  },
  //时间更新
  upadataCurrentTiem() {
    const now = new Date();
    const hour = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const secon = String(now.getSeconds()).padStart(2, '0')
    const gormattedTime = `${hour}:${minutes}:${secon}`
    this.setData({
      currentDateRight: gormattedTime
    })
  },
  showPopupSp(e) {

    this.setData({
      // show: true,
      mediationWay: e.target.dataset.type
    });
    this.required()
  },
  showPopup(e) {
    if (this.data.mediationWay === '1') {
      this.setData({
        bgc: 'red',
        bgcs: '#fff'
      })
    }
    this.setData({
      // show: true,
      mediationWay: e.target.dataset.type
    });
    this.required()

  },
  //请求发送
  required(code) {
    const _this = this
    const reuqest = new sendRequest({
      petitionCode: code,
    })
    reuqest.send("a/xf/mediation/getSelectMediationDsrList", "POST", function (res) {
      const beiPensonList = []
      const yuanPensonList = []
      for (let i = 0; i < res?.length; i++) {
        var element = res[i];
        if (element.ssdw === '申请人') {
          yuanPensonList.push(element)
        } else if (element.ssdw === "被申请人") {
          beiPensonList.push(element)
        } else if (element.ssdw === '被告') {
          beiPensonList.push(element)
        } else if (element.ssdw === '原告') {
          yuanPensonList.push(element)
        }
      }
      _this.setData({
        pensonList: res,
        displayedItems: res?.slice(0, 3),
        beiPensonListDate: beiPensonList,
        yuanPensonListDate: yuanPensonList,
      })
    })
  },

  toggleExpand() {
    const {
      expanded,
      pensonList
    } = this.data
    let newDisplayedItems = []
    newDisplayedItems = pensonList?.slice(0, 3)
    this.setData({
      expanded: !expanded,
      displayedItems: newDisplayedItems
    })
  },
  noShowPopupClose() {
    this.setData({
      show: false
    });
  },
  dialogConfirm() {
    this.data.date = ''
  },
  tjsjLeftRightSc() {
    this.setData({
      tjsjsc: false
    })
  },
  noShowPopup() {
    const _this = this
    let result = [];
    [_this.data.beiPensonListDate, _this.data.yuanPensonListDate].forEach((array) => {
      array.forEach((item) => {
        if (item.checked == true) {
          result.push(item)
        }
      })
    })
    let newObjArray = result.map(obj => {
      let newObj = {
        personCode: obj.personCode,
        personName: obj.personName,
        getStatus: obj.getStatus,
        status: obj.checked == true ? '0' : '1'
      };
      return newObj;

    })
    wx.request({
      url: host + 'a/xf/mediation/saveMediation',
      method: 'POST',
      header: {
        'content-type': 'application/json',
        'x-token': _this.data.tokenDateList
      },
      data: {
        petitionCode: _this.data.xaingqingInfo || '',
        mediationTime: _this.data.date + ' ' + _this.data.timeIndex + ':00' || '',
        mediationDuration: _this.coverTimeInterval(_this.data.timeIndexSc),
        mediationWay: _this.data.mediationWay,
        oaMediationDsrList: newObjArray,
        mediationAddress: _this.data.timeIndexCity || ''
      },
      success(res) {
        if (res.data.status === '0') {
          _this.setData({
            DialogShow: true,
            show: true,
            timeIndexSc: '',
            timeIndex: '',
            timeIndexCity: '',
            date: '',
          })
          _this.getQueryAjMediationPage()
        } else {
          wx.showToast({
            title: '保存失败:已结案',
            icon: 'error'
          })
        }
        // res.data.result--返回的id用于修改
      },
    })

  },
  //切换
  onChangeTj(event) {
    let _this = this
    let name = event.detail.title
    switch (name) {
      case '调解记录':
        _this.getQueryAjMediationPage()
        _this.getWxGetBanxinPage()
        break
      default:
    }
  },
  // 获取调解记录列表
  getQueryAjMediationPage() {
    let _this = this
    let obj = {
      petitionCode: _this.data.petitionCode,
      'oaMediation.queryType': _this.data.roleChange === '0' ? 0 : '',
      pageSize: 100
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/mediation/queryAjMediationPage", "POST", function (res) {
      console.log('55555', res.list[res.list.length - 1]);
      const list = res?.list
      _this.setData({
        applyRecords: res ? res.list : [],
        sqLstData: res.list[res.list.length - 1]
      })
    });
  },
  // 获取结案审批记录列表
  getWxGetBanxinPage() {
    let _this = this
    let obj = {
      petitionCode: _this.data.petitionCode,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/oaPetition/wxGetBanxinPage", "POST", function (res) {
      _this.setData({
        caseClosedList: res ? res.list : []
      })
    });
  },
  handleLink(e) {
    let id = e.currentTarget.dataset.item.oaMediation.id
    let type = e.currentTarget.dataset.item.oaMediation.mediationWay
    wx.navigateTo({
      url: '../tiaojieInfo/index?id=' + id + '&type=' + type + '',
    })
  },
  // 
  noShowPopupBtn() {
    this.setData({
      show: false
    });
  },

  onClose() {
    this.setData({
      show: false
    });
  },
  showModal: function () {
    this.setData({
      modalVisible: true,
    });
  },

  showPopupLanguage() {

    this.setData({
      showlan: true
    });
  },

  onClose() {
    this.setData({
      show: false
    });
  },
  onCloses() {
    this.setData({
      showlan: false
    });
  },
  deleteModal() {
    wx.showModal({
      title: '删除留言',
      content: '确定删除此信息吗？',
      complete: (res) => {
        if (res.cancel) {
          wx.showToast({
            title: '已取消删除',
          })
        }
        if (res.confirm) {
          this.setData({
            showlan: false
          })
          wx.showToast({
            title: '删除成功',
          })
        }
      }
    })
  },
  handleButtonClick: function (e) {
    const buttonName = e.currentTarget.dataset.name;
    this.setData({
      activeButton: buttonName, // 设置当前激活的按钮名称  
    });
  },
  handleOpen() {
    this.setData({
      isElosed: !this.data.isElosed
    });
  },

  onChangeCollCl(event) {
    const _this = this
    if (_this.data.openIndex == 1) {
      for (const item of _this.data.newLianFile) {
        if (item.name === event.currentTarget.dataset.item.name) {
          item.isElosed = !item.isElosed
          break
        }
      }
    } else {
      for (const item of _this.data.lianFile) {
        if (item.name === event.currentTarget.dataset.item.name) {
          item.isElosed = !item.isElosed
          break
        }
      }
    }
    _this.setData({
      lianFile: _this.data.lianFile,
      newLianFile: _this.data.newLianFile,
    });
  },

  toggleDetai: function () {
    this.setData({
      isExpandedDetail: !this.data.isExpandedDetail
    });
  },
  toggleDetaiSslu: function () {
    this.setData({
      isExpandedDetailSslu: !this.data.isExpandedDetailSslu
    });
  },
  toggleDetaiTwo: function () {
    this.setData({
      isExpandedDetailTwo: !this.data.isExpandedDetailTwo
    });
  },


  onChange(event) {
    this.setData({
      activeName: event.detail,
    });
  },
  handleTabChange(e) {
    const _this = this
    const tabIndex = e.detail.index
    if (tabIndex == 1) {
      _this.wsList(_this.data.xaingqingInfo)
      _this.fileCount(_this.data.xaingqingInfo)
      _this.personcodeFun(_this.data.firstDlr)
      _this.required(_this.data.xaingqingInfo)
    } else if (tabIndex == 0) {
      _this.setData({
        pageNo: 1,
        tjdtDate: []
      })
      _this.tjDtRequest(_this.data.xaingqingInfo)
    }
    _this.setData({
      active: e.detail.index,
    });
  },
  infoUp() {

    wx.navigateTo({
      url: '/pages/yulanpdf/yulanpdf',
    })
  },
  switchTab(e) {
    const index = e.detail.index;
    this.setData({
      currentTab: index
    });
  },
  onChangeColl(event) {

    this.setData({
      activeNames: event.detail
    });

  },
  onChange(event) {
    this.setData({
      active: event.detail
    });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  yulan() {
    wx.navigateTo({
      url: "/pages/notify/index",
    })
  },
  // 案件详情接口
  xiangqingInfo(petitionCode) {
    let _this = this
    var reuqest = new sendRequest({
      petitionCode
    })
    reuqest.send("a/xf/oaPetition/wxGetAjDetail", "POST", function (res) {
      const dsrInfo = [];
      if (res.oaDsrList?.length) {
        res.oaDsrList.forEach((item) => {
          if (item.lx == 1) {
            dsrInfo[0] = item.name
          }
          if (item.lx == 2) {
            dsrInfo[1] = item.name
          }
        })
      }
      _this.setData({
        petitionCodeList: res,
        dsrInfo: dsrInfo
      })
      console.log(res, 'resp');
      const dsrYgList = []
      const dsrBgList = []
      const dlrList = []
      for (let i = 0; i < res.allPersonList?.length; i++) {
        var element = res.allPersonList[i];
        if (element?.ssdw === '申请人') {
          dsrYgList.push(element)
        } else if (element?.ssdw === "被申请人") {
          dsrBgList.push(element)
        } else if (element?.ssdw === '被告') {
          dsrYgList.push(element)
        } else if (element?.ssdw === '原告') {
          dsrYgList.push(element)
        } else {
          dlrList.push(element)
        }
      }
      _this.setData({
        dsrYgList: dsrYgList,
        dsrBgList: dsrBgList,
        dlrList: dlrList
      })
    })
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
  bcaiFunGuli(e) {
    const _this = this
    if (this.data.openMessage == '批量删除') {
      _this.setData({
        openMessage: _this.data.toggleMessage
      })
    } else {
      _this.setData({
        openMessage: '批量删除'
      })
    }
  },
  bcaiFun() {
    const _this = this
    wx.navigateTo({
      url: '/pages/dsrClbc/index?petitionCode=' + _this.data.xaingqingInfo,
    })
  },
  uploadFileTjy(e) {
    const _this = this
    const folderId = e.currentTarget.dataset.item.folderId
    _this.setData({
      folderId: folderId
    })
    if (e.currentTarget.dataset.item.isSignFloder == true) {
      wx.navigateTo({
        url: '/pages/dsrWsUpload/index?petitionCode=' + _this.data.petitionCodeList.petitionCode,
        events: {
          onBackData: (data) => {
            _this.setData({
              resultB: data.result
            })
          }
        }
      })
    } else {
      wx.chooseMessageFile({
        count: 5,
        type: 'all',
        extension: ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'txt', 'jpg', 'jpeg', 'png', 'gif', 'mp3', 'mp4', 'mov', 'avi', 'pdf'],
        success(res) {
          wx.uploadFile({
            url: common.apiServer + 'a/file/oa/uploadAndSaveBiz',
            filePath: res.tempFiles[0].path,
            header: {
              'x-token': _this.data.tokenDateList,
              'content-Type': 'application/form-data'
            },
            name: 'file',
            formData: {
              bizType: _this.data.xaingqingInfo,
              uploadType: 'all',
              fileName: res.tempFiles[0].name,
              bizKey: _this.data.folderId
            },
            success: function (res) {
              if (res.statusCode) {
                wx.showToast({
                  title: '上传成功',
                  icon: 'success'
                })
              }
              _this.setData({
                savBollon: true,
              })
              _this.wsList()
              // _this.fileCount(this.data.xaingqingInfo)
            },
            fail: function (error) {
              console.error(error);
              wx.showToast({
                title: '上传失败',
                icon: ''
              })
              _this.setData({
                savBollon: false
              })
            },
          })
        },
      })
    }
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.setData({
      pageNo: 1,
      tjdtDate: []
    })
    this.tjDtRequest(this.data.xaingqingInfo)
    const parmas = wx.getStorageSync('backPrams')
    const keyData = wx.getStorageSync('key')
    if (parmas) {
      this.setData({
        isBack: parmas.isBack
      })
    }
    wx.removeStorageSync('backPrams')
    wx.removeStorageSync('key')
    if (this.data.isBack == false) {
      this.personcodeFun(this.data.firstDlr)
      this.xiangqingInfo(this.data.xaingqingInfo)
      this.wsList(this.data.xaingqingInfo)
    } else if (keyData == 2) {
      this.wsList(this.data.xaingqingInfo)
    }

    this.fileCount(this.data.xaingqingInfo)
    this.getQueryAjMediationPage()
    this.setData({
      pageNo: 1,
      tjdtDate: [],
    })
    this.personcodeFun()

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
    this.setData({
      pageNo: 1,
      tjdtDate: []
    })
    this.tjDtRequest(this.data.xaingqingInfo)
    wx.showToast({
      title: '加载完成',
    })
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },
  onScrollView() {
    this.tjDtRequest(this.data.xaingqingInfo)
  },

  handleClickEntry(e) {
    console.log('333333', e);
    let index = e.detail
    let meetingObj = this.data.tjdtDate[index]
    const meetingCode = meetingObj.meetingCode //会议码
    const infoChange = meetingObj.info //跳转区分
    const intoTjId = meetingObj.bizId
    const intoTjType = meetingObj.type || ''
    const password = ''
    const channel = 'e助手'; // 来源渠道
    const nickname = encodeURIComponent(this.data.userName);
    if (infoChange === '加入视频') {
      wx.navigateToMiniProgram({
        appId: 'wx33fd6cdc62520063',
        path: `pages/index/index?chn=${channel}&code=${meetingCode}&pwd=${password}&nm=${nickname}`,
        extraData: {},
        envVersion: 'release',
      })
    } else if (infoChange === '进入调解') {
      wx.navigateTo({
        url: '/pages/tiaojieInfo/index?id=' + intoTjId + '&type=' + intoTjType + '',
      })
    } else {
      const fieldId = meetingObj.fileUpload.fileEntity?.fileId
      const fileName = meetingObj.fileUpload.fileName
      const petition = meetingObj.petitionCode.id
      const uploadId = meetingObj.fileUpload.bizType
      const url = meetingObj.fileUpload.fileUrl
      wx.navigateTo({
        url: '/pages/dsrTjFile/index?fileId=' + fieldId + '&fileName=' + fileName + '&petition=' + petition + '&uploadId=' +
          uploadId + '&url=' + url,
      })
    }
  },
  qsDele(idsDel) {
    const _this = this
    let obj = {
      ids: idsDel,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/oaFilemanager/wxDeleteFile", "POST", function (res) {
      if (res) {
        wx.showToast({
          title: res,
        })
        _this.personcodeFun()
        // _this.wsList(_this.data.xaingqingInfo)
        _this.fileCount(_this.data.xaingqingInfo)
        wx.showToast({
          title: '删除文件成功！',
          icon: 'success'
        })
      }
    })
  },
  qsFileDel() {
    const delIds = [];
    this.data.tjjgFile.forEach((folder) => {
      folder.children?.forEach((item) => {
        if (item.checked == true && item.signStatus != 1) {
          delIds.push(item.id)
        }
      })
    })
    if (delIds.length > 0) {
      this.qsDele(delIds)
    } else {
      wx.showModal({
        title: '请勾选要删除的文件',
        icon: 'none'
      })
    }


    // const _this = this
    // let idsDel = [];
    // _this.data.lianFile.forEach((array) => {
    //   array.children?.forEach((item) => {
    //     if (item.checked == true && item.signStatus != 1) {
    //       idsDel.push(item.id)
    //     }
    //   })
    // })
    // _this.data.newLianFile?.forEach((array) => {
    //   array.children?.forEach((item) => {
    //     if (item.checked == true && item.signStatus != 1) {
    //       idsDel.push(item.id)
    //     }
    //   })
    // })


    // if (idsDel.length > 0) {
    //   _this.qsDele(idsDel)
    // } else {
    //   wx.showModal({
    //     title: '请勾选要删除的文件',
    //     icon: 'none'
    //   })
    // }
    this.personcodeFun()
  },

  /**
   * 用户点击右上角分享
   */
  handleButtonClickDsr(el) {
    const _this = this
    const personcode = el.currentTarget.dataset.personcode
    this.personcodeFun(personcode)
    const index = el.currentTarget.dataset.item
    _this.setData({
      selectIndex: index
    })
  },
  personcodeFun(code) {
    const _this = this
    let obj = {
      personCode: code || _this.data.pensonList[0]?.personCode || '',
      showFolder: this.data.openIndex ? 0 : 1,
      petitionCode: _this.data.xaingqingInfo
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/oaFilemanager/findFileListByClerk", "POST", function (res) {
      if (!(res instanceof Array)) return;
      const filterFile = res.filter(item => item.name !== '结案材料')
      const newLianFile = res.filter(item => item.name !== '签署材料')
      _this.setData({
        dsrAndDlrList: res,
        lianFile: filterFile,
        newLianFile: newLianFile
      })
    })
  },
  wsAndBli(e) {
    const _this = this
    _this.setData({
      openIndex: e.detail.index
    })
    if (e.detail.index !== 1) {
      _this.setData({
        openMessageIndex: e.detail.index
      })
      _this.fileCount(_this.data.xaingqingInfo)
    }
    _this.personcodeFun(_this.data.pensonList[0].personCode)

  },
  confirmQmDt() {
    const _this = this
    _this.wsList(_this.data.xaingqingInfo)
  },
  // 上传材料
  zjUpload() {
    const _this = this
    wx.chooseMessageFile({
      count: 10,
      type: 'file',
      extension: ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'txt', 'jpg', 'jpeg', 'png', 'gif', 'mp3', 'mp4', 'mov', 'avi', 'pdf'],
      success(res) {
        const token = wx.getStorageSync('user')
        if (res.tempFiles[0].path || res.tempFiles[0].path.name) {
          wx.uploadFile({
            url: common.apiServer + 'a/file/oa/uploadAndSaveBiz',
            filePath: res.tempFiles[0].path,
            header: {
              'x-token': token.sessionId,
              'content-Type': 'application/form-data'
            },
            name: 'file',
            formData: {
              bizType: _this.data.xaingqingInfo,
              uploadType: 'all',
              fileName: res.tempFiles[0].name,
            },
            success: function (res) {
              if (res.statusCode === 200) {
                _this.wsList(_this.data.xaingqingInfo)
                wx.showToast({
                  title: '上传成功',
                  icon: '',
                  duration: 2000
                })
              }
            },
            fail: function (error) {
              console.error(error);
              wx.showToast({
                title: '上传失败',
                icon: ''
              })
              _this.setData({
                savBollon: false
              })
            },
          })
        }
      }
    })
  },
})