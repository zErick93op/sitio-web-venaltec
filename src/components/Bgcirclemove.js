'use client'

export default function Bgcirclemove() {
    return (
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
            <div className="absolute left-[10%] top-[-4%] w-[22rem] md:w-[36rem] h-[22rem] md:h-[36rem] bg-[#3E6F9E] opacity-70 filter blur-xl md:blur-3xl mix-blend-normal rounded-full animate-blob1 will-change-transform" />
            <div className="absolute right-[10%] top-[-2%] w-[18rem] md:w-[30rem] h-[18rem] md:h-[30rem] bg-[#0B1220] opacity-60 filter blur-xl md:blur-3xl mix-blend-normal rounded-full animate-blob2 will-change-transform" />
            <div className="absolute left-1/2 top-[2%] -translate-x-1/2 w-[16rem] md:w-[28rem] h-[16rem] md:h-[28rem] bg-[#10243E] opacity-60 filter blur-xl md:blur-3xl mix-blend-normal rounded-full animate-blob3 will-change-transform" />
            <div className="absolute left-[30%] top-[0%] w-[24rem] md:w-[40rem] h-[24rem] md:h-[40rem] bg-[#1D4E89] opacity-55 filter blur-2xl md:blur-3xl mix-blend-normal rounded-full animate-blob4 will-change-transform hidden md:block" />
            <div className="absolute right-[25%] top-[1%] w-[16rem] md:w-[26rem] h-[16rem] md:h-[26rem] bg-[#1D4E89] opacity-50 filter blur-xl md:blur-2xl mix-blend-normal rounded-full animate-blob5 will-change-transform hidden md:block" />
        </div>
    );
}