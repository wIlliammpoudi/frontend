import Lottie from "lottie-react";
import emptyAnimation from "@/assets/animations/empty-animation.json";

interface EmptyProps {
  size?: 'small' | 'medium' | 'large';
}
function Empty({ size = 'medium' }: EmptyProps) {
 
  const sizeClasses = {
    small: "w-24 h-24",
    medium: "w-48 h-48",
    large: "w-72 h-72",
  };
  return (
    <div className="flex flex-col items-center justify-center h-full mb-2">
      <Lottie
        animationData={emptyAnimation}
        loop={true}
        className={sizeClasses[size]}
      />
      <p className="mt-4 text-gray-500">No data available</p>
    </div>
  );
}

export default Empty;
