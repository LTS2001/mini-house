import BusinessConstant from "@/constant/BusinessConstant";
import request from "@/request";
// 路径前缀
const PREFIX = BusinessConstant.ROOT_SERVER + "/system_config";

export default class SystemConfigApi {
  static getSystemConfig() {
    return request({
      method: "GET",
      url: PREFIX,
    });
  }
}
