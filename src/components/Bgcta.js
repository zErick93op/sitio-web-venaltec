import Image from "next/image";

export default function Bgcta({ className = '' }) {
    return(
        <div className={`h-full bg-no-repeat bg-cover relative ${className}`}>
        <Image src="/cta-bg-image.webp" alt="Fondo de CTA" fill loading="lazy" className="bg-cover relative"/>
        <div aria-hidden="true" className="absolute bg-[linear-gradient(to_bottom,#162839_0%,#10243e_45%,#1d4e89_75%,#3e6f9e_100%)] h-full w-full opacity-80" />
        </div>
    );
};