import Image from "next/image";
import Link from "next/link";
import { HOME_ROUTE } from "@/constants/routes";
import config from "@/config/config";

const Logo = () => {
  return (
    <h1 className="text-xl font-semibold text-primary">
      <Link href={HOME_ROUTE} className="flex items-center gap-2">
       
        <Image
          src="/assets/images/bastraa-logo.png" 
          alt={config.appName}
          width={50}  
          height={50} 
          className="object-contain"
        />
        {config.appName}
      </Link>
    </h1>
  );
};

export default Logo;