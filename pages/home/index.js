// pages/my/index.js
import {
  USER_PAGE
} from '../../config/common'
Page({

  /**
   * 页面的初始数据
   */
  data: {
    user: '',
    avater: '',
    name: '',
    type: '',
    initFlag: false,
    showSubScrib: false, // 是否显消息通知弹框
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // this.onGetUserInfo()
    this.setData({
      showSubScrib: true
    })
  },

  handleIsLogin(){
    if (this.data.user) {
      return true;
    } else {
      wx.showModal({
        title: '提示',
        content: '当前用户未登录，是否前往登录？',
        confirmText: '前往登录',
        cancelText: '取消',
        complete: (res) => {
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/login/login',
            })
          }
        }
      })
    }
  },

  // 作为首页时候，未登录点击登录
  handleLogin(){
    wx.navigateTo({
      url: '/pages/login/login',
    })
  },

  // 未登录时显示的结构触发方法
  handleToLogin(){
    this.handleIsLogin();
  },

  // 关闭消息通知弹框
  handleCloseSubscrib(){
    this.setData({
      showSubScrib: false
    })
  },

  // 跳转我的案件
  handelLinkAj() {
    return wx.showToast({
      title: '功能暂未开放',
      icon: 'none'
    })
    const roleType = wx.getStorageSync('user')
    if (roleType.type == 0 || roleType.type == 2) {
      wx.reLaunch({
        url: '../myPetition/index'
      })
    } else if (roleType.type == 1) {
      wx.reLaunch({
        url: '../zhuliPetition/index'
      })
    }
  },
  // 跳转我的调解
  handelLinkTj() {
    const temp = this.handleIsLogin();
    if (!temp) return;

    if (this.data.type == 0) {
      wx.reLaunch({
        url: '../calendar/index'
      })
    } else if (this.data.type == 2) {
      wx.showToast({
        title: '功能暂未开放',
        icon: 'none',
        duration: 1000
      })
      // wx.reLaunch({
      //   url: '/pages/dsrLaxx/index',
      // })
    } else {
      wx.reLaunch({
        url: '/pages/zhuliMyTask/index',
      })
    }
  },
  handelLinkSp() {
    const temp = this.handleIsLogin();
    if (!temp) return;
    if (this.data.type == 0) {
      wx.reLaunch({
        url: '../spList/index'
      })
    } else if (this.data.type == 1) {
      wx.navigateTo({
        url: '/pages/myMessageInfo/index',
      })
    } else if (this.data.type == 2) {
      wx.reLaunch({
        url: '/pages/dsrMySending/index',
      })
    }
  },
  handelLinkSpSd() {
    const temp = this.handleIsLogin();
    if (!temp) return;
    if (this.data.type == 0) {
      wx.reLaunch({
        url: '../spList/index'
      })
    } else if (this.data.type == 1) {
      wx.showToast({
        title: '功能暂未开放',
        icon: 'none',
        duration: 1000
      })
      // wx.navigateTo({
      //   url: '/pages/myMessageInfo/index',
      // })
    } else if (this.data.type == 2) {
      wx.reLaunch({
        url: '../dsrDzqr/index',
      })
    }
  },
  handelLinkGr() {
    const temp = this.handleIsLogin();
    if (!temp) return;
    wx.reLaunch({
      url: '/pages/person/index'
    })
  },
  handelLinkGrLa() {
    return wx.showToast({
      title: '功能暂未开放',
      icon: 'none'
    })
    wx.navigateTo({
      url: '/pages/dsrLaxx/index'
    })
  },
  handelLinkSh() {
    const temp = this.handleIsLogin();
    if (!temp) return;
    wx.navigateTo({
      url: '/pages/zhuliMyReview/index',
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

    // let role = wx.getStorageSync('role')
    // if (!role.initFlag) {
    //   wx.reLaunch({
    //     url: '/pages/index/index'
    //   })
    // }

    let roldId = wx.getStorageSync('user')
    if (!roldId) {
      wx.hideTabBar();
      return
    }
    this.setData({
      user: roldId,
      name: roldId.name,
      type: roldId.type
    })

    let _this = this
    if (typeof _this.getTabBar === 'function' && _this.getTabBar()) {
      if (roldId.type == 0) {
        _this.getTabBar().setData({
          selected: 0,
          list: USER_PAGE.memberTabbarList
        })
      } else if ((roldId.type == 2 || roldId.type == 3)) {
        // debugger
        _this.getTabBar().setData({
          selected: 0,
          list: USER_PAGE.adminTabbarList
        })
      } else if (roldId.type == 1) {
        _this.getTabBar().setData({
          selected: 0,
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
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})