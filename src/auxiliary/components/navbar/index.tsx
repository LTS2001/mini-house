import {View} from "@tarojs/components";
import './index.less';

function Navbar(props) {
  return (
    <View className='light'>
      {props.children}
    </View>
  )
}

export default Navbar;