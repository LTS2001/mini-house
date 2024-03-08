export default class Authentication {
  /**
   * 登录态token
   */
  static Token = 'JWT_TOKEN';
  /**
   * 登录标志（是否处于登录状态）
   */
  static isLogin = 'USER_LOGIN';
  /**
   * 房东身份
   */
  static LANDLORD = 'LANDLORD';
  /**
   * 租客身份
   */
  static TENANT = 'TENANT';
  /**
   * 身份key
   */
  static IDENTITY_KEY = 'IDENTITY_KEY';
}