import { configure, makeAutoObservable } from 'mobx';
import { UserTenantEntity } from '@/auxiliary/entities/UserTenantEntity';
import { UserLandlordEntity } from '@/auxiliary/entities/UserLandlordEntity';

configure({
  enforceActions: 'always'
});

class UserStore {

  constructor() {
    makeAutoObservable(this, {}, {autoBind: true});
  }

  /**
   * 用户信息
   */
  user: any;

  /**
   * 当前房东信息
   */
  currentLandlord: any;

  /**
   * 设置用户信息
   * @param user 用户信息
   */
  setUser(user: UserTenantEntity.IUserTenant | UserLandlordEntity.IUserLandlord) {
    this.user = user;
  }

  /**
   * 清除用户信息
   */
  clearUser() {
    this.user = null;
  }

  /**
   * 设置当前房东信息
   */
  setCurrentLandlord(landlord?: UserLandlordEntity.IUserLandlord) {
    this.currentLandlord = landlord;
  }
}

const userStore = new UserStore();
export default userStore;