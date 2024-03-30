import Taro, { useDidShow } from '@tarojs/taro';
import BusinessConstant from '@/constant/BusinessConstant';
import { useEffect, useMemo } from 'react';
import socketStore from '@/stores/SocketStore';
import userStore from '@/stores/UserStore';
import authStore from '@/stores/AuthStore';
import chatStore from '@/stores/ChatStore';
import AuthConstant from '@/constant/AuthConstant';
import ChatBusiness from '@/business/ChatBusiness';
import { ChatEntity } from '@/entities/ChatEntity';

export default function useChat() {
  const {chatSocket, setChatSocket, clearChatSocket} = socketStore;
  const {user} = userStore;
  const {identity} = authStore;
  const {
    setChatSender,
    setChatSessionList,
    chatSessionList,
    setSenderId,
    senderId,
    setChatSessionLastOneMessageList
  } = chatStore;

  /**
   * chat socket的逻辑处理
   * @param onMessageCallBack 监听服务器发送过来的数据
   */
  const chatSocketLogic = async (onMessageCallBack?: Function) => {
    /**
     * 链接chat聊天时的websocket
     * @param identity 身份（房东或者租客身份）
     * @param userId 用户id
     */
    const connectChatSocket = async (identity: string, userId: number) => {
      const socket = await Taro.connectSocket({
        url: `${ BusinessConstant.WEBSOCKET_SERVER }/chat?${ identity }=${ userId }`,
      });
      setChatSocket(socket);
    };

    useEffect(() => {
      // 链接租赁申请的socket
      !chatSocket && user?.id && identity && connectChatSocket(identity, user?.id);
    }, [user?.id]);

    useEffect(() => {
      // 监听租客是否有租赁的动作请求，一旦有，则进行获取待处理的租赁申请
      chatSocket && chatSocket.onMessage(({data}) => {
        onMessageCallBack && onMessageCallBack(data);
      });
      // 监听链接是否断开
      chatSocket && chatSocket.onClose(() => {
        clearChatSocket();
      });
    }, [chatSocket]);

    useDidShow(() => {
      !chatSocket && user?.id && identity && connectChatSocket(identity, user?.id);
    });
  };

  /**
   * 获取每个会话的最新一条消息
   */
  const getChatSessionLastOneMessage = async () => {
    const chatSessionLastOneMessageList: any = await ChatBusiness.getChatSessionLastOneMessageList(senderId);
    setChatSessionLastOneMessageList(chatSessionLastOneMessageList);
  };

  /**
   * 获取会话列表
   */
  const getChatSessionList = async () => {
    if (senderId) {
      // 获取会话信息
      const chatSession: any = await ChatBusiness.getChatSession(senderId);
      setChatSessionList(chatSession);
      chatSession?.length && getChatSessionLastOneMessage();
    }
  };
  /**
   * 初始化会话列表
   */
  const initChatSessionList = async () => {
    /**
     * 设置chat的sender id
     */
    const setChatSenderId = () => {
      if (identity === AuthConstant.LANDLORD) {
        setSenderId(`${ BusinessConstant.SIGN_LANDLORD },${ user.id }`);
      } else if (identity === AuthConstant.TENANT) {
        setSenderId(`${ BusinessConstant.SIGN_TENANT },${ user.id }`);
      }
    };

    useEffect(() => {
      // 设置chat里面的sender信息
      user?.id && setChatSender(user);
      // 设置chat里面的senderId
      user?.id && setChatSenderId();
    }, [user?.id]);

    // /**
    //  * 获取会话列表
    //  */
    // const getChatSessionList = async () => {
    //   if (senderId) {
    //     // 获取会话信息
    //     const chatSession: any = await ChatBusiness.getChatSession(senderId);
    //     setChatSessionList(chatSession);
    //     chatSession?.length && getChatSessionLastOneMessage();
    //   }
    // };

    useEffect(() => {
      getChatSessionList();
    }, [senderId]);
  };

  /**
   * chat中的消息数量（未读的）
   */
  const chatMessageUnreadNum = useMemo(() => {
    // 有未读消息的 session
    const haveUnreadSessionList = chatSessionList?.filter((session: ChatEntity.IChatSession) => session.unread !== 0);
    let unreadMessage!: number;
    haveUnreadSessionList?.forEach((session: ChatEntity.IChatSession) => {
      unreadMessage += session.unread;
    });
    return unreadMessage || 0;
  }, [chatSessionList]);

  return {
    chatSocketLogic,
    initChatSessionList,
    chatMessageUnreadNum,
    getChatSessionLastOneMessage,
    getChatSessionList
  };
}