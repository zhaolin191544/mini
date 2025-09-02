// pages/CS/index.js
var common = require('../../common.js')
var sendRequest = require('../../utils/signValidatedRequest.js')
var host = common.apiServer;
import {
  USER_PAGE
} from '../../config/common'
Page({

  /**
   * 页面的初始数据
   */
  data: {
    showReset: false, //撤回弹窗
    tabs: [{
        name: '送达中',
        index: 1
      },
      {
        name: '送达成功',
        index: 2
      },
      {
        name: '送达失败',
        index: 3
      },
    ],
    sendLoding: [],
    active: 0,
    tokenDate: '',
    pageNo: 1,
    pageSize: 10,
    ahSearch: '', //案号搜索
    toView: 0,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.onChangeInput = common.throttle(this.onChangeInput, 1000)
    const token = wx.getStorageSync('user')
    this.setData({
      ajid: options.ajid,
      tokenDate: token.sessionId,
      tabIndex: '3',
      pageNo: 1,
      pageSize: 10
    })
    this.myTaskSendList()
  },
  onChange(e) {
    let index = e.detail.index
    if (index == 0) {
      this.setData({
        tabIndex: '3'
      })
    } else if (index == 1) {
      this.setData({
        tabIndex: '5'
      })
    } else {
      this.setData({
        tabIndex: '9'
      })
    }
    this.setData({
      active: index,
      pageNo: 1,
      sendLoding: []
    })
    this.myTaskSendList()
  },
  onChangeInput(e) {
    this.setData({
      ahSearch: e.detail.value
    })
    this.myTaskSendList()
  },
  //送达列表
  myTaskSendList(clear) {
    const _this = this
    let obj = {
      mc: _this.data.ahSearch || '',
      rwzt: _this.data.tabIndex,
      pageNo: _this.data.pageNo,
      pageSize: _this.data.pageSize
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSdRwPage", "POST", function (res) {
      const newZhuliPetitionList = clear ? [..._this.data.sendLoding, ...res.list] : res.list //列表替换
      const hasMore = res.list.hasMore || (res.list.length === 0) //判断是否有更多的数据
      _this.setData({
        sendLoding: newZhuliPetitionList,
        pageNo: _this.data.pageNo,
        hasMore: hasMore,
        isRefreshing: false,
        loading: false,
      })
    })
  },

  taskDetail(e) {
    const rwid = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '/pages/zhuliTaskDetail/index?rwid=' + rwid,
    })
  },
  // 图标撤回弹窗
  imgPop() {
    const _this = this
    _this.setData({
      show: false
    })
  },

  onClickShow() {
    this.setData({
      show: true
    });
  },

  onClickHide() {
    this.setData({
      show: false
    });
  },

  // 弹窗保存按钮
  submitReset() {
    //调用接口
    const _this = this
    _this.setData({
      show: false,
      value: ''
    })
  },
  // 点击按钮回到顶部
  topView() {
    this.setData({
      toView: 0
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
    const _this = this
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
          selected: 2,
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

  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onScrollToLower() {
    this.setData({
      pageNo: this.data.pageNo + 1
    })
    let clear = true
    this.myTaskSendList(clear)
    if (this.data.hasMore) {
      wx.showToast({
        title: '暂无更多',
        icon: 'none',
        duration: 1000
      })
      return
    }
  },
  onReachBottom() {
    this.setData({
      pageNo: this.data.pageNo + 1
    })
    let clear = true
    this.myTaskSendList(clear)
    if (this.data.hasMore) {
      wx.showToast({
        title: '暂无更多',
        icon: 'none',
        duration: 1000
      })
      return
    }
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})