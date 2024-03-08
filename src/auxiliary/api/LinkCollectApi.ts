import request from '@/auxiliary/request';
import MainBusinessConstant from '@/auxiliary/constant/MainBusinessConstant';

const ROOT = MainBusinessConstant.ROOT_SERVER;
const PREFIX = '/collect';

export default class LinkCollectApi {
  /**
   * 添加收藏
   * @param data
   */
  static addCollect(data: { houseId: number, tenantId: number, status: number }) {
    return request({
      method: 'POST',
      url: `${ ROOT }${ PREFIX }`,
      data
    });
  }

  /**
   * 获取收藏状态
   * @param houseId 房屋id
   * @param tenantId 租客id
   */
  static getCollectStatus(houseId: number, tenantId: number) {
    return request({
      method: 'GET',
      url: `${ ROOT }${ PREFIX }?houseId=${ houseId }&tenantId=${ tenantId }`,
      data: null
    });
  }

  /**
   * 获取房屋的收藏数量
   * @param houseIds 房屋id列表
   */
  static getCollectHouseNum(houseIds: string) {
    return request({
      method: 'GET',
      url: `${ ROOT }${ PREFIX }/num?houseIdList=${ houseIds }`,
      data: null
    });
  }
}