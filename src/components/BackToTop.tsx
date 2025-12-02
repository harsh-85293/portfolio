import { useEffect, useState } from 'react'
import { FiChevronUp } from 'react-icons/fi'

export default function BackToTop(){
  const [show, setShow] = useState(false)
  useEffect(()=>{
    const onScroll=()=>setShow(window.scrollY>400)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return ()=>window.removeEventListener('scroll', onScroll)
  },[])

  if(!show) return null
  return (
    <a href="#top" aria-label="Back to top" className="fixed right-6 bottom-6 p-3 rounded-full bg-primary-600 text-white shadow-lg">
      <FiChevronUp className="w-5 h-5" />
    </a>
  )
}
