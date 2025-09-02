// pages/dsrLaDetail/index.js
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({
  /**
   * 页面的初始数据
   */
  data: {
    validateLenght: 18,
    currentAddId: '',
    ajlxpPop: false, //案件类型弹窗
    nationDate: '', //民族数据
    showNation: false, //民族弹窗
    columns: ['汉族', '蒙古族',
      '回族', '藏族', '维吾尔族', '苗族', '彝族', '壮族', '布依族', '朝鲜族', '满族', '侗族', '瑶族', '白族', '土家族', '哈尼族', '哈萨克族', '傣族', '黎族', '僳僳族', '佤族', '畲族', '高山族', '拉祜族', '水族',
      '东乡族', '纳西族', '景颇族', '柯尔克孜族', '土族', '达斡尔族', '仫佬族', '羌族', '布朗族', '撒拉族', '毛南族', '仡佬族', '锡伯族', '阿昌族', '普米族', '塔吉克族', '怒族', '乌孜别克族', '俄罗斯族', '鄂温克族',
      '德昂族', '保安族', '裕固族', '京族', '塔塔尔族', '独龙族', '鄂伦春族', '赫哲族', '门巴族', '珞巴族', '基诺族'
    ],
    currentDateTjsjLeft: new Date().getTime(),
    minDateSelect: new Date(1940, 0, 1).getTime(),
    changeAjlb: '', //跳转的ajlb
    changeSsqu: "", //跳转的ssqu
    ajxxidData: '',
    oldAjxxId:'',
    imageGroups: [{
        imageUrl: '/static/images/wenjain-icon@2x.png',
        text: '起诉状'
      },
      {
        imageUrl: '/static/images/wenjain-icon@2x.png',
        text: '当事人身份证明'
      },
      {
        imageUrl: '/static/images/wenjain-icon@2x.png',
        text: '当事人身份证明'
      },
    ],
    dsrInfoList: [],
    ajlxData: '',
    selectDataAjlx: ['', '诉前调', '执前调', '诉讼', "执行", ],
    showAjlx: false, //案件类型下拉
    ajlbMap: {
      2: '诉前调',
      8: '执前调',
      21: '诉讼案件',
      81: '执行案件',
    },
    dlrType: {
      0: '执业律师',
      1: '基层法律服务工作者',
      2: '当事人的近亲属或工作人员',
      3: '当事人所在社区、单位以及有关社会团体推荐的公民',
      4: '经赔偿委员会许可的其他公民'

    },
    lxdhArr: [],
    dsridEdit: '',
    dlrNameEdit: '',
    dsrInfoDlrLx: '',
    dsrInfoDsrzjlx: '',
    dlrZjHmEdit: '',
    dlrLxWayEdit: '',
    DlrAddressEdit: '',
    dlrLsNameEdit: '',
    dlrlsZyzEdit: '',
    dlrWorkDwEdit: '',
    reviewResultEdit: '',
    dsrInfoDlrLxIndex: '',
    fddbr: '',
    frzhhmDate: '',
    dsrInfozjlxFr: '',
    dsrInfozjlxFr: '',
    frzhhmDate: '',
    dlrId: '', //代理人当事人id
    lxfsList: '',
    concatenatedValue: [],
    DlrAddress: '',
    dlrlsZyz: '',
    dlrWorkDw: '',
    dlrLxWay: '',
    dlrZjHm: '',
    dlrName: '', //代理人姓名
    connectionData: '',
    nationEdit: '',
    showCs: false, //出生时间弹窗控制
    btnShow: true,
    nameEdit: '',
    ssdwEdit: '',
    sjhmEdit: '',
    zjhmEdit: '',
    dzEdit: '',
    ssdz: '',
    ssXx: '',
    nameXx: '', //姓名信息d
    dsrType: '',
    phone: '',
    zjType: '',
    zjNum: '',
    address: '',
    dsrInfo: '', //当事人下拉数据
    zjTypeInfo: '', //证件类型下拉数据
    ssInformation: '', //诉讼请求字段
    showZjNum: false,
    showZj: false,
    show: false,
    selectData: ['', '自然人', '法人', '非法人组织', ], //下拉列表的数据
    selectSsdW: ['申请人', '被申请人', '第三人'], //下拉列表的数据
    selectDlrLx: ['', '执业律师', '基层法律服务工作者', '当事人的近亲属或工作人员', '当事人所在社区、单位以及有关社会团体推荐的公民', '经赔偿委员会许可的其他公民'], //下拉列表的数据
    selectSex: ['男性', '女性'], //下拉列表的数据
    ZjSelectData: ['', '居民身份证', '统一信用代码', '组织机构代码', '临时身份证', '护照', '港澳居民来往内地通行证', '台湾居民来往大陆通行证', '外国人居留证', '律师执业证'], //下拉列表的数据
    index: 0, //选择的下拉列表下标
    zjIndex: 0, //选择的下拉列表下标
    lrXxShow: false, // 原告信息添加按钮
    inputValue: "", //输入框数据
    ajDetailDateAll: [],
    addRess: '', //新增地址信息
    ygListData: [],
    bgListData: [],
    otherSsdw: [],
    filteredOptions: [],
    ayShow: '',
    editAjxxid: '',
    editId: '',
    laAjlx: '',
    showSsdw: false,
    showSex: false,
    dsrInfoDsrlx: '',
    dsrInfozjlx: '',
    dsrInfoSex: '',
    currentDate: '',
    minDate: new Date().getTime(),
    lrXxDlrShow: false,
    showDlrLx: false,
    ssfileNew: ''

  },
  // 民资选择
  onChangeSelect(e) {
    const nationDa = e._relatedInfo.anchorRelatedText
    const _this = this
    _this.setData({
      nationDate: nationDa
    })
    _this.closePop()
  },
  // 性别选择
  onChangeSelectSex(e) {
    const nationDa = e._relatedInfo.anchorTargetText
    const _this = this
    _this.setData({
      dsrInfoSex: nationDa
    })
    _this.closePop()
  },
  onChangeSelectAjlx(e) {
    const nationDa = e._relatedInfo.anchorRelatedText
    const _this = this
    _this.setData({
      ajlxData: nationDa
    })
    _this.closePop()
  },
  ajidFun() {
    const _this = this
    const reuqest = new sendRequest()
    reuqest.send("a/wx/sala/getAjxxId", "POST", function (res) {
      // _this.filterOptionsFun(res)

      console.log(res,'1.这是从后端获取的id');
      _this.setData({
        ajxxidData: res
      })
    })

  },
  toDzqr() {
    // this.data
    const cacheData = {
      oldAjxxId:this.data.ajxxidData,
      nameEdit: this.data.nameXx,
      dsrInfo: this.data.dsrInfo,
      dsrInfoDsrlx: this.data.dsrInfoDsrlx,
      dsrInfozjlx: this.data.dsrInfozjlx,
      zjhmEdit: this.data.zjNum,
      concateEdit: this.data.contactInfo,
      dzEdit: this.data.addRess,
      fddbr:this.data.fddbr,
      dsrInfoSex: this.data.dsrInfoSex,
      nationDate: this.data.nationDate,
      // currentDate: this.data.currentDateTjsjLeft
    }

    wx.setStorage({
      key: 'dsrlaData',
      data: cacheData,
      successs: function () {
        console.log('缓存成功');
      },
      fail: function (err) {
        console.log('缓存失败');
      }
    })

    wx.navigateTo({
      url: '/pages/dzqrTransit/index',
    })



  },


  uploadFilePop(e) {
    this.setData({
      nameEdit: '',
      ssdw: '',
      dsrlx: '',
      lxdh: '',
      zjzl: '',
      zjhm: '',
      zzd: '',
      laay: '',
      ajlb: '',
      mz: '',
      xb: '',
      csrq: '',
      fddbr: '',
      frzjzl: '',
      frzjhm: '',
      frphone: '',
      ssdz: '',
      lrXxShow: true,
    })
  },
  // 诉讼材料点击删除
  qsDele(idsDel) {
    const deleId = idsDel.currentTarget.dataset.index
    const _this = this
    let obj = {
      ids: deleId,
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/oaFilemanager/wxDeleteFile", "POST", function (res) {
      if (res) {
        wx.showToast({
          title: res,
        })
        _this.wsList(_this.data.xaingqingInfo)
        wx.showToast({
          title: '删除文件成功！',
          icon: 'success'
        })
      }
    })
  },
  // 材料上传
  uploadFileFun() {
    if (this.data.ssInformation) {
      wx.navigateTo({
        url: '/pages/dsrLaSqXx/index?ajxxidData=' + this.data.ajxxidData + '&ssInformation=' + this.data.ssInformation,
      })
    } else {
      wx.showToast({
        title: '案件未保存',
        icon: 'error'
      })
    }

  },
  workDwChange(e) {
    const indexSsdws = e.detail.value
    this.setData({
      dlrWorkDw: indexSsdws,
    })
  },
  lsNameChange(e) {
    const dlrLs = e.detail
    this.setData({
      dlrLsName: dlrLs,
    })
  },
  lsZyzChange(e) {
    const indexSsdwv = e.detail.value
    this.setData({
      dlrlsZyz: indexSsdwv,
    })
  },
  //单选框函数
  handleChange(e) {
    this.setData({
      reviewResult: e.detail
    })
  },
  DlrAddressChange(e) {
    this.setData({
      DlrAddress: e.detail
    })
  },

  frOptionTap(e) {
    this.setData({
      dsrInfozjlxFr: e.currentTarget.dataset.zjlxfr,
      showZjFr: false
    })

  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

    if (options.currentAddId) {
      this.setData({
        currentAddId: options.currentAddId,
        ssdz: options.ssdz
      });
    }

    console.log('33333', options);
    this.setData({
      laAjlx: options.ajlx,
      ssInformation: options.value,
      ayShow: options.show,
      changeAjlb: options.ajlb,
      changeSsqu: options.ssqu
    })
    this.ajidFun()
    this.filterDetailAyFun()
    this.wsList()
    if (this.data.ssInformation) {
      this.filterOptionsFun()
    } else {
      return
    }

    this.setData({
      inputValue: this.data.ajDetailDateAll.laay
    })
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
      const df = res[0].children?.map((e) => {
        return {
          id: e.id,
          name: e.name,
          imageUrl: '/static/images/wenjain-icon@2x.png',
        }
      })
      _this.setData({
        lianFile: res,
        ssfileNew: res == '0' ? '' : df
      })
    })
  },
  //案件下拉
  selectTapAjlx(e) {
    console.log('eeeeeeee');
    this.setData({
      ajlxpPop: true,
      showAjlx: !this.data.showAjlx,
    });
  },
  //案件类型选择
  optionTapAjlx(e) {
    this.setData({
      ajlxData: e.currentTarget.dataset.index,
      showAjlx: false,
    })
  },

  filterOptionsFun() {
    const _this = this
    try {
      const reuqest = new sendRequest({
        id: _this.data.ssInformation || _this.data.ajxxidData,
      })
      reuqest.send("a/wx/sala/wxGetAjxx", "POST", function (res) {
        _this.setData({
          ajDetailDateAll: res,
        })
      })
    } catch (error) {
      wx.showToast({
        title: '加载失败',
      })
    }
  },
  filterDetailAyFun() {
    let _this = this
    let reuqest = new sendRequest()
    reuqest.send("a/wx/sala/wxAynrList", "POST", function (res) {
      _this.setData({
        options: res
      })
    });
  },
  // 当事人删除按钮
  ygDelete(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '是否确认删除？',
      complete: (res) => {
        if (res.confirm) {
          // 调用接口，进行删除
          try {
            if (id) {
              const reuqest = new sendRequest({
                id: id
              })
              reuqest.send("a/wx/sala/wxDeleteDsr", "POST", function (res) {
                wx.showToast({
                  title: res,
                  icon: 'success',
                  duration: 1000
                })
              })
            }
          } catch (error) {
            wx.showToast({
              title: '加载失败',
              icon: 'error',
              duration: 1000
            })
          } finally {
            this.filterOptionsFun()
          }
        }
      }
    })
  },
  // 代理人删除按钮
  DlrDelete(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '是否确认删除？',
      complete: (res) => {
        if (res.confirm) {
          // 调用接口，进行删除
          try {
            if (id) {
              const reuqest = new sendRequest({
                id: id
              })
              reuqest.send("a/wx/sala/wxDeleteDlr", "POST", function (res) {
                wx.showToast({
                  title: res,
                  icon: 'success',
                  duration: 1000
                })
              })
            }
          } catch (error) {
            wx.showToast({
              title: '加载失败',
              icon: 'error',
              duration: 1000
            })
          } finally {
            this.filterOptionsFun()
          }
        }
      }
    })
  },
  //添加按钮
  addLrXxBtn(e) {
    const number = e.currentTarget.dataset.xx
    const _this = this
    _this.setData({
      xxNum: number,
      lrXxShow: true,
      nameEdit: '',
      ssdwEdit: number == 1 ? '原告' : (number == 2 ? '被告' : ''),
      sjhmEdit: '',
      zjhmEdit: '',
      dzEdit: '',
      zjTypeInfo: '',
      dsrInfo: '',
      dsrInfoSex: '',
      currentDate: '',
      dsrInfoDsrlx: '',
      dsrInfoDsrlx: '',
      dsrInfozjlx: '', //证件类型下拉数据
      dsrInfoDsrlx: '',
      connectionData: '',
      nationEdit: '',
      concateEdit: '',
      nationDate: ''
    })
  },
  // 
  selectTap(e) {
    const openIndex = e.currentTarget.dataset.index
    this.setData({
      openIndex: openIndex,
      showSsdw: openIndex == 0 ? !this.data.showSsdw : false,
      show: openIndex == 1 ? !this.data.show : false,
      showZj: openIndex == 2 ? !this.data.showZj : false,
      showSex: openIndex == 3 ? !this.data.showSex : false,
      showZjFr: openIndex == 4 ? !this.data.showZjFr : false,
      showDlrLx: openIndex == 5 ? !this.data.showDlrLx : false,
      showDlrZjlx: openIndex == 6 ? !this.data.showDlrZjlx : false
    })
  },
  //关闭弹窗函数
  closePop() {
    this.setData({
      showCs: false,
      showNation: false,
      ajlxpPop: false,
      showSexChange: false
    })
  },
  // 弹窗确定
  timeConfirm(e) {
    const date = new Date(e.detail)
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const day = date.getDate().toString().padStart(2, '0')
    const h = (date.getHours() < 10 ? '0' + (date.getHours()) : date.getHours()) + ':'
    let m = (date.getMinutes() < 10 ? '0' + (date.getMinutes()) : date.getMinutes()) + ':'
    let s = (date.getSeconds() < 10 ? '0' + (date.getSeconds()) : date.getSeconds())
    const selectDate = `${year}-${month}-${day}`
    this.setData({
      currentDate: selectDate,
      showCs: false
    })
  },
  //代理人弹窗
  addDlrBtn(e) {
    const numIndex = e.currentTarget.dataset.xx
    this.setData({
      xxNum: numIndex, //判断文案参数
      lrXxDlrShow: true,
      dlrId: e.currentTarget.dataset.id,
      dlrNameEdit: '',
      dsrInfoDlrLx: '',
      dsrInfoDsrzjlx: '',
      dlrZjHmEdit: '',
      dlrLxWayEdit: '',
      DlrAddressEdit: '',
      dlrLsNameEdit: '',
      dlrlsZyzEdit: '',
      dlrWorkDwEdit: '',
      reviewResultEdit: '',
    })
  },
  dlrNameChange(e) {
    this.setData({
      dlrName: e.detail.value
    })
  },
  // 获取下拉数据
  optionTap(e) {
    const indexSsdw = e.currentTarget.dataset.ssdw;
    this.setData({
      dsrInfo: indexSsdw,
      showSsdw: false
    })
  },
  // 获取下拉数据
  dlrZjOptionTap(e) {
    const indexSsdw = e.currentTarget.dataset.dsrlx;
    this.setData({
      dsrInfoDsrzjlx: indexSsdw,
      showDlrZjlx: false
    })
  },
  optionTapDsrLx(e) {
    const indexSsdw = e.currentTarget.dataset.dsrlx;
    this.setData({
      dsrInfoDsrlx: indexSsdw,
      show: false
    })
  },
  optionTapZjlx(e) {
    const indexSsdw = e.currentTarget.dataset.zjlx;
    this.setData({
      dsrInfozjlx: indexSsdw,
      showZj: false
    })
  },
  optionTapSex(e) {
    const indexSsdw = e.currentTarget.dataset.sex;
    this.setData({
      dsrInfoSex: indexSsdw,
      showSex: false
    })
  },
  dlrZjHmChange(e) {
    const indexSsdw = e.detail.value;
    this.setData({
      dlrZjHm: indexSsdw,
    })
  },
  lxWayChange(e) {
    const indexSsdw = e.detail.value;
    this.setData({
      dlrLxWay: indexSsdw,
    })
  },
  nationChange(e) {
    const indexSsdw = e.detail.value;
    this.setData({
      showNation: true,
      nationEdit: indexSsdw,
    })
  },
  sexChange(e) {
    const indexSsdw = e.detail.value;
    this.setData({
      showSexChange: true,
      dsrInfoSex: indexSsdw,
    })
  },

  optionTapDlrLx(e) {
    let dsrInfoDlrLx = e.currentTarget.dataset.ssdw;
    let dsrInfoDlrLxIndex = e.currentTarget.dataset.index;
    this.setData({
      dsrInfoDlrLxIndex: dsrInfoDlrLxIndex,
      dsrInfoDlrLx: dsrInfoDlrLx,
      showDlrLx: !this.data.showDlrLx
    })
  },
  // 获取下拉数据
  optionTapZj(e) {
    const _this = this
    let indexPull = e.currentTarget.dataset.index; //获取点击的下拉列表的下标
    const zjTypeInfo = _this.data.ZjSelectData[indexPull]
    _this.setData({
      zjIndex: indexPull,
      showZj: !this.data.showZj,
      zjTypeInfo: zjTypeInfo
    });
  },

  //弹窗点击x关闭
  closeSy() {
    this.setData({
      lrXxShow: false,
      lrXxDlrShow: false
    })
  },
  //案件类型码值转换
  ajlxMz(ajlxMz) {
    this.setData({
      ajlb: ajlxMz == '诉前调' ? '2' : (ajlxMz == '执前调' ? '8' : (ajlxMz == '诉讼' ? '21' : '81'))
    })
  },
  frZjhmChange(e) {
    this.setData({
      frzhhmDate: e.detail.value
    })
  },
  frPhoneChange(e) {
    this.setData({
      frLxwayDate: e.detail.value
    })
  },
  filterSfz(card) {
    let reg = /(^\d{15}$)|(^\d{17}(\d|X)$)/;
    if (reg.test(card) === false) {
      return false
    } else {
      return true
    }
  },

  validateId() {

    //需求给的是 其余证件只校验位数
    const regexp = {
      "护照": /^\d{9}$/,
      "临时身份证": /^\d{18}$/,
      "外国人居留证": /^\d{15}$/,
      "律师执业证": /^[A-Za-z0-9]{12}$/,
      "台湾居民来往大陆通行证": /^\d{11}$/,
      "港澳居民来往内地通行证": /^\d{8,9}$/,
      "统一信用代码": /^[0-9A-HJ-NPQRTUWXY]{18}$/,
      "组织机构代码": /^[A-Za-z0-9]{8,10}[-]?[A-Za-z0-9]{1}$/,
    }

    const ajNum = this.data.zjNum;
    const dsrInfozjlx = this.data.dsrInfozjlx;
    const reg = regexp[dsrInfozjlx];
    const isPass = reg?.test(ajNum)


    if (isPass) {
      return true
    } else {
      return false
    }
  },

  // 填写信息保存
  txXxSubmit() {
    const _this = this
    let sfzhmStatus = this.filterSfz(_this.data.zjNum || _this.data.zjhmEdit)
    _this.ajlxMz(_this.data.laAjlx)
    if (_this.data.xxNum == 1) {
      if (!_this.data.nameXx || !_this.data.dsrInfo || !_this.data.dsrInfoDsrlx || !_this.data.zjNum) {
        wx.showToast({
          title: '请选择当事人信息',
          icon: 'error'
        })
        return
      }
    }

    console.log(sfzhmStatus, this.data.dsrInfozjlx);
    if (!sfzhmStatus && this.data.dsrInfozjlx === "居民身份证") {
      wx.showToast({
        title: '证件号码不正确',
        icon: 'error'
      })
      return false
    }

    if (this.data.dsrInfozjlx !== "居民身份证") {

      //需求给的是 其余证件只校验位数
      console.log(this.data, 'data..');
      const validateVal = this.validateId();
      console.log(validateVal, 'validateVal');
      if (!validateVal) {
        wx.showToast({
          title: '证件号码不正确',
          icon: 'error'
        })
        return;
      }

    }
    console.log('通过');

    const sddzid = this.data.currentAddId;
    try {

      const ajxxid = _this.data.oldAjxxId&&(_this.data.ssInformation ? _this.data.ssInformation : _this.data.ajxxidData)

      const reuqest = new sendRequest({
        id: _this.data.editId,
        ajxxid: ajxxid,
        dsrmc: _this.data.nameXx || _this.data.nameEdit,
        ssdw: _this.data.dsrInfo || '',
        dsrlx: _this.data.dsrInfoDsrlx || '',
        lxdh: _this.data.contactInfo || '',
        zjzl: _this.data.dsrInfozjlx || '',
        zjhm: _this.data.zjNum || _this.data.zjhmEdit,
        zzd: _this.data.addRess || '',
        laay: _this.data.ajDetailDateAll.laay || '',
        ajlb: _this.data.ajlb,
        mz: _this.data.nationDate ? _this.data.nationDate : '',
        xb: _this.data.dsrInfoSex == '女性' ? '2' : '1',
        csrq: _this.data.currentDate || '',
        fddbr: _this.data.fddbr || '',
        frzjzl: _this.data.dsrInfozjlxFr || '',
        frzjhm: _this.data.frzhhmDate || '',
        frphone: _this.data.frLxwayDate || '',
        sddzid
      })
      reuqest.send("a/wx/sala/wxSaveDsr", "POST", function (res) {
        _this.setData({
          ajDetailDateAll: res
        })
      })
    } catch (error) {
      wx.showToast({
        title: '加载失败',
      })
    } finally {
      if (_this.data.ajDetailDateAll) {
        setTimeout(() => {
          _this.filterOptionsFun()
        }, 500);
      }
    }
    _this.setData({
      lrXxShow: false
    })
    wx.showToast({
      title: '保存成功',
      icon: 'success',
      duration: 1000
    })
    wx.removeStorage({
      key: 'dsrlaData',
    })
  },
  // 代理人填写信息保存
  txXxSubmitDlr() {
    const _this = this
    if (!_this.data.dlrName || !_this.data.dsrInfoDlrLx) {
      wx.showToast({
        title: '请选择代理人信息',
        icon: 'error'
      })
      return
    }
    try {
      const reuqest = new sendRequest({
        dsrid: _this.data.dlrId || _this.data.dsridEdit,
        dlrmc: _this.data.dlrName || _this.data.dlrNameEdit,
        dlrlx: _this.data.dsrInfoDlrLxIndex,
        zjzl: _this.data.dsrInfoDsrzjlx || _this.data.dsrInfoDsrzjlxEdit,
        zjhm: _this.data.dlrZjHm || _this.data.dlrZjHmEdit,
        lxdh: _this.data.dlrLxWay || _this.data.dlrLxWayEdit,
        zzd: _this.data.DlrAddress || _this.data.DlrAddressEdit,
        lsmc: _this.data.dlrLsName || _this.data.dlrLsNameEdit,
        lszyzh: _this.data.dlrlsZyz || _this.data.dlrlsZyzEdit,
        gzdw: _this.data.dlrWorkDw || _this.data.dlrWorkDwEdit,
        flyz: _this.data.dsrInfoDlrLx === '执业律师' ? _this.data.reviewResult : '' || _this.data.reviewResultEdit || ''
      })
      reuqest.send("a/wx/sala/wxSaveDlr", "POST", function (res) {})
      _this.setData({
        lrXxDlrShow: false,
      })
    } catch (error) {
      wx.showToast({
        title: '加载失败',
      })
      _this.setData({
        lrXxDlrShow: true,
      })
    } finally {
      _this.filterOptionsFun()
    }
    wx.showToast({
      title: '保存成功',
      icon: 'success',
      duration: 1000
    })
  },
  // 姓名输入框
  nameChange(e) {
    this.setData({
      nameXx: e.detail.value
    })
  },
  ssDwChange(e) {
    this.setData({
      ssXx: e.detail.value
    })
  },
  phoneChange(e) {
    this.setData({
      phone: e.detail.value,
    })
  },
  dateChange() {
    this.setData({
      showCs: true
    })
  },
  zjNumChange(e) {
    this.setData({
      zjNum: e.detail.value
    })
  },
  fddbrChange(e) {
    this.setData({
      fddbr: e.detail.value
    })
  },
  addressChange(e) {
    const _this = this
    const addRess = e.detail.value
    _this.setData({
      addRess: addRess
    })
  },
  connectionChange(e) {
    const contactValue = e.detail.value
    this.setData({
      contactInfo: contactValue
    })
  },

  editDlrBtn(e) {
    const _this = this
    const dalrEdit = e.currentTarget.dataset.item
    const numIndex = e.currentTarget.dataset.xx;
    _this.setData({
      lrXxDlrShow: true,
      xxNum: numIndex,
      dlrId: _this.data.dlrId,
      editDsrid: e.currentTarget.dataset.item.id,
      dsrInfoDlrLxEdit: dalrEdit.dlrlx,
      dsridEdit: dalrEdit.id,
      dlrNameEdit: _this.data.dlrName,
      dsrInfoDlrLx: dalrEdit.dlrlx == 0 ? '执业律师' : (dalrEdit.dlrlx == 1 ? '基层法律服务工作者' : (dalrEdit.dlrlx == 2 ? '当事人的近亲属或工作人员' : (dalrEdit.dlrlx == 3 ? '当事人所在社区、单位以及有关社会团体推荐的公民' : '经赔偿委员会许可的其他公民'))),
      dsrInfoDsrzjlx: dalrEdit.zjzl,
      dlrZjHmEdit: dalrEdit.zjhm,
      dlrLxWayEdit: dalrEdit.lxdh,
      DlrAddressEdit: dalrEdit.zzd,
      dlrLsNameEdit: dalrEdit.lsmc,
      dlrlsZyzEdit: dalrEdit.lszyzh,
      dlrWorkDwEdit: dalrEdit.gzdw,
      reviewResultEdit: dalrEdit.flyz
    })

  },

  // 编辑按钮
  editYgBtn(e) {
    const _this = this
    const editData = e.currentTarget.dataset.item
    const numIndex = e.currentTarget.dataset.xx
    _this.setData({
      editId: editData.id,
      editAjxxid: editData.ajxxid,
      lrXxShow: true,
      xxNum: numIndex, //判断文案参数
      nameEdit: editData.dsrmc, //姓名
      ssdwEdit: editData.ssdw, //诉讼地位
      zjhmEdit: editData.zjhm, //证件号码
      dzEdit: editData.zzd, //地址
      dsrInfo: editData.ssdw, //当事人下拉数据
      dsrInfozjlx: editData.zjzl, //证件类型下拉数据
      dsrInfoDsrlx: editData.dsrlx,
      nationEdit: editData.mz,
      currentDate: editData.csrq,
      dsrInfoSex: editData.xb == '2' ? '女性' : '男性',
      fddbr: editData.fddbr,
      frzhhmDate: editData.frzjhm,
      dsrInfozjlxFr: editData.frzjzl,
      frLxwayDate: editData.frphone,
      concateEdit: editData.lxdh
    })
  },
  // 代理人编辑
  txXxSubmitChangeDlr() {
    const _this = this
    try {
      const reuqest = new sendRequest({
        dsrid: _this.data.dlrId,
        id: _this.data.editDsrid,
        dlrmc: _this.data.dlrName || _this.data.dlrNameEdit,
        dlrlx: _this.data.dsrInfoDlrLxIndex,
        zjzl: _this.data.dsrInfoDsrzjlx || _this.data.dsrInfoDsrzjlxEdit || '',
        zjhm: _this.data.dlrZjHm || _this.data.dlrZjHmEdit || '',
        lxdh: _this.data.dlrLxWay || _this.data.concateEdit || '',
        zzd: _this.data.DlrAddress || _this.data.DlrAddressEdit || '',
        lsmc: _this.data.dlrLsName || '' || _this.data.dlrLsNameEdit || '',
        lszyzh: _this.data.dlrlsZyz || _this.data.dlrlsZyzEdit,
        gzdw: _this.data.dlrWorkDw || _this.data.dlrWorkDwEdit || '',
        flyz: _this.data.reviewResult || _this.data.reviewResultEdit || '',
      })
      reuqest.send("a/wx/sala/wxSaveDlr", "POST", function (res) {
        wx.showToast({
          title: '保存成功',
          icon: 'success',
          duration: 1000
        })
        _this.setData({
          btnShow: false,
          lrXxDlrShow: false,
        })
      })
    } catch (error) {
      wx.showToast({
        title: '保存失败',
        icon: 'error',
        duration: 1000
      })
    } finally {
      _this.filterOptionsFun()
    }
  },
  txXxSubmitChange() {
    const _this = this
    try {
      const reuqest = new sendRequest({
        ajxxid: _this.data.editAjxxid || _this.data.ssInformation,
        id: _this.data.editId,
        dsrmc: _this.data.nameXx || _this.data.nameEdit,
        ssdw: _this.data.ssXx || _this.data.dsrInfo,
        dsrlx: _this.data.dsrInfoDsrlx || '',
        lxdh: _this.data.contactInfo || '',
        zjzl: _this.data.dsrInfozjlx || '',
        zjhm: _this.data.zjNum || _this.data.zjhmEdit,
        zzd: _this.data.addRess || _this.data.dzEdit,
        xb: _this.data.dsrInfoSex == '女性' ? '2' : '1',
        mz: _this.data.nationEdit,
        csrq: _this.data.currentDate,
        fddbr: _this.data.fddbr,
        frzjhm: _this.data.frzhhmDate,
        frzjzl: _this.data.dsrInfozjlxFr,
        frphone: _this.data.frLxwayDate
      })
      reuqest.send("a/wx/sala/wxSaveDsr", "POST", function (res) {
        wx.showToast({
          title: '保存成功',
          icon: 'success',
          duration: 1000
        })
        _this.setData({
          ajDetailDate: res,
          btnShow: false,
          lrXxShow: false,
        })
      })
      // _this.filterOptionsFun()
    } catch (error) {
      wx.showToast({
        title: '保存失败',
        icon: 'error',
        duration: 1000
      })
    } finally {
      _this.filterOptionsFun()
    }
  },
  editBgBtn(e) {
    const _this = this
    _this.setData({
      lrXxShow: true,
      xxNum: e.currentTarget.dataset.xx
    })
  },
  // 匹配输入框
  onInputChange(e) {
    const inputValue = e.detail.value;

    this.setData({
      inputValue: inputValue,
      showDropdown: inputValue?.length > 0, // 当输入框有内容时显示下拉框
      filteredOptions: this.filterOptions(inputValue) // 过滤匹配项
    });
  },
  onOptionTap(e) {
    const selectedValue = e.currentTarget.dataset.value;
    if (selectedValue) {
      this.setData({
        inputValue: selectedValue,
        showDropdown: false,
        filteredOptions: [] // 可以选择清空过滤后的选项，或者保持以便后续使用
      });
    }
  },
  // 匹配数据函数
  filterOptions(query) {

    return this.data.options?.filter(option =>
      option?.toLowerCase().includes(query?.toLowerCase())
    );
  },
  //立案详情保存修改按钮
  detailAyChange() {
    const _this = this
    if (!_this.data.ajDetailDateAll.dsrList) {
      wx.showToast({
        title: '请先添加当事人信息',
        icon: 'error'
      })
    } else {
      try {
        const reuqest = new sendRequest({
          laay: _this.data.inputValue ? _this.data.inputValue : _this.data.ajDetailDateAll.laay || "",
          ajlb: _this.data.ajlxData === '诉前调' ? '2' : (_this.data.ajlxData === '执前调' ? '8' : (_this.data.ajlxData === '诉讼' ? '21' : (_this.data.ajlxData === '执行' ? '81' : _this.data.ajDetailDateAll.ajlb))) || '',
          id: _this.data.ssInformation ? _this.data.ssInformation : _this.data.ajxxidData
        })
        reuqest.send("a/wx/sala/wxSaveAjxx", "POST", function (res) {
          wx.showToast({
            title: '保存成功',
            icon: 'success',
            duration: 1000
          })
          _this.setData({
            ajDetailDate: res,
            btnShow: false
          })
        })
        if (_this.data.ssInformation) {
          wx.navigateBack({
            delta: 1
          })
        } else {
          wx.navigateBack({
            delta: 2
          })
        }
      } catch (error) {
        wx.showToast({
          title: '保存失败',
          icon: 'error',
          duration: 1000
        })
      }
    }

    wx.removeStorage({
      key: 'dsrlaData',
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
    this.wsList();
    wx.getStorage({
      key: 'dsrlaData',
      success: (res) => {
        const data = Object.assign({
          lrXxShow: true
        }, res.data)
        if (this.data.currentAddId) this.setData(data);
      }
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