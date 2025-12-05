import { configure, makeAutoObservable } from 'mobx';
import { ReportEntity } from '@/entities/ReportEntity';
import { ERepairStatus } from '@/constants';

configure({
  enforceActions: 'always',
});

class ReportStore {
  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  /**
   * 租客的全部报修列表
   */
  tenantReportList: ReportEntity.IReport[] | undefined = undefined;

  /**
   * 房东的房屋报修（租客的报修）
   */
  landlordReportList: ReportEntity.IReport[] | undefined = undefined;

  /**
   * the number of repairs waiting for the landlord to handle
   */
  pendingLandlordRepairNum: number = 0;

  /**
   * 设置租客的全部报修列表
   * @param tenantReportList
   */
  setTenantReportList(tenantReportList: ReportEntity.IReport[]) {
    this.tenantReportList = tenantReportList;
  }

  /**
   * 清除租客的全部报修列表
   */
  clearTenantReportList() {
    this.tenantReportList = [];
  }

  /**
   * 设置房东的房屋报修（租客的报修）
   */
  setLandlordReportList(landlordReportList: ReportEntity.IReport[]) {
    this.pendingLandlordRepairNum = landlordReportList?.filter(
      (l) => l.status === ERepairStatus.Pending
    ).length;
    this.landlordReportList = landlordReportList;
  }

  /**
   * 清除房东的房屋报修（租客的报修）
   */
  clearLandlordReportList() {
    this.landlordReportList = [];
  }
}

const reportStore = new ReportStore();

export default reportStore;
