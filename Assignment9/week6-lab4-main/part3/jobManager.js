let jobArray = [];
let nextId = 1;

function resetState() {
  jobArray.length = 0;
  nextId = 1;
}

function addJob(title, company, salary, location) {
  if (typeof title !== "string" || typeof company !== "string" || typeof location !== "string") return false;
  if (typeof salary !== "number" || salary <= 0) return false;
  if (!title || !company || !salary || !location) return false;

  const newJob = { id: nextId++, title, company, salary, location };
  jobArray.push(newJob);
  return newJob;
}

function deleteJob(id) {
  const index = jobArray.findIndex(job => job.id === id);
  if (index === -1) return false;

  const deletedJob = jobArray.splice(index, 1)[0];
  return deletedJob;
}

module.exports = { addJob, deleteJob, jobArray, resetState };