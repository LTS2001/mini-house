import { observer } from 'mobx-react-lite';
import Navbar from '@/components/Navbar';
import { View, Image, ScrollView, Input } from '@tarojs/components';
import systemStore from '@/stores/SystemStore';
import './index.less';
import { useEffect, useState } from 'react';
import { createSelectorQuery, nextTick } from '@tarojs/taro';
import AddIconImg from '@/static/images/icon/add.png';
import ButtonComp from '@/components/Button';
import ImageComp from '@/components/Image';
import ChatBusiness from '@/business/ChatBusiness';
import authStore from '@/stores/AuthStore';
import AuthConstant from '@/constant/AuthConstant';
import BusinessConstant from '@/constant/BusinessConstant';
import chatStore from '@/stores/ChatStore';
import { ChatEntity } from '@/entities/ChatEntity';
import { CommonUtil } from '@/utils/CommonUtil';
import useChat from '@/hooks/useChat';

function ChatMessage() {
  const {identity} = authStore;
  const {
    chatSender,
    chatReceiver,
    chatMessageList,
    setChatMessageList,
    clearChatMessageList,
    setCurrentChatSession,
    currentChatSession,
    senderId
  } = chatStore;
  const {getChatSessionList} = useChat();
  // 键盘高度
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  // 输入框的高度
  const [chatInputHeight, setChatInputHeight] = useState(0);
  // 输入框的内容
  const [chatInputVal, setChatInputVal] = useState('');
  // 发送的消息的类型
  const [chatType, setChatType] = useState(BusinessConstant.CHAT_TYPE_TEXT);
  const [receiverId, setReceiverId] = useState('');
  const [scrollView, setScrollView] = useState<any>();
  const [inputFocus, setInputFocus] = useState(false);
  // 消息记录的页数
  const [messagePage, setMessagePage] = useState(1);
  // 是否继续获取聊天记录
  const [continueGetChatMessage, setContinueGetChatMessage] = useState(true);

  useEffect(() => {
    if (identity === AuthConstant.LANDLORD) { // 说明发送者是房东，接收者是租客
      setReceiverId(`${ BusinessConstant.SIGN_TENANT },${ chatReceiver?.id }`);
    } else if (identity === AuthConstant.TENANT) { // 说明发送者是租客，接收者是房东
      setReceiverId(`${ BusinessConstant.SIGN_LANDLORD },${ chatReceiver?.id }`);
    }
    createSelectorQuery().select('.chat-message-wrap').node().exec((res) => {
      const scrollView = res[0].node;
      setScrollView(scrollView);
    });
    createSelectorQuery().select('.chat-input-wrap').boundingClientRect().exec((res) => {
      setChatInputHeight(res[0].height);
    });
  }, []);

  // 继续下一次聊天记录的获取
  let continueNextGet = true;
  /**
   * 获取当前会话中的聊天记录
   */
  const getChatMessage = async () => {
    if (senderId && receiverId && continueNextGet) {
      continueNextGet = false;
      const chat: any = await ChatBusiness.getChatMessage(senderId, receiverId, messagePage, 10);
      if (chat?.length) { // 服务器有数据返回
        if (chatMessageList?.length) { // chatMessage有数据
          setChatMessageList([...chat, ...chatMessageList]);
        } else { // chatMessage无数据
          setChatMessageList([...chat]);
        }
      } else {
        // 服务器没有数据返回，则说明记录已经全部加载完
        setContinueGetChatMessage(false);
      }
      setMessagePage(messagePage + 1);
      nextTick(() => {
        continueNextGet = true;
      });
    }
  };

  /**
   * 处理上滚加载聊天记录
   * @param detail
   */
  const handleScrollStart = ({detail}) => {
    if (detail.scrollTop < 20) {
      // 获取之前的历史记录
      continueGetChatMessage && getChatMessage();
    }
  };

  /**
   * 添加一个聊天会话
   */
  const addChatSession = async () => {
    if (senderId && receiverId) {
      const res: any = await ChatBusiness.addChatSession(senderId, receiverId);
      setCurrentChatSession(res);
    }
  };

  useEffect(() => {
    addChatSession();
    getChatMessage();
  }, [receiverId]);

  /**
   * 处理发送消息
   */
  const sendMessage = async () => {
    const chat: any = await ChatBusiness.addChatMessage({
      sessionId: currentChatSession?.id!,
      senderId: senderId,
      receiverId: receiverId,
      content: chatInputVal,
      type: chatType,
    });
    // 存入store
    chatMessageList?.length ? setChatMessageList([...chatMessageList, chat]) : setChatMessageList([chat]);
    // 清空消息输入框信息
    setChatInputVal('');
    setInputFocus(true);
    nextTick(() => {
      scrollView?.scrollIntoView('#signBottom');
    });
    // websocket通知接收者
  };

  /**
   * 处理输入框聚焦
   * @param height
   */
  const handleInputFocus = ({detail: {height}}) => {
    setInputFocus(true);
    setKeyboardHeight(height);
    nextTick(() => {
      scrollView?.scrollIntoView('#signBottom');
    });
  };

  /**
   * 处理输入框失焦
   */
  const handleInputBlur = () => {
    setInputFocus(false);
    setKeyboardHeight(0);
  };

  /**
   * 点击了聊天信息区，则将输入框失焦
   */
  const handleScrollClick = () => {
    setInputFocus(false);
  };

  // 等chatInputHeight的高度变化确定之后，再进行滚动
  useEffect(() => {
    nextTick(() => {
      scrollView?.scrollIntoView('#signBottom');
    });
  }, [chatInputHeight]);

  /**
   * 点击 navbar 返回箭头
   */
  const clickBack = async () => {
    console.log('click');
    const {id, senderId, receiverId} = currentChatSession;
    await ChatBusiness.leaveChatSession({
      sessionId: id!,
      senderId: senderId!,
      receiverId: receiverId!
    });
    clearChatMessageList();
    // 重新获取 session 对话列表
    await getChatSessionList();
  };

  return (
    <Navbar
      title={ chatReceiver?.name }
      mode='back'
      color='var(--font-second)'
      bgColor='var(--mini-first)'
      onClickBack={ clickBack }
    >
      <View className='user-chat-container'
            style={ {height: `calc(${ systemStore.haveNavbarNotTabbarHeight } - ${ keyboardHeight }px)`} }>
        <ScrollView
          className='chat-message-wrap'
          style={ {height: `calc(100% - ${ chatInputHeight }px)`} }
          onScroll={ handleScrollStart }
          scrollY={ true }
          showScrollbar={ false }
          enhanced={ true }
          onClick={ handleScrollClick }
        >
          {
            chatMessageList?.map((chatMessage: ChatEntity.IChatMessage, idx: number) => {
              const preDate = idx === 0 ? new Date() : chatMessageList[idx - 1]?.createdAt;
              return (
                <View key={ chatMessage.id } className='message-wrap'>
                  <View className='chat-message-date'>
                    {
                      CommonUtil.isCertainMinuteAge(chatMessage.createdAt, preDate, 3 * 60 * 1000) ?
                        <View className='date-content'>
                          { CommonUtil.formatChatDate(chatMessage.createdAt) }
                        </View> : null
                    }
                  </View>
                  {
                    senderId == chatMessage.senderId ?
                      <View className='own-wrap'>
                        <View className='text-box'>
                          { chatMessage.content }
                        </View>
                        <ImageComp className='head-img' src={ chatSender?.headImg }/>
                      </View> :
                      <View className='other-wrap'>
                        <ImageComp className='head-img' src={ chatReceiver?.headImg }/>
                        <View className='text-box'>
                          { chatMessage.content }
                        </View>
                      </View>
                  }
                </View>
              );
            })
          }
          <View
            id='signBottom'
            style={ {height: '16px'} }
          ></View>
        </ScrollView>
        <View
          className='chat-input-wrap'
        >
          <Input
            className='text-input'
            placeholder=' '
            adjustPosition={ false }
            value={ chatInputVal }
            onInput={ ({detail: {value}}) => setChatInputVal(value) }
            holdKeyboard={ true }
            focus={ inputFocus }
            onFocus={ handleInputFocus }
            onBlur={ handleInputBlur }
            onConfirm={ sendMessage }
          />
          {
            chatInputVal ?
              <ButtonComp title='发送' size='small' className='send-btn' onClick={ sendMessage }/> :
              <Image src={ AddIconImg } className='add-icon'/>
          }
        </View>
      </View>
    </Navbar>
  );
}

export default observer(ChatMessage);