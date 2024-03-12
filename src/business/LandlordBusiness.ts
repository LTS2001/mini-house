import LandlordApi from '@/api/LandlordApi';

export default class LandlordBusiness {
  /**
   * 登录
   * @param phone 手机号
   */
  static landlordLogin(phone: string) {
    return LandlordApi.login(phone);
  }

  /**
   * 获取当前房东信息
   */
  static getLandlord() {
    return LandlordApi.getLandlord();
  }

  /**
   * 更新房东信息
   * @param data 需要更新的数据
   */
  static updateUserLandlord(data: { name?: string, remark?: string }) {
    return LandlordApi.updateLandlord(data);
  }

  /**
   * 通过id列表获取房东信息列表
   * @param ids
   */
  static getLandlordByIds(ids: string) {
    return LandlordApi.getLandlordByIds(ids);
  }
}