import { configure, makeAutoObservable } from 'mobx';
import { LeaseEntity } from '@/entities/LeaseEntity';

configure({
  enforceActions: 'always'
});

class LeaseStore {
  constructor() {
    makeAutoObservable(this, {}, {autoBind: true});
  }

  /**
   * 租客租赁的房屋列表
   */
  leaseHouseList: any = [];

  /**
   * 当前租赁房屋
   */
  currentLeaseHouse: any = {};

  /**
   * 待处理租赁申请
   */
  pendingLeaseList: any | Array<LeaseEntity.IPendingLease> = [];

  /**
   * 设置租客租赁的房屋
   * @param leaseHouseList 租赁房屋列表
   */
  setLeaseHouse(leaseHouseList: LeaseEntity.IHouseLease[]) {
    this.leaseHouseList = leaseHouseList;
  }

  /**
   * 清除租客租赁的房屋
   */
  clearLeaseHouse() {
    this.leaseHouseList = [];
  }

  /**
   * 设置当前租赁房屋
   * @param leaseHouse 租赁房屋
   */
  setCurrentLeaseHouse(leaseHouse: LeaseEntity.IHouseLease) {
    this.currentLeaseHouse = leaseHouse;
  }

  /**
   * 设置待处理租赁申请
   */
  setPendingLeaseList(pendingLeaseList: LeaseEntity.IPendingLease) {
    this.pendingLeaseList = pendingLeaseList;
  }

  /**
   * 清除待处理租赁申请
   */
  clearPendingLeaseList() {
    this.pendingLeaseList = [];
  }
}

const leaseStore = new LeaseStore();
export default leaseStore;