import { View } from '@tarojs/components';
// import M from './index.module.less';

interface IProps {
  className?: string;
  [pro: string]: any;
}
function Navbar(props: IProps) {
  return (() => {
    const { className } = props;
    return <View className={`light ${className}`}>{props.children}</View>;
  })();
}

export default Navbar;
