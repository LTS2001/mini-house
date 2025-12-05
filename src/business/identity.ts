import {
  getLandlordApi,
  getTenantApi,
  landlordLoginApi,
  tenantLoginApi,
  updateLandlordApi,
  updateTenantApi,
} from '@/api';
import { EUserIdentityEnum } from '@/constants';
import { authStore, userStore } from '@/stores';
import { redirectTo } from '@tarojs/taro';

/**
 * 获取用户信息
 */
export const getUserInfo = async () => {
  const { identity } = authStore;
  const { setUser } = userStore;
  if (identity === EUserIdentityEnum.Landlord) {
    // 房东端
    const user: any = await getLandlordApi();
    user && setUser(user);
  } else if (identity === EUserIdentityEnum.Tenant) {
    // 租客端
    const user: any = await getTenantApi();
    user && setUser(user);
  }
};

/**
 * 更新用户
 */
export const updateUser = async (data: { name?: string; remark?: string }) => {
  const { identity } = authStore;
  if (identity === EUserIdentityEnum.Landlord) {
    // 房东端
    return await updateLandlordApi(data);
  } else if (identity === EUserIdentityEnum.Tenant) {
    // 租客端
    return await updateTenantApi(data);
  }
};

/**
 * 切换身份
 */
export const switchIdentity = (e: any) => {
  const { identity, setPreIdentityState, clearIdentityState } = authStore;
  e.stopPropagation();
  // 切换身份之前保存当前身份作为上一次身份
  setPreIdentityState(identity);
  clearIdentityState();
  redirectTo({
    url: '/pages/identity/index',
  });
};

/**
 * 用户登录
 * @param phone 手机
 * @param password 密码
 */
export const userLogin = async (phone: string, password: string) => {
  const { identity } = authStore;
  if (identity === EUserIdentityEnum.Landlord) {
    await landlordLoginApi(phone, password);
  } else if (identity === EUserIdentityEnum.Tenant) {
    await tenantLoginApi(phone, password);
  }
};
