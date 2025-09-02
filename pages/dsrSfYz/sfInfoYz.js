// pages/dsrSfYz/sfInfoYz.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
import {
  startEid
} from '../../mp_ecard_sdk/main'
import {
  validateIdCard
} from '../../utils/regValidate'
const dictData = require('../../utils/dict.js')

Page({

  /**
   * 页面的初始数据
   */
  data: {
    idCard: '',
    showNation: true,
    yzPhone: '', //验证手机号
    showZjlx: false, // 是否展开证件类型选择
    columns: [], // 证件类型选择列表
    zjkxSelect: '', //身份证选择
    pensonName: '', //个人信息名字
    editName: false,
    editZjhm: false,
    openid: '',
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
    const user = wx.getStorageSync('user')
    const openid = wx.getStorageSync('role').openid
    this.setData({
      pensonName: options.name,
      idCard: options.zjhm,
      openid
    })

  },

  // 证件类型
  getGetZjzlDict() {
    const list = dictData.zjzlDict.map(res => {
      return res.name;
    })
    this.setData({
      columns: list,
      zjkxSelect: list[0]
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

  popFun() {
    this.setData({
      showNation: false,
      showZjlx: false
    })
  },
  openNation() {
    this.setData({
      showNation: true,
    })
  },
  // 手机号获取
  getPhoneNumber(e) {
    console.log('44444444', e);

    let _this = this
    wx.request({
      method: 'post',
      url: common.apiServer + 'wx/user/getPhone',
      data: {
        code: e.detail.code, // _this.data.openid
      },
      header: {
        'content-type': 'application/x-www-form-urlencoded' // 默认值
      },
      success(res) {
        if (res.statusCode == 200) {
          _this.setData({
            yzPhone: res.data.result,
            showNation: false
          })
        } else {
          wx.showToast({
            title: 'title',
          })
        }
      },
    })
  },

  // 校验证件号码
  validateId(idNum) {
    const test = validateIdCard(idNum, this.data.zjkxSelect);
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

  // 展示证件类型选择器
  zjlxSel() {
    this.setData({
      showZjlx: true
    })
  },

  // 选择证件类型
  pickerConfirm(e) {
    console.log("e", e)
    const zjkxSelect = e._relatedInfo.anchorRelatedText
    this.setData({
      zjkxSelect: zjkxSelect,
      showZjlx: false
    })
    this.validateId(this.data.idCard)
  },

  // 点击证件号码获取焦点
  zjhmChange() {
    this.setData({
      editZjhm: true,
    })
  },

  // 输入证件号码触发
  handleInputIdCard(event){
    this.validateId(event.detail.value)
  },

  // 失去焦点
  zjhmChange2() {
    this.setData({
      editZjhm: false,
    })
  },
  nameChange() {
    this.setData({
      editName: true
    })
  },
  nameChange2(e) {
    this.setData({
      editName: false
    })
  },


  validateIdentity() {
    if (!this.data.pensonName) return wx.showToast({
      title: '姓名不能为空',
      icon: 'error'
    })
    if (!this.data.idCard) return wx.showToast({
      title: '证件号码不能为空',
      icon: 'error',
    })
    if (!this.data.rules.idNum.pass) return;

    if (!this.data.yzPhone) {
      wx.showToast({
        title: '请先获取手机号码',
        icon: 'error',
        duration: 800
      })

      setTimeout(() => {
        this.setData({
          showNation: true
        })
      }, 1000)
      return;
    }
    const _data = this.data.openid ? {
      bizType: 'realNameAuth',
      name: this.data.pensonName,
      idCard: this.data.idCard,
      openid: this.data.openid,
    } : {
      bizType: 'realNameAuth',
      name: this.data.pensonName,
      idCard: this.data.idCard,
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

                        let user1 = {
                          name: this.data.pensonName,
                        }
                        const user = Object.assign(wx.getStorageSync('user') ?? {}, user1)
                        wx.setStorageSync('user', user)
                        console.log(wx.getStorageSync('user'), 'getStorageSync(user)');

                        this.toSignature();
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
              title: res.data?.reason,
              icon: 'none'
            })
          }
        },
      })
    }).catch(err => {
      console.log("err[不需要人脸核身]", err)
      this.register()
    })
  },

  toSignature() {
    wx.navigateTo({
      url: `/pages/dsrQm/index?type=updateInfo`,
    })
  },

  register() {
    const storageUser = wx.getStorageSync('user') ?? {};
    wx.request({
      method: 'post',
      url: common.apiServer + 'wx/user/register3',
      data: {
        sjhm: this.data.yzPhone,
        zjhm: this.data.idCard,
        name: this.data.pensonName,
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