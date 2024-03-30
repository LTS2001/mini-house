import Taro, { useDidShow } from '@tarojs/taro';
import socketStore from '@/stores/SocketStore';
import { useEffect, useMemo } from 'react';
import authStore from '@/stores/AuthStore';
import userStore from '@/stores/UserStore';
import leaseStore from '@/stores/LeaseStore';
import BusinessConstant from '@/constant/BusinessConstant';

export default function useLease() {
  const {leaseSocket, setLeaseSocket, clearLeaseSocket} = socketStore;
  const {identity} = authStore;
  const {user} = userStore;
  const {pendingLeaseList} = leaseStore;

  /**
   * 租赁申请socket的逻辑处理
   * @param onMessageCallBack 监听服务器发送过来的数据
   */
  const leaseSocketLogic = async (onMessageCallBack?: Function) => {
    /**
     * 链接租赁时的websocket
     * @param identity 身份（房东或者租客身份）
     * @param userId 用户id
     */
    const connectLeaseSocket = async (identity: string, userId: number) => {
      const socket = await Taro.connectSocket({
        url: `${ BusinessConstant.WEBSOCKET_SERVER }/lease?${ identity }=${ userId }`,
      });
      setLeaseSocket(socket);
    };

    useEffect(() => {
      // 链接租赁申请的socket
      !leaseSocket && user?.id && identity && connectLeaseSocket(identity, user?.id);
    }, [user?.id]);

    useEffect(() => {
      // 监听租客是否有租赁的动作请求，一旦有，则进行获取待处理的租赁申请
      leaseSocket && leaseSocket.onMessage(({data}) => {
        onMessageCallBack && onMessageCallBack(data);
      });
      // 监听链接是否断开
      leaseSocket && leaseSocket.onClose(() => {
        clearLeaseSocket();
      });
    }, [leaseSocket]);

    useDidShow(() => {
      !leaseSocket && user?.id && identity && connectLeaseSocket(identity, user?.id);
    });
  };

  /**
   * 租客租赁申请的数量
   */
  const leasePendingNoticeNum = useMemo(() => pendingLeaseList.length, [pendingLeaseList]);

  return {
    leaseSocketLogic,
    leasePendingNoticeNum
  };
}