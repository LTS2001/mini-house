import HouseBusiness from '@/business/HouseBusiness';
import { useEffect } from 'react';
import authStore from '@/stores/AuthStore';
import houseStore from '@/stores/HouseStore';

export default function useHouse() {
  const {isLogin} = authStore;
  const {setLandlordHouseList, setHouseNumberTotal} = houseStore;
  /**
   * 重新获取房东的房屋信息
   */
  const againGetLandlordHouseList = async () => {
    if (!isLogin) return;
    // 获取房屋信息
    const res: any = await HouseBusiness.getHouse();
    setLandlordHouseList(res);
    setHouseNumberTotal(res?.length || 0);
  };

  /**
   * 获取房东房屋列表
   */
  const getLandlordHouseList = () => {
    // 登录成功后获取房屋信息
    useEffect(() => {
      againGetLandlordHouseList();
    }, [isLogin]);
  };


  return {
    getLandlordHouseList,
    againGetLandlordHouseList,
  };
}