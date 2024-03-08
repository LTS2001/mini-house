import UserLandlordApi from '../api/UserLandlordApi';

export default class UserLandlordBusiness {
  /**
   * 登录
   * @param phone 手机号
   */
  static postUserLandlordLogin(phone: string) {
    return UserLandlordApi.login(phone);
  }

  /**
   * 获取当前用户信息
   */
  static getUserLandlord() {
    return UserLandlordApi.getUser();
  }

  /**
   * 更新用户信息
   * @param data 需要更新的数据
   */
  static updateUserLandlord(data: { name?: string, remark?: string }) {
    return UserLandlordApi.updateUser(data);
  }

  /**
   * 通过id列表获取用户信息列表
   * @param ids
   */
  static getUsersByIds(ids: string) {
    return UserLandlordApi.getUsersByIds(ids);
  }
}