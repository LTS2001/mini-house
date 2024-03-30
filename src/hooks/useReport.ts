import HouseReportBusiness from '@/business/HouseReportBusiness';
import reportStore from '@/stores/ReportStore';
import { useEffect, useMemo } from 'react';
import BusinessConstant from '@/constant/BusinessConstant';
import Taro, { useDidShow } from '@tarojs/taro';
import socketStore from '@/stores/SocketStore';
import userStore from '@/stores/UserStore';
import authStore from '@/stores/AuthStore';

export default function useReport() {
  const {landlordReportList, setTenantReportList, setLandlordReportList} = reportStore;
  const {reportSocket, setReportSocket, clearReportSocket} = socketStore;
  const {user} = userStore;
  const {identity} = authStore;
  /**
   * 通过租客id获取该租客的全部房屋维修信息
   * @param tenantId
   */
  const getReportByTenantId = async (tenantId: number) => {
    const res: any = await HouseReportBusiness.getReportByTenantId(tenantId);
    setTenantReportList(res);
  };

  /**
   * 获取房东的房屋报修（租客的报修记录）
   * @param landlordId
   */
  const getReportByLandlordId = async (landlordId: number) => {
    const res: any = await HouseReportBusiness.getReportByLandlordId(landlordId);
    setLandlordReportList(res);
  };

  /**
   * 房东房屋维修列表待处理数量
   */
  const landlordReportPendingNoticeNum = useMemo(
    () => landlordReportList?.filter(l => l.status === BusinessConstant.REPORT_PENDING).length,
    [landlordReportList]
  );

  /**
   * 房屋报修时socket的逻辑处理
   * @param onMessageCallBack 监听服务器发送过来的数据
   */
  const reportSocketLogic = async (onMessageCallBack?: Function) => {
    /**
     * 链接房屋报修时的websocket
     * @param identity 身份（房东或者租客身份）
     * @param userId 用户id
     */
    const connectReportSocket = async (identity: string, userId: number) => {
      const socket = await Taro.connectSocket({
        url: `${ BusinessConstant.WEBSOCKET_SERVER }/report?${ identity }=${ userId }`,
      });
      setReportSocket(socket);
    };

    useEffect(() => {
      // 链接租赁申请的socket
      !reportSocket && user?.id && identity && connectReportSocket(identity, user?.id);
    }, [user?.id]);

    useEffect(() => {
      // 监听租客是否有租赁的动作请求，一旦有，则进行获取待处理的租赁申请
      reportSocket && reportSocket.onMessage(({data}) => {
        onMessageCallBack && onMessageCallBack(data);
      });
      // 监听链接是否断开
      reportSocket && reportSocket.onClose(() => {
        clearReportSocket();
      });
    }, [reportSocket]);

    // 用户将小程序置于后台再重新返回时（置于时间过久则会被迫断开socket链接）
    useDidShow(() => {
      !reportSocket && user?.id && identity && connectReportSocket(identity, user?.id);
    });
  };

  return {
    getReportByTenantId,
    getReportByLandlordId,
    landlordReportPendingNoticeNum,
    reportSocketLogic,
  };
}