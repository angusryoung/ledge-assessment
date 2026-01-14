interface CardProps {
    name: string;
    handle: string;
    url: string;
}

export default function Card({ name, handle, url }: CardProps) {

    return (
        <div className="w-full md:max-w-[382px] h-[100px] md:h-[330px] rounded-[17px] md:rounded-[20px] border border-[rgba(255,255,255,0.05)] md:border-[#FFFFFF1A] overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-row md:flex-col gap-[14px] md:gap-0 items-center md:items-stretch p-[20px] md:p-0 bg-[rgba(13,13,13,1)] md:bg-transparent">
            <div className="relative h-auto md:h-48 flex-shrink-0">
                <img src={url} alt={name} className="relative w-[60px] h-[60px] rounded-[100px] border border-[rgba(255,255,255,0.1)] bg-[hsl(201,33%,88%)] object-cover md:absolute md:inset-0 md:w-full md:h-full md:rounded-none md:border-0" />
                <div className="hidden md:block md:absolute md:inset-0 md:bg-gradient-to-t md:from-neutral-950/90 md:via-transparent md:via-80% md:to-transparent"></div>
                <div className="hidden md:block md:absolute md:inset-0 md:bg-gradient-to-t md:from-neutral-950 md:via-transparent md:via-17% md:to-transparent"></div>
                <div className="hidden md:block md:absolute md:bottom-0 md:w-full md:text-center">
                    <span className="text-xl font-bold text-white">{name}</span>
                    <span className="text-sm flex items-center justify-center gap-1 text-gray-300">
                        {handle}
                        <img src="/Verified_Badge.svg" alt="Verified" className="w-4 h-4" />
                    </span>
                </div>
            </div>
            <div className="flex flex-col gap-[4px] justify-center h-[43px] md:h-[45px] md:hidden min-w-0 flex-1">
                <span className="text-base font-bold text-white truncate">{name}</span>
                <span className="text-xs flex items-center gap-1 text-gray-400 min-w-0">
                    <span className="truncate">{handle}</span>
                    <img src="/Verified_Badge.svg" alt="Verified" className="w-4 h-3 flex-shrink-0 max-[175px]:hidden" />
                </span>
            </div>
            <div className="hidden md:block md:bg-neutral-950 md:flex-1">
                <div className="h-[29px] flex gap-[9px] px-[10px] mt-[24px] items-center justify-center">
                    <div className="relative after:content-[''] after:absolute after:inset-0 after:rounded-[41px] after:shadow-[0px_2px_3px_0px_rgba(255,255,255,0.28)_inset] after:pointer-events-none">
                        <img src="/instagram-icon.png" alt="Instagram" className="w-[29px] h-[29px] rounded-[41px] border-[0.5px] border-[#FFFFFF0D]" />
                    </div>
                    <div className="relative after:content-[''] after:absolute after:inset-0 after:rounded-[41px] after:shadow-[0px_2px_3px_0px_rgba(255,255,255,0.28)_inset] after:pointer-events-none">
                        <img src="/discord-icon.png" alt="Discord" className="w-[29px] h-[29px] rounded-[41px] border-[0.5px] border-[#FFFFFF0D]" />
                    </div>
                    <div className="relative after:content-[''] after:absolute after:inset-0 after:rounded-[41px] after:shadow-[0px_2px_3px_0px_rgba(255,255,255,0.28)_inset] after:pointer-events-none">
                        <img src="/x-icon.png" alt="X" className="w-[29px] h-[29px] rounded-[41px] border-[0.5px] border-[#FFFFFF0D]" />
                    </div>

                    <div className="relative after:content-[''] after:absolute after:inset-0 after:rounded-[41px] after:shadow-[0px_2px_3px_0px_rgba(255,255,255,0.28)_inset] after:pointer-events-none">
                        <img src="/ticktok-icon.png" alt="TikTok" className="w-[29px] h-[29px] rounded-[41px] border-[0.5px] border-[#FFFFFF0D]" />
                    </div>

                </div>
                <div className="h-[40px] flex items-center justify-center mt-[24px] gap-[10px]">
                    <img src="/bell.svg" alt="Notifications" className="w-[40px] h-[40px] rounded-[20px] border border-[rgba(255,255,255,0.1)] p-[12px]" />
                    <button className="w-[148px] h-[40px] rounded-[20px] border border-[rgba(255,255,255,0.05)] pt-[9px] pr-[15px] pb-[9px] pl-[15px] text-white flex items-center justify-center bg-[rgba(255,255,255,0.02)]">
                        Join
                    </button>
                    <img src="/upload.svg" alt="Upload" className="w-[40px] h-[40px] rounded-[20px] border border-[rgba(255,255,255,0.1)] p-[12px]" />
                </div>
            </div>
            <div className="flex w-[32px] h-[32px] rounded-[5px] p-[10px] items-center justify-center ml-auto bg-[rgba(255,255,255,0.03)] max-[310px]:hidden md:hidden">
                <img src="/upload.svg" alt="Upload" className="w-full h-full" />
            </div>
        </div>
    );

}


