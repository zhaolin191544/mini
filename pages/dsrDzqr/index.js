// pages/dsr_dzqr/index.js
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
    checked: false,
    //地址列表
    addressList: [],
    activeIcon: '/static/images/gouxuan-b@2x.png',
    inactiveIcon: '/static/images/gouxuan-l@2x.png',
    modalVisible: false,
    id: '',
    origin: ''
  },
  onLoad(options) {
    console.log(options, 'options');
  },
  onChange(e) {
    let _this = this
    let data = {
      id: e.currentTarget.dataset.item.id,
      isMrdz: e.currentTarget.dataset.item.isMrdz == '1' ? '0' : '1'
    }
    let reuqest = new sendRequest(data)
    reuqest.send("a/xf/dzqr/wxSaveMrdz", "POST", function (res) {
      if (res) {
        _this.getWxDjdzPage()
      }
    });
  },
  showModal(e) {
    this.setData({
      modalVisible: true,
      id: e.currentTarget.dataset.item.id
    });
  },
  onDelectAddress(e) {
    let _this = this
    let data = {
      id: this.data.id,
    }
    let reuqest = new sendRequest(data)
    reuqest.send("a/xf/dzqr/wxDeleteMrdz", "POST", function (res) {
      if (res) {
        wx.showToast({
          title: '删除成功!',
          icon: ''
        })
        _this.getWxDjdzPage()
      }
    });
  },
  getWxDjdzPage() {
    let _this = this
    let reuqest = new sendRequest()
    reuqest.send("a/xf/dzqr/wxDjdzPage", "POST", function (res) {

      _this.setData({
        addressList: res?.list
      })
    });
  },
  handleNewaddress(e) {
    let item = JSON.stringify(e.currentTarget.dataset.item)
    wx.navigateTo({
      url: `../newAddress/index?data=${item}`,
    })
  },

  confirmAddress(event) {
    console.log('confirmAddress', event);
    const origin = getApp().globalData?._navigateOrigin ?? '';
    const currentItme = event.currentTarget.dataset.item;
    if (origin !== 'dzqrTransit') return;
    wx.navigateTo({
      url: `/pages/dzqrTransit/index?item=${JSON.stringify(currentItme)}`,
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
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      let roldId = wx.getStorageSync('user');
      if (roldId.type == 0) {
        this.getTabBar().setData({
          selected: 3,
          list: USER_PAGE.memberTabbarList
        })
      } else {
        this.getTabBar().setData({
          selected: 3,
          list: USER_PAGE.adminTabbarList
        })
      }

    }
    this.getWxDjdzPage()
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