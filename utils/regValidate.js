// 证件号码正则
const Idvalidate = {
  居民身份证: /^[1-9]\d{5}(19|20|21)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dX]$/i,
  护照:  /^[EG]\d{8}$/i,
  港澳居民往来内地通行证: /^H\d{10}$/i,
  台湾居民往来大陆通行证:  /^\d{8}$/i,
  大陆居民往来台湾通行证: /^L\d{8}$/i,
  回乡证: /^[A-Z]{2}\d{7}$/i,
  中华人民共和国往来港澳通行证: /^\d{14}$/i
}

// 验证证件号码
function validateIdCard(idNum, idType='居民身份证'){
  return Idvalidate[idType].test(idNum);
}

module.exports = {
  Idvalidate,
  validateIdCard
}