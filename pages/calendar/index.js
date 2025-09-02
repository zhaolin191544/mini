var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
import {USER_PAGE} from '../../config/common'
Page({

  /**
   * 页面的初始数据
   */
  data: {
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
      }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setMinMaxDay()
  },
  // 查询调解记录日历数据
  getDateAj(min,man){
    let _this = this
    // const currentDate = new Date();
    const firstDay = min? min : this.currentTime()
    const lastDay = man? man : this.getLastDayOfMonth2()
    let reuqest = new sendRequest({"mediationTimeList[0]":firstDay ,"mediationTimeList[1]": lastDay })
    reuqest.send("a/xf/mediation/queryCalendarList", "POST", function (res) {
      _this.setData({
        dataList: res ? res : []
      })
      _this.formatterFuc()
    });
  },
  // 查询当日的调解案件数
  getMediationCount() {
    let _this = this
    const today = new Date();
    const currentDate= today.getFullYear() + '-' + (today.getMonth()+1) + '-' + today.getDate() 
    const obj = {
      'oaMediation.mediationTime': this.data.date ? this.data.date:currentDate,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/mediation/getMediationCount", "POST", function (res) {
      _this.setData({
        total: res ? res: ''
      })
    });
  },
  // 分页查询调解记录
  getQueryAjMediationPage() {
    let _this = this
    const today = new Date();
    const currentDate= today.getFullYear() + '-' + (today.getMonth()+1) + '-' + today.getDate() 
    const obj = {
      'oaMediation.mediationWay': _this.data.mediationWay,
      'oaMediation.mediationTime': this.data.date ? this.data.date:currentDate,
      pageNo: 1,
      pageSize: 3
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/mediation/queryAjMediationPage", "POST", function (res) {
      const list = res?.list
      _this.setData({
        tjList: res ? res.list : []
      })
    });
  },
  // 切换调解方式
  handleSelect(e) {
    let _this = this
    _this.setData({
      mediationWay: e.target.dataset ? e.target.dataset.index : '1'
    })
    _this.getQueryAjMediationPage()
  },
  currentTime() {
    const currentDate = new Date();
    const year = currentDate.getFullYear();//获取当前年
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");//获取当前月
    const firstDay = "01";//日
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
      minDate: new Date( nowYear, (nowMonth - 1), 1).getTime(),
      maxDate: new Date( nowYear, nowMonth, 0).getTime()
    })
  },
  // 当前月上一个月
  arrowLeft() {
    let year = new Date(this.data.minDate).getFullYear();
    let month =  new Date(this.data.minDate).getMonth();
     // 修改min和max来改变月份显示区域，同时更新title
    this.setData({
      minDate: new Date(year, (month - 1), 1).getTime(),
      maxDate: new Date(year, month, 0).getTime(),
      title: year + '年' + (month) + '月'
    })
    let firstDay = '01'
    const firstDayOfNextMonth = new Date(year, month, 1);  
    const lastDayOfMonth = new Date(firstDayOfNextMonth.getTime() - 86400000);  
    // 格式化日期为 YYYY-MM-DD 字符串  
    const formattedDate = `${lastDayOfMonth.getFullYear()}-${String(lastDayOfMonth.getMonth() + 1).padStart(2, '0')}-${String(lastDayOfMonth.getDate()).padStart(2, '0')}`; 
    let min = `${year}-${month}-${firstDay}`;
    let man = formattedDate
    this.getDateAj(min,man)
  },
  // 当前月下一个月
  arrowRight() {
    let year = new Date(this.data.minDate).getFullYear();
    let month =  new Date(this.data.minDate).getMonth();
    this.setData({
      minDate: new Date(year, (month + 1), 1).getTime(),
      maxDate: new Date(year, (month + 2), 0).getTime(),
      title: year + '年' + (month + 2) + '月'
    })
    let firstDay = '01'
    const monthTwo = month+2
    const firstDayOfNextMonth = new Date(year, monthTwo, 1);  
    const lastDayOfMonth = new Date(firstDayOfNextMonth.getTime() - 86400000);  
    // 格式化日期为 YYYY-MM-DD 字符串  
    const formattedDate = `${lastDayOfMonth.getFullYear()}-${String(lastDayOfMonth.getMonth() + 1).padStart(2, '0')}-${String(lastDayOfMonth.getDate()).padStart(2, '0')}`; 
    let min = `${year}-${month+2}-${firstDay}`;
    let man = formattedDate

    this.getDateAj(min,man)
  },
  formatterFuc() {
   const _this = this
   const dateList = _this.data.dataList.map(item => item.slice(-2))
   _this.setData({
      formatter: function(day) {
        const today = new Date();
        const dateMonth = today.getMonth() + 1
        const month = day.date.getMonth() + 1;
        const date = day.date.getDate();
        const dayOne = today.getDate();
        for(let i = 0; i< dateList.length; i++) {
          let number = date < 10 ? '0' + date : date.toString()
          if(number == dateList[i]) {
            day.className = 'blue-flag'
          }
        }
        if(month === dateMonth) {
          if(date === dayOne) {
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
    const date= this.formatDate(e.detail)
    this.setData({
      date: date
    })
    this.getQueryAjMediationPage()
    this.getMediationCount()
  },
  formatDate(date){
    const year = date.getFullYear()
    const month = (date.getMonth()+1).toString().padStart(2,'0');
    const day = date.getDate().toString().padStart(2,'0');
    return `${year}-${month}-${day}`
  },
  handLink(){
    let time = this.data.date
    wx.navigateTo({
      url: '../tjList/index?time=' + time + '',
    })
  },
  openCalePop(){
    this.setData({
      calePop: true
    })
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.getDateAj('', '')
    this.getQueryAjMediationPage()
    this.getMediationCount()
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      let roldId = wx.getStorageSync('user');
      if (roldId.type == 0) {
        this.getTabBar().setData({
          selected: 2,
          list: USER_PAGE.memberTabbarList
        })
      } else {
        this.getTabBar().setData({
          selected: 0,
          list: USER_PAGE.memberTabbarList
        })
      }

    }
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