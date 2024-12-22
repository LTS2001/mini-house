import { Image, View, Button } from "@tarojs/components";
import { observer } from "mobx-react-lite";
import settingImg from "@/static/images/icon/setting.png";
import maintenanceImg from "@/static/images/icon/maintenance.png";
import leaseImg from "@/static/images/icon/lease.png";
import arrowImg from "@/static/images/icon/arrow-right.png";
import ComplaintImg from "@/static/images/icon/complaint.png";
import SwitchIdentity from "@/static/images/icon/switch-identity.png";
import "./index.less";
import Taro, { navigateTo, redirectTo, showToast } from "@tarojs/taro";
import { useEffect, useMemo, useState } from "react";
import AlterComp from "@/components/Alter";
import houseStore from "@/stores/HouseStore";
import userStore from "@/stores/UserStore";
import authStore from "@/stores/AuthStore";
import useIdentity from "@/hooks/useIdentity";
import Navbar from "@/components/Navbar";
import systemStore from "@/stores/SystemStore";
import useLandlord from "@/hooks/useLandlord";
import useLease from "@/hooks/useLease";
import useReport from "@/hooks/useReport";
import useChat from "@/hooks/useChat";
import ImageComp from "@/components/Image";
import { eventCenter } from "@tarojs/runtime";
import EventConstant from "@/constant/EventConstant";
import useSocket from "@/hooks/useSocket";

function User() {
  const { user, releaseTenant } = userStore;
  const { isLogin } = authStore;
  const { getUserInfo } = useIdentity();
  const { connectWebSocketLogic } = useSocket();
  const { leasePendingNoticeNum } = useLease();
  const { initChatSessionList, chatMessageUnreadNum, getChatSessionList } =
    useChat();
  const { getReportByLandlordId, landlordReportPendingNoticeNum } = useReport();
  const { getPendingLease, getTenantsByLandlordId, landlordLogout } =
    useLandlord();
  // 确认退出登录弹出框
  const [logoutPopupVisible, setLogoutPopupVisible] = useState(false);

  // 功能区列表
  const domainList = useMemo(
    () => [
      {
        icon: <Image src={settingImg} className="icon" />,
        text: "个人设置",
        name: "personalSettings",
        to: "/pages/selfInfo/index",
        notice: 0,
      },
      {
        icon: <Image src={maintenanceImg} className="icon" />,
        text: "房屋维修",
        name: "houseRepair",
        to: "/pages/landlordReport/index",
        notice: landlordReportPendingNoticeNum,
      },
      {
        icon: <Image src={leaseImg} className="icon" />,
        text: "租赁申请",
        name: "leaseApplication",
        to: "/pages/leaseNotice/index",
        notice: leasePendingNoticeNum,
      },
      {
        icon: <Image src={ComplaintImg} className="icon" />,
        text: "投诉建议",
        name: "complaint",
        to: "/pages/complaintList/index",
        notice: 0,
      },
    ],
    [
      leasePendingNoticeNum,
      landlordReportPendingNoticeNum,
      chatMessageUnreadNum,
    ]
  );

  // 获取房东的会话列表
  initChatSessionList();
  // 链接 websocket
  connectWebSocketLogic();
  /**
   * 退出登录
   */
  const confirmLogout = () => {
    landlordLogout();
    setLogoutPopupVisible(false);
    Taro.showToast({
      title: "已退出登录！",
    });
  };

  useEffect(() => {
    // 获取待处理的租赁申请
    eventCenter.on(EventConstant.GET_PENDING_LEASE, () => {
      getPendingLease();
    });
    // 重新获取房东的房屋维修（租客的报修申请）
    eventCenter.on(EventConstant.GET_LANDLORD_REPORT, () => {
      getReportByLandlordId(userStore.user?.id);
    });
    // 有人发信息，则需要重新获取 对话列表、对话最新消息、对方信息
    eventCenter.on(EventConstant.GET_SESSION_VARIOUS, async () => {
      // 重新获取 session 对话列表
      await getChatSessionList();
    });
  }, []);

  useEffect(() => {
    // 获取房东的房屋报修（租客的报修记录）
    user?.id && getReportByLandlordId(user.id);
    // 获取房东信息
    getUserInfo();
    // 获取该房东已经租赁房屋的租客信息列表
    getTenantsByLandlordId();
    // 获取待处理的租赁申请
    getPendingLease();
  }, [user?.id]);

  /**
   * 切换身份
   */
  const switchIdentity = (e: any) => {
    e.stopPropagation();
    // 切换身份之前保存当前身份作为上一次身份
    authStore.setPreIdentityState(authStore.identity);
    authStore.clearIdentityState();
    redirectTo({
      url: "/pages/identity/index",
    });
  };

  /**
   * 去房东功能区详细页面
   * @param url 页面路径
   */
  const toLandlordDetail = (url: string) => {
    if (!isLogin) {
      showToast({
        title: "请先登录！",
        icon: "error",
      });
      return;
    }
    navigateTo({ url });
  };

  return (
    <Navbar
      className="landlord-user-container"
      style={{ height: systemStore.notNavbarHaveTabbarHeight }}
    >
      <View
        onClick={() =>
          navigateTo({
            url: isLogin ? "/pages/selfInfo/index" : "/pages/login/index",
          })
        }
        className="header"
      >
        <Image
          src={SwitchIdentity}
          className="switch-identity-icon"
          style={{ top: systemStore.navbarHeight - 36 + "px" }}
          onClick={switchIdentity}
        />
        <ImageComp src={user?.headImg} className="header-img" />
        <View className="header-name font-bold">
          {isLogin ? user?.name : "请登录"}
        </View>
      </View>
      <View className="info">
        <View className="have-house">
          <View className="count font-bold">{houseStore.houseNumberTotal}</View>
          <View className="title">已有房屋</View>
        </View>
        <View
          className="have-tenant"
          onClick={() => {
            if (!releaseTenant?.length) {
              return;
            }
            navigateTo({ url: "/pages/existTenant/index" });
          }}
        >
          <View className="count font-bold">{releaseTenant?.length}</View>
          <View className="title">已有租客</View>
        </View>
      </View>
      <View className="body">
        {domainList.map((domain) => {
          return (
            <View
              key={domain.name}
              onClick={() => toLandlordDetail(domain.to)}
              className="domain-item"
            >
              {domain.icon}
              <View className="text">{domain.text}</View>
              {domain.notice ? (
                <View className="badge">{domain.notice}</View>
              ) : null}
              <Image src={arrowImg} className="arrow-icon" />
            </View>
          );
        })}
      </View>
      {isLogin && (
        <Button
          className="logout-btn"
          onClick={() => setLogoutPopupVisible(true)}
        >
          退出登录
        </Button>
      )}
      <AlterComp
        visible={logoutPopupVisible}
        onClose={() => setLogoutPopupVisible(false)}
        onConfirm={confirmLogout}
        content="您确定要退出登录吗？"
      />
    </Navbar>
  );
}

export default observer(User);
