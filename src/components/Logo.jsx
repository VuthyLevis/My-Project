
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
const logo = ()=>{
    return(
        <div className="w-full bg-[#388155] justify-between   h-22 flex items-center lg:justify-around ">
            <img src="official Logo-01.png" className="w-[30%] lg:w-[15%] cursor-pointer transition-transform duration-200 hover:scale-100" alt="Logo">
            </img>
            <AnimatedThemeToggler className={"text-white mr-3 lg:m-0"}/>
        </div>
    )
}
export default logo;