import SystemConfigApi from "@/api/SystemConfigApi";

export default class SystemConfigBusiness {
  static getSystemConfig() {
    return SystemConfigApi.getSystemConfig();
  }
}
