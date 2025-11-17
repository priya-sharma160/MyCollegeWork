const {
    addJob,
    readJobs,
    updateJob,
    jobArray,
  } = require("./jobManager3");
  
  beforeEach(() => {
    jobArray.length = 0; // Reset state before each test
  });
  
  test("addJob() should add a job and return the new job object", () => {
    const job = addJob("Software Engineer", "TechCorp", 120000, "Remote");
  
    expect(job).toEqual({
      id: 1,
      title: "Software Engineer",
      company: "TechCorp",
      salary: 120000,
      location: "Remote",
    });
  
    expect(jobArray).toHaveLength(1);
  });
  
  test("addJob() should return false if any parameter is missing", () => {
    expect(addJob("Developer", "Company", 100000)).toBe(false); // missing location
    expect(addJob()).toBe(false); // all missing
  });
  
  test("readJobs() should return an empty array if no jobs have been added", () => {
    expect(readJobs()).toHaveLength(0);
  });
  
  test("readJobs() should return an array with added jobs", () => {
    addJob("Software Engineer", "TechCorp", 120000, "Remote");
  
    const jobs = readJobs();
  
    expect(jobs).toHaveLength(1);
    expect(jobs[0]).toEqual({
      id: 1,
      title: "Software Engineer",
      company: "TechCorp",
      salary: 120000,
      location: "Remote",
    });
  });
  
  test("updateJob() should update job details", () => {
    addJob("Developer", "StartUp", 90000, "NYC");
  
    const updated = updateJob(1, { salary: 95000, location: "Remote" });
  
    expect(updated).toEqual({
      id: 1,
      title: "Developer",
      company: "StartUp",
      salary: 95000,
      location: "Remote",
    });
  
    expect(jobArray[0]).toEqual(updated);
  });
  
  test("updateJob() should return false if job ID does not exist", () => {
    expect(updateJob(999, { title: "New Title" })).toBe(false);
  });