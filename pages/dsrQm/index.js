const common = require("../../common");
// pages/dsrQm/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    imgOrCavBol: false,
    toastBol: false,
    visible: false,
    savBollon: false,
    fileUrl: '',
    visibleSave: false,
    fileNameQm: '',
    filePath: '',
    addressObj: '',
    sourceType: '',

    shopPopup: true, // 显示同意确认签名协议
    isAgree: true, // 是否同意
    url: '', // 返回对应页面
  },
  // 取消签名
  cancel() {
    const _this = this
    _this.setData({
      imgOrCavBol: false,
      savBollon: true,
    })
  },
  cancelQm() {
    console.log('131313');
  },
  confirmQm() {
    if (this.data.sourceType) {
      return this.loginSaveSignature();
    }
    if (this.data.addressObj) {
      this.addressDocument()
    } else {
      this.uploadDocument()
    }
  },
  //登录保存电子签名
  loginSaveSignature() {
    const x_token = wx.getStorageSync('user')?.sessionId ?? '';
    const openid = wx.getStorageSync('role').openid

    wx.uploadFile({
      url: common.apiServer + 'wx/user/saveSignPhoto',
      filePath: this.data.filePath,
      header: {
        "x-token": x_token,
        'Content-Type': 'application/form-data'
      },
      name: 'file',
      formData: {
        openid,
      },
      success: (res) => {
        let data = JSON.parse(res.data)
        console.log(res, 'loginSaveSignature', data, 'data');
        if (data.status == '0') {
          this.setData({
            toastBol: true,
            imgOrCavBol: true
          })
          const timeout = setTimeout(() => {
            const isLogin = this.data.sourceType === 'loginSign';
            const isUpdateInfo = this.data.sourceType === 'updateInfo';
            if (isLogin) {
              wx.reLaunch({
                url: '/pages/index/index'
              })
            }
            if (isUpdateInfo) {
              // wx.reLaunch({
              //   url: '/pages/person/index'
              // })
              if (this.data.url) {
                wx.reLaunch({
                  url: this.data.url
                })
              } else {
                wx.navigateBack({
                  url: '/pages/dsrPensonInfo/pensonInfo',
                  delta: 2
                })
              }
            }


            clearTimeout(timeout);
          }, 800);
        } else {
          wx.showToast({
            title: data.reason,
            icon: 'error'
          })
        }
      },
      fail: function () {
        wx.showToast({
          title: '提交失败',
          icon: 'error'
        })
      },
      complete: () => {
        this.cancel();
        this.setData({
          savBollon: true
        })
      }
    });
  },

  // 上传文书电子签名
  uploadDocument() {
    const _this = this
    const x_token = wx.getStorageSync('user').sessionId
    wx.uploadFile({
      url: common.apiServer + 'a/xf/fileSign/wxFileSign',
      filePath: _this.data.filePath,
      header: {
        "x-token": x_token,
        'Content-Type': 'application/form-data'
      },
      name: 'file',
      formData: {
        bizType: _this.data.petitionQm,
        uploadType: 'all',
        fileName: (_this.data.fileNameQm + x_token + "_签名.png").toString(),
        fileUploadIdList: _this.data.uploadId,
      },
      success: function (res) {
        let data = JSON.parse(res.data)
        if (res.statusCode == 200) {
          if (data.status == '0') {
            _this.setData({
              toastBol: true,
              imgOrCavBol: true
            })
            setTimeout(() => {
              wx.navigateBack({
                delta: 2
              })
            }, 1000);
          } else {
            wx.showToast({
              title: data.reason,
              icon: 'error'
            })
            _this.setData({
              savBollon: true
            })
          }
        }
      },
      fail: function (error) {
        wx.showToast({
          title: '提交失败',
          icon: 'error'
        })
        _this.setData({
          savBollon: true
        })
      },
    });
  },
  // 新增地址电子签名
  addressDocument() {
    let _this = this
    const x_token = wx.getStorageSync('user').sessionId
    const obj = _this.data.addressObj ? JSON.parse(_this.data.addressObj) : {}
    wx.uploadFile({
      url: common.apiServer + 'a/xf/dzqr/wxSaveDjdz',
      filePath: _this.data.filePath,
      header: {
        "x-token": x_token,
        'Content-Type': 'application/form-data'
      },
      name: 'file',
      formData: {
        ...obj
      },
      success: function (res) {
        let data = JSON.parse(res.data)
        if (res.statusCode == 200) {
          if (data.status == "0") {
            setTimeout(() => {
              wx.reLaunch({
                url: '/pages/dsrDzqr/index',
              })
            }, 1000);
          } else {
            wx.showToast({
              title: data.reason,
              icon: 'error'
            })
          }
        }
      },
      fail: function (error) {
        wx.showToast({
          title: '提交失败',
          icon: ''
        })
      },
    });
  },
  // 获取电子签名的图片
  saveToImageEvent(e) {
    this.setData({
      visible: true,
      filePath: e.detail,
      imgOrCavBol: true
    })
  },

  // 是否同意协议
  onChange() {
    this.setData({
      isAgree: !this.data.isAgree
    })
  },

  // 同意协议
  handleAgreeSign() {
    if (!this.data.isAgree) {
      return wx.showToast({
        title: '请先勾选阅读并同意协议',
      })
    }
    this.setData({
      shopPopup: false,
      visibleSave: true
    })
  },


  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    if (options.url) {
      this.setData({
        url: options.url
      })
    }

    if (options.type) {
      this.setData({
        sourceType: options.type
      })
    }

    if (options.data) {
      this.setData({
        addressObj: options.data,
      })
    } else {
      this.setData({
        petitionQm: options.petitionCodeClbc,
        fileNameQm: options.fileName,
        uploadId: options.uploadId
      })
    }
  },
  onCancel() {
    this.setData({
      visibleSave: false
    });
  },
  onConfirm() {
    this.setData({
      visibleSave: false
    });
    // 确认按钮TODO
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