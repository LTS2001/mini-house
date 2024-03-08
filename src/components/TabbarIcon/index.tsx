import { Image } from "@tarojs/components";

interface IProps {
  src: string;
  heigh?: number;
}

const TabbarIconComp = (props: IProps) => {
  const { src, heigh = 24 } = props;
  return <Image src={src} style={{ height: heigh + "px" }} mode="heightFix"/>;
};
export default TabbarIconComp;
