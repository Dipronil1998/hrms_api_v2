const multer = require('multer');
const path = require('path');
const multerS3 = require("multer-s3");
const crypto = require("crypto");
const fs = require('fs');

const { S3Client } = require("@aws-sdk/client-s3")

const config = {
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
}
const s3 = new S3Client(config);

// Middleware function to validate image type
async function validateImage(req, file, cb) {
  if (!file.originalname.match(/\.(png|jpg|jpeg)$/i)) {
    return cb(new Error('Only PNG, JPG, and JPEG files are allowed!'), false);
  }
  cb(null, true);
}

const limits = {
  fileSize: 1024 * 1024 * 5 // 5 MB limit
};

const awsStorage = multerS3({
  s3,
  // acl: 'public-read',
  bucket: process.env.S3_BUCKET_NAME,
  contentType: multerS3.AUTO_CONTENT_TYPE,
  key: (req, file, cb) => {
    const fileName = `assets/${crypto.randomBytes(16).toString('hex')}${path.extname(file.originalname)}`;
    cb(null, fileName);
  }
})

// Set up storage configuration for multer
const storageOrgLogo = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/org_logo'); // Specify the destination directory
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`); // Append unique suffix to the filename
  },
});

const orgLogo = multer({ storage: awsStorage });

const storageEmployeeFamilyFile = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/employee/employee_family_file'); // Specify the destination directory
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`); // Append unique suffix to the filename
  },
});

const employeeFamilyFile = multer({
  fileFilter: validateImage,
  limits,
  storage: awsStorage
});

const storageEmployeeNomineeFile = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/employee/employee_nominee_file'); // Specify the destination directory
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`); // Append unique suffix to the filename
  },
});

const storageEmployeeAttendanceFile = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, 'public/uploads/attendance/import-attendance');

    fs.mkdir(dir, { recursive: true }, (err) => {
      if (err) {
        console.error("Error creating directory:", err);
        return cb(err); 
      }
      cb(null, dir); 
    });
  },
  // destination: (req, file, cb) => {
  //   cb(null, 'public/uploads/attendance/import-attendance'); // Specify the destination directory
  // },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`); // Append unique suffix to the filename
  },
});

const storageEmployeeOtFile = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, 'public/uploads/ot/import-ot');

    fs.mkdir(dir, { recursive: true }, (err) => {
      if (err) {
        console.error("Error creating directory:", err);
        return cb(err); 
      }
      cb(null, dir); 
    });
  },
  // destination: (req, file, cb) => {
  //   cb(null, 'public/uploads/attendance/import-attendance'); // Specify the destination directory
  // },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`); // Append unique suffix to the filename
  },
});

const employeeNomineeFile = multer({ storage: awsStorage });


const upload = multer({
  storage: awsStorage,
  limits: {
    fileSize: 10 * 1024 * 1024, // Set file size limit to 10MB
  },
  fileFilter: (req, file, cb) => {
    // Optional: Validate file types (PDF, PNG, JPG)
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, JPG, and PNG are allowed.'));
    }
  },
}).any(); 


// Create the Multer instance
const excel = multer({ storage: storageEmployeeNomineeFile });

const attendanceCSV = multer({ storage: storageEmployeeAttendanceFile });
const otCSV = multer({ storage: storageEmployeeOtFile });

// Middleware function to handle multer errors
function handleMulterError(err, req, res, next) {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File size exceeds the limit of 5MB.' });
    }
    return res.status(500).json({ error: 'Multer error: ' + err.message });
  } else if (err) {
    return res.status(500).json({ error: err.message });
  }
  next();
}


module.exports = { orgLogo, employeeFamilyFile, employeeNomineeFile, upload, excel,  handleMulterError, attendanceCSV, otCSV };
