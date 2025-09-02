// pages/dsrTjFile/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isBack: true,
    uploadId: '',
    uploadUrl: '',
    fileName: '',
    signStatus: '',
    imagUrl: '',
    fielNotPdf: '', //判断是否是pdf文件
    isPreviewFile: false //判断是否已打开文件

  },

  imagePreview(e) {
    const current = e.currentTarget.dataset.src
    wx.previewImage({
      current: current,
      urls: [current],
    })
  },
  qrqs() {
    wx.reLaunch({
      url: '/pages/dsrQm/index.wxml',
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const fielNotPdf = options.fileName.substring(options.fileName.lastIndexOf(".") + 1)
    const urlSlice = options.url
    wx.showLoading({
      title: '加载中...',
    })
    const uploadIdUrl = common.apiServer + 'oaFilePreview' + urlSlice + '?source=preview' + '&uploadId=' + options.uploadId
    if (uploadIdUrl) {
      wx.hideLoading()
    }
    this.setData({
      fielNotPdf: fielNotPdf,
      signStatus: options.signStatus,
      fileId: options.fileId,
      fileName: options.fileName,
      petitionCodeClbc: options.petition,
      imagUrl: uploadIdUrl,
      uploadId: options.uploadId
    })
  },
  baseToBlob(dataUrl) {
    const raw = window.atob(dataUrl)
    var uInt = new Uint8Array(raw.length)
    for (let i = 0; i < raw.length; i++) {
      uInt[i] = raw.charCodeAt(i)
    }
    return new Blob([uInt], {
      type: ""
    })
  },
  // 下载图片
  onDownloadimg() {
    let _this = this
    wx.showLoading({
      title: '加载中...',
    })
    let move = 'source=preview&'
    let imagUrl = _this.data.imagUrl.replace(new RegExp(move, 'g'), '')
    console.log(imagUrl)
    let ipPc = wx.getDeviceInfo()
    if (ipPc.platform === "windows") {
      wx.downloadFile({
        url: imagUrl,
        success: function (res) {
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            showMenu: true,
            success: function (data) {
              wx.hideLoading()
              wx.showModal({
                title: '提示',
                content: '保存成功!',
                modalType: false
              })
            },
            fail: function (error) {
              wx.hideLoading()
            }
          })
        },
        fail: function (error) {
          console.log(error)
          wx.hideLoading()
        }
      })
    } else {
      wx.downloadFile({
        url: imagUrl,
        success: function (res) {
          wx.openDocument({
            filePath: res.tempFilePath,
            showMenu: true,
            success: function (data) {
              console.log('文档打开成功');
              wx.hideLoading()
              _this.setData({
                isPreviewFile: true

              })
            },
            fail: function (error) {
              wx.hideLoading()
            }
          })
        },
        fail: function (error) {
          console.log(error)
          wx.hideLoading()
        }
      })
    }
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    this.data.fielNotPdf == 'pdf' ? '' : this.onDownloadimg()
    // this.onDownloadimg()
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    wx.setStorageSync('backPrams', {
      isBack: 'true'
    })

    if (this.data.isPreviewFile) {
      wx.navigateBack({
        delta: 1,
      })
      this.setData({
        isPreviewFile: false
      })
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