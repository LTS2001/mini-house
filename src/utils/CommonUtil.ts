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
    let seconds: number | string = d.getSeconds();
    seconds = seconds < 10 ? '0' + seconds : seconds;
    return `${ year }-${ month }-${ day } ${ hours }:${ minutes }:${ seconds }`;
  }

  /**
   * 计算某个时间点到现在的天数
   */
  static getDayNum(date1: string) {
    // 将时间点转换为毫秒数
    const oneDay = 1000 * 60 * 60 * 24; // 一天的毫秒数
    const time1 = new Date(date1).getTime();
    const time2 = new Date().getTime();
    // 计算时间点之间的毫秒数差异
    const timeDiff = Math.abs(time2 - time1);
    // 将毫秒数转换为天数并返回
    return Math.floor(timeDiff / oneDay);
  }
}