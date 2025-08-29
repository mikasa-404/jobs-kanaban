const { getFirestore, admin } = require('../config/firebase');

class Job {
  constructor(data) {
    this.id = data.id || null;
    this.jobTitle = data.jobTitle || '';
    this.companyName = data.companyName || '';
    this.jobUrl = data.jobUrl || '';
    this.description = data.description || '';
    this.status = data.status || 'saved'; // saved, applied, interviewing, offer, rejected
    this.tags = data.tags || [];
    this.location = data.location || '';
    this.dateAdded = data.dateAdded || new Date();
    this.lastUpdated = data.lastUpdated || new Date();
    this.userId = data.userId || 'default'; // For multi-user support
  }

  // Create a new job
  static async create(jobData) {
    try {
      const db = getFirestore();
      const job = new Job(jobData);
      job.dateAdded = new Date();
      job.lastUpdated = new Date();

      const docRef = await db.collection('jobs').add({
        ...job,
        dateAdded: admin.firestore.FieldValue.serverTimestamp(),
        lastUpdated: admin.firestore.FieldValue.serverTimestamp()
      });

      // Create a new job instance with the generated ID
      const createdJob = new Job({
        id: docRef.id,
        ...jobData,
        dateAdded: job.dateAdded,
        lastUpdated: job.lastUpdated
      });
      
      return createdJob;
    } catch (error) {
      console.error('Error creating job:', error);
      throw error;
    }
  }

  // Get job by ID
  static async getById(jobId) {
    try {
      const db = getFirestore();
      const doc = await db.collection('jobs').doc(jobId).get();
      
      if (!doc.exists) {
        return null;
      }

      // Ensure the document ID is preserved by spreading data first, then setting id
      return new Job({ ...doc.data(), id: doc.id });
    } catch (error) {
      console.error('Error getting job by ID:', error);
      throw error;
    }
  }

  // Get all jobs for a user (for board view)
  static async getJobsByUser(userId = 'default') {
    try {
      const db = getFirestore();
      const snapshot = await db.collection('jobs')
        .where('userId', '==', userId)
        .orderBy('dateAdded', 'desc')
        .get();

      const jobs = [];
      snapshot.forEach(doc => {
        jobs.push(new Job({ id: doc.id, ...doc.data() }));
      });

      return jobs;
    } catch (error) {
      console.error('Error getting jobs by user:', error);
      throw error;
    }
  }

  // Update job
  async update(updateData) {
    try {
      if (!this.id) {
        throw new Error('Job ID is required for update operation');
      }
      
      const db = getFirestore();
      updateData.lastUpdated = new Date();

      await db.collection('jobs').doc(this.id).update({
        ...updateData,
        lastUpdated: admin.firestore.FieldValue.serverTimestamp()
      });

      // Update local instance
      Object.assign(this, updateData);
      return this;
    } catch (error) {
      console.error('Error updating job:', error);
      throw error;
    }
  }

  // Move job to different status
  async moveToStatus(newStatus) {
    const validStatuses = ['saved', 'applied', 'interviewing', 'offer', 'rejected'];
    
    if (!validStatuses.includes(newStatus)) {
      throw new Error('Invalid status. Must be one of: ' + validStatuses.join(', '));
    }

    return await this.update({ status: newStatus });
  }

  // Delete job
  async delete() {
    try {
      const db = getFirestore();
      await db.collection('jobs').doc(this.id).delete();
      return true;
    } catch (error) {
      console.error('Error deleting job:', error);
      throw error;
    }
  }

  // Get jobs by status for a user
  static async getJobsByStatus(userId, status) {
    try {
      const db = getFirestore();
      const snapshot = await db.collection('jobs')
        .where('userId', '==', userId)
        .where('status', '==', status)
        .orderBy('dateAdded', 'desc')
        .get();

      const jobs = [];
      snapshot.forEach(doc => {
        jobs.push(new Job({ id: doc.id, ...doc.data() }));
      });

      return jobs;
    } catch (error) {
      console.error('Error getting jobs by status:', error);
      throw error;
    }
  }
}

module.exports = Job;
