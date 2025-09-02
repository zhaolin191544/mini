// pages/zhuliPetition/index.js
import {
  USER_PAGE
} from '../../config/common'
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    zhuliPetitionList: [], //案件列表数据
    pageNo: 1,
    pageSize: 20,
    listCount: '', //案件列表数量
    hasMore: true,
    isRefreshing: false,
    zhuliSearchinfo: '', //助理端搜索值
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
  },
  // 案件点击后回到顶部按钮
  ajlbTopClick() {
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 400
    })
  },
  // 搜索框模糊搜索
  setPageZhuli() {
    this.setData({
      pageNo: 1,
      zhuliPetitionList: [],
      isRefreshing: false
    })
  },
  ZhuliSearchInfoFun(e) {
    const searchInfoDate = e.detail.value
    this.setPageZhuli()
    this.setData({
      zhuliSearchinfo: searchInfoDate,
    })

    // this.zhuliPetitionFun()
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
      } else if (roldId.type == 2) {
        _this.getTabBar().setData({
          selected: 1,
          list: USER_PAGE.adminTabbarList
        })
      } else if (roldId.type == 1) {
        _this.getTabBar().setData({
          selected: 1,
          list: USER_PAGE.zhuliTabbarList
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
    this.setData({
      isRefreshing: true,
    })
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