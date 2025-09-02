var sendRequest = require('../../utils/signValidatedRequest.js')
Component({
  properties: {
    containerHeight: {
      type: Number,
      value: 0
    },
    initialData: {
      type: Array,
      value: []
    },
    pageSize: {
      type: Number,
      value: 10
    },
    pageNo: {
      type: Number,
      value: 1
    },
    pageMark: {
      type: Number,
      value: ''
    },
    tabIndex: {
      type: Number,
      value: ''
    },
    ajid: {
      type: String,
      value: ''
    },
    serachData: {
      type: String,
      value: ''
    }
  },
  observers: {
    'serachData': function (serachData) {
      this.setData({
        pageNo: 1,
        pageSize: 10,
        list: []
      })
      this.petitonRequest(serachData)
    }
  },
  attached: function () {
    // this.petitonRequest()
  },
  data: {
    writtenListData: [], //文书数据
    list: [], //案件列表数据
    loading: false,
    refreshing: false,
    hasMore: true,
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
  },
  methods: {
    onLoad() {},
    // 案件列表接口函数
    petitonRequest(serachData) {
      const _this = this
      let obj = {
        pageNo: _this.data.pageNo,
        pageSize: _this.data.pageSize,
        ah: serachData ? serachData : '',
      }
      let reuqest = new sendRequest(obj)
      reuqest.send("a/xf/sdInfo/getAjjbxxPage", "POST", function (res) {
        const newZhuliPetitionList = _this.data.isRefreshing ? res.list : [..._this.data.list, ...res.list]
        const hasMore = res.list.hasMore || (res.list.length === 0)
        _this.setData({
          list: newZhuliPetitionList,
          pageNo: _this.data.pageNo + 1,
          pageSize: _this.data.pageSize,
          hasMore: hasMore,
          isRefreshing: false,
          loading: false,
          hasMore: hasMore,
          ah: serachData ? serachData : '',
        })
      })
    },
    // 
    onScrollToLower() {
      this.petitonRequest(this.data.serachData)
      if (this.data.hasMore == true) {
        this.setData({
          loading: false,
        });
        wx.showToast({
          title: '暂无更多',
          icon: 'none',
          duration: 1000
        })
        return
      }
    },
    onScrollToUpper() {},
    ajlbTopClick() {
      this.setData({
        toView: 10,
      })
    },
  }
});