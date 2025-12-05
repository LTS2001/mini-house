import { SERVER_API_ROOT } from '@/constants';
import { TenantEntity } from '@/entities/TenantEntity';
import request from '@/request';

const PREFIX = SERVER_API_ROOT + '/tenant';

/**
 * 登录
 * @param phone 手机号
 * @param password 密码
 */
export const tenantLoginApi = (phone: string, password: string) => {
  return request({
    method: 'POST',
    url: `${PREFIX}/login`,
    data: {
      phone,
      password,
    },
  });
};

/**
 * 获取租客信息
 */
export const getTenantApi = () => {
  return request({
    method: 'GET',
    url: `${PREFIX}`,
  });
};

/**
 * 更新租客信息
 * @param data 需要更新的数据
 */
export const updateTenantApi = (
  data: { name?: string; remark?: string } | TenantEntity.ITenantVerification
) => {
  return request({
    method: 'PUT',
    url: `${PREFIX}`,
    data,
  });
};
