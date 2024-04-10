export default class EventConstant {
  static CHAT_MESSAGE_BACK = Symbol('ChatMessageBack');

  /**
   * 获取租客租赁的房屋
   */
  static GET_TENANT_LEASE_HOUSE = Symbol('GetTenantLeaseHouse');

  /**
   * 获取租客的报修
   */
  static GET_TENANT_REPORT = Symbol('GetTenantReport');

  /**
   * 获取待处理的租赁申请
   */
  static GET_PENDING_LEASE = Symbol('GetPendingLease');

  /**
   * 重新获取房东的房屋维修（租客的报修申请）
   */
  static GET_LANDLORD_REPORT = Symbol('GetLandlordReport');

  /**
   * 获取当前会话的最新消息
   */
  static GET_CURRENT_LAST_ONE_MESSAGE = Symbol('GetCurrentLastOneMessage');

  /**
   * 获取 session 列表的各种信息
   */
  static GET_SESSION_VARIOUS = Symbol('GetSessionVarious');

}