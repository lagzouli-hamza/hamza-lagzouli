type ScreenProps = {
  desktop: string;
  mobile: string;
  alt: string;
};

const Screen = ({ desktop, mobile, alt }: ScreenProps) => (
  <picture className="screen">
    <source media="(max-width: 640px)" srcSet={mobile} width={780} height={1520} />
    <img src={desktop} width={1360} height={850} alt={alt} />
  </picture>
);

export default Screen;
