import { SERVER_API_ROOT } from '.';

/**
 * default image
 */
export const DEFAULT_IMG = '/common/male.png';

export enum EUploadImageUrl {
  /*
   * 上传房东头像路径
   */
  LandlordHeadImg = `${SERVER_API_ROOT}/landlord/headImg`,
  /**
   * 上传租客头像路径
   */
  TenantHeadImg = `${SERVER_API_ROOT}/tenant/headImg`,
  /**
   * 图片/视频上传地址
   */
  ImgVideo = `${SERVER_API_ROOT}/medium`,
  /**
   * 聊天图片、视频上传的地址
   */
  Chat = `${SERVER_API_ROOT}/medium/chat`,
}
