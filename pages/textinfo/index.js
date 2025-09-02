// pages/textinfo/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    stepsList: [{
        text: '2023-12-12 12:12:00',
        id: '1',
        desc: '原告张三提供证据材料'
      },
      {
        id: '2',
        text: '2024-04-12 13:12:01',
        desc: '原告李四提供证据材料'
      },
      {
        id: '3',
        text: '2024-06-12 18:12:01',
        desc: '原告王五提供证据材料'
      },
      {
        id: '4',
        text: '2024-07-12 15:12:01',
        desc: '原告坤坤提供证据材料'
      },
      {
        id: '5',
        text: '2024-07-12 15:12:01',
        desc: '原告坤坤提供证据材料'
      },
      {
        id: '6',
        text: '2024-07-12 15:12:01',
        desc: '原告坤坤提供证据材料'
      },
    ],
    sendList: [{
      id: '1',
      info: '案号:(2021）粤03名特776号',
      day: '10',
      ss: '被告',
      reson: ' 案由：合资、合作开发发地产合同纠纷',
      name: '刘十三',
      phe: '177129773131',
      address: '广东省深圳市南山区52号招商大厦4层312号',
      creaTime: '2024-09-31 12：00',
      fy: '广东省深圳市第一中级法院',
    }],
    sendId: '',
  },


  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
 
    this.setData({
      sendId: options
    })
    
  },
 async sendInfo(){
  // wx.request({  
  //   // url: 'https://example.com/api/data', // 仅为示例，请替换为实际API地址  
  //   // method: 'POST', // 或者 'GET'  
  //   data: {  
  //     // 这里放置需要传递的参数  
  //     // id: sendId,  
  //     // userName: 'exampleName',  
  //     // 可以继续添加更多参数  
  //   },  
  //   // header: {  
  //   //   'content-type': 'application/json', // 默认值  
  //   //   // 可以在这里添加自定义的header  
  //   // },  
  //   success(res) {  
  //     // 请求成功后的回调函数  
  //     console.log(res.data);  
    // this.setData({
    //   sendList:res.data
    // })
  //   },  
  //   fail(err) {  
  //     // 请求失败后的回调函数  
  //     console.error(err);  
  //   }  
  // })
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