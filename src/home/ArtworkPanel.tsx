import loginImg from '../assets/login/login.png'

export const ArtworkPanel = () => {
  return (
    <section className="bg-accent relative overflow-hidden ">
        <img src={loginImg} alt="image-login"  className='w-full h-full absolute inset-0 object-cover'/>
    </section>
  )
}
