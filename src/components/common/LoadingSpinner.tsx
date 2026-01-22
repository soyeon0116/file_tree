interface Props {
    txt : string;
}

export default function LoadingSpinner({txt}:Props) {
  return (
    <div className="absolute inset-0 flex flex-col gap-2 items-center justify-center bg-white/50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <span className="ml-2">{txt}</span>
    </div>
  )
}
