import UserLandlordApi from "../api/UserLandlordApi";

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
  static getUserLandlord(){
    return UserLandlordApi.getUser();
  }
}