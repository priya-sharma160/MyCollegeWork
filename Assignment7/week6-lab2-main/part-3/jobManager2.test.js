const { addJob, readJobs } = require('./jobManager2');

beforeEach(() => {
  // Clear the job array before each test
  readJobs().length = 0;
});

test('readJobs() returns an empty array when no jobs have been added', () => {
  expect(readJobs()).toEqual([]);
});

test('readJobs() returns an array with one job after adding a job', () => {
  const job = addJob("Software Engineer", "TechCorp", 90000, "New York");
  expect(readJobs()).toEqual([job]);
});

test('readJobs() returns multiple jobs after adding several', () => {
  const job1 = addJob("Software Engineer", "TechCorp", 90000, "New York");
  const job2 = addJob("Data Analyst", "DataCorp", 80000, "San Francisco");
  const job3 = addJob("Web Developer", "WebWorks", 70000, "Chicago");

  expect(readJobs()).toEqual([job1, job2, job3]);
});