// pages/register/index.js
const common = require('../../common')
const dictData = require('../../utils/dict')
import {
  startEid
} from '../../mp_ecard_sdk/main'
import {
  validateIdCard
} from '../../utils/regValidate'

Page({

  /**
   * 页面的初始数据
   */
  data: {
    openid: '',
    isFirstStep: true,
    name: '',
    idNum: '',
    phoneNum: '',

    popupShow: true,

    sheetShow: false,
    idTypeOpts: [], // 证件种类列表
    idTypeVal: '', // 证件种类

    isAgree: true,

    // 输入框错误提示信息
    rules: {
      idNum: {
        message: '',
        pass: false
      },
    },
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.getGetZjzlDict();

    //获取login缓存openid
    const {
      openid
    } = wx.getStorageSync('role');
    this.setData({
      openid: openid
    })
  },

  // 输入框输入
  input(event) {
    const key = event.currentTarget.dataset.type
    this.setData({
      [key]: event.detail
    })
    if (key === 'idNum') {
      this.validateId(event.detail)
    }
  },

  // 校验证件号码
  validateId(idNum) {
    const test = validateIdCard(idNum, this.data.idTypeVal);
    if (!test) {
      this.setData({
        ['rules.idNum.message']: '请填写正确的证件号码',
        ['rules.idNum.pass']: false
      })
    } else {
      this.setData({
        ['rules.idNum.message']: '',
        ['rules.idNum.pass']: true
      })
    }
  },

  openSheet() {
    this.setData({
      sheetShow: true
    })
  },

  closeSheet() {
    this.setData({
      sheetShow: false
    })
  },
  selectSheet(event) {
    this.setData({
      idTypeVal: event.detail.name
    })
    this.validateId(this.data.idNum)
  },


  // 证件类型
  getGetZjzlDict() {
    const list = dictData.zjzlDict.map(res => {
      return {
        name: res.name
      };
    })
    this.setData({
      idTypeOpts: list,
      idTypeVal: list[0].name
    })
  },

  confirmPopup(event) {
    const openid = this.data.openid ?? wx.getStorageSync('role')?.openid

    console.log({
      appid: common.appid,
      openid: openid,
      code: event.detail.code,
    }, 'payload');

    wx.request({
      method: 'post',
      url: common.apiServer + 'wx/user/register2',
      header: {
        'content-type': 'application/x-www-form-urlencoded'
      },
      data: {
        appid: common.appid,
        openid: openid,
        code: event.detail.code,
      },
      success: (res) => {
        console.log(res, 'register2');
        const status = res.data.status;
        const result = res.data.result;
        if (status == '0') {
          this.setData({
            popupShow: false,
            phoneNum: result.phone
          })
          wx.showToast({
            title: "已获取手机号",
            icon: "none"
          })
        } else {
          wx.showToast({
            title: result.reason,
          })
        }
      },
      complete: () => {
        this.setData({
          popupShow: false
        })
      }
    })
  },
  onClosePopup() {
    this.setData({
      popupShow: false
    })
  },

  validateIdentity() {
    if (!this.data.name) return wx.showToast({
      title: '姓名不能为空',
      icon: 'error'
    })
    if (!this.data.idNum) return wx.showToast({
      title: '证件号码不能为空',
      icon: 'error'
    })
    if (!this.data.rules.idNum.pass) return;

    if (!this.data.phoneNum) return wx.showToast({
      title: '手机号码不能为空',
      icon: 'error'
    })

    const _data = this.data.openid ? {
      bizType: 'realNameAuth',
      name: this.data.name,
      idCard: this.data.idNum,
      openid: this.data.openid,
    } : {
      bizType: 'realNameAuth',
      name: this.data.name,
      idCard: this.data.idNum,
    }

    this.getWxFaceIdFlag().then((res) => {
      console.log("res[需要人脸核身]", res)
      wx.request({
        method: 'post',
        url: common.apiServer + 'wx/faceid/getEidToken',
        data: _data,
        success: (res) => {

          console.log(res, 'getEidToken');
          const reqStatus = res.data.status;
          const token = res.data?.result?.eidToken;
          if (reqStatus == "0") {
            startEid({
              data: {
                token: token
              },
              verifyDoneCallback: (res) => {
                const {
                  token: eidToken,
                  verifyDone
                } = res;
                console.log('核身token', token);
                console.log('是否完成', verifyDone);
                if (verifyDone) {
                  wx.request({
                    method: 'GET',
                    url: common.apiServer + `wx/faceid/getEidResult?eidToken=${eidToken}`,
                    header: {
                      'content-type': 'application/x-www-form-urlencoded'
                    },
                    success: (res) => {
                      console.log(res, '小程序人脸是否通过信息');
                      const isPass = res.data.result;
                      const status = res.data.status;
                      if (status != '0') return wx.showToast({
                        title: res.data?.reason ?? '未知错误',
                        icon: 'none'
                      })
                      if (isPass) {
                        this.setData({
                          isFirstStep: false
                        })
                        this.register();
                        // wx.reLaunch({
                        //   url: '/pages/index/index'
                        // })
                      } else {
                        let timeId = setTimeout(() => {
                          wx.showToast({
                            title: '人脸识别未通过',
                            icon: 'error'
                          })
                          clearTimeout(timeId)
                        }, 100)

                      }
                    },
                    fail: () => {
                      wx.showToast({
                        title: '获取人脸结果失败',
                        icon: 'error'
                      })
                    },
                  })
                }
              }
            })
          } else {
            wx.showToast({
              title: result.reason,
              icon: 'none'
            })
          }
        },
      })
    }).catch(err => {
      console.log("err[不需要人脸核身]", err)
      this.setData({
        isFirstStep: false
      })
      this.register();
    })
  },
  toSignature() {
    wx.navigateTo({
      url: `/pages/dsrQm/index?type=loginSign`,
    })
  },

  register() {
    const storageUser = wx.getStorageSync('user') ?? {};
    wx.request({
      method: 'post',
      url: common.apiServer + 'wx/user/register3',
      data: {
        sjhm: this.data.phoneNum,
        zjhm: this.data.idNum,
        name: this.data.name,
        openid: this.data.openid
      },
      header: {
        'x-token': storageUser.sessionId ?? '',
        'content-type': 'application/x-www-form-urlencoded' // 默认值
      },
      success: (res) => {
        var result = res.data;

        if (result.status == '0') {
          let user = {
            ...storageUser,
            name: result.result.name,
            sessionId: result.result.sessionId,
            roles: result.result.roles
          }
          wx.setStorageSync('user', user)
          if (result.result.loginSuccess) {
            this.toSignature();
          } else {
            wx.showToast({
              title: "查不到您的信息，请联系管理员添加。",
              icon: "none"
            })
          }
        } else {
          wx.showToast({
            title: '登陆失败!',
          })
        }
      },
    })

  },

  // 获取配置校验是否需要进行人脸核身：1 开启； 0 不开启
  getWxFaceIdFlag() {
    return new Promise((resolve, reject) => {
      wx.request({
        method: 'post',
        url: common.apiServer + 'wx/user/getWxFaceIdFlag',
        success: (res) => {
          const {
            data
          } = res;
          if (data.result == '1') {
            resolve(data);
          } else {
            reject(false)
          }
        },
        fail: (err) => {
          reject(err);
        }
      })
    })
  },

  //-------------------


  onChange() {
    this.setData({
      isAgree: !this.data.isAgree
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