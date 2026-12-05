import green from '../assets/mark-green.png'
import light from '../assets/mark-light.png'

// theme එක අනුව logo color එක මාරු වේ
export default function Logo({ className = '' }) {
  return (
    <>
      <img src={green} alt="" className={`logo-green ${className}`} />
      <img src={light} alt="" className={`logo-light ${className}`} />
    </>
  )
}
