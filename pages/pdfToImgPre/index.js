// pages/dsrTjFile/index.js
const common = require('../../common.js')
const sendRequest = require('../../utils/signValidatedRequest.js')

// {
//   '调解员端'：0,
//   '助理端':1,
//   '当事人端':2,
//   '代理人端':3,
// }


Page({

  /**
   * 页面的初始数据
   */
  data: {
    fileName: '',
    signStatus: '',
    imagUrl: '',
    imagUrlList: [],
    preview: false,
    rzid: ''
  },

  imagePreview(e) {
    const current = e.currentTarget.dataset.src
    wx.previewImage({
      current: current,
      urls: [current],
    })
  },
  signDocument() {
    wx.reLaunch({
      url: '/pages/dsrQm/index.wxml',
    })
  },




  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log(options, '预览文书的options');

    // wx.navigateTo({
    //   url: `/pages/pdfToImgPre/index?wsid=${wsid}&wsmc=${wsmc}`,
    // })
    // if (options.rzid && options.type && options.type === 'wscs') {

    //   let obj = {
    //     taskId: options.rzid
    //   }
    //   let reuqest = new sendRequest(obj)
    //   reuqest.send("a/xf/sdInfo/pushSdjgResult", "Post", function (res) {
    //     console.log('签收结果:', res);
    //   })
    // }


    const wsid = options.wsid;
    const rzid = options.rzid;
    const zt = options.zt;
    const openid = wx.getStorageSync('role').openid;
    const fileName = options.fileName ? options.fileName : options.wsmc;

    let pdfUrl = common.apiServer + 'a/xf/sdInfo/downloadWsByWsid?openid=' + openid + '&rzid=' + rzid + '&zt=' + zt + '&wsid=' + options.wsid + '&fileName=' + options.fileName + '&preview=true'

    if (options.preview && options.imageUrl) {
      pdfUrl = common.apiServer.slice(0, -1) + options.imageUrl;
      if (options.imageUrl.slice(-4).includes('.pdf')) {
        wx.downloadFile({
          url: pdfUrl,
          success: function (res) {
            wx.openDocument({
              filePath: res.tempFilePath,
              fileType: 'pdf',
              showMenu: true,
            })
          },
        })
      }

    }

    this.setData({
      preview: options.preview,
      wsid: wsid,
      fileName: fileName,
      imagUrl: pdfUrl
    })

    // wx.showLoading();
    // wx.request({
    //   method: 'post',
    //   url: common.apiServer + getPdfToImgUrl(),
    //   header: {
    //     'wx': 1,
    //     responseType:'blob'
    //   },
    //   success:(res)=> {

    //     this.setData({

    //       imagUrl:'data:image/png;base64'+ res.data,

    //     })
    //     console.log(res);
    //   },
    //   fail: () => {

    //   },
    //   complete:()=>{
    //     wx.hideLoading();
    //   }
    // })


    // const  reuqest = new sendRequest()
    // reuqest.send(getPdfToImgUrl(), "POST", function (res) {
    //   console.log(res, '合并外文书');
    // });


    // const getPdfUrl = (wsid)=>{
    //   const urlCom = common.apiServer + '/wsxx/previewSdWsxx?wsid=' + wsid
    //   return urlCom;
    // } 
    // const in_UrlList = [];
    // in_UrlList.push(getPdfUrl(wsid));

  },

  // 下载图片
  downloadPdf() {

    wx.showLoading();


    wx.downloadFile({
      url: this.getPdfToImgUrl(),
      success: function (res) {
        wx.showToast({
          title: '保存成功',
        });

        wx.openDocument({
          filePath: res.tempFilePath,
          fileType: 'pdf',
          showMenu: true,
          success: function (data) {},
          fail: function (error) {
            wx.showToast({
              title: '保存失败',
            });
          }
        })
      },
      fail: function (error) {
        console.log(error)
        wx.hideLoading()
      },
      complete: function () {
        wx.hideLoading();
      }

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