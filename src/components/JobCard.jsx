import "./JobCard.css";

const JobCard = ({ job, onSave, onTrack }) => {
  return (
    <div className="job-card">

      <h2>{job.title}</h2>

      <p className="company">
        {job.company?.display_name}
      </p>

      <p className="location">
        📍 {job.location?.display_name}
      </p>

      <p className="salary">
  {job.salary_min != null && job.salary_max != null
    ? `₹ ${job.salary_min.toLocaleString()} - ₹ ${job.salary_max.toLocaleString()}`
    : "Salary Not Disclosed"}
</p>

      <div className="buttons">

        <button
          className="save-btn"
          onClick={() => onSave(job)}
        >
           Save
        </button>

        <a
          href={job.redirect_url}
          target="_blank"
          rel="noreferrer"
          className="apply-btn"
        >
          Apply
        </a>

        <button
          className="track-btn"
          onClick={() => onTrack(job)}
        >
          Track Application
        </button>

      </div>

    </div>
  );
};

export default JobCard;