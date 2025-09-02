// pages/dsrTjFile/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    uploadId: '',
    uploadUrl: '',
    fileName: '',
    signStatus: '',
    imagUrl: '',
    ahName: '',
    ah: ''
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
    const wsid = options.wsid
    const fileName = options.fileName
    this.ahSearch(options.ajid)
    const ah = options.ah
    const uploadIdUrl = common.apiServer + 'a/xf/sdInfo/downloadWsByFileId?fileId=' + wsid + "&fileName=" + fileName + '&preview'
    this.setData({
      ah: ah,
      fileName: options.fileName,
      imagUrl: uploadIdUrl,
      uploadId: options.uploadId
    })
  },
  ahSearch(ajid) {
    let _this = this
    let obj = {
      ajid: ajid, //案件id
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getAjjbxxDetail", "POST", function (res) {
      _this.setData({
        ahName:res.ah
      })
    });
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
    let move = '&preview'
    console.log(_this.data.imagUrl)
    let imagUrl = _this.data.imagUrl.replace(new RegExp(move, 'g'),'')
    console.log(imagUrl)
    let ipPc = wx.getDeviceInfo()
    if(ipPc.platform === "windows") {
      wx.downloadFile({
        url: imagUrl,
        success: function(res) {
          console.log(111,res)
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            showMenu: true,
            success: function(data) {
              wx.hideLoading()
              wx.showModal({
                title: '提示',
                content: '保存成功!',
                modalType: false
              })
            },
            fail:function(error){
              wx.hideLoading()
            }
          })
        },
        fail: function(error) {
          console.log(error)
          wx.hideLoading()
        }
      })
    }else{
      wx.downloadFile({
        url: imagUrl,
        success: function(res) {
          console.log(111,res)
          wx.openDocument({
            filePath: res.tempFilePath,
            showMenu: true,
            success: function(data) {
              wx.hideLoading()
            
              // wx.showModal({
              //   title: '提示',
              //   content: '保存成功!',
              //   modalType: false
              // })
            },
            fail:function(error){
              wx.hideLoading()
            }
          })
        },
        fail: function(error) {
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