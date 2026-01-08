import { Loader2 } from 'lucide-react'

const themeSet = {
    primary: 'flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium active:scale-80 duration-300 active:shadow',
    secondary: 'flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-medium active:scale-80 duration-300 active:shadow',
    danger: 'flex items-center gap-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white font-medium active:scale-80 duration-300 active:shadow',
    warning: 'flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white font-medium active:scale-80 duration-300 active:shadow',
    success: 'flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-400 text-white font-medium active:scale-80 duration-300 active:shadow',
    dark: 'flex items-center gap-2 bg-gradient-to-r from-zinc-900 to-slate-800 text-white font-medium active:scale-80 duration-300 active:shadow',
    info: 'flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-500 text-white font-medium active:scale-80 duration-300 active:shadow'
}

const sizeSet = {
    sm: 'px-4 py-2 rounded text-xs',
    md: 'px-6 py-2.5 rounded text-sm',
    lg: 'px-8 py-2.5 rounded text-base'
}

const Button = ({children, theme="primary", size="lg", onClick=()=>null, loading =false}) => {
  return (
    <button 
        className={`${themeSet[theme]} ${sizeSet[size]}`}
        onClick={onClick}
        disabled={loading}
    >
        {
            loading &&
            <Loader2 className='animate-spin' />
        }
        {children}
     </button>
  )
}

export default Button
