const mongoose = require('mongoose');
const Candidate = require('./models/Candidate');
require('dotenv').config();

const sampleCandidates = [
  {
    name: 'John Smith',
    email: 'john.smith@example.com',
    phone: '1234567890',
    jobTitle: 'Frontend Developer',
    status: 'Pending',
    resumeUrl: null
  },
  {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    phone: '2345678901',
    jobTitle: 'Backend Developer',
    status: 'Reviewed',
    resumeUrl: null
  },
  {
    name: 'Michael Chen',
    email: 'michael.chen@example.com',
    phone: '3456789012',
    jobTitle: 'Full Stack Developer',
    status: 'Hired',
    resumeUrl: null
  },
  {
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    phone: '4567890123',
    jobTitle: 'UI/UX Designer',
    status: 'Pending',
    resumeUrl: null
  },
  {
    name: 'David Wilson',
    email: 'david.wilson@example.com',
    phone: '5678901234',
    jobTitle: 'DevOps Engineer',
    status: 'Reviewed',
    resumeUrl: null
  }
];

const seedDatabase = async () => {
  try {
    // Check if MONGO_URI is set
    if (!process.env.MONGO_URI) {
      console.error('❌ Error: MONGO_URI is not defined in .env file');
      console.log('💡 Please create a .env file with: MONGO_URI=mongodb://127.0.0.1:27017/candidate-referral');
      process.exit(1);
    }

    console.log('🔌 Connecting to local MongoDB...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Connected to MongoDB successfully!');

    // Clear existing candidates
    console.log('🗑️  Clearing existing candidates...');
    await Candidate.deleteMany({});
    console.log('✅ Existing candidates cleared');

    // Insert sample candidates
    console.log('📝 Inserting sample candidates...');
    await Candidate.insertMany(sampleCandidates);
    console.log('✅ Sample candidates inserted successfully');

    // Show results
    const count = await Candidate.countDocuments();
    console.log(`📊 Total candidates in database: ${count}`);

    // Show sample data
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    console.log('\n📋 Sample Candidates:');
    candidates.forEach(candidate => {
      console.log(`   - ${candidate.name} (${candidate.jobTitle}) - ${candidate.status}`);
    });

    console.log('\n🎉 Database seeded successfully!');
    console.log('💡 You can now start the server with: npm run dev');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure MongoDB is running locally');
    console.log('2. Check: net start MongoDB (Windows)');
    console.log('3. Verify .env file has correct MONGO_URI');
    console.log('4. Try: mongod --dbpath="C:\\data\\db" (in separate terminal)');
    process.exit(1);
  }
};

seedDatabase();