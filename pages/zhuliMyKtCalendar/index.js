var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
import {
  USER_PAGE
} from '../../config/common'
Page({

  /**
   * 页面的初始数据
   */
  data: {
    ktList: [],
    mediationWay: '1',
    dataList: [], // 当月案件日期
    // 最大值和最小值都要保证是这个月, 默认值是今天，这样布局中才只会显示一个月
    minDate: new Date().getTime(),
    maxDate: new Date().getTime(),
    defaultDate: new Date().getTime(),
    title: new Date().getFullYear() + '年' + (new Date().getMonth() + 1) + '月',
    tjList: [],
    total: '',
    date: '',
    // formatter一定要有返回值，不然报错
    formatter(day) {
      return day
    },
    calePop: false,
    ahYear: '',
    holdCourtAhYearShow: false,
    holdCourtAhBhShow: false,
    holdCourtAhLbShow: false,
    holdCourtShow: false,
    holdCourtTimeShow: false,
    holdCourtAyShow: false,
    holdCourtEndTimeShow: false,
    holdCourtAhYearList: [2025, 2024, 2023, 2022],
    holdCourtAhBhList: ['粤03', '粤02', '粤01'],
    holdCourtAhLbList: ['民特', '诉前', '执行'],
    holdCourtAyList: ['民事纠纷', '劳动仲裁', '家庭纠纷'],
    holdCourtAhYear: '',
    holdCourtAhBh: '',
    holdCourtAhLb: '',
    holdCourtAh: '',
    holdCourtAy: '',
    holdCourtDate: '',
    holdCourtTime: '',
    holdCourtEndTime: '',
    holdCourtAddress: ''
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setMinMaxDay()
    this.getMediationCount()
  },
  // 查询调解记录日历数据
  getDateAj(min, man) {
    let _this = this
    // const currentDate = new Date();
    const firstDay = min ? min : this.currentTime()
    const lastDay = man ? man : this.getLastDayOfMonth2()
    let reuqest = new sendRequest({
      startDate: firstDay,
      endDate: lastDay
    })
    reuqest.send("a/xf/sdInfo/getSpKtqkDateList", "POST", function (res) {
      console.log(3333, res)
      _this.setData({
        dataList: res != '0' ? res : []
      })
      _this.formatterFuc()
    });
  },
  // 查询当日的调解案件数
  getMediationCount() {
    let _this = this
    const today = new Date();
    const currentDate = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate()
    const obj = {
      startDate: this.data.date ? this.data.date + ' ' + '00:00:00' : currentDate + ' ' + '00:00:00',
      endDate: this.data.date ? this.data.date + ' ' + '00:00:00' : currentDate + ' ' + '00:00:00',
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSpKtqkCount", "POST", function (res) {
      _this.setData({
        total: res ? res : ''
      })
    });
  },
  // 分页查询调解记录
  getQueryAjMediationPage() {
    let _this = this
    const today = new Date();
    const currentDate = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate()
    const obj = {
      startDate: this.data.date ? this.data.date + ' ' + '00:00:00' : currentDate + ' ' + '00:00:00',
      endDate: this.data.date ? this.data.date + ' ' + '00:00:00' : currentDate + ' ' + '00:00:00',
      pageNo: 1,
      pageSize: 3
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSpKtqkPage", "POST", function (res) {
      _this.setData({
        ktList: res ? res.list : []
      })
    });
  },
  currentTime() {
    const currentDate = new Date();
    const year = currentDate.getFullYear(); //获取当前年
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); //获取当前月
    const firstDay = "01"; //日
    return `${year}-${month}-${firstDay}`;
  },
  getLastDayOfMonth2(year = new Date().getFullYear(), month = new Date().getMonth() + 1) {
    // 构建下个月的第一天的日期对象
    const firstDayOfNextMonth = new Date(year, month, 1);
    // 计算当前月的最后一天（通过减去一天的毫秒数）  
    const lastDayOfMonth = new Date(firstDayOfNextMonth.getTime() - 86400000);
    // 格式化日期为 YYYY-MM-DD 字符串  
    const formattedDate = `${lastDayOfMonth.getFullYear()}-${String(lastDayOfMonth.getMonth() + 1).padStart(2, '0')}-${String(lastDayOfMonth.getDate()).padStart(2, '0')}`;
    return formattedDate;
  },
  setMinMaxDay() {
    let nowYear = new Date(this.data.defaultDate).getFullYear();
    let nowMonth = new Date(this.data.defaultDate).getMonth() + 1;
    // new Date中日期1就是本月第1天，0就是上个月的最后一天
    this.setData({
      minDate: new Date(nowYear, (nowMonth - 1), 1).getTime(),
      maxDate: new Date(nowYear, nowMonth, 0).getTime()
    })
  },
  // 当前月上一个月
  arrowLeft() {
    let year = new Date(this.data.minDate).getFullYear();
    let month = new Date(this.data.minDate).getMonth();
    // 修改min和max来改变月份显示区域，同时更新title
    let firstDay = '01'
    const firstDayOfNextMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(firstDayOfNextMonth.getTime() - 86400000);
    // 格式化日期为 YYYY-MM-DD 字符串  
    const formattedDate = `${lastDayOfMonth.getFullYear()}-${String(lastDayOfMonth.getMonth() + 1).padStart(2, '0')}-${String(lastDayOfMonth.getDate()).padStart(2, '0')}`;
    let min = month == 0 ? `${year -1}-${12}-${firstDay}` : `${year}-${month}-${firstDay}`;
    let man = formattedDate
    this.getDateAj(min, man)
    this.setData({
      minDate: new Date(year, (month - 1), 1).getTime(),
      maxDate: new Date(year, month, 0).getTime(),
      title: month == 0 ? year - 1 + '年' + (12) + '月' : year + '年' + (month) + '月'
    })
  },
  // 当前月下一个月
  arrowRight() {
    let year = new Date(this.data.minDate).getFullYear();
    let month = new Date(this.data.minDate).getMonth();
    let firstDay = '01'
    const monthTwo = month + 2
    const firstDayOfNextMonth = new Date(year, monthTwo, 1);
    const lastDayOfMonth = new Date(firstDayOfNextMonth.getTime() - 86400000);
    // 格式化日期为 YYYY-MM-DD 字符串  
    const formattedDate = `${lastDayOfMonth.getFullYear()}-${String(lastDayOfMonth.getMonth() + 1).padStart(2, '0')}-${String(lastDayOfMonth.getDate()).padStart(2, '0')}`;
    let min = month + 2 == 13 ? `${year +1}-${1}-${firstDay}` : `${year}-${month+2}-${firstDay}`;
    let man = formattedDate
    console.log(month, min)
    this.getDateAj(min, man)
    this.setData({
      minDate: new Date(year, (month + 1), 1).getTime(),
      maxDate: new Date(year, (month + 2), 0).getTime(),
      title: month + 2 == 13 ? year + 1 + '年' + (month = '01') + '月' : year + '年' + (month + 2) + '月'
    })
  },
  formatterFuc() {
    const _this = this
    const dateList = _this.data.dataList.map(item => item.slice(-2))
    _this.setData({
      formatter: function (day) {
        const today = new Date();
        const dateMonth = today.getMonth() + 1
        const month = day.date.getMonth() + 1;
        const date = day.date.getDate();
        const dayOne = today.getDate();
        for (let i = 0; i < dateList.length; i++) {
          let number = date < 10 ? '0' + date : date.toString()
          if (number == dateList[i]) {
            day.className = 'blue-flag'
          }
        }
        if (month === dateMonth) {
          if (date === dayOne) {
            day.text = '今';
            // day.className = 'blue-flag blue-flag_j'
          }
        }
        return day
      }
    })
  },
  handelLinkTj(e) {
    let id = e.currentTarget.dataset.item.oaMediation.id
    let type = e.currentTarget.dataset.item.oaMediation.mediationWay
    wx.navigateTo({
      url: '../tiaojieInfo/index?id=' + id + '&type=' + type + '',
    })
  },
  select(e) {
    const date = this.formatDate(e.detail, 1)
    this.setData({
      date: date
    })
    this.getQueryAjMediationPage()
    this.getMediationCount()
  },
  formatDate(date, num) {
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    if (num === 1) {
      return `${year}-${month}-${day}`
    } else {
      return `${year}-${month}`
    }
  },
  handLink() {
    let time = this.data.date ? this.data.date + ' ' + '00:00:00' : ''
    wx.navigateTo({
      url: '../zhuliKtList/index?time=' + time + '',
    })
  },
  openCalePop() {
    wx.showToast({
      title: '功能暂未开放',
      icon: 'none',
      duration: 1000,
    })
    // this.setData({
    //   calePop: true
    // })
  },
  onClosesCalePop() {
    this.setData({
      calePop: false
    })
  },
  onOpenPop(e) {
    let key = e.currentTarget.dataset.item
    this.setData({
      [key]: true
    })
  },
  onCancel(e) {
    let item = JSON.parse(e.currentTarget.dataset.item)
    let keyItem = item.isBoolean
    this.setData({
      [keyItem]: false
    })
  },
  onConfirm(e) {
    let item = JSON.parse(e.currentTarget.dataset.item)
    let keyItem = item.isBoolean
    let name = item.value
    let date = item.value === 'holdCourtDate' ? new Date(e.detail) : ''
    let val = item.value === 'holdCourtDate' ? this.formatDate(date, 2) :
      item.value === 'holdCourtTime' || item.value === 'holdCourtEndTime' ? e.detail : e.detail.value
    this.setData({
      [name]: val,
      [keyItem]: false
    })
  },
  searchInfo(e) {
    let key = e.currentTarget.dataset.item
    this.setData({
      [key]: e.detail.value
    })
  },
  onSaveHoldCourt() {
    let obj = {
      id: this.data.ktList.length + 1,
      pe: this.data.holdCourtAhYear + this.data.holdCourtAhBh + this.data.holdCourtAhLb + this.data.holdCourtAh,
      ht: this.data.holdCourtAy,
      ti: this.data.holdCourtDate + ':' + this.data.holdCourtTime,
      tA: this.data.holdCourtAddress,
      ssPenson: '李四' + this.data.ktList.length + 1,
      sd: '邮寄送达',
      qs: '已签收'
    }
    let arr = this.data.ktList
    arr.push(obj)
    this.setData({
      calePop: false,
      ktList: arr
    })
  },
  /**
   * 生命周期函数--监听页)面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    const _this = this
    this.getDateAj('', '')
    this.getQueryAjMediationPage()
    if (typeof _this.getTabBar === 'function' && _this.getTabBar()) {
      let roldId = wx.getStorageSync('user');
      if (roldId.type == 0) {
        _this.getTabBar().setData({
          selected: 2,
          list: USER_PAGE.memberTabbarList
        })
      } else if (roldId.type == 2) {
        _this.getTabBar().setData({
          selected: 2,
          list: USER_PAGE.adminTabbarList
        })
      } else if (roldId.type == 1) {
        _this.getTabBar().setData({
          selected: 3,
          list: USER_PAGE.zhuliTabbarList
        })
      }
    }
  },
  ktJumpFun(e) {
    let item = JSON.stringify(e.currentTarget.dataset.item)
    wx.navigateTo({
      url: `/pages/zhuliSendDetail/index?data=${item}`,
    })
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