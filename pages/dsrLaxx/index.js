// pages/dsr_laxx/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')

import {
  QRCodeModel
} from "../../utils/chooseQrCode/weapp.qrcode";
const W = wx.getSystemInfoSync().windowWidth;
const rate = 300.0 / W;
const code_w = 380 / rate;
import {
  USER_PAGE
} from '../../config/common'


function getRoundNum(num, fixedNum = 0) {
  return Number(num.toFixed(fixedNum))
}

function getPxFromRpx(rpx) {
  const screenWidth = wx.getSystemInfoSync()['screenWidth'];
  return Math.round(rpx * screenWidth / 750);
}

function _drawDot(canvasContext, centerX, centerY, nSize, xyOffset = 0, dotScale = 1) {
  canvasContext.fillRect(
    (centerX + xyOffset) * nSize,
    (centerY + xyOffset) * nSize,
    dotScale * nSize,
    dotScale * nSize
  );
}
Page({
  /**
   * 页面的初始数据
   */
  data: {
    setTime: '',
    ajlbMap: {
      2: '诉前调',
      8: '执前调',
      21: '诉讼案件',
      81: '执行案件',
    },
    modalVisible: false,
    showDropdown: false, //下拉框控制字段
    options: ['抚养关系纠纷', '婚姻纠纷', '探视权纠纷', '设备租聘合同', '拆迁补偿合同纠纷', '拆迁补偿合同纠纷', '拆迁补偿合同纠纷', '拆迁补偿合同纠纷'], //下拉数据
    filteredOptions: [],
    QrShow: false, //二维码展示
    certificTrueZj: false, // 证件类型
    petittionTypeData: '', //当事人类型value
    petittionTypeDataDsr: '', //原告当事人类型value
    zjzlDict: [{
        text: '原告',
        value: 1
      },
      {
        text: '被告',
        value: 2
      },
      {
        text: '代理人',
        value: 3
      },
    ], // 当事人类型下拉框数据
    zjlxType: [], //证件类型下拉数据
    certificTrue: false, //原告当事人类型弹窗控制
    clickIndex: '', //顶部tab标签索引
    ajList: [], //立案信息案件列表静态数据
    lrXxShowData: false,
    ajDetailDate: {},
    ZjSelectData: ['', '编辑案件', '删除案件'], //下拉列表的数据
    ajListId: '', //案件列表点击id
    text: null,
    image: '',
    code_w: code_w,
    ajListYshi: [],
    ajidQr: '', //二维码案件id
    ajidBji: '', //编辑的案件信息
  },
  tapHandler: function (e) {
    // 数据转换为base64
    var Base64 = {
      _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
      encode: function (input) {
        var output = "";
        var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
        var i = 0;
        input = Base64._utf8_encode(input);
        while (i < input.length) {
          chr1 = input.charCodeAt(i++);
          chr2 = input.charCodeAt(i++);
          chr3 = input.charCodeAt(i++);

          enc1 = chr1 >> 2;
          enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
          enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
          enc4 = chr3 & 63;

          if (isNaN(chr2)) {
            enc3 = enc4 = 64;
          } else if (isNaN(chr3)) {
            enc4 = 64;
          }

          output = output +
            this._keyStr.charAt(enc1) + this._keyStr.charAt(enc2) +
            this._keyStr.charAt(enc3) + this._keyStr.charAt(enc4);
        }
        return output;
      },
      _utf8_encode: function (string) {
        var utftext = "";
        string = string.replace(/\r\n/g, "\n");

        for (var n = 0; n < string.length; n++) {
          var c = string.charCodeAt(n);

          if (c < 128) {
            utftext += String.fromCharCode(c);
          } else if ((c > 127) && (c < 2048)) {
            utftext += String.fromCharCode((c >> 6) | 192);
            utftext += String.fromCharCode((c & 63) | 128);
          } else {
            utftext += String.fromCharCode((c >> 12) | 224);
            utftext += String.fromCharCode(((c >> 6) & 63) | 128);
            utftext += String.fromCharCode((c & 63) | 128);
          }
        }
        return utftext;
      },
      _utf8_decode: function (utftext) {
        var string = "";
        var i = 0;
        var c, c1, c2, c3;
        c = c1 = c2 = 0;

        while (i < utftext.length) {
          c = utftext.charCodeAt(i);
          if (c < 128) {
            string += String.fromCharCode(c);
            i++;
          } else if ((c > 191) && (c < 224)) {
            c2 = utftext.charCodeAt(i + 1);
            string += String.fromCharCode(((c & 31) << 6) | (c2 & 63));
            i += 2;
          } else {
            c2 = utftext.charCodeAt(i + 1);
            c3 = utftext.charCodeAt(i + 2);
            string += String.fromCharCode(((c & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
            i += 3;
          }
        }
        return string;
      }
    }
    const baseDate = e.currentTarget.dataset.item
    const jsonDate = JSON.stringify(baseDate, null, 2)
    const decode = Base64.encode(jsonDate)
    const priviewQr = decode
    this.setData({
      QrShow: true,
      text: priviewQr,
      ajidQr: e.currentTarget.dataset.item.ajid
    })
    const demoUrl = decode;
    const setTime = setTimeout(() => {
      this.draw(demoUrl);
    }, 100);
    this.setData({
      setTime: setTime
    })
  },
  qrCloseFun() {
    this.data.ctx.clearRect(0, 0, 300, 300)
    clearTimeout(this.data.setTime)
    this.setData({
      QrShow: false,
      setTime: '',
    })
  },
  // 案件列表点击事件
  PetitionInfo(e) {
    const ajidListData = e.currentTarget.dataset.item
    const ajlb = e.currentTarget.dataset.ajlb
    const ssqu = e.currentTarget.dataset.ssqu
    wx.navigateTo({
      url: '/pages/dsrLaDetail/index?value=' + ajidListData + '&ajlb=' + ajlb + "&ssqu=" + ssqu,
    })
  },
  // 
  selectTap(e) {
    this.setData({
      show: !this.data.show
    });
  },
  ajListFun() {
    const _this = this
    const reuqest = new sendRequest()
    reuqest.send("a/wx/sala/wxAjxxPage", "POST", function (res) {
      const changeDate = res.list?.map((el) => {
        const re = el.dsrList?.map(user => user.dsrmc)
        return {
          ...el,
          dsrName: re?.toString()
        }
      })
      _this.setData({
        ajList: changeDate
      })
    })
  },
  // 证件下拉
  selectTapZjOption(e) {
    const ajidBji = e.currentTarget.dataset.ajid
    const ajListIdOld = this.data.ajListId;
    let ajListId = e.currentTarget.dataset.id
    if (ajListIdOld === ajListId) {
      ajListId = '';
    }
    this.setData({
      ajList: this.data.ajList,
      show: false,
      ajListId: ajListId,
      ajidBji: ajidBji
    });
  },
  // 案件删除
  infoDelete(e) {
    this.setData({
      ajListId: e.currentTarget.dataset.id,
      modalVisible: true
    })
  },


  onModalConfirm() {
    const _this = this
    try {
      let obj = {
        id: _this.data.ajListId
      }
      let reuqest = new sendRequest(obj)
      reuqest.send("a/wx/sala/wxDeleteAjxx", "POST", function (res) {
        wx.showToast({
          title: "删除案件成功",
          icon: 'success',
          duration: 1000
        })
      });

    } catch (error) {
      wx.showToast({
        title: "删除失败",
        icon: 'error',
        duration: 1000
      })
    } finally {
      _this.ajListFun()
    }
  },

  selectTapZjOp(e) {
    let indexPul = e.currentTarget.dataset.index; //获取点击的下拉列表的下标
    if (indexPul == 1) {
      const ajidListData = this.data.ajListId
      wx.navigateTo({
        url: '/pages/dsrLaDetail/index?value=' + ajidListData + '&show= ' + indexPul,
      })
    } else if (indexPul == 2) {
      this.setData({
        modalVisible: true
      })
    }
  },
  selectTapZjNum(e) {
    this.setData({
      showZjNum: !this.data.showZjNum
    });
  },
  // 获取下拉数据
  optionTapZj(e) {
    const _this = this
    let indexPul = e.currentTarget.dataset.index; //获取点击的下拉列表的下标
    _this.setData({
      zjIndex: indexPul,
      showZj: !this.data.showZj,
    });
  },

  // 确认提交按钮
  // confirmSubmit() {
  //   const _this = this
  //   if (_this.data.inputValue) {
  //     const reuqest = new sendRequest({
  //       laay: _this.data.inputValue
  //     })
  //     reuqest.send("a/wx/sala/wxSaveAjxx", "POST", function (res) {
  //       _this.setData({
  //         ajDetailDate: res,
  //         // inputValue: ''
  //       })
  //     })
  //     wx.showToast({
  //       title: '保存成功',
  //       icon: 'success',
  //       duration: 1000
  //     })
  //     setTimeout(() => {
  //       wx.navigateTo({
  //         url: '/pages/dsrLaDetail/index?value=' + _this.data.ajDetailDate,
  //       })
  //     }, 1000);
  //   } else {
  //     wx.showToast({
  //       title: '请选择案由',
  //       icon: 'none'
  //     })
  //   }
  // },
  // 匹配输入框
  onInputChange(e) {
    const inputValue = e.detail.value;
    this.setData({
      inputValue: inputValue,
      showDropdown: inputValue.length > 0, // 当输入框有内容时显示下拉框
      filteredOptions: this.filterOptions(inputValue) // 过滤匹配项
    });
  },
  // 匹配数据函数
  filterOptions(query) {
    return this.data.options?.filter(option =>
      option.toLowerCase().includes(query.toLowerCase())
    );
  },
  // 选择后数据展示
  onOptionTap(e) {
    const selectedValue = e.currentTarget.dataset.value;
    this.setData({
      inputValue: selectedValue,
      showDropdown: false,
      filteredOptions: [] // 可以选择清空过滤后的选项，或者保持以便后续使用
    });
  },
  // 被告当事人类型
  onClickIconBgDsr() {
    this.setData({
      certificTrueBgDsr: true
    })
  },
  // 证件类型弹窗控制
  onClickIconZj() {
    this.setData({
      certificTrueZj: true
    });
  },
  //当事人类型函数
  onClickIcon() {
    this.setData({
      certificTrue: true,
    });
  },
  // 各个弹窗的取消函数
  cancelCertific(e) {
    let item = JSON.parse(e.currentTarget.dataset.item)
    let keyItem = item.isBoolean
    this.setData({
      [keyItem]: false
    })
  },

  //案件类型确认按钮
  onCertificPage(e) {
    let item = JSON.parse(e.currentTarget.dataset.item)
    let keyItem = item.isBoolean
    let name = item.value
    this.setData({
      [name]: e.detail.value.text,
      [keyItem]: false
    })
  },
  //顶部tab标签切换
  lianXx(e) {
    this.setData({
      clickIndex: e.detail.index
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      lrXxShowData: true
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  tabChange(e) {
    this.setData({
      clickIndex: e.detail.index
    })
    if (e.detail.index == 1) {
      this.ajListFun()
    }
  },

  onReady() {

  },
  async draw(url) {
    // 获取canvas以及context
    const canvas = await this.getQrContainer();
    const ctx = canvas.getContext('2d');
    console.log('5555', ctx);
    this.setData({
      ctx: ctx
    })
    // 二维码的颜色
    const colorDark = '#000';
    // 获取二维码的大小，因css设置的为750rpx，将其转为px
    const rawViewportSize = getPxFromRpx(300);
    // 二维码容错率{ L: 1, M: 0, Q: 3, H: 2 }
    const correctLevel = 0;
    // 创建二维码实例对象，并添加数据进行生成
    const qrCode = new QRCodeModel(-1, correctLevel);
    console.log('6666', qrCode);
    qrCode.addData(url);
    qrCode.make();
    // 每个方向的二维码数量
    const nCount = qrCode.moduleCount;
    // 计算每个二维码方块的大小
    const nSize = getRoundNum(rawViewportSize / nCount, 3)
    // 每块二维码点的大小比例
    const dataScale = 1;
    // 计算出dataScale不为1时，每个点的偏移值
    const dataXyOffset = (1 - dataScale) * 0.5;

    // 二重循环，绘制每一个点
    for (let row = 0; row < nCount; row++) {
      for (let col = 0; col < nCount; col++) {
        // row 和 col 处的模块是否是黑色区
        const bIsDark = qrCode.isDark(row, col);
        // 是否是二维码的图案定位标识区 Position Detection Pattern（如本模块，是三个顶点位置处的大方块）
        const isBlkPosCtr = (col < 8 && (row < 8 || row >= nCount - 8)) || (col >= nCount - 8 && row < 8);
        // 是否是Timing Patterns，也是用于协助定位扫描的
        const isTiming = (row == 6 && col >= 8 && col <= nCount - 8) || (col == 6 && row >= 8 && row <= nCount - 8);
        // 如果是这些区域 则不进行绘制
        let isProtected = isBlkPosCtr || isTiming;

        // 计算每个点的绘制位置（left，top）
        const nLeft = col * nSize + (isProtected ? 0 : dataXyOffset * nSize);
        const nTop = row * nSize + (isProtected ? 0 : dataXyOffset * nSize);
        // 描边色、线宽、填充色配置
        ctx.strokeStyle = colorDark;
        ctx.lineWidth = 0.5;
        ctx.fillStyle = bIsDark ? colorDark : "rgba(255, 255, 255, 0.6)";
        // 如果不是标识区，则进行绘制
        if (!isProtected) {
          ctx.fillRect(
            nLeft,
            nTop,
            (isProtected ? (isBlkPosCtr ? 1 : 1) : dataScale) * nSize,
            (isProtected ? (isBlkPosCtr ? 1 : 1) : dataScale) * nSize
          );
        }
      }
    }
    // 绘制Position Detection Pattern
    ctx.fillStyle = colorDark;
    ctx.fillRect(0, 0, 7 * nSize, nSize);
    ctx.fillRect((nCount - 7) * nSize, 0, 7 * nSize, nSize);
    ctx.fillRect(0, 6 * nSize, 7 * nSize, nSize);
    ctx.fillRect((nCount - 7) * nSize, 6 * nSize, 7 * nSize, nSize);
    ctx.fillRect(0, (nCount - 7) * nSize, 7 * nSize, nSize);
    ctx.fillRect(0, (nCount - 7 + 6) * nSize, 7 * nSize, nSize);
    ctx.fillRect(0, 0, nSize, 7 * nSize);
    ctx.fillRect(6 * nSize, 0, nSize, 7 * nSize);
    ctx.fillRect((nCount - 7) * nSize, 0, nSize, 7 * nSize);
    ctx.fillRect((nCount - 7 + 6) * nSize, 0, nSize, 7 * nSize);
    ctx.fillRect(0, (nCount - 7) * nSize, nSize, 7 * nSize);
    ctx.fillRect(6 * nSize, (nCount - 7) * nSize, nSize, 7 * nSize);
    ctx.fillRect(2 * nSize, 2 * nSize, 3 * nSize, 3 * nSize);
    ctx.fillRect((nCount - 7 + 2) * nSize, 2 * nSize, 3 * nSize, 3 * nSize);
    ctx.fillRect(2 * nSize, (nCount - 7 + 2) * nSize, 3 * nSize, 3 * nSize);

    const timingScale = 1;
    const timingXyOffset = (1 - timingScale) * 0.5;
    for (let i = 0; i < nCount - 8; i += 2) {
      _drawDot(ctx, 8 + i, 6, nSize, timingXyOffset, timingScale);
      _drawDot(ctx, 6, 8 + i, nSize, timingXyOffset, timingScale);
    }

  },
  getQrContainer() {
    return new Promise((reslove) => {
      if (this.qrContainer) {
        reslove(this.qrContainer)
      } else {
        const query = this.createSelectorQuery();
        let dpr = wx.getSystemInfoSync().pixelRatio;
        query.select('#qr').fields({
            node: true,
            size: true,
            id: true
          })
          .exec((res) => {
            let {
              node: canvas,
              height,
              width
            } = res[0];
            let ctx = canvas.getContext('2d');
            canvas.width = width * dpr
            canvas.height = height * dpr
            ctx.scale(dpr, dpr);
            this.qrContainer = canvas;
            reslove(canvas)
          })
      }
    })
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    const _this = this
    _this.ajListFun()
    _this.setData({
      lrXxShowData: true,
    })
    if (typeof _this.getTabBar === 'function' && _this.getTabBar()) {
      let roldId = wx.getStorageSync('user');
      if (roldId.type == 0) {
        _this.getTabBar().setData({
          selected: 2,
          list: USER_PAGE.memberTabbarList
        })
      } else {
        _this.getTabBar().setData({
          selected: 2,
          list: USER_PAGE.adminTabbarList
        })
      }
    }
  },

  confirmQrCode() {
    const _this = this
    _this.setData({
      QrShow: false
    })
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