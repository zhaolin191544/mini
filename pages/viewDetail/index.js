// pages/yulanpdf/yulanpdf.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
var host = common.apiServer;
Page({
  /**
   * 页面的初始数据
   */
  data: {
    sqrChecked: false,
    dsrListArray: [],
    //代理人列表
    ygDlrListDate: [],
    currentDateTjsjLeft: new Date().getTime(),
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
    timesDate: ['17:00:00', '17:15:00', '17:45:00', '18:00:00', '18:20:00', '18:30:00', '18:40:00', '18:50:00', '19:00:00', '20:00:00'],
    timeHourDate: ['32分钟', '1小时', '1小时30分钟', '2小时', '2小时30分钟', '3小时', '3小时30分钟', '4小时'],
    timeHourDateChange: '',
    timeHourDates: ['30分钟', '1小时', '1小时30分钟', '2小时', '2小时30分钟', '3小时', '3小时30分钟', '4小时'],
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
  //按钮切换
  tjggXia(ele) {
    this.setData({
      mediationWay: ele.target.dataset.index
    })
  },
  // 调解时间left转换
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
  //时间转换
  formatDate(date) {
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, '0');
    let day = String(date.getDate()).padStart(2, '0');
    let hours = String(date.getHours()).padStart(2, '0');
    let minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} `;
  },
  // 时间转换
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

  onInputTjsjRightScPage(e) {
  
    this.setData({
      timeHourDateXz: e.detail.value,
      timeHourDateChange: this.coverTimeInterval(e.detail.value),
      timeHourDate: e.detail.value,
      tjsjscPage: false
    })
  },

  tjsjLeftRightScPage() {
    this.setData({
      tjsjscPage: false
    })
  },

  upadataCurrentTiem() {
    const now = new Date();
    const hour = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const secon = String(now.getSeconds()).padStart(2, '0')
    const gormattedTime = `${hour}:${minutes}`
    this.setData({
      currentDateRight: gormattedTime
    })
  },



  tjsjLeftRightChange() {
    this.setData({
      tjsjRight: false,
    })
  },
  onInputTjsjRightChange(event) {
    this.setData({
      time: event.detail,
      tjsjRight: false
    })
  },
  timeChangeCity: function (e) {

    this.setData({
      timeIndexCity: e.detail.value
    });
  },
  popConfirm(ele) {
    this.onClose()
  },
  onInput(event) {

    this.setData({
      currentDate: event.detail,
    });
  },
  onClose() {
    this.setData({
      show: false
    })
  },
  onCloseshowTwo() {
    this.setData({
      showTwo: false
    });
    wx.reLaunch({
      url: '/pages/myPetition/index',
    })
  },
  bindTimeChange: function (e) {
    this.setData({
      tjsjLeft: true,
      date: e.detail.value
    });
  },
  //弹窗打开
  tjsjLeftLeft() {
    this.setData({
      tjsjLeft: false,
    });
  },
  bindTimeChangeDate: function (e) {
  
    this.setData({
      tjsjRight: true,
      // timeIndex: e.detail.value
      time: e.detail.value
    });
  },
  bindTimeChangeHour: function (e) {
    this.setData({
      tjsjscPage: true,
      timeIndexHour: e.detail.value
    });
  },
  onChanges(event) {
    this.setData({
      result: event.detail
    });
  },
  onChangesTwo(event) {
 
    this.setData({
      resultTwo: event.detail
    });
  },
  onChange(event) {
 
    const _this = this
    for (const item of _this.data.yuanPensonDate) {
      if (item.personCode === event.currentTarget.dataset.text.personCode) {
        item.checked = !item.checked;

        // gxDsrList.push(item)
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

            // gxDsrList.push(item)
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

  //分钟转为小时分钟
  converMinutes(minutes) {
    if (minutes < 60) {
      return minutes + '分钟'
    } else {
      let houers = Math.floor(minutes / 60)
      let remain = minutes % 60
      return `${houers}小时${remain<10 ? '0' + remain: remain}分钟`
    }
  },

  onLoad(options) {
    this.upadataCurrentTiem();
    this.setData({
      tjsc: options.sc,
      mediationWay: options.mediationWay,
      xzId: options.id,
      changePop: true,
    })
    const _this = this
    const dataStr = options.data
    if (dataStr) {
      const decodeStr = decodeURIComponent(dataStr)
      const dataList = JSON.parse(decodeStr)
      const tiaojieTime = (dataList.oaMediation.mediationTime).split(' ');
      if (tiaojieTime.length = 2) {
        this.setData({
          mediationWay: dataList.oaMediation.mediationWay,
          changeId: dataList.oaMediation.id,
          changePetitionCode: dataList.oaMediation.petitionCode,
          yearTime: tiaojieTime[0], //年
          monthTime: tiaojieTime[1], //月
          mediationAddress: dataList.oaMediation.mediationAddress,
        })
      } else {
   
      }

      //时间
      let target = this.data.monthTime;
      const monthTimeIndex = this.data.timesDate.findIndex(value => value === target);
      //时长
      const filter = dataList.oaMediation.mediationDuration / 60 + '小时'
      const tjTime = this.data.timeHourDate?.findIndex(value => value === filter)

      //地点
      const cityName = this.data.mediationAddress
      _this.setData({
        timeHourDate: _this.converMinutes(dataList.oaMediation.mediationDuration),
        allPensonData: dataList.oaMediation,
        timeIndexHour: tjTime,
        date: _this.data.yearTime,
        time: _this.data.monthTime,
        timeIndexCity: cityName
      })
    }

    this.updataNavigationTitle();
    const token = wx.getStorageSync('user')
    this.setData({
      viewInfoDate: options,
      tokenDate: token.sessionId
    })
    this.getPeosionList(options);
  },
  updataNavigationTitle: function () {
    let title = ''
    this.data.mediationWay === "1" ? title = '线下调解' : title = '视频调解'
    wx.setNavigationBarTitle({
      title: title
    })
  },
  click(e) {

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
      // 

    })
  },
  showPopupTwo() {
    const _this = this
    let mediationDsrList = [];
    [_this.data.beiPensonDate, _this.data.yuanPensonDate].forEach((array) => {
      array.forEach((item) => {
        if (item.checked == true || item.oaMediationDsr) {
          mediationDsrList.push({
            personCode: item.personCode,
            personName: item.personName,
            status: item.checked == true ? '0' : '1'
          })
        }
        if (item.dlrList) {
          for (const dlrItem of item.dlrList) {
            if (dlrItem.checked == true || dlrItem.oaMediationDsr) {
              mediationDsrList.push({
                personCode: dlrItem.personCode,
                personName: dlrItem.personName,
                status: dlrItem.checked == true ? '0' : '1'
              })
            }
          }
        }
      })
    })
    let passFlag = true;
    if (!mediationDsrList || mediationDsrList.length == 0) {
      passFlag = false;
      wx.showToast({
        title: '数据不能为空',
        icon: 'error'
      })
    }
    if (passFlag) {
      for (const item of mediationDsrList) {
        if (item.status === '0') {
          break;
        }
      }
    }
    if (!passFlag) {
      // 报错
      wx.showToast({
        title: '数据不能为空',
        icon: 'error'
      })
    }

    wx.request({
      url: host + 'a/xf/mediation/saveMediation',
      method: 'POST',
      header: {
        'content-type': 'application/json',
        'x-token': _this.data.tokenDate
      },
      data: {
        petitionCode: _this.data.viewInfoDate.petitionCode || this.data.changePetitionCode,
        id: this.data.changeId || '',
        mediationTime: _this.data.date + ' ' + _this.data.time + ':00' || '',
        mediationDuration: this.coverTimeInterval(_this.data.timeHourDateXz) || this.coverTimeInterval(_this.data.timeHourDate),
        mediationWay: _this.data.mediationWay,
        oaMediationDsrList: mediationDsrList,
        mediationAddress: _this.data.timeIndexCity || ''
      },
      success(res) {
        if (res.statusCode === 200) {
          if (res.data.status == "0") {
            wx.showToast({
              title: '保存成功',
            })
            wx.navigateBack()
          } else {
            wx.showModal({
              title: "错误",
              content: res.data.reason,
              showCancel: false
            });
          }
        }
        else{
          wx.showModal({
            title: '错误',
            content: '出现错误，请联系管理员',
            showCancel: false
          });
        }
      },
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