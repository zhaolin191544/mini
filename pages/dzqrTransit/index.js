var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({
  /**
   * 页面的初始数据
   */
  data: {
    defaultAddress: ''
  },

  getWxDjdzPage() {
    let reuqest = new sendRequest()
    reuqest.send("a/xf/dzqr/wxDjdzPage", "POST", (res) => {
      console.log(this, res);
      const currentAdd = res.list?.find((itme) => !!(+itme.isMrdz)) ?? null
      this.setData({
        defaultAddress: currentAdd
      })
    });
  },
  clickItem() {
    getApp().globalData._navigateOrigin = 'dzqrTransit';
    console.log(getApp().globalData);
    this.toDzqr()
  },
  toDzqr() {
    wx.switchTab({
      url: '/pages/dsrDzqr/index',
    })
  },
  confirmAddress() {
    console.log(this.data.defaultAddress);
    const addressId = this.data.defaultAddress.id;
    const name = this.data.defaultAddress.lxr + '   ' + this.data.defaultAddress.lxdh1;

    const pages = getCurrentPages();
    const prePage = pages.length - 2 < 0 ? pages[0] : pages[pages.length - 2];

    console.log(pages, prePage, 'pages,prePagec');

    if (prePage.route !== 'pages/dsrLaDetail/index') {
     wx.navigateTo({
       url: `/pages/dsrLaDetail/index?currentAddId=${addressId}&ssdz=${name}`,
     })
    } else {
      prePage.setData({
        currentAddId: addressId,
        ssdz: name
      });
      wx.navigateBack({
        delta: 1
      });
    }


    // wx.navigateTo({
    //   url: `/pages/dsrLaDetail/index?id=${addressId}&name=${name}`,
    // })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('dzqrTransit', options);

    if (options.item) {
      const item = JSON.parse(options.item);
      console.log(item, 'item');
      this.setData({
        defaultAddress: item
      })
    } else this.getWxDjdzPage()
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