import UserTenantApi from '@/auxiliary/api/UserTenantApi';

export default class UserTenantBusiness {
  /**
   * 登录
   * @param phone 手机号
   */
  static postUserTenantLogin(phone: string) {
    return UserTenantApi.login(phone);
  }

  /**
   * 获取当前用户信息
   */
  static getUserTenant() {
    return UserTenantApi.getUser();
  }

  /**
   * 更新用户信息
   * @param data 需要更新的数据
   */
  static updateUserTenant(data: { name?: string, remark?: string }) {
    return UserTenantApi.updateUser(data);
  }
}