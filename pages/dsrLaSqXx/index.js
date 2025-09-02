// pages/dsrLaSqXx/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js');
Page({

  /**
   * 页面的初始数据
   */
  data: {
    ajxxidData: '',
    imageGroups: [{
      imageUrl: '/static/images/wenjain-icon@2x.png',
      text: '起诉状'
    }, ],
    tokenSxx: '',
    ssInformation: '',
    currentDate: '',
    nameInfo:'',
    dataList: [],       // 原始数据数组
    displayData: [],    // 当前显示的数据
    isExpanded: false,  // 是否展开全部
    defaultShowCount: 2 // 默认显示数量
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const currentDate = new Date().toISOString().substring(0, 10)
    const token = wx.getStorageSync('user')
    this.setData({
      ajxxidData: options.ajxxidData,
      tokenSxx: token.sessionId,
      nameInfo: token.name,
      ssInformation: options.ssInformation,
      currentDate: currentDate
    })
    this.wsList()
  },

  
  // 切换展开/收起状态
  toggleDisplay() {
    const { dataList, isExpanded, defaultShowCount } = this.data;
    this.setData({
      isExpanded: !isExpanded,
      displayData: isExpanded 
        ? dataList.slice(0, defaultShowCount) 
        : dataList
    });
  },
  wsUploadPc() {
    const _this = this
    wx.chooseMessageFile({
      count: 5,
      type: 'all',
      extension: ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'txt', 'jpg', 'jpeg', 'png', 'gif', 'mp3', 'mp4', 'mov', 'avi', 'pdf'],
      success(res) {
        wx.uploadFile({
          url: common.apiServer + 'a/file/oa/uploadAndSaveBiz',
          filePath: res.tempFiles[0].path,
          header: {
            'x-token': _this.data.tokenSxx,
            'content-Type': 'application/form-data'
          },
          name: 'file',
          formData: {
            bizType: _this.data.ssInformation, //id
            uploadType: 'all',
            fileName: res.tempFiles[0].name,
          },
          success: function (res) {
            if (res.statusCode) {
              wx.showToast({
                title: '上传成功',
                icon: 'success'
              })
            }
            _this.setData({
              savBollon: true,
            })
            _this.wsList(_this.data.xaingqingInfo)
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
      },
    })

  },
  onChangeCollCl(event) {
    const _this = this
    if (_this.data.openIndex == 1) {
      for (const item of _this.data.newLianFile) {
        if (item.name === event.currentTarget.dataset.item.name) {
          item.isElosed = !item.isElosed
          break
        }
      }
    } else {
      for (const item of _this.data.lianFile) {
        if (item.name === event.currentTarget.dataset.item.name) {
          item.isElosed = !item.isElosed
          break
        }
      }
    }
    _this.setData({
      lianFile: _this.data.lianFile,
      newLianFile: _this.data.newLianFile,
    });
  },
  toggleDisplayClick(){
    const { lianFile, isExpanded, defaultShowCount } = this.data;
    this.setData({
      isExpanded: !isExpanded,
      displayData: isExpanded 
        ? lianFile.slice(0, defaultShowCount) 
        : lianFile
    });
  },
  wsList() {
    const token = wx.getStorageSync('user')
    const _this = this
    let obj = {
      showFolder: 1,
      petitionCode: _this.data.ssInformation,
      personCode: token.sessionId,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/oaFilemanager/findAjFileList", "POST", function (res) {
      _this.setData({
        lianFile: res,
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
    this.wsList()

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