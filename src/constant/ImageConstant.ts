import BusinessConstant from '@/constant/BusinessConstant';

export default class ImageConstant {
  /**
   * 图片服务器根路径
   */
  static SERVER_ROOT = 'http://192.168.168.39:3000';
  /**
   * 上传房东头像路径
   */
  static UPLOAD_LANDLORD_HEAD_IMG = `${ BusinessConstant.ROOT_SERVER }/landlord/headImg`;
  /**
   * 上传租客头像路径
   */
  static UPLOAD_TENANT_HEAD_IMG = `${ BusinessConstant.ROOT_SERVER }/tenant/headImg`;
  /**
   * 图片/视频上传地址
   */
  static UPLOAD_IMG_VIDEO = `${ BusinessConstant.ROOT_SERVER }/medium`;
  /**
   * 默认图片
   */
  static DEFAULT_IMG = '/common/male.png';
  /**
   * 默认视频封面
   */
  static DEFAULT_VIDEO_COVER_IMG = '/common/video.png';
}