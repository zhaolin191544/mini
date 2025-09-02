
var sendRequest = require('../../utils/signValidatedRequest.js')
var common = require('../../common.js')
Page({  
  data: {  
    isMrdz: false, 
    checkedCon: false,
    sfzyTrue: false,
    dzyxTrue: false,
    id: '', 
    lxr:'', // 联系人
    sfzhm: '', //身份证号码
    zjzl: '', // 证件类型
    zjnm: '', // 证件类型名称
    zjhm: '', // 证件号码
    isWxsd: false, //微信本号
    lxdhTrue: false,
    lxdh1: '',  // 短信号码
    lxdh2: '',  // 短信号码
    lxdh3: '',  // 短信号码
    dzyx: '',  //电子邮箱
    isSfsd: false, // 司法送达
    isSfzy: false, // 司法专邮
    sjr: '', //收件人
    sjrsjhm: '',  //手机号码
    dzgj: '中国', //国家
    dzs: '请选择', //广东省
    dzcs: '请选择', //市
    dzq: '请选择',  //区
    dzxx: '', // 详细地址
    phoneList: [{phone: ''}],
    certific: ['居民身份证', '组织机构代码', '统一信用代码'],
    certificTrue: false,
    certificDzsTrue: false,
    certificdDzcsTrue: false,
    certificdDzqTrue: false,
    pPid: '',
    cPid: '',
    aPid: '',
    provinceList: [],
    cityList: [],
    areaList: [],
    zjzlDict: [],
    privacyTrue: true,
    addTitle: '新增地址'
  },  
  onLoad: function (options) {
    const dataStr = options.data
    const decodeStr = decodeURIComponent(dataStr)
    const item = JSON.parse(decodeStr)
    if(item){
      this.setData({
        id: item.id, 
        lxr:item.lxr, // 联系人
        sfzhm: item.sfzhm, //身份证号码
        zjzl: item.zjzl, // 证件类型isWxsd
        zjhm: item.zjhm,
        isWxsd: item.isWxsd == '1'? true :  false, //微信本号
        // lxdhTrue: _this.data.lxdhTrue ? 1 :  0,
        lxdh1: item.lxdh1,  // 短信号码
        lxdh2: item.lxdh2,  // 短信号码
        lxdh3: item.lxdh3,  // 短信号码
        dzyx: item.dzyx,  //电子邮箱
        isSfsd: item.isSfsd == '1'? true :  false, // 司法送达
        isSfzy: item.isSfzy == '1' ? true :  false, // 司法专邮
        sjr: item.sjr, //收件人
        sjrsjhm: item.sjrsjhm,  //手机号码
        dzgj: item.dzgj ? item.dzgj: '中国', //国家
        dzs: item.dzs ? item.dzs : '请选择', //广东省
        dzcs: item.dzcs ? item.dzcs : '请选择', //市
        dzq: item.dzq ? item.dzq : '请选择',  //区
        dzxx: item.dzxx, // 详细地址
        isMrdz: item.isMrdz == '1' ? true :  false,//默认地址
        lxdhTrue: item.lxdh1 ? true : false,
        dzyxTrue: item.dzyx ? true : false,
        checkedCon: item.id ? true : false,
        addTitle: '编辑地址',
        privacyTrue: false
       })
    }
    this.getGetZjzlDict(item.zjzl)
    this.getCityList(1)
  },  
  onChangeIsMrdz(e) {
    this.setData({
      isMrdz: e.detail,
    });
  },
  // 输入
  onChangeSubmit(e) {
    let item = e.currentTarget.dataset.item
    this.setData({
      [item]: item == 'dzxx' || item == 'sjrsjhm'  || item == 'sjr' ? e.detail.value : e.detail
    });
  },
  filterSfz(card){
    let reg = /(^\d{15}$)|(^\d{17}(\d|X)$)/;
    if(reg.test(card) === false) {
      return false
    } else {
      return true
    }
  },
  onChangeDzyx(e){
    let item = e.currentTarget.dataset.item
    this.setData({
      dzyx: e.detail,
      dzyxTrue: item == 'dzyx' && e.detail ? true : false
    });
  },
  onChangeSfzyTrue(e){
    this.setData({
      sfzyTrue: e.detail,
      isSfzy: e.detail ? true : false
    })
  },
  onChangePhone(e){
    let item = 'lxdh'+e.currentTarget.dataset.item
    let index = (e.currentTarget.dataset.item - 1) -1
    this.data.phoneList[index].phone = e.detail
    this.setData({
      [item]: e.detail,
      phoneList: this.data.phoneList
    });
  },
  onClickIcon(){
    this.setData({
      certificTrue: true
    });
  },
  onclickDzs(){
    this.setData({
      certificDzsTrue: true
    });
  },
  onclickDzcs() {
    this.getCityList(2)
    if(this.data.dzs === '请选择'){
      wx.showToast({
        title: '请选择省份',
        icon: 'error'
      })
      return
    }
    this.setData({
      certificdDzcsTrue: true
    }); 
  },
  onclickDzq() {
    this.getCityList(3)
    if(this.data.dzcs === '请选择'){
      wx.showToast({
        title: '请选择城市',
        icon: 'error'
      })
      return 
    }
    this.setData({
      certificdDzqTrue: true
    }); 
  },
  handleSfzy(event) {
    this.setData({
      sfzyTrue: event.detail,
    });
  },
   // 获取城市
   getCityList(index) {
    let _this = this
    let obj = {
      pid: index ==1 ? '' : index ==2? _this.data.pPid:_this.data.cPid
    }
    let reuqest = new sendRequest(obj)
    reuqest.send("a/city/wxSelectCityListByPid", "POST", function (res) {
     let arrMap = res ? res.map(item => {
       return {
        text: item.name,
        value: item.serialNo
       }
     }) : []
     const list = index === 1? 'provinceList' : index === 2? 'cityList' : 'areaList'
      _this.setData({
        [list]: arrMap
      })
    });
  },
   // 证件类型
   getGetZjzlDict(zjzl) {
      let _this = this
      let reuqest = new sendRequest()
      reuqest.send("a/xf/dzqr/wxGetZjzlDict", "POST", function (res) {
       let arrMap = res ? res.map(item => {
         return {
          text: item.dictLabel,
          value: item.dictValue
         }
       }) : []
      let zjnm = zjzl ?arrMap.filter(item =>{
        if(item.value == zjzl){
          return item.text
        }
      }): ''
        _this.setData({
          zjzlDict: arrMap,
          zjnm: zjnm.length > 0 ? zjnm[0].text : ''
        })
      });
    },
   // 保存新增地址
   saveAddress() {
    let _this = this
    let sfzhmStatus = this.filterSfz(_this.data.sfzhm)
    if(!_this.data.lxdh1 || !_this.data.lxr || !_this.data.sfzhm) {
      wx.showToast({
        title:!_this.data.lxr ? '姓名必填' : !_this.data.sfzhm ? '身份证号必填' : !_this.data.lxdh1? '短信号码必填!': '',
        icon: 'error'
      })
      return false
    }
    if(!sfzhmStatus) {
      wx.showToast({
        title:'身份证号不正确',
        icon: 'error'
      })
      return false
    }
    let obj = {
      id: _this.data.id, 
      lxr:_this.data.lxr, // 联系人
      sfzhm: _this.data.sfzhm, //身份证号码
      zjzl: _this.data.zjzl, // 证件类型isWxsd
      zjhm: _this.data.zjhm, // 证件号码
      isWxsd: _this.data.isWxsd ? 1 :  0, //微信本号
      // lxdhTrue: _this.data.lxdhTrue ? 1 :  0,
      lxdh1: _this.data.lxdh1,  // 短信号码
      lxdh2: _this.data.lxdh2,  // 短信号码
      lxdh3: _this.data.lxdh3,  // 短信号码
      dzyx: _this.data.dzyx,  //电子邮箱
      isSfsd: _this.data.isSfsd ? 1 :  0, // 司法送达
      isSfzy: _this.data.isSfzy ? 1 :  0, // 司法专邮
      sjr: _this.data.sjr, //收件人
      sjrsjhm: _this.data.sjrsjhm,  //手机号码
      dzgj: _this.data.isSfzy ? _this.data.dzgj: '', //国家
      dzs: _this.data.dzs == '请选择' ? '' : _this.data.dzs, //广东省
      dzcs: _this.data.dzcs == '请选择' ? '' : _this.data.dzcs, //市
      dzq: _this.data.dzq == '请选择' ? '' : _this.data.dzq,  //区
      dzxx: _this.data.dzxx, // 详细地址
      isMrdz: _this.data.isMrdz ? 1 :  0 //默认地址
    }
    let item = JSON.stringify(obj)
    wx.navigateTo({
      url: `/pages/dsrQm/index?data=${item}`,
    })
    // let reuqest = new sendRequest(obj)
    // reuqest.send("a/xf/dzqr/wxSaveDjdz", "POST", function (res) {
    //   if(res) {
    //     wx.showToast({
    //       title: '保存地址成功',
    //       icon: 'error'
    //     })
    //   }
    //   wx.navigateBack({
    //     delta: 1
    //   })
    // });
  },
  // 短信添加
  handleAddPhone() {
    if(this.data.phoneList.length < 2) {
      this.data.phoneList.push({phone:''})
      this.setData({
        phoneList: this.data.phoneList,
      })
    }
  },
  // 关闭选择框
  cancelCertific(e) {
    let item = JSON.parse(e.currentTarget.dataset.item)
    let keyItem = item.isBoolean
    this.setData({
      [keyItem]: false
    })
  },
  // 获取数据
  onCertificPage(e){
    let item = JSON.parse(e.currentTarget.dataset.item)
    let keyItem = item.isBoolean
    let name = item.value
    let pid = name == 'dzs' ? 'pPid' : name == 'dzcs' ? 'cPid' : name == 'dzq' ? 'aPid': ''
    let zjzl = name == 'zjnm' ? 'zjzl' : ''
    this.setData({
      [name]: e.detail.value.text,
      [pid]: name == 'zjzl' ? '' : e.detail.value.value,
      [zjzl]: e.detail.value.value,
      [keyItem]: false
    })
  },
  // 电话号码
  getPhoneNumber(e) {
    let _this = this
    wx.request({
      method: 'post',
      url: common.apiServer + 'wx/user/getPhone',
      data: {
        code: e.detail.code, // _this.data.openid
      },
      header: {
        'x-token': wx.getStorageSync('user')?.sessionId??'',
        'content-type': 'application/x-www-form-urlencoded' // 默认值
      },
      success(res) {
       if(res.statusCode == 200){
        _this.setData({
          lxdh1: res.data.result
        })
       }else{
         wx.showToast({
           title: 'title',
         })
       }
      },
    })
  },
    // 复制网站地址
    onCopyClick() {
      wx.setClipboardData({
        data: 'http://www.sfwssd.cn',
        success: function(){
          wx.getClipboardData({
            success: function(res){
            }
          })
        }
      })
    },
  // 
  onClosePrivacy() {
    this.setData({
      privacyTrue: false
    })
  }
});