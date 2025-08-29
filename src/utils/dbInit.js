const { getFirestore } = require('../config/firebase');

// Initialize database with sample data and indexes
const initializeDatabase = async () => {
  try {
    const db = getFirestore();
    console.log('🗄️ Initializing database...');

    // Create sample jobs for testing
    const sampleJobs = [
      {
        jobTitle: "Frontend Developer",
        companyName: "Tech Corp",
        jobUrl: "https://techcorp.com/careers/frontend",
        description: "We are looking for a talented frontend developer with React experience.",
        status: "saved",
        tags: ["React", "JavaScript", "CSS", "HTML"],
        location: "San Francisco, CA",
        userId: "default",
        dateAdded: new Date(),
        lastUpdated: new Date()
      },
      {
        jobTitle: "Backend Engineer",
        companyName: "StartupXYZ",
        jobUrl: "https://startupxyz.com/jobs/backend",
        description: "Join our growing team as a backend engineer working with Node.js and databases.",
        status: "applied",
        tags: ["Node.js", "Express", "MongoDB", "AWS"],
        location: "Remote",
        userId: "default",
        dateAdded: new Date(),
        lastUpdated: new Date()
      },
      {
        jobTitle: "Full Stack Developer",
        companyName: "Innovation Labs",
        jobUrl: "https://innovationlabs.com/careers",
        description: "Full stack role working on cutting-edge web applications.",
        status: "interviewing",
        tags: ["React", "Node.js", "TypeScript", "PostgreSQL"],
        location: "New York, NY",
        userId: "default",
        dateAdded: new Date(),
        lastUpdated: new Date()
      },
      {
        jobTitle: "DevOps Engineer",
        companyName: "Cloud Solutions Inc",
        jobUrl: "https://cloudsolutions.com/jobs/devops",
        description: "Help us build and maintain our cloud infrastructure.",
        status: "offer",
        tags: ["Docker", "Kubernetes", "AWS", "Terraform"],
        location: "Austin, TX",
        userId: "default",
        dateAdded: new Date(),
        lastUpdated: new Date()
      },
      {
        jobTitle: "Product Manager",
        companyName: "Product Co",
        jobUrl: "https://productco.com/careers/pm",
        description: "Lead product development for our SaaS platform.",
        status: "rejected",
        tags: ["Product Management", "Agile", "User Research", "Analytics"],
        location: "Seattle, WA",
        userId: "default",
        dateAdded: new Date(),
        lastUpdated: new Date()
      }
    ];

    // Add sample jobs to database
    const batch = db.batch();
    sampleJobs.forEach(job => {
      const docRef = db.collection('jobs').doc();
      batch.set(docRef, job);
    });

    await batch.commit();
    console.log('✅ Sample data added to database');
    console.log('📊 Database initialization completed successfully!');

  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  }
};

// Check if database has data
const checkDatabaseStatus = async () => {
  try {
    const db = getFirestore();
    const snapshot = await db.collection('jobs').limit(1).get();
    
    if (snapshot.empty) {
      console.log('📭 Database is empty, initializing with sample data...');
      await initializeDatabase();
    } else {
      console.log('✅ Database already contains data');
    }
  } catch (error) {
    console.error('❌ Error checking database status:', error);
  }
};

module.exports = {
  initializeDatabase,
  checkDatabaseStatus
};
