import { Separator } from "@/components/ui/separator"

export function SeparatorDemo({
  facebookLink = "https://web.facebook.com/profile.php?id=61584255904994",
  telegramLink = "https://t.me/vuthy_levis"
}) {
  return (
    <div className="ml-5">
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div className="uppercase cursor-pointer transition-colors ease-in-out hover:text-[#388155]"> About</div>
        <Separator orientation="vertical" />
        <div className="uppercase cursor-pointer transition-colors ease-in-out hover:text-[#388155]">Contact</div>
        <Separator orientation="vertical" />
        <div className="uppercase cursor-pointer transition-colors ease-in-out hover:text-[#388155]">
         Follow Us
      </div>
        <Separator orientation="vertical" />
        <div className="flex space-x-2 px-6 py-2 -ml-8">
         <a href={facebookLink} target="_blank">
        <svg
          className="size-6 cursor-pointer transition-transform duration-200 hover:scale-110"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <path d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5l0-170.3-52.8 0 0-78.2 52.8 0 0-33.7c0-87.1 39.4-127.5 125-127.5 16.2 0 44.2 3.2 55.7 6.4l0 70.8c-6-.6-16.5-1-29.6-1-42 0-58.2 15.9-58.2 57.2l0 27.8 83.6 0-14.4 78.2-69.3 0 0 175.9C413.8 494.8 512 386.9 512 256z" />
        </svg>
        </a>
          <a href={telegramLink} className="ease-in-out " target="_blank" rel="noopener noreferrer">
          <svg
            className="size-6 cursor-pointer transition-transform duration-200 hover:scale-110"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <path d="M256 8a248 248 0 1 0 0 496 248 248 0 1 0 0-496zM371 176.7c-3.7 39.2-19.9 134.4-28.1 178.3-3.5 18.6-10.3 24.8-16.9 25.4-14.4 1.3-25.3-9.5-39.3-18.7-21.8-14.3-34.2-23.2-55.3-37.2-24.5-16.1-8.6-25 5.3-39.5 3.7-3.8 67.1-61.5 68.3-66.7 .2-.7 .3-3.1-1.2-4.4s-3.6-.8-5.1-.5c-2.2 .5-37.1 23.5-104.6 69.1-9.9 6.8-18.9 10.1-26.9 9.9-8.9-.2-25.9-5-38.6-9.1-15.5-5-27.9-7.7-26.8-16.3 .6-4.5 6.7-9 18.4-13.7 72.3-31.5 120.5-52.3 144.6-62.3 68.9-28.6 83.2-33.6 92.5-33.8 2.1 0 6.6 .5 9.6 2.9 2 1.7 3.2 4.1 3.5 6.7 .5 3.2 .6 6.5 .4 9.8z" />
          </svg>
        </a>
      </div>
       
      </div>
    </div>
  )
}
export default SeparatorDemo;