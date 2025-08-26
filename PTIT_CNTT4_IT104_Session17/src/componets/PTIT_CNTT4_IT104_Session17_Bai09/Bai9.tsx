import { useState } from 'react';

type Job = {
  id: number;
  title: string;
  status: boolean;
};

export default function Bai9() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [taskName, setTaskName] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTaskName(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (taskName.trim() === "") {
      alert("Nội dung công việc không được để trống");
      return;
    }
    const isExist = jobs.some((item) => item.title === taskName.trim());
    if (isExist) {
      alert("Nội dung công việc đã tồn tại");
      return;
    }
    const newJob: Job = {
      id: Date.now(),
      title: taskName.trim(),
      status: false,
    };
    setJobs((prev) => [...prev, newJob]);
    setTaskName("");
  };

  const handleDelete = (idDelete: number) => {
    const result = confirm("Bạn có chắc chắn muốn xóa hay không?");
    if (result) {
      setJobs((prev) => prev.filter((item) => item.id !== idDelete));
    }
  };

  const toggleStatus = (id: number) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id ? { ...job, status: !job.status } : job
      )
    );
  };

  const countCompletedJobs = () => {
    return jobs.filter((job) => job.status).length;
  };

  return (
    <div>
      <h3 style={{ textAlign: "center", marginBottom: 40 }}>
        Quản lý công việc
      </h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          id="form2"
          value={taskName}
          onChange={handleChange}
        />
        <button type="submit">Thêm</button>
      </form>

      <div>
        <ul>
          {jobs.map((item) => (
            <li key={item.id} style={{ backgroundColor: "#f4f6f7" }}>
              <div>
                <input
                  type="checkbox"
                  checked={item.status}
                  onChange={() => toggleStatus(item.id)}
                />
                {item.status ? (
                  <span style={{ textDecoration: "line-through" }}>
                    {item.title}
                  </span>
                ) : (
                  <span>{item.title}</span>
                )}
                <button onClick={() => handleDelete(item.id)}>xóa</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p>
        Công việc đã hoàn thành {countCompletedJobs()} / {jobs.length}
      </p>
    </div>
  );
}
