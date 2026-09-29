'use client'

import IconoAntena from "../../public/iconos/IconoAntena";

export default function CardEbooks({ ebook }) {
  const imageUrl = ebook?.image;
  const title = ebook?.title || 'Ebook';

  return (
    <article className="overflow-hidden rounded-[20px] border border-[#C1C6D5] bg-white shadow-[0_10px_25px_rgba(31,41,55,0.04)] transition-transform duration-200 hover:-translate-y-1">
      <div className="relative  overflow-hidden bg-[#EEF3FF]">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={ebook?.alt || title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-[#D8E5F6] to-[#F1F3FC] text-[14px] font-semibold text-[#005AB4]">
            Sin imagen
          </div>
        )}
      </div>

      <div className="flex flex-col">

        <div className="p-5 flex flex-col gap-3.75">
            <span className="w-fit rounded-[10px] border border-[#163E73] bg-[#D8E5F6] px-[12px] py-[6px] text-[12px] font-bold uppercase tracking-[0.4px] text-[#005AB4]">
            {ebook?.category || 'Ebook'}
            </span>

            <h2 className="text-[22px] font-medium leading-[1.3] text-[#181C22]">
            {title}
            </h2>
        </div>

        <div className="mt-auto p-5 border-[#C1C6D5] border-t p-5 ">
          {ebook?.downloadUrl ? (
            <a href={ebook.downloadUrl} target={ebook.target || '_blank'} rel="noreferrer" className="inline-flex items-center justify-center rounded-[14px] bg-[#163E73] py-[20px] text-[20px] font-bold text-white transition-colors w-full "> Descargar Aquí <IconoAntena className="w-[25px] h-[25px] pl-[10px]" /></a> 
          ) : (
            <span className="inline-flex rounded-[14px] bg-[#EBEDF7] px-[18px] py-[12px] text-[14px] font-semibold text-[#414753]">
              Próximamente
            </span>
          )}
        </div>
      </div>
    </article>
  );
}