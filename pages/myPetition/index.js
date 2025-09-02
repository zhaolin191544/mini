// pages/first/index.js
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
    logicStatus: '',
    petitionStatusList: [1, 3, 4, 5, 8, 10],
    dataListNum: [],
    selectIndex: 0,
    MyajName: '全部案件',
    hasMore: true,
    roleType: '',
    bgcMap: {
      3: '#ffe8c5',
      5: '#e2e9fc',
      11: '#e6e2e2',
      13: '#e5fbf1',
      14: '#f8e1e4',
      12: '#c4deff',
    },
    colorMap: {
      3: '#fa9835',
      5: '#011a58',
      11: '#323233',
      13: '#1bab6a',
      14: '#f95566',
      12: '#438feb',
    },
    bqWz: {
      3: '待审批',
      5: '退回',
      11: '未调解',
      13: '调解成功',
      14: '调解失败',
      12: '调解中',
    },
    //搜索值
    searchInfoDate: '',
    //sessionId
    sessionDateCode: '',
    information: '',
    pageNo: 1,
    pageSize: 20,
    isLoading: false,
    searchStr:'',
  },
  //点击到顶部
  ajlbTopClick() {
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 600
    })
  },

  searchInfo(e) {
    const searchDate = e.detail.value
    this.resetPage();
    this.setData({
      searchInfoDate: searchDate,
    })
    this.getNotices(searchDate);
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getNotices();
    const roleType = wx.getStorageSync('user')
    this.searchInfo = common.throttle(this.searchInfo, 1000)
    this.setData({
      roleType: roleType.type
    })
  },

  getNotices(status, clear) {
    const _this = this
    if (this.data.isLoading) return;
    this.setData({
      isLoading: true,
    })
    const reuqest = new sendRequest({
      searchStr: _this.data.searchInfoDate || '',
      petitionStatusList: _this.data.petitionstatuslist || [1, 3, 4, 5, 8, 10],
      pageNo: this.data.pageNo,
      pageSize: this.data.pageSize,
      petitionStatus: _this.data.petitionStatus || '',
      tjStatus: _this.data.tjStatus || '',
      logicStatus: _this.data.logicstatus || ""
    })
    reuqest.send("a/xf/oaPetition/wxListAjPage", "POST", function (res) {
      const dataList = res.list;
      if (dataList.length > 0) {
        let list;
        clear ? list = [...dataList] : list = [..._this.data.information, ...dataList]
        _this.setData({
          dataListNum: dataList[0],
          information: list,
          pageNo: _this.data.pageNo + 1,
          isLoading: false,
        });
      } else {
        let informations
        if (_this.data.pageNo * _this.data.pageSize >= res.count && clear) {
          informations = [...dataList]
        } else {
          informations = [..._this.data.information, ...dataList]
        }
        _this.setData({
          information: informations,
          isLoading: false,
          hasMore: false
        })
      }
    })
  },
  handleClickSerch() {
    let _this = this
    _this.getNotices()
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
    const _this = this
    if (typeof _this.getTabBar === 'function' && _this.getTabBar()) {
      let roldId = wx.getStorageSync('user');
      if (roldId.type == 0) {
        _this.getTabBar().setData({
          selected: 1,
          list: USER_PAGE.memberTabbarList
        })
      } else if(roldId.type == 2){
        _this.getTabBar().setData({
          selected: 1,
          list: USER_PAGE.adminTabbarList
        })
      }else if(roldId.type == 1){
        _this.getTabBar().setData({
          selected: 1,
          list: USER_PAGE.zhuliTabbarList
        })
      }

    }
    this.getNotices();
  },
  anjianClick(e) {
    const _this = this
    const selectIndex = e.currentTarget.dataset.item
    const MyajName = e.currentTarget.dataset.name
    const petitionStatus = e.currentTarget.dataset.status
    const tjStatus = e.currentTarget.dataset.tj
    const petitionstatuslist = e.currentTarget.dataset.petitionstatuslist
    const logicstatus = e.currentTarget.dataset.logicstatus

    const param = {
      MyajName: MyajName,
      selectIndex: selectIndex,
      petitionStatus: petitionStatus,
      tjStatus: tjStatus,
      pageNo: 1,
      pageSize: 20,
      petitionstatuslist: petitionstatuslist || '',
      logicstatus: logicstatus
    }
    _this.setData(param)

    _this.getNotices({ 
      logicStatus: _this.data.logicstatus
    }, true)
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
  onPageScroll: function (e) {
    const {
      scrollTop,
      scrollHeight,
      windowHeight
    } = e;
    if (scrollTop + windowHeight >= scrollHeight - 50 && !this.data.isLoading && this.data.pageNo > 1) {
      this.getNotices();
    }
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    this.getNotices();
    wx.stopPullDownRefresh();
    wx.showToast({
      title: '加载完成',
    })
  },
  resetPage: function () {
    this.setData({
      pageNo: 1,
      information: [],
      isLoading: false
    })
  },
  laodDate: function () {
    if (this.data.isLoading) {
      return
    }
    this.setData({
      isLoading: true
    })
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    console.log('55555555');
    const _this = this
    if (!this.data.isLoading) {
      _this.setData({
        pageNo: _this.data.pageNo,
        logicStatus: _this.data.logicstatus || "",
      })
      this.getNotices({}, );
    }
  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})