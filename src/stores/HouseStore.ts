import { action, observable, configure } from 'mobx';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';

configure({
  enforceActions: 'always',
});

export class HouseStore {
  /**
   * 当前房屋的信息
   */
  @observable currentHouses: any = null;

  /**
   * 房屋总数
   */
  @observable houseNumberTotal: number = 0;

  /**
   * 设置当前编辑的房屋信息
   * @param houses 房屋信息
   */
  @action setEditorCurHouses(houses: HouseInfoEntity.IResultHouseInfos) {
    this.currentHouses = houses;
  }

  /**
   * 清除当前编辑的房屋信息
   */
  @action clearEditorCurHouses() {
    this.currentHouses = null;
  }

  /**
   * 设置当前用户房屋总数
   * @param num 房屋总数
   */
  @action setHouseNumberTotal(num: number) {
    this.houseNumberTotal = num;
  }
}

const houseStore = new HouseStore();

export default houseStore;