import {useState} from 'react'
import IdeaForm from '../components/IdeaForm'
import ImagePreview from '../components/ImagePreview'
import InkLoader from '../components/InkLoader'



const GeneratePage = () => {

  const[image, setImage] = useState(null);
  const[loading, setLoading] = useState(false);
  const[error, setError] = useState("");


  const handleGenerate = async (prompt) => {
    
    try {
      setLoading(true);
      setError("");
      setImage(null);

      //google/gemini-2.5-flash-image-preview:free

     const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
            'HTTP-Referer': 'http://localhost:5173',
            'X-Title': 'AI Tattoo Generator',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'google/gemini-2.5-flash-image-preview:free',
            messages: [
              {
                role: 'user',
                content: `'create a unique tattoo design based on this idea: "${prompt}'
                The tattoo style must be high-contrast and suitable for body ink.
                prefer a beautiful color with detailed line art and shading. Avoid text and background.`,
              },
            ],
            modelities:["image", "text"]
          }),
      });

      const text = await response.text();

      if(!text) throw new Error("Empty response from model");

      const data = JSON.parse(text);

      const msg = data?.choices?.[0]?.message;

      const imageUrl = msg?.images?.[0]?.image_url?.url

      if(!imageUrl) throw new Error("No images returned by the model");
      setImage(imageUrl);
      
      console.log(imageUrl);

      console.log("-------");
      console.log(text);
      console.log("-------");


    } catch (err) {
      console.error(err)
      setError("Failed to generate image. check API Key/Model and try again")
    }finally{
      setLoading(false);
    }
  }

  
  return (
    <div className='max-w-5xl mx-auto px-6 py-12'>
      <IdeaForm onGenerate={handleGenerate}/>

      <div className='mt-8'>
        {loading ? (<InkLoader label="Drawing your tatoo..."/>) : <ImagePreview image={image} error={error}/> }
      </div>

      
      
    </div>
  )
}

export default GeneratePage
