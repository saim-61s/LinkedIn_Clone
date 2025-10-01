import React,{useState} from 'react'
import ImageIcon from '@mui/icons-material/Image';
import { ToastContainer,toast } from 'react-toastify';
import axios from 'axios';

const AddModel = (props) => {
  
  const [imageUrl, setImageUrl] = useState(null);
  const [desc, setDesc] = useState("");

  // cloudname = dcix1s32g
  // linkedInClone

  const handlePost = async() => {
    if(desc.trim().length===0 & !imageUrl) return toast.error("Please enter any field");

    await axios.post('http://localhost:5000/api/post', {desc:desc, imageLink: imageUrl}, {withCredentials:true}).then(res => {
      window.location.reload();
    }).catch(err => {
      console.log(err);
    })
    
  }

  const handleUploadImage = async(e) => {
    const files = e.target.files;
    const data = new FormData();
    data.append('file', files[0]);

    data.append('upload_preset', 'linkedInClone');
    try {
      const response = await axios.post("https://api.cloudinary.com/v1_1/dcix1s32g/image/upload", data);
      
      const imageUrl =  response.data.url;
      setImageUrl(imageUrl);
    } catch(err) {
      console.log(err)
    }
  }


  return (
    <div>
      <div className="flex gap-4 items-center">
        <div className="relative">
          <img className='w-15 h-15 rounded-full' alt='Img' src={props.personalData?.profilePic} />
        </div>
        <div className="text-2xl">{props.personalData?.f_name}</div>
      </div>

      <div className="">
        <textarea value={desc} onChange={(e) =>setDesc(e.target.value)} cols={50} rows={5} name="" id="" className="my-3 outline-0 text-xl p-2" placeholder='What do you want to talk about?'></textarea>
      </div>

      {imageUrl && <div>
        <img src={imageUrl} alt="" className="w-20 h-20 rounded-2xl" />
      </div>}

      <div className="flex justify-between items-center mt-10">
        <div className="">
          <label htmlFor="inputFile" className="cursor-pointer"><ImageIcon sx={{fontSize: 30}} /></label>
          <input onChange={handleUploadImage} type="file" className="hidden" id="inputFile" />
        </div>
        <div onClick={handlePost} className="bg-blue-950 text-white py-1 px-3 cursor-pointer rounded-2xl h-fit">Post</div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default AddModel
