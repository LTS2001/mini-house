import { Text, View } from '@tarojs/components';
import LocalImage from '../LocalImage';

interface IProps {
  text?: string;
}

export default function EmptyComp(props: IProps) {
  const { text } = props;
  return (
    <View className='flex flex-col justify-center items-center'>
      <LocalImage name='empty' className='w-[100px] h-[100px] ml-4' />
      <Text className='text-center text-font-third tracking-[2px]'>
        {text || '暂无数据'}
      </Text>
    </View>
  );
}
