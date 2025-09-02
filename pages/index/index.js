// pages/index/index.js
import {USER_PAGE} from '../../config/common'
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    faceCheckData: '',
    clerk: '',
    dept: '',
    assistant: '',
    initFlag: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    let role= wx.getStorageSync('role')
    if(!role) {
      wx.reLaunch({
        url: '../login/login'
      })
    }
    for(let i=0; i< role.roles?.length; i++) {
      if(role.roles[i] === 'clerk'){
        this.data.clerk = role.roles[i]
      }
      if(role.roles[i] === 'dept'){
        this.data.dept = role.roles[i]
      }
      if(role.roles[i] === 'assistant'){
        this.data.assistant = role.roles[i]
      }
    }
    this.setData({
      clerk: this.data.clerk,
      dept: this.data.dept,
      assistant: this.data.assistant,
      openid: role.openid,
      initFlag: role.initFlag
    })
  },
  handleJump:function(e) {
    let type = e.currentTarget.dataset.id
    let loginParam = {
      type: type,
      openid: this.data.openid,
      name: '',
      zjhm: ''
    }
    wx.request({
      method: 'post',
      url: common.apiServer + 'wx/user/selectWxType',
      data: loginParam,
      header: {
        'content-type': 'application/x-www-form-urlencoded' // 默认值
      },
      success(res) {

        let result = res.data;
        if (result.status == '0') {
          if (result.result.loginSuccess) {
            let user = {
              name: result.result.name,
              type: type,
              sessionId: result.result.sessionId,
              roles: result.result.roles
            }
            wx.setStorageSync('user', user)
            wx.reLaunch({
              url: '../home/index'
            })
          } else {
            wx.showToast({
              title: result.result.remark,
              icon: "none"
            });
            wx.hideLoading();
          }
        } else {
          wx.showToast({
            title: '进入平台失败!',
            icon: "none"
          })
        }
        wx.hideLoading();
      },
      fail: () => {
        wx.showToast({
          title: "网络请求失败",
          icon: "none"
        });
        wx.hideLoading();
      }
    })
  },
  handleJumpDsr() {
    wx.reLaunch({
      url: '/pages/dsrLogin/index',
      // url: '/pages/home/index',
    })
  },
  // facialRecognitionVerify: function () {
  //   // 1.检测设备是否支持人脸识别
  //   console.log('0000',22222)

  //     　　　　　　// 2.调用人脸识别
  //             　　wx.startFacialRecognitionVerify({
  //                  name: "赵志强", //姓名
  //                  idCardNumber: "431125198906032018", //身份证号
  //                  checkaliveType: 1,
  //                  //人脸识别成功回调通知
  //                 success (res) {
  //                 var verifyResult = res.verifyResult;
  //                 console.log('2222222',verifyResult)
  //               },
  //               //人脸识别失败的回调通知
  //                   'fail': function (res) {
  //                       console.log(res,"失败");
  //                       wx.showModal({
  //                         title: '提示',
  //                         showCancel: false,
  //                         content: "人脸识别失败！" + res.errCode+","+res.errMsg,
  //                         success: function (res) {
  //                           if (res.confirm) {
  //                               wx.navigateTo()
  //                           }
  //                         }
  //                       });
  //                   }
  //                  });
  // },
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
          selected: 0,
          list: USER_PAGE.memberTabbarList
        })
      } else {
        this.getTabBar().setData({
          selected: 0,
          list: USER_PAGE.adminTabbarList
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