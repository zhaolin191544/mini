// pages/dsrClbc/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js');
var host = common.apiServer;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    folderId: '',
    lianFile: [],

  },
  fileBcDe(el) {
    const _this = this
    const imaId = el.currentTarget.dataset.id.id
    const status = el.currentTarget.dataset.id.signStatus
    _this.setData({
      status: status
    })
    wx.showModal({
      title: '是否确认删除材料？',
      content: '',
      complete: (res) => {
        if (res.cancel) {}
        if (res.confirm) {
          if (_this.data.status == 1) {
            wx.showToast({
              title: '签署文件不能被删除',
              icon: 'error'
            })
          } else {
            let obj = {
              ids: imaId,
            }
            let reuqest = new sendRequest(obj)
            reuqest.send("a/oaFilemanager/wxDeleteFile", "POST", function (res) {
              wx.showToast({
                title: res,
                icon: 'success',
                duration: 1000
              })
              _this.wsListCl(_this.data.petitionCodeClbc)
            })
          }
        }
      }
    })


  },
  uploadFileTjy(e) {
    const _this = this
    const folderId = e.currentTarget.dataset.item.folderId
    _this.setData({
      folderId: folderId
    })
    const tokenDateList = wx.getStorageSync('user').sessionId
    if (e.currentTarget.dataset.item.isSignFloder == true) {
      wx.navigateTo({
        url: '/pages/dsrWsUpload/index?petitionCode=' + _this.data.petitionCodeClbc,
      })
    } else {
      wx.chooseMessageFile({
        count: 10,
        type: 'file',
        extension: ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'txt', 'jpg', 'jpeg', 'png', 'gif', 'mp3', 'mp4', 'mov', 'avi', 'pdf'],
        success(res) {

          wx.uploadFile({
            url: host + 'a/file/oa/uploadAndSaveBiz',
            filePath: res.tempFiles[0].path,
            header: {
              'x-token': tokenDateList,
              'content-Type': 'application/form-data'
            },
            name: 'file',
            formData: {
              bizType: _this.data.petitionCodeClbc,
              uploadType: 'all',
              fileName: res.tempFiles[0].name,
              bizKey: _this.data.folderId
            },
            success: function (res) {
              if (res.statusCode === 200) {
                wx.showToast({
                  title: '上传成功',
                  icon: '',
                  duration: 2000
                })
              }
              _this.wsListCl(_this.data.petitionCodeClbc)

            },
            fail: function (error) {
              console.error(error);
              wx.showToast({
                title: '上传失败',
                icon: ''
              })
              _this.setData({
                savBollon: false
              })
            },
          })
        }
      })
    }
  },
  // 
  onChangeCollCl(event) {
    const _this = this
    for (const item of _this.data.lianFile) {
      if (item.id === event.currentTarget.dataset.item.id) {
        item.isElosed = !item.isElosed
        break
      }
    }
    _this.setData({
      lianFile: _this.data.lianFile
    });
  },
  clbcTz() {
    wx.navigateTo({
      url: '/pages/dsrTjFile/index.wxml',
    })
  },
  onChangeColl(event) {
    const _this = this
    for (const item of _this.data.lianFile) {
      if (item.id === event.currentTarget.dataset.item.id) {
        item.isExpanded = !item.isExpanded
        break
      }
    }
    _this.setData({
      activeName: event.detail,
      lianFile: _this.data.lianFile
    });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      petitionCodeClbc: options.petitionCode
    })
    this.wsListCl(options.petitionCode)

  },
  wsListCl(code) {
    const _this = this
    let obj = {
      showFolder: 1,
      petitionCode: code,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/oaFilemanager/findAjFileList", "POST", function (res) {
      _this.setData({
        lianFile: res.slice(1, )
      })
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
    this.wsListCl(this.data.petitionCodeClbc)
    // this.uploadFile()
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