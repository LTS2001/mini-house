import {HouseRequest} from "@/auxiliary/entities/HouseInfoEntity";
import HouseInfoApi from "@/auxiliary/api/HouseInfoApi";

export default class HouseInfoBusiness {
  /**
   * 添加房屋信息
   * @param houseReq 房屋信息
   */
  static addHouseInfo(houseReq: HouseRequest.IHouseReq) {
    return HouseInfoApi.addHouseInfo(houseReq);
  }

  /**
   * 获取房屋信息
   */
  static getHouseInfo() {
    return HouseInfoApi.getHouseInfo();
  }
}