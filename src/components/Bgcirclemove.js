'use client'

export default function Bgcirclemove() {
    return (
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
            <div className="absolute left-[10%] top-[-4%] w-[22rem] md:w-[36rem] h-[22rem] md:h-[36rem] bg-[#3E6F9E] opacity-70 filter blur-xl md:blur-3xl mix-blend-normal rounded-full animate-blob1 will-change-transform" />
            <div className="absolute right-[10%] top-[-2%] w-[18rem] md:w-[30rem] h-[18rem] md:h-[30rem] bg-[#0B1220] opacity-60 filter blur-xl md:blur-3xl mix-blend-normal rounded-full animate-blob2 will-change-transform" />
            <div className="absolute left-[-5%] top-[30%] w-[20rem] md:w-[32rem] h-[20rem] md:h-[32rem] bg-[#10243E] opacity-65 filter blur-xl md:blur-3xl mix-blend-normal rounded-full animate-blob3 will-change-transform" />
            <div className="absolute right-[-3%] top-[50%] w-[24rem] md:w-[40rem] h-[24rem] md:h-[40rem] bg-[#1D4E89] opacity-55 filter blur-2xl md:blur-3xl mix-blend-normal rounded-full animate-blob4 will-change-transform" />
            <div className="absolute left-[20%] top-[70%] w-[16rem] md:w-[26rem] h-[16rem] md:h-[26rem] bg-[#1D4E89] opacity-50 filter blur-xl md:blur-2xl mix-blend-normal rounded-full animate-blob5 will-change-transform" />
            <div className="absolute right-[15%] top-[25%] w-[14rem] md:w-[22rem] h-[14rem] md:h-[22rem] bg-[#3E6F9E] opacity-45 filter blur-lg md:blur-2xl mix-blend-normal rounded-full animate-blob6 will-change-transform" />
            <div className="absolute left-[40%] top-[60%] w-[18rem] md:w-[28rem] h-[18rem] md:h-[28rem] bg-[#0B1220] opacity-40 filter blur-xl md:blur-3xl mix-blend-normal rounded-full animate-blob7 will-change-transform" />
            <div className="absolute left-[35%] top-[-1%] w-[12rem] md:w-[18rem] h-[12rem] md:h-[18rem] bg-[#0B1220] opacity-75 filter blur-lg md:blur-xl mix-blend-normal rounded-full animate-blobAnchor will-change-transform" />
            <div className="absolute right-[30%] top-[0%] w-[10rem] md:w-[16rem] h-[10rem] md:h-[16rem] bg-[#10243E] opacity-70 filter blur-lg md:blur-xl mix-blend-normal rounded-full animate-blobAnchor2 will-change-transform" />
        </div>
    );
}
