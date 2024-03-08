import LinkCollectApi from '@/auxiliary/api/LinkCollectApi';

export default class LinkCollectBusiness {
  /**
   * 添加收藏
   * @param data
   */
  static addCollect(data: { houseId: number, tenantId: number, status: number }) {
    return LinkCollectApi.addCollect(data);
  }

  /**
   * 获取收藏状态
   * @param houseId 房屋id
   * @param tenantId 租客id
   */
  static getCollectStatus(houseId: number, tenantId: number) {
    return LinkCollectApi.getCollectStatus(houseId, tenantId);
  }

  /**
   * 获取房屋的收藏数量
   * @param houseIds 房屋id列表
   */
  static getCollectHouseNum(houseIds: string) {
    return LinkCollectApi.getCollectHouseNum(houseIds);
  }
}