import React, { useState } from 'react';

function FeedbackForm({ validate, logAction }) {
  const [feedback, setFeedback] = useState('');
  const [milestone, setMilestone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const fields = { feedback, milestone };
    if (validate(fields)) {
      logAction(`Submit Clicked: ${JSON.stringify(fields)}`);
      alert('Feedback submitted!');
      setFeedback('');
      setMilestone('');
    } else {
      logAction('Validation Error Occurred');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Comments:
        <input
          type="text"
          value={feedback}
          onChange={e => setFeedback(e.target.value)}
          name="feedback"
        />
      </label>
      <br />
      <label>
        MileStone2 Completed:
        <select value={milestone} onChange={e => setMilestone(e.target.value)} name="milestone">
          <option value="">--Select--</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </label>
      <br />
      <button type="submit">Submit Feedback</button>
    </form>
  );
}

export default FeedbackForm;
