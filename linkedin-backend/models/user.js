const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  googleId: {
    type: String,
  },
  email: {
    type: String,
    required: true
  },
  password: {
    type: String,
  },
  f_name: {
    type: String,
    default: ""
  }, 
  headline: {
    type: String,
    default: ""
  },
  curr_company: {
    type: String,
    default: ""
  },
  curr_location: {
    type: String,
    default: ""
  },
  profilePic: {
    type: String,
    default: "https://png.pngtree.com/png-vector/20230902/ourmid/pngtree-teenage-doing-discussion-3d-cartoon-character-illustration-png-image_9240194.png"
  },
  coverPic: {
    type: String,
    default: "https://i.pinimg.com/736x/d1/58/fb/d158fb13ed806100e2dafe77f7dba103.jpg"
  },
  about: {
    type: String,
    default: ""
  },
  skills: {
    type: [String],
    default:[],
  },
  experience: [
    {
      designation: {
        type: String,
      },
      company_name: {
        type: String,
      },
      duration: {
        type: String,
      },
      location: {
        type: String,
      },
    }
  ],
  friends: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user'
    }
  ],
  pending_friends: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user',
    }
  ],
  resume: {
    type: String,
  },
}, {timestamps:true});


const UserModel = mongoose.model('user', UserSchema);

module.exports = UserModel;