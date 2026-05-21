//SBA 308: JavaScript Fundamentals
// The provided course information.
const CourseInfo = {
  id: 451,
  name: "Introduction to JavaScript"
};

// The provided assignment group.
const AssignmentGroup = {
  id: 12345,
  name: "Fundamentals of JavaScript",
  course_id: 451,
  group_weight: 25,
  assignments: [
    {
      id: 1,
      name: "Declare a Variable",
      due_at: "2023-01-25",
      points_possible: 50
    },
    {
      id: 2,
      name: "Write a Function",
      due_at: "2023-02-27",
      points_possible: 150
    },
    {
      id: 3,
      name: "Code the World",
      due_at: "3156-11-15",
      points_possible: 500
    }
  ]
};

// The provided learner submission data.
const LearnerSubmissions = [
  {
    learner_id: 125,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-25",
      score: 47
    }
  },
  {
    learner_id: 125,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-12",
      score: 150
    }
  },
  {
    learner_id: 125,
    assignment_id: 3,
    submission: {
      submitted_at: "2023-01-25",
      score: 400
    }
  },
  {
    learner_id: 132,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
      score: 39
    }
  },
  {
    learner_id: 132,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-03-07",
      score: 140
    }
  }
];

//If an AssignmentGroup does not belong to its course, your program should throw an error.
//Create a function named getLearnerData() that accepts these values as parameters, 
//in the order listed: (CourseInfo, AssignmentGroup, [LearnerSubmission]), 
//and returns the formatted result, which should be an array of objects as described above.

function getLearnerData(course, ag, submissions) {
try {
    if (course.id !== ag.course_id) {
        throw new Error("mismatching course_id");
    }
    const result = [];
    const learnerids = [];

// find all learner_id values from submissions
for (let submission of submissions) {
      if (!learnerids.includes(submission.learner_id)) {
        learnerids.push(submission.learner_id);
      }
    }

//the ID of the learner for which this data has been collected
for (let learnerid of learnerids) {

  let learnerdata = {
    id: learnerid
  };

// each assignment should have a key with its ID,
// and the value associated with it should be the percentage that
// the learner scored on the assignment (submission.score / points_possible)
 for (let learnersubmission of submissions) {
    if (learnersubmission.learner_id === learnerid) {
          let assignment = ag.assignments.find(
          item => item.id === learnersubmission.assignment_id
          );

learnerdata[assignment.id] =
  learnersubmission.submission.score /
  assignment.points_possible;

    }
  }
  result.push(learnerdata);
}

return result;

} catch (error) {
    console.log(error.message);
  }
}

const result = getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions);

console.log(result);
