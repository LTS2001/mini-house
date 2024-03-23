export default class BusinessConstant {
  /**
   * 服务器地址
   */
  static ROOT_SERVER = 'http://192.168.1.5:7001';

  /**
   * 执行回退操作
   */
  static EXECUTE_BACK = 'TO_BACK';

  /**
   * 通过租赁
   */
  static LEASE_TRAVERSE = 1;

  /**
   * 驳回租赁
   */
  static LEASE_REJECT = 0;

  /**
   * 退租
   */
  static LEASE_REFUND = 2;

  /**
   * 待维修
   */
  static REPORT_PENDING = 0;

  /**
   * 完成维修
   */
  static REPORT_COMPLETE = 1;
}