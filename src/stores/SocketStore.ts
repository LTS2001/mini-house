import { configure, makeAutoObservable } from 'mobx';
import Taro from '@tarojs/taro';

configure({
  enforceActions: 'always'
});

class SocketStore {

  constructor() {
    makeAutoObservable(this, {}, {autoBind: true});
  }

  /**
   * 租赁时的websocket实例
   */
  leaseSocket: Taro.SocketTask | any;

  /**
   * 维修时的websocket实例
   */
  reportSocket: Taro.SocketTask | any;

  /**
   * chat的websocket实例
   */
  chatSocket: Taro.SocketTask | any;

  /**
   * 设置租赁websocket实例
   * @param instance
   */
  setLeaseSocket(instance: Taro.SocketTask) {
    this.leaseSocket = instance;
  }

  /**
   * 清除租赁websocket实例
   */
  clearLeaseSocket() {
    this.leaseSocket = null;
  }

  /**
   * 设置维修websocket实例
   * @param instance
   */
  setReportSocket(instance: Taro.SocketTask) {
    this.reportSocket = instance;
  }

  /**
   * 清除维修websocket实例
   */
  clearReportSocket() {
    this.reportSocket = null;
  }

  /**
   * 设置chat websocket实例
   * @param instance
   */
  setChatSocket(instance: Taro.SocketTask) {
    this.chatSocket = instance;
  }

  /**
   * 清除 chat websocket实例
   */
  clearChatSocket() {
    this.chatSocket = null;
  }
}


const socketStore = new SocketStore();

export default socketStore;