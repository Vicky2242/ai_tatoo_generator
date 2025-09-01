import { motion } from 'framer-motion';
import { useNavigate } from "react-router-dom";

const LandingPage = () => {

  const navigate = useNavigate();

  return (
    <main className='max-w-6xl mx-auto px-6 py-16'>
      <motion.div
      initial={{opacity:0, y:18}}
      animate={{opacity:1, y:10}}
      transition={{duration:0.45}}>

        <div className='text-center'>
        <h1 className='text-xl md:text-5xl font-extrabold tracking-tight leading-tight'>
          AI <span className='text-green-600'>Tattoo</span> Generator</h1>
        <p className='mt-4 text-lg text-gray-600'>Type an idea - get a clean, blacK-ink tatoo design, No background, 
          high contrast, ideal for skin art.</p>
      </div>

      <div className='mt-8 text-center'>
        <button className='inline-flex bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3
        rounded-xl shadow-md'
        onClick={() => navigate("/generate")}>
          Generate a tattoo 🔥
        </button>
      </div>

      <motion.div
      initial={{opacity:0, y:0.97}}
      animate={{opacity:1, y:10}}
      transition={{delay:0.15, duration:0.4}}>
        <div className='aspect-[4/2] rounded-xl bg-gradient-to-br from-green-50 to-green-100 grid place-items-center mt-20'>
          <div className='text-center'>
            <div className='text-7xl mb-3'>🪄</div>
              <p className='text-gray-600 mt-10'>
               Your AI-Designed tatoo will look like this 
              </p>
            </div>
            <p className='text-gray-600'>
              Built with react + Tailwind + OpenRouter by Vicky (Vigneshwaran)
            </p>
        </div>
      </motion.div>
      </motion.div>
      
    </main>
  )
}

export default LandingPage
