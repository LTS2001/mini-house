export class CommonUtil {
  /**
   * 格式化世界标准时间
   * @param utcTime 世界标准时间
   */
  static formatUtcTime(utcTime?: Date | null) {
    if (!utcTime) return;
    const d = new Date(utcTime);
    const year = d.getFullYear();
    let month: number | string = d.getMonth() + 1;
    month = month < 10 ? '0' + month : month;
    let day: number | string = d.getUTCDate();
    day = day < 10 ? '0' + day : day;
    let hours: number | string = d.getHours();
    hours = hours < 10 ? '0' + hours : hours;
    let minutes: number | string = d.getMinutes();
    minutes = minutes < 10 ? '0' + minutes : minutes;
    return `${ year }-${ month }-${ day } ${ hours }:${ minutes }`;
  }
}