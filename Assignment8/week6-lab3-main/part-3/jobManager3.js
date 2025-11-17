let jobArray = [];

function addJob(title, company, salary, location) {
  if (!title || !company || !salary || !location) {
    return false;
  }

  const newJob = {
    id: jobArray.length + 1,
    title,
    company,
    salary,
    location,
  };
  jobArray.push(newJob);
  return newJob;
}

function readJobs() {
  return jobArray;
}

function updateJob(id, updatedDetails) {
  const job = jobArray.find((j) => j.id === id);
  if (!job) return false;

  Object.assign(job, updatedDetails);
  return job;
}

module.exports = { addJob, readJobs, updateJob, jobArray };