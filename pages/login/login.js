var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
var _this
Page({
  data: {
    appid: '',
    code: '',
    type: '',
    openid: '',
    isAgree: 0,
    isChecked: false,
    serviceTrue: false,
    privacyTrue: false
  },
  onLoad: function (option) {
    _this = this
    _this.setData({
      type: option.type
    })
    this.login()
  },
  login: function () {
    _this = this
    wx.showLoading({
      title: "登陆中"
    });
    wx.login({
      success(res) {
        console.log(res, 'wx.login');

        const loginParam = {
          appid: common.appid,
          code: res.code, // res.code 0a3fA3ml2bcvle4HKnll2llZnj0fA3m4
          // type: _this.data.type,
          // magicNumber: 'daoqinfang',
        }
        wx.request({
          method: 'post',
          url: common.apiServer + 'wx/user/login2',
          data: loginParam,
          header: {
            'content-type': 'application/x-www-form-urlencoded' // 默认值
          },
          success(res) {
            console.log(res.data, 'login2');
            let role = {
              openid: res.data.result.openid,
            }
            wx.setStorageSync('role', role);

            let result = res.data;

            console.log("result", result)
            if (result.status == '0') {
              if (result.result.loginSuccess) {
                let role = {
                  roles: result.result.roles,
                  openid: result.result.openid,
                  initFlag: result.result.initFlag
                }
                console.log(role, 'login2——role');
                wx.setStorageSync('role', role);
                if (result.result.initFlag) {
                  wx.reLaunch({
                    url: '../index/index'
                  })
                } else {
                  console.log(result, 'login2 initFlag=false');
                  wx.navigateTo({
                    url: `/pages/register/index?openid=${result.result.openid}`,
                  })
                }
              } else {
                wx.showToast({
                  title: result.result.remark,
                  icon: "none"
                });
                _this.setData({
                  openid: result.result.openid
                })
                wx.hideLoading();
              }
            } else {
              wx.showToast({
                title: result.result?.remark,
                icon: "none"
              })
            }
            wx.hideLoading();
          },
          fail: (err) => {
            console.log(err, 'login2 sb');

            wx.showToast({
              title: "网络请求失败",
              icon: "none"
            });
            wx.hideLoading();
          },
          complete: () => {
            wx.hideLoading();
          }
        })
      }
    })
  },

  // 暂不验证
  handleReback(){
    wx.navigateBack({
      delta: 1
    })
  },

  getPhoneNumber(e) {
    let _this = this;
    if (_this.data.isAgree == 0) {
      wx.showModal({
        title: '提示',
        content: '请阅读《服务协议》《隐私条约》并勾选同意E助手提供服务'
      });
      return;
    }
    wx.request({
      method: 'post',
      url: common.apiServer + 'wx/user/register2',
      data: {
        appid: common.appid,
        openid: _this.data.openid,
        code: e.detail.code,
        // type: _this.data.type,
        // zjhm: _this.data.type === '2' ? _this.data.type : undefined,
        // name: _this.data.type === '2' ? _this.data.type : undefined
      },
      header: {
        'content-type': 'application/x-www-form-urlencoded' // 默认值
      },
      success(res) {
        var result = res.data;
        if (result.status == '0') {
          let role = {
            roles: result.result.roles,
            openid: result.result.openid,
            initFlag: result.result.initFlag
          }
          wx.setStorageSync('role', role)
          if (result.result.loginSuccess) {
            wx.reLaunch({
              url: '../index/index'
            })
          } else {
            wx.showToast({
              title: "查不到您的信息，请联系管理员添加。",
              icon: "none"
            })
          }
        } else {
          wx.showToast({
            title: result.reason,
          })
        }
      },
    })
  },
  toRegister() {
    if (this.data.isAgree == 0) {
      return wx.showModal({
        title: '提示',
        content: '请阅读《服务协议》《隐私条约》并勾选同意E助手提供服务',
        success: (res) => {
          if (res.confirm) {
            this.setData({
              isAgree: 1,
              isChecked: true
            })
          }
        }
      });
    }

    wx.navigateTo({
      url: `/pages/register/index`,
    })
  },

  goList() {
    wx.reLaunch({
      url: '/pages/myPetition/index',
    })
  },
  checkChange(e) {
    if (this.data.isAgree == 0) {
      this.setData({
        isAgree: 1,
        isChecked: true
      })
    } else {
      this.setData({
        isAgree: 0,
        isChecked: false
      })
    }
  },
  handleOpenSer() {
    this.setData({
      serviceTrue: true
    })
  },
  onCloseService() {
    this.setData({
      serviceTrue: false
    })
  },
  handleOpenPrivacy() {
    this.setData({
      privacyTrue: true
    })
  },
  onClosePrivacy() {
    this.setData({
      privacyTrue: false
    })
  }
})