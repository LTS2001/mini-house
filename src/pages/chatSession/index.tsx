import { observer } from 'mobx-react-lite';
import Navbar from '@/components/Navbar';
import { View } from '@tarojs/components';
import systemStore from '@/stores/SystemStore';
import './index.less';
import ImageComp from '@/components/Image';
import { useEffect, useState } from 'react';
import AuthConstant from '@/constant/AuthConstant';
import BusinessConstant from '@/constant/BusinessConstant';
import chatStore from '@/stores/ChatStore';
import EmptyComp from '@/components/Empty';
import { ChatEntity } from '@/entities/ChatEntity';
import useIdentity from '@/hooks/useIdentity';
import { TenantEntity } from '@/entities/TenantEntity';
import { LandlordEntity } from '@/entities/LandlordEntity';
import { navigateTo, useDidHide } from '@tarojs/taro';
import { CommonUtil } from '@/utils/CommonUtil';

function ChatSession() {
  const {
    setChatReceiver,
    chatSessionList,
    setChatReceiverInfo,
    chatReceiverInfo,
    senderId,
    chatSessionLastOneMessageList
  } = chatStore;
  const {getUserByIdList} = useIdentity();
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [delBtnWidth, setDelBtnWidth] = useState(0);
  const touchStart = (e: any) => {
    setStartX(e.changedTouches[0].clientX);
    setStartY(e.changedTouches[0].clientY);
  };

  const touchMove = (e: any) => {
    const moveX = e.changedTouches[0].clientX;
    const moveY = e.changedTouches[0].clientY;
    const offsetX = moveX - startX;
    const offsetY = moveY - startY;
    if (offsetX < -20 && Math.abs(offsetY) < 20) {
      setDelBtnWidth(80);
    } else if (offsetX > 20 && Math.abs(offsetY) < 20) {
      setDelBtnWidth(0);
    }
  };

  const touchEnd = () => {
    setStartX(0);
    setStartY(0);
  };

  /**
   * 获取对方的信息
   */
  const getOtherInfo = async () => {
    if (senderId && chatSessionList) {
      const otherList = chatSessionList?.map((session: ChatEntity.IChatSession) => {
        // 获取对方id
        const otherId = session.senderId === senderId ? session.receiverId : session.senderId;
        // 判断身份
        const [identity, id] = otherId.split(',');
        return {
          otherId,
          identity: identity === BusinessConstant.SIGN_LANDLORD ? AuthConstant.LANDLORD : AuthConstant.TENANT,
          id: Number(id)
        };
      });
      // 获取otherList里面的信息
      const otherUserList: any = await getUserByIdList(otherList);
      setChatReceiverInfo(otherUserList);
    }
  };


  useEffect(() => {
    getOtherInfo();
  }, [chatSessionList]);

  /**
   * 去聊天
   * @param receiver
   */
  const toChatMessage = (receiver: TenantEntity.IChatSessionTenant | LandlordEntity.IChatSessionLandlord) => {
    setChatReceiver(receiver);
    navigateTo({url: `/pages/chatMessage/index?name=${ receiver?.name }&tenantId=${ receiver?.id }`});
  };

  useDidHide(() => {
    console.log('chatSession隐藏了');
  });

  return (
    <Navbar
      title='消息中心'
      color='var(--font-second)'
      mode='back'
      bgColor='var(--mini-first)'
    >
      <View className='chat-session-container' style={ {height: systemStore.haveNavbarNotTabbarHeight} }>
        {
          chatSessionList?.length ?
            chatSessionList?.map((chatSession: ChatEntity.IChatSession) => {
                let receiver: TenantEntity.IChatSessionTenant | LandlordEntity.IChatSessionLandlord;
                if (chatSession.senderId === senderId) {
                  receiver = chatReceiverInfo?.find(c => c.otherId == chatSession.receiverId);
                } else {
                  receiver = chatReceiverInfo?.find(c => c.otherId == chatSession.senderId);
                }
                const lastMessage = chatSessionLastOneMessageList?.find((c: ChatEntity.IChatMessage) => {
                  const {senderId, receiverId} = chatSession;
                  return c.senderId === senderId && c.receiverId === receiverId || c.senderId === receiverId && c.receiverId === senderId;
                });
                return (
                  <View
                    key={ chatSession.id }
                    className='session-wrap'
                    onTouchStart={ touchStart }
                    onTouchMove={ touchMove }
                    onTouchEnd={ touchEnd }
                    onClick={ () => toChatMessage(receiver) }
                  >
                    <View className='head-img-wrap'>
                      <ImageComp className='other-head-img' src={ receiver?.headImg }/>
                      { chatSession.unread ? <View className='drop'>{ chatSession.unread }</View> : null }
                    </View>
                    <View className='session-message'>
                      <View className='flex justify-between items-center'>
                        <View className='other-name'>{ receiver?.name }</View>
                        <View className='date'>{ CommonUtil.formatChatDate(lastMessage?.updatedAt) }</View>
                      </View>
                      <View className='message'>{ lastMessage?.content }</View>
                    </View>
                    <View className='del-btn' style={ {width: `${ delBtnWidth }px`} }>
                      删除
                    </View>
                  </View>
                );
              }
            ) :
            <EmptyComp text='暂无消息'/>
        }
      </View>
    </Navbar>
  );
}


export default observer(ChatSession);