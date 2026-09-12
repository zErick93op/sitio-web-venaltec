
export default function CardSubservicio({titulo, texto, badge1, badge2, icon}) {

    return(
        <>
            <article className="px-[22px] py-[28px] bg-white/20 border-white/20 border-1 flex flex-col gap-[20px] w-full md:w-[450px] rounded-[16px]">
                <div className="flex flex-col gap-[20px]">
                    <div className="flex gap-[20px] flex-wrap sm:flex-nowrap">
                        <div className="">
                            {icon}
                        </div>
                        <div className="w-full justify-start items-start flex flex-col gap-[15px]">
                            <h3 className="text-white font-bold text-[1.7rem]">{titulo}</h3>
                            <p className="text-white font-medium">{texto}</p>
                        </div>
                    </div>
                    <div className="flex flex-row min-h-[52px] gap-[15px] flex-wrap text-white font-semibold items-center">
                    {badge1 && (
                        <div className="p-[10px] bg-[#00103E]/20 border-white/30 border-1 rounded-[16px]">
                            {badge1}
                        </div>
                    )}
                    {badge2 && (
                        <div className="p-[10px] bg-[#00103E]/20 border-white/30 border-1 rounded-[16px]">
                            {badge2}
                        </div>
                    )}
                    </div>
                </div>
            </article>

        </>
    );

};