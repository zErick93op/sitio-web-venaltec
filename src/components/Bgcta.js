

export default function Bgcta({ className = '' }) {
    return(
        <div className={`h-full bg-[url(../../public/cta-bg-image.webp)] bg-no-repeat bg-cover relative ${className}`}>
        <div aria-hidden="true" className="absolute bg-[linear-gradient(to_bottom,#162839_0%,#10243e_45%,#1d4e89_75%,#3e6f9e_100%)] h-full w-full opacity-80" />
        </div>
    );
};