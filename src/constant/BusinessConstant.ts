export default class BusinessConstant {
  /**
   * 服务器地址
   */
  static ROOT_SERVER = 'http://192.168.1.2:7001';

  /**
   * WebSocket服务器地址
   */
  static WEBSOCKET_SERVER = 'ws://192.168.1.2:7002';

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

  /**
   * 房东的标志
   */
  static SIGN_LANDLORD = 'L';

  /**
   * 租客的标志
   */
  static SIGN_TENANT = 'T';

  /**
   * 聊天信息的文字信息类型
   */
  static CHAT_TYPE_TEXT = 1;

  /**
   * 聊天信息的图片信息类型
   */
  static CHAT_TYPE_IMAGE = 2;

  /**
   * 聊天信息的视频信息类型
   */
  static CHAT_TYPE_VIDEO = 3;

  /**
   *
   */
}