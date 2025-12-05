import { getHouseApi } from '@/api';
import { authStore, houseStore } from '@/stores';

/**
 * 重新获取房东的房屋信息
 */
export const againGetLandlordHouseList = async () => {
  const { isLogin } = authStore;
  const { setLandlordHouseList, setHouseNumberTotal } = houseStore;
  if (!isLogin) return;
  // 获取房屋信息
  const res: any = await getHouseApi();
  setLandlordHouseList(res);
  setHouseNumberTotal(res?.length || 0);
};
