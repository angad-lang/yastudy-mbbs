import React from "react";
import Image from "next/image";

const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      <Image
        src="/assets/logos/loading.gif"
        alt="Loading..."
        width={220}
        height={220}
        priority
      />

      <p className="mt-6 text-lg md:text-xl font-medium text-gray-700 tracking-wide">
        Loading, please wait…
      </p>
    </div>
  );
};

export default Loader;
