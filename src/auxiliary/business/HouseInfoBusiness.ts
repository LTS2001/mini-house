import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';
import HouseInfoApi from '@/auxiliary/api/HouseInfoApi';

export default class HouseInfoBusiness {
  /**
   * 添加房屋信息
   * @param houseReq 房屋信息
   */
  static addHouseInfo(houseReq: HouseInfoEntity.IAddHouseReq) {
    return HouseInfoApi.addHouseInfo(houseReq);
  }

  /**
   * 更新房屋信息
   * @param houseReq 房屋信息
   */
  static updateHouseInfo(houseReq: HouseInfoEntity.IUpdateHouseReq) {
    return HouseInfoApi.updateHouseInfo(houseReq);
  }

  /**
   * 获取房屋信息
   */
  static getHouseInfo() {
    return HouseInfoApi.getHouseInfo();
  }

  /**
   * 删除房屋图片
   * @param houseId 房屋id
   * @param imgName 房屋图片名称
   */
  static delHouseInfo(houseId: number, imgName: string) {
    return HouseInfoApi.delHouseImg({houseId, imgName});
  }

  /**
   * 分页获取房屋
   */
  static getHousesByPage() {
    return HouseInfoApi.getHousesByPage();
  }
}