export default function BgGracient() {
    return (
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden bg-black">
            <div className="absolute left-[45%] top-[-10%] w-[50%] h-[100%] bg-[#1D4E89] rounded-full blur-[300px]" />
            <div className="absolute right-[65%] top-[-47%] w-[869px] h-[869px] bg-[#1D4E89] opacity-30 rounded-full blur-[150px]" />
            <div className="absolute right-[75%] top-[-35%] w-[670px] opacity-70 h-[670px] bg-[#3E6F9E] rounded-full blur-[250px]" />
            
        </div>
    );
}
