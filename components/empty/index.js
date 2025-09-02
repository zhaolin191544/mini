// components/empty/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js');
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    message: {
      type: String,
      value: ''
    },
    imagUrl: {
      type: String,
      value: ''
    },
    btn: {
      type: String,
      value: ''
    },
    xaingqingInfo: {
      type: String,
      value: ''
    },
    
  },

  /**
   * 组件的初始数据
   */
  data: {
    xaingqingInfo:'',
    filePath: '',
    fileName:''

  },

  /**
   * 组件的方法列表
   */
  methods: {
    zjUpload(){
      const _this = this
      wx.chooseMessageFile({
        count: 10,
        type: 'file',
        extension: ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'txt', 'jpg', 'jpeg', 'png', 'gif', 'mp3', 'mp4', 'mov', 'avi','pdf'],
        success(res) {
          const token = wx.getStorageSync('user')
          if (res.tempFiles[0].path || res.tempFiles[0].path.name) {
            wx.uploadFile({
              url: common.apiServer + 'a/file/oa/uploadAndSaveBiz',
              filePath: res.tempFiles[0].path,
              header: {
                'x-token': token.sessionId,
                'content-Type': 'application/form-data'
              },
              name: 'file',
              formData: {
                bizType: _this.data.xaingqingInfo,
                uploadType: 'all',
                fileName: res.tempFiles[0].name,
              },
              success: function (res) {
                if (res.statusCode === 200) {
                  wx.showToast({
                    title: '上传成功',
                    icon: '',
                    duration: 2000
                  })

                  _this.setData({
                    savBollon: true
                  })
                  _this.triggerEvent('confirmQm');  
                }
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

        }
      })
    }

  }
})