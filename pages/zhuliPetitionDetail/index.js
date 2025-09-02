// pages/mytest/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js');

Page({

  /**
   * 页面的初始数据
   */
  data: {
    partyInfomationData: [], //当事人信息
    trialInfomationData: '', //审判组织信息
    ajid: '', //案件id
    isExpandedDetailZjFile: false,
    isExpandedDetailQs: false,
    isExpandedDetailDsr: false,
    isExpandedDetail: false,
    //案件详情数据列表
    zhuliPetitionDetailList: [],
    selectIndex: 0,
    bgcMap: {
      3: '#c4deff',
      5: '#e5fbf1',
      9: '#f8e1e4',
    },
    colorMap: {
      3: '#438feb',
      5: '#1bab6a',
      9: '#F95566',

    },
    bqWz: {
      3: '送达中',
      5: '送达成功',
      9: '送达失败',
    },

    // 材料笔录
    lianFile: '',
    //角色区分
    roleChange: '',
    pageNo: 1,
    pageSize: 10,
    isLoading: false,
    tjdtDate: [

      {
        text: '2024-11-29 10:24',
        desc: '原告上传了文书'
      },
      {
        text: '2024-11-29 10:24',
        desc: '原告签署了文书'
      },
      {
        text: '2024-11-29 10:24',
        desc: '原告签署了文书'
      },
      {
        text: '2024-11-29 10:24',
        desc: '原告签署了文书'
      },
      {
        text: '2024-11-29 10:24',
        desc: '原告当事人凉凉'
      },


    ],
    currentDateRight: '',
    // 文书笔录数据列表
    writInfoList: [],
    date: '',
    show: false,
    activeButton: '', // 当前激活的按钮名称  
    // 控制信息框是否展开
    activeName: [],
    nbFrontColor: '#000000',
    petitionCode: '', // 案件code
    writtenRecordData: [],
    //立案file
    timeSelect: [],
    materList: [],
    //案件详情
    activeNames: [],
    currentTab: 1, // 当前激活的tab索引
    xaingqingInfo: '',
    tjdtPetitionCode: '',
    tabIndex: '', //tabS
    isRefreshing: false,
    ah: '', //案号
    wjlx: '',
    isRequest: false,
    roleType: '',
    sedTaskData: [],
    dossierData: [],
    createDocumentData: [],
    upDocumentData: [],
    isExpandedDetailTwo: false,
    isExpandedDetailDsr: false,
    isExpandedDetailQs: false
  },
  onLoad(options) {
    const token = wx.getStorageSync('user')
    this.setData({
      roleType: token.type,
      ajid: options.ajid,
      tokenDate: token.sessionId,
      pageNo: 1,
      pageSize: 10
    })
    this.zhuliDetail()
    // this.zhuliSedTask()
  },
  // 点击文书跳转
  zhuliWsPreview(e) {
    console.log(e.currentTarget.dataset.item.ajid);
    const ajid = e.currentTarget.dataset.item.ajid
    const wsid = e.currentTarget.dataset.item.id
    const fileName = e.currentTarget.dataset.item.wjmc
    wx.navigateTo({
      url: '/pages/zhuliPdfPre/index?wsid=' + wsid + '&fileName=' + fileName + '&ah=' + this.data.ah + '&ajid=' + ajid,
    })
  },
  //助理端案件详情函数
  zhuliDetail() {
    let _this = this
    let obj = {
      ajid: _this.data.ajid, //案件id
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getAjjbxxDetail", "POST", function (res) {
      _this.setData({
        zhuliPetitionDetailList: res || "",
        ah: res.ah || ''
      })
    });
  },
  // // 折叠面板点击参数
  onChangeColl(e) {
    this.setData({
      activeNames: e.detail
    })
  },
  //调解动态
  // 
  noShowPopup() {
    const _this = this
    let result = [];
    [_this.data.beiPensonListDate, _this.data.yuanPensonListDate].forEach((array) => {
      array.forEach((item) => {
        if (item.checked == true) {
          result.push(item)
        }
      })
    })
    let newObjArray = result.map(obj => {
      let newObj = {
        personCode: obj.personCode,
        personName: obj.personName,
        getStatus: obj.getStatus,
        status: obj.checked == true ? '0' : '1'
      };
      return newObj;
    })
  },
  toggleDetai: function () {
    this.setData({
      isExpandedDetail: !this.data.isExpandedDetail
    });
  },
  isExpandedDetailZjFile: function () {
    this.setData({
      isExpandedDetailZjFile: !this.data.isExpandedDetailZjFile
    });
  },
  toggleDetaiQs: function () {
    this.setData({
      isExpandedDetailQs: !this.data.isExpandedDetailQs,
      wjlx: '8',
      pageNo: 1
    });
    if (this.data.isExpandedDetailQs) {
      this.writtenRecord('')
    }
  },
  toggleDetaiTwo: function (e) {
    this.setData({
      isExpandedDetailTwo: !this.data.isExpandedDetailTwo,
      wjlx: '3',
      pageNo: 1
    });
    if (this.data.isExpandedDetailTwo) {
      this.writtenRecord('')
    }
  },
  toggDsrMessage: function () {
    this.setData({
      isExpandedDetailDsr: !this.data.isExpandedDetailDsr,
      wjlx: '2',
      pageNo: 1
    });
    if (this.data.isExpandedDetailDsr) {
      this.writtenRecord('')
    }
  },
  toggleDetaiTwoDsr: function (e) {
    this.setData({
      isExpandedDetailQs: !this.data.isExpandedDetailQs
    });
  },
  toggleDetaiZju: function (e) {
    this.setData({
      isExpandedDetailZjFile: !this.data.isExpandedDetailZjFile
    });
  },
  // 助理文书列表
  writtenRecord(clear) {
    let _this = this
    let obj = {
      ajid: _this.data.ajid, //案件id
      wjlx: _this.data.wjlx, //文书类型
      pageNo: _this.data.pageNo,
      pageSize: _this.data.pageSize
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getWsxxPage", "POST", function (res) {
      if (!res && res.list.length < 1) {
        wx.showToast({
          title: '暂无更多',
          icon: 'error',
          duration: 1000
        })
        return
      } else if (res) {
        let newZhuliPetitionList = clear === false ? [..._this.data.writtenRecordData, ...res.list] : res.list //列表替换
        let hasMore = res.hasMore || (res.list?.length === 0)
        _this.setData({
          writtenRecordData: newZhuliPetitionList,
          dossierData: _this.data.wjlx === '3' ? res.list : _this.data.dossierData,
          createDocumentData: _this.data.wjlx === '2' ? res.list : _this.data.createDocumentData,
          upDocumentData: _this.data.wjlx === '8' ? res.list : _this.data.upDocumentData,
          pageNo: _this.data.pageNo,
          hasMore: hasMore,
          isRefreshing: false,
          listCount: res.count
        })
      } else {
        wx.showModal({
          title: '错误',
          content: '加载失败！！',
          icon: 'error'
        });
      }
    });
  },
  // 根据案件id展示送达任务
  zhuliSedTask(clear) {
    let _this = this
    let obj = {
      ajid: _this.data.ajid, //案件id
      pageNo: _this.data.pageNo,
      pageSize: _this.data.pageSize,
      sdfs: '3'
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSdRwPage", "POST", function (res) {

      console.log('任务送达列表:', res);
      if (!res && res.list.length < 1) {
        wx.showToast({
          title: '暂无更多',
          icon: 'error',
          duration: 1000
        })
        return
      } else if (res) {
        let newZhuliPetitionList = clear === false ? [..._this.data.sedTaskData, ...res.list] : res.list //列表替换
        let hasMore = res.hasMore || (res.list?.length === 0)

        console.log('sedTaskData', newZhuliPetitionList);

        _this.setData({
          sedTaskData: newZhuliPetitionList,
          pageNo: _this.data.pageNo,
          hasMore: hasMore,
          isRefreshing: false,
          listCount: res.count
        })
      } else {
        wx.showModal({
          title: '错误',
          content: '加载失败！！',
          icon: 'error'
        });
      }
    });
  },
  // 查看任务详情
  taskDetail(e) {
    const wsid = e.currentTarget.dataset.item?.wsid;
    const wsmc = e.currentTarget.dataset.item?.wsmc;
    const rzid = e.currentTarget.dataset.item?.sdSdrz?.id ?? ''
    const zt = e.currentTarget.dataset.item?.sdSdrz?.zt ?? ''
    const openid = wx.getStorageSync('role').openid;

    //      pages/zhuliPdfPre/index
    // wx.navigateTo({
    //   url: '/pages/zhuliTaskDetail/index?rwid=' + rwid,
    // })

    // console.log(e.currentTarget.dataset, '任务item', wsid, wsmc);
    // wx.navigateTo({
    //   url: `/pages/pdfToImgPre/index?wsid=${wsid}&wsmc=${wsmc}&type=wscs&rzid=${rzid}&zt=${zt}`,
    // })

    let reuqest = new sendRequest({
      wsid,
      rzid,
      fileName: wsmc
    })
    reuqest.send("a/xf/sdInfo/getDownloadWsSize", "POST", (res) => {
      console.log("[文件大小res]", res)
      // 返回结果：1-预览，0-外链   是否超过200M，超过200M则提示用户前往浏览器打开链接

      wx.getSetting({
        withSubscriptions: true,
        success:(res) => {
          const setting = res.subscriptionsSetting;
          if (!setting.mainSwitch) {
            showSubModal();
          } else if (setting.itemSettings?.[common.tmplIds] === 'reject') {
            showSubModal();
          }
        }
      })

      // 请求成功进行消息订阅
      wx.requestSubscribeMessage({
        tmplIds: common.tmplIds,
        success: () => {
          console.log("[消息订阅成功]")
        },
        fail: (err) => {
          console.log("[消息订阅失败]", err)
        },
        complete: () => {
          if (res == 1) {
            let pdfUrl = common.apiServer + 'a/xf/sdInfo/downloadWsByWsid?openid=' + openid + '&rzid=' + rzid + '&zt=' + zt + '&wsid=' + wsid + '&fileName=' + wsmc
            console.log("pdfUrl", pdfUrl)
            wx.showLoading();
            wx.downloadFile({
              // url: this.getPdfToImgUrl(),
              url: pdfUrl,
              timeout: 100000,
              filePath: wx.env.USER_DATA_PATH + `/${wsmc}.pdf`,
              success: function (res) {
                console.log("[下载成功: res]", res)
                wx.openDocument({
                  filePath: res.filePath,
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
                console.log("[下载失败]", error)
                wx.showToast({
                  title: '下载失败',
                });
              },
              complete: function () {
                wx.hideLoading();
              }
            })
          }
          if (res == 0) {
            this.showMsgDetail(rzid);
          }
        }
      })

    });

    const showSubModal = () => {
      wx.showModal({
        title: '提示',
        content: '您已拒绝订阅消息，如需接收通知，请前往设置中开启',
        complete: (res) => {
          if (res.confirm) {
            wx.openSetting({
              withSubscriptions: true
            })
          }
        }
      })
    }
  },

  // 短信查看
  // 复制第三方url，前往浏览器查看
  showMsgDetail(rzid) {
    // const rzid = e.currentTarget.dataset.item?.sdSdrz?.id ?? ''
    wx.showLoading();

    let reuqest = new sendRequest({
      rzid: rzid
    })

    reuqest.send("a/xf/sdInfo/getWsxxUrl", "POST", function (data) {
      // wx.navigateTo({
      //   url: `/pages/pdfWebview/index?url=${data}`,
      // })
      wx.hideLoading();
      wx.showModal({
        title: '文件预览',
        content: '当前文件过大，请复制链接并前往浏览器进行预览',
        confirmText: '复制链接',
        cancelText: '取消',
        complete: (res) => {
          if (res.confirm) {
            wx.setClipboardData({
              data: data
            })
            wx.showToast({
              title: '复制链接成功',
              icon: 'success'
            })
          }
        }
      })
    });
  },

  handleTabChange(e) {
    const tabIndex = e.detail.index
    this.setData({
      tabIndex: e.detail.index
    })
    if (tabIndex == 1) {
      this.setData({
        pageNo: 1,
        pageSize: 10,
        // writtenRecordData: []
      })

    } else
    if (tabIndex == 0) {
      // this.tjDtRequest(_this.data.xaingqingInfo)
    } else if (tabIndex == 2) {
      this.trialInfomation()
      this.partyInfomation(this.data.ajid)
    }
    this.setData({
      active: e.detail.index,
    });
  },
  // 审判组织信息
  trialInfomation() {
    let _this = this
    let obj = {
      ajid: _this.data.ajid,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSpzzList", "POST", function (res) {
      _this.setData({
        trialInfomationData: res || []
      })
    });
  },
  // 当事人信息
  partyInfomation(ajid) {
    let _this = this
    let obj = {
      ajid: ajid
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/xf/sdInfo/getSdDsrList", "POST", function (res) {
      _this.setData({
        partyInfomationData: res || []
      })
    });
  },

  //文书触底刷新函数
  onScrollToLower() {
    console.log('this', this.data.hasMore);
    this.setData({
      pageNo: this.data.pageNo + 1,
    })
    let clear = false
    // this.writtenRecord(clear)
    this.zhuliSedTask(clear)
    if (this.data.hasMore == true) {
      wx.showToast({
        title: '暂无更多',
        icon: 'none',
        duration: 1000
      })
    }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.zhuliSedTask();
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
  onScrollView() {

  },
  qsDele(idsDel) {
    const _this = this
    let obj = {
      ids: idsDel,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/oaFilemanager/wxDeleteFile", "POST", function (res) {
      if (res) {
        wx.showToast({
          title: res,
        })
        _this.wsList(_this.data.xaingqingInfo)
        setTimeout(() => {
          wx.showToast({
            title: '删除文件成功！',
            icon: 'success'
          })
        }, 1000);
      }
    })
  },
  /**
   * 用户点击右上角分享
   */
  confirmQmDt() {
    const _this = this
    _this.wsList(_this.data.xaingqingInfo)
  },
})