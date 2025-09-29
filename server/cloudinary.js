const { v2: cloudinary } = require('cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: 'Raiz',
  api_key: '654237447958289',
  api_secret: 'Xahery75mI_T1-jpbJCdt9m8KLI',
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'petloveqr',
    allowed_formats: ['jpg', 'png'],
  },
});

module.exports = { cloudinary, storage };
