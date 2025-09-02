// pages/dsrPensonInfo/pensonInfo.js
var common = require('../../common.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    name: '',
    idNum: '',
    phoneNum: '',
    signImgUrl: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // const imgUrl = wx.getStorageSync('urlImg')
    // const user = wx.getStorageSync('user')
    // this.setData({
    //   pensonName: user.name,
    //   xToken: user.sessionId
    // })
    // this.getPersonInfo();
  },
  getPersonInfo() {
    const user = wx.getStorageSync('user')
    this.setData({
      pensonName: user.name,
      xToken: user.sessionId
    })
    wx.request({
      method: 'get',
      url: common.apiServer + 'a/xf/wxDsr/getPersonalInfo',
      header: {
        'content-type': 'application/x-www-form-urlencoded', // 默认值
        'x-token': this.data.xToken
      },
      success: (res) => {
        console.log(res, '获取个人信息');
        if (res.statusCode == 200) {
          if (res.data.status == '0') {


            const data = res.data.result;
            this.setData({
              name: data.mc,
              idNum: data.zjhm,
              phoneNum: data.sjhm,
            })
            // http://192.168.10.108:3101/js/a/file/download/1930924482846474241?preview=true
            // http://192.168.10.120:8980/js/userfiles/fileupload/202506/1929832830638870528.png
            wx.request({
              method: 'get',
              url: common.apiServer + `a/file/download/${data.qmFileId}?preview=true`,
              header: {
                'content-type': 'application/x-www-form-urlencoded', // 默认值
                'x-token': this.data.xToken,
              },
              success: (res) => {
                console.log(res.data);
                const regex = /fileUrl\s*=\s*["']([^"']+)["']/;
                const regex2 = /(.+)(\?.*)$/;
                const imgUrl = res.data.match(regex)[1];
                const img = imgUrl.match(regex2)[1]
                console.log('imgUrl',imgUrl.match(regex2)[1]);
                //http://192.168.10.120:8980/js/userfiles/fileupload/202506/1929832830638870529.png
                //http://192.168.10.120:8980/js/userfiles/fileupload/202506/1929832830638870528.png
                console.log(data.qmFileId, data.qmFileId.at(-1));
                const lastNum = Number(data.qmFileId.at(-1)) - 1
                const _qmFileId = data.qmFileId.slice(0, -1) + lastNum
                this.setData({
                  signImgUrl:img
                })

              },
            })
          }

        } else {
          wx.showToast({
            title: '获取个人信息失败',
          })
        }
      },
    })
  },


  changeInfoFun() {
    wx.navigateTo({
      url: `/pages/dsrSfYz/sfInfoYz?zjhm=${this.data.idNum}&name=${this.data.name}`,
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
    this.getPersonInfo()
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