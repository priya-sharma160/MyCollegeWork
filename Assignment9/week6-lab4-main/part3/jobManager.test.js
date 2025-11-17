const { addJob, deleteJob, jobArray, resetState } = require('./jobManager');

beforeEach(() => {
  resetState(); 
});

test('should delete a job by ID and return the deleted job object', () => {
  const job1 = addJob('Engineer', 'TechCorp', 90000, 'New York');
  const job2 = addJob('Designer', 'CreativeInc', 80000, 'San Francisco');

  const deleted = deleteJob(job1.id);

  expect(deleted).toEqual(job1);
  expect(jobArray).toHaveLength(1);
  expect(jobArray[0]).toEqual(job2);
});

test('should return false when trying to delete a job with a non-existing ID', () => {
  addJob('Manager', 'BusinessCorp', 95000, 'Chicago');

  const result = deleteJob(999); 

  expect(result).toBe(false);
  expect(jobArray).toHaveLength(1); 
});

test('jobArray should update correctly after deleting a job', () => {
  const job1 = addJob('Developer', 'DevWorks', 100000, 'Remote');
  const job2 = addJob('Analyst', 'DataCorp', 85000, 'Boston');

  deleteJob(job2.id);

  expect(jobArray).toHaveLength(1);
  expect(jobArray[0]).toEqual(job1);
});