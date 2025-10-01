import React,{useState, useEffect} from 'react'
import axios from 'axios';

const ImageModal = ({isCircular, selfData}) => {

  const [imageLink, setImageLink] = useState(isCircular?selfData?.profilePic:selfData?.cover_pic);

  const handleInputImage =  async(e) => {
    const files = e.target.files;
    const data = new FormData();
    data.append('file', files[0]);

    data.append('upload_preset', 'linkedInClone');
    try {
      const response = await axios.post("https://api.cloudinary.com/v1_1/dcix1s32g/image/upload", data);
      
      const imageUrl =  response.data.url;
      setImageLink(imageUrl);
    } catch(err) {
      console.log(err)
    }
  }


  return (
    <div className='p-5 relative flex items-center flex-col h-full'>
      {isCircular ? (
        <img className='rounded-full w-[150px] h-[150px]' src={imageLink} />
      ) : (
        <img className='rounded-xl w-full h-[120px] object-cover' src={imageLink} />
      )}

      <label htmlFor="btn-submit" className='absolute bottom-10 left-0 p-3 bg-blue-900 text-white rounded-2xl cursor-pointer'>Upload</label>
      <input onChange={handleInputImage} type="file" className="hidden" id='btn-submit' />

      <div className="absolute bottom-10 left-0 p-3 bg-blue-900 text-white rounded-2xl cursor-pointer">Submit</div>
    </div>
  )
}

export default ImageModal
