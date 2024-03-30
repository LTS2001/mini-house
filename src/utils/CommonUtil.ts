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

  /**
   * 是否是某分钟前
   * @param date1 需要判断的时间
   * @param date2 需要判断的时间
   * @param interval 时间间隔
   */
  static isCertainMinuteAge(date1: Date, date2: Date, interval: number) {
    const compareDate1 = new Date(date1).getTime();
    const compareDate2 = new Date(date2).getTime();
    return Math.abs(compareDate1 - compareDate2) > interval;
  }

  /**
   * 格式化聊天时间
   * @param formatDate 时间（格式化的时间）
   */
  static formatChatDate(formatDate: Date) {
    // 今天的日期
    const today = new Date();
    // 昨天的日期
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    // 需要作比较的日期
    const date = new Date(formatDate);
    const year = date.getFullYear();
    let month: number | string = date.getMonth() + 1;
    month = month < 10 ? '0' + month : month;
    let day: number | string = date.getUTCDate();
    day = day < 10 ? '0' + day : day;
    let hours: number | string = date.getHours();
    hours = hours < 10 ? '0' + hours : hours;
    let minutes: number | string = date.getMinutes();
    minutes = minutes < 10 ? '0' + minutes : minutes;
    if (
      year === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    ) { // 今天
      return `${ hours }:${ minutes }`;
    } else if (
      year === yesterday.getFullYear() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getDate() === yesterday.getDate()
    ) { // 昨天
      return `昨天 ${ hours }:${ minutes }`;
    } else if (year === today.getFullYear()) { // 今年
      return `${ month }月${ day }日 ${ hours }:${ minutes }`;
    } else {
      return `${ year }年${ month }月${ day }日 ${ hours }:${ minutes }`;
    }
  }
}