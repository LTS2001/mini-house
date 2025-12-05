import { Text, View } from '@tarojs/components';
import { navigateTo, showToast } from '@tarojs/taro';
import { ReactNode } from 'react';
import LocalIcon from '../LocalIcon';

interface IProps {
  domainList: Array<{
    name: string;
    icon: ReactNode;
    to: string;
    text: string;
    notice: number;
  }>;
  isLogin: boolean;
}
const Domain = (props: IProps) => {
  const { domainList, isLogin } = props;

  /**
   * 去功能区详细页面
   * @param url 页面路径
   */
  const toDetail = (url: string) => {
    if (!isLogin) {
      showToast({
        title: '请先登录！',
        icon: 'error',
      });
      return;
    }
    navigateTo({ url });
  };

  return domainList.map((domain, i) => (
    <View
      key={domain.name}
      onClick={() => toDetail(domain.to)}
      className='flex justify-between items-center p-4'
      style={{
        borderBottom: '1px solid var(--split-line)',
        borderTop: i === 0 ? '1px solid var(--split-line)' : 'none',
      }}
    >
      {domain.icon}
      <Text className='ml-2 flex-1'>{domain.text}</Text>
      {domain.notice ? <Text className='badge'>{domain.notice}</Text> : null}
      <LocalIcon name='arrow-right' />
    </View>
  ));
};

export default Domain;
