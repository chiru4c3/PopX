const Button = ({text, bgColor, textColor, className, onClick}) => {
  return (
    <div>
      <button type="submit" className={` w-[335px] h-[46px] border-none rounded-md text-md font-medium cursor-pointer ${className} `} style={{
        backgroundColor : bgColor, color: textColor
      }} onClick={onClick} > {text} </button>
    </div>
  )
}

export default Button